import type { Metadata } from 'next';
import { IconArrowUpRight, IconBrowser, IconLayoutGrid, IconTargetArrow, IconShoppingCart, IconCode, IconPalette, IconRefresh, IconBrandWordpress, IconBrandNextjs, IconGauge } from '@tabler/icons-react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import Contact from '../../components/Contact';
import { ServiceLabel, ServiceDecoration } from '../../components/ServiceShared';
import '../strony-internetowe-dla-firm/service.css';
import './category.css';

export const metadata: Metadata = {
  title: 'Strony WWW dla firm | Web-Boost',
  description: 'Poznaj strony firmowe, One Page, landing page i sklepy internetowe tworzone przez Web-Boost. Wybierz rozwiązanie dopasowane do Twojej oferty.',
  alternates: { canonical: '/strony-www' },
};

export default function WebsitesPage() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page">
      <section className="firm-section website-category"><ServiceDecoration/><div className="firm-wrap">
        <ServiceLabel>Strony WWW</ServiceLabel>
        <h1>Strona dopasowana do <span>Twojej firmy.</span></h1>
        <p className="website-category-intro">Niezależnie od tego, czy potrzebujesz jednej strony z najważniejszymi informacjami, czy rozbudowanej witryny z miejscem na rozwój, wspólnie dobierzemy odpowiedni zakres.</p>
        <div className="website-category-grid">
          <article><IconBrowser size={38} stroke={1.4} aria-hidden="true"/><h2>Strony internetowe dla firm</h2><p>Witryna z przestrzenią na ofertę, realizacje i informacje o Twojej firmie, przygotowana do dalszego rozwoju.</p><a className="firm-outline" href="/strony-www/strony-internetowe-dla-firm">Poznaj strony firmowe <IconArrowUpRight size={18} aria-hidden="true"/></a></article>
          <article><IconLayoutGrid size={38} stroke={1.4} aria-hidden="true"/><h2>Strony One Page</h2><p>Najważniejsze informacje, oferta i kontakt uporządkowane w czytelnych sekcjach pod jednym adresem.</p><a className="firm-outline" href="/strony-www/strona-one-page">Poznaj One Page <IconArrowUpRight size={18} aria-hidden="true"/></a></article>
          <article><IconTargetArrow size={38} stroke={1.4} aria-hidden="true"/><h2>Landing Page</h2><p>Strona skupiona na jednej ofercie i konkretnym działaniu, dopasowana do celu Twojej kampanii.</p><a className="firm-outline" href="/strony-www/landing-page">Poznaj Landing Page <IconArrowUpRight size={18} aria-hidden="true"/></a></article>
          <article><IconShoppingCart size={38} stroke={1.4} aria-hidden="true"/><h2>Sklepy internetowe</h2><p>Sklep z wygodnym katalogiem, procesem zakupów i funkcjami dopasowanymi do sposobu sprzedaży.</p><a className="firm-outline" href="/strony-www/sklepy-internetowe">Poznaj sklepy internetowe <IconArrowUpRight size={18} aria-hidden="true"/></a></article>
          <article><IconCode size={38} stroke={1.4} aria-hidden="true"/><h2>Dedykowane serwisy WWW</h2><p>Rozbudowany serwis z indywidualnymi funkcjami i integracjami, dopasowany do potrzeb firmy.</p><a className="firm-outline" href="/strony-www/dedykowane-serwisy-www">Poznaj dedykowane serwisy <IconArrowUpRight size={18} aria-hidden="true"/></a></article>
          <article><IconPalette size={38} stroke={1.4} aria-hidden="true"/><h2>Projektowanie UI/UX</h2><p>Przemyślana struktura i dopasowany do marki projekt interfejsu strony lub aplikacji.</p><a className="firm-outline" href="/strony-www/projektowanie-ui-ux">Poznaj projektowanie UI/UX <IconArrowUpRight size={18} aria-hidden="true"/></a></article>
          <article><IconRefresh size={38} stroke={1.4} aria-hidden="true"/><h2>Redesign stron internetowych</h2><p>Odświeżenie wyglądu, treści i funkcji istniejącej witryny dopasowane do obecnych potrzeb firmy.</p><a className="firm-outline" href="/strony-www/redesign-stron-internetowych">Poznaj redesign stron <IconArrowUpRight size={18} aria-hidden="true"/></a></article>
          <article><IconBrandWordpress size={38} stroke={1.4} aria-hidden="true"/><h2>Strony WordPress</h2><p>Strona dopasowana do firmy, z panelem do samodzielnej edycji uzgodnionych treści.</p><a className="firm-outline" href="/strony-www/strony-wordpress">Poznaj strony WordPress <IconArrowUpRight size={18} aria-hidden="true"/></a></article>
          <article><IconBrandNextjs size={38} stroke={1.4} aria-hidden="true"/><h2>Strony Next.js</h2><p>Indywidualny projekt z funkcjami i integracjami dopasowanymi do potrzeb firmy.</p><a className="firm-outline" href="/strony-www/strony-nextjs">Poznaj strony Next.js <IconArrowUpRight size={18} aria-hidden="true"/></a></article>
          <article><IconGauge size={38} stroke={1.4} aria-hidden="true"/><h2>Optymalizacja wydajności</h2><p>Analiza działania witryny i uzgodnione usprawnienia dopasowane do jej potrzeb.</p><a className="firm-outline" href="/strony-www/optymalizacja-wydajnosci">Poznaj optymalizację <IconArrowUpRight size={18} aria-hidden="true"/></a></article>
        </div>
      </div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
