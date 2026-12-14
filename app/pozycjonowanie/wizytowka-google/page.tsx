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
import './business-profile.css';

export const metadata: Metadata = {
  title: 'Wizytówka Google – Profil Firmy | Web-Boost',
  description: 'Pomagam przygotować i zoptymalizować Wizytówkę Google. Poznaj zakres usługi, zasady weryfikacji i sposób wyceny.',
  alternates: { canonical: '/pozycjonowanie/wizytowka-google' },
};

const features = [
  { title: 'Analiza profilu i kwalifikacji', text: 'Sprawdzam dostępne informacje, status profilu oraz to, czy sposób działania firmy spełnia zasady Google.', icon: IconChartBar },
  { title: 'Dane i kategorie', text: 'Pomagam uporządkować nazwę, kategorie, dane kontaktowe i godziny zgodnie z rzeczywistą działalnością.', icon: IconFileText },
  { title: 'Usługi, opis i zdjęcia', text: 'Przygotowuję uzgodnione informacje o ofercie i pomagam uzupełnić profil materiałami dostarczonymi przez firmę.', icon: IconMapPin },
  { title: 'Wskazówki i rozwój', text: 'Omawiam aktualizowanie profilu, dostępne statystyki i sposób dbania o informacje dla klientów.', icon: IconRoute },
];
const deliverables = [
  ['Analiza sytuacji', 'Sprawdzam kwalifikację firmy, istniejący profil, jego dostępność i potrzeby klienta.', IconChartBar],
  ['Dane i plan zmian', 'Ustalamy informacje o firmie, potrzebne materiały, zakres działań oraz sposób przyznania dostępu.', IconLayoutGrid],
  ['Przygotowanie profilu', 'Pomagam utworzyć lub uporządkować profil i uzupełnić uzgodnione informacje zgodnie z zasadami Google.', IconMapPin],
  ['Omówienie i dalsze kroki', 'Przekazuję wskazówki dotyczące obsługi profilu i omawiam wykonane działania.', IconCircleCheck],
] as const;
const preparation = [
  ['Firma i sposób obsługi', 'Opisz działalność, rzeczywistą lokalizację lub obszar obsługi klientów i sposób kontaktu z klientami.', IconUsers],
  ['Aktualne dane firmy', 'Przygotuj prawdziwą nazwę firmy, dane kontaktowe, godziny otwarcia oraz informacje o usługach.', IconFileText],
  ['Zdjęcia i materiały', 'Zbierz aktualne zdjęcia i materiały, do których masz prawa, oraz informacje pomagające przedstawić firmę.', IconPalette],
  ['Dostęp do profilu', 'Jeśli profil istnieje, przygotuj możliwość przyznania odpowiedniej roli. Nie przekazuj hasła ani kodów weryfikacyjnych.', IconKey],
] as const;
const steps = [
  { title: 'Rozmowa i analiza', text: 'Poznaję firmę, jej kwalifikację i stan istniejącego profilu.', icon: IconMessageCircle },
  { title: 'Dane i plan', text: 'Ustalamy rzeczywiste informacje, materiały i zakres prac.', icon: IconRoute },
  { title: 'Przygotowanie profilu', text: 'Pomagam uzupełnić i uporządkować uzgodnione informacje.', icon: IconMapPin },
  { title: 'Omówienie i wskazówki', text: 'Przedstawiam wykonane działania i zasady dalszej obsługi profilu.', icon: IconBook2 },
];
const timeline = [
  ['Analiza i kwalifikacja', 'Sprawdzamy sposób działalności firmy, istniejący profil i możliwość jego przygotowania.'],
  ['Materiały i dostępy', 'Ustalamy dane firmy, zdjęcia, zakres prac oraz bezpieczny sposób przyznania uprawnień.'],
  ['Uzupełnienie i weryfikacja', 'Pomagam przygotować profil; jeśli Google wymaga weryfikacji, właściciel wykonuje wymagane kroki.'],
  ['Omówienie i przekazanie', 'Omawiamy wprowadzone informacje, dalszą obsługę i ewentualne kolejne działania.'],
];
const questions = [
  ['Czym jest Wizytówka Google?', 'To potoczna nazwa Profilu Firmy w Google, który może prezentować informacje o kwalifikującej się firmie w wyszukiwarce i Mapach.'],
  ['Czy każda firma może mieć Profil Firmy?', 'Nie. Google ustala zasady kwalifikacji, m.in. dla firm obsługujących klientów osobiście w lokalizacji lub na określonym obszarze. Sprawdzamy je dla konkretnej działalności.'],
  ['Czy korzystanie z Profilu Firmy jest płatne?', 'Sam Profil Firmy w Google jest bezpłatny. Moja usługa przygotowania lub optymalizacji profilu jest wyceniana osobno.'],
  ['Kto przeprowadza weryfikację profilu?', 'Google określa dostępne metody i ocenia weryfikację. Właściciel wykonuje wymagane kroki; mogę pomóc mu je zrozumieć. Nie udostępniaj nikomu kodów weryfikacyjnych ani hasła.'],
  ['Czy profil pozostaje własnością klienta?', 'Tak. Właściciel zachowuje kontrolę nad profilem, a dostęp do zarządzania może przyznać odpowiednią rolą, bez udostępniania hasła.'],
  ['Czy można zagwarantować pierwsze miejsce w Mapach?', 'Nie. Wyniki lokalne zależą m.in. od dopasowania, odległości i rozpoznawalności firmy oraz czynników poza kontrolą wykonawcy.'],
  ['Ile kosztuje usługa i jak długo trwa?', 'Cena zależy od stanu profilu, liczby lokalizacji i zakresu prac. Termin zależy także od materiałów klienta oraz procesu weryfikacji i zmian po stronie Google.'],
];
const extras = [
  { title: 'Indywidualna instrukcja obsługi', text: 'Otrzymasz wskazówki dotyczące aktualizacji uzgodnionych informacji w profilu.', icon: IconBook2 },
  { title: 'Konsultacja po przygotowaniu', text: 'Omówimy wykonane działania, Twoje pytania i podstawy obsługi profilu.', icon: IconMessageCircle },
  { title: 'Plan rozwoju profilu', text: 'Przygotuję propozycje kolejnych działań dopasowanych do potrzeb Twojej firmy.', icon: IconRoute },
];

export default function BusinessProfileService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page business-profile-service">
      <ServiceBreadcrumb name="Wizytówka Google" path="/pozycjonowanie/wizytowka-google" category={{name:'Pozycjonowanie',path:'/pozycjonowanie'}} description="Pomoc w przygotowaniu i optymalizacji kwalifikującego się Profilu Firmy w Google."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Wizytówka Google</Label><h1>Twoja firma w Google. <span>Informacje na swoim miejscu.</span></h1><p>Pomagam przygotować i zoptymalizować Profil Firmy w Google, aby klienci mogli znaleźć aktualne informacje o Twojej działalności.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o projekcie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Analiza profilu</span><span>Aktualne dane firmy</span><span>Wskazówki obsługi</span></div></div>
        <div className="automation-visual" aria-hidden="true"><div className="automation-panel"><div className="automation-bar"><i/><i/><i/><span>PROFIL FIRMY W GOOGLE</span></div><div className="automation-flow"><div className="automation-node"><IconFileText size={28} stroke={1.4}/><div><small>FIRMA</small><strong>Aktualne informacje</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node automation-node-active"><IconMapPin size={28} stroke={1.4}/><div><small>PROFIL</small><strong>Usługi i lokalizacja</strong></div></div><div className="automation-connector"><i/></div><div className="automation-node"><IconCircleCheck size={28} stroke={1.4}/><div><small>DLA KLIENTÓW</small><strong>Kontakt i godziny</strong></div></div></div></div><div className="automation-accent automation-accent-one"/><div className="automation-accent automation-accent-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Wizytówka Google</Label><h2>Profil dopasowany do Twojej <span>firmy.</span></h2></div><p>Działania dobieramy do rzeczywistego sposobu działalności, kwalifikacji firmy i stanu jej profilu.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od analizy do uporządkowanego <span>profilu.</span></h2></div><p>Przed rozpoczęciem ustalamy kwalifikację firmy, zakres prac, wymagane materiały i sposób współpracy.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Profil Firmy w Google jest bezpłatny. Moja usługa przygotowania lub optymalizacji jest wyceniana osobno.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Profil i obsługa</Label><h2>Profil dopasowany do sposobu <span>działania.</span></h2></div><p>Zakres dobieram do sytuacji firmy, istniejącego profilu i wymagań Google.</p></div><div className="firm-tech-grid"><article><IconSettings className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Siedziba lub obszar obsługi</span><h3>Rzeczywiste informacje</h3><p>Pomagam uporządkować dane zgodnie z działalnością firmy i zasadami Google. Sposób prezentacji adresu lub obszaru obsługi zależy od tego, jak firma obsługuje klientów.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Konto i weryfikacja</span><h3>Kontrola po stronie właściciela</h3><p>Właściciel zachowuje kontrolę nad profilem i wykonuje wymagane przez Google kroki weryfikacyjne. Pomagam zrozumieć proces i zakres niezbędnych uprawnień.</p></article></div><div className="firm-info-strip"><strong>Kto decyduje o weryfikacji?</strong><p>Google ustala dostępne metody weryfikacji i podejmuje decyzję o jej wyniku. Czas publikacji i zmian może zależeć od Google oraz dostępności informacji od właściciela.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć gotowej specyfikacji. Wspólnie ustalimy potrzebne informacje, materiały i dostępy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Stan profilu, liczba kwalifikujących się lokalizacji, zakres prac, dostępność materiałów oraz proces weryfikacji po stronie Google.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>Nowy profil czy optymalizacja <span>istniejącego?</span></h2></div><div><p>Jeśli profil już istnieje, najpierw sprawdzimy jego stan i dostęp, aby uniknąć tworzenia duplikatu. W przypadku kwalifikującej się firmy bez profilu mogę pomóc w jego przygotowaniu.</p><a className="firm-outline" href="/pozycjonowanie">Poznaj usługi SEO <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od analizy do <span>przygotowania.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i kiedy omawiamy uwagi.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak przygotowuję <span>profil?</span></h2></div><p>Harmonogram ustalamy po sprawdzeniu sytuacji profilu. Weryfikacja i publikacja zmian zależą również od Google.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na materiały, dostępy lub akceptacje, zmiany zakresu, dodatkowe integracje i nieprzewidziane ograniczenia usług zewnętrznych mogą wpłynąć na termin.</p></div></div></div></section>
      <section className="firm-section firm-extras" aria-labelledby="profile-extras-title"><Decoration/><div className="firm-wrap"><div className="firm-extras-heading"><div><Label>Pakiet dobrego startu</Label><h2 id="profile-extras-title">Więcej niż przygotowany <span>profil.</span></h2></div><p>Otrzymasz wskazówki, które pomogą Ci korzystać z profilu i aktualizować informacje o firmie.</p></div><div className="firm-extras-grid">{extras.map(({title,text,icon:Icon}) => <article className="firm-extra" key={title}><span className="firm-extra-icon"><Icon size={34} stroke={1.4} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-extras-footer"><p>Te dodatki otrzymujesz wraz z zamówionym rozwiązaniem.</p><a href="/kontakt#formularz">Porozmawiajmy o Twoim projekcie <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje przygotowanie <span>profilu?</span></h2><p>Koszt mojej usługi zależy od stanu profilu, liczby lokalizacji i zakresu prac. Po rozmowie przygotuję indywidualną propozycję.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Wizytówka Google</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres, harmonogram i przewidywane koszty usług zewnętrznych.</p><a className="firm-button" href="/kontakt?pakiet=Wizyt%C3%B3wka%20Google#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
