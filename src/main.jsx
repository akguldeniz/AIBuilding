import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const navItems = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Services', 'services'],
  ['Why Choose Us', 'why'],
  ['Projects', 'projects'],
  ['Contact', 'contact'],
];

const phoneDisplay = '07938 624358';
const phoneHref = 'tel:+447938624358';
const businessAddress = '28 Churchill Lane, Ellesmere Port, Cheshire, CH65 4DE';

const services = [
  {
    title: 'Painting',
    icon: 'PT',
    image: '/images/_2.jpg',
    text: 'Interior and exterior painting for homes, rental properties and commercial spaces, with careful preparation and tidy finishing.',
  },
  {
    title: 'Decorating',
    icon: 'DC',
    image: '/images/_10.jpg',
    text: 'Practical decorating support for refreshed interiors, clean lines and a finish that suits the space.',
  },
  {
    title: 'Tiling',
    icon: 'TL',
    image: '/images/_6.jpg',
    text: 'Wall and floor tiling for kitchens, bathrooms and other suitable areas, fitted with attention to detail.',
  },
  {
    title: 'Welding',
    icon: 'WL',
    image: '/images/_1.jpg',
    text: 'Property-related welding for suitable repair, fabrication and practical maintenance requirements.',
  },
  {
    title: 'Pipe Fitting',
    icon: 'PF',
    image: '/images/_7.jpg',
    text: 'Pipework installation, fitting and associated maintenance tasks for suitable property requirements.',
  },
  {
    title: 'Cleaning',
    icon: 'CL',
    image: '/images/_12.jpg',
    text: 'General and property-related cleaning completed with care, clear communication and respect for the space.',
  },
];

const benefits = [
  ['Multiple Services, One Company', 'Painting, decorating, tiling, welding, pipe fitting and cleaning can be discussed in one practical conversation.'],
  ['Careful Workmanship', 'Work is approached with proper preparation, neat finishing and attention to the details that affect daily use.'],
  ['Clear Communication', 'Requirements, timing and practical considerations are discussed before work begins.'],
  ['Respect for Your Property', 'The team keeps the working area organised and treats homes, rentals and commercial spaces with care.'],
  ['Flexible Solutions', 'Each job is reviewed on its own requirements, with sensible advice around the work involved.'],
  ['Clean Finish', 'The aim is a tidy result that looks professional and leaves the property ready for use.'],
];

const gallery = [
  ['Welding & metal work', '/images/_1.jpg', 'Welder working on metal fabrication'],
  ['Painting preparation', '/images/_2.jpg', 'Paint brush applying a fresh wall finish'],
  ['Interior improvement', '/images/_3.jpg', 'Freshly improved open-plan interior space'],
  ['Property maintenance', '/images/_4.jpg', 'Clean modern interior after property work'],
  ['Exterior property care', '/images/_5.jpg', 'Residential exterior and driveway improvement setting'],
  ['Tiling & flooring', '/images/_6.jpg', 'Flooring work being fitted with a drill'],
  ['Pipe fitting', '/images/_7.jpg', 'Exposed pipework arranged along a wall'],
  ['Decorating work', '/images/_8.jpg', 'Tradesperson smoothing an interior wall'],
  ['Pipework installation', '/images/_9.jpg', 'White pipework and fittings on an interior wall'],
  ['Painting', '/images/_10.jpg', 'Painter using a roller on a high interior wall'],
  ['Surface preparation', '/images/_11.jpg', 'Close-up of sanding or preparation work'],
  ['Cleaning', '/images/_12.jpg', 'Cleaner sanitising a bathroom fixture'],
  ['Building fabric', '/images/_13.jpg', 'Detailed residential building frontage'],
  ['Welding repair', '/images/_14.jpg', 'Welding sparks during metal repair work'],
  ['Maintenance tools', '/images/_15.jpg', 'Trade tools prepared for property maintenance'],
  ['Commercial cleaning', '/images/_16.jpg', 'Cleaning equipment in a commercial interior'],
  ['Exterior cleaning', '/images/_17.jpg', 'Pressure washing an exterior wall surface'],
  ['Renovation preparation', '/images/_18.jpg', 'Interior renovation space with decorating equipment'],
];

const process = [
  ['Get in Touch', 'Send an enquiry and outline the work you would like to discuss.'],
  ['Discuss the Job', 'Requirements, access, timing and practical details are reviewed clearly.'],
  ['Receive a Quote', 'You receive clear information about the proposed work before proceeding.'],
  ['Work Begins', 'The agreed service is completed carefully and professionally.'],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeImage, setActiveImage] = useState(null);
  const [formStatus, setFormStatus] = useState('');

  const year = useMemo(() => new Date().getFullYear(), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = activeImage ? 'hidden' : '';
    const close = (event) => event.key === 'Escape' && setActiveImage(null);
    window.addEventListener('keydown', close);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', close);
    };
  }, [activeImage]);

  const closeMenu = () => setMenuOpen(false);

  const handleSubmit = (event) => {
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      setFormStatus('Please complete the required fields before sending your enquiry.');
      return;
    }
    setFormStatus('Your enquiry is ready to send through the website form.');
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Al & Ko Building LTD home">
          <img src="/logo.png" alt="Al & Ko Building LTD logo" />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <nav className={menuOpen ? 'open' : ''} aria-label="Primary navigation">
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a className="quote-link" href="#contact" onClick={closeMenu}>
            Get a Quote
          </a>
        </nav>
      </header>

      <main id="home">
        <section className="hero section">
          <div className="hero-copy">
            <p className="eyebrow">Al & Ko Building LTD</p>
            <h1>Professional Building &amp; Property Services</h1>
            <p className="lead">
              Reliable painting, decorating, tiling, welding, pipe fitting and cleaning services delivered with care and attention to detail.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#contact">Get a Free Quote</a>
              <a className="button secondary" href="#services">Our Services</a>
              <a className="button ghost" href={phoneHref}>Call {phoneDisplay}</a>
            </div>
            <div className="trust-strip" aria-label="Service highlights">
              <span>Professional workmanship</span>
              <span>Multi-trade services</span>
              <span>Residential &amp; commercial work</span>
              <span>Clear communication</span>
            </div>
          </div>
          <div className="hero-media" aria-label="Property improvement exterior">
            <img src="/images/_5.jpg" alt="Modern residential property exterior" />
            <div className="diagonal-panel"></div>
          </div>
        </section>

        <section className="section about" id="about">
          <div className="section-heading">
            <p className="eyebrow">About</p>
            <h2>Practical support for property improvement and maintenance</h2>
          </div>
          <div className="about-grid">
            <div>
              <p>
                Al &amp; Ko Building LTD provides hands-on trade services for property owners, landlords and commercial customers who need reliable help with improvement and maintenance work.
              </p>
              <p>
                The company brings multiple practical services together, helping customers discuss painting, decorating, tiling, welding, pipe fitting and cleaning requirements through one organised point of contact.
              </p>
            </div>
            <img src="/images/_18.jpg" alt="Interior renovation area prepared for decorating work" loading="lazy" />
          </div>
        </section>

        <section className="section services" id="services">
          <div className="section-heading">
            <p className="eyebrow">Services</p>
            <h2>Core trade services</h2>
            <p>Focused support for common property works, from interior finishing through to practical repairs and cleaning.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <img src={service.image} alt={`${service.title} service example`} loading="lazy" />
                <div className="service-body">
                  <span className="service-icon" aria-hidden="true">{service.icon}</span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section why" id="why">
          <div className="section-heading">
            <p className="eyebrow">Why Choose Us</p>
            <h2>Reliable work, clearly organised</h2>
          </div>
          <div className="benefit-grid">
            {benefits.map(([title, text]) => (
              <article className="benefit" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section projects" id="projects">
          <div className="section-heading">
            <p className="eyebrow">Our Services in Action</p>
            <h2>Work areas and project settings</h2>
            <p>Local photographs supplied for the website, grouped around the company services without repeating stock placeholders.</p>
          </div>
          <div className="gallery">
            {gallery.map(([category, src, alt], index) => (
              <button className="gallery-item" type="button" key={src} onClick={() => setActiveImage(index)}>
                <img src={src} alt={alt} loading="lazy" />
                <span>{category}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="section process">
          <div className="section-heading">
            <p className="eyebrow">Process</p>
            <h2>Simple steps from enquiry to work</h2>
          </div>
          <div className="process-list">
            {process.map(([title, text], index) => (
              <article key={title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="cta">
          <div>
            <p className="eyebrow">Request a Quote</p>
            <h2>Planning Your Next Property Project?</h2>
            <p>Contact Al &amp; Ko Building LTD to discuss your requirements and request a quote.</p>
          </div>
          <div className="cta-actions">
            <a className="button light" href={phoneHref}>Call {phoneDisplay}</a>
            <a className="button outline-light" href="#contact">Send an Enquiry</a>
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="section-heading">
            <p className="eyebrow">Contact</p>
            <h2>Tell us what you need help with</h2>
            <p>Use the enquiry form to share the service required and the practical details of the job.</p>
          </div>
          <div className="contact-grid">
            <div className="contact-panel">
              <img src="/logo.png" alt="Al & Ko Building LTD logo" />
              <h3>Al &amp; Ko Building LTD</h3>
              <p>Painting, decorating, tiling, welding, pipe fitting and cleaning for residential and commercial properties.</p>
              <div className="contact-details" aria-label="Business contact details">
                <a href={phoneHref}>
                  <span>Phone</span>
                  {phoneDisplay}
                </a>
                <address>
                  <span>Address</span>
                  {businessAddress}
                </address>
              </div>
            </div>
            <form
              name="quote"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
            >
              <input type="hidden" name="form-name" value="quote" />
              <p className="hidden-field">
                <label>Do not fill this in: <input name="bot-field" /></label>
              </p>
              <label>
                Name
                <input name="name" autoComplete="name" required />
              </label>
              <label>
                Phone
                <input name="phone" type="tel" autoComplete="tel" />
              </label>
              <label>
                Email
                <input name="email" type="email" autoComplete="email" required />
              </label>
              <label>
                Service required
                <select name="service" required defaultValue="">
                  <option value="" disabled>Select a service</option>
                  {services.map((service) => (
                    <option key={service.title}>{service.title}</option>
                  ))}
                </select>
              </label>
              <label>
                Message
                <textarea name="message" rows="5" required></textarea>
              </label>
              <button className="button primary" type="submit">Send Quote Enquiry</button>
              <p className="form-status" role="status">{formStatus}</p>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div>
          <img src="/logo.png" alt="Al & Ko Building LTD logo" />
          <p>Painting, decorating, tiling, welding, pipe fitting and cleaning services.</p>
          <p><a href={phoneHref}>{phoneDisplay}</a></p>
          <p>{businessAddress}</p>
        </div>
        <nav aria-label="Footer navigation">
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`}>{label}</a>
          ))}
        </nav>
        <p>&copy; {year} Al &amp; Ko Building LTD. All rights reserved.</p>
      </footer>

      {activeImage !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={gallery[activeImage][0]} onClick={() => setActiveImage(null)}>
          <button type="button" className="lightbox-close" onClick={() => setActiveImage(null)} aria-label="Close image">Close</button>
          <figure onClick={(event) => event.stopPropagation()}>
            <img src={gallery[activeImage][1]} alt={gallery[activeImage][2]} />
            <figcaption>{gallery[activeImage][0]}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
