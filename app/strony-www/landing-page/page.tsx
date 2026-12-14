import type { Metadata } from 'next';
import { IconAdjustments, IconArrowDown, IconArrowUpRight, IconBrandWordpress, IconBrowser, IconChartBar, IconCircleCheck, IconCode, IconDeviceMobile, IconFileText, IconKey, IconLayoutGrid, IconMail, IconMessageCircle, IconPalette, IconPhoto, IconPlus, IconRocket, IconShieldCheck, IconTargetArrow, IconUsers } from '@tabler/icons-react';
import Navigation from '../../../components/Navigation';
import Footer from '../../../components/Footer';
import Contact from '../../../components/Contact';
import ServiceBreadcrumb from '../../../components/ServiceBreadcrumb';
import { ServiceLabel as Label, ServiceDecoration as Decoration, ServiceExtras } from '../../../components/ServiceShared';
import '../../strony-internetowe-dla-firm/service.css';
import '../../strony-one-page/one-page.css';
import './landing.css';

export const metadata: Metadata = {
  title: 'Landing Page – strony sprzedażowe i kampanijne | Web-Boost',
  description: 'Projektuję landing page dopasowany do Twojej oferty i celu kampanii. Poznaj zakres, sposób współpracy i możliwości pomiaru efektów.',
  alternates: { canonical: '/strony-www/landing-page' },
};

const features = [
  { title: 'Jeden wyraźny cel', text: 'Ustalamy, czy strona ma zachęcać do kontaktu, zapisu, zakupu czy innego działania, i podporządkowujemy mu układ.', icon: IconTargetArrow },
  { title: 'Oferta bez zbędnych kroków', text: 'Najważniejsze korzyści, odpowiedzi na pytania i wezwanie do działania układam w czytelną historię.', icon: IconLayoutGrid },
  { title: 'Wygoda na każdym ekranie', text: 'Projekt dostosowuję do telefonu, tabletu i komputera, dbając o czytelność i wygodę korzystania.', icon: IconDeviceMobile },
  { title: 'Możliwość pomiaru', text: 'W uzgodnionym zakresie przygotowuję stronę do mierzenia wybranych działań i oceny kampanii.', icon: IconChartBar },
];
const deliverables = [
  ['Cel i struktura', 'Poznaję ofertę, odbiorców i źródło ruchu. Ustalamy główne działanie oraz kolejność sekcji i argumentów.', IconTargetArrow],
  ['Projekt i wdrożenie', 'Projektuję stronę w stylistyce Twojej marki, a po akceptacji wdrażam uzgodniony układ i treści.', IconPalette],
  ['Kontakt i integracje', 'Zależnie od potrzeb przygotowuję formularz lub inne wezwanie do działania oraz uzgodnione integracje.', IconMail],
  ['Testy i publikacja', 'Sprawdzam widoki, działanie uzgodnionych funkcji i uruchamiam stronę po otrzymaniu potrzebnych dostępów.', IconCircleCheck],
] as const;
const preparation = [
  ['Oferta i cel', 'Opis produktu lub usługi, grupa odbiorców, warunki oferty i działanie, które ma wykonać użytkownik.', IconUsers],
  ['Materiały marki', 'Logo, kolory, zdjęcia oraz inne materiały, do których masz prawa. Ustalimy, co zrobić, jeśli czegoś brakuje.', IconPhoto],
  ['Treści i kampania', 'Dostępne teksty, odpowiedzi na pytania klientów, dowody wiarygodności i informacje o planowanych kanałach promocji.', IconFileText],
  ['Dostępy i narzędzia', 'W odpowiednim momencie dostęp do domeny, hostingu oraz narzędzi formularza lub analityki, jeśli będą potrzebne.', IconKey],
] as const;
const steps = [
  { title: 'Cel i odbiorcy', text: 'Poznaję ofertę, odbiorców oraz działanie, do którego ma prowadzić strona.', icon: IconMessageCircle },
  { title: 'Treść i projekt', text: 'Planuję sekcje i przygotowuję projekt dopasowany do marki oraz kampanii.', icon: IconPalette },
  { title: 'Wdrożenie i testy', text: 'Buduję stronę i sprawdzam uzgodnione funkcje, formularz oraz widoki.', icon: IconCode },
  { title: 'Publikacja', text: 'Uruchamiam stronę i przekazuję informacje potrzebne do jej użytkowania.', icon: IconRocket },
];
const timeline = [
  ['Ustalenie zakresu', 'Określamy cel, grupę odbiorców, potrzebne funkcje i odpowiedzialność za materiały.'],
  ['Treści i projekt', 'Porządkujemy ofertę i materiały, a następnie przygotowuję projekt oraz nanoszę uzgodnione uwagi.'],
  ['Wdrożenie i integracje', 'Buduję zaakceptowaną stronę, konfiguruję ustalone funkcje i ewentualne integracje.'],
  ['Testy i publikacja', 'Sprawdzam stronę na różnych ekranach oraz testuję uzgodnione działania przed uruchomieniem.'],
];
const questions = [
  ['Czym różni się landing page od strony One Page?', 'Landing page koncentruje się na konkretnym celu, np. zapisie na konsultację lub kampanii reklamowej. One Page opisuje układ całej witryny pod jednym adresem; może, ale nie musi, pełnić funkcję landing page’a.'],
  ['Czy landing page sprawdzi się bez płatnych reklam?', 'Tak. Możesz kierować na niego osoby z newslettera, mediów społecznościowych, kodu QR lub innych kanałów. Sposób pozyskiwania ruchu warto ustalić przed projektem.'],
  ['Czy mogę samodzielnie edytować treści?', 'Tak, jeśli uzgodnimy odpowiedni CMS lub inny sposób edycji. Przed wyceną ustalimy, które elementy mają być dostępne do samodzielnych zmian.'],
  ['Czy można mierzyć skuteczność strony?', 'Tak. Możemy uzgodnić konfigurację narzędzi analitycznych i zdarzeń, np. wysłania formularza. Sposób pomiaru i wymagane zgody zależą od użytych narzędzi oraz konfiguracji.'],
  ['Ile kosztuje i jak długo powstaje landing page?', 'Cena i termin zależą od celu, treści, projektu, integracji oraz dostępności materiałów. Wycenę i harmonogram przygotowuję po poznaniu zakresu.'],
];

export default function LandingPageService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page landing-service">
      <ServiceBreadcrumb name="Landing Page" path="/strony-www/landing-page" description="Projektowanie i tworzenie stron landing page dopasowanych do oferty oraz celu kampanii."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Landing Page</Label><h1>Jedna oferta. Jeden <span>cel.</span></h1><p>Projektuję landing page, który przedstawia wartość Twojej oferty i prowadzi odbiorcę do konkretnego działania — od pierwszego kliknięcia do kontaktu.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o kampanii <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Jasny cel</span><span>Projekt dla Twojej marki</span><span>Wygoda na telefonie</span></div></div>
        <div className="landing-visual" aria-hidden="true"><div className="landing-orbit landing-orbit-one"/><div className="landing-orbit landing-orbit-two"/><div className="landing-window"><div className="onepage-window-bar"><span/><span/><span/><i/></div><div className="landing-window-content"><span className="landing-window-label">TWOJA KAMPANIA</span><strong>Od uwagi<br/>do <em>działania.</em></strong><span className="landing-line"/><span className="landing-line landing-line-short"/><span className="landing-fake-button">Poznaj ofertę <IconArrowUpRight size={16}/></span></div><div className="landing-window-footer"><span>Oferta</span><span>Korzyści</span><span>Kontakt</span></div></div><div className="landing-target"><IconTargetArrow size={42} stroke={1.2}/></div><span className="landing-node landing-node-one"/><span className="landing-node landing-node-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Landing Page</Label><h2>Strona z konkretnym <span>zadaniem.</span></h2></div><p>Landing page skupia uwagę na jednej ofercie lub kampanii. Pomaga odbiorcy zrozumieć propozycję i wykonać kolejny krok.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od pomysłu do strony <span>kampanii.</span></h2></div><p>Zakres ustalamy przed rozpoczęciem prac, aby projekt odpowiadał Twojej ofercie i planowanym działaniom.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Przygotowanie treści, prowadzenie reklam, zaawansowana analityka, dodatkowe integracje i dalsza optymalizacja mogą wymagać osobnej wyceny.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Technologia i pomiar</Label><h2>Narzędzia dobrane do <span>kampanii.</span></h2></div><p>Technologię dobieramy do sposobu edycji treści, preferencji klienta, budżetu i złożoności funkcji.</p></div><div className="firm-tech-grid"><article><IconBrandWordpress className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy chcesz edytować treści</span><h3>WordPress i CMS</h3><p>WordPress może być wygodny, gdy planujesz samodzielnie zmieniać ofertę lub treści. Zakres edycji ustalamy przed wyceną.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy potrzebujesz indywidualnych funkcji</span><h3>Next.js i rozwiązania dedykowane</h3><p>Next.js może sprawdzić się przy niestandardowym projekcie lub integracjach. W razie potrzeby stronę można połączyć z CMS-em.</p></article></div><div className="firm-info-strip"><strong>Co z analityką i integracjami?</strong><p>Możemy ustalić konfigurację formularza, narzędzi analitycznych i pomiaru zdarzeń. Zakres integracji oraz sposób obsługi wymaganych zgód uzgadniamy przed wdrożeniem.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Na pierwszą rozmowę nie musisz mieć wszystkiego. Wspólnie ustalimy, które materiały dostarczasz i w czym potrzebujesz pomocy.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Zakres i długość strony, przygotowanie materiałów, CMS, formularz, integracje, analityka, wersje językowe i liczba uzgodnionych poprawek. Ustalimy też, kto przygotowuje treści i prowadzi kampanię.</p></div></div></section>
      <section className="firm-section firm-work"><div className="firm-wrap firm-onepage-choice"><div><Label>Jak wybrać?</Label><h2>Landing Page czy strona <span>One Page?</span></h2></div><div><p>Landing page skupia się na jednym celu, np. zapisie na konsultację. One Page przedstawia informacje na jednej stronie i może służyć jako witryna firmy. Jeśli Twoja oferta potrzebuje osobnych, rozbudowanych podstron, sprawdź też stronę firmową.</p><div className="firm-actions"><a className="firm-outline" href="/strony-www/strona-one-page">Poznaj One Page <IconArrowUpRight size={18} aria-hidden="true"/></a><a className="firm-outline" href="/strony-www/strony-internetowe-dla-firm">Poznaj strony firmowe <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od pomysłu do <span>wdrożenia.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i co dzieje się ze stroną.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak powstaje <span>landing page?</span></h2></div><p>Termin ustalamy indywidualnie po poznaniu zakresu projektu, dostępności materiałów i potrzebnych integracji.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na treści, dostępy lub akceptację, zmiana oferty, dodatkowe poprawki i integracje mogą wpłynąć na termin. O zmianach ustaleń informuję na bieżąco.</p></div></div></div></section>
      <ServiceExtras/>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje <span>landing page?</span></h2><p>Koszt zależy od celu, zawartości i potrzebnych funkcji. Po rozmowie przygotuję wycenę dopasowaną do Twojego projektu.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Landing Page</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres strony, potrzebne integracje i podział pracy nad materiałami.</p><a className="firm-button" href="/kontakt?pakiet=Landing%20Page#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
