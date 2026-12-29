#!/usr/bin/env python3
"""Generate one-voice Hindi TTS, English captions, and mouth-sync amplitudes."""

from __future__ import annotations

import argparse
import json
import math
import shutil
import subprocess
import sys
import tempfile
import wave
from array import array
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
STORY_PATH = ROOT / "src/config/story.ts"
PUBLIC = ROOT / "public"
AUDIO = PUBLIC / "audio"
VOICE = "hi-IN-SwaraNeural"
RATE = "-2%"
PITCH = "-2Hz"
SAMPLE_RATE = 16_000


def read_story() -> list[dict]:
    """Read the simple one-line TypeScript story entries without extra packages."""
    import re

    source = STORY_PATH.read_text(encoding="utf-8")
    pattern = re.compile(
        r"\{hindiText: '((?:[^'\\]|\\.)*)', englishSubtitle: '((?:[^'\\]|\\.)*)', "
        r"speaker: '([^']+)', startSec: ([\d.]+), endSec: ([\d.]+), scene: '([^']+)'\}"
    )
    lines = [
        {
            "hindiText": m.group(1),
            "englishSubtitle": m.group(2),
            "speaker": m.group(3),
            "startSec": float(m.group(4)),
            "endSec": float(m.group(5)),
        }
        for m in pattern.finditer(source)
    ]
    if not lines:
        raise RuntimeError(f"No story lines found in {STORY_PATH}")
    for previous, current in zip(lines, lines[1:]):
        if current["startSec"] < previous["endSec"]:
            raise RuntimeError("Story dialogue timing overlaps.")
    return lines


def srt_timestamp(seconds: float) -> str:
    millis = round(seconds * 1000)
    hours, millis = divmod(millis, 3_600_000)
    minutes, millis = divmod(millis, 60_000)
    secs, millis = divmod(millis, 1000)
    return f"{hours:02}:{minutes:02}:{secs:02},{millis:03}"


def write_subtitles(lines: list[dict]) -> None:
    srt = []
    vtt = ["WEBVTT", ""]
    for index, line in enumerate(lines, 1):
        start = srt_timestamp(line["startSec"])
        end = srt_timestamp(line["endSec"])
        subtitle = line["englishSubtitle"]
        srt.append(f"{index}\n{start} --> {end}\n{subtitle}\n")
        vtt.append(f"{start.replace(',', '.')} --> {end.replace(',', '.')}\n{subtitle}\n")
    (PUBLIC / "subtitles.en.srt").write_text("\n".join(srt), encoding="utf-8")
    (PUBLIC / "subtitles.en.vtt").write_text("\n".join(vtt), encoding="utf-8")


def require_tool(name: str) -> str:
    path = shutil.which(name)
    if not path:
        raise RuntimeError(f"Required command '{name}' was not found on PATH.")
    return path


def generate_voice(lines: list[dict]) -> None:
    edge_tts = require_tool("edge-tts")
    ffmpeg = require_tool("ffmpeg")
    espeak = shutil.which("espeak-ng")
    AUDIO.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory(prefix="water-cycle-") as temporary:
        temp = Path(temporary)
        clips = []
        for index, line in enumerate(lines):
            clip = temp / f"line-{index:02}.mp3"
            try:
                subprocess.run(
                    [
                        edge_tts,
                        "--voice", VOICE,
                        f"--rate={RATE}",
                        f"--pitch={PITCH}",
                        "--text", line["hindiText"],
                        "--write-media", str(clip),
                    ],
                    check=True,
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                )
            except subprocess.CalledProcessError:
                if not espeak:
                    raise RuntimeError("Edge TTS is unreachable and espeak-ng is not installed.")
                clip = temp / f"line-{index:02}.wav"
                subprocess.run(
                    [
                        espeak,
                        "-v", "hi+f2",
                        "-s", "145",
                        "-p", "58",
                        "-a", "160",
                        "-w", str(clip),
                        line["hindiText"],
                    ],
                    check=True,
                )
            clips.append(clip)

        # Put each same-voice line at its authored timestamp; gaps remain silent.
        inputs: list[str] = []
        filters: list[str] = []
        for index, (clip, line) in enumerate(zip(clips, lines)):
            inputs.extend(["-i", str(clip)])
            delay = round(line["startSec"] * 1000)
            filters.append(f"[{index}:a]adelay={delay}|{delay},volume=1[a{index}]")
        mix_inputs = "".join(f"[a{i}]" for i in range(len(lines)))
        filters.append(f"{mix_inputs}amix=inputs={len(lines)}:normalize=0,apad=whole_dur=75,atrim=duration=75[out]")
        output = AUDIO / "fallback.wav"
        subprocess.run(
            [ffmpeg, "-y", *inputs, "-filter_complex", ";".join(filters), "-map", "[out]", "-codec:a", "pcm_s16le", "-ar", str(SAMPLE_RATE), "-ac", "1", str(output)],
            check=True,
        )

def write_amplitudes() -> None:
    ffmpeg = require_tool("ffmpeg")
    source = AUDIO / "fallback.wav"
    if not source.exists():
        raise RuntimeError(f"Generated audio not found: {source}")
    with tempfile.TemporaryDirectory(prefix="water-cycle-amp-") as temporary:
        pcm_path = Path(temporary) / "audio.wav"
        subprocess.run(
            [ffmpeg, "-y", "-i", str(source), "-ac", "1", "-ar", str(SAMPLE_RATE), "-f", "wav", str(pcm_path)],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        with wave.open(str(pcm_path), "rb") as audio:
            raw = audio.readframes(audio.getnframes())
            sample_width = audio.getsampwidth()
            if sample_width == 2:
                samples = array("h")
                samples.frombytes(raw)
                if sys.byteorder != "little":
                    samples.byteswap()
                frame_step = SAMPLE_RATE // 20
                amplitudes = []
                for offset in range(0, len(samples), frame_step):
                    chunk = samples[offset : offset + frame_step]
                    rms = math.sqrt(sum(value * value for value in chunk) / max(1, len(chunk)))
                    amplitudes.append(round(min(1.0, rms / 12000), 4))
            else:
                raise RuntimeError(f"Unexpected PCM sample width: {sample_width}")
    (AUDIO / "mouth-sync.json").write_text(
        json.dumps({"sampleRate": 20, "samples": amplitudes}, separators=(",", ":")) + "\n",
        encoding="utf-8",
    )


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--captions-only", action="store_true", help="Write SRT/VTT without generating audio.")
    args = parser.parse_args()
    lines = read_story()
    write_subtitles(lines)
    if not args.captions_only:
        generate_voice(lines)
        write_amplitudes()
        print(f"Generated one-voice Hindi track and mouth-sync data using {VOICE}.")
    print("Wrote public/subtitles.en.srt and public/subtitles.en.vtt.")
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except (OSError, RuntimeError, subprocess.CalledProcessError) as error:
        print(f"Error: {error}", file=sys.stderr)
        raise SystemExit(1)
