import Image from 'next/image';
import { IconArrowUp, IconArrowUpRight, IconMail, IconPhone, IconUser } from '@tabler/icons-react';

const serviceHref = (name: string) => `/kontakt?pakiet=${encodeURIComponent(name)}#formularz`;
const groups = [
  { title: 'Strony WWW', links: [
    ['Strony internetowe', '/strony-www/strony-internetowe-dla-firm'],
    ['Strony One Page', '/strony-www/strona-one-page'],
    ['Landing Page', '/strony-www/landing-page'],
    ['Sklepy internetowe', '/strony-www/sklepy-internetowe'],
    ['Dedykowane serwisy WWW', '/strony-www/dedykowane-serwisy-www'],
    ['Redesign stron internetowych', '/strony-www/redesign-stron-internetowych'],
    ['Optymalizacja wydajności', '/strony-www/optymalizacja-wydajnosci'],
    ['WordPress', '/strony-www/strony-wordpress'],
    ['Next.js', '/strony-www/strony-nextjs'],
    ['UI/UX', '/strony-www/projektowanie-ui-ux'],
  ] },
  { title: 'Aplikacje', links: [
    ['Aplikacje webowe', '/aplikacje/aplikacje-webowe'],
    ['Platformy SaaS', '/aplikacje/platformy-saas'],
    ['Aplikacje PWA', '/aplikacje/aplikacje-pwa'],
    ['MVP i prototypy', '/aplikacje/mvp-i-prototypy'],
    ['Systemy CRM', '/aplikacje/systemy-crm'],
    ['Panele klienta', '/aplikacje/panele-klienta'],
    ['Dashboardy i raporty', '/aplikacje/dashboardy-i-raporty'],
    ['Systemy rezerwacji', '/aplikacje/systemy-rezerwacji'],
    ['Automatyzacje', '/aplikacje/automatyzacja-procesow'],
    ['API i integracje', '/aplikacje/api-i-integracje'],
    ['Płatności online', '/aplikacje/platnosci-online'],
    ['Dedykowane systemy', '/aplikacje/dedykowane-systemy'],
  ] },
  { title: 'Web-Boost', links: [
    ['Realizacje', '/portfolio'], ['Cennik', '/#cennik'], ['O mnie', '/#o-mnie'],
    ['Proces współpracy', '/#proces'], ['Pozycjonowanie Google', '/pozycjonowanie/pozycjonowanie-google'], ['Pozycjonowanie lokalne', '/pozycjonowanie/pozycjonowanie-lokalne'], ['Audyt SEO', '/pozycjonowanie/audyt-seo'], ['Wizytówka Google', '/pozycjonowanie/wizytowka-google'], ['Techniczne SEO', '/pozycjonowanie/techniczne-seo'], ['Pozycjonowanie GEO', '/pozycjonowanie/pozycjonowanie-geo'], ['Widoczność w ChatGPT', '/pozycjonowanie/widocznosc-w-chatgpt'], ['Widoczność w Perplexity', '/pozycjonowanie/widocznosc-w-perplexity'], ['AI Search Optimization', '/pozycjonowanie/ai-search-optimization'], ['Content marketing', '/pozycjonowanie/content-marketing'], ['Core Web Vitals', '/pozycjonowanie/core-web-vitals'], ['Analityka internetowa', '/pozycjonowanie/analityka-internetowa'], ['Audyt strony internetowej', '/pozycjonowanie/audyt-strony-internetowej'], ['Kontakt', '/kontakt'], ['Blog', 'https://web-boost.pl/blog/'], ['FAQ', 'https://web-boost.pl/kontakt/#faq'],
  ] },
];

export default function Footer() {
  return <footer className="site-footer">
    <div className="footer-background" aria-hidden="true"><span className="footer-spark footer-spark-one"/><span className="footer-spark footer-spark-two"/><span className="footer-square footer-square-one"/><span className="footer-square footer-square-two"/></div>
    <div className="footer-inner">
      <div className="footer-grid">
        <div className="footer-brand"><a href="/" aria-label="Web-Boost, strona główna"><Image src="/logo.webp" alt="Web-Boost" width={165} height={71}/></a><p>Niezależne studio cyfrowe. Tworzę strony internetowe, sklepy i aplikacje.</p></div>
        {groups.map(group => <nav className="footer-column" aria-label={group.title} key={group.title}><h2>{group.title}</h2><ul>{group.links.map(([title,href]) => <li key={title}><a href={href}>{title}</a></li>)}</ul></nav>)}
        <address className="footer-contact">
          <div className="footer-contact-row"><IconUser size={23} stroke={1.6} aria-hidden="true"/><span><strong>Imię i nazwisko</strong><span>Jakub Surówka</span></span></div>
          <a className="footer-contact-row" href="mailto:oferta@web-boost.pl"><IconMail size={23} stroke={1.6} aria-hidden="true"/><span><strong>Adres e-mail</strong><span>oferta@web-boost.pl</span></span><IconArrowUpRight className="footer-contact-arrow" size={17} aria-hidden="true"/></a>
          <a className="footer-contact-row" href="tel:+48506699770"><IconPhone size={23} stroke={1.6} aria-hidden="true"/><span><strong>Numer telefonu</strong><span>+48 506 699 770</span></span><IconArrowUpRight className="footer-contact-arrow" size={17} aria-hidden="true"/></a>
        </address>
      </div>
      <div className="footer-bottom"><small>© {new Date().getFullYear()} Web-Boost</small><span className="footer-bottom-square" aria-hidden="true"/><a href="https://web-boost.pl/polityka-prywatnosci/">Polityka prywatności</a><a className="footer-top" href="#main">Wróć na górę <IconArrowUp size={18} aria-hidden="true"/></a></div>
    </div>
  </footer>;
}
