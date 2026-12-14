import { IconArrowUpRight, IconBrowser, IconShoppingCart, IconLayoutGrid, IconLayoutDashboard, IconChartBar, IconSettingsAutomation } from '@tabler/icons-react';
import BrandMark from './BrandMark';

const services = [
  { title: 'Sklepy internetowe', href: '/strony-www/sklepy-internetowe', icon: IconShoppingCart },
  { title: 'Aplikacje i systemy webowe', href: '/aplikacje', icon: IconLayoutGrid },
  { title: 'UI/UX i projektowanie', href: '/strony-www/projektowanie-ui-ux', icon: IconLayoutDashboard },
  { title: 'SEO i widoczność online', href: '/pozycjonowanie', icon: IconChartBar, note: 'Optymalizacja i marketing treści' },
  { title: 'Automatyzacja procesów', href: '/aplikacje/automatyzacja-procesow', icon: IconSettingsAutomation },
];

export default function Services() {
  return <section id="uslugi" className="services-section">
    <div className="services-inner">
      <div className="services-heading">
        <div><p className="portfolio-label"><BrandMark/> Usługi</p><h2>Co mogę dla Ciebie <span>zrobić?</span></h2><p>Od pierwszego projektu po rozwój gotowego produktu. Tworzę rozwiązania cyfrowe dopasowane do potrzeb Twojej firmy.</p></div>
        <div className="services-heading-actions"><a className="portfolio-all" href="/uslugi">Poznaj wszystkie usługi <IconArrowUpRight size={19} aria-hidden="true"/></a></div>
      </div>
      <div className="services-grid">
        <a className="service-card service-featured" href="/strony-www/strony-internetowe-dla-firm">
          <div className="service-featured-copy"><h3>Strony<br/>internetowe</h3><p>Indywidualnie projektowane strony internetowe, dopasowane do Twojej marki i celów biznesowych.</p><span className="service-action">Zobacz szczegóły <IconArrowUpRight size={18} aria-hidden="true"/></span></div>
          <div className="service-art service-art-featured" aria-hidden="true"><IconBrowser className="service-browser service-browser-back" stroke={1}/><IconBrowser className="service-browser service-browser-front" stroke={1}/><span className="service-art-square"/><span className="service-art-spark"/></div>
        </a>
        {services.map(({title,href,icon:Icon,note}) => <a className="service-card service-compact" href={href} key={title}><div><h3>{title}</h3>{note && <p>{note}</p>}</div><div className="service-art" aria-hidden="true"><IconBrowser className="service-icon-frame" stroke={1.2}/><Icon className="service-icon-main" stroke={1.5}/><span className="service-art-square"/><span className="service-art-spark"/></div></a>)}
      </div>
    </div>
  </section>;
}
