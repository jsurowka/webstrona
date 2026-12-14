import type { Metadata } from 'next';
import { IconAdjustments, IconArrowDown, IconArrowUpRight, IconBrandWordpress, IconBrowser, IconCircleCheck, IconCode, IconDatabase, IconDeviceMobile, IconFileText, IconKey, IconLayoutGrid, IconLink, IconMessageCircle, IconPalette, IconPhoto, IconPlus, IconRocket, IconSearch, IconShieldCheck, IconSitemap, IconUsers } from '@tabler/icons-react';
import Navigation from '../../../components/Navigation';
import Footer from '../../../components/Footer';
import Contact from '../../../components/Contact';
import ServiceBreadcrumb from '../../../components/ServiceBreadcrumb';
import { ServiceLabel as Label, ServiceDecoration as Decoration, ServiceExtras } from '../../../components/ServiceShared';
import '../../strony-internetowe-dla-firm/service.css';
import '../../strony-one-page/one-page.css';
import './dedicated.css';

export const metadata: Metadata = {
  title: 'Dedykowane serwisy WWW dla firm | Web-Boost',
  description: 'Projektuję dedykowane serwisy WWW z indywidualnymi funkcjami i integracjami. Poznaj zakres współpracy i możliwości rozwoju Twojego serwisu.',
  alternates: { canonical: '/strony-www/dedykowane-serwisy-www' },
};

const features = [
  { title: 'Struktura dla Twojej firmy', text: 'Planuję układ, treści i ścieżki użytkowników wokół celów serwisu oraz potrzeb jego odbiorców.', icon: IconSitemap },
  { title: 'Indywidualne funkcje', text: 'Katalogi, wyszukiwarki, formularze czy strefy użytkownika dobieramy do uzgodnionego zakresu projektu.', icon: IconLayoutGrid },
  { title: 'Połączenia z systemami', text: 'Serwis może wymieniać dane z innymi narzędziami, jeśli przewidzimy odpowiednie integracje.', icon: IconLink },
  { title: 'Wygoda i rozwój', text: 'Projekt dostosowuję do różnych ekranów, a rozwiązania planuję z myślą o uzgodnionych kierunkach rozwoju.', icon: IconDeviceMobile },
];
const deliverables = [
  ['Analiza i plan serwisu', 'Ustalamy cele, odbiorców, strukturę treści, role użytkowników oraz priorytety funkcji.', IconSitemap],
  ['Projekt interfejsu', 'Projektuję widoki i ścieżki użytkownika, uwzględniając markę i uzgodnione sposoby korzystania z serwisu.', IconPalette],
  ['Wdrożenie i integracje', 'Buduję zaakceptowany serwis, potrzebny panel oraz funkcje i połączenia przewidziane w zakresie.', IconCode],
  ['Testy i uruchomienie', 'Sprawdzam uzgodnione funkcje i widoki, a po akceptacji pomagam uruchomić serwis w docelowym środowisku.', IconCircleCheck],
] as const;
const preparation = [
  ['Cele i użytkownicy', 'Opis działalności, grupy odbiorców, celów serwisu i problemów, które ma pomagać rozwiązać.', IconUsers],
  ['Treści i materiały marki', 'Logo, kolory, zdjęcia oraz dostępne treści i dane, do których masz prawa. Ustalimy, kto przygotuje brakujące materiały.', IconPhoto],
  ['Funkcje i priorytety', 'Lista potrzebnych widoków, funkcji, ról użytkowników i integracji, wraz z informacją, co jest konieczne na start.', IconFileText],
  ['Dostępy i systemy', 'W odpowiednim momencie dostęp do domeny, hostingu, istniejącego serwisu i dokumentacji systemów przeznaczonych do integracji.', IconKey],
] as const;
const steps = [
  { title: 'Rozmowa i analiza', text: 'Poznaję potrzeby firmy, odbiorców i cele planowanego serwisu.', icon: IconMessageCircle },
  { title: 'Struktura i projekt', text: 'Ustalamy zakres i priorytety, a następnie projektuję widoki i ścieżki.', icon: IconPalette },
  { title: 'Budowa i integracje', text: 'Wdrażam zaakceptowany projekt oraz uzgodnione funkcje i połączenia.', icon: IconCode },
  { title: 'Testy i publikacja', text: 'Sprawdzam działanie serwisu i uruchamiam go po uzgodnionej akceptacji.', icon: IconRocket },
];
const timeline = [
  ['Analiza i zakres', 'Rozpoznajemy cele, role użytkowników, funkcje, integracje i odpowiedzialność za materiały.'],
  ['Struktura i projekt', 'Planuję widoki oraz przepływy, przygotowuję projekt i nanoszę uzgodnione uwagi.'],
  ['Budowa i integracje', 'Wdrażam zaakceptowane widoki, panel oraz funkcje i połączenia przewidziane w projekcie.'],
  ['Testy i uruchomienie', 'Sprawdzam uzgodnione scenariusze i widoki, a następnie pomagam opublikować serwis.'],
];
const questions = [
  ['Czym dedykowany serwis różni się od strony firmowej?', 'Serwis może mieć bardziej rozbudowaną strukturę, katalog danych, role użytkowników lub niestandardowe funkcje. Strona firmowa skupia się zwykle na prezentacji firmy i oferty; odpowiedni zakres ustalimy wspólnie.'],
  ['Czy będę samodzielnie edytować treści?', 'Tak, jeśli uzgodnimy odpowiedni panel CMS lub inne narzędzie. Przed wyceną określimy, które treści i funkcje mają być dostępne do samodzielnej obsługi.'],
  ['Czy serwis może łączyć się z innymi systemami?', 'Tak, w uzgodnionym zakresie. Możliwość i koszt integracji zależą m.in. od dostępu do API, dokumentacji i ograniczeń zewnętrznego systemu.'],
  ['Czy projekt można realizować etapami?', 'Tak. Możemy określić funkcje potrzebne na start i zaplanować kolejne etapy. Zakres, terminy i wycenę ustalimy przed rozpoczęciem każdego etapu.'],
  ['Ile kosztuje i jak długo powstaje serwis?', 'Cena i termin zależą od liczby widoków, funkcji, integracji, materiałów i sposobu zarządzania treścią. Wycenę i harmonogram przygotuję po poznaniu zakresu projektu.'],
];

export default function DedicatedWebsiteService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page dedicated-service">
      <ServiceBreadcrumb name="Dedykowane serwisy WWW" path="/strony-www/dedykowane-serwisy-www" description="Projektowanie i tworzenie dedykowanych serwisów WWW z funkcjami i integracjami dopasowanymi do potrzeb firmy."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Dedykowane serwisy WWW</Label><h1>Serwis, który pracuje na Twoich <span>zasadach.</span></h1><p>Projektuję rozbudowane serwisy WWW z funkcjami dopasowanymi do Twojej firmy, odbiorców i sposobu działania.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o serwisie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Indywidualne funkcje</span><span>Przemyślana struktura</span><span>Możliwość rozwoju</span></div></div>
        <div className="dedicated-visual" aria-hidden="true"><div className="dedicated-back"/><div className="dedicated-window"><div className="dedicated-bar"><span/><span/><span/><i/></div><div className="dedicated-window-body"><div className="dedicated-copy"><small>TWOJA PRZESTRZEŃ ONLINE</small><strong>Jeden serwis.<br/><em>Wiele możliwości.</em></strong><span/><span/><b>Poznaj serwis <IconArrowUpRight size={14}/></b></div><div className="dedicated-modules"><div><IconSearch size={25} stroke={1.3}/><span>Wyszukiwanie</span></div><div><IconUsers size={25} stroke={1.3}/><span>Użytkownicy</span></div><div><IconDatabase size={25} stroke={1.3}/><span>Treści i dane</span></div><div><IconLink size={25} stroke={1.3}/><span>Integracje</span></div></div></div><div className="dedicated-footer"><span>Treści</span><span>Funkcje</span><span>Rozwój</span></div></div><div className="dedicated-badge"><IconBrowser size={38} stroke={1.25}/></div><span className="dedicated-node dedicated-node-one"/><span className="dedicated-node dedicated-node-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Dedykowany serwis WWW</Label><h2>Więcej możliwości w jednym <span>serwisie.</span></h2></div><p>Gdy standardowa witryna nie wystarcza, wspólnie planujemy strukturę, funkcje i integracje potrzebne Twojemu projektowi.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od pomysłu do działającego <span>serwisu.</span></h2></div><p>Przed rozpoczęciem uzgadniamy priorytety, funkcje, integracje i podział zadań, aby zakres projektu był jasny.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Przygotowanie treści, migracja danych, dodatkowe integracje, licencje zewnętrzne oraz dalsza opieka mogą wymagać osobnej wyceny.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Technologia i integracje</Label><h2>Rozwiązanie dopasowane do <span>projektu.</span></h2></div><p>Technologię dobieramy do funkcji, preferencji klienta, potrzeb edycji, budżetu i złożoności projektu.</p></div><div className="firm-tech-grid"><article><IconBrandWordpress className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy ważne jest zarządzanie treścią</span><h3>WordPress i CMS</h3><p>WordPress lub inny CMS może sprawdzić się w serwisie z rozbudowaną treścią i panelem edycji. Zakres funkcji, uprawnień i ewentualnych rozszerzeń ustalamy przed wyceną.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy potrzebujesz indywidualnych funkcji</span><h3>Next.js i zaplecze serwisu</h3><p>Next.js może posłużyć do budowy interfejsu, a odpowiednio dobrane zaplecze i baza danych do obsługi funkcji. W razie potrzeby serwis można połączyć z CMS-em.</p></article></div><div className="firm-info-strip"><strong>Jakie integracje są możliwe?</strong><p>Możemy zaplanować połączenia np. z CRM-em, narzędziami analitycznymi lub zewnętrznymi bazami danych. Zakres zależy od potrzeb, dostępności API i warunków dostawców.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Na pierwszą rozmowę nie musisz mieć gotowej specyfikacji. Wspólnie ustalimy potrzebne informacje, materiały i decyzje.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Liczba widoków i funkcji, uprawnienia użytkowników, panel CMS, integracje, migracja danych, wersje językowe oraz dostępność treści i dokumentacji. Ustalimy też, kto przygotowuje materiały.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>Serwis dedykowany czy strona <span>firmowa?</span></h2></div><div><p>Strona firmowa pomaga przedstawić firmę i jej ofertę. Dedykowany serwis może dodatkowo obsługiwać rozbudowane katalogi, role użytkowników lub integracje. Jeśli potrzebujesz przede wszystkim prezentacji oferty, sprawdź stronę firmową.</p><a className="firm-outline" href="/strony-www/strony-internetowe-dla-firm">Poznaj strony firmowe <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od pomysłu do <span>wdrożenia.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i co dzieje się z serwisem.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak powstaje dedykowany <span>serwis?</span></h2></div><p>Termin ustalamy indywidualnie po poznaniu funkcji, integracji, dostępności materiałów i priorytetów projektu.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na treści, dostępy, dokumentację API lub akceptacje, a także zmiana zakresu i dodatkowe integracje mogą wpłynąć na termin.</p></div></div></div></section>
      <ServiceExtras/>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje dedykowany <span>serwis WWW?</span></h2><p>Koszt zależy od struktury, funkcji, integracji i sposobu zarządzania treściami. Po rozmowie przygotuję wycenę dopasowaną do projektu.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Dedykowany serwis WWW</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres, potrzebne integracje, podział pracy i przewidywane koszty narzędzi.</p><a className="firm-button" href="/kontakt?pakiet=Dedykowane%20serwisy%20WWW#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
