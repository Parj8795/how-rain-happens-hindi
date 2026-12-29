import React from 'react';
import {Character} from './Character';

export const Ocean: React.FC = () => (
  <Character speaker="ocean" style={{left: 0, right: 0, bottom: 0, height: 390}}>
    <svg viewBox="0 0 1920 390" preserveAspectRatio="none" width="100%" height="100%">
      <path d="M0 90 Q120 25 240 90T480 90T720 90T960 90T1200 90T1440 90T1680 90T1920 90V390H0Z" fill="#39b9d1"/>
      <path d="M0 145 Q120 80 240 145T480 145T720 145T960 145T1200 145T1440 145T1680 145T1920 145V390H0Z" fill="#268fc0"/>
      <ellipse cx="960" cy="165" rx="60" ry="31" fill="#fff"/>
      <ellipse cx="940" cy="157" rx="6" ry="9" fill="#493448"/>
      <ellipse cx="980" cy="157" rx="6" ry="9" fill="#493448"/>
    </svg>
  </Character>
);
