import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {story} from '../config/story';
import {FPS} from '../config/video';

export const EnglishSubtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const seconds = frame / FPS;
  const line = story.find((item) => seconds >= item.startSec && seconds < item.endSec);
  if (!line) return null;
  const progress = (seconds - line.startSec) / (line.endSec - line.startSec);
  const opacity = interpolate(progress, [0, 0.08, 0.92, 1], [0, 1, 1, 0], {extrapolateRight: 'clamp'});

  return (
    <div style={{
      position: 'absolute', bottom: 52, left: 180, right: 180, zIndex: 20,
      display: 'flex', justifyContent: 'center', opacity,
    }}>
      <div style={{
        maxWidth: 1500, padding: '18px 34px', borderRadius: 24,
        backgroundColor: 'rgba(18, 38, 71, 0.82)', color: '#fff',
        fontFamily: 'Arial, sans-serif', fontSize: 40, fontWeight: 700,
        lineHeight: 1.2, textAlign: 'center', textShadow: '0 2px 2px #17243a',
      }}>
        {line.englishSubtitle}
      </div>
    </div>
  );
};
