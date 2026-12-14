import type { Metadata } from 'next';
import { IconAdjustments, IconArrowDown, IconArrowUpRight, IconBrandWordpress, IconBrowser, IconCircleCheck, IconCode, IconDeviceMobile, IconFileText, IconKey, IconLayoutGrid, IconMessageCircle, IconPalette, IconPhoto, IconPlus, IconRefresh, IconRocket, IconSearch, IconShieldCheck, IconSitemap } from '@tabler/icons-react';
import Navigation from '../../../components/Navigation';
import Footer from '../../../components/Footer';
import Contact from '../../../components/Contact';
import ServiceBreadcrumb from '../../../components/ServiceBreadcrumb';
import { ServiceLabel as Label, ServiceDecoration as Decoration, ServiceExtras } from '../../../components/ServiceShared';
import '../../strony-internetowe-dla-firm/service.css';
import '../../strony-one-page/one-page.css';
import './redesign.css';

export const metadata: Metadata = {
  title: 'Redesign stron internetowych | Web-Boost',
  description: 'Modernizuję strony internetowe: wygląd, strukturę i funkcje dopasowuję do obecnych potrzeb firmy. Poznaj zakres redesignu i etapy współpracy.',
  alternates: { canonical: '/strony-www/redesign-stron-internetowych' },
};

const features = [
  { title: 'Świeży wygląd', text: 'Odświeżam układ, kolory i typografię, zachowując elementy marki, które warto rozwijać.', icon: IconPalette },
  { title: 'Czytelniejsza oferta', text: 'Porządkuję nawigację i treści, aby klient łatwiej znalazł informacje oraz sposób kontaktu.', icon: IconSitemap },
  { title: 'Wygoda na telefonie', text: 'Dostosowuję uzgodnione widoki do telefonów, tabletów i komputerów.', icon: IconDeviceMobile },
  { title: 'Przemyślana migracja', text: 'Przed zmianami analizujemy istniejące treści, adresy i funkcje oraz ustalamy plan ich przeniesienia.', icon: IconRefresh },
];
const deliverables = [
  ['Przegląd obecnej strony', 'Poznaję Twoją stronę, cele firmy, uwagi użytkowników oraz elementy, które wymagają zmiany lub zachowania.', IconSearch],
  ['Struktura i projekt', 'Ustalamy zakres treści i widoków, a następnie projektuję odświeżony wygląd oraz ścieżki użytkownika.', IconLayoutGrid],
  ['Wdrożenie i przeniesienie', 'Wprowadzam zaakceptowany projekt i uzgodnione treści oraz funkcje w wybranym środowisku.', IconCode],
  ['Testy i publikacja', 'Sprawdzam uzgodnione widoki, odnośniki i funkcje oraz pomagam uruchomić odświeżoną witrynę.', IconCircleCheck],
] as const;
const preparation = [
  ['Cele i obecna strona', 'Adres witryny, najważniejsze problemy i cele zmian oraz informacje o tym, co powinno pozostać.', IconBrowser],
  ['Treści i materiały marki', 'Logo, kolory, zdjęcia oraz aktualne teksty i materiały, do których masz prawa. Ustalimy, co wymaga przygotowania.', IconPhoto],
  ['Funkcje i integracje', 'Lista formularzy, integracji, wersji językowych i innych elementów, które należy zachować lub zmienić.', IconFileText],
  ['Dostępy i dane', 'W odpowiednim momencie dostęp do CMS-a, hostingu i domeny oraz dostępne informacje o analityce i ważnych adresach.', IconKey],
] as const;
const steps = [
  { title: 'Analiza strony', text: 'Poznaję obecną witrynę, potrzeby firmy i cele modernizacji.', icon: IconSearch },
  { title: 'Plan i projekt', text: 'Ustalamy zakres, strukturę oraz kierunek wizualny odświeżonej strony.', icon: IconPalette },
  { title: 'Wdrożenie zmian', text: 'Buduję zaakceptowane widoki i przenoszę uzgodnione treści oraz funkcje.', icon: IconCode },
  { title: 'Testy i uruchomienie', text: 'Sprawdzam uzgodnione elementy i publikuję stronę po akceptacji.', icon: IconRocket },
];
const timeline = [
  ['Przegląd i zakres', 'Omawiamy obecną witrynę, cele, funkcje, materiały i decyzje dotyczące migracji.'],
  ['Struktura i projekt', 'Planuję zmiany w treściach oraz układzie, przygotowuję projekt i nanoszę uzgodnione uwagi.'],
  ['Wdrożenie i przeniesienie', 'Wdrażam zaakceptowany projekt i przenoszę uzgodnione treści, funkcje oraz integracje.'],
  ['Testy i publikacja', 'Sprawdzam uzgodnione widoki, formularze i odnośniki, a następnie pomagam uruchomić stronę.'],
];
const questions = [
  ['Czym jest redesign strony internetowej?', 'To zaplanowana zmiana istniejącej witryny, która może obejmować wygląd, strukturę treści, funkcje lub technologię. Zakres ustalamy po poznaniu obecnej strony i celów firmy.'],
  ['Czy trzeba budować stronę od nowa?', 'Nie zawsze. Czasem wystarczy modernizacja obecnego rozwiązania, a w innych przypadkach korzystniejsze może być nowe wdrożenie. Decyzję podejmujemy po przeglądzie strony i poznaniu potrzeb.'],
  ['Czy mogę zachować dotychczasowe treści i adresy?', 'Tak, jeśli pozwala na to uzgodniony zakres i technologia. Przed zmianami ustalimy, które treści i adresy zachować oraz gdzie potrzebne są przekierowania.'],
  ['Czy redesign wpłynie na widoczność w Google?', 'Zmiany treści, adresów i struktury mogą wpłynąć na widoczność. W uzgodnionym zakresie planujemy migrację, przekierowania i podstawowe sprawdzenie strony, ale nie da się zagwarantować zachowania pozycji.'],
  ['Ile kosztuje i jak długo trwa redesign?', 'Cena i termin zależą od stanu obecnej strony, liczby podstron, zakresu zmian, integracji i gotowości materiałów. Wycenę i harmonogram przygotuję po poznaniu projektu.'],
];

export default function RedesignService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page redesign-service">
      <ServiceBreadcrumb name="Redesign stron internetowych" path="/strony-www/redesign-stron-internetowych" description="Redesign i modernizacja istniejących stron internetowych, obejmujące uzgodnione zmiany wyglądu, treści i funkcji."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Redesign stron internetowych</Label><h1>Twoja strona może więcej. Czas na <span>zmianę.</span></h1><p>Odświeżam strony internetowe, aby lepiej przedstawiały Twoją firmę, odpowiadały na potrzeby klientów i były wygodne w codziennym użytkowaniu.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o stronie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Nowy wygląd</span><span>Przemyślana struktura</span><span>Plan migracji</span></div></div>
        <div className="redesign-visual" aria-hidden="true"><div className="redesign-back"/><div className="redesign-window"><div className="redesign-bar"><span/><span/><span/><i/></div><div className="redesign-body"><div className="redesign-copy"><small>NOWA ODSŁONA TWOJEJ STRONY</small><strong>To, co ważne.<br/><em>W nowej formie.</em></strong><span/><span/><b>Poznaj ofertę <IconArrowUpRight size={14}/></b></div><div className="redesign-layers"><div className="redesign-wire"><i/><span/><span/><b/></div><div className="redesign-polished"><i/><span/><span/><b/></div></div></div><div className="redesign-footer"><span>Analiza</span><span>Projekt</span><span>Zmiana</span></div></div><div className="redesign-badge"><IconRefresh size={38} stroke={1.25}/></div><span className="redesign-node redesign-node-one"/><span className="redesign-node redesign-node-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Redesign strony</Label><h2>Witryna dopasowana do tego, gdzie jesteś <span>dzisiaj.</span></h2></div><p>Redesign może objąć wygląd, treści i funkcje. Zaczynamy od tego, co warto poprawić i co nadal służy Twojej firmie.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od przeglądu do nowej <span>odsłony.</span></h2></div><p>Przed rozpoczęciem ustalamy zakres zmian, treści i funkcje do zachowania oraz sposób publikacji.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Przygotowanie nowych treści i zdjęć, rozbudowane SEO, dodatkowe integracje oraz dalsza opieka mogą wymagać osobnej wyceny.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Technologia i migracja</Label><h2>Zmiany dopasowane do Twojej <span>strony.</span></h2></div><p>Wybór technologii zależy od stanu obecnej witryny, Twoich preferencji, sposobu edycji treści i zakresu funkcji.</p></div><div className="firm-tech-grid"><article><IconBrandWordpress className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy warto rozwinąć obecne rozwiązanie</span><h3>Modernizacja WordPressa</h3><p>Jeśli obecna konfiguracja na to pozwala, możemy odświeżyć witrynę w WordPressie. Uzgodnimy zakres zmian, potrzebne aktualizacje i sposób edycji treści.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy potrzebna jest przebudowa</span><h3>Nowe wdrożenie</h3><p>Możemy też przygotować stronę od nowa, np. w Next.js lub na odpowiednio dobranym CMS-ie. Wybór zależy od potrzeb, możliwości migracji i budżetu.</p></article></div><div className="firm-info-strip"><strong>Co z adresami i widocznością?</strong><p>Ustalimy, które treści i adresy zachować, oraz zaplanujemy przekierowania tam, gdzie adresy się zmienią. Zakres kontroli SEO i kopii zapasowej uzgadniamy przed publikacją; wyniki w wyszukiwarkach mogą się zmieniać.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć gotowej specyfikacji. Wspólnie ustalimy potrzebne informacje, materiały i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Stan i technologia obecnej strony, liczba podstron, zakres projektu, ilość treści do przeniesienia, integracje, wersje językowe i dostępność materiałów. Ustalimy też, kto przygotowuje treści i potrzebne dostępy.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Zakres zmian</Label><h2>Odświeżenie czy nowa <span>strona?</span></h2></div><div><p>Jeśli obecna witryna ma dobrą podstawę, wystarczą uzgodnione zmiany. Gdy ogranicza rozwój lub wymaga większej przebudowy, możemy zaplanować nowe wdrożenie i przeniesienie potrzebnych treści.</p><div className="firm-actions"><a className="firm-outline" href="/strony-www/strony-internetowe-dla-firm">Poznaj strony firmowe <IconArrowUpRight size={18} aria-hidden="true"/></a><a className="firm-outline" href="/strony-www/projektowanie-ui-ux">Poznaj projektowanie UI/UX <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od obecnej strony do <span>zmiany.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak przebiega <span>redesign?</span></h2></div><p>Termin ustalamy indywidualnie po poznaniu obecnej witryny, zakresu zmian i dostępności materiałów.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na dostęp lub akceptacje, brak treści, nieudokumentowane funkcje, zmiana zakresu i dodatkowe integracje mogą wpłynąć na termin.</p></div></div></div></section>
      <ServiceExtras/>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje redesign <span>strony?</span></h2><p>Koszt zależy od stanu obecnej witryny, zakresu zmian i liczby treści do przeniesienia. Po rozmowie przygotuję indywidualną wycenę.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Redesign strony internetowej</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres projektu, przeniesienia treści i funkcji oraz potrzebne dostępy.</p><a className="firm-button" href="/kontakt?pakiet=Redesign%20stron%20internetowych#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
