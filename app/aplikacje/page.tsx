import type { Metadata } from 'next';
import { IconArrowUpRight, IconCalendar, IconDatabase, IconUserCircle, IconChartBar, IconCode, IconCloud, IconDeviceMobile, IconRocket, IconSettingsAutomation, IconPlug, IconCreditCard, IconLayersIntersect } from '@tabler/icons-react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import Contact from '../../components/Contact';
import { ServiceLabel, ServiceDecoration } from '../../components/ServiceShared';
import '../strony-internetowe-dla-firm/service.css';
import '../strony-www/category.css';

export const metadata: Metadata = {
  title: 'Aplikacje i systemy webowe | Web-Boost',
  description: 'Poznaj systemy rezerwacji, CRM, panele klienta oraz dashboardy i raporty dopasowane do potrzeb Twojej firmy.',
  alternates: { canonical: '/aplikacje' },
};

export default function ApplicationsPage() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page">
      <section className="firm-section website-category"><ServiceDecoration/><div className="firm-wrap">
        <ServiceLabel>Aplikacje</ServiceLabel>
        <h1>Rozwiązania dopasowane do sposobu <span>Twojej pracy.</span></h1>
        <p className="website-category-intro">Projektuję systemy webowe, które pomagają uporządkować codzienne zadania i ułatwiają klientom korzystanie z usług Twojej firmy.</p>
        <div className="website-category-grid"><article><IconLayersIntersect size={38} stroke={1.4} aria-hidden="true"/><h2>Dedykowane systemy</h2><p>Rozwiązania tworzone wokół procesów i potrzeb Twojej firmy.</p><a className="firm-outline" href="/aplikacje/dedykowane-systemy">Poznaj dedykowane systemy <IconArrowUpRight size={18} aria-hidden="true"/></a></article><article><IconCreditCard size={38} stroke={1.4} aria-hidden="true"/><h2>Płatności online</h2><p>Integracja operatora płatności ze sklepem, stroną lub aplikacją.</p><a className="firm-outline" href="/aplikacje/platnosci-online">Poznaj płatności online <IconArrowUpRight size={18} aria-hidden="true"/></a></article><article><IconPlug size={38} stroke={1.4} aria-hidden="true"/><h2>API i integracje</h2><p>Połącz aplikacje i systemy, aby wymieniać dane potrzebne Twojej firmie.</p><a className="firm-outline" href="/aplikacje/api-i-integracje">Poznaj API i integracje <IconArrowUpRight size={18} aria-hidden="true"/></a></article><article><IconSettingsAutomation size={38} stroke={1.4} aria-hidden="true"/><h2>Automatyzacja procesów</h2><p>Usprawnij powtarzalne zadania i przepływ danych między narzędziami Twojej firmy.</p><a className="firm-outline" href="/aplikacje/automatyzacja-procesow">Poznaj automatyzację procesów <IconArrowUpRight size={18} aria-hidden="true"/></a></article><article><IconRocket size={38} stroke={1.4} aria-hidden="true"/><h2>MVP i prototypy</h2><p>Klikalny prototyp lub pierwsza działająca wersja produktu, dopasowane do Twoich celów.</p><a className="firm-outline" href="/aplikacje/mvp-i-prototypy">Poznaj MVP i prototypy <IconArrowUpRight size={18} aria-hidden="true"/></a></article><article><IconDeviceMobile size={38} stroke={1.4} aria-hidden="true"/><h2>Aplikacje PWA</h2><p>Aplikacje dostępne przez przeglądarkę, z możliwością instalacji na zgodnych urządzeniach.</p><a className="firm-outline" href="/aplikacje/aplikacje-pwa">Poznaj aplikacje PWA <IconArrowUpRight size={18} aria-hidden="true"/></a></article><article><IconCloud size={38} stroke={1.4} aria-hidden="true"/><h2>Platformy SaaS</h2><p>Produkty dostępne online, z funkcjami i modelem subskrypcji dopasowanymi do potrzeb użytkowników.</p><a className="firm-outline" href="/aplikacje/platformy-saas">Poznaj platformy SaaS <IconArrowUpRight size={18} aria-hidden="true"/></a></article><article><IconCode size={38} stroke={1.4} aria-hidden="true"/><h2>Aplikacje webowe</h2><p>Dedykowane aplikacje dostępne w przeglądarce, dopasowane do potrzeb Twojej firmy i użytkowników.</p><a className="firm-outline" href="/aplikacje/aplikacje-webowe">Poznaj aplikacje webowe <IconArrowUpRight size={18} aria-hidden="true"/></a></article><article><IconCalendar size={38} stroke={1.4} aria-hidden="true"/><h2>Systemy rezerwacji</h2><p>Rezerwacja terminów online, kalendarz i obsługa dostępności dopasowane do Twoich usług.</p><a className="firm-outline" href="/aplikacje/systemy-rezerwacji">Poznaj systemy rezerwacji <IconArrowUpRight size={18} aria-hidden="true"/></a></article><article><IconDatabase size={38} stroke={1.4} aria-hidden="true"/><h2>Systemy CRM</h2><p>Informacje o klientach i proces sprzedaży uporządkowane w systemie dopasowanym do Twojej firmy.</p><a className="firm-outline" href="/aplikacje/systemy-crm">Poznaj systemy CRM <IconArrowUpRight size={18} aria-hidden="true"/></a></article><article><IconUserCircle size={38} stroke={1.4} aria-hidden="true"/><h2>Panele klienta</h2><p>Indywidualna przestrzeń do udostępniania informacji i obsługi współpracy z klientami.</p><a className="firm-outline" href="/aplikacje/panele-klienta">Poznaj panele klienta <IconArrowUpRight size={18} aria-hidden="true"/></a></article><article><IconChartBar size={38} stroke={1.4} aria-hidden="true"/><h2>Dashboardy i raporty</h2><p>Przejrzyste zestawienia i widoki danych dopasowane do potrzeb Twojej firmy.</p><a className="firm-outline" href="/aplikacje/dashboardy-i-raporty">Poznaj dashboardy i raporty <IconArrowUpRight size={18} aria-hidden="true"/></a></article></div>
      </div></section><Contact/>
    </main><Footer/>
  </>;
}
