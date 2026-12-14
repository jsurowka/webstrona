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
import './audit.css';

export const metadata: Metadata = {
  title: 'Audyt SEO strony internetowej | Web-Boost',
  description: 'Audyt SEO strony internetowej: analiza techniczna, treści i widoczności oraz raport z priorytetami. Poznaj zakres współpracy i wycenę.',
  alternates: { canonical: '/pozycjonowanie/audyt-seo' },
};

const features = [
  { title: 'Dostępność i indeksowanie', text: 'Sprawdzam dostępne sygnały dotyczące indeksowania, przekierowań, mapy strony oraz blokad dla robotów.', icon: IconSettings },
  { title: 'Struktura i linkowanie', text: 'Analizuję architekturę podstron, adresy URL i linkowanie wewnętrzne w uzgodnionym zakresie.', icon: IconRoute },
  { title: 'Treści i widoczność', text: 'Sprawdzam wybrane treści, nagłówki, tytuły oraz dostępne dane o widoczności strony.', icon: IconFileText },
  { title: 'Raport i priorytety', text: 'Przekazuję opis ustaleń, zalecenia i kolejność działań uwzględniającą cele oraz możliwości witryny.', icon: IconChartBar },
];
const deliverables = [
  ['Ustalenie zakresu', 'Poznaję witrynę, cele, ważne podstrony, historię zmian i dostępne dane.', IconUsers],
  ['Analiza SEO', 'Sprawdzam uzgodnione aspekty techniczne, strukturę, treści i dostępne dane analityczne.', IconSettings],
  ['Raport z rekomendacjami', 'Przygotowuję opis problemów, przykłady oraz priorytety i proponowane działania.', IconFileText],
  ['Omówienie wyników', 'Przedstawiam wnioski, odpowiadam na pytania i omawiam możliwe kolejne kroki.', IconMessageCircle],
] as const;
const preparation = [
  ['Adres i cel analizy', 'Przekaż adres witryny, opisz ofertę, cele i obszary, które budzą Twoje wątpliwości.', IconLayoutGrid],
  ['Dane i analityka', 'Jeśli istnieją, przygotuj odpowiednie uprawnienia do Search Console i uzgodnionych narzędzi analitycznych.', IconChartBar],
  ['Historia zmian', 'Zbierz informacje o migracjach, zmianach adresów, dotychczasowym SEO i ważnych terminach.', IconFileText],
  ['Dostępy i decyzje', 'Jeśli analiza tego wymaga, przygotuj uzgodniony dostęp do CMS oraz kontakt do osoby technicznej.', IconKey],
] as const;
const steps = [
  { title: 'Rozmowa i zakres', text: 'Poznaję witrynę, cele, priorytetowe obszary i dostępne dane.', icon: IconMessageCircle },
  { title: 'Analiza strony', text: 'Sprawdzam uzgodnione aspekty techniczne, strukturę i treści.', icon: IconSettings },
  { title: 'Raport i priorytety', text: 'Porządkuję ustalenia i przygotowuję rekomendacje kolejnych prac.', icon: IconFileText },
  { title: 'Omówienie audytu', text: 'Wyjaśniam wyniki i odpowiadam na pytania dotyczące dalszych kroków.', icon: IconChartBar },
];
const timeline = [
  ['Rozmowa i przygotowanie', 'Ustalamy cele, zakres audytu, ważne podstrony, materiały i potrzebne dostępy.'],
  ['Analiza techniczna i treści', 'Sprawdzam uzgodnione elementy witryny oraz dane dostępne w narzędziach.'],
  ['Opracowanie raportu', 'Opisuję ustalenia, przykłady i rekomendacje, uwzględniając ich priorytet.'],
  ['Przekazanie i konsultacja', 'Przekazuję raport, omawiam wnioski i odpowiadam na pytania dotyczące kolejnych działań.'],
];
const questions = [
  ['Czym jest audyt SEO?', 'To analiza uzgodnionych elementów witryny i dostępnych danych, której wynikiem są ustalenia oraz rekomendacje dalszych działań.'],
  ['Co otrzymam po audycie?', 'Raport z opisem ustaleń, przykładami i priorytetami oraz konsultację, podczas której omówimy rekomendacje. Szczegółowy zakres ustalamy przed rozpoczęciem.'],
  ['Czy audyt obejmuje wdrożenie poprawek?', 'Sam audyt obejmuje analizę i rekomendacje. Wdrożenie zmian możemy ustalić i wycenić osobno.'],
  ['Czy potrzebujesz dostępu do strony?', 'Wstępną analizę części elementów można wykonać bez dostępu. Dostęp do Search Console, analityki lub CMS może rozszerzyć zakres wniosków; wymagane uprawnienia ustalimy wcześniej.'],
  ['Czy audyt gwarantuje wyższe pozycje?', 'Nie. Audyt pomaga wskazać problemy i możliwości, ale rezultaty zależą od wdrożeń, konkurencji i czynników poza naszą kontrolą.'],
  ['Ile kosztuje i jak długo trwa audyt?', 'Zależy to od wielkości i złożoności witryny, zakresu analizy, dostępności danych oraz uzgodnionych materiałów. Wycenę i termin przygotuję po poznaniu strony.'],
  ['Czy mogę przekazać raport własnemu programiście?', 'Tak. Raport można wykorzystać do zaplanowania prac z osobą odpowiedzialną za stronę. Zakres ewentualnej pomocy we wdrożeniu ustalamy osobno.'],
];
const extras = [
  { title: 'Czytelne wskazówki', text: 'Otrzymasz objaśnienia rekomendacji i przykłady pomagające zaplanować wdrożenie.', icon: IconBook2 },
  { title: 'Konsultacja wyników', text: 'Omówimy raport, odpowiem na Twoje pytania i wyjaśnię najważniejsze ustalenia.', icon: IconMessageCircle },
  { title: 'Plan kolejnych działań', text: 'Otrzymasz uporządkowane propozycje kolejnych kroków dopasowanych do witryny.', icon: IconRoute },
];

export default function SeoAuditService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page seo-audit-service">
      <ServiceBreadcrumb name="Audyt SEO" path="/pozycjonowanie/audyt-seo" category={{name:'Pozycjonowanie',path:'/pozycjonowanie'}} description="Audyt SEO obejmujący analizę witryny, dostępnych danych oraz raport z rekomendacjami."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Audyt SEO</Label><h1>Sprawdź, co zatrzymuje <span>Twoją stronę.</span></h1><p>Analizuję stronę i dostępne dane, aby wskazać problemy SEO oraz zaplanować konkretne działania rozwojowe.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o projekcie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Analiza strony</span><span>Raport z priorytetami</span><span>Konsultacja</span></div></div>
        <div className="automation-visual" aria-hidden="true"><div className="automation-panel"><div className="automation-bar"><i/><i/><i/><span>AUDYT SEO</span></div><div className="automation-flow"><div className="automation-node"><IconFileText size={28} stroke={1.4}/><div><small>ANALIZA</small><strong>Technika i treści</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node automation-node-active"><IconAdjustments size={28} stroke={1.4}/><div><small>RAPORT</small><strong>Ustalenia i priorytety</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node"><IconCircleCheck size={28} stroke={1.4}/><div><small>KOLEJNE KROKI</small><strong>Plan działań</strong></div></div></div></div><div className="automation-accent automation-accent-one"/><div className="automation-accent automation-accent-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Audyt SEO</Label><h2>Zrozum swoją stronę <span>od podstaw.</span></h2></div><p>Zakres audytu dopasowujemy do witryny, dostępnych danych i celów Twojej firmy.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od analizy do planu <span>działania.</span></h2></div><p>Przed rozpoczęciem ustalamy zakres analizy, potrzebne dostępy, formę raportu i termin jego przekazania.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Audyt obejmuje analizę i rekomendacje. Wdrożenie poprawek, dodatkowe analizy i dalsza współpraca wymagają osobnych ustaleń.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Technologia i integracje</Label><h2>Analiza dopasowana do Twojej <span>witryny.</span></h2></div><p>Zakres i narzędzia analizy dobieram do wielkości strony, technologii, dostępnych danych i celów firmy.</p></div><div className="firm-tech-grid"><article><IconSettings className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Dostępność i technologia</span><h3>Techniczna analiza SEO</h3><p>Sprawdzam m.in. indeksowanie, przekierowania, strukturę linków, mapę strony oraz dostępne dane o wydajności i korzystaniu z witryny.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Treści i architektura</span><h3>Treści i struktura</h3><p>Analizuję wybrane podstrony, nagłówki, tytuły, linkowanie i dopasowanie treści do potrzeb odbiorców. Zakres szczegółowych analiz ustalamy indywidualnie.</p></article></div><div className="firm-info-strip"><strong>Co znajduje się w raporcie?</strong><p>Raport zawiera opis ustaleń, przykłady i propozycje działań uporządkowane według priorytetów. Wnioski zależą od uzgodnionego zakresu i dostępnych danych.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć gotowej specyfikacji. Wspólnie ustalimy potrzebne informacje, materiały i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Wielkość i złożoność strony, zakres analizy, liczba badanych podstron, dostęp do narzędzi oraz historia zmian witryny.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>Audyt czy wdrożenie <span>zmian?</span></h2></div><div><p>Audyt wskazuje ustalenia i rekomendacje. Zmiany może wdrożyć Twój zespół albo możemy osobno ustalić i wycenić pomoc we wdrożeniu oraz dalszą współpracę.</p><a className="firm-outline" href="/pozycjonowanie">Poznaj usługi SEO <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od analizy do <span>rekomendacji.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak przebiega <span>audyt SEO?</span></h2></div><p>Termin ustalamy po poznaniu wielkości witryny, zakresu analizy i dostępności materiałów oraz danych.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na materiały, dostępy lub akceptacje, zmiany zakresu, dodatkowe integracje i nieprzewidziane ograniczenia usług zewnętrznych mogą wpłynąć na termin.</p></div></div></div></section>
      <section className="firm-section firm-extras" aria-labelledby="audit-extras-title"><Decoration/><div className="firm-wrap"><div className="firm-extras-heading"><div><Label>Pakiet dobrego startu</Label><h2 id="audit-extras-title">Więcej niż lista <span>problemów.</span></h2></div><p>Otrzymasz materiały i wskazówki, które pomogą Ci zrozumieć wyniki i zaplanować kolejne działania.</p></div><div className="firm-extras-grid">{extras.map(({title,text,icon:Icon}) => <article className="firm-extra" key={title}><span className="firm-extra-icon"><Icon size={34} stroke={1.4} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-extras-footer"><p>Te dodatki otrzymujesz wraz z zamówionym rozwiązaniem.</p><a href="/kontakt#formularz">Porozmawiajmy o Twoim projekcie <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje <span>audyt SEO?</span></h2><p>Koszt zależy od wielkości i złożoności witryny, zakresu analizy oraz dostępnych danych. Po rozmowie przygotuję indywidualną wycenę.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Audyt SEO</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres, harmonogram i przewidywane koszty usług zewnętrznych.</p><a className="firm-button" href="/kontakt?pakiet=Audyt%20SEO#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
