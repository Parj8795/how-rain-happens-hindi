import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {story, Speaker} from '../config/story';
import {FPS} from '../config/video';
import mouthSync from '../../public/audio/mouth-sync.json';

type CharacterProps = {speaker: Speaker; children: React.ReactNode; style?: React.CSSProperties};

export const Character: React.FC<CharacterProps> = ({speaker, children, style}) => {
  const frame = useCurrentFrame();
  const seconds = frame / FPS;
  const speaking = story.some((line) => line.speaker === speaker && seconds >= line.startSec && seconds < line.endSec);
  const sampleIndex = Math.floor((frame / FPS) * mouthSync.sampleRate);
  const sample = mouthSync.samples[sampleIndex] ?? 0;
  const fallbackOpen = speaking ? 0.5 + 0.5 * Math.sin(frame * 0.9) : 0;
  const openness = speaking ? Math.max(sample, fallbackOpen * 0.5) : 0;
  const mouthHeight = interpolate(openness, [0, 1], [8, 32], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <div style={{position: 'absolute', animation: 'bob 4s ease-in-out infinite', ...style}}>
      {children}
      <div aria-hidden="true" style={{
        position: 'absolute', left: '50%', top: '57%', transform: 'translateX(-50%)',
        width: 34, height: mouthHeight, borderRadius: '50%', background: '#713a39',
        border: '4px solid #402a35', transition: 'height 60ms linear',
      }} />
    </div>
  );
};
