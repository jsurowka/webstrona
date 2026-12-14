import { IconBuilding, IconMail, IconPhone, IconUser } from '@tabler/icons-react';
import BrandMark from './BrandMark';
import ContactForm from './ContactForm';

export default function Contact() {
  return <section id="kontakt" className="contact-section">
    <div className="contact-background" aria-hidden="true"><span className="contact-spark contact-spark-one"/><span className="contact-spark contact-spark-two"/><span className="contact-square contact-square-one"/><span className="contact-square contact-square-two"/></div>
    <div className="contact-inner">
      <div className="contact-copy">
        <p className="portfolio-label"><BrandMark/> Kontakt</p>
        <h2>Porozmawiajmy<br/>o Twoim <span>projekcie.</span></h2>
        <p className="contact-intro">Masz pomysł na stronę, sklep lub aplikację webową? Napisz do mnie — przeanalizuję potrzeby, zaproponuję rozwiązanie i kolejne kroki.</p>
        <div className="contact-details">
          <div><IconUser size={25} stroke={1.5} aria-hidden="true"/><span><strong>Imię i nazwisko</strong><span>Jakub Surówka</span></span></div>
          <a href="mailto:oferta@web-boost.pl"><IconMail size={25} stroke={1.5} aria-hidden="true"/><span><strong>Adres e-mail</strong><span>oferta@web-boost.pl</span></span></a>
          <a href="tel:+48506699770"><IconPhone size={25} stroke={1.5} aria-hidden="true"/><span><strong>Numer telefonu</strong><span>+48 506 699 770</span></span></a>
          <div><IconBuilding size={25} stroke={1.5} aria-hidden="true"/><span><strong>Nazwa firmy</strong><span>Web-Boost</span></span></div>
        </div>
      </div>
      <ContactForm/>
    </div>
  </section>;
}
