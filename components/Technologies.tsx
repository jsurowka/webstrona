import { IconArrowUpRight, IconDeviceDesktop, IconCode, IconDatabase, IconCloud } from '@tabler/icons-react';
import BrandMark from './BrandMark';

const layers = [
  { title: 'Warstwa prezentacji', description: 'Szybki, czytelny interfejs dopasowany do użytkowników.', detail: 'React, Next.js, WordPress, Tailwind CSS', icon: IconDeviceDesktop },
  { title: 'Logika i funkcje', description: 'Funkcjonalności dopasowane do celów i procesów Twojej firmy.', detail: 'Aplikacje webowe, CMS, integracje API', icon: IconCode },
  { title: 'Dane i integracje', description: 'Połączenia z narzędziami, płatnościami i systemami zewnętrznymi.', detail: 'API, analityka, e-commerce', icon: IconDatabase },
  { title: 'Utrzymanie i rozwój', description: 'Aktualizacje, opieka techniczna i dalsza rozbudowa projektu.', detail: 'Monitoring, kopie zapasowe, wsparcie', icon: IconCloud },
];

const connectorPaths = ['M 0 149 L 35 75 H 100', 'M 0 100 L 35 75 H 100', 'M 0 50 L 35 75 H 100', 'M 0 1 L 35 75 H 100'];

export default function Technologies() {
  return <section id="technologie" className="technology-section">
    <div className="technology-background" aria-hidden="true"><span className="technology-spark technology-spark-one"/><span className="technology-spark technology-spark-two"/><span className="technology-square technology-square-one"/><span className="technology-square technology-square-two"/></div>
    <div className="technology-inner">
      <div className="technology-heading"><div><p className="portfolio-label"><BrandMark/> Technologie</p><h2>Technologie dopasowane<br/>{' '}do architektury <span>projektu.</span></h2><p>Buduję rozwiązania w oparciu o sprawdzoną strukturę, która rozwija się razem z Twoim biznesem.</p></div><a className="portfolio-all" href="#proces">Jak to działa? <IconArrowUpRight size={19} aria-hidden="true"/></a></div>
      <div className="technology-content">
        <div className="technology-art" aria-hidden="true"><div className="technology-stack">{layers.map(({icon: Icon},index) => <div className={`technology-layer technology-layer-${index + 1}`} key={index}><Icon className="technology-layer-icon" stroke={1.5}/></div>)}</div></div>
        <div className="technology-list">{layers.map(({title,description,detail,icon: Icon}, index) => <article className="technology-row" key={title}><svg className="technology-connector" viewBox="0 0 100 150" preserveAspectRatio="none" aria-hidden="true"><path d={connectorPaths[index]} vectorEffect="non-scaling-stroke"/></svg><span className="technology-row-icon"><Icon size={34} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{description}</p><p className="technology-detail">{detail}</p></div></article>)}</div>
      </div>
    </div>
  </section>;
}
