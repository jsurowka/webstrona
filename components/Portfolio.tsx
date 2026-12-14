import Image from 'next/image';
import { IconArrowUpRight } from '@tabler/icons-react';
import BrandMark from './BrandMark';

const projects = [
  { title: 'Radar Dotacji', category: 'Aplikacja internetowa', description: 'Aplikacja do wyszukiwania i monitorowania naborów z urzędów pracy.', image: '/radar.webp', height: 563, alt: 'Panel aplikacji Radar Dotacji', url: 'radar-dotacji/' },
  { title: 'InSteel&Glass', category: 'Strona internetowa', description: 'Strona firmowa producenta konstrukcji stalowych i szklanych.', image: '/portfolio/insteel.jpg', height: 768, alt: 'Dom z balustradą szklaną InSteel&Glass', url: 'insteelglass/' },
  { title: 'Martin Mosaic', category: 'Strona internetowa · SEO lokalne', description: 'Strona i lokalna widoczność w Google dla londyńskiego producenta mozaik.', image: '/martin.webp', height: 768, alt: 'Mozaika podłogowa z monogramem Martin Mosaic', url: 'martin-mosaic-strona-internetowa-londyn/' },
];

const gridIntersections = [
  [1, 1], [7, 1], [2, 2], [9, 2], [1, 3], [8, 3], [4, 4],
  [1, 5], [6, 5], [2, 6], [9, 6], [1, 7], [8, 7], [2, 8],
  [6, 8], [1, 9], [9, 9], [2, 10], [7, 10], [1, 12], [8, 12],
];

export default function Portfolio() {
  return <section id="realizacje" className="portfolio">
    <div className="portfolio-background" aria-hidden="true">
      {gridIntersections.map(([column, row], index) => <span className="portfolio-cross" key={`${column}-${row}`} style={{left: column * 150 - 8, top: row * 150 - 8, animationDelay: `${-(index % 7) * .55}s`}}/>)}
      <span className="portfolio-square square-a"/><span className="portfolio-square square-b"/><span className="portfolio-square square-c"/><span className="portfolio-square square-d"/>
    </div>
    <div className="portfolio-inner">
      <div className="portfolio-heading">
        <div><p className="portfolio-label"><BrandMark/> Portfolio</p><h2>Wybrane <span>realizacje.</span></h2><p>Poznaj projekty i zakres mojej pracy.</p></div>
        <div className="portfolio-heading-actions"><a className="portfolio-all" href="/portfolio">Wszystkie realizacje <IconArrowUpRight size={19} aria-hidden="true"/></a></div>
      </div>
      <div className="portfolio-list">{projects.map(project => <article className="portfolio-row" key={project.title}>
        <a className="portfolio-visual" href={'https://web-boost.pl/portfolio/' + project.url} aria-label={'Zobacz projekt ' + project.title}>
          <span className="portfolio-image"><Image src={project.image} alt={project.alt} width={1024} height={project.height} sizes="(max-width: 800px) 90vw, 650px"/></span>
        </a>
        <div className="portfolio-copy"><p className="portfolio-category">{project.category}</p><h3>{project.title}</h3><p className="portfolio-description">{project.description}</p><a className="portfolio-link" href={'https://web-boost.pl/portfolio/' + project.url}>Zobacz projekt <IconArrowUpRight size={19} aria-hidden="true"/></a></div>
      </article>)}</div>
    </div>
  </section>;
}

