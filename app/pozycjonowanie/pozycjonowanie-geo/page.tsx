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
import './geo.css';

export const metadata: Metadata = {
  title: 'Pozycjonowanie GEO – widoczność w AI | Web-Boost',
  description: 'Pozycjonowanie GEO: analiza dostępności i treści oraz rozwój widoczności marki w wyszukiwarkach i odpowiedziach AI. Poznaj zakres i wycenę.',
  alternates: { canonical: '/pozycjonowanie/pozycjonowanie-geo' },
};

const features = [
  { title: 'Analiza pytań i widoczności', text: 'Ustalamy pytania ważne dla klientów i sprawdzamy przykładowe odpowiedzi w wybranych narzędziach AI.', icon: IconChartBar },
  { title: 'Dostępność informacji', text: 'Sprawdzam dostępność kluczowych treści dla wyszukiwarek i wybranych robotów, uwzględniając decyzje właściciela strony.', icon: IconSettings },
  { title: 'Treści i wiarygodność', text: 'Analizuję informacje o ofercie i proponuję czytelne, aktualne treści przydatne odbiorcom.', icon: IconFileText },
  { title: 'Pomiar i rozwój', text: 'Omawiam obserwacje, cytowania i dostępne dane o ruchu; wyniki testów mogą różnić się między pytaniami i w czasie.', icon: IconRoute },
];
const deliverables = [
  ['Analiza punktu wyjścia', 'Poznaję ofertę, odbiorców, dostępne dane i wybrane pytania związane z działalnością firmy.', IconUsers],
  ['Ocena treści i dostępności', 'Sprawdzam uzgodnione podstrony, informacje o firmie i techniczne możliwości dostępu do treści.', IconSettings],
  ['Plan i usprawnienia', 'Przygotowuję rekomendacje oraz realizuję uzgodnione zmiany lub przekazuję je zespołowi.', IconCode],
  ['Weryfikacja i omówienie', 'Omawiam wykonane prace i wyniki powtarzalnych testów na uzgodnionym zestawie pytań.', IconCircleCheck],
] as const;
const preparation = [
  ['Oferta i odbiorcy', 'Opisz usługi, klientów, wyróżniki firmy i pytania, na które chcesz odpowiadać.', IconUsers],
  ['Treści i źródła', 'Przygotuj aktualne informacje o ofercie, materiały eksperckie i źródła potwierdzające podawane fakty.', IconFileText],
  ['Dane i analityka', 'Jeśli istnieją, udostępnij uzgodnione dane z Search Console i narzędzi analitycznych.', IconChartBar],
  ['Dostępy i decyzje', 'Na właściwym etapie przygotuj uzgodniony dostęp do CMS oraz kontakt do osób zatwierdzających treści i zmiany.', IconKey],
] as const;
const steps = [
  { title: 'Rozmowa i analiza', text: 'Poznaję firmę, odbiorców, treści i pytania istotne dla klientów.', icon: IconMessageCircle },
  { title: 'Plan i priorytety', text: 'Ustalamy zakres analizy, dostępności treści i sposobu pomiaru.', icon: IconRoute },
  { title: 'Uzgodnione usprawnienia', text: 'Przygotowuję rekomendacje lub wdrażam uzgodnione zmiany.', icon: IconCode },
  { title: 'Obserwacja i omówienie', text: 'Omawiam testy wybranych pytań, źródła i kolejne działania.', icon: IconCircleCheck },
];
const timeline = [
  ['Rozmowa i przygotowanie', 'Ustalamy cele, odbiorców, ważne pytania, narzędzia i potrzebne materiały.'],
  ['Analiza obecności i treści', 'Sprawdzam wybrane odpowiedzi, cytowane źródła oraz dostępność uzgodnionych podstron.'],
  ['Plan i wdrożenie', 'Omawiam priorytety i realizuję uzgodnione zmiany albo przekazuję rekomendacje.'],
  ['Weryfikacja i rozwój', 'Porównuję wyniki testów wybranych pytań i omawiam dostępne dane oraz dalsze działania.'],
];
const questions = [
  ['Czym jest pozycjonowanie GEO?', 'GEO, czyli Generative Engine Optimization, to działania rozwijające dostępność i jakość informacji, które mogą być wykorzystywane w odpowiedziach wyszukiwarek i narzędzi AI.'],
  ['Czy GEO zastępuje SEO?', 'Nie. GEO korzysta z wielu podstaw SEO, takich jak dostępność i jakość treści, a dodatkowo uwzględnia sposób prezentowania odpowiedzi przez wybrane narzędzia AI.'],
  ['Czy można zagwarantować cytowanie lub polecenie firmy przez AI?', 'Nie. Odpowiedzi zmieniają się zależnie od narzędzia, pytania i czasu. Nie kontroluję wyboru źródeł ani treści generowanych przez dostawców.'],
  ['Czy potrzebuję specjalnych znaczników lub pliku llms.txt?', 'Nie ma uniwersalnego pliku ani znacznika gwarantującego obecność w odpowiedziach AI. Google nie wymaga specjalnych plików ani schema dla swoich funkcji generatywnych.'],
  ['Jak mierzy się efekty GEO?', 'Możemy okresowo sprawdzać uzgodniony zestaw pytań i źródeł oraz analizować dostępne dane o ruchu. Wyniki są zmienne, a część interakcji nie prowadzi do kliknięcia.'],
  ['Czy trzeba pozwolić wszystkim robotom AI na dostęp?', 'Nie. Właściciel decyduje o dostępie zgodnie ze swoimi celami. Roboty wyszukiwania i treningu mogą pełnić różne funkcje, dlatego ustawienia omawiamy indywidualnie.'],
  ['Ile kosztuje i jak długo trwa GEO?', 'Zależy to od liczby podstron, zakresu analizy, treści, wdrożeń i sposobu monitorowania. Wycenę i harmonogram przygotuję po poznaniu potrzeb.'],
];
const extras = [
  { title: 'Czytelne wskazówki', text: 'Otrzymasz objaśnienia uzgodnionych rekomendacji dotyczących treści i dostępności strony.', icon: IconBook2 },
  { title: 'Konsultacja wyników', text: 'Omówimy wykonane działania, wyniki testów i Twoje pytania.', icon: IconMessageCircle },
  { title: 'Plan kolejnych działań', text: 'Otrzymasz propozycje kolejnych kroków dopasowanych do potrzeb witryny.', icon: IconRoute },
];

export default function GeoService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page geo-service">
      <ServiceBreadcrumb name="Pozycjonowanie GEO" path="/pozycjonowanie/pozycjonowanie-geo" category={{name:'Pozycjonowanie',path:'/pozycjonowanie'}} description="Pozycjonowanie GEO obejmujące analizę dostępności i jakości treści oraz obserwację odpowiedzi narzędzi AI."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Pozycjonowanie GEO</Label><h1>Twoja marka w świecie <span>odpowiedzi AI.</span></h1><p>Pomagam rozwijać dostępność i jakość informacji o firmie, aby wspierać jej widoczność w wyszukiwarkach i odpowiedziach AI.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o projekcie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Analiza pytań</span><span>Treści i dostępność</span><span>Obserwacja wyników</span></div></div>
        <div className="automation-visual" aria-hidden="true"><div className="automation-panel"><div className="automation-bar"><i/><i/><i/><span>WIDOCZNOŚĆ W AI</span></div><div className="automation-flow"><div className="automation-node"><IconFileText size={28} stroke={1.4}/><div><small>PYTANIA</small><strong>Potrzeby odbiorców</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node automation-node-active"><IconAdjustments size={28} stroke={1.4}/><div><small>TREŚCI</small><strong>Informacje i źródła</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node"><IconCircleCheck size={28} stroke={1.4}/><div><small>OBSERWACJA</small><strong>Odpowiedzi i wnioski</strong></div></div></div></div><div className="automation-accent automation-accent-one"/><div className="automation-accent automation-accent-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Pozycjonowanie GEO</Label><h2>Informacje gotowe na nowe <span>pytania.</span></h2></div><p>Działania dobieramy do oferty, odbiorców, dostępnych danych i wybranych narzędzi AI.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od analizy do rozwoju <span>treści.</span></h2></div><p>Przed rozpoczęciem ustalamy pytania, zakres analizy, odpowiedzialność za zmiany i sposób obserwacji.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Zakres wdrożeń, dodatkowe analizy i dalszą współpracę ustalamy przed rozpoczęciem prac.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Technologia i integracje</Label><h2>GEO oparte na dobrych <span>podstawach.</span></h2></div><p>Podejście dobieram do strony, odbiorców, wybranych narzędzi i preferencji właściciela.</p></div><div className="firm-tech-grid"><article><IconSettings className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Dostępność dla wyszukiwarek</span><h3>Podstawy techniczne</h3><p>Sprawdzam dostępność ważnych podstron i ustawienia robotów w uzgodnionym zakresie. Decyzję o dostępie poszczególnych robotów podejmuje właściciel strony.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Informacje dla odbiorców</span><h3>Treści i wiarygodność</h3><p>Analizuję przejrzystość informacji, aktualność oferty i źródła potwierdzające fakty. Proponuję treści pomocne użytkownikom, dopasowane do celów firmy.</p></article></div><div className="firm-info-strip"><strong>Jak mierzymy postępy?</strong><p>Porównuję obserwacje dla uzgodnionych pytań, sprawdzam cytowane źródła i dostępne dane o ruchu. Odpowiedzi AI są zmienne, a nie każda interakcja prowadzi do wizyty na stronie.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć gotowej specyfikacji. Wspólnie ustalimy potrzebne informacje, materiały i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Liczba podstron i pytań, zakres analizy treści, wybrane narzędzia, wdrożenia oraz dostępność danych i materiałów.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>GEO czy tradycyjne <span>SEO?</span></h2></div><div><p>GEO rozwija widoczność informacji w odpowiedziach AI i korzysta z podstaw SEO. Oba obszary mogą się uzupełniać; zakres dobierzemy do potrzeb Twojej firmy.</p><a className="firm-outline" href="/pozycjonowanie">Poznaj usługi SEO <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od analizy do <span>rozwoju.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak przebiega praca nad <span>GEO?</span></h2></div><p>Harmonogram ustalamy po poznaniu zakresu analizy, liczby pytań, treści i dostępności materiałów.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na materiały, dostępy lub akceptacje, zmiany zakresu, dodatkowe integracje i nieprzewidziane ograniczenia usług zewnętrznych mogą wpłynąć na termin.</p></div></div></div></section>
      <section className="firm-section firm-extras" aria-labelledby="geo-extras-title"><Decoration/><div className="firm-wrap"><div className="firm-extras-heading"><div><Label>Pakiet dobrego startu</Label><h2 id="geo-extras-title">Więcej niż lista <span>zmian.</span></h2></div><p>Otrzymasz wskazówki, które pomogą Ci zrozumieć uzgodnione działania i zaplanować kolejne kroki.</p></div><div className="firm-extras-grid">{extras.map(({title,text,icon:Icon}) => <article className="firm-extra" key={title}><span className="firm-extra-icon"><Icon size={34} stroke={1.4} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-extras-footer"><p>Te dodatki otrzymujesz wraz z zamówionym rozwiązaniem.</p><a href="/kontakt#formularz">Porozmawiajmy o Twoim projekcie <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje <span>GEO?</span></h2><p>Koszt zależy od zakresu analizy, treści, wdrożeń i obserwacji wybranych narzędzi. Po rozmowie przygotuję indywidualną wycenę.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Pozycjonowanie GEO</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres, harmonogram i przewidywane koszty usług zewnętrznych.</p><a className="firm-button" href="/kontakt?pakiet=Pozycjonowanie%20GEO#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
