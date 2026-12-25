import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  Building2,
  Check,
  ChevronDown,
  Facebook,
  House,
  Instagram,
  Layers3,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Star,
  Sun,
  Wrench,
  X,
  Zap,
} from "lucide-react";

import solarRooftopIndustrial from "../assets/solar-rooftop-industrial.png";
import residentialRooftops from "../assets/residential-rooftops.png";
import solarPanelsResidential from "../assets/solar-panels-residential.png";
import solarPanelStructure from "../assets/solar-panel-structure.png";
import commercialRooftopSolar from "../assets/commercial-rooftop-solar.png";
import solanHillsideSolar from "../assets/solan-hillside-solar.png";
import solarArrayStructure from "../assets/solar-array-structure.png";
import hillsidePanelInstallation from "../assets/hillside-panel-installation.png";
import solarHomeCollage from "../assets/solar-home-collage.png";
import solarFieldPanels from "../assets/solar-field-panels.png";

const PHONE = "+918894903174";
const WHATSAPP = "918894903174";
const ADDRESS =
  "Sahni Complex, Near Zudio and G Square Mall, Kotlanala, Ward Number 7, Solan, Himachal Pradesh 173212, India.";
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS)}`;
const GOOGLE_PROFILE_URL = "https://www.google.com/search?kgmid=%2Fg%2F11zz4r832d";
const WHATSAPP_URL = (message: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

function BrandLogo({ inverse = false }: { inverse?: boolean }) {
  return (
    <a className={`brand-lockup${inverse ? " brand-lockup--inverse" : ""}`} href="#home" aria-label="SBC Solar home">
      <span className="brand-symbol" aria-hidden="true">
        <svg viewBox="0 0 42 42" fill="none">
          <circle cx="29.5" cy="11.5" r="5" fill="currentColor" className="brand-sun" />
          <path d="M5.5 31.5 20.8 17l15.7 14.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10 28.5V37h22v-8.5M18 37v-8h7v8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m14.5 23 12 11M20 18.5l13.5 12" stroke="currentColor" strokeWidth="1.1" opacity=".55" />
        </svg>
      </span>
      <span className="brand-type">
        <strong>SBC</strong>
        <span>SOLAR</span>
      </span>
    </a>
  );
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`eyebrow${light ? " eyebrow--light" : ""}`}>{children}</p>;
}

function SectionHeading({
  number,
  eyebrow,
  title,
  copy,
  light = false,
}: {
  number: string;
  eyebrow: string;
  title: string;
  copy?: string;
  light?: boolean;
}) {
  return (
    <div className={`section-heading${light ? " section-heading--light" : ""}`}>
      <div className="section-heading__meta">
        <span className="section-number">{number}</span>
        <Eyebrow light={light}>{eyebrow}</Eyebrow>
      </div>
      <div className="section-heading__body">
        <h2>{title}</h2>
        {copy ? <p>{copy}</p> : null}
      </div>
    </div>
  );
}

function WhatsAppLink({
  message,
  children,
  className,
  label,
}: {
  message: string;
  children: ReactNode;
  className: string;
  label: string;
}) {
  return (
    <a
      className={className}
      href={WHATSAPP_URL(message)}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
    >
      {children}
    </a>
  );
}

function SolutionCard({
  image,
  imageAlt,
  number,
  title,
  copy,
  message,
  className = "",
  imageWidth,
  imageHeight,
}: {
  image: string;
  imageAlt: string;
  number: string;
  title: string;
  copy: string;
  message: string;
  className?: string;
  imageWidth: number;
  imageHeight: number;
}) {
  return (
    <article className={`solution-card ${className}`}>
      <div className="solution-card__image-wrap">
        <img src={image} alt={imageAlt} loading="lazy" width={imageWidth} height={imageHeight} />
        <span className="solution-card__number">{number}</span>
        <span className="solution-card__corner" aria-hidden="true"><ArrowUpRight size={20} /></span>
      </div>
      <div className="solution-card__copy">
        <div>
          <h3>{title}</h3>
          <p>{copy}</p>
        </div>
        <WhatsAppLink message={message} className="text-link" label={`Enquire about ${title}`}>
          Enquire now <ArrowRight size={15} />
        </WhatsAppLink>
      </div>
    </article>
  );
}

function PackageCard({
  capacity,
  standardPrice,
  eligiblePrice,
  image,
  imageAlt,
  featured = false,
  imageWidth,
  imageHeight,
}: {
  capacity: string;
  standardPrice: string;
  eligiblePrice: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  imageWidth: number;
  imageHeight: number;
}) {
  const message = `Hello SBC Solar, I am interested in the ${capacity} solar system package. Please share current availability, a site-specific quotation and details of any applicable subsidy.`;
  return (
    <article className={`package-card${featured ? " package-card--featured" : ""}`}>
      <div className="package-card__image">
        <img src={image} alt={imageAlt} loading="lazy" width={imageWidth} height={imageHeight} />
        <span className="package-card__capacity">{capacity}</span>
        {featured ? <span className="package-card__tag">A popular starting point</span> : null}
      </div>
      <div className="package-card__body">
        <p className="package-card__intro">Solar system package</p>
        <div className="price-row">
          <div>
            <span className="price-label">Non-subsidy promotional price</span>
            <strong>{standardPrice}</strong>
          </div>
          <div className="price-divider" />
          <div>
            <span className="price-label">Subsidy-eligible model</span>
            <strong>{eligiblePrice}</strong>
            <small>before any applicable subsidy</small>
          </div>
        </div>
        <WhatsAppLink message={message} className="button button--green package-card__cta" label={`Enquire for the ${capacity} package`}>
          Enquire for {capacity} <ArrowRight size={17} />
        </WhatsAppLink>
      </div>
    </article>
  );
}

function FaqItem({
  number,
  question,
  answer,
  open,
  onToggle,
}: {
  number: string;
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
}) {
  const panelId = `faq-answer-${number}`;
  return (
    <article className={`faq-item${open ? " faq-item--open" : ""}`}>
      <button className="faq-question" type="button" aria-expanded={open} aria-controls={panelId} onClick={onToggle}>
        <span className="faq-number">{number}</span>
        <span>{question}</span>
        <ChevronDown size={20} className="faq-chevron" aria-hidden="true" />
      </button>
      <div className="faq-answer" id={panelId} hidden={!open}>
        <p>{answer}</p>
      </div>
    </article>
  );
}

function Index() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<string | null>("01");

  useEffect(() => {
    const syncNavigation = () => setScrolled(window.scrollY > 24);
    syncNavigation();
    window.addEventListener("scroll", syncNavigation, { passive: true });
    document.documentElement.classList.add("js-motion-ready");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.1, rootMargin: "0px 0px -36px 0px" },
    );
    document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));
    return () => {
      window.removeEventListener("scroll", syncNavigation);
      observer.disconnect();
      document.documentElement.classList.remove("js-motion-ready");
    };
  }, []);

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "SBC Solar",
    alternateName: "एसबीसी सोलर",
    description: "Residential and commercial rooftop solar energy products and installation enquiries in Solan, Himachal Pradesh.",
    telephone: "+91 88949 03174",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Sahni Complex, Near Zudio and G Square Mall, Kotlanala, Ward Number 7",
      addressLocality: "Solan",
      addressRegion: "Himachal Pradesh",
      postalCode: "173212",
      addressCountry: "IN",
    },
    areaServed: "Solan, Himachal Pradesh",
    sameAs: [
      "https://www.instagram.com/sbc_solar/",
      "https://www.instagram.com/sbc_solar_/",
      "https://www.facebook.com/p/SBC-solar-HP-61593679768040/",
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "3",
    },
  };

  const faqItems = [
    {
      number: "01",
      question: "What solar system capacity is suitable for my home?",
      answer: "The suitable capacity depends on your electricity consumption, rooftop space, budget, and system requirements. Contact SBC Solar for an enquiry.",
    },
    {
      number: "02",
      question: "Does SBC Solar offer commercial solar solutions?",
      answer: "SBC Solar provides solar solutions for residential and commercial requirements. Contact the business to discuss your project.",
    },
    {
      number: "03",
      question: "What is the difference between on-grid and off-grid solar?",
      answer: "On-grid systems connect to the electricity grid, while off-grid systems use energy storage and operate independently of the grid. Hybrid systems combine features depending on configuration.",
    },
    {
      number: "04",
      question: "Are government subsidies available for rooftop solar?",
      answer: "Eligible residential consumers may be able to access applicable government schemes. Availability and benefits depend on current government guidelines.",
    },
    {
      number: "05",
      question: "Does SBC Solar provide solar installation?",
      answer: "Installation services are included in the supplied business information. Contact the team to confirm availability and project requirements.",
    },
    {
      number: "06",
      question: "Can I get a solar system quotation?",
      answer: "Yes. Contact SBC Solar to discuss your property, electricity requirements, and suitable system options.",
    },
    {
      number: "07",
      question: "Which solar brands are available?",
      answer: "The supplied business information mentions Luminous, Servotech, Livguard, Vikram Solar, Eastman, UTL, and Usha Shriram. Confirm current availability directly with the store.",
    },
  ];

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }} />
      <header className={`site-header${scrolled ? " site-header--scrolled" : ""}`}>
        <div className="site-header__inner">
          <BrandLogo />
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <nav className={`site-nav${menuOpen ? " site-nav--open" : ""}`} aria-label="Main navigation">
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#solutions" onClick={() => setMenuOpen(false)}>Solar solutions</a>
            <a href="#products" onClick={() => setMenuOpen(false)}>Products</a>
            <a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>
            <a href="#subsidy" onClick={() => setMenuOpen(false)}>Subsidy</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>
          <div className="site-header__actions">
            <a href={`tel:${PHONE}`} className="header-call"><Phone size={15} /> Call now</a>
            <a className="button button--yellow button--small" href="#contact">Get free quote <ArrowUpRight size={15} /></a>
          </div>
        </div>
      </header>

      <section className="hero" id="home">
        <img
          className="hero__image"
          src={solanHillsideSolar}
          alt="Solar panels on a rooftop with the green hills of Himachal Pradesh beyond"
          fetchPriority="high"
          width="447"
          height="447"
        />
        <div className="hero__scrim" />
        <div className="hero__grid-mark" aria-hidden="true" />
        <div className="hero__content page-shell">
          <div className="hero__copy">
            <Eyebrow light>SMART SOLAR SOLUTIONS FOR HOMES &amp; BUSINESSES</Eyebrow>
            <h1>Power your future<br />with clean <em>solar energy.</em></h1>
            <p className="hero__lead">Make the switch to smarter energy with professionally planned solar solutions for residential and commercial properties.</p>
            <p className="hero__service-area">Serving Solan and surrounding areas with solar products and installation solutions.</p>
            <div className="hero__actions">
              <a href="#contact" className="button button--yellow">Get your free solar quote <ArrowUpRight size={18} /></a>
              <a href={`tel:${PHONE}`} className="button button--outline-light"><Phone size={16} /> +91 88949 03174</a>
            </div>
          </div>
          <div className="hero-note">
            <span className="hero-note__sun"><Sun size={21} /></span>
            <div>
              <strong>SBC SOLAR</strong>
              <span>SOLAN, HIMACHAL PRADESH</span>
            </div>
            <small>Residential <i /> Commercial <i /> Solar solutions</small>
          </div>
        </div>
        <div className="hero__bottom page-shell">
          <span><span className="signal-dot" /> A brighter way to power your property</span>
          <a href="#about">Scroll to explore <ArrowDownRight size={17} /></a>
        </div>
        <div className="hero-side-label" aria-hidden="true">SOLAN · HIMACHAL PRADESH</div>
      </section>

      <section className="intro section-pad" id="about">
        <div className="page-shell intro__grid">
          <Reveal className="intro__visual">
            <div className="intro__photo-frame">
              <img src={residentialRooftops} alt="Homes with rooftop solar panels in an Indian neighbourhood" loading="lazy" width="457" height="437" />
              <div className="intro__photo-index"><span>01</span><span>ENERGY, CLOSER TO HOME</span></div>
            </div>
            <div className="intro-stamp"><Sun size={23} /><span>LOCAL<br />SOLAN<br />PRESENCE</span></div>
            <div className="intro-caption"><strong>एसबीसी सोलर</strong><span>POWERING A BRIGHTER TOMORROW.</span></div>
          </Reveal>
          <Reveal className="intro__copy">
            <Eyebrow>01 / ABOUT SBC SOLAR</Eyebrow>
            <h2>Bringing clean energy closer to <em>your home.</em></h2>
            <p className="intro__lead">SBC Solar is a solar energy solutions provider located in Kotlanala, Solan, Himachal Pradesh.</p>
            <p>Explore solar-related products and solutions for residential and commercial needs—from panels, inverters and mounting structures to complete systems and installation enquiries.</p>
            <p>Whether you are comparing solar options or asking about service and maintenance, our team is here to make the conversation clear.</p>
            <div className="intro__services">
              <span><Check size={15} /> Residential solar solutions</span>
              <span><Check size={15} /> Commercial solar solutions</span>
              <span><Check size={15} /> Solar products &amp; components</span>
              <span><Check size={15} /> Installation &amp; maintenance support</span>
            </div>
            <a href="#contact" className="text-link text-link--large">Get to know your options <ArrowRight size={17} /></a>
          </Reveal>
        </div>
      </section>

      <section className="solutions section-pad" id="solutions">
        <div className="page-shell">
          <Reveal><SectionHeading number="02" eyebrow="SOLAR SOLUTIONS" title="Designed around the way you use energy." copy="Explore solar energy options for different property types and electricity requirements." /></Reveal>
          <div className="solutions__grid">
            <Reveal><SolutionCard image={solarPanelsResidential} imageAlt="Rooftop solar panels at a residence" imageWidth={400} imageHeight={500} number="01" title="Residential solar" copy="Solar energy solutions for houses, independent homes, and residential rooftops." message="Hello SBC Solar, I am interested in residential solar for my home in Solan. Please help me explore suitable options." /></Reveal>
            <Reveal><SolutionCard image={commercialRooftopSolar} imageAlt="A rooftop solar installation at a commercial property" imageWidth={638} imageHeight={480} number="02" title="Commercial solar" copy="Solar solutions for shops, offices, commercial buildings, and business premises." message="Hello SBC Solar, I am interested in commercial solar for my business. Please share the options and next steps." /></Reveal>
            <Reveal><SolutionCard image={solarRooftopIndustrial} imageAlt="Solar panels installed across a large rooftop" imageWidth={194} imageHeight={259} number="03" title="On-grid systems" copy="Grid-connected solar configurations for properties connected to the electricity grid." message="Hello SBC Solar, I would like to enquire about an on-grid solar system. Please help me understand the suitable options." /></Reveal>
            <Reveal><SolutionCard image={hillsidePanelInstallation} imageAlt="Solar panels installed on a sloped rooftop" imageWidth={447} imageHeight={447} number="04" title="Off-grid systems" copy="Solar configurations designed for properties requiring battery-based storage and backup." message="Hello SBC Solar, I would like to enquire about an off-grid solar system with battery storage. Please share suitable options." /></Reveal>
            <Reveal><SolutionCard image={solanHillsideSolar} imageAlt="Solar panels on a rooftop beside a green hillside" imageWidth={447} imageHeight={447} number="05" title="Hybrid systems" copy="Solar configurations combining grid connectivity and battery storage, depending on system design." message="Hello SBC Solar, I am interested in a hybrid solar system. Please help me explore a suitable configuration." /></Reveal>
            <Reveal><SolutionCard image={solarFieldPanels} imageAlt="A wide solar panel installation under a clear sky" imageWidth={619} imageHeight={323} number="06" title="Complete installations" copy="Panels, inverters, mounting structures, system planning, and installation support." message="Hello SBC Solar, I am interested in a complete solar system and installation. Please share the information and enquiry process." /></Reveal>
          </div>
          <Reveal className="section-outro"><span>Not sure where to start?</span><WhatsAppLink message="Hello SBC Solar, I am exploring solar energy for my property in Solan. Could you help me understand the options?" className="text-link" label="Ask SBC Solar to help choose a solution">Tell us what you need <ArrowRight size={15} /></WhatsAppLink></Reveal>
        </div>
      </section>

      <section className="products section-pad" id="products">
        <div className="page-shell">
          <Reveal><SectionHeading number="03" eyebrow="PRODUCTS & COMPONENTS" title="Quality components. Smarter solar systems." copy="Explore the core components that can come together in a solar installation." /></Reveal>
          <div className="products__showcase">
            <Reveal className="product-feature">
              <div className="product-feature__image"><img src={solarPanelStructure} alt="Solar modules mounted on a support structure" loading="lazy" width="678" height="452" /><span>01 / SOLAR MODULES</span></div>
              <div className="product-feature__copy"><Eyebrow>01 / SOLAR PANELS</Eyebrow><h3>Capture more of the day.</h3><p>Solar modules for residential and commercial applications. Ask about available products and suitable configurations.</p><WhatsAppLink message="Hello SBC Solar, I would like to enquire about solar panels and suitable options for my property." className="text-link" label="Enquire about solar panels">Enquire about panels <ArrowRight size={15} /></WhatsAppLink></div>
            </Reveal>
            <div className="product-side">
              <Reveal className="product-illustration product-illustration--inverter"><div className="product-illustration__drawing"><div className="inverter-dial"><span /></div><div className="inverter-slots"><i /><i /><i /></div><Zap size={24} /></div><div className="product-illustration__copy"><Eyebrow>02 / SOLAR INVERTERS</Eyebrow><h3>The system's conversion point.</h3><p>Inverter options for different solar system configurations.</p><WhatsAppLink message="Hello SBC Solar, I would like to enquire about solar inverters. Which options are available for my requirements?" className="text-link" label="Enquire about solar inverters">Ask about inverters <ArrowRight size={15} /></WhatsAppLink></div></Reveal>
              <Reveal className="product-illustration product-illustration--battery"><div className="product-illustration__drawing"><BatteryCharging size={44} strokeWidth={1.3} /><span className="battery-status">STORAGE / BACKUP</span></div><div className="product-illustration__copy"><Eyebrow>03 / SOLAR BATTERIES</Eyebrow><h3>Store energy for later.</h3><p>Energy storage options for suitable solar installations.</p><WhatsAppLink message="Hello SBC Solar, I would like to ask about solar batteries and storage options for my system." className="text-link" label="Enquire about solar batteries">Ask about batteries <ArrowRight size={15} /></WhatsAppLink></div></Reveal>
            </div>
          </div>
          <div className="product-ribbon">
            <Reveal className="product-ribbon__item"><img src={solarArrayStructure} alt="Solar modules on a mounting rack" loading="lazy" width="500" height="500" /><div><span>04 / MOUNTING</span><strong>Mounting structures</strong><p>Structures and mounting options for rooftop solar panels.</p><WhatsAppLink message="Hello SBC Solar, please share information about mounting structures for rooftop solar panels." className="text-link" label="Enquire about solar mounting structures">Enquire <ArrowRight size={14} /></WhatsAppLink></div></Reveal>
            <Reveal className="product-ribbon__item product-ribbon__item--plain"><div className="product-icon"><Layers3 size={28} /></div><div><span>05 / SYSTEMS</span><strong>Complete solar kits</strong><p>Explore system components and package options together.</p><WhatsAppLink message="Hello SBC Solar, I would like to enquire about complete solar kits and packages." className="text-link" label="Enquire about complete solar kits">Enquire <ArrowRight size={14} /></WhatsAppLink></div></Reveal>
            <Reveal className="product-ribbon__item product-ribbon__item--plain"><div className="product-icon"><Wrench size={27} /></div><div><span>06 / COMPONENTS</span><strong>Solar accessories</strong><p>Additional components needed for solar system installations.</p><WhatsAppLink message="Hello SBC Solar, I would like to enquire about solar accessories and installation components." className="text-link" label="Enquire about solar accessories">Enquire <ArrowRight size={14} /></WhatsAppLink></div></Reveal>
          </div>
        </div>
      </section>

      <section className="pricing section-pad" id="pricing">
        <div className="page-shell">
          <Reveal><SectionHeading number="04" eyebrow="SOLAR SYSTEM PACKAGES" title="Find a starting point for your property." copy="Compare the supplied promotional package information, then ask us for a current, site-specific quote." /></Reveal>
          <div className="pricing__grid">
            <Reveal><PackageCard capacity="3 KW" standardPrice="₹1,40,000" eligiblePrice="₹1,70,000" image={solarPanelsResidential} imageAlt="A residential solar panel array" imageWidth={400} imageHeight={500} /></Reveal>
            <Reveal><PackageCard capacity="5 KW" standardPrice="₹2,00,000" eligiblePrice="₹2,40,000" image={commercialRooftopSolar} imageAlt="Solar panels installed on a commercial rooftop" imageWidth={638} imageHeight={480} featured /></Reveal>
          </div>
          <div className="pricing-note"><span className="pricing-note__mark">i</span><p>Promotional prices from supplied business information, not guaranteed current quotations. Final pricing may vary with site inspection, system configuration, equipment selection, and installation requirements. Any subsidy depends on current government rules and approval.</p></div>
          <Reveal className="pricing-question"><div><span>Not sure which system you need?</span><p>Tell SBC Solar about your property and electricity needs.</p></div><WhatsAppLink message="Hello SBC Solar, I am not sure which system capacity I need. Please help me choose an option for my property." className="button button--green" label="Discuss solar system capacity with SBC Solar">Let's talk it through <ArrowRight size={17} /></WhatsAppLink></Reveal>
        </div>
      </section>

      <section className="subsidy section-pad" id="subsidy">
        <img className="subsidy__image" src={residentialRooftops} alt="Residential rooftops with solar panels" loading="lazy" width="457" height="437" />
        <div className="subsidy__shade" />
        <div className="page-shell subsidy__content">
          <Reveal className="subsidy__intro"><Eyebrow light>05 / GOVERNMENT ROOFTOP SOLAR</Eyebrow><h2>Make your solar journey easier with <em>subsidy guidance.</em></h2><p>Explore applicable government rooftop solar schemes and get help understanding the eligibility and application process.</p><WhatsAppLink message="Hello SBC Solar, I would like to enquire about residential rooftop solar subsidy guidance. Please share the applicable process and current information." className="button button--yellow" label="Enquire about solar subsidy">Enquire about solar subsidy <ArrowUpRight size={17} /></WhatsAppLink></Reveal>
          <div className="subsidy__steps">
            <Reveal className="subsidy-step"><span>01</span><div><strong>Check eligibility</strong><p>Understand whether your property and proposed system may meet current requirements.</p></div></Reveal>
            <Reveal className="subsidy-step"><span>02</span><div><strong>Explore solar options</strong><p>Discuss suitable system capacity and equipment options for your home.</p></div></Reveal>
            <Reveal className="subsidy-step"><span>03</span><div><strong>Application guidance</strong><p>Get help understanding the application and documentation process, where available.</p></div></Reveal>
            <p className="subsidy__disclaimer">Subsidy availability and amounts depend on the latest government guidelines and applicable eligibility. Approval is not guaranteed.</p>
          </div>
        </div>
      </section>

      <section className="why section-pad">
        <div className="page-shell">
          <Reveal><SectionHeading number="06" eyebrow="WHY SBC SOLAR" title="A smarter way to explore solar energy." copy="Clear options, useful products, and a local team to talk through your requirements." light /></Reveal>
          <div className="why__grid">
            <Reveal className="why-item"><span className="why-item__icon"><House size={23} /></span><span className="why-item__number">01</span><h3>Residential &amp; commercial</h3><p>Solar options for different kinds of properties and energy needs.</p></Reveal>
            <Reveal className="why-item"><span className="why-item__icon"><Layers3 size={23} /></span><span className="why-item__number">02</span><h3>Multiple components</h3><p>Explore panels, inverters, batteries, structures, and complete kits.</p></Reveal>
            <Reveal className="why-item"><span className="why-item__icon"><Sun size={23} /></span><span className="why-item__number">03</span><h3>System planning</h3><p>Discuss options around your property and energy requirements.</p></Reveal>
            <Reveal className="why-item"><span className="why-item__icon"><Zap size={23} /></span><span className="why-item__number">04</span><h3>Installation support</h3><p>Ask about solar system installation and project requirements.</p></Reveal>
            <Reveal className="why-item"><span className="why-item__icon"><Wrench size={23} /></span><span className="why-item__number">05</span><h3>Maintenance enquiries</h3><p>Get in touch for solar system maintenance and service questions.</p></Reveal>
            <Reveal className="why-item why-item--local"><span className="why-item__icon"><MapPin size={23} /></span><span className="why-item__number">06</span><h3>Local Solan presence</h3><p>Find SBC Solar at Sahni Complex in Kotlanala, Solan.</p></Reveal>
          </div>
          <div className="why__foot"><span>Energy choices start with a conversation.</span><a href="#contact">Talk with our team <ArrowRight size={16} /></a></div>
        </div>
      </section>

      <section className="brands section-pad">
        <div className="page-shell brands__inner">
          <Reveal className="brands__intro"><Eyebrow>07 / PRODUCT BRANDS</Eyebrow><h2>Solar technology from recognised brands.</h2><p>Brands mentioned in the available SBC Solar product information. Please confirm current availability directly with the store.</p></Reveal>
          <Reveal className="brand-board">
            <span>Luminous</span><span>Servotech</span><span>Livguard</span><span>Vikram <b>Solar</b></span><span>Eastman</span><span>UTL</span><span>Usha <b>Shriram</b></span>
          </Reveal>
        </div>
      </section>

      <section className="journey section-pad">
        <div className="page-shell">
          <Reveal><SectionHeading number="08" eyebrow="THE SOLAR JOURNEY" title="Your solar journey, step by step." copy="A clear path from the first question to ongoing support." /></Reveal>
          <div className="journey__line" aria-hidden="true" />
          <div className="journey__grid">
            <Reveal className="journey-step"><span className="journey-step__dot">01</span><span className="journey-step__label">START HERE</span><h3>Initial enquiry</h3><p>Share your electricity needs and tell us about the property.</p></Reveal>
            <Reveal className="journey-step"><span className="journey-step__dot">02</span><span className="journey-step__label">UNDERSTAND</span><h3>Site assessment</h3><p>Discuss rooftop conditions and potential system requirements.</p></Reveal>
            <Reveal className="journey-step"><span className="journey-step__dot">03</span><span className="journey-step__label">PLAN</span><h3>System design</h3><p>Explore suitable capacity and component options for your site.</p></Reveal>
            <Reveal className="journey-step"><span className="journey-step__dot">04</span><span className="journey-step__label">REVIEW</span><h3>Quotation</h3><p>Review proposed equipment, installation needs, and pricing.</p></Reveal>
            <Reveal className="journey-step"><span className="journey-step__dot">05</span><span className="journey-step__label">CONFIRM</span><h3>Installation</h3><p>Proceed after confirming the proposed work and agreed terms.</p></Reveal>
            <Reveal className="journey-step"><span className="journey-step__dot">06</span><span className="journey-step__label">KEEP IN TOUCH</span><h3>Support</h3><p>Contact the business for maintenance and service enquiries.</p></Reveal>
          </div>
        </div>
      </section>

      <section className="gallery section-pad">
        <div className="page-shell">
          <Reveal><SectionHeading number="09" eyebrow="SOLAR IN PICTURES" title="Explore the possibilities of solar energy." copy="A closer look at rooftops, panel arrangements, and the components that make a system." /></Reveal>
          <div className="gallery__grid">
            <figure className="gallery-item gallery-item--tall"><img src={solarRooftopIndustrial} alt="Solar panels arranged along a large sloped rooftop" loading="lazy" width="194" height="259" /><figcaption><span>01 / ROOFTOP SOLAR</span><strong>Panels at work</strong></figcaption></figure>
            <figure className="gallery-item gallery-item--wide"><img src={commercialRooftopSolar} alt="A commercial rooftop with a solar installation" loading="lazy" width="638" height="480" /><figcaption><span>02 / COMMERCIAL</span><strong>Space for cleaner energy</strong></figcaption></figure>
            <figure className="gallery-item"><img src={solarPanelsResidential} alt="Solar panels above a residential terrace" loading="lazy" width="400" height="500" /><figcaption><span>03 / RESIDENTIAL</span><strong>Solar at home</strong></figcaption></figure>
            <figure className="gallery-item gallery-item--structure"><img src={solarArrayStructure} alt="An array of photovoltaic panels on metal supports" loading="lazy" width="500" height="500" /><figcaption><span>04 / PANEL ARRAYS</span><strong>Structures &amp; orientation</strong></figcaption></figure>
            <figure className="gallery-item gallery-item--wide"><img src={hillsidePanelInstallation} alt="Solar panels overlooking a green hillside" loading="lazy" width="447" height="447" /><figcaption><span>05 / HILLSIDE ROOFTOP</span><strong>Energy in the hills</strong></figcaption></figure>
            <figure className="gallery-item gallery-item--small"><img src={solarHomeCollage} alt="Solar energy at homes and rooftops" loading="lazy" width="235" height="214" /><figcaption><span>06 / SOLAR OPTIONS</span><strong>Made for your property</strong></figcaption></figure>
            <figure className="gallery-item gallery-item--field"><img src={solarFieldPanels} alt="Rows of solar panels beneath a bright sky" loading="lazy" width="619" height="323" /><figcaption><span>07 / SOLAR TECHNOLOGY</span><strong>Turn sunlight into possibility</strong></figcaption></figure>
          </div>
          <p className="gallery__note">Images supplied for this SBC Solar website demo. No project locations or customer identities are implied.</p>
        </div>
      </section>

      <section className="reviews section-pad">
        <div className="page-shell reviews__inner">
          <Reveal className="reviews__score"><Eyebrow>10 / CUSTOMER FEEDBACK</Eyebrow><div className="reviews__number">5.0<span>/ 5</span></div><div className="reviews__stars" aria-label="5 out of 5 stars from supplied listing information"><Star /><Star /><Star /><Star /><Star /></div><span className="reviews__count">3 Google reviews</span></Reveal>
          <Reveal className="reviews__quote"><span className="reviews__quote-mark">“</span><h2>Customer feedback<br />matters.</h2><p>See what visitors have shared on the Google business listing.</p><a className="button button--green" href={GOOGLE_PROFILE_URL} target="_blank" rel="noreferrer">View Google business profile <ArrowUpRight size={17} /></a><small>Rating shown from supplied listing information.</small></Reveal>
          <Reveal className="reviews__image"><img src={solarHomeCollage} alt="A solar-equipped home at sunset" loading="lazy" width="235" height="214" /></Reveal>
        </div>
      </section>

      <section className="faq section-pad" id="faq">
        <div className="page-shell faq__grid">
          <Reveal className="faq__intro"><Eyebrow>11 / GOOD TO KNOW</Eyebrow><h2>Questions worth asking.</h2><p>Start with the basics. For advice on your own property, speak with SBC Solar.</p><a className="text-link" href="#contact">Ask us a question <ArrowRight size={15} /></a></Reveal>
          <div className="faq__list">
            {faqItems.map((item) => (
              <FaqItem
                key={item.number}
                number={item.number}
                question={item.question}
                answer={item.answer}
                open={openFaq === item.number}
                onToggle={() => setOpenFaq((current) => current === item.number ? null : item.number)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="page-shell">
          <Reveal><SectionHeading number="12" eyebrow="VISIT OR GET IN TOUCH" title="Let's talk about your solar project." copy="Planning solar for your home or business? Ask about products, system options, and installation." /></Reveal>
          <div className="contact__grid">
            <Reveal className="contact__details">
              <div className="contact-block contact-block--primary"><span className="contact-icon"><Phone size={19} /></span><div><span className="contact-label">Call SBC Solar</span><a className="contact-primary" href={`tel:${PHONE}`}>+91 88949 03174</a><a href="tel:+919816100234">+91 98161 00234</a><a href="tel:+918219182071">+91 82191 82071</a><a href="tel:+919816080323">+91 98160 80323</a></div></div>
              <div className="contact-block"><span className="contact-icon"><MapPin size={19} /></span><div><span className="contact-label">Find us in Solan</span><p>{ADDRESS}</p></div></div>
              <div className="contact__actions"><a className="button button--green" href={`tel:${PHONE}`}><Phone size={16} /> Call now</a><WhatsAppLink message="Hello SBC Solar, I am interested in a solar solution for my property in Solan. Please get in touch with me." className="button button--whatsapp" label="Message SBC Solar on WhatsApp">WhatsApp us <ArrowUpRight size={16} /></WhatsAppLink><a className="directions-link" href={DIRECTIONS_URL} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={15} /></a></div>
            </Reveal>
            <Reveal className="contact__map"><div className="map-frame"><iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5081.999080154221!2d77.106085378398!3d30.90567878401123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390f810054be8f65%3A0x3e710f9cc62fbd7b!2sSBC%20Solar!5e0!3m2!1sen!2sin!4v1798186744179!5m2!1sen!2sin" title="Map showing SBC Solar in Kotlanala, Solan" width="100%" height="420" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" /></div><a className="map-caption" href={DIRECTIONS_URL} target="_blank" rel="noreferrer"><span><MapPin size={17} /> Sahni Complex, Kotlanala, Solan</span><ArrowUpRight size={17} /></a></Reveal>
          </div>
        </div>
      </section>

      <section className="social section-pad" id="social">
        <div className="page-shell social__inner"><Reveal><Eyebrow>13 / FOLLOW ALONG</Eyebrow><h2>Stay connected<br />with <em>SBC Solar.</em></h2></Reveal><Reveal className="social__links"><a href="https://www.instagram.com/sbc_solar/" target="_blank" rel="noreferrer"><Instagram size={20} /><span><small>INSTAGRAM</small><strong>@sbc_solar</strong></span><ArrowUpRight size={17} /></a><a href="https://www.instagram.com/sbc_solar_/" target="_blank" rel="noreferrer"><Instagram size={20} /><span><small>INSTAGRAM</small><strong>@sbc_solar_</strong></span><ArrowUpRight size={17} /></a><a href="https://www.facebook.com/p/SBC-solar-HP-61593679768040/" target="_blank" rel="noreferrer"><Facebook size={20} /><span><small>FACEBOOK</small><strong>SBC Solar HP</strong></span><ArrowUpRight size={17} /></a></Reveal></div>
      </section>

      <section className="final-cta">
        <img src={solarFieldPanels} alt="Solar panels catching the light" loading="lazy" width="619" height="323" />
        <div className="final-cta__shade" />
        <div className="page-shell final-cta__inner"><Reveal><Eyebrow light>YOUR NEXT STEP STARTS HERE</Eyebrow><h2>Ready to make the switch to <em>solar?</em></h2><p>Explore smarter energy options for your home or business with SBC Solar.</p><div className="final-cta__actions"><a className="button button--yellow" href="#contact">Get a solar quote <ArrowUpRight size={17} /></a><WhatsAppLink message="Hello SBC Solar, I am ready to explore solar energy for my home or business. Please share the next steps." className="button button--outline-light" label="WhatsApp SBC Solar">WhatsApp SBC Solar <ArrowUpRight size={17} /></WhatsAppLink></div></Reveal><div className="final-cta__sun" aria-hidden="true"><Sun size={72} strokeWidth={0.75} /></div></div>
      </section>

      <footer className="site-footer">
        <div className="page-shell">
          <div className="footer-main"><div className="footer-brand"><BrandLogo inverse /><p>Powering a brighter tomorrow.<br />Solar energy solutions in Solan, Himachal Pradesh.</p><div className="footer-social"><a href="https://www.instagram.com/sbc_solar/" aria-label="SBC Solar on Instagram" target="_blank" rel="noreferrer"><Instagram size={17} /></a><a href="https://www.facebook.com/p/SBC-solar-HP-61593679768040/" aria-label="SBC Solar on Facebook" target="_blank" rel="noreferrer"><Facebook size={17} /></a></div></div>
            <div className="footer-column"><strong>EXPLORE</strong><a href="#home">Home</a><a href="#about">About</a><a href="#solutions">Solar solutions</a><a href="#products">Products</a><a href="#pricing">Pricing</a><a href="#subsidy">Subsidy guidance</a><a href="#contact">Contact</a></div>
            <div className="footer-column"><strong>SOLAR SOLUTIONS</strong><a href="#solutions">Residential solar</a><a href="#solutions">Commercial solar</a><a href="#solutions">On-grid systems</a><a href="#solutions">Off-grid systems</a><a href="#solutions">Hybrid systems</a><a href="#solutions">Complete installations</a></div>
            <div className="footer-column footer-contact"><strong>COME SAY HELLO</strong><a className="footer-phone" href={`tel:${PHONE}`}>+91 88949 03174 <ArrowUpRight size={14} /></a><p>Kotlanala, Solan,<br />Himachal Pradesh 173212.</p><a href={DIRECTIONS_URL} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={14} /></a></div>
          </div>
          <div className="footer-bottom"><span>© 2026 SBC Solar. All rights reserved.</span><span>Website demo design</span><a href="#home">Back to top ↑</a></div>
        </div>
      </footer>

      <div className="mobile-contact-bar" aria-label="Quick contact actions"><a href={`tel:${PHONE}`}><Phone size={17} /> Call SBC Solar</a><a href={WHATSAPP_URL("Hello SBC Solar, I am interested in solar solutions for my property in Solan. Please share the available options.")} target="_blank" rel="noreferrer"><span className="whatsapp-dot" /> WhatsApp</a></div>
    </main>
  );
}

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "SBC Solar | Solar Panel Installation & Solar Solutions in Solan" },
      { name: "description", content: "Explore residential and commercial solar solutions, solar panels, inverters, batteries, and installation services at SBC Solar, Kotlanala, Solan, Himachal Pradesh." },
      { property: "og:title", content: "SBC Solar | Solar Solutions in Solan" },
      { property: "og:description", content: "Residential and commercial rooftop solar products and installation enquiries in Solan, Himachal Pradesh." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});