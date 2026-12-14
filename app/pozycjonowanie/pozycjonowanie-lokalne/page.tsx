import type { Metadata } from 'next';
import { IconMapPin, IconAdjustments, IconArrowDown, IconArrowUpRight, IconBook2, IconChartBar, IconCircleCheck, IconCode, IconDatabase, IconDeviceMobile, IconFileText, IconFilter, IconKey, IconLayoutGrid, IconLink, IconMessageCircle, IconPalette, IconPlus, IconRocket, IconRoute, IconSettings, IconShieldCheck, IconUsers } from '@tabler/icons-react';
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
import './local-seo.css';

export const metadata: Metadata = {
  title: 'Pozycjonowanie lokalne firm | Web-Boost',
  description: 'Pozycjonowanie lokalne firm: analiza widoczności, rozwój strony i Profilu Firmy w Google. Poznaj zakres współpracy i wycenę.',
  alternates: { canonical: '/pozycjonowanie/pozycjonowanie-lokalne' },
};

const features = [
  { title: 'Analiza lokalnego rynku', text: 'Poznaję Twoją ofertę, rzeczywisty obszar działania, konkurencję i potrzeby lokalnych klientów.', icon: IconChartBar },
  { title: 'Strona dla lokalnych klientów', text: 'Sprawdzam strukturę, treści i dane kontaktowe witryny oraz planuję uzgodnione usprawnienia.', icon: IconFileText },
  { title: 'Profil Firmy w Google', text: 'Dla kwalifikującej się firmy analizuję informacje w profilu i proponuję zmiany odpowiadające rzeczywistej działalności.', icon: IconMapPin },
  { title: 'Pomiar i rozwój', text: 'Omawiam dostępne dane, wykonane prace i kolejne działania dopasowane do celów firmy.', icon: IconRoute },
];
const deliverables = [
  ['Analiza punktu wyjścia', 'Sprawdzam stronę, obecność firmy w wynikach lokalnych, dostępne dane i otoczenie konkurencyjne.', IconChartBar],
  ['Plan działań lokalnych', 'Ustalamy cele, obszar działalności, priorytetowe podstrony, zakres prac i sposób raportowania.', IconLayoutGrid],
  ['Witryna i profil firmy', 'Realizuję uzgodnione zmiany w witrynie i kwalifikującym się Profilu Firmy lub przygotowuję zalecenia.', IconMapPin],
  ['Analiza i dalsze kroki', 'Omawiam uzgodnione wskaźniki i przedstawiam wnioski oraz propozycje kolejnych działań.', IconCircleCheck],
] as const;
const preparation = [
  ['Firma i obszar działania', 'Opisz ofertę, lokalizacje lub rzeczywisty obszar obsługi klientów oraz cele biznesowe.', IconUsers],
  ['Dane firmy', 'Przygotuj aktualną nazwę, dane kontaktowe, godziny, zdjęcia oraz informacje o usługach i lokalizacjach.', IconFileText],
  ['Dostępy do witryny i profilu', 'Na właściwym etapie udostępnij uzgodnione uprawnienia do strony i Profilu Firmy, jeśli istnieje i firma się kwalifikuje.', IconKey],
  ['Analityka i historia', 'Przygotuj dostępne dane z Search Console i analityki oraz informacje o dotychczasowych działaniach.', IconChartBar],
] as const;
const steps = [
  { title: 'Rozmowa i analiza', text: 'Poznaję firmę, obszar działania, witrynę i lokalną konkurencję.', icon: IconMessageCircle },
  { title: 'Plan i priorytety', text: 'Ustalamy zakres prac nad stroną i kwalifikującym się profilem firmy.', icon: IconRoute },
  { title: 'Optymalizacja lokalna', text: 'Realizuję uzgodnione zmiany w treściach, danych firmy i technicznych podstawach.', icon: IconCode },
  { title: 'Pomiar i rozwój', text: 'Omawiam dostępne dane, wykonane prace i kolejne rekomendacje.', icon: IconChartBar },
];
const timeline = [
  ['Analiza i plan', 'Poznaję ofertę, faktyczny obszar działania, stronę i dostępne informacje o profilu firmy.'],
  ['Witryna i dane firmy', 'Przygotowuję lub wdrażam uzgodnione usprawnienia treści, danych kontaktowych i podstaw technicznych.'],
  ['Rozwój lokalnej obecności', 'Pracujemy nad uzgodnionymi elementami profilu, treściami i informacjami o firmie.'],
  ['Pomiar i aktualizacja planu', 'Analizuję dostępne dane oraz wykonane prace i omawiam dalsze działania.'],
];
const questions = [
  ['Czym jest pozycjonowanie lokalne?', 'To działania nad stroną i obecnością firmy w internecie, które pomagają docierać do osób szukających usług w danym obszarze.'],
  ['Czy każda firma może mieć Profil Firmy w Google?', 'Nie. Google określa zasady kwalifikacji, m.in. dla firm obsługujących klientów osobiście w lokalizacji lub na określonym obszarze. Kwalifikację sprawdzamy dla konkretnej działalności.'],
  ['Czy trzeba pokazywać adres firmy?', 'To zależy od sposobu obsługi klientów i zasad Google. W przypadku firm dojeżdżających do klientów ustawienia adresu i obszaru ustala się zgodnie z rzeczywistą działalnością.'],
  ['Czy można zagwarantować pierwsze miejsce w Mapach?', 'Nie. Wyniki lokalne zależą m.in. od dopasowania, odległości i rozpoznawalności firmy oraz czynników poza kontrolą wykonawcy.'],
  ['Jakie znaczenie mają opinie?', 'Opinie pomagają klientom ocenić firmę i mogą wpływać na jej lokalną widoczność. Warto prosić o autentyczne opinie i odpowiadać na nie zgodnie z zasadami Google.'],
  ['Kiedy pojawią się efekty i ile kosztuje współpraca?', 'Czas i cena zależą m.in. od stanu strony i profilu, konkurencji, liczby lokalizacji oraz zakresu prac. Konkretnych pozycji ani terminu efektów nie można zagwarantować.'],
  ['Czy lokalne SEO zastępuje pozycjonowanie strony?', 'Działania lokalne i rozwój strony uzupełniają się. Zakres dobieramy do oferty, obszaru działalności oraz celów firmy.'],
];
const extras = [
  { title: 'Indywidualne wskazówki', text: 'Otrzymasz wskazówki dotyczące uzgodnionych działań i aktualizowania informacji o firmie.', icon: IconBook2 },
  { title: 'Konsultacja po rozpoczęciu', text: 'Omówimy wykonane działania, Twoje pytania i sposób korzystania z dostępnych raportów.', icon: IconMessageCircle },
  { title: 'Plan rozwoju widoczności', text: 'Przygotuję propozycje dalszych działań dopasowanych do firmy i jej obszaru działalności.', icon: IconRoute },
];

export default function LocalSeoService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page local-seo-service">
      <ServiceBreadcrumb name="Pozycjonowanie lokalne" path="/pozycjonowanie/pozycjonowanie-lokalne" category={{name:'Pozycjonowanie',path:'/pozycjonowanie'}} description="Pozycjonowanie lokalne obejmujące analizę, optymalizację witryny i kwalifikującego się Profilu Firmy w Google."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Pozycjonowanie lokalne</Label><h1>Bądź bliżej klientów <span>w Twojej okolicy.</span></h1><p>Pomagam rozwijać lokalną widoczność firmy w Google, łącząc pracę nad stroną, informacjami o firmie i jej profilem.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o projekcie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Analiza lokalna</span><span>Strona i profil firmy</span><span>Pomiar działań</span></div></div>
        <div className="automation-visual" aria-hidden="true"><div className="automation-panel"><div className="automation-bar"><i/><i/><i/><span>WIDOCZNOŚĆ LOKALNA</span></div><div className="automation-flow"><div className="automation-node"><IconFileText size={28} stroke={1.4}/><div><small>FIRMA</small><strong>Obszar działalności</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node automation-node-active"><IconMapPin size={28} stroke={1.4}/><div><small>LOKALNIE</small><strong>Strona i profil firmy</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node"><IconCircleCheck size={28} stroke={1.4}/><div><small>POMIAR</small><strong>Dane i dalsze kroki</strong></div></div></div></div><div className="automation-accent automation-accent-one"/><div className="automation-accent automation-accent-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Pozycjonowanie lokalne</Label><h2>Widoczność tam, gdzie działasz <span>lokalnie.</span></h2></div><p>Działania dobieramy do oferty, rzeczywistego obszaru działalności i potrzeb lokalnych klientów.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od analizy do lokalnej <span>widoczności.</span></h2></div><p>Przed rozpoczęciem ustalamy zakres działań, priorytety, odpowiedzialność za wdrożenia i sposób raportowania.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Dodatkowe treści, wdrożenia programistyczne i koszty usług zewnętrznych ustalamy w zakresie współpracy.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Technologia i integracje</Label><h2>Lokalne SEO dopasowane do Twojej <span>firmy.</span></h2></div><p>Plan dobieram do strony, sposobu obsługi klientów, kwalifikacji profilu i celów firmy.</p></div><div className="firm-tech-grid"><article><IconSettings className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Informacje w wynikach lokalnych</span><h3>Profil Firmy w Google</h3><p>Jeśli firma kwalifikuje się do profilu, analizuję jego dane, kategorie i informacje o działalności. Zmiany dopasowuję do rzeczywistej firmy oraz zasad Google.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Strona i potrzeby klientów</span><h3>Treści i dane firmy</h3><p>Analizuję treści, dane kontaktowe i strukturę strony. Proponuję informacje przydatne klientom w rzeczywistym obszarze działalności, bez tworzenia pustych podstron dla miast.</p></article></div><div className="firm-info-strip"><strong>Jak mierzymy postępy?</strong><p>Korzystam z dostępnych danych, np. Search Console, analityki i statystyk profilu firmy, aby omawiać widoczność oraz uzgodnione cele. Wyniki zależą też od lokalizacji osoby wyszukującej.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć gotowej specyfikacji. Wspólnie ustalimy potrzebne informacje, materiały i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Stan witryny i profilu, liczba rzeczywistych lokalizacji, lokalna konkurencja, zakres treści i optymalizacji oraz dostęp do danych i decyzji.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>Profil firmy czy lokalne <span>SEO?</span></h2></div><div><p>Profil Firmy i strona internetowa pełnią różne role i mogą wspierać lokalną obecność firmy. Zakres współpracy dobierzemy do kwalifikacji profilu, aktualnej strony i celów biznesowych.</p><a className="firm-outline" href="/pozycjonowanie">Poznaj usługi SEO <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od analizy do <span>rozwoju.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak przebiega lokalne <span>SEO?</span></h2></div><p>Harmonogram prac ustalamy po analizie strony, profilu i lokalnej konkurencji. Wyniki zależą również od czynników poza naszą kontrolą.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na materiały, dostępy lub akceptacje, zmiany zakresu, dodatkowe integracje i nieprzewidziane ograniczenia usług zewnętrznych mogą wpłynąć na termin.</p></div></div></div></section>
      <section className="firm-section firm-extras" aria-labelledby="local-seo-extras-title"><Decoration/><div className="firm-wrap"><div className="firm-extras-heading"><div><Label>Pakiet dobrego startu</Label><h2 id="local-seo-extras-title">Więcej niż lista <span>zmian.</span></h2></div><p>Otrzymasz materiały i wskazówki, które pomogą Ci zrozumieć działania i zaplanować rozwój witryny.</p></div><div className="firm-extras-grid">{extras.map(({title,text,icon:Icon}) => <article className="firm-extra" key={title}><span className="firm-extra-icon"><Icon size={34} stroke={1.4} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-extras-footer"><p>Te dodatki otrzymujesz wraz z zamówionym rozwiązaniem.</p><a href="/kontakt#formularz">Porozmawiajmy o Twoim projekcie <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje lokalne <span>SEO?</span></h2><p>Koszt zależy od stanu strony i profilu, liczby lokalizacji, konkurencji oraz zakresu prac. Po rozmowie przygotuję indywidualną propozycję.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Pozycjonowanie lokalne</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres, harmonogram i przewidywane koszty usług zewnętrznych.</p><a className="firm-button" href="/kontakt?pakiet=Pozycjonowanie%20lokalne#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Portfolio</Label><h2>Poznaj powiązany <span>projekt.</span></h2></div><div><p>Zobacz przykład pracy związanej z tą usługą.</p><a className="firm-outline" href="/portfolio#martin-mosaic">Zobacz Martin Mosaic w portfolio <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
