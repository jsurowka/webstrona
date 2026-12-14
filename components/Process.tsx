import { IconArrowUpRight, IconMessages, IconStack2, IconLayout, IconCode, IconDeviceDesktopCheck, IconChartLine } from '@tabler/icons-react';
import BrandMark from './BrandMark';

const steps = [
  { title: 'Rozmowa wstępna', description: 'Poznaję Twoją firmę, cele projektu i potrzeby biznesowe.', icon: IconMessages },
  { title: 'Strategia i zakres', description: 'Ustalamy kierunek, funkcje, strukturę i plan działania.', icon: IconStack2 },
  { title: 'Projekt UI/UX', description: 'Tworzę koncepcję wizualną i projektuję doświadczenie użytkownika.', icon: IconLayout },
  { title: 'Development', description: 'Przekładam projekt na dopracowaną technicznie stronę, sklep lub aplikację.', icon: IconCode },
  { title: 'Wdrożenie', description: 'Publikuję rozwiązanie, konfiguruję je i sprawdzam jego działanie.', icon: IconDeviceDesktopCheck },
  { title: 'Rozwój i wsparcie', description: 'Po wdrożeniu pomagam rozwijać projekt, aktualizować go i poprawiać jego skuteczność.', icon: IconChartLine },
];

export default function Process() {
  return <section id="proces" className="process-section">
    <div className="process-background" aria-hidden="true"><span className="process-cross process-cross-one"/><span className="process-cross process-cross-two"/><span className="process-square process-square-one"/><span className="process-square process-square-two"/></div>
    <div className="process-inner">
      <div className="process-heading"><div><p className="portfolio-label"><BrandMark/> Proces</p><h2>Jak wygląda <span>współpraca?</span></h2><p>Od pierwszej rozmowy do wdrożenia i dalszego rozwoju — każdy etap współpracy prowadzę jasno, konkretnie i z pełnym zaangażowaniem.</p></div><a className="portfolio-all" href="/kontakt#formularz">Porozmawiajmy o projekcie <IconArrowUpRight size={19} aria-hidden="true"/></a></div>
      <div className="process-grid">{steps.map(({title, description, icon: Icon}, index) => <article className="process-card" key={title}>
        <div className="process-card-content"><span className="process-number">{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{description}</p></div>
        <div className="process-illustration" aria-hidden="true"><Icon className="process-icon" stroke={1.2}/><span className="process-icon-square"/><span className="process-icon-spark"/></div>
        <a className="process-card-link" href="/kontakt#formularz" aria-label={`Zapytaj o etap: ${title}`}><IconArrowUpRight size={20} aria-hidden="true"/></a>
      </article>)}</div>
    </div>
  </section>;
}
