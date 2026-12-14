import Image from 'next/image';
import { IconArrowUpRight } from '@tabler/icons-react';
import BrandMark from './BrandMark';

export default function About() {
  return <section id="o-mnie" className="about-section">
    <div className="about-background" aria-hidden="true"><span className="about-spark about-spark-one"/><span className="about-spark about-spark-two"/><span className="about-square about-square-one"/><span className="about-square about-square-two"/></div>
    <div className="about-inner">
      <header className="about-heading"><p className="portfolio-label"><BrandMark/> O mnie</p><h2>Za każdym projektem stoi <span>człowiek.</span></h2><p>Poznaj osobę, która stoi za projektami Web-Boost.</p></header>
      <div className="about-profile">
        <div className="about-portrait-wrap"><div className="about-portrait-frame"><Image src="/about-placeholder.webp" alt="Przykładowy portret osoby — zdjęcie do zastąpienia" width={1086} height={1448} sizes="(max-width: 800px) 90vw, 370px"/></div><span className="about-portrait-note">Zdjęcie przykładowe</span><span className="about-portrait-square" aria-hidden="true"/></div>
        <div className="about-profile-copy"><h3>Cześć, jestem Jakub Surówka.</h3><p className="about-role">Web Designer &amp; Developer — założyciel Web-Boost.</p><p className="about-description">Łączę kreatywne projektowanie z programowaniem, tworząc strony internetowe, sklepy i aplikacje dopasowane do rzeczywistych potrzeb biznesu.</p>
          <div className="about-disciplines"><div><h4>Design</h4><p>Projektowanie interfejsów.</p></div><div><h4>Development</h4><p>Tworzenie rozwiązań cyfrowych.</p></div><div><h4>Strategia</h4><p>Zrozumienie potrzeb biznesu.</p></div></div>
          <a className="about-cta" href="/kontakt#formularz">Zbudujmy coś razem <IconArrowUpRight size={19} aria-hidden="true"/></a>
        </div>
      </div>
      <blockquote className="about-testimonial">„Serdecznie polecam, realizacja projektu Radar Dotacji przebiegła perfekcyjnie. Wykupiłem pakiet obsługi stałej i wszystkie poprawki są wprowadzane na bieżąco.”<footer>Bartek Surowka · Radar Dotacji</footer></blockquote>
    </div>
  </section>;
}

