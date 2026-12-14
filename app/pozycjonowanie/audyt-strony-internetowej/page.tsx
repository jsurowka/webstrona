import type { Metadata } from 'next';
import { IconAdjustments, IconArrowDown, IconArrowUpRight, IconBook2, IconChartBar, IconCircleCheck, IconCode, IconDatabase, IconDeviceMobile, IconFileText, IconFilter, IconKey, IconLayoutGrid, IconLink, IconMessageCircle, IconPalette, IconPlus, IconRocket, IconRoute, IconSettings, IconShieldCheck, IconUsers } from '@tabler/icons-react';
import Navigation from '../../../components/Navigation';
import Footer from '../../../components/Footer';
import Contact from '../../../components/Contact';
import ServiceBreadcrumb from '../../../components/ServiceBreadcrumb';
import { ServiceLabel as Label, ServiceDecoration as Decoration } from '../../../components/ServiceShared';
import '../../strony-internetowe-dla-firm/service.css';
import '../../strony-one-page/one-page.css';
import '../../aplikacje/systemy-rezerwacji/booking.css';
import '../../aplikacje/dashboardy-i-raporty/dashboard.css';
import '../../aplikacje/aplikacje-webowe/web-app.css';
import '../../aplikacje/automatyzacja-procesow/automation.css';
import './audyt-strony-internetowej.css';

export const metadata: Metadata = {
  title: 'Audyt strony internetowej dla firm | Web-Boost',
  description: 'Audyt strony internetowej: analiza techniczna, użyteczność, treści i podstawy SEO. Otrzymaj raport z rekomendacjami.',
  alternates: { canonical: '/pozycjonowanie/audyt-strony-internetowej' },
};

const features = [
  { title: 'Użyteczność i UX', text: 'Sprawdzam czytelność, nawigację oraz kluczowe ścieżki i formularze na telefonie i komputerze.', icon: IconUsers },
  { title: 'Technologia i wydajność', text: 'Analizuję wybrane błędy techniczne, ładowanie strony i dostępne wskaźniki wydajności.', icon: IconSettings },
  { title: 'Treści i komunikacja', text: 'Oceniam przejrzystość oferty, strukturę treści i widoczność wezwań do działania.', icon: IconFileText },
  { title: 'Podstawy SEO', text: 'Sprawdzam wybrane elementy widoczności w wyszukiwarkach, takie jak indeksowanie i struktura nagłówków.', icon: IconChartBar },
];
const deliverables = [
  ['Cele i zakres', 'Poznaję Twoją firmę, odbiorców, istotne problemy i najważniejsze podstrony.', IconUsers],
  ['Analiza strony', 'Sprawdzam uzgodnione obszary techniczne, użyteczność, treści i podstawy SEO.', IconSettings],
  ['Raport z priorytetami', 'Przygotowuję opis problemów, przykłady i rekomendacje uporządkowane według ważności.', IconFileText],
  ['Omówienie wyników', 'Wyjaśniam wnioski, odpowiadam na pytania i proponuję kolejne kroki.', IconMessageCircle],
] as const;
const preparation = [
  ['Adres i cele', 'Podaj adres strony, najważniejsze podstrony i cele, które ma wspierać witryna.', IconLink],
  ['Problemy i odbiorcy', 'Opisz swoich klientów oraz trudności zauważone na stronie lub zgłaszane przez użytkowników.', IconUsers],
  ['Dostępne dane', 'Jeśli są dostępne, przygotuj uzgodniony dostęp do Search Console i analityki albo odpowiednie raporty.', IconChartBar],
  ['Technologia i kontakt', 'Przekaż informacje o CMS i osobę kontaktową; dodatkowe dostępy ustalimy tylko, gdy będą potrzebne.', IconKey],
] as const;
const steps = [
  { title: 'Rozmowa i cele', text: 'Poznaję Twoją stronę, odbiorców i oczekiwania.', icon: IconMessageCircle },
  { title: 'Zakres i przygotowanie', text: 'Wybieramy podstrony, obszary analizy i potrzebne dane.', icon: IconRoute },
  { title: 'Analiza i testy', text: 'Sprawdzam stronę i dokumentuję problemy oraz ich kontekst.', icon: IconSettings },
  { title: 'Raport i omówienie', text: 'Przekazuję rekomendacje i wspólnie ustalamy priorytety.', icon: IconCircleCheck },
];
const timeline = [
  ['Rozmowa i przygotowanie', 'Ustalamy cele, analizowane podstrony, zakres audytu i dostępne dane.'],
  ['Analiza i testy', 'Sprawdzam uzgodnione obszary witryny i dokumentuję obserwacje.'],
  ['Raport i priorytety', 'Porządkuję problemy, przykłady i proponowane działania w czytelnym raporcie.'],
  ['Omówienie i dalsze kroki', 'Wyjaśniam wyniki i odpowiadam na pytania; wdrożenie rekomendacji wyceniamy osobno.'],
];
const questions = [
  ['Czym jest audyt strony internetowej?', 'To analiza uzgodnionych obszarów witryny, która pomaga znaleźć problemy i możliwości poprawy. Wynikiem jest raport z rekomendacjami oraz ich omówienie.'],
  ['Co sprawdzasz podczas audytu?', 'W zależności od zakresu analizuję działanie techniczne, wydajność, użyteczność, treści i wybrane podstawy SEO. Konkretne podstrony oraz metody ustalamy przed rozpoczęciem.'],
  ['Czy audyt obejmuje poprawienie błędów?', 'Standardowo audyt obejmuje analizę, raport i omówienie. Wdrożenie poprawek możemy ustalić i wycenić osobno lub przekazać rekomendacje Twojemu wykonawcy.'],
  ['Czym audyt strony różni się od audytu SEO?', 'Audyt strony obejmuje szerszy zakres doświadczeń użytkownika i działania witryny. Audyt SEO skupia się bardziej szczegółowo na jej widoczności w wyszukiwarkach.'],
  ['Czy potrzebujesz dostępu do strony i narzędzi?', 'Część analizy można przeprowadzić bez dostępu do kont. Search Console, analityka lub dostęp do CMS mogą pomóc w wybranych obszarach; potrzebne uprawnienia ustalamy wcześniej.'],
  ['Czy audyt gwarantuje więcej klientów?', 'Nie. Audyt wskazuje problemy i możliwości poprawy, ale wyniki zależą od wdrożonych zmian, oferty, ruchu i wielu innych czynników.'],
  ['Ile kosztuje i jak długo trwa audyt?', 'Zależy to od liczby podstron, technologii, zakresu analizy i szczegółowości raportu. Wyceniam go indywidualnie po poznaniu strony i potrzeb.'],
];
const extras = [
  { title: 'Czytelne rekomendacje', text: 'Otrzymasz opis problemów i sugerowanych działań, uporządkowanych według priorytetów.', icon: IconBook2 },
  { title: 'Konsultacja wyników', text: 'Omówimy raport, odpowiem na pytania i wyjaśnię najważniejsze zalecenia.', icon: IconMessageCircle },
  { title: 'Plan dalszego rozwoju', text: 'Otrzymasz propozycję kolejnych kroków dopasowanych do potrzeb witryny.', icon: IconRoute },
];

export default function WebsiteAuditService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page website-audit-service">
      <ServiceBreadcrumb name="Audyt strony internetowej" path="/pozycjonowanie/audyt-strony-internetowej" category={{name:'Pozycjonowanie',path:'/pozycjonowanie'}} description="Audyt strony internetowej: analiza techniczna, użyteczność, treści i podstawy SEO oraz raport z rekomendacjami."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Audyt strony internetowej</Label><h1>Sprawdź, co naprawdę działa na <span>Twojej stronie.</span></h1><p>Analizuję stronę pod kątem użyteczności, działania technicznego, treści i podstaw SEO. Otrzymasz zrozumiały raport oraz plan najważniejszych usprawnień.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o projekcie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Technologia i wydajność</span><span>UX i treści</span><span>Raport i priorytety</span></div></div>
        <div className="automation-visual" aria-hidden="true"><div className="automation-panel"><div className="automation-bar"><i/><i/><i/><span>AUDYT STRONY INTERNETOWEJ</span></div><div className="automation-flow"><div className="automation-node"><IconFileText size={28} stroke={1.4}/><div><small>ANALIZA</small><strong>Strona i jej cele</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node automation-node-active"><IconAdjustments size={28} stroke={1.4}/><div><small>DIAGNOZA</small><strong>Problemy i możliwości</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node"><IconCircleCheck size={28} stroke={1.4}/><div><small>RAPORT</small><strong>Priorytety i zalecenia</strong></div></div></div></div><div className="automation-accent automation-accent-one"/><div className="automation-accent automation-accent-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Audyt strony internetowej</Label><h2>Twoja strona pod <span>lupą.</span></h2></div><p>Sprawdzam wybrane obszary witryny z perspektywy użytkownika i celów Twojej firmy. Zakres dostosowuję do projektu.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od analizy do konkretnych <span>rekomendacji.</span></h2></div><p>Przed rozpoczęciem ustalamy cele, podstrony, badane obszary, dostępy i formę raportu.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Raport i omówienie są częścią audytu. Wdrożenie zmian i dodatkowe analizy uzgadniamy osobno.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Metody i narzędzia</Label><h2>Wnioski oparte na <span>analizie.</span></h2></div><p>Łączę przegląd ekspercki z testami i dostępnymi danymi. Metody dobieram do zakresu audytu oraz technologii strony.</p></div><div className="firm-tech-grid"><article><IconSettings className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Testy i dane</span><h3>Jak sprawdzam stronę?</h3><p>Przeglądam kluczowe ścieżki na telefonie i komputerze, sprawdzam wybrane elementy techniczne i wykonuję pomiary. Jeśli są dostępne, analizuję także dane z Search Console i analityki.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Raport i priorytety</span><h3>Co otrzymasz?</h3><p>W raporcie opisuję wykryte problemy, przykłady, proponowane rozwiązania i priorytety. Omawiam wyniki, aby łatwiej było zaplanować pracę własną lub z wykonawcą.</p></article></div><div className="firm-info-strip"><strong>Co obejmuje audyt?</strong><p>Zakres i liczbę analizowanych podstron ustalamy przed rozpoczęciem. Audyt wskazuje możliwości poprawy; sam w sobie nie obejmuje wdrożenia ani nie gwarantuje wyników biznesowych.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć gotowej specyfikacji. Wspólnie ustalimy potrzebne informacje, materiały i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Liczba podstron i szablonów, zakres analizy UX, technicznej, treści i SEO, dostępność danych oraz szczegółowość raportu.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>Audyt strony a audyt <span>SEO.</span></h2></div><div><p>Audyt strony obejmuje szerszy obraz działania witryny, w tym użyteczność i podstawy techniczne. Audyt SEO skupia się głębiej na widoczności w wyszukiwarkach. Zakresy mogą się uzupełniać.</p><a className="firm-outline" href="/pozycjonowanie/audyt-seo">Poznaj audyt SEO <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od analizy do <span>rozwoju.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak przebiega <span>audyt?</span></h2></div><p>Harmonogram zależy od liczby podstron, zakresu analizy, dostępności danych oraz terminu omówienia raportu.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Termin mogą wydłużyć brak dostępów, zmiany na stronie podczas analizy, ograniczenia narzędzi oraz zwiększenie zakresu lub liczby podstron.</p></div></div></div></section>
      <section className="firm-section firm-extras" aria-labelledby="website-audit-extras-title"><Decoration/><div className="firm-wrap"><div className="firm-extras-heading"><div><Label>Pakiet dobrego startu</Label><h2 id="website-audit-extras-title">Więcej niż lista <span>błędów.</span></h2></div><p>Otrzymasz wskazówki, które pomogą Ci zrozumieć uzgodnione działania i zaplanować kolejne kroki.</p></div><div className="firm-extras-grid">{extras.map(({title,text,icon:Icon}) => <article className="firm-extra" key={title}><span className="firm-extra-icon"><Icon size={34} stroke={1.4} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-extras-footer"><p>Te dodatki otrzymujesz wraz z zamówionym rozwiązaniem.</p><a href="/kontakt#formularz">Porozmawiajmy o Twoim projekcie <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje <span>audyt strony?</span></h2><p>Koszt zależy od wielkości witryny, liczby szablonów, zakresu badań i szczegółowości raportu. Po rozmowie przygotuję indywidualną wycenę.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Audyt strony internetowej</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres, harmonogram i przewidywane koszty usług zewnętrznych.</p><a className="firm-button" href="/kontakt?pakiet=Audyt%20strony%20internetowej#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
