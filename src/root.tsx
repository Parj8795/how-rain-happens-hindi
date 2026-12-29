import React from 'react';
import {Composition} from 'remotion';
import {WaterCycleVideo} from './video/WaterCycleVideo';
import {DURATION_FRAMES, FPS, HEIGHT, WIDTH} from './config/video';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="WaterCycleVideo"
    component={WaterCycleVideo}
    durationInFrames={DURATION_FRAMES}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
  />
);
