import type { Metadata } from 'next';
import { IconAdjustments, IconArrowDown, IconArrowUpRight, IconBook2, IconBrowser, IconCircleCheck, IconClick, IconDeviceMobile, IconFileText, IconLayersIntersect, IconLayoutGrid, IconMessageCircle, IconPalette, IconPhoto, IconPlus, IconRoute, IconRulerMeasure, IconSearch, IconShieldCheck, IconSitemap, IconUsers } from '@tabler/icons-react';
import Navigation from '../../../components/Navigation';
import Footer from '../../../components/Footer';
import Contact from '../../../components/Contact';
import ServiceBreadcrumb from '../../../components/ServiceBreadcrumb';
import { ServiceLabel as Label, ServiceDecoration as Decoration } from '../../../components/ServiceShared';
import '../../strony-internetowe-dla-firm/service.css';
import '../../strony-one-page/one-page.css';
import './ui-ux.css';

export const metadata: Metadata = {
  title: 'Projektowanie UI/UX stron i aplikacji | Web-Boost',
  description: 'Projektuję interfejsy stron i aplikacji z myślą o użytkownikach i celach firmy. Poznaj zakres projektowania UI/UX oraz etapy współpracy.',
  alternates: { canonical: '/strony-www/projektowanie-ui-ux' },
};

const features = [
  { title: 'Cel i potrzeby użytkownika', text: 'Poznaję Twoją firmę, odbiorców i zadania, które interfejs ma pomagać im wykonać.', icon: IconUsers },
  { title: 'Czytelna struktura', text: 'Planuję hierarchię treści, nawigację i ścieżki, aby ułatwić poruszanie się po produkcie.', icon: IconSitemap },
  { title: 'Spójny wygląd', text: 'Projektuję układ, typografię, kolory i elementy interfejsu dopasowane do Twojej marki.', icon: IconPalette },
  { title: 'Różne rozmiary ekranów', text: 'Uzgodnione widoki opracowuję z myślą o wygodnym korzystaniu na telefonie i komputerze.', icon: IconDeviceMobile },
];
const deliverables = [
  ['Analiza potrzeb', 'Ustalamy cele biznesowe, odbiorców, zakres widoków i dostępne informacje o użytkownikach.', IconSearch],
  ['Struktura i makiety', 'Planuję nawigację, treści i kluczowe ścieżki. W uzgodnionym zakresie przygotowuję makiety widoków.', IconSitemap],
  ['Projekt wizualny UI', 'Opracowuję wygląd widoków i najważniejsze elementy interfejsu oraz uzgodnione warianty na różne ekrany.', IconPalette],
  ['Przekazanie projektu', 'Przekazuję uzgodnione pliki i wskazówki potrzebne do wdrożenia. Interaktywny prototyp może być częścią zakresu.', IconCircleCheck],
] as const;
const preparation = [
  ['Cele i odbiorcy', 'Opisz firmę, grupy użytkowników i działania, które produkt ma im ułatwić.', IconUsers],
  ['Marka i materiały', 'Przygotuj logo, kolory, zdjęcia oraz inne materiały, do których masz prawa. Ustalimy, co zrobić z brakującymi elementami.', IconPhoto],
  ['Treści i funkcje', 'Zbierz dostępne teksty, listę widoków i funkcji oraz informacje o tym, co jest konieczne na start.', IconFileText],
  ['Inspiracje i obecny produkt', 'Pomogą przykłady, które Ci odpowiadają, oraz dostępne informacje o obecnej stronie, analityce i trudnościach użytkowników.', IconLayoutGrid],
] as const;
const steps = [
  { title: 'Rozmowa i analiza', text: 'Poznaję produkt, cele firmy, odbiorców i zakres projektu.', icon: IconMessageCircle },
  { title: 'Struktura i makiety', text: 'Planuję układ informacji oraz uzgodnione widoki i ścieżki użytkownika.', icon: IconLayersIntersect },
  { title: 'Projekt interfejsu', text: 'Opracowuję wygląd i elementy projektu, a następnie omawiamy uwagi.', icon: IconPalette },
  { title: 'Przekazanie', text: 'Przekazuję uzgodnione materiały potrzebne do dalszej pracy i wdrożenia.', icon: IconCircleCheck },
];
const timeline = [
  ['Analiza i zakres', 'Ustalamy cele, grupy użytkowników, liczbę widoków, dostępne materiały i sposób współpracy.'],
  ['Struktura i makiety', 'Porządkuję treści, planuję ścieżki i w uzgodnionym zakresie opracowuję makiety.'],
  ['Projekt wizualny i uwagi', 'Przygotowuję uzgodnione widoki, zbieram Twoje uwagi i nanoszę ustalone poprawki.'],
  ['Przekazanie materiałów', 'Porządkuję i przekazuję projekt wraz z uzgodnionymi wskazówkami do wdrożenia.'],
];
const questions = [
  ['Czym różni się UX od UI?', 'UX dotyczy doświadczenia korzystania z produktu, m.in. struktury i ścieżek użytkownika. UI obejmuje wizualne i interaktywne elementy interfejsu. Oba obszary uwzględniamy w zakresie dopasowanym do projektu.'],
  ['Czy mogę zamówić sam projekt bez kodowania?', 'Tak. Projekt UI/UX może być samodzielną usługą. Przed rozpoczęciem ustalimy pliki, widoki i materiały do przekazania; wdrożenie wymaga osobnego uzgodnienia.'],
  ['Czy otrzymam interaktywny prototyp?', 'Może być częścią projektu, jeśli uzgodnimy jego zakres. Prototyp pozwala zaprezentować wybrane przejścia i sposób działania przed wdrożeniem.'],
  ['Czy projekt uwzględnia telefony i dostępność?', 'Ustalimy widoki dla potrzebnych rozmiarów ekranów oraz zakres prac nad dostępnością, np. czytelność, kontrast i stany elementów. Ocena gotowego wdrożenia wymaga osobnych testów.'],
  ['Ile kosztuje i jak długo trwa projekt UI/UX?', 'Zależy to od liczby widoków, złożoności ścieżek, zakresu makiet i prototypu oraz dostępności materiałów. Wycenę i harmonogram przygotuję po poznaniu projektu.'],
];
const extras = [
  { title: 'Instrukcja korzystania z projektu', text: 'Otrzymasz wskazówki, jak poruszać się po przekazanych materiałach i korzystać z uzgodnionych elementów projektu.', icon: IconBook2 },
  { title: 'Konsultacja po przekazaniu', text: 'Po przekazaniu projektu porozmawiamy o pytaniach dotyczących materiałów i kolejnych kroków.', icon: IconMessageCircle },
  { title: 'Plan rozwoju projektu', text: 'Przygotuję propozycje dalszych działań dopasowanych do produktu i Twoich celów.', icon: IconRoute },
];

export default function UiUxService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page uiux-service">
      <ServiceBreadcrumb name="Projektowanie UI/UX" path="/strony-www/projektowanie-ui-ux" description="Projektowanie interfejsów UI/UX stron i aplikacji dopasowanych do potrzeb użytkowników oraz celów firmy."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Projektowanie UI/UX</Label><h1>Dobry projekt zaczyna się od <span>człowieka.</span></h1><p>Projektuję interfejsy stron i aplikacji, które łączą potrzeby Twoich użytkowników z celami firmy — od struktury po dopracowany wygląd.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o projekcie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Przemyślana struktura</span><span>Projekt dopasowany do marki</span><span>Różne rozmiary ekranów</span></div></div>
        <div className="uiux-visual" aria-hidden="true"><div className="uiux-frame"/><div className="uiux-window"><div className="uiux-bar"><span/><span/><span/><i/></div><div className="uiux-window-body"><div className="uiux-copy"><small>PROJEKTOWANIE UI/UX</small><strong>Od pomysłu<br/>do <em>interfejsu.</em></strong><span/><span/><b>Poznaj projekt <IconArrowUpRight size={14}/></b></div><div className="uiux-canvas"><div className="uiux-canvas-top"><i/><i/><i/></div><div className="uiux-canvas-body"><span/><strong/><em/><em/><b/></div></div></div><div className="uiux-footer"><span>Struktura</span><span>Projekt</span><span>Detale</span></div></div><div className="uiux-badge"><IconRulerMeasure size={38} stroke={1.25}/></div><span className="uiux-node uiux-node-one"/><span className="uiux-node uiux-node-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Projektowanie UI/UX</Label><h2>Interfejs z myślą o <span>użytkowniku.</span></h2></div><p>Dobrze zaplanowany produkt pomaga odbiorcom znaleźć potrzebne informacje i wykonać zamierzone działanie.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od potrzeb do gotowego <span>projektu.</span></h2></div><p>Przed rozpoczęciem ustalamy liczbę widoków, zakres makiet, poprawki i sposób przekazania materiałów.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Kodowanie i publikacja nie są automatycznie częścią projektu UI/UX. Badania z użytkownikami, rozbudowany prototyp, przygotowanie treści lub wdrożenie wymagają osobnego uzgodnienia.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Makiety i projekt</Label><h2>Od struktury po <span>detale.</span></h2></div><p>Sposób pracy i narzędzia dobieramy do celów, preferencji klienta, dostępnych materiałów i złożoności produktu.</p></div><div className="firm-tech-grid"><article><IconSitemap className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Plan i ścieżki</span><h3>Struktura i makiety UX</h3><p>Porządkujemy informacje i planujemy kluczowe działania. Makiety mogą pomóc omówić układ oraz kolejność treści przed opracowaniem wyglądu.</p></article><article><IconPalette className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Wygląd i interakcje</span><h3>Projekt UI i prototyp</h3><p>Projektuję uzgodnione widoki, stany i elementy wizualne. Możemy też ustalić prototyp prezentujący wybrane przejścia między ekranami.</p></article></div><div className="firm-info-strip"><strong>Jak przekazuję projekt?</strong><p>Format plików, zakres komponentów i wskazówek do wdrożenia ustalamy przed wyceną. W zależności od projektu materiały mogą zostać przygotowane np. w Figma.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć gotowej specyfikacji. Wspólnie ustalimy materiały, decyzje i zakres potrzebny na początek.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Liczba i złożoność widoków, ścieżek i stanów, zakres makiet i prototypu, liczba wersji na różne ekrany, dostępność treści oraz ustalona liczba rund poprawek.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Projekt i wdrożenie</Label><h2>Masz projekt? Możemy przejść do <span>wdrożenia.</span></h2></div><div><p>Projekt UI/UX możesz przekazać wybranemu wykonawcy. Jeśli chcesz, porozmawiajmy również o osobno wycenianym wdrożeniu strony lub serwisu.</p><div className="firm-actions"><a className="firm-outline" href="/strony-www/strony-internetowe-dla-firm">Poznaj strony firmowe <IconArrowUpRight size={18} aria-hidden="true"/></a><a className="firm-outline" href="/strony-www/dedykowane-serwisy-www">Poznaj dedykowane serwisy <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od pomysłu do przekazania <span>projektu.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak powstaje projekt <span>UI/UX?</span></h2></div><p>Termin ustalamy indywidualnie po poznaniu widoków, funkcji, materiałów i potrzebnych etapów.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na treści lub akceptacje, zmiany celów i funkcji, dodatkowe widoki oraz kolejne rundy poprawek mogą wpłynąć na termin.</p></div></div></div></section>
      <section className="firm-section firm-extras" aria-labelledby="uiux-extras-title"><Decoration/><div className="firm-wrap"><div className="firm-extras-heading"><div><Label>Pakiet dobrego startu</Label><h2 id="uiux-extras-title">Więcej niż gotowy <span>projekt.</span></h2></div><p>Wraz z projektem otrzymasz wskazówki, które pomogą Ci korzystać z materiałów i zaplanować dalszą pracę nad produktem.</p></div><div className="firm-extras-grid">{extras.map(({title,text,icon:Icon}) => <article className="firm-extra" key={title}><span className="firm-extra-icon"><Icon size={34} stroke={1.4} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-extras-footer"><p>Te dodatki otrzymujesz wraz z zamówionym projektem UI/UX.</p><a href="/kontakt#formularz">Porozmawiajmy o Twoim projekcie <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje projekt <span>UI/UX?</span></h2><p>Koszt zależy od liczby widoków, zakresu makiet, prototypu i potrzebnych materiałów. Po rozmowie przygotuję indywidualną wycenę.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Projektowanie UI/UX</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres widoków, sposób przekazania plików oraz podział pracy nad treściami.</p><a className="firm-button" href="/kontakt?pakiet=Projektowanie%20UI%2FUX#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
