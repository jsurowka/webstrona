import type { Metadata } from 'next';
import { IconAdjustments, IconArrowDown, IconArrowUpRight, IconBook2, IconChartBar, IconCircleCheck, IconCode, IconDatabase, IconDeviceMobile, IconFileText, IconFilter, IconKey, IconLayoutGrid, IconLink, IconMessageCircle, IconPalette, IconPlus, IconRocket, IconRoute, IconSettings, IconShieldCheck, IconUsers } from '@tabler/icons-react';
import Navigation from '../../../components/Navigation';
import Footer from '../../../components/Footer';
import Contact from '../../../components/Contact';
import ServiceBreadcrumb from '../../../components/ServiceBreadcrumb';
import { ServiceLabel as Label, ServiceDecoration as Decoration } from '../../../components/ServiceShared';
import '../../strony-internetowe-dla-firm/service.css';
import '../../strony-one-page/one-page.css';
import '../systemy-rezerwacji/booking.css';
import '../dashboardy-i-raporty/dashboard.css';
import '../aplikacje-webowe/web-app.css';
import '../aplikacje-pwa/pwa.css';
import './mvp.css';

export const metadata: Metadata = {
  title: 'MVP i prototypy – projektowanie produktów | Web-Boost',
  description: 'Projektuję prototypy i tworzę MVP produktów cyfrowych. Poznaj zakres współpracy, etapy realizacji oraz sposób wyceny pierwszej wersji produktu.',
  alternates: { canonical: '/aplikacje/mvp-i-prototypy' },
};

const features = [
  { title: 'Cel i odbiorcy', text: 'Ustalamy problem, grupę docelową i założenia, które warto sprawdzić przed rozbudową produktu.', icon: IconUsers },
  { title: 'Prototyp interfejsu', text: 'Klikalny prototyp pozwala omówić i przetestować kluczowe ścieżki bez budowania pełnej aplikacji.', icon: IconPalette },
  { title: 'Pierwsza wersja MVP', text: 'MVP może obejmować uzgodniony zestaw działających funkcji potrzebnych pierwszym użytkownikom.', icon: IconCode },
  { title: 'Wnioski i rozwój', text: 'Planujemy sposób zbierania informacji zwrotnej oraz możliwe kierunki dalszej pracy nad produktem.', icon: IconRoute },
];
const deliverables = [
  ['Analiza pomysłu', 'Poznaję potrzeby odbiorców, cel produktu i najważniejsze założenia do sprawdzenia.', IconUsers],
  ['Zakres i projekt', 'Ustalamy priorytety funkcji, ścieżki użytkowników oraz uzgodnione widoki prototypu lub MVP.', IconLayoutGrid],
  ['Prototyp lub development', 'Przygotowuję klikalny prototyp albo buduję pierwszą działającą wersję w uzgodnionym zakresie.', IconCode],
  ['Testy i przekazanie', 'Sprawdzam uzgodnione scenariusze i przekazuję prototyp albo pomagam uruchomić MVP.', IconCircleCheck],
] as const;
const preparation = [
  ['Problem i odbiorcy', 'Opisz, dla kogo powstaje produkt, jaki problem ma rozwiązać i co wiesz o przyszłych użytkownikach.', IconUsers],
  ['Założenia i priorytety', 'Wskaż najważniejsze hipotezy do sprawdzenia, kluczowe funkcje oraz oczekiwany efekt pierwszego etapu.', IconAdjustments],
  ['Materiały i decyzje', 'Przygotuj dostępne materiały marki, inspiracje, przykładowe dane oraz osoby do podejmowania decyzji.', IconFileText],
  ['Budżet i ograniczenia', 'Określ orientacyjny budżet, pożądany termin, wymagania techniczne i potrzebne integracje.', IconSettings],
] as const;
const steps = [
  { title: 'Rozmowa i analiza', text: 'Poznaję pomysł, odbiorców, potrzeby i założenia produktu.', icon: IconMessageCircle },
  { title: 'Zakres i projekt', text: 'Wybieramy hipotezy, najważniejsze funkcje i ścieżki użytkowników.', icon: IconPalette },
  { title: 'Prototyp lub MVP', text: 'Przygotowuję uzgodniony prototyp albo pierwszą działającą wersję.', icon: IconCode },
  { title: 'Testy i kolejne kroki', text: 'Sprawdzamy uzgodnione scenariusze i omawiamy możliwości rozwoju.', icon: IconRocket },
];
const timeline = [
  ['Analiza i priorytety', 'Ustalamy problem, odbiorców, założenia, cel pierwszego etapu i zakres prac.'],
  ['Projekt i prototyp', 'Planuję ścieżki oraz uzgodnione widoki; omawiamy projekt i poprawki.'],
  ['Budowa MVP', 'Jeśli zakres obejmuje MVP, wdrażam uzgodnione funkcje i potrzebne integracje.'],
  ['Testy i przekazanie', 'Sprawdzam uzgodnione scenariusze, przekazuję prototyp lub pomagam uruchomić MVP.'],
];
const questions = [
  ['Czym różni się prototyp od MVP?', 'Prototyp pokazuje sposób działania i wygląd rozwiązania, często bez rzeczywistego zaplecza. MVP to działająca wersja produktu z ograniczonym zestawem funkcji, którą można udostępnić pierwszym użytkownikom.'],
  ['Czy potrzebuję gotowej specyfikacji?', 'Nie. Możemy zacząć od pomysłu, problemu i odbiorców, a następnie wspólnie ustalić cel, priorytety i zakres pierwszego etapu.'],
  ['Czy prototyp jest gotową aplikacją?', 'Niekoniecznie. Klikalny prototyp zwykle symuluje wybrane interakcje i nie musi obsługiwać prawdziwych danych ani procesów. Jego dokładny zakres ustalimy przed pracą.'],
  ['Czy MVP można później rozbudować?', 'Tak, jeśli projekt i rozwiązania techniczne pozwalają na dalszy rozwój. Możliwości, ograniczenia i ewentualne zmiany architektury omawiamy indywidualnie.'],
  ['Ile kosztuje i jak długo powstaje MVP?', 'Zależy to od zakresu funkcji, poziomu dopracowania projektu, integracji, wymagań bezpieczeństwa i dostępności materiałów. Wycenę i harmonogram przygotowuję po analizie.'],
  ['Czy testy z użytkownikami są w cenie?', 'Zakres testów, rekrutację uczestników i sposób zbierania opinii ustalamy przed wyceną. Testy z użytkownikami mogą być osobnym etapem.'],
];
const extras = [
  { title: 'Indywidualna instrukcja obsługi', text: 'Otrzymasz instrukcję korzystania z przekazanego prototypu lub uzgodnionych funkcji MVP.', icon: IconBook2 },
  { title: 'Konsultacja po przekazaniu', text: 'Po przekazaniu omówimy obsługę rozwiązania i Twoje pytania.', icon: IconMessageCircle },
  { title: 'Plan rozwoju produktu', text: 'Przygotuję propozycje kolejnych kroków dopasowanych do celu projektu.', icon: IconRoute },
];

export default function MvpService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page mvp-service">
      <ServiceBreadcrumb name="MVP i prototypy" path="/aplikacje/mvp-i-prototypy" category={{name:'Aplikacje',path:'/aplikacje'}} description="Projektowanie prototypów i tworzenie MVP produktów cyfrowych dopasowanych do potrzeb użytkowników."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>MVP i prototypy</Label><h1>Od pomysłu do <span>pierwszej wersji.</span></h1><p>Projektuję prototypy i tworzę MVP, które pomagają sprawdzić założenia oraz zaplanować dalszy rozwój produktu.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o projekcie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Analiza pomysłu</span><span>Prototyp</span><span>Pierwsza wersja MVP</span></div></div>
        <div className="pwa-visual" aria-hidden="true"><div className="pwa-orbit pwa-orbit-one"/><div className="pwa-orbit pwa-orbit-two"/><div className="pwa-window"><div className="pwa-window-bar"><i/><i/><i/></div><div className="pwa-window-content"><small>OD POMYSŁU DO PRODUKTU</small><strong>Twój pomysł.<br/><em>Pierwszy krok.</em></strong><span/><span/><div className="pwa-window-grid"><i/><i/><i/></div></div></div><div className="pwa-phone"><div className="pwa-phone-top"/><div className="pwa-phone-icon"><IconRocket size={32} stroke={1.4}/></div><b>Prototyp</b><span/><span/><div className="pwa-phone-button">Sprawdź</div></div><span className="pwa-dot pwa-dot-one"/><span className="pwa-dot pwa-dot-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>MVP i prototypy</Label><h2>Zamień pomysł w konkretny <span>produkt.</span></h2></div><p>Dobieramy pierwszy etap do dojrzałości pomysłu, potrzeb odbiorców i tego, co chcesz sprawdzić.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od założeń do pierwszych <span>wniosków.</span></h2></div><p>Przed rozpoczęciem ustalamy cel, zakres prototypu lub MVP, sposób współpracy i kryteria odbioru.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Koszty hostingu, licencji, usług zewnętrznych i dalszej opieki ustalamy osobno.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Technologia i integracje</Label><h2>Technologia dopasowana do Twojego <span>projektu.</span></h2></div><p>Narzędzia dobieram do celu etapu, wymagań projektu, budżetu, planów rozwoju i preferencji klienta.</p></div><div className="firm-tech-grid"><article><IconSettings className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy chcesz sprawdzić koncepcję</span><h3>Prototyp interfejsu</h3><p>Klikalny prototyp może powstać w narzędziu do projektowania, np. Figma. Pozwala przedstawić widoki i uzgodnione interakcje bez budowania pełnego zaplecza.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy potrzebujesz działających funkcji</span><h3>Działające MVP</h3><p>MVP możemy zbudować np. w Next.js i React, z zapleczem i bazą danych dobranymi do zakresu. Wybór technologii zależy od wymagań, budżetu i dalszych planów.</p></article></div><div className="firm-info-strip"><strong>Co z bezpieczeństwem i dalszym rozwojem?</strong><p>Przy działającym MVP ustalamy sposób obsługi danych, poziomy dostępu, hosting i odpowiedzialność za utrzymanie. Zakres zabezpieczeń dopasowujemy do sposobu użycia produktu.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć gotowej specyfikacji. Wspólnie ustalimy potrzebne informacje, materiały i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Liczba funkcji i widoków, poziom dopracowania prototypu, integracje, wymagania bezpieczeństwa, zakres testów oraz dostępność materiałów i decyzji.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>Prototyp czy <span>MVP?</span></h2></div><div><p>Prototyp pozwala pokazać i omówić pomysł bez pełnej implementacji. MVP to działający produkt z ograniczonym zakresem funkcji. Wybór zależy od tego, co chcesz sprawdzić, komu pokazać rozwiązanie i jakim budżetem dysponujesz.</p><a className="firm-outline" href="/aplikacje">Poznaj rozwiązania webowe <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od potrzeb do <span>wdrożenia.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak powstaje <span>pierwsza wersja?</span></h2></div><p>Harmonogram ustalamy po poznaniu celu, zakresu prototypu lub MVP, integracji, dostępności materiałów i osób decyzyjnych.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na materiały, dostępy lub akceptacje, zmiany zakresu, dodatkowe integracje i nieprzewidziane ograniczenia usług zewnętrznych mogą wpłynąć na termin.</p></div></div></div></section>
      <section className="firm-section firm-extras" aria-labelledby="mvp-extras-title"><Decoration/><div className="firm-wrap"><div className="firm-extras-heading"><div><Label>Pakiet dobrego startu</Label><h2 id="mvp-extras-title">Więcej niż pierwsza <span>wersja.</span></h2></div><p>Po przekazaniu otrzymasz materiały i wskazówki, które pomogą Ci korzystać z rozwiązania i zaplanować jego rozwój.</p></div><div className="firm-extras-grid">{extras.map(({title,text,icon:Icon}) => <article className="firm-extra" key={title}><span className="firm-extra-icon"><Icon size={34} stroke={1.4} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-extras-footer"><p>Te dodatki otrzymujesz wraz z zamówionym rozwiązaniem.</p><a href="/kontakt#formularz">Porozmawiajmy o Twoim projekcie <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje <span>MVP lub prototyp?</span></h2><p>Koszt zależy od zakresu funkcji, liczby widoków, integracji, testów i tego, czy potrzebujesz prototypu, czy działającego MVP. Po rozmowie przygotuję indywidualną wycenę.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>MVP i prototypy</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres, harmonogram i przewidywane koszty usług zewnętrznych.</p><a className="firm-button" href="/kontakt?pakiet=MVP%20i%20prototypy#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
