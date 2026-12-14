import { IconArrowUpRight, IconBook2, IconMessageCircle, IconRoute } from '@tabler/icons-react';
import BrandMark from './BrandMark';

export function ServiceLabel({ children }: { children: React.ReactNode }) { return <p className="portfolio-label"><BrandMark/>{children}</p>; }
export function ServiceDecoration() { return <div className="firm-decor" aria-hidden="true"><span className="firm-cross firm-cross-one"/><span className="firm-cross firm-cross-two"/><span className="firm-square firm-square-one"/><span className="firm-square firm-square-two"/></div>; }

const startExtras = [
  { title: 'Indywidualna instrukcja obsługi strony', text: 'Otrzymasz instrukcję przygotowaną dla Twojej strony. Pokażę Ci, jak korzystać z uzgodnionych możliwości edycji i aktualizować treści.', icon: IconBook2 },
  { title: 'Konsultacja po wdrożeniu', text: 'Po publikacji porozmawiamy o Twoich pytaniach dotyczących strony, jej obsługi i kolejnych kroków.', icon: IconMessageCircle },
  { title: 'Plan rozwoju strony', text: 'Przygotuję propozycje kolejnych działań dopasowanych do Twojej firmy, aby łatwiej było zaplanować dalszy rozwój strony.', icon: IconRoute },
];

export function ServiceExtras({ kind = 'website' }: { kind?: 'website' | 'shop' }) {
  const isShop = kind === 'shop';
  const extras = isShop ? [
    { title: 'Indywidualna instrukcja obsługi sklepu', text: 'Otrzymasz instrukcję dla Twojego sklepu. Pokażę Ci, jak korzystać z uzgodnionych funkcji, aktualizować produkty i obsługiwać zamówienia.', icon: IconBook2 },
    { title: 'Konsultacja po wdrożeniu', text: 'Po uruchomieniu porozmawiamy o Twoich pytaniach dotyczących obsługi sklepu i kolejnych kroków.', icon: IconMessageCircle },
    { title: 'Plan rozwoju sklepu', text: 'Przygotuję propozycje kolejnych działań dopasowanych do Twojej firmy i sposobu sprzedaży.', icon: IconRoute },
  ] : startExtras;
  return <section className="firm-section firm-extras" aria-labelledby="firm-extras-title"><ServiceDecoration/><div className="firm-wrap"><div className="firm-extras-heading"><div><ServiceLabel>Pakiet dobrego startu</ServiceLabel><h2 id="firm-extras-title">Więcej niż {isShop ? 'gotowy' : 'gotowa'}{' '}<span>{isShop ? 'sklep.' : 'strona.'}</span></h2></div><p>{isShop ? 'Współpraca nie kończy się na uruchomieniu sklepu. Otrzymasz też materiały i wskazówki, które pomogą Ci z niego korzystać i zaplanować dalszy rozwój.' : 'Współpraca nie kończy się na uruchomieniu strony. Otrzymasz też materiały i wskazówki, które pomogą Ci korzystać z niej i zaplanować dalszy rozwój.'}</p></div><div className="firm-extras-grid">{extras.map(({title,text,icon:Icon}) => <article className="firm-extra" key={title}><span className="firm-extra-icon"><Icon size={34} stroke={1.4} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-extras-footer"><p>{isShop ? 'Te dodatki otrzymujesz wraz z zamówionym sklepem.' : 'Te dodatki otrzymujesz wraz z zamówioną stroną.'}</p><a href="/kontakt#formularz">Porozmawiajmy o Twoim projekcie <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>;
}
