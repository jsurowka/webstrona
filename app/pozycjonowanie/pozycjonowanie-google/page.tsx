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
import './seo.css';

export const metadata: Metadata = {
  title: 'Pozycjonowanie Google dla firm | Web-Boost',
  description: 'Pozycjonowanie Google dopasowane do Twojej firmy: analiza, optymalizacja strony, rozwój treści i raportowanie. Poznaj zakres współpracy i wycenę.',
  alternates: { canonical: '/pozycjonowanie/pozycjonowanie-google' },
};

const features = [
  { title: 'Analiza i strategia', text: 'Poznaję Twoją ofertę, odbiorców, konkurencję i zapytania związane z działalnością firmy.', icon: IconChartBar },
  { title: 'Optymalizacja strony', text: 'Sprawdzam techniczne podstawy witryny, strukturę podstron, linkowanie wewnętrzne i elementy treści.', icon: IconSettings },
  { title: 'Rozwój wartościowych treści', text: 'Planuję treści odpowiadające na potrzeby odbiorców i dopasowane do uzgodnionych celów.', icon: IconFileText },
  { title: 'Pomiar i dalsze działania', text: 'Analizuję dostępne dane, omawiam wykonane prace i na ich podstawie ustalamy kolejne priorytety.', icon: IconRoute },
];
const deliverables = [
  ['Analiza punktu wyjścia', 'Sprawdzam witrynę, dostępne dane z wyszukiwarki, ofertę i otoczenie konkurencyjne.', IconChartBar],
  ['Plan działań SEO', 'Ustalamy cele, priorytetowe podstrony, zakres prac, odpowiedzialności i sposób raportowania.', IconLayoutGrid],
  ['Optymalizacja i treści', 'Realizuję uzgodnione prace techniczne i treściowe lub przygotowuję zalecenia do wdrożenia.', IconCode],
  ['Analiza i rozwój', 'Monitoruję uzgodnione wskaźniki i przedstawiam wnioski oraz propozycje kolejnych kroków.', IconCircleCheck],
] as const;
const preparation = [
  ['Oferta i cele', 'Opisz usługi, obszar działania, grupę klientów oraz cele, na których najbardziej Ci zależy.', IconUsers],
  ['Dostępy do witryny', 'Na właściwym etapie przygotuj uzgodnione dostępy do CMS, hostingu lub osoby odpowiedzialnej za wdrożenia.', IconKey],
  ['Dane i analityka', 'Jeśli istnieją, udostępnij odpowiednie uprawnienia do Google Search Console i narzędzi analitycznych.', IconChartBar],
  ['Materiały i decyzje', 'Zbierz informacje o ofercie, dotychczasowych działaniach, konkurentach i osobach zatwierdzających zmiany.', IconFileText],
] as const;
const steps = [
  { title: 'Rozmowa i analiza', text: 'Poznaję firmę, witrynę, cele oraz dostępne dane.', icon: IconMessageCircle },
  { title: 'Strategia i priorytety', text: 'Ustalamy zakres, odpowiedzialności i kolejność prac.', icon: IconRoute },
  { title: 'Optymalizacja i treści', text: 'Realizuję uzgodnione działania lub przygotowuję zalecenia do wdrożenia.', icon: IconCode },
  { title: 'Pomiar i rozwój', text: 'Omawiam dane, wykonane prace i kolejne rekomendacje.', icon: IconChartBar },
];
const timeline = [
  ['Analiza i plan', 'Poznaję ofertę, stan witryny i dostępne dane, a następnie ustalamy priorytety i zakres współpracy.'],
  ['Podstawy techniczne i treści', 'Przygotowuję lub wdrażam uzgodnione usprawnienia struktury, indeksowania i najważniejszych podstron.'],
  ['Systematyczny rozwój', 'Rozwijamy treści i realizujemy kolejne zadania zgodnie z uzgodnionym planem i budżetem.'],
  ['Pomiar i aktualizacja planu', 'Analizuję dostępne dane oraz wykonane prace i omawiam propozycje kolejnych działań.'],
];
const questions = [
  ['Czym jest pozycjonowanie Google?', 'To działania rozwijające witrynę i jej treści tak, aby pomagać wyszukiwarce w ich zrozumieniu, a użytkownikom w znalezieniu potrzebnych informacji.'],
  ['Kiedy pojawią się efekty SEO?', 'Czas zależy m.in. od stanu witryny, konkurencji, zakresu prac i tempa wdrożeń. Niektóre zmiany mogą być widoczne wcześniej, inne wymagają wielu miesięcy; konkretnych wyników nie da się zagwarantować.'],
  ['Czy gwarantujesz pierwsze miejsce w Google?', 'Nie. Wyniki wyszukiwania zmieniają się i zależą również od czynników poza kontrolą wykonawcy. Ustalamy zakres pracy oraz sposób pomiaru, a nie gwarantowaną pozycję.'],
  ['Co obejmuje współpraca SEO?', 'Zakres ustalamy indywidualnie. Może obejmować analizę, optymalizację techniczną i treści, plan rozwoju witryny oraz raportowanie.'],
  ['Czy mogę pozycjonować stronę WordPress lub Next.js?', 'Tak. Plan i sposób wdrożenia zależą od technologii, dostępu do strony oraz jej obecnego stanu. Wspólnie ustalamy, kto realizuje zmiany.'],
  ['Ile kosztuje pozycjonowanie?', 'Cena zależy od stanu i wielkości witryny, konkurencji oraz zakresu prac i treści. Po analizie przygotuję propozycję współpracy i wycenę.'],
  ['Czym SEO różni się od Google Ads?', 'SEO dotyczy rozwoju widoczności w bezpłatnych wynikach wyszukiwania. Google Ads to płatny system reklamowy; oba działania można planować równolegle.'],
];
const extras = [
  { title: 'Indywidualne wskazówki', text: 'Otrzymasz wskazówki dotyczące uzgodnionych działań i korzystania z przekazanych materiałów.', icon: IconBook2 },
  { title: 'Konsultacja po rozpoczęciu', text: 'Omówimy wdrożone działania, Twoje pytania i sposób korzystania z raportów.', icon: IconMessageCircle },
  { title: 'Plan rozwoju widoczności', text: 'Przygotuję propozycje dalszych działań dopasowanych do potrzeb Twojej witryny.', icon: IconRoute },
];

export default function GoogleSeoService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page seo-google-service">
      <ServiceBreadcrumb name="Pozycjonowanie Google" path="/pozycjonowanie/pozycjonowanie-google" category={{name:'Pozycjonowanie',path:'/pozycjonowanie'}} description="Pozycjonowanie Google obejmujące analizę, optymalizację witryny, rozwój treści i pomiar działań."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Pozycjonowanie Google</Label><h1>Daj się znaleźć <span>we właściwym momencie.</span></h1><p>Rozwijam widoczność stron w Google, łącząc analizę, techniczną optymalizację i treści odpowiadające na potrzeby klientów.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o projekcie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Analiza SEO</span><span>Optymalizacja</span><span>Pomiar działań</span></div></div>
        <div className="automation-visual" aria-hidden="true"><div className="automation-panel"><div className="automation-bar"><i/><i/><i/><span>WIDOCZNOŚĆ W GOOGLE</span></div><div className="automation-flow"><div className="automation-node"><IconFileText size={28} stroke={1.4}/><div><small>ANALIZA</small><strong>Potrzeby odbiorców</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node automation-node-active"><IconAdjustments size={28} stroke={1.4}/><div><small>OPTYMALIZACJA</small><strong>Treści i technologia</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node"><IconCircleCheck size={28} stroke={1.4}/><div><small>MONITOROWANIE</small><strong>Dane i wnioski</strong></div></div></div></div><div className="automation-accent automation-accent-one"/><div className="automation-accent automation-accent-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Pozycjonowanie Google</Label><h2>Widoczność dopasowana do Twojej <span>firmy.</span></h2></div><p>Działania dobieramy do oferty, stanu strony, potrzeb klientów i możliwości firmy.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od analizy do rozwoju <span>widoczności.</span></h2></div><p>Przed rozpoczęciem ustalamy zakres działań, priorytety, odpowiedzialność za wdrożenia i sposób raportowania.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Dodatkowe treści, wdrożenia programistyczne i koszty usług zewnętrznych ustalamy w zakresie współpracy.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Technologia i integracje</Label><h2>SEO dopasowane do Twojej <span>strony.</span></h2></div><p>Plan optymalizacji dobieram do technologii witryny, dostępu do jej edycji, budżetu i celów firmy.</p></div><div className="firm-tech-grid"><article><IconSettings className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Analiza techniczna i wdrożenia</span><h3>Techniczne podstawy</h3><p>Sprawdzam m.in. dostępność i indeksowanie podstron, przekierowania, strukturę linków oraz elementy wpływające na korzystanie ze strony.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Treści dopasowane do odbiorców</span><h3>Treści i struktura</h3><p>Analizuję potrzeby odbiorców, planuję rozwój podstron i proponuję zmiany w treściach. Zakres przygotowania i wdrożenia ustalamy indywidualnie.</p></article></div><div className="firm-info-strip"><strong>Jak mierzymy postępy?</strong><p>Wykorzystuję dostępne dane, np. z Google Search Console i analityki, aby omawiać widoczność, ruch i uzgodnione cele. Interpretacja zależy od jakości danych i konfiguracji pomiaru.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć gotowej specyfikacji. Wspólnie ustalimy potrzebne informacje, materiały i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Stan i rozmiar witryny, konkurencja, zakres optymalizacji i treści, dostęp do danych oraz tempo akceptacji i wdrożeń.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>Jednorazowy audyt czy stała <span>współpraca?</span></h2></div><div><p>Audyt pomaga ustalić stan strony i priorytety. Stała współpraca może objąć systematyczne wdrożenia, rozwój treści i analizę danych. Zakres dobierzemy do potrzeb Twojej firmy.</p><a className="firm-outline" href="/pozycjonowanie">Poznaj usługi SEO <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od analizy do <span>rozwoju.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak przebiega <span>pozycjonowanie?</span></h2></div><p>Harmonogram prac ustalamy po analizie witryny, konkurencji i dostępnych zasobów. Efekty w wyszukiwarce zależą także od czynników poza naszą kontrolą.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na materiały, dostępy lub akceptacje, zmiany zakresu, dodatkowe integracje i nieprzewidziane ograniczenia usług zewnętrznych mogą wpłynąć na termin.</p></div></div></div></section>
      <section className="firm-section firm-extras" aria-labelledby="seo-extras-title"><Decoration/><div className="firm-wrap"><div className="firm-extras-heading"><div><Label>Pakiet dobrego startu</Label><h2 id="seo-extras-title">Więcej niż lista <span>zmian.</span></h2></div><p>Otrzymasz materiały i wskazówki, które pomogą Ci zrozumieć działania i zaplanować rozwój witryny.</p></div><div className="firm-extras-grid">{extras.map(({title,text,icon:Icon}) => <article className="firm-extra" key={title}><span className="firm-extra-icon"><Icon size={34} stroke={1.4} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-extras-footer"><p>Te dodatki otrzymujesz wraz z zamówionym rozwiązaniem.</p><a href="/kontakt#formularz">Porozmawiajmy o Twoim projekcie <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje <span>pozycjonowanie?</span></h2><p>Koszt zależy od stanu strony, konkurencji, zakresu prac i treści. Po rozmowie przygotuję indywidualną propozycję.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Pozycjonowanie Google</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres, harmonogram i przewidywane koszty usług zewnętrznych.</p><a className="firm-button" href="/kontakt?pakiet=Pozycjonowanie%20Google#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
