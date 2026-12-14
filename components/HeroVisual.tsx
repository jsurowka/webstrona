import Image from 'next/image';
import { IconArrowUpRight } from '@tabler/icons-react';

export default function HeroVisual() {
  return <div className="hero-art">
    <div className="hero-grid" aria-hidden="true">
      <span className="grid-pulse grid-pulse-horizontal grid-pulse-h1" />
      <span className="grid-pulse grid-pulse-horizontal grid-pulse-h2" />
      <span className="grid-pulse grid-pulse-vertical grid-pulse-v1" />
      <span className="grid-pulse grid-pulse-vertical grid-pulse-v2" />
    </div>
    <div className="hero-square hero-square-one" aria-hidden="true" />
    <div className="hero-square hero-square-two" aria-hidden="true" />
    <div className="hero-square hero-square-three" aria-hidden="true" />
    <div className="hero-stages" aria-label="Etapy współpracy">
      <div><b>Strategia</b><span>Kierunek dla marki</span></div>
      <div><b>Projekt</b><span>Przemyślany detal</span></div>
      <div><b>Realizacja</b><span>Dopracowany kod</span></div>
      <div><b>Wdrożenie</b><span>Gotowe do rozwoju</span></div>
    </div>
    <div className="hero-scroll-layer"><div className="hero-stack">
      <div className="wireframe wireframe-back" aria-hidden="true"><i/><i/><i/><i/></div>
      <div className="wireframe wireframe-mid" aria-hidden="true"><i/><i/><i/><i/></div>
      <a className="radar-preview" href="https://web-boost.pl/portfolio/radar-dotacji/" aria-label="Zobacz realizację Radar Dotacji">
        <Image src="/radar.webp" alt="Widok strony aplikacji Radar Dotacji" width={1024} height={563} sizes="(max-width: 800px) 90vw, 48vw" priority />
        <span className="radar-caption">Radar Dotacji <IconArrowUpRight size={17} aria-hidden="true" /></span>
      </a>
    </div></div>
  </div>;
}
