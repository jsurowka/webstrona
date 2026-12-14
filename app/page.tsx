import { IconArrowUpRight, IconArrowDown } from '@tabler/icons-react';
import Navigation from '../components/Navigation';
import HeroVisual from '../components/HeroVisual';
import Contact from '../components/Contact';
import Portfolio from '../components/Portfolio';
import Services from '../components/Services';
import About from '../components/About';
import Pricing from '../components/Pricing';
import Process from '../components/Process';
import Technologies from '../components/Technologies';
import Footer from '../components/Footer';

export default function Home() {
  return <>
    <a className="skip" href="#main">Przejdź do treści</a>
    <Navigation/>
    <main id="main">
      <section className="hero"><div className="hero-inner"><div className="hero-copy"><h1>Od pomysłu<br/>do cyfrowej<br/><span className="blue">przewagi.</span></h1><p className="lead">Od strategii i projektu, przez dopracowany kod, po wdrożenie i rozwój. Tworzę strony, sklepy i aplikacje, które pracują na wyniki Twojej firmy.</p><div className="actions"><a className="button" href="/kontakt#formularz">Zbudujmy coś razem <IconArrowUpRight size={18} aria-hidden="true"/></a><a className="hero-secondary" href="#uslugi">Poznaj moje usługi <IconArrowDown size={16} aria-hidden="true"/></a></div></div><HeroVisual/></div></section>
      <Portfolio/>
      <Services/>
      <Technologies/>
      <Pricing/>
      <About/>
      <Process/>
      <Contact/>
    </main>
    <Footer/>
  </>;
}










