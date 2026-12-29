import React from 'react';
import {Character} from './Character';

export const Sun: React.FC = () => (
  <Character speaker="sun" style={{left: 1450, top: 105, width: 300, height: 300}}>
    <svg viewBox="0 0 300 300" width="100%" height="100%">
      <g stroke="#ffc34d" strokeWidth="16" strokeLinecap="round">
        <path d="M150 10v35M150 255v35M10 150h35M255 150h35M51 51l25 25M224 224l25 25M249 51l-25 25M76 224l-25 25"/>
      </g>
      <circle cx="150" cy="150" r="100" fill="#ffd95e"/>
      <ellipse cx="112" cy="130" rx="11" ry="16" fill="#493448"/>
      <ellipse cx="188" cy="130" rx="11" ry="16" fill="#493448"/>
      <ellipse cx="150" cy="160" rx="18" ry="11" fill="#f49a77" opacity=".7"/>
    </svg>
  </Character>
);
