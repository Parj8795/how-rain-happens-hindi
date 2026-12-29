import React from 'react';
import {Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {EnglishSubtitles} from '../components/EnglishSubtitles';
import {sceneOrder} from '../config/story';
import {DURATION_FRAMES, FPS} from '../config/video';
import {CollectionScene} from '../scenes/CollectionScene';
import {CondensationScene} from '../scenes/CondensationScene';
import {EvaporationScene} from '../scenes/EvaporationScene';
import {PrecipitationScene} from '../scenes/PrecipitationScene';
import {TransportScene} from '../scenes/TransportScene';

const sceneComponents = {
  evaporation: EvaporationScene,
  condensation: CondensationScene,
  transport: TransportScene,
  precipitation: PrecipitationScene,
  collection: CollectionScene,
};

export const WaterCycleVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const sceneIndex = Math.min(Math.floor(frame / (15 * FPS)), sceneOrder.length - 1);
  const SceneComponent = sceneComponents[sceneOrder[sceneIndex]];

  return (
    <>
      <Sequence from={sceneIndex * 15 * FPS} durationInFrames={DURATION_FRAMES - sceneIndex * 15 * FPS}>
        <SceneComponent id={sceneOrder[sceneIndex]} />
      </Sequence>
      <Audio src={staticFile('audio/fallback.wav')} volume={1} />
      <EnglishSubtitles />
    </>
  );
};
