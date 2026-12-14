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
import './perplexity.css';

export const metadata: Metadata = {
  title: 'Widoczność w Perplexity dla firm | Web-Boost',
  description: 'Widoczność w Perplexity: analiza pytań, źródeł i dostępności strony oraz rozwój treści. Poznaj zakres współpracy i wycenę.',
  alternates: { canonical: '/pozycjonowanie/widocznosc-w-perplexity' },
};

const features = [
  { title: 'Pytania klientów', text: 'Ustalamy pytania związane z ofertą i sprawdzamy przykładowe odpowiedzi Perplexity oraz wskazane źródła.', icon: IconMessageCircle },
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
  ['Analiza odpowiedzi i treści', 'Sprawdzam wybrane odpowiedzi Perplexity, źródła oraz dostępność uzgodnionych podstron.'],
  ['Plan i wdrożenie', 'Omawiam priorytety i realizuję uzgodnione zmiany albo przekazuję rekomendacje.'],
  ['Weryfikacja i rozwój', 'Porównuję wyniki testów wybranych pytań i omawiam dostępne dane oraz dalsze działania.'],
];
const questions = [
  ['Na czym polega usługa widoczności w Perplexity?', 'To analiza pytań, odpowiedzi i cytowanych źródeł oraz praca nad dostępnością i jakością informacji o firmie w uzgodnionym zakresie.'],
  ['Czy możesz zagwarantować cytowanie firmy przez Perplexity?', 'Nie. Odpowiedzi i źródła zależą od pytania, kontekstu, trybu wyszukiwania i czasu. Nie kontroluję doboru źródeł ani treści odpowiedzi.'],
  ['Czym różnią się PerplexityBot i Perplexity-User?', 'Według dokumentacji Perplexity pierwszy robot służy do wyszukiwania i indeksowania stron, a drugi pobiera strony w odpowiedzi na działania użytkownika. Perplexity-User zasadniczo ignoruje reguły robots.txt.'],
  ['Czy muszę udostępnić stronę robotom Perplexity?', 'Nie. Decyzję o dostępie podejmuje właściciel. Dostęp do treści może wpływać na możliwość ich wykorzystania w wyszukiwaniu, ale nie gwarantuje cytowania.'],
  ['Jak mierzy się efekty?', 'Możemy powtarzać testy uzgodnionych pytań, sprawdzać cytowane źródła i analizować dostępny ruch odsyłający. Wyniki są zmienne, a nie każda odpowiedź prowadzi do kliknięcia.'],
  ['Czy usługa zastępuje SEO lub GEO?', 'Nie. Dostępność witryny i jakość informacji są wspólnymi podstawami, a analiza Perplexity skupia się na jednym narzędziu i uzgodnionych pytaniach.'],
  ['Ile kosztuje i jak długo trwa współpraca?', 'Zależy to od liczby podstron i pytań, zakresu analizy, treści, wdrożeń i monitorowania. Wycenę i harmonogram przygotuję po poznaniu potrzeb.'],
];
const extras = [
  { title: 'Czytelne wskazówki', text: 'Otrzymasz objaśnienia uzgodnionych rekomendacji dotyczących treści i dostępności strony.', icon: IconBook2 },
  { title: 'Konsultacja wyników', text: 'Omówimy wykonane działania, wyniki testów i Twoje pytania.', icon: IconMessageCircle },
  { title: 'Plan kolejnych działań', text: 'Otrzymasz propozycje kolejnych kroków dopasowanych do potrzeb witryny.', icon: IconRoute },
];

export default function PerplexityService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page perplexity-service">
      <ServiceBreadcrumb name="Widoczność w Perplexity" path="/pozycjonowanie/widocznosc-w-perplexity" category={{name:'Pozycjonowanie',path:'/pozycjonowanie'}} description="Analiza widoczności w Perplexity, dostępności strony oraz jakości informacji o firmie."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Widoczność w Perplexity</Label><h1>Twoja firma w świecie <span>odpowiedzi Perplexity.</span></h1><p>Pomagam rozwijać dostępność i jakość informacji o firmie, aby wspierać jej widoczność w odpowiedziach Perplexity.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o projekcie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Analiza pytań</span><span>Treści i dostępność</span><span>Obserwacja wyników</span></div></div>
        <div className="automation-visual" aria-hidden="true"><div className="automation-panel"><div className="automation-bar"><i/><i/><i/><span>WIDOCZNOŚĆ W PERPLEXITY</span></div><div className="automation-flow"><div className="automation-node"><IconFileText size={28} stroke={1.4}/><div><small>PYTANIA</small><strong>Potrzeby odbiorców</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node automation-node-active"><IconAdjustments size={28} stroke={1.4}/><div><small>TREŚCI</small><strong>Informacje i źródła</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node"><IconCircleCheck size={28} stroke={1.4}/><div><small>OBSERWACJA</small><strong>Odpowiedzi i wnioski</strong></div></div></div></div><div className="automation-accent automation-accent-one"/><div className="automation-accent automation-accent-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Widoczność w Perplexity</Label><h2>Informacje gotowe na nowe <span>pytania.</span></h2></div><p>Działania dobieramy do oferty, odbiorców, dostępnych danych i pytań ważnych dla klientów.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od analizy do rozwoju <span>treści.</span></h2></div><p>Przed rozpoczęciem ustalamy pytania, zakres analizy Perplexity, odpowiedzialność za zmiany i sposób obserwacji.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Zakres wdrożeń, dodatkowe analizy i dalszą współpracę ustalamy przed rozpoczęciem prac.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Technologia i integracje</Label><h2>Widoczność oparta na dobrych <span>podstawach.</span></h2></div><p>Podejście dobieram do strony, odbiorców, funkcji wyszukiwania Perplexity i preferencji właściciela.</p></div><div className="firm-tech-grid"><article><IconSettings className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Dostępność dla wyszukiwarek</span><h3>Podstawy techniczne</h3><p>Sprawdzam dostępność podstron oraz ustawienia PerplexityBot i Perplexity-User w uzgodnionym zakresie. O dostępie decyduje właściciel strony; mechanizmy robotów różnią się między sobą.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Informacje dla odbiorców</span><h3>Treści i wiarygodność</h3><p>Analizuję przejrzystość informacji, aktualność oferty i źródła potwierdzające fakty. Proponuję treści pomocne użytkownikom, dopasowane do celów firmy.</p></article></div><div className="firm-info-strip"><strong>Jak mierzymy postępy?</strong><p>Porównuję obserwacje dla uzgodnionych pytań i cytowane źródła oraz dostępne dane o ruchu z Perplexity. Odpowiedzi są zmienne, a nie każda interakcja prowadzi do wizyty na stronie.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć gotowej specyfikacji. Wspólnie ustalimy potrzebne informacje, materiały i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Liczba podstron i pytań, zakres analizy treści, wdrożenia, częstotliwość obserwacji oraz dostępność danych i materiałów.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>Perplexity, GEO czy tradycyjne <span>SEO?</span></h2></div><div><p>SEO i GEO obejmują szerszy zakres wyszukiwarek oraz narzędzi AI. Ta usługa skupia się na Perplexity i wybranych pytaniach; działania mogą się uzupełniać.</p><a className="firm-outline" href="/pozycjonowanie">Poznaj usługi SEO <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od analizy do <span>rozwoju.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak przebiega praca nad <span>widocznością?</span></h2></div><p>Harmonogram ustalamy po poznaniu zakresu analizy, liczby pytań, treści i dostępności materiałów.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na materiały, dostępy lub akceptacje, zmiany zakresu, dodatkowe integracje i nieprzewidziane ograniczenia usług zewnętrznych mogą wpłynąć na termin.</p></div></div></div></section>
      <section className="firm-section firm-extras" aria-labelledby="perplexity-extras-title"><Decoration/><div className="firm-wrap"><div className="firm-extras-heading"><div><Label>Pakiet dobrego startu</Label><h2 id="perplexity-extras-title">Więcej niż lista <span>zmian.</span></h2></div><p>Otrzymasz wskazówki, które pomogą Ci zrozumieć uzgodnione działania i zaplanować kolejne kroki.</p></div><div className="firm-extras-grid">{extras.map(({title,text,icon:Icon}) => <article className="firm-extra" key={title}><span className="firm-extra-icon"><Icon size={34} stroke={1.4} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-extras-footer"><p>Te dodatki otrzymujesz wraz z zamówionym rozwiązaniem.</p><a href="/kontakt#formularz">Porozmawiajmy o Twoim projekcie <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje widoczność w <span>Perplexity?</span></h2><p>Koszt zależy od zakresu analizy, liczby pytań, treści, wdrożeń i obserwacji. Po rozmowie przygotuję indywidualną wycenę.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Widoczność w Perplexity</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres, harmonogram i przewidywane koszty usług zewnętrznych.</p><a className="firm-button" href="/kontakt?pakiet=Widoczno%C5%9B%C4%87%20w%20Perplexity#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
