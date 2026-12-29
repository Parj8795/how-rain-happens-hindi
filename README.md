# How Rain Happens (बारिश कैसे होती है?)

A bright, storybook-style animated water-cycle video for children. The project uses Remotion and TypeScript to render a 1080p video with Hindi dialogue, synchronized English captions, and audio-driven character mouths.

## Requirements

- Node.js 18.19+ and npm
- Chrome or Chromium for Remotion rendering (Remotion downloads Chrome Headless Shell on first use when needed)
- Python 3.10+ and the `edge-tts` command for voice generation

## Run and render

```bash
npm install
npm run dev
npm run build:video
```

The studio opens the `WaterCycleVideo` composition. The render command writes `out/how-rain-happens.mp4` at 1920×1080, 30 fps, for 75 seconds.
If the browser download is unavailable but Chrome is already installed, pass its path explicitly, for example `npm run build:video -- --browser-executable /usr/bin/google-chrome`.

The project includes `public/audio/fallback.wav` with a fixed Hindi women-style AI voice. The generator first uses Microsoft `hi-IN-SwaraNeural` when Edge TTS is reachable. If network access is unavailable, it falls back to the local `espeak-ng` Hindi women-style profile. Install optional tools with `python -m pip install edge-tts` and install `espeak-ng` on Linux, then run:

```bash
python scripts/generate_voice_and_subs.py
```

This replaces `public/audio/fallback.wav` with the generated narration and writes English `.srt` and `.vtt` captions plus `public/audio/mouth-sync.json`. The committed fallback is silent; it is not spoken Hindi.

## Voice profile and captions

All character lines are rendered through one fixed Hindi TTS voice (`hi-IN-SwaraNeural`) and one fixed rate/pitch setting in `scripts/generate_voice_and_subs.py`; speaker names do not select different voices. The voice is synthetic and consistent, but the provider does not guarantee a 7–9-year-old voice. If an exact child-sounding voice is required, replace the configured provider voice with a properly licensed voice profile you are authorized to use, keeping the same profile for every line. No voice recordings or models are included.

The spoken dialogue is Hindi. English captions are authored alongside each line in `src/config/story.ts`; the generator derives SRT/VTT timing from that source. Captions are also rendered into the video. To regenerate captions without making network requests:

```bash
python scripts/generate_voice_and_subs.py --captions-only
```

## Project layout

- `src/config/story.ts` — Hindi dialogue, English subtitles, speaker, and exact timeline
- `src/characters/` — Sun, Ocean, Cloud, Mountain, and Raindrop SVG characters
- `src/scenes/` — five animated water-cycle scenes
- `src/components/EnglishSubtitles.tsx` — burned-in English captions
- `scripts/generate_voice_and_subs.py` — single-profile TTS, SRT/VTT, and mouth-sync generation

## License

MIT. The generated TTS audio is not included; review the selected provider's terms before distributing generated audio.
