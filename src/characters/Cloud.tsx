import React from 'react';
import {Character} from './Character';

type CloudProps = {left: number; top: number; grey?: boolean; scale?: number};

export const Cloud: React.FC<CloudProps> = ({left, top, grey = false, scale = 1}) => (
  <Character speaker="cloud" style={{left, top, width: 310 * scale, height: 195 * scale}}>
    <svg viewBox="0 0 310 195" width="100%" height="100%">
      <path d="M67 152C26 152 17 96 56 76c9-50 73-68 106-34 42-27 94-2 96 43 54 12 47 69 2 72H67Z" fill={grey ? '#c3d2db' : '#fff'} stroke="#d7e8ef" strokeWidth="7"/>
      <ellipse cx="133" cy="94" rx="8" ry="12" fill="#493448"/>
      <ellipse cx="177" cy="94" rx="8" ry="12" fill="#493448"/>
    </svg>
  </Character>
);
