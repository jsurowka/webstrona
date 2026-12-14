import type { Metadata } from 'next';
import { IconAdjustments, IconArrowDown, IconArrowUpRight, IconBrandWordpress, IconChartBar, IconCircleCheck, IconCode, IconCreditCard, IconDeviceMobile, IconFileText, IconKey, IconLayoutGrid, IconMessageCircle, IconPackage, IconPalette, IconPhoto, IconPlus, IconRocket, IconShieldCheck, IconShoppingBag, IconShoppingCart, IconTruck } from '@tabler/icons-react';
import Navigation from '../../../components/Navigation';
import Footer from '../../../components/Footer';
import Contact from '../../../components/Contact';
import ServiceBreadcrumb from '../../../components/ServiceBreadcrumb';
import { ServiceLabel as Label, ServiceDecoration as Decoration, ServiceExtras } from '../../../components/ServiceShared';
import '../../strony-internetowe-dla-firm/service.css';
import '../../strony-one-page/one-page.css';
import './shop.css';

export const metadata: Metadata = {
  title: 'Sklepy internetowe dla firm | Web-Boost',
  description: 'Projektuję sklepy internetowe dopasowane do Twoich produktów i sposobu sprzedaży. Poznaj zakres wdrożenia, integracje i etapy współpracy.',
  alternates: { canonical: '/strony-www/sklepy-internetowe' },
};

const features = [
  { title: 'Wygodne zakupy', text: 'Czytelna oferta, intuicyjny koszyk i przemyślana ścieżka zamówienia pomagają klientom znaleźć i kupić produkt.', icon: IconShoppingCart },
  { title: 'Sprzedaż na każdym ekranie', text: 'Projekt dostosowuję do telefonów, tabletów i komputerów, dbając o wygodne przeglądanie produktów.', icon: IconDeviceMobile },
  { title: 'Płatności i dostawy', text: 'W uzgodnionym zakresie integruję sklep z wybranymi operatorami płatności i dostawy.', icon: IconTruck },
  { title: 'Panel do obsługi sklepu', text: 'Dobieramy sposób zarządzania produktami, zamówieniami i treściami do Twojego modelu pracy.', icon: IconPackage },
];
const deliverables = [
  ['Plan sklepu i oferty', 'Ustalamy grupy produktów, kategorie, sposób zamawiania oraz funkcje potrzebne Twojej firmie.', IconLayoutGrid],
  ['Projekt i wdrożenie', 'Projektuję wygląd sklepu dopasowany do marki, wdrażam uzgodnione widoki i konfiguruję wybraną platformę.', IconPalette],
  ['Płatności i dostawy', 'Pomagam skonfigurować uzgodnione metody dostawy i połączyć sklep z wybranym operatorem płatności.', IconCreditCard],
  ['Testy i uruchomienie', 'Sprawdzam uzgodnione funkcje i proces składania zamówienia, a następnie publikuję sklep po uzyskaniu dostępów.', IconCircleCheck],
] as const;
const preparation = [
  ['Produkty i oferta', 'Lista produktów, wariantów, cen, stanów, kategorii i kosztów dostawy; ustalimy też, kto wprowadza produkty.', IconPackage],
  ['Materiały marki', 'Logo, kolory oraz zdjęcia produktów i grafiki, do których masz prawa. Ustalimy, jak przygotować brakujące materiały.', IconPhoto],
  ['Treści i zasady sprzedaży', 'Opisy produktów, informacje o firmie, dostawach, zwrotach i reklamacji oraz dokumenty przygotowane dla Twojego sklepu.', IconFileText],
  ['Konta i dostępy', 'W odpowiednim momencie dostęp do domeny, hostingu oraz kont operatorów płatności i dostaw, jeśli będą potrzebne.', IconKey],
] as const;
const steps = [
  { title: 'Potrzeby i oferta', text: 'Poznaję Twoje produkty, klientów i sposób obsługi zamówień.', icon: IconMessageCircle },
  { title: 'Projekt sklepu', text: 'Planuję strukturę, wygląd i najważniejsze etapy zakupów.', icon: IconPalette },
  { title: 'Wdrożenie i integracje', text: 'Buduję sklep, konfiguruję ustalone funkcje, płatności i dostawy.', icon: IconCode },
  { title: 'Testy i start', text: 'Sprawdzam zamówienie i uruchamiam sklep po uzgodnionej akceptacji.', icon: IconRocket },
];
const timeline = [
  ['Ustalenie zakresu', 'Określamy liczbę produktów, funkcje, integracje, platformę oraz podział pracy nad materiałami.'],
  ['Struktura i projekt', 'Planuję widoki sklepu i przygotowuję projekt; następnie zbieram i nanoszę uzgodnione uwagi.'],
  ['Budowa i konfiguracja', 'Wdrażam zaakceptowany projekt, uzgodnione produkty oraz integracje z płatnościami i dostawą.'],
  ['Testy i publikacja', 'Sprawdzam działanie uzgodnionych funkcji, zamówienia i widoków przed uruchomieniem sklepu.'],
];
const questions = [
  ['Czy będę samodzielnie dodawać produkty?', 'Tak, wspólnie dobierzemy panel i ustalimy zakres samodzielnej edycji. Otrzymasz instrukcję obsługi dopasowaną do wdrożonego sklepu.'],
  ['Czy sklep może obsługiwać płatności online i dostawy?', 'Tak. W uzgodnionym zakresie zintegruję sklep z wybranymi operatorami. Dostępność metod zależy od usługodawcy, platformy i założenia odpowiednich kont.'],
  ['Ile produktów można dodać do sklepu?', 'Zależy to od wybranej platformy, hostingu i sposobu przygotowania danych. Przed wyceną ustalimy liczbę produktów oraz to, kto i w jakim zakresie je wprowadza.'],
  ['Jakie koszty poza wdrożeniem warto uwzględnić?', 'Mogą pojawić się opłaty za domenę, hosting, płatne wtyczki lub abonamenty, prowizje operatorów płatności oraz opieka i rozwój. Ich zakres zależy od wybranych usług.'],
  ['Ile kosztuje i jak długo powstaje sklep?', 'Cena i termin zależą m.in. od liczby produktów, projektu, platformy, integracji i gotowości materiałów. Wycenę i harmonogram przygotowuję po poznaniu zakresu.'],
];

export default function OnlineShopService() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a><Navigation/>
    <main id="main" className="firm-page shop-service">
      <ServiceBreadcrumb name="Sklepy internetowe" path="/strony-www/sklepy-internetowe" description="Projektowanie i tworzenie sklepów internetowych dopasowanych do produktów oraz sposobu sprzedaży firmy."/>
      <section className="firm-hero"><Decoration/><div className="firm-wrap firm-hero-grid">
        <div className="firm-hero-copy"><Label>Sklepy internetowe</Label><h1>Twój sklep. Twoje miejsce na <span>rozwój.</span></h1><p>Projektuję sklepy internetowe, które przejrzyście prezentują produkty i ułatwiają klientom zakupy, a Tobie — codzienną obsługę sprzedaży.</p><div className="firm-actions"><a className="firm-button" href="/kontakt#formularz">Porozmawiajmy o sklepie <IconArrowUpRight size={19} aria-hidden="true"/></a><a className="firm-button-secondary" href="#zakres">Poznaj zakres usługi <IconArrowDown size={18} aria-hidden="true"/></a></div><div className="firm-hero-notes"><span>Projekt dopasowany do marki</span><span>Wygodne zakupy</span><span>Panel zarządzania</span></div></div>
        <div className="shop-visual" aria-hidden="true"><div className="shop-frame"/><div className="shop-window"><div className="shop-bar"><span/><span/><span/><i/><IconShoppingBag size={16}/></div><div className="shop-window-body"><div className="shop-window-copy"><small>TWÓJ SKLEP ONLINE</small><strong>Produkty,<br/>które mają <em>znaczenie.</em></strong><span/><span/><b>Odkryj ofertę <IconArrowUpRight size={14}/></b></div><div className="shop-product"><IconShoppingBag size={67} stroke={.8}/><div><span/><span/></div></div></div><div className="shop-window-footer"><span>Produkty</span><span>Płatności</span><span>Dostawa</span></div></div><div className="shop-cart"><IconShoppingCart size={39} stroke={1.3}/></div><span className="shop-node shop-node-one"/><span className="shop-node shop-node-two"/></div>
      </div></section>
      <section id="zakres" className="firm-section firm-features"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Sklep internetowy</Label><h2>Sprzedaż, która zaczyna się od dobrego <span>doświadczenia.</span></h2></div><p>Od prezentacji produktów po finalizację zamówienia — każdy element sklepu dopasowujemy do potrzeb Twoich klientów i sposobu działania firmy.</p></div><div className="firm-feature-grid">{features.map(({title,text,icon:Icon}) => <article className="firm-feature" key={title}><Icon size={34} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-deliverables"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Zakres usługi</Label><h2>Od pomysłu do otwarcia <span>sklepu.</span></h2></div><p>Przed rozpoczęciem ustalamy funkcje, liczbę produktów, integracje i podział zadań, aby zakres projektu był jasny.</p></div><div className="firm-detail-grid">{deliverables.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><p className="firm-note">Przygotowanie opisów i zdjęć, wprowadzanie większej liczby produktów, dodatkowe integracje, opłaty operatorów, zaawansowane SEO i dalsza opieka mogą wymagać osobnej wyceny.</p></div></section>
      <section className="firm-section firm-technology"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Technologia i integracje</Label><h2>Sklep dopasowany do Twojego <span>biznesu.</span></h2></div><p>Technologię dobieramy do liczby produktów, preferencji klienta, budżetu i złożoności funkcji. Wspólnie ustalamy także możliwości dalszej rozbudowy.</p></div><div className="firm-tech-grid"><article><IconBrandWordpress className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy potrzebujesz panelu do samodzielnej obsługi</span><h3>WordPress i WooCommerce</h3><p>WooCommerce może sprawdzić się w sklepie opartym na WordPressie, gdy chcesz zarządzać produktami i zamówieniami w panelu. Możliwości oraz potrzebne rozszerzenia ustalamy przed wyceną.</p></article><article><IconCode className="firm-tech-icon" size={34} stroke={1.4} aria-hidden="true"/><span className="firm-kicker">Gdy potrzebujesz indywidualnych funkcji</span><h3>Rozwiązania dedykowane</h3><p>Przy niestandardowych potrzebach możemy rozważyć indywidualny interfejs, np. w Next.js, połączony z odpowiednim zapleczem e-commerce, panelem i integracjami.</p></article></div><div className="firm-info-strip"><strong>Płatności, dostawa i inne systemy</strong><p>Dobierzemy potrzebne integracje, np. operatora płatności, usługi dostawy, system magazynowy lub narzędzia analityczne. Dostępność i koszt zależą od platformy oraz wybranych dostawców.</p></div></div></section>
      <section className="firm-section firm-preparation"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Przygotowanie do współpracy</Label><h2>Co przygotować przed <span>startem?</span></h2></div><p>Na pierwszą rozmowę nie musisz mieć wszystkiego. Wspólnie ustalimy potrzebne materiały, dostępy i decyzje.</p></div><div className="firm-detail-grid">{preparation.map(([title,text,Icon]) => <article className="firm-detail" key={title}><span className="firm-detail-icon"><Icon size={25} stroke={1.5} aria-hidden="true"/></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div><div className="firm-info-strip"><strong><IconAdjustments size={21} stroke={1.5} aria-hidden="true"/>Co wpływa na wycenę i termin?</strong><p>Liczba produktów i wariantów, gotowość opisów i zdjęć, projekt, platforma, integracje, wersje językowe oraz migracja danych. Ustalimy także, kto przygotowuje treści, dokumenty i wprowadza produkty.</p></div></div></section>
      <section className="firm-section firm-process"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Współpraca</Label><h2>Od pomysłu do pierwszych <span>zamówień.</span></h2></div><p>Projekt prowadzę etapami, tak abyś wiedział, jakie decyzje podejmujemy i co dzieje się ze sklepem.</p></div><div className="firm-step-grid">{steps.map(({title,text,icon:Icon},index) => <article className="firm-step" key={title}><span className="firm-step-number">{String(index+1).padStart(2,'0')}</span><Icon size={35} stroke={1.4} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="firm-section firm-timeline"><Decoration/><div className="firm-wrap"><div className="firm-section-heading"><div><Label>Harmonogram</Label><h2>Jak powstaje sklep <span>internetowy?</span></h2></div><p>Termin ustalamy indywidualnie po poznaniu zakresu, liczby produktów, integracji i dostępności materiałów.</p></div><div className="firm-timeline-list">{timeline.map(([title,text]) => <article className="firm-timeline-row onepage-timeline-row" key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><div className="firm-timeline-notes"><div><h3>Kiedy zaczynają się prace?</h3><p>Rozmowę i ustalenie zakresu możemy rozpocząć wcześniej. Właściwe prace zaczynam po uzgodnieniu warunków oraz otrzymaniu materiałów i dostępów potrzebnych na dany etap.</p></div><div><h3>Co może wydłużyć projekt?</h3><p>Oczekiwanie na dane produktów, zdjęcia, dostępy lub akceptacje, zmiany zakresu oraz konfiguracja i weryfikacja kont operatorów mogą wpłynąć na termin.</p></div></div></div></section>
      <ServiceExtras kind="shop"/>
      <section className="firm-section firm-price"><div className="firm-wrap firm-price-grid"><div><Label>Wycena</Label><h2>Ile kosztuje sklep <span>internetowy?</span></h2><p>Koszt zależy od katalogu produktów, projektu, wybranej platformy i potrzebnych integracji. Po rozmowie przygotuję wycenę dopasowaną do Twojego sklepu.</p></div><div className="firm-price-card"><IconShieldCheck size={34} stroke={1.4} aria-hidden="true"/><p>Sklep internetowy</p><strong className="onepage-price-title">Wycena indywidualna</strong><p>Przed rozpoczęciem ustalimy zakres wdrożenia, sposób obsługi produktów, integracje i przewidywane koszty narzędzi.</p><a className="firm-button" href="/kontakt?pakiet=Sklepy%20internetowe#formularz">Zapytaj o wycenę <IconArrowUpRight size={18} aria-hidden="true"/></a></div></div></section>
      <section className="firm-section firm-faq"><div className="firm-wrap firm-faq-grid"><div><Label>Pytania i odpowiedzi</Label><h2>Warto wiedzieć przed <span>startem.</span></h2><p>Masz inne pytanie? Napisz do mnie — pomogę Ci zaplanować kolejny krok.</p><a className="firm-outline" href="/kontakt#formularz">Porozmawiajmy <IconArrowUpRight size={18} aria-hidden="true"/></a></div><div className="firm-questions">{questions.map(([question,answer]) => <details key={question}><summary>{question}<IconPlus size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
      <Contact/>
    </main><Footer/>
  </>;
}
