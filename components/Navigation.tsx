'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { IconArrowUpRight, IconChevronDown, IconMenu2, IconX, IconWorld, IconLayoutDashboard, IconShoppingCart, IconCode, IconPalette, IconRocket, IconSearch, IconMapPin, IconChartBar, IconShield, IconCloud, IconSettings, IconDatabase, IconPlug, IconDeviceDesktop, IconSparkles } from '@tabler/icons-react';

const menus = [
  { title: 'Strony www', groups: [
    { title: 'Tworzenie stron', items: [
      ['Strony internetowe dla firm', 'Profesjonalna obecność Twojej firmy w sieci.', IconWorld],
      ['Strony One Page', 'Cała oferta na jednej stronie.', IconLayoutDashboard],
      ['Landing Page', 'Strony sprzedażowe i kampanijne.', IconRocket],
      ['Sklepy internetowe', 'Kompleksowe rozwiązania e-commerce.', IconShoppingCart],
      ['Dedykowane serwisy WWW', 'Rozbudowane strony z indywidualnymi funkcjami.', IconCode],
    ] },
    { title: 'Projektowanie i rozwój', items: [
      ['Projektowanie UI/UX', 'Autorskie projekty interfejsów.', IconPalette],
      ['Redesign stron internetowych', 'Modernizacja istniejącej witryny.', IconLayoutDashboard],
      ['Strony WordPress', 'Elastyczne strony z systemem CMS.', IconWorld],
      ['Strony Next.js', 'Dedykowane rozwiązania programistyczne.', IconCode],
      ['Optymalizacja wydajności', 'Szybsze i lepiej zoptymalizowane strony.', IconRocket],
    ] },
  ] },
  { title: 'Aplikacje', groups: [
    { title: 'Systemy biznesowe', items: [
      ['Systemy rezerwacji', 'Rezerwacje online 24/7.', IconLayoutDashboard],
      ['Systemy CRM', 'Zarządzanie klientami i sprzedażą.', IconDatabase],
      ['Panele klienta', 'Indywidualne strefy klienta.', IconDeviceDesktop],
      ['Dashboardy i raporty', 'Wizualizacja danych biznesowych.', IconChartBar],
    ] },
    { title: 'Development', items: [
      ['Aplikacje webowe', 'Dedykowane produkty cyfrowe.', IconCode],
      ['Platformy SaaS', 'Aplikacje w modelu subskrypcyjnym.', IconCloud],
      ['Aplikacje PWA', 'Aplikacje dostępne przez przeglądarkę.', IconDeviceDesktop],
      ['MVP i prototypy', 'Pierwsza wersja produktu cyfrowego.', IconRocket],
    ] },
    { title: 'Integracje i automatyzacje', items: [
      ['Automatyzacja procesów', 'Usprawnianie działania firmy.', IconSettings],
      ['API i integracje', 'Łączenie aplikacji i systemów.', IconPlug],
      ['Płatności online', 'Integracja systemów płatniczych.', IconShoppingCart],
      ['Dedykowane systemy', 'Rozwiązania na indywidualne zamówienie.', IconCode],
    ] },
  ] },
  { title: 'Pozycjonowanie', groups: [
    { title: 'Pozycjonowanie SEO', items: [
      ['Pozycjonowanie Google', 'Rozwój widoczności organicznej.', IconSearch],
      ['Pozycjonowanie lokalne', 'Widoczność w Twoim regionie.', IconMapPin],
      ['Audyt SEO', 'Analiza i plan optymalizacji.', IconChartBar],
      ['Wizytówka Google', 'Optymalizacja Profilu Firmy w Google.', IconMapPin],
      ['Techniczne SEO', 'Optymalizacja struktury i indeksowania.', IconSettings],
    ] },
    { title: 'GEO i wyszukiwarki AI', items: [
      ['Pozycjonowanie GEO', 'Widoczność w odpowiedziach AI.', IconSearch],
      ['Widoczność w ChatGPT', 'Optymalizacja treści pod wyszukiwanie AI.', IconSearch],
      ['Widoczność w Perplexity', 'Rozwój obecności w wyszukiwarkach AI.', IconWorld],
      ['AI Search Optimization', 'Kompleksowa strategia widoczności AI.', IconRocket],
    ] },
    { title: 'Optymalizacja i analityka', items: [
      ['Content marketing', 'Treści wspierające widoczność.', IconPalette],
      ['Core Web Vitals', 'Optymalizacja doświadczenia użytkownika.', IconRocket],
      ['Analityka internetowa', 'Monitorowanie ruchu i konwersji.', IconChartBar],
      ['Audyt strony internetowej', 'Analiza techniczna i jakościowa.', IconSearch],
    ] },
  ] },
  { title: 'Opieka', groups: [
    { title: 'Opieka techniczna', items: [
      ['Opieka WordPress', 'Regularne utrzymanie witryny.', IconSettings],
      ['Aktualizacje stron', 'Aktualizacje systemów i wtyczek.', IconWorld],
      ['Naprawa stron WWW', 'Diagnostyka i usuwanie błędów.', IconSettings],
      ['Rozwój stron i aplikacji', 'Dodawanie nowych funkcjonalności.', IconCode],
    ] },
    { title: 'Hosting i infrastruktura', items: [
      ['Hosting stron WWW', 'Środowisko dla Twojej witryny.', IconCloud],
      ['Domeny i DNS', 'Konfiguracja domen internetowych.', IconWorld],
      ['Poczta firmowa', 'Profesjonalne skrzynki e-mail.', IconDeviceDesktop],
      ['Migracje stron', 'Przenoszenie stron i systemów.', IconDatabase],
    ] },
    { title: 'Bezpieczeństwo', items: [
      ['Zabezpieczanie stron WWW', 'Ograniczanie ryzyka ataków.', IconShield],
      ['Kopie zapasowe', 'Ochrona danych i przywracanie.', IconDatabase],
      ['Monitoring stron', 'Monitorowanie dostępności.', IconChartBar],
      ['Usuwanie infekcji', 'Diagnostyka i czyszczenie witryn.', IconShield],
    ] },
  ] },
] as const;

export default function Navigation() {
  const [active, setActive] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const hoverPreview = useRef(false);

  useEffect(() => {
    function dismiss(event: PointerEvent) { if (!headerRef.current?.contains(event.target as Node)) { setActive(null); setMobileOpen(false); } }
    function escape(event: KeyboardEvent) { if (event.key === 'Escape') { if (active !== null) triggerRefs.current[active]?.focus(); setActive(null); if (active === null) setMobileOpen(false); } }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', dismiss); document.removeEventListener('keydown', escape); };
  }, [active]);

  function close() { setActive(null); setMobileOpen(false); }

  return <header className="site-nav-header" ref={headerRef} onMouseLeave={() => { if (window.matchMedia('(min-width: 1101px) and (hover: hover)').matches) setActive(null); }}>
    <div className="nav-notice">
      <div className="nav-notice-pattern" aria-hidden="true">{Array.from({ length: 10 }, (_, index) => <span className={`nav-notice-shape ${index % 2 === 0 ? 'is-cross' : 'is-square'}`} key={index}/>)}</div>
      <a href="/kontakt#formularz" onClick={close}><span>Masz pomysł na projekt?</span> <strong>Porozmawiajmy o nim</strong><IconArrowUpRight size={15} stroke={2} aria-hidden="true"/></a>
    </div>
    <div className="site-nav-inner">
      <a href="/" aria-label="Web-Boost, strona główna" className="site-nav-logo" onClick={close}><Image src="/logo.webp" alt="Web-Boost" width={150} height={64} priority/></a>
      <button className="site-nav-toggle" type="button" aria-expanded={mobileOpen} aria-controls="main-navigation" onClick={() => { setMobileOpen(!mobileOpen); setActive(null); }}>{mobileOpen ? 'Zamknij' : 'Menu'} {mobileOpen ? <IconX size={21} aria-hidden="true"/> : <IconMenu2 size={21} aria-hidden="true"/>}</button>
      <nav id="main-navigation" aria-label="Nawigacja główna" className={`site-nav ${mobileOpen ? 'is-mobile-open' : ''}`} onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setActive(null); }}>
        <div className="site-nav-links">
          {menus.map((menu, index) => <div className="site-nav-item" key={menu.title}>
            <button type="button" ref={el => { triggerRefs.current[index] = el; }} aria-expanded={active === index} aria-controls={`nav-panel-${index}`} onClick={() => { if (active === index && hoverPreview.current) { hoverPreview.current = false; return; } hoverPreview.current = false; setActive(active === index ? null : index); }} onMouseEnter={() => { if (window.matchMedia('(min-width: 1101px) and (hover: hover)').matches && active !== index) { hoverPreview.current = true; setActive(index); } }}>{menu.title}<IconChevronDown size={15} stroke={1.8} aria-hidden="true"/></button>
            <div className="mega-panel" id={`nav-panel-${index}`} hidden={active !== index}>
              <div className="mega-groups">{menu.groups.map(group => <section className="mega-group" key={group.title}><h2>{group.title}</h2><ul>{group.items.map(([title, description, Icon]) => <li key={title}><a href={title === 'Strony internetowe dla firm' ? '/strony-www/strony-internetowe-dla-firm' : title === 'Strony One Page' ? '/strony-www/strona-one-page' : title === 'Landing Page' ? '/strony-www/landing-page' : title === 'Sklepy internetowe' ? '/strony-www/sklepy-internetowe' : title === 'Dedykowane serwisy WWW' ? '/strony-www/dedykowane-serwisy-www' : title === 'Projektowanie UI/UX' ? '/strony-www/projektowanie-ui-ux' : title === 'Redesign stron internetowych' ? '/strony-www/redesign-stron-internetowych' : title === 'Strony WordPress' ? '/strony-www/strony-wordpress' : title === 'Strony Next.js' ? '/strony-www/strony-nextjs' : title === 'Optymalizacja wydajności' ? '/strony-www/optymalizacja-wydajnosci' : title === 'Systemy rezerwacji' ? '/aplikacje/systemy-rezerwacji' : title === 'Systemy CRM' ? '/aplikacje/systemy-crm' : title === 'Panele klienta' ? '/aplikacje/panele-klienta' : title === 'Dashboardy i raporty' ? '/aplikacje/dashboardy-i-raporty' : title === 'Aplikacje webowe' ? '/aplikacje/aplikacje-webowe' : title === 'Platformy SaaS' ? '/aplikacje/platformy-saas' : title === 'Aplikacje PWA' ? '/aplikacje/aplikacje-pwa' : title === 'MVP i prototypy' ? '/aplikacje/mvp-i-prototypy' : title === 'Automatyzacja procesów' ? '/aplikacje/automatyzacja-procesow' : title === 'API i integracje' ? '/aplikacje/api-i-integracje' : title === 'Płatności online' ? '/aplikacje/platnosci-online' : title === 'Dedykowane systemy' ? '/aplikacje/dedykowane-systemy' : title === 'Pozycjonowanie Google' ? '/pozycjonowanie/pozycjonowanie-google' : title === 'Pozycjonowanie lokalne' ? '/pozycjonowanie/pozycjonowanie-lokalne' : title === 'Audyt SEO' ? '/pozycjonowanie/audyt-seo' : title === 'Wizytówka Google' ? '/pozycjonowanie/wizytowka-google' : title === 'Techniczne SEO' ? '/pozycjonowanie/techniczne-seo' : title === 'Pozycjonowanie GEO' ? '/pozycjonowanie/pozycjonowanie-geo' : title === 'Widoczność w ChatGPT' ? '/pozycjonowanie/widocznosc-w-chatgpt' : title === 'Widoczność w Perplexity' ? '/pozycjonowanie/widocznosc-w-perplexity' : title === 'AI Search Optimization' ? '/pozycjonowanie/ai-search-optimization' : title === 'Content marketing' ? '/pozycjonowanie/content-marketing' : title === 'Core Web Vitals' ? '/pozycjonowanie/core-web-vitals' : title === 'Analityka internetowa' ? '/pozycjonowanie/analityka-internetowa' : title === 'Audyt strony internetowej' ? '/pozycjonowanie/audyt-strony-internetowej' : `/kontakt?pakiet=${encodeURIComponent(title)}#formularz`} onClick={close}><span className="mega-icon"><Icon size={20} stroke={1.6} aria-hidden="true"/></span><span><strong>{title}</strong><small>{description}</small></span></a></li>)}</ul></section>)}</div>
              <aside className="mega-aside"><IconSparkles className="mega-aside-mark" size={27} stroke={1.4} aria-hidden="true"/><div><h2>Nie wiesz, czego potrzebujesz?</h2><p>Opowiedz mi o swoim pomyśle. Wspólnie znajdziemy rozwiązanie dla Twojej firmy.</p><a href="/kontakt#formularz" onClick={close}>Bezpłatna wycena <IconArrowUpRight size={17} aria-hidden="true"/></a></div></aside>
            </div>
          </div>)}
          <a className="site-nav-direct" href="/portfolio" onClick={close}>Portfolio</a><a className="site-nav-direct" href="/kontakt" onClick={close}>Kontakt</a>
          <a className="site-nav-mobile-cta" href="/kontakt#formularz" onClick={close}>Bezpłatna wycena <IconArrowUpRight size={17} aria-hidden="true"/></a>
        </div>
      </nav>
      <a className="site-nav-cta" href="/kontakt#formularz" onClick={close}>Bezpłatna wycena <IconArrowUpRight size={17} aria-hidden="true"/></a>
    </div>
  </header>;
}
