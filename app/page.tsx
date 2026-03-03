"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import Lenis from "lenis";
import { motion, useScroll, useTransform } from "framer-motion";

const locations = [
  {
    city: "Brisbane",
    phone: "+61 7 3123 8891",
    address: "Eagle Street Pier, Brisbane QLD",
    image:
      "linear-gradient(120deg, rgba(182,172,140,0.2), rgba(15,24,34,0.9)), radial-gradient(circle at top, rgba(200,191,166,0.4), transparent 60%)"
  },
  {
    city: "Sydney",
    phone: "+61 2 8398 2125",
    address: "Barangaroo Avenue, Sydney NSW",
    image:
      "linear-gradient(120deg, rgba(140,162,150,0.25), rgba(12,20,28,0.95)), radial-gradient(circle at 20% 20%, rgba(212,196,170,0.3), transparent 50%)"
  },
  {
    city: "Melbourne",
    phone: "+61 3 9022 4402",
    address: "Collins Street, Melbourne VIC",
    image:
      "linear-gradient(120deg, rgba(199,183,162,0.18), rgba(12,20,28,0.96)), radial-gradient(circle at 70% 20%, rgba(165,155,132,0.28), transparent 55%)"
  },
  {
    city: "Auckland",
    phone: "+64 9 307 2218",
    address: "Britomart Place, Auckland",
    image:
      "linear-gradient(120deg, rgba(156,170,160,0.25), rgba(12,20,28,0.95)), radial-gradient(circle at 20% 80%, rgba(200,180,156,0.25), transparent 60%)"
  },
  {
    city: "Singapore",
    phone: "+65 6932 4995",
    address: "Marina Bay, Singapore",
    image:
      "linear-gradient(120deg, rgba(180,162,140,0.25), rgba(12,20,28,0.9)), radial-gradient(circle at 80% 30%, rgba(160,150,120,0.25), transparent 60%)"
  }
];

const standards = [
  {
    label: "Selectivity",
    value: "12 partnerships per quarter",
    detail: "We limit intake to preserve focus and outcomes."
  },
  {
    label: "Response",
    value: "48-hour brief intelligence",
    detail: "Clarity in days, not weeks."
  },
  {
    label: "Retention",
    value: "Long-term alignment",
    detail: "We prioritize cultural fit over speed."
  }
];

export default function Home() {
  const [activeLocation, setActiveLocation] = useState(0);
  const lastInteraction = useRef(0);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true
    });

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);
    return () => {
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      if (now - lastInteraction.current < 12000) {
        return;
      }
      setActiveLocation((prev) => (prev + 1) % locations.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const active = useMemo(() => locations[activeLocation], [activeLocation]);

  const handleLocationClick = (index: number) => {
    lastInteraction.current = Date.now();
    setActiveLocation(index);
  };

  const handlePrev = () => {
    lastInteraction.current = Date.now();
    setActiveLocation((prev) => (prev - 1 + locations.length) % locations.length);
  };

  const handleNext = () => {
    lastInteraction.current = Date.now();
    setActiveLocation((prev) => (prev + 1) % locations.length);
  };

  return (
    <div className="page">
      <div className="grain" />
      <div className="glow" />
      <div className="gridlines" />

      <header className="nav">
        <div className="nav__brand">
          <span className="wordmark">Hamewith</span>
          <span className="submark">HW</span>
        </div>
        <nav className="nav__links">
          <a href="#approach">Approach</a>
          <a href="#industries">Industries</a>
          <a href="#roles">Curated Roles</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="nav__cta">
          <button className="ghost">Request Access</button>
        </div>
      </header>

      <main>
        <section className="section section--hero">
          <div className="container">
            <div className="hero__eyebrow">Female-founded. Values-led. Built to scale.</div>
            <div className="hero__layout">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.15 } }
                }}
              >
                <motion.h1
                  className="hero__title"
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut", delay: 0.15 } }
                  }}
                >
                  Recruitment with standards, and the confidence to enforce them.
                </motion.h1>
                <motion.p
                  className="hero__lead"
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut", delay: 0.3 } }
                  }}
                >
                  Hamewith aligns exceptional professionals with ambitious companies across construction, real estate, legal, strata, and property development —
                  with calm authority and precise execution.
                </motion.p>
                <motion.div
                  className="hero__cta"
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut", delay: 0.45 } }
                  }}
                >
                  <button className="primary">Join the Waitlist</button>
                  <button className="secondary">For Clients</button>
                </motion.div>
                <motion.div
                  className="hero__signal"
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut", delay: 0.55 } }
                  }}
                >
                  <div>
                    <span className="signal__label">Scarcity</span>
                    <span className="signal__value">Limited intake per quarter</span>
                  </div>
                  <div>
                    <span className="signal__label">Positioning</span>
                    <span className="signal__value">Curated, not crowded</span>
                  </div>
                  <div>
                    <span className="signal__label">Focus</span>
                    <span className="signal__value">Performance + belonging</span>
                  </div>
                </motion.div>
              </motion.div>
              <motion.div
                className="hero__panel"
                initial={{ opacity: 0, y: 40, scale: 1.05 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1, ease: "easeOut" }}
              >
                <div className="hero__panel-header">
                  <span>Standards visible</span>
                  <span>HW / 2026</span>
                </div>
                <div className="hero__panel-body">
                  <h3>We don’t work with everyone.</h3>
                  <p>Quiet authority. Minimal noise. Maximum clarity.</p>
                  <div className="hero__bars">
                    <div>
                      <span>Retention</span>
                      <div className="bar" style={{ "--level": "92%" } as CSSProperties} />
                    </div>
                    <div>
                      <span>Alignment</span>
                      <div className="bar" style={{ "--level": "88%" } as CSSProperties} />
                    </div>
                    <div>
                      <span>Impact</span>
                      <div className="bar" style={{ "--level": "95%" } as CSSProperties} />
                    </div>
                  </div>
                </div>
                <div className="hero__panel-footer">
                  <span>Selective partnerships only</span>
                  <span>Invitation required</span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="ticker" aria-label="Hamewith standards">
          <div className="ticker__track">
            <span>We say no — often.</span>
            <span>Limited intake. Curated roles.</span>
            <span>Executive presence. Human edge.</span>
            <span>Recruitment with standards.</span>
            <span>We say no — often.</span>
            <span>Limited intake. Curated roles.</span>
            <span>Executive presence. Human edge.</span>
            <span>Recruitment with standards.</span>
          </div>
        </section>

        <section className="section section--light manifesto">
          <div className="container">
            <p className="manifesto__kicker">Toward home</p>
            <div className="manifesto__grid">
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
              >
                Hamewith is the recruitment firm people pursue.
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
              >
                Rooted in the old Scots word meaning “toward home”, Hamewith exists to align people and organisations in a way that feels inevitable — not forced.
                Considered, not transactional. Human, without losing edge.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.45 }}
              >
                We meet businesses where they are, delivering exceptional talent and introducing smarter, more sustainable ways of working. We back candidates who want more than a job — they want a home.
              </motion.p>
              <motion.div
                className="manifesto__callout"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
              >
                We don’t work with everyone. We say no — often.
              </motion.div>
            </div>
          </div>
        </section>

        <section className="section editorial">
          <div className="container">
            <div className="editorial__frame">
              <div className="editorial__panel">
                <h3>Where care meets performance</h3>
                <p>
                  We are building an inclusive, uplifting work culture for professionals who cannot access the traditional 9-to-5 — especially working mothers re-entering the workforce and values-led consultants.
                </p>
                <div className="editorial__divider" />
                <p>
                  Our mission is simple and powerful: to ensure women don’t have to choose between career, care, and wellbeing — they can have all three.
                </p>
              </div>
              <div className="editorial__cards">
                <div className="editorial__card">
                  <span>Curiosity</span>
                  <p>Staying open, adaptable, and driven to explore beyond the obvious.</p>
                </div>
                <div className="editorial__card">
                  <span>Compassion</span>
                  <p>Leading with empathy, understanding, and emotional intelligence.</p>
                </div>
                <div className="editorial__card">
                  <span>Connection</span>
                  <p>Valuing real relationships over transactions.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section standards">
          <div className="container">
            <div className="section__title">Standards, measured</div>
            <div className="standards__grid">
              <div className="standards__panel">
                <h3>Our work is calm, precise, and accountable.</h3>
                <p>We do not compete on volume. We compete on outcomes.</p>
                <div className="standards__diagram">
                  {standards.map((item) => (
                    <div key={item.label}>
                      <span>{item.label}</span>
                      <strong>{item.value}</strong>
                      <p>{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="standards__tiles">
                <div>
                  <span>01</span>
                  <h4>Deep intake</h4>
                  <p>Executive alignment sessions, not intake forms.</p>
                </div>
                <div>
                  <span>02</span>
                  <h4>Precision search</h4>
                  <p>Discrete outreach with candid market intelligence.</p>
                </div>
                <div>
                  <span>03</span>
                  <h4>Placement care</h4>
                  <p>Post-placement support built into every engagement.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="approach" className="section approach">
          <div className="container">
            <div className="section__title">Our approach</div>
            <div className="approach__grid">
              <article>
                <h3>Warm authority</h3>
                <p>Trusted advice, real value, care-fuelled professionalism. Calm under pressure. Precise in execution.</p>
              </article>
              <article>
                <h3>Selective by design</h3>
                <p>Minimal role listings, curated shortlists, and high-touch partnerships with decision-makers.</p>
              </article>
              <article>
                <h3>Built for modern careers</h3>
                <p>We create pathways for working mothers, values-led consultants, and professionals seeking meaningful work.</p>
              </article>
            </div>
          </div>
        </section>

        <section id="industries" className="section section--light industries">
          <div className="container">
            <div className="section__title">Industries served</div>
            <div className="industries__grid">
              <div className="industry">
                <h4>Construction</h4>
                <p>Contract Administrators, Project Managers, Site Managers, Commercial Managers, Construction Managers</p>
              </div>
              <div className="industry">
                <h4>Legal</h4>
                <p>Legal Secretaries, Practice Administrators, Paralegals</p>
              </div>
              <div className="industry">
                <h4>Real Estate</h4>
                <p>Property Managers, Leasing Executives, Senior Administrators</p>
              </div>
              <div className="industry">
                <h4>Strata</h4>
                <p>Executive Assistants, Area Leaders, Strata Managers, Admin, Talent Operations</p>
              </div>
              <div className="industry">
                <h4>Property Development</h4>
                <p>Project Coordinators, Development Managers</p>
              </div>
            </div>
          </div>
        </section>

        <section id="roles" className="section roles">
          <div className="container">
            <div className="section__title">Curated roles</div>
            <div className="roles__grid">
              <article>
                <span className="role__tag">Invitation only</span>
                <h3>Senior Project Manager — Brisbane</h3>
                <p>High-impact, multi-site build. Private client. Full brief upon acceptance.</p>
                <button className="ghost">Request access</button>
              </article>
              <article>
                <span className="role__tag">Shortlist complete</span>
                <h3>Practice Administrator — CBD</h3>
                <p>Legal practice, 40+ staff. Culture-first leader required.</p>
                <button className="ghost">Register interest</button>
              </article>
              <article>
                <span className="role__tag">Limited intake</span>
                <h3>Development Manager — Inner North</h3>
                <p>Pipeline secured. We are meeting final candidates this week.</p>
                <button className="ghost">Join waitlist</button>
              </article>
            </div>
            <div className="roles__note">We list less to deliver more. If it is not shown, it is either filled or held privately.</div>
          </div>
        </section>

        <section className="section location">
          <div className="container">
            <div className="section__title">Select office access</div>
            <div className="location__shell">
              <div className="location__rail">
                <span>HAMEWITH</span>
                <span>OFFICES</span>
              </div>
              <div className="location__grid">
                <div className="location__content" key={active.city} aria-live="polite">
                  <div className="location__index">{String(activeLocation + 1).padStart(2, "0")}</div>
                  <h3>{active.city}</h3>
                  <div className="location__meta">
                    <p>{active.phone}</p>
                    <p>{active.address}</p>
                  </div>
                  <ParallaxImage image={active.image} />
                  <div className="location__controls">
                    <button type="button" className="ghost" onClick={handlePrev}>Previous</button>
                    <button type="button" className="ghost" onClick={handleNext}>Next</button>
                  </div>
                </div>
                <div className="location__tabs">
                  {locations.map((loc, index) => (
                    <button
                      key={loc.city}
                      className={`location__tab ${index === activeLocation ? "active" : ""}`}
                      onClick={() => handleLocationClick(index)}
                    >
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <div>{loc.city}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section architecture">
          <div className="container">
            <div className="section__title">Brand architecture</div>
            <div className="architecture__grid">
              <span>Hamewith Legal</span>
              <span>Hamewith Projects</span>
              <span>Hamewith Real Estate</span>
              <span>Hamewith Strata</span>
              <span>Hamewith Mining</span>
              <span>Hamewith Executive</span>
              <span>Hamewith Flex</span>
              <span>Hamewith Advisory</span>
            </div>
          </div>
        </section>

        <section className="section proof">
          <div className="container">
            <div className="section__title">Quiet disruption</div>
            <div className="proof__grid">
              <div className="proof__card">
                <h3>We do not chase volume.</h3>
                <p>We partner with directors, GMs, and practice heads who want sharp outcomes without recruitment noise.</p>
                <div className="proof__line" />
              </div>
              <div className="proof__card">
                <h3>We out-perform inside existing systems.</h3>
                <p>Hamewith works comfortably within established processes — and quietly raises the bar.</p>
                <div className="proof__line" />
              </div>
              <div className="proof__card">
                <h3>We build careers where people belong.</h3>
                <p>Alignment first. When people feel safe, seen, and respected, performance follows.</p>
                <div className="proof__line" />
              </div>
            </div>
          </div>
        </section>

        <section className="section waitlist">
          <div className="container waitlist__inner">
            <div>
              <h2>Request access</h2>
              <p>We accept a limited number of client and candidate partnerships each quarter.</p>
            </div>
            <form className="waitlist__form">
              <input type="text" placeholder="Full name" aria-label="Full name" />
              <input type="email" placeholder="Email" aria-label="Email" />
              <select aria-label="I am a">
                <option>I am a...</option>
                <option>Client</option>
                <option>Candidate</option>
                <option>Partner</option>
              </select>
              <button className="primary" type="submit">Join waitlist</button>
            </form>
            <div className="waitlist__note">We reply personally. If we cannot accept, we will say so.</div>
          </div>
        </section>
      </main>

      <footer id="contact" className="footer">
        <div className="container">
          <div className="footer__cta">
            <div>
              <h3>Ready for a quieter, higher standard?</h3>
              <p>Partner with Hamewith for discreet, high-impact hiring across Australia and beyond.</p>
            </div>
            <div className="footer__cta-actions">
              <button className="primary">Start a brief</button>
              <button className="ghost">Request access</button>
            </div>
          </div>
          <div className="footer__grid">
            <div>
              <h4>Hamewith</h4>
              <p>Recruitment with standards. Care is non-negotiable.</p>
            </div>
            <div>
              <h4>Contact</h4>
              <p>Brisbane, Australia</p>
              <p>hello@hamewith.com</p>
            </div>
            <div>
              <h4>Industries</h4>
              <p>Construction · Legal · Real Estate · Strata · Development</p>
            </div>
            <div>
              <h4>LinkedIn</h4>
              <p>Hamewith | Executive Talent</p>
            </div>
          </div>
          <div className="footer__bottom">
            <span>© 2026 Hamewith. All rights reserved.</span>
            <span>Privacy · Terms · Candidate Care</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ParallaxImage({ image }: { image: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1.02, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 1], [0, 1, 1]);

  return (
    <motion.div
      ref={ref}
      className="parallax-media"
      style={{ y, scale, opacity }}
      initial={{ opacity: 0, y: 40, scale: 1.1 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
    >
      <div className="parallax-media__image" style={{ backgroundImage: image }} />
    </motion.div>
  );
}
