import { IconArrowUpRight } from '@tabler/icons-react';
import BrandMark from './BrandMark';

const plans = [
  {
    title: 'Strona wizytówka',
    price: '1 000 zł',
    description: 'Przejrzysta obecność w sieci dla Twojej firmy.',
    features: ['Projekt dopasowany do marki', 'Informacje o firmie i ofercie', 'Wersja na telefon', 'Możliwość kontaktu'],
  },
  {
    title: 'Strona firmowa',
    price: '2 000 zł',
    description: 'Strona prezentująca Twoją firmę, ofertę i realizacje.',
    features: ['Indywidualny projekt', 'Prezentacja usług i firmy', 'Układ na różnych urządzeniach', 'Podstawowa optymalizacja SEO'],
    featured: true,
  },
  {
    title: 'Pozycjonowanie',
    price: '500 zł',
    description: 'Działania wspierające widoczność Twojej firmy w Google.',
    features: ['Analiza widoczności', 'Dobór działań do strony', 'Optymalizacja treści i strony', 'Monitorowanie wyników'],
  },
];

export default function Pricing() {
  return <section id="cennik" className="pricing-section">
    <div className="pricing-background" aria-hidden="true"><span className="pricing-cross pricing-cross-one"/><span className="pricing-cross pricing-cross-two"/><span className="pricing-square pricing-square-one"/><span className="pricing-square pricing-square-two"/></div>
    <div className="pricing-inner">
      <div className="pricing-heading"><div><p className="portfolio-label"><BrandMark/> Cennik</p><h2>Przejrzyste <span>ceny.</span></h2><p>Wybierz rozwiązanie dopasowane do potrzeb Twojej firmy. Każdy projekt wyceniam indywidualnie, uwzględniając jego zakres i cele.</p></div><a className="portfolio-all" href="/kontakt#formularz">Indywidualna wycena <IconArrowUpRight size={19} aria-hidden="true"/></a></div>
      <div className="pricing-cards">{plans.map(plan => <article className={'pricing-card' + (plan.featured ? ' pricing-featured' : '')} key={plan.title}>
        <div className="pricing-card-content"><h3>{plan.title}</h3><p className="pricing-amount"><span>od</span> {plan.price}</p><p className="pricing-description">{plan.description}</p><ul>{plan.features.map(feature => <li key={feature}>{feature}</li>)}</ul><a href={`/kontakt?pakiet=${encodeURIComponent(plan.title)}#formularz`}>Zapytaj o ofertę <IconArrowUpRight size={18} aria-hidden="true"/></a></div>
      </article>)}</div>
      <p className="pricing-note">Ceny orientacyjne. Ostateczna wycena zależy od zakresu projektu.</p>
    </div>
  </section>;
}

