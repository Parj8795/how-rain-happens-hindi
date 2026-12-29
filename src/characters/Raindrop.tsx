import React from 'react';
import {Character} from './Character';

type RaindropProps = {left: number; top: number; delay?: number};

export const Raindrop: React.FC<RaindropProps> = ({left, top, delay = 0}) => (
  <Character speaker="raindrop" style={{left, top, width: 92, height: 120, animation: `bob 1.5s ease-in-out ${delay}s infinite`}}>
    <svg viewBox="0 0 92 120" width="100%" height="100%">
      <path d="M46 4C36 25 8 52 8 76a38 38 0 0 0 76 0C84 52 56 25 46 4Z" fill="#69d0ef" stroke="#349fc9" strokeWidth="6"/>
      <ellipse cx="34" cy="70" rx="5" ry="8" fill="#264b67"/>
      <ellipse cx="56" cy="70" rx="5" ry="8" fill="#264b67"/>
    </svg>
  </Character>
);
