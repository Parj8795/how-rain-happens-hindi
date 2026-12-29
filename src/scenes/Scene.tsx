import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Cloud} from '../characters/Cloud';
import {Mountain} from '../characters/Mountain';
import {Ocean} from '../characters/Ocean';
import {Raindrop} from '../characters/Raindrop';
import {Sun} from '../characters/Sun';
import {SceneId} from '../config/story';

const Sky: React.FC<{children: React.ReactNode; night?: boolean}> = ({children, night}) => (
  <AbsoluteFill style={{
    overflow: 'hidden',
    background: night ? 'linear-gradient(#91bfd8, #d9f3f3)' : 'linear-gradient(#83d8f4 0%, #d6f4fa 70%, #f6f4df 100%)',
  }}>
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 100%, rgba(255,255,255,.35), transparent 60%)'}} />
    {children}
  </AbsoluteFill>
);

export const Scene: React.FC<{id: SceneId}> = ({id}) => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 450], [0, -160], {extrapolateRight: 'clamp'});

  if (id === 'evaporation') return (
    <Sky>
      <Sun />
      <Ocean />
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} style={{position: 'absolute', left: 480 + i * 175, bottom: 330, width: 12, height: 95, borderRadius: 20, background: 'rgba(255,255,255,.65)', transform: `translateY(${Math.sin(frame / 12 + i) * 25}px)`, filter: 'blur(4px)'}} />
      ))}
      <div style={{position: 'absolute', left: 300, top: 445, color: '#236b91', font: 'bold 34px Arial'}}>Warm sunshine lifts the water!</div>
    </Sky>
  );
  if (id === 'condensation') return (
    <Sky>
      <Sun />
      <Cloud left={550 + drift} top={290} scale={1.15} />
      <Cloud left={830 + drift} top={205} scale={1.35} />
      <Cloud left={1140 + drift} top={320} />
      <div style={{position: 'absolute', left: 380, top: 420, color: '#236b91', font: 'bold 34px Arial'}}>Cool air gathers the tiny droplets.</div>
    </Sky>
  );
  if (id === 'transport') return (
    <Sky>
      <Cloud left={380 + drift} top={210} scale={1.1} />
      <Cloud left={680 + drift} top={125} scale={1.2} />
      <Mountain />
      <Ocean />
    </Sky>
  );
  if (id === 'precipitation') return (
    <Sky night>
      <Cloud left={710} top={120} grey scale={1.5} />
      <Mountain />
      <Ocean />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Raindrop key={i} left={840 + i * 115} top={390 + (i % 2) * 90} delay={i * 0.12} />
      ))}
    </Sky>
  );
  return (
    <Sky>
      <Sun />
      <Mountain />
      <Ocean />
      <div style={{position: 'absolute', left: 520, bottom: 360, width: 450, height: 12, borderRadius: 20, background: '#61c9dd', transform: 'rotate(18deg)'}} />
      <Cloud left={500} top={170} scale={0.75} />
      <div style={{position: 'absolute', left: 300, top: 420, color: '#236b91', font: 'bold 34px Arial'}}>And the water cycle begins again!</div>
    </Sky>
  );
};
