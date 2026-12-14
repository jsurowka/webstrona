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
import './technical.css';

export const metadata: Metadata = {
  title: 'Techniczne SEO strony internetowej | Web-Boost',
  description: 'Techniczne SEO: analiza indeksowania, struktury i wydajności oraz wdrażanie uzgodnionych usprawnień. Poznaj zakres prac i wycenę.',
  alternates: { canonical: '/pozycjonowanie/techniczne-seo' },
};

const features = [
  { title: 'Dostępność i indeksowanie', text: 'Sprawdzam dostępne sygnały dotyczące indeksowania, dyrektyw dla robotów i mapy strony.', icon: IconSettings },
  { title: 'Adresy i struktura', text: 'Analizuję przekierowania, adresy kanoniczne, strukturę URL oraz linkowanie wewnętrzne.', icon: IconRoute },
  { title: 'Wydajność i renderowanie', text: 'Sprawdzam dostępne dane o wydajności oraz sposób udostępniania treści, uwzględniając technologię witryny.', icon: IconChartBar },
  { title: 'Dane strukturalne', text: 'W uzgodnionym zakresie analizuję lub wdrażam znaczniki odpowiadające widocznym treściom strony.', icon: IconCode },
];
const deliverables = [
  ['Analiza techniczna', 'Sprawdzam uzgodnione aspekty witryny, dostępne dane i ograniczenia obecnej technologii.', IconSettings],
  ['Plan usprawnień', 'Przygotowuję listę ustaleń, priorytetów i zmian możliwych do wykonania w uzgodnionym zakresie.', IconFileText],
  ['Wdrożenie zmian', 'Realizuję uzgodnione poprawki lub przygotowuję zalecenia dla zespołu odpowiedzialnego za witrynę.', IconCode],
  ['Weryfikacja i omówienie', 'Sprawdzam wykonane zmiany w uzgodnionym zakresie i omawiam dalsze rekomendacje.', IconCircleCheck],
] as const;
const preparation = [
  ['Witryna i cele', 'Przekaż adres strony, opisz jej technologię, ważne podstrony i problemy, które chcesz rozwiązać.', IconLayoutGrid],
  ['Dane i analityka', 'Jeśli istnieją, przygotuj odpowiednie uprawnienia do Search Console i uzgodnionych narzędzi analitycznych.', IconChartBar],
  ['Historia zmian', 'Zbierz informacje o migracjach, zmianach adresów, przebudowie strony oraz wcześniejszych wdrożeniach SEO.', IconFileText],
  ['Dostępy i decyzje', 'Na właściwym etapie przygotuj uzgodnione dostępy do CMS, hostingu lub repozytorium i kontakt do osoby technicznej.', IconKey],
] as const;
const steps = [
  { title: 'Rozmowa i analiza', text: 'Poznaję stronę, cele, technologię i dostępne dane.', icon: IconMessageCircle },
  { title: 'Plan i priorytety', text: 'Ustalamy najważniejsze problemy, zakres i sposób wdrożenia zmian.', icon: IconRoute },
  { title: 'Uzgodnione poprawki', text: 'Wdrażam ustalone zmiany lub przekazuję zalecenia zespołowi.', icon: IconCode },
  { title: 'Weryfikacja i omówienie', text: 'Sprawdzam zakres wdrożonych zmian i omawiam dalsze kroki.', icon: IconCircleCheck },
];
const timeline = [
  ['Rozmowa i przygotowanie', 'Ustalamy cele, zakres prac, technologię strony, materiały i potrzebne dostępy.'],
  ['Analiza techniczna', 'Sprawdzam uzgodnione elementy witryny oraz dane dostępne w narzędziach.'],
  ['Plan i wdrożenie', 'Omawiam priorytety i realizuję uzgodnione poprawki albo przekazuję zalecenia do wdrożenia.'],
  ['Weryfikacja i przekazanie', 'Sprawdzam wykonane zmiany w uzgodnionym zakresie i omawiam dalsze działania.'],
];
const questions = [
  ['Czym jest techniczne SEO?', 'To praca nad technicznymi elementami strony, które mogą wpływać na dostępność treści dla użytkowników i wyszukiwarek oraz sposób ich indeksowania.'],
  ['Czym różni się techniczne SEO od audytu SEO?', 'Audyt może obejmować szerszą analizę i rekomendacje. Techniczne SEO skupia się na technicznych podstawach witryny i może obejmować uzgodnione wdrożenia.'],
  ['Czy wdrożenie poprawek jest w cenie?', 'Zakres ustalamy przed rozpoczęciem. Może obejmować analizę i uzgodnione wdrożenia albo same zalecenia dla Twojego zespołu.'],
  ['Czy potrzebujesz dostępu do strony?', 'Część analizy można przeprowadzić bez dostępu. Do pełniejszej diagnozy lub wdrożeń mogą być potrzebne uzgodnione uprawnienia do Search Console, CMS, hostingu lub repozytorium.'],
  ['Czy poprawki gwarantują indeksowanie lub wyższe pozycje?', 'Nie. Usprawnienia pomagają usuwać wybrane przeszkody, ale o indeksowaniu i wynikach decyduje wyszukiwarka oraz wiele czynników poza kontrolą wykonawcy.'],
  ['Czy można zoptymalizować WordPress i Next.js?', 'Tak. Sposób analizy i wdrożenia zależy od technologii, konfiguracji i dostępów. Zakres ustalamy po poznaniu witryny.'],
  ['Ile kosztuje i jak długo trwa techniczne SEO?', 'Zależy to od wielkości strony, liczby problemów, technologii, zakresu wdrożeń i dostępności danych. Wycenę i termin przygotuję po analizie potrzeb.'],
];
const extras = [
  { title: 'Czytelne wskazówki', text: 'Otrzymasz objaśnienia uzgodnionych zmian i wskazówki dotyczące dalszej pracy ze stroną.', icon: IconBook2 },
  { title: 'Konsultacja wyników', text: 'Omówimy wykonane działania, odpowiem na pytania i wyjaśnię najważniejsze ustalenia.', icon: IconMessageCircle },
  { title: 'Plan kolejnych działań', text: 'Otrzymasz propozycje kolejnych kroków dopasowanych do potrzeb witryny.', icon: IconRoute },
];

export default function TechnicalSeoService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page technical-seo-service">
      <ServiceBreadcrumb name="Techniczne SEO" path="/pozycjonowanie/techniczne-seo" category={{name:'Pozycjonowanie',path:'/pozycjonowanie'}} description="Techniczne SEO obejmujące analizę witryny i wdrażanie uzgodnionych usprawnień technicznych."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Techniczne SEO</Label><h1>Zadbaj o techniczne <span>podstawy strony.</span></h1><p>Analizuję techniczne elementy witryny i pomagam wdrażać usprawnienia wspierające dostępność treści oraz pracę wyszukiwarek.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o projekcie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Analiza techniczna</span><span>Uzgodnione wdrożenia</span><span>Weryfikacja</span></div></div>
        <div className="automation-visual" aria-hidden="true"><div className="automation-panel"><div className="automation-bar"><i/><i/><i/><span>TECHNICZNE SEO</span></div><div className="automation-flow"><div className="automation-node"><IconFileText size={28} stroke={1.4}/><div><small>ANALIZA</small><strong>Indeksowanie i struktura</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node automation-node-active"><IconAdjustments size={28} stroke={1.4}/><div><small>WDROŻENIE</small><strong>Uzgodnione poprawki</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node"><IconCircleCheck size={28} stroke={1.4}/><div><small>WERYFIKACJA</small><strong>Zmiany i wnioski</strong></div></div></div></div><div className="automation-accent automation-accent-one"/><div className="automation-accent automation-accent-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Techniczne SEO</Label><h2>Techniczne podstawy Twojej <span>witryny.</span></h2></div><p>Zakres prac dopasowujemy do technologii witryny, dostępnych danych i celów Twojej firmy.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od diagnozy do uzgodnionych <span>zmian.</span></h2></div><p>Przed rozpoczęciem ustalamy zakres analizy, odpowiedzialność za wdrożenia, potrzebne dostępy i termin prac.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Zakres wdrożeń, dodatkowe analizy i dalszą współpracę ustalamy przed rozpoczęciem prac.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Technologia i integracje</Label><h2>Technologia dopasowana do Twojej <span>witryny.</span></h2></div><p>Sposób pracy dobieram do technologii, konfiguracji strony, dostępnych danych i preferencji klienta.</p></div><div className="firm-tech-grid"><article><IconSettings className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Indeksowanie i struktura</span><h3>Podstawy techniczne</h3><p>Analizuję m.in. indeksowanie, przekierowania, adresy kanoniczne, strukturę linków i mapę strony. Dalsze działania zależą od ustaleń i technologii witryny.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Wydajność i prezentacja danych</span><h3>Dane i działanie strony</h3><p>Sprawdzam dostępne dane o wydajności i renderowaniu oraz uzgodnione znaczniki danych strukturalnych. Zakres zmian zależy od projektu i dostępów.</p></article></div><div className="firm-info-strip"><strong>Jak sprawdzam zmiany?</strong><p>Po wdrożeniu weryfikuję uzgodnione elementy i przekazuję informacje o wykonanych pracach. Widoczność zmian w wyszukiwarkach może wymagać czasu i nie jest gwarantowana.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć gotowej specyfikacji. Wspólnie ustalimy potrzebne informacje, materiały i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Wielkość i technologia strony, liczba problemów, zakres wdrożeń, dostęp do narzędzi oraz historia zmian witryny.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>Analiza czy wdrożenie <span>zmian?</span></h2></div><div><p>Analiza pomaga ustalić problemy i priorytety. Uzgodnione poprawki mogę wdrożyć lub przekazać jako zalecenia Twojemu zespołowi. Zakres i odpowiedzialności ustalamy przed rozpoczęciem.</p><a className="firm-outline" href="/pozycjonowanie">Poznaj usługi SEO <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od analizy do <span>usprawnień.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak przebiega techniczne <span>SEO?</span></h2></div><p>Termin ustalamy po poznaniu wielkości witryny, zakresu analizy i wdrożeń oraz dostępności materiałów i danych.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na materiały, dostępy lub akceptacje, zmiany zakresu, dodatkowe integracje i nieprzewidziane ograniczenia usług zewnętrznych mogą wpłynąć na termin.</p></div></div></div></section>
      <section className="firm-section firm-extras" aria-labelledby="technical-extras-title"><Decoration/><div className="firm-wrap"><div className="firm-extras-heading"><div><Label>Pakiet dobrego startu</Label><h2 id="technical-extras-title">Więcej niż lista <span>zmian.</span></h2></div><p>Otrzymasz wskazówki, które pomogą Ci zrozumieć uzgodnione działania i zaplanować kolejne kroki.</p></div><div className="firm-extras-grid">{extras.map(({title,text,icon:Icon}) => <article className="firm-extra" key={title}><span className="firm-extra-icon"><Icon size={34} stroke={1.4} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-extras-footer"><p>Te dodatki otrzymujesz wraz z zamówionym rozwiązaniem.</p><a href="/kontakt#formularz">Porozmawiajmy o Twoim projekcie <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje techniczne <span>SEO?</span></h2><p>Koszt zależy od wielkości i technologii strony, zakresu analizy i wdrożeń oraz dostępnych danych. Po rozmowie przygotuję indywidualną wycenę.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Techniczne SEO</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres, harmonogram i przewidywane koszty usług zewnętrznych.</p><a className="firm-button" href="/kontakt?pakiet=Techniczne%20SEO#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
