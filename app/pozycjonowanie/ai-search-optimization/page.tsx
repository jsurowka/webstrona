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
import './ai-search.css';

export const metadata: Metadata = {
  title: 'AI Search Optimization dla firm | Web-Boost',
  description: 'AI Search Optimization: strategia widoczności w wyszukiwarkach i odpowiedziach AI, analiza treści, dostępności strony i efektów działań.',
  alternates: { canonical: '/pozycjonowanie/ai-search-optimization' },
};

const features = [
  { title: 'Pytania klientów', text: 'Ustalamy pytania klientów i porównujemy wybrane odpowiedzi oraz wskazane źródła w uzgodnionych narzędziach AI.', icon: IconMessageCircle },
  { title: 'Dostępność strony', text: 'Analizuję dostępność ważnych podstron dla wyszukiwania, uwzględniając decyzje właściciela witryny.', icon: IconSettings },
  { title: 'Informacje o firmie', text: 'Sprawdzam czytelność i aktualność treści o ofercie oraz proponuję uzgodnione usprawnienia.', icon: IconFileText },
  { title: 'Obserwacja zmian', text: 'Porównuję testy wybranych pytań i dostępne dane o ruchu; odpowiedzi i cytowania mogą się zmieniać.', icon: IconChartBar },
];
const deliverables = [
  ['Analiza punktu wyjścia', 'Poznaję ofertę, odbiorców i pytania, które mają znaczenie dla Twojej firmy.', IconUsers],
  ['Ocena odpowiedzi i strony', 'Sprawdzam wybrane odpowiedzi i ich źródła oraz dostępność uzgodnionych treści.', IconSettings],
  ['Plan i usprawnienia', 'Przygotowuję rekomendacje i realizuję uzgodnione zmiany albo przekazuję je zespołowi.', IconCode],
  ['Weryfikacja i omówienie', 'Omawiam wykonane prace i wyniki powtarzalnych testów uzgodnionych pytań.', IconCircleCheck],
] as const;
const preparation = [
  ['Oferta i klienci', 'Opisz usługi, klientów, wyróżniki firmy i pytania zadawane przez odbiorców.', IconUsers],
  ['Treści i fakty', 'Przygotuj aktualne informacje o ofercie, materiały eksperckie i źródła potwierdzające fakty.', IconFileText],
  ['Dane i analityka', 'Jeśli istnieją, przygotuj uzgodnione dane analityczne i dostępne informacje o ruchu na stronie.', IconChartBar],
  ['Dostępy i decyzje', 'Na właściwym etapie przygotuj uzgodniony dostęp do CMS i kontakt do osób zatwierdzających zmiany.', IconKey],
] as const;
const steps = [
  { title: 'Rozmowa i analiza', text: 'Poznaję firmę, odbiorców i pytania ważne dla klientów.', icon: IconMessageCircle },
  { title: 'Plan i priorytety', text: 'Ustalamy zakres analizy strony, odpowiedzi i sposobu pomiaru.', icon: IconRoute },
  { title: 'Uzgodnione usprawnienia', text: 'Przygotowuję rekomendacje lub wdrażam uzgodnione zmiany.', icon: IconCode },
  { title: 'Obserwacja i omówienie', text: 'Omawiam testy pytań, źródła i kolejne działania.', icon: IconCircleCheck },
];
const timeline = [
  ['Rozmowa i przygotowanie', 'Ustalamy cele, odbiorców, ważne pytania i potrzebne materiały.'],
  ['Analiza odpowiedzi i treści', 'Sprawdzam wybrane odpowiedzi w uzgodnionych narzędziach, ich źródła oraz dostępność podstron.'],
  ['Plan i wdrożenie', 'Omawiam priorytety i realizuję uzgodnione zmiany albo przekazuję rekomendacje.'],
  ['Weryfikacja i rozwój', 'Porównuję wyniki testów wybranych pytań i omawiam dostępne dane oraz dalsze działania.'],
];
const questions = [
  ['Czym jest AI Search Optimization?', 'To planowanie i rozwijanie dostępności, jakości oraz wiarygodności informacji o firmie z myślą o wyszukiwarkach i odpowiedziach AI. Zakres narzędzi i działań ustalamy indywidualnie.'],
  ['Jakie narzędzia obejmuje usługa?', 'W zależności od odbiorców i celów możemy analizować wybrane funkcje wyszukiwania Google, ChatGPT, Perplexity lub inne narzędzia. Listę i sposób testów uzgadniamy przed rozpoczęciem.'],
  ['Czy gwarantujesz obecność lub cytowanie firmy?', 'Nie. Odpowiedzi i źródła zależą od narzędzia, pytania, kontekstu i czasu. Nie kontroluję sposobu ich wyboru ani nie gwarantuję pozycji, cytowania czy liczby klientów.'],
  ['Czym AI Search Optimization różni się od SEO i GEO?', 'Te pojęcia mają wspólne obszary. SEO obejmuje widoczność w wyszukiwarkach, a GEO i AI Search koncentrują się na odpowiedziach AI. Konkretne zadania i kanały ustalamy według potrzeb firmy.'],
  ['Czy potrzebuję specjalnej schemy albo pliku dla AI?', 'Nie ma jednego pliku ani specjalnego rodzaju schemy, które gwarantują widoczność w AI. W Google funkcje generatywne nie wymagają specjalnych danych strukturalnych; stosujemy je tam, gdzie odpowiadają treści i mają uzasadnienie.'],
  ['Jak mierzy się efekty działań?', 'Porównujemy wyniki powtarzanych testów uzgodnionych pytań, źródła i wzmianki oraz dostępny ruch i konwersje. Odpowiedzi mogą się różnić, a część interakcji nie prowadzi do kliknięcia.'],
  ['Ile kosztuje i jak długo trwa współpraca?', 'Zależy to od liczby serwisów, narzędzi i pytań, zakresu analizy, wdrożeń oraz obserwacji. Wycenę i harmonogram przygotuję po poznaniu potrzeb.'],
];
const extras = [
  { title: 'Czytelne wskazówki', text: 'Otrzymasz objaśnienia uzgodnionych rekomendacji dotyczących treści i dostępności strony.', icon: IconBook2 },
  { title: 'Konsultacja wyników', text: 'Omówimy wykonane działania, wyniki testów i Twoje pytania.', icon: IconMessageCircle },
  { title: 'Plan kolejnych działań', text: 'Otrzymasz propozycje kolejnych kroków dopasowanych do potrzeb witryny.', icon: IconRoute },
];

export default function AiSearchService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page ai-search-service">
      <ServiceBreadcrumb name="AI Search Optimization" path="/pozycjonowanie/ai-search-optimization" category={{name:'Pozycjonowanie',path:'/pozycjonowanie'}} description="Strategia widoczności firmy w wyszukiwarkach i odpowiedziach AI: analiza, rozwój treści i dostępności strony."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>AI Search Optimization</Label><h1>Twoja firma w świecie <span>wyszukiwania AI.</span></h1><p>Pomagam rozwijać widoczność firmy w wyszukiwarkach i odpowiedziach AI — od analizy pytań klientów po treści, dostępność strony i ocenę rezultatów.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o projekcie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Analiza pytań</span><span>Treści i dostępność</span><span>Obserwacja wyników</span></div></div>
        <div className="automation-visual" aria-hidden="true"><div className="automation-panel"><div className="automation-bar"><i/><i/><i/><span>AI SEARCH OPTIMIZATION</span></div><div className="automation-flow"><div className="automation-node"><IconFileText size={28} stroke={1.4}/><div><small>PYTANIA</small><strong>Potrzeby odbiorców</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node automation-node-active"><IconAdjustments size={28} stroke={1.4}/><div><small>TREŚCI</small><strong>Informacje i źródła</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node"><IconCircleCheck size={28} stroke={1.4}/><div><small>OBSERWACJA</small><strong>Odpowiedzi i wnioski</strong></div></div></div></div><div className="automation-accent automation-accent-one"/><div className="automation-accent automation-accent-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>AI Search Optimization</Label><h2>Informacje gotowe na nowe <span>pytania.</span></h2></div><p>Działania dobieramy do oferty, odbiorców, dostępnych danych i pytań ważnych dla klientów.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od analizy do rozwoju <span>treści.</span></h2></div><p>Przed rozpoczęciem ustalamy pytania, narzędzia, zakres analizy, odpowiedzialność za zmiany i sposób obserwacji.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Zakres wdrożeń, dodatkowe analizy i dalszą współpracę ustalamy przed rozpoczęciem prac.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Technologia i integracje</Label><h2>Widoczność oparta na dobrych <span>podstawach.</span></h2></div><p>Podejście dobieram do witryny, odbiorców, wybranych narzędzi wyszukiwania i preferencji właściciela.</p></div><div className="firm-tech-grid"><article><IconSettings className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Dostępność dla wyszukiwarek</span><h3>Podstawy techniczne</h3><p>Sprawdzam indeksowanie, dostępność treści oraz ustawienia robotów wyszukiwania i mechanizmów pobierania stron. Zasady dostępu ustalamy z właścicielem, uwzględniając różnice między usługami.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Informacje dla odbiorców</span><h3>Treści i wiarygodność</h3><p>Analizuję przejrzystość informacji, aktualność oferty i źródła potwierdzające fakty. Proponuję treści pomocne użytkownikom, dopasowane do celów firmy.</p></article></div><div className="firm-info-strip"><strong>Jak mierzymy postępy?</strong><p>Porównuję odpowiedzi i cytowane źródła dla uzgodnionych pytań w wybranych narzędziach oraz dostępne dane o ruchu. Wyniki są zmienne, a nie każda odpowiedź prowadzi do wizyty na stronie.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć gotowej specyfikacji. Wspólnie ustalimy potrzebne informacje, materiały i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Liczba podstron i pytań, zakres analizy treści, wdrożenia, częstotliwość obserwacji oraz dostępność danych i materiałów.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>AI Search, GEO czy tradycyjne <span>SEO?</span></h2></div><div><p>SEO wspiera widoczność w wyszukiwarkach, a GEO i AI Search Optimization opisują działania związane z odpowiedziami AI. Ich zakresy się przenikają — wspólnie wybierzemy kanały, pytania i priorytety.</p><a className="firm-outline" href="/pozycjonowanie">Poznaj usługi SEO <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od analizy do <span>rozwoju.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak przebiega praca nad <span>widocznością?</span></h2></div><p>Harmonogram ustalamy po poznaniu zakresu analizy, liczby pytań, treści i dostępności materiałów.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na materiały, dostępy lub akceptacje, zmiany zakresu, dodatkowe integracje i nieprzewidziane ograniczenia usług zewnętrznych mogą wpłynąć na termin.</p></div></div></div></section>
      <section className="firm-section firm-extras" aria-labelledby="ai-search-extras-title"><Decoration/><div className="firm-wrap"><div className="firm-extras-heading"><div><Label>Pakiet dobrego startu</Label><h2 id="ai-search-extras-title">Więcej niż lista <span>zmian.</span></h2></div><p>Otrzymasz wskazówki, które pomogą Ci zrozumieć uzgodnione działania i zaplanować kolejne kroki.</p></div><div className="firm-extras-grid">{extras.map(({title,text,icon:Icon}) => <article className="firm-extra" key={title}><span className="firm-extra-icon"><Icon size={34} stroke={1.4} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-extras-footer"><p>Te dodatki otrzymujesz wraz z zamówionym rozwiązaniem.</p><a href="/kontakt#formularz">Porozmawiajmy o Twoim projekcie <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje strategia <span>AI Search?</span></h2><p>Koszt zależy od zakresu analizy, liczby pytań, treści, wdrożeń i obserwacji. Po rozmowie przygotuję indywidualną wycenę.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>AI Search Optimization</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres, harmonogram i przewidywane koszty usług zewnętrznych.</p><a className="firm-button" href="/kontakt?pakiet=AI%20Search%20Optimization#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
