'use client';

import { useState } from 'react';
import { IconPlayerPause, IconPlayerPlay } from '@tabler/icons-react';

export default function MotionControl({ children }: { children: React.ReactNode }) {
  const [paused, setPaused] = useState(false);

  return <div className="motion-root" data-motion={paused ? 'paused' : 'running'}>
    {children}
    <button className="global-motion-toggle" type="button" onClick={() => setPaused(previous => !previous)} aria-label={paused ? 'Włącz animacje' : 'Zatrzymaj animacje'}>
      {paused ? <IconPlayerPlay size={20} aria-hidden="true" /> : <IconPlayerPause size={20} aria-hidden="true" />}
    </button>
  </div>;
}
