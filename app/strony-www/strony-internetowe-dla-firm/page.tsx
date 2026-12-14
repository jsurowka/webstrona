import type { Metadata } from 'next';
import Image from 'next/image';
import { IconArrowDown, IconArrowUpRight, IconBrowser, IconDeviceMobile, IconSearch, IconMessageCircle, IconLayersIntersect, IconCode, IconRocket, IconChartBar, IconShieldCheck, IconPlus, IconLayoutGrid, IconPalette, IconMail, IconCircleCheck, IconBuilding, IconPhoto, IconFileText, IconKey, IconBrandWordpress, IconAdjustments } from '@tabler/icons-react';
import Navigation from '../../../components/Navigation';
import Footer from '../../../components/Footer';
import { ServiceLabel as Label, ServiceDecoration as Decoration, ServiceExtras } from '../../../components/ServiceShared';
import Contact from '../../../components/Contact';
import ServiceBreadcrumb from '../../../components/ServiceBreadcrumb';
import '../../strony-internetowe-dla-firm/service.css';

export const metadata: Metadata = {
  title: 'Strony internetowe dla firm | Web-Boost',
  description: 'Projektuję strony firmowe dopasowane do Twojej marki: responsywne, czytelne i przygotowane do rozwoju. Poznaj zakres usługi i porozmawiajmy o projekcie.',
  alternates: { canonical: '/strony-www/strony-internetowe-dla-firm' },
};

const features = [
  { title: 'Projekt dopasowany do marki', text: 'Układ, treści i detale budują spójny obraz Twojej firmy oraz ułatwiają klientom podjęcie decyzji.', icon: IconBrowser },
  { title: 'Wygoda na każdym ekranie', text: 'Strona jest projektowana z myślą o telefonach, tabletach i dużych monitorach.', icon: IconDeviceMobile },
  { title: 'Fundamenty widoczności', text: 'Przejrzysta struktura, podstawowa optymalizacja SEO i techniczne przygotowanie pod wyszukiwarki.', icon: IconSearch },
  { title: 'Gotowość do rozwoju', text: 'Rozwiązanie można rozbudować o kolejne treści, funkcje i integracje, gdy firma będzie ich potrzebować.', icon: IconChartBar },
];

const steps = [
  { title: 'Rozmowa i kierunek', text: 'Poznaję Twoją firmę, klientów i cel strony. Wspólnie ustalamy zakres oraz priorytety.', icon: IconMessageCircle },
  { title: 'Struktura i projekt', text: 'Planuję treść i projektuję interfejs, który porządkuje ofertę i prowadzi do kontaktu.', icon: IconLayersIntersect },
  { title: 'Realizacja i testy', text: 'Buduję stronę, dostosowuję ją do urządzeń i sprawdzam najważniejsze funkcje.', icon: IconCode },
  { title: 'Publikacja i rozwój', text: 'Uruchamiam gotową stronę i pomagam w jej dalszym rozwoju oraz utrzymaniu.', icon: IconRocket },
];

const deliverables = [
  ['Plan strony i treści', 'Ustalamy cel, grupę odbiorców, liczbę podstron i najważniejsze działania, które ma wykonać klient. Na tej podstawie przygotowuję strukturę serwisu.'],
  ['Projekt i wdrożenie', 'Projektuję układ dopasowany do marki, a po akceptacji buduję stronę i dostosowuję ją do telefonów, tabletów i komputerów.'],
  ['Kontakt i podstawy SEO', 'W uzgodnionym zakresie konfiguruję formularz i dane kontaktowe oraz przygotowuję strukturę nagłówków, podstawowe metadane i mapę strony.'],
  ['Testy i publikacja', 'Sprawdzam działanie uzgodnionych funkcji i widoków, a następnie publikuję stronę na wskazanym hostingu po uzyskaniu potrzebnych dostępów.'],
];

const preparation = [
  ['Informacje o firmie', 'Opis działalności, oferta, dane kontaktowe i informacje, które powinny znaleźć się na stronie.'],
  ['Materiały marki', 'Logo, kolory, zdjęcia, realizacje i inne grafiki, do których masz prawa. Jeśli ich nie masz, ustalimy sposób ich przygotowania.'],
  ['Treści i inspiracje', 'Teksty do podstron, odpowiedzi na pytania klientów oraz przykłady stron, których układ lub styl Ci odpowiada.'],
  ['Dostępy techniczne', 'W odpowiednim momencie dostęp do domeny, hostingu i obecnej strony, jeśli mają być wykorzystane przy wdrożeniu.'],
];

const timeline = [
  ['Ustalenie zakresu i struktury', '1–3 dni robocze', 'Rozmowa o potrzebach, plan podstron i doprecyzowanie funkcji.'],
  ['Projekt graficzny', '3–5 dni roboczych', 'Przygotowanie wyglądu strony oraz czas na zebranie i naniesienie uzgodnionych uwag.'],
  ['Budowa strony', '5–10 dni roboczych', 'Wdrożenie zaakceptowanego projektu, treści i ustalonych funkcjonalności.'],
  ['Testy i publikacja', '1–3 dni robocze', 'Sprawdzenie strony na różnych ekranach, formularza i pozostałych ustalonych funkcji oraz uruchomienie.'],
];
const deliverableIcons = [IconLayoutGrid, IconPalette, IconMail, IconCircleCheck];
const preparationIcons = [IconBuilding, IconPhoto, IconFileText, IconKey];

const questions = [
  ['Ile kosztuje strona internetowa dla firmy?', 'Strona firmowa w Web-Boost zaczyna się od 2 000 zł. Ostateczna wycena zależy od zakresu, liczby podstron i potrzebnych funkcji.'],
  ['Ile trwa przygotowanie strony?', 'Prosta strona firmowa może zająć orientacyjnie kilka tygodni od otrzymania kompletu uzgodnionych materiałów. Dokładny termin ustalamy po poznaniu zakresu i dostępności materiałów.'],
  ['Czy strona będzie działać na telefonie?', 'Tak. Projekt i układ dopasowuję do telefonów, tabletów i komputerów, a przed publikacją sprawdzam najważniejsze widoki.'],
  ['Czy mogę później rozwijać stronę?', 'Tak. Zakres dalszych zmian, nowych treści i funkcji ustalamy zgodnie z potrzebami Twojej firmy. Mogę także pomóc w opiece technicznej.'],
];

export default function CompanyWebsites() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page">
      <ServiceBreadcrumb name="Strony internetowe dla firm" path="/strony-www/strony-internetowe-dla-firm" description="Projektowanie i tworzenie responsywnych stron internetowych dla firm, dopasowanych do marki i potrzeb biznesowych."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Strony internetowe dla firm</Label><h1>Twoja firma zasługuje na dobrą <span>stronę.</span></h1><p>Projektuję strony, które jasno przedstawiają Twoją ofertę, budują zaufanie i pomagają klientom zrobić kolejny krok.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o stronie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Indywidualny projekt</span><span>Wersja na telefon</span><span>Podstawy SEO</span></div></div>
        <div className="firm-hero-visual"><div className="firm-image-back" aria-hidden="true"/><div className="firm-image-frame"><Image src="/portfolio/insteel.jpg" alt="Szklana balustrada w realizacji InSteel&Glass" width={1024} height={768} sizes="(max-width: 800px) 90vw, 650px" priority/></div><div className="firm-visual-caption"><span>Wybrana realizacja</span><strong>InSteel&amp;Glass</strong><a href="https://web-boost.pl/portfolio/insteelglass/" aria-label="Zobacz realizację InSteel&Glass"><IconArrowUpRight size={22} aria-hidden="true"/></a></div><span className="firm-visual-square" aria-hidden="true"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Strona, która pracuje<br/>na Twoje <span>cele.</span></h2></div><p>Od pierwszego pomysłu do gotowej strony — każdy element ma pomagać Twoim klientom lepiej poznać firmę i łatwiej się z nią skontaktować.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Co obejmuje współpraca</Label><h2>Od pierwszej rozmowy do gotowej <span>strony.</span></h2></div><p>Zakres ustalamy przed rozpoczęciem prac. Dzięki temu wiesz, co powstanie w ramach projektu i które elementy wymagają osobnych ustaleń.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text], index) => { const Icon = deliverableIcons[index]; return <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>; })}</div><p className="firm-note">Tworzenie tekstów i zdjęć, dodatkowe integracje, wielojęzyczność, rozbudowane SEO oraz dalsza opieka mogą wymagać osobnej wyceny — ustalimy to przed rozpoczęciem prac.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Technologia i CMS</Label><h2>Rozwiązanie dobrane do <span>Twojej firmy.</span></h2></div><p>Technologię dobieramy wspólnie: znaczenie mają Twoje preferencje, budżet, funkcje, złożoność projektu i to, jak chcesz później pracować ze stroną.</p></div><div className="firm-tech-grid"><article><IconBrandWordpress className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy chcesz wygodnie edytować treści</span><h3>WordPress i CMS</h3><p>WordPress często sprawdza się przy stronach firmowych, których właściciele chcą samodzielnie aktualizować treści lub prowadzić blog. Panel CMS pozwala zarządzać uzgodnionymi elementami strony bez edycji kodu.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy projekt wymaga indywidualnych rozwiązań</span><h3>Next.js i rozwiązania dedykowane</h3><p>Next.js może być dobrym wyborem przy niestandardowym projekcie, bardziej złożonych funkcjach lub integracjach. Jeśli potrzebujesz edycji treści, można połączyć go z odpowiednio dobranym CMS-em.</p></article></div><div className="firm-info-strip"><strong>Czy każda strona ma CMS?</strong><p>Nie zawsze jest potrzebny. Przed wyceną ustalimy, które treści chcesz zmieniać samodzielnie, a które mogą pozostać bez panelu. Możliwości, koszt i sposób obsługi zależą od wybranego rozwiązania i zakresu projektu.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co warto przygotować przed <span>startem?</span></h2></div><p>Nie musisz mieć wszystkiego na pierwszą rozmowę. Wspólnie ustalimy listę materiałów i zdecydujemy, co dostarczasz, a w czym potrzebujesz pomocy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text], index) => { const Icon = preparationIcons[index]; return <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>; })}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Decyzje, które wpływają na cenę i czas</strong><p>Liczba podstron i wersji językowych, zakres projektu graficznego, CMS, formularze i integracje, przygotowanie treści, migracja starej strony oraz późniejsza opieka — każdy z tych elementów wpływa na zakres prac. Uzgodnimy je przed przygotowaniem wyceny.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Wybrane realizacje</Label><h2>Projekty dla <span>firm.</span></h2></div><a className="firm-outline" href="/portfolio">Wszystkie realizacje <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-project-grid"><article className="firm-project"><a href="https://web-boost.pl/portfolio/insteelglass/"><Image src="/portfolio/insteel.jpg" alt="Realizacja InSteel&Glass — szklana balustrada przy domu" width={1024} height={768} sizes="(max-width:800px) 90vw, 600px"/><span>Strona firmowa <IconArrowUpRight size={20} aria-hidden="true"/></span></a><h3>InSteel&amp;Glass</h3><p>Strona prezentująca producenta konstrukcji stalowych i szklanych.</p></article><article className="firm-project"><a href="https://web-boost.pl/portfolio/martin-mosaic-strona-internetowa-londyn/"><Image src="/martin.webp" alt="Realizacja Martin Mosaic — dekoracyjna mozaika" width={1024} height={768} sizes="(max-width:800px) 90vw, 600px"/><span>Strona firmowa · SEO <IconArrowUpRight size={20} aria-hidden="true"/></span></a><h3>Martin Mosaic</h3><p>Strona i lokalna widoczność w Google dla producenta mozaik.</p></article></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od pomysłu do <span>wdrożenia.</span></h2></div><p>Każdy projekt prowadzę etapami, tak abyś wiedział, co dzieje się z Twoją stroną i jakie decyzje podejmujemy po drodze.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Ile trwa przygotowanie <span>strony?</span></h2></div><p>Przedstawione czasy to przykład dla prostej strony firmowej, a nie gwarantowany termin. Rzeczywisty harmonogram ustalamy indywidualnie po poznaniu zakresu.</p></div><div className="firm-timeline-list">{timeline.map(([title,duration,text]) => <article className="firm-timeline-row" key={title}><h3>{title}</h3><strong>{duration}</strong><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace nad stroną rozpoczynam po otrzymaniu kompletu materiałów i dostępów potrzebnych na dany etap oraz uzgodnieniu warunków współpracy.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Brak tekstów, zdjęć lub dostępów, długie oczekiwanie na akceptację, zmiana zakresu w trakcie prac, dodatkowe poprawki, integracje i kolejne wersje językowe mogą wydłużyć harmonogram. Poinformuję Cię, gdy zmiana wpłynie na termin lub wycenę.</p></div></div><p className="firm-note">Podane przedziały są orientacyjne i nie obejmują nieprzewidzianego czasu oczekiwania na materiały, akceptacje ani zewnętrzne usługi. Niektóre etapy mogą się nakładać.</p></div></section>
      <ServiceExtras/>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje strona <span>firmowa?</span></h2><p>Każda firma ma inne potrzeby. Ostateczną cenę ustalam indywidualnie, po poznaniu zakresu projektu i jego celów.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Strona firmowa</p><strong><span>od</span> 2 000 zł</strong><p>Indywidualny projekt, prezentacja firmy i oferty, wersja mobilna oraz podstawowa optymalizacja SEO.</p><a className="firm-button" href="/kontakt?pakiet=Strona%20firmowa#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Portfolio</Label><h2>Poznaj powiązany <span>projekt.</span></h2></div><div><p>Zobacz przykład pracy związanej z tą usługą.</p><a className="firm-outline" href="/portfolio#insteelglass">Zobacz InSteel&Glass w portfolio <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
