import React from 'react';
import {Character} from './Character';

export const Mountain: React.FC = () => (
  <Character speaker="mountain" style={{left: 910, bottom: 265, width: 780, height: 470}}>
    <svg viewBox="0 0 780 470" width="100%" height="100%">
      <path d="M20 470 278 42l120 192 117-146 245 382Z" fill="#729d71" stroke="#547e62" strokeWidth="12" strokeLinejoin="round"/>
      <path d="m278 42 84 135-53-25-31 53-48-30Z" fill="#fff"/>
      <path d="m515 88 73 113-49-28-28 43-39-28Z" fill="#fff"/>
      <ellipse cx="303" cy="252" rx="10" ry="15" fill="#493448"/>
      <ellipse cx="353" cy="252" rx="10" ry="15" fill="#493448"/>
    </svg>
  </Character>
);
