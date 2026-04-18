import Link from "next/link";
import styles from "./services.module.css";

export default function Services() {
  return (
    <div className={styles.container}>
      {/* Navigation */}
      <nav className={styles.nav}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>D</span>
          <span className={styles.logoText}>Digitaal</span>
        </div>
        <div className={styles.navLinks}>
          <Link href="/">Home</Link>
          <Link href="/services">Services</Link>
          <Link href="/about">About Us</Link>
          <Link href="/#contact">Contact Us</Link>
        </div>
        <Link href="/#contact" className={styles.navCta}>Let's Talk ↗</Link>
      </nav>

      {/* Hero Section */}
      <main className={styles.heroSection}>
        <p className={styles.heroSublabel}>Digital Marketing For Small Business</p>
        <h1 className={styles.heroTitle}>Digital Marketing That Actually Delivers Results</h1>
        <p className={styles.heroText}>
          Affordable, transparent, and designed specifically for businesses like yours. From Google rankings to social media management—we handle it all, so you can focus on what you do best.
        </p>
        <Link href="/#contact" className={styles.heroCta}>
          Get Your Free Strategy Call <span>➔</span>
        </Link>
      </main>

      {/* What We Actually Do Section (Dark Theme) */}
      <section className={styles.whatWeDoSection}>
        <div className={styles.whatWeDoHeader}>
          <h2 className={styles.whatWeDoTitle}>What we actually do ( and why it works)</h2>
          <p className={styles.whatWeDoSubtitle}>
            No fluff. No pretense. Just the marketing services that actually make a difference for businesses like yours.
          </p>
        </div>

        <div className={styles.whatWeDoGrid}>
          {[
            {
              id: "1",
              label: "LOCAL DOMINANCE",
              title: "Google My Business & Local SEO",
              desc: "If you serve a local area, this is your most powerful tool. We optimize your Google Business Profile, manage reviews, build local citations, and ensure that when people search for \"digital marketing agency near me\"—or any service in your area—you appear in their results. More calls. More walk-ins. More sales."
            },
            {
              id: "2",
              label: "YOUR DIGITAL HOME",
              title: "Websites Built To Convert (Not Just Look Pretty)",
              desc: "Your website should work just as hard as you do. We design fast, 'mobile-first' websites that convert visitors into paying customers. Does your small business need a complete website redesign because it's failing behind? We build it from the ground up—our focus is on results, not awards."
            },
            {
              id: "3",
              label: "Authority Building",
              title: "Content That Positions You As The Expert",
              desc: "Blogs, videos, guides—content that informs your audience and instills trust in them even before they make contact with you. This generates organic traffic for years to come, transforming your website into a 24/7 sales machine."
            },
            {
              id: "4",
              label: "SOCIAL PRESENCE",
              title: "Social Media That Actually Builds Your Brand",
              desc: "We don't just post pretty pictures. We create content that resonates with people, craft advertisements that convert into customers, and engage in community building that transforms followers into loyal patrons. Instagram, Facebook, LinkedIn—all of these platforms are managed by individuals who deeply understand your business and your audience."
            },
            {
              id: "5",
              label: "PAID GROWTH",
              title: "Advertising That Pays For Itself",
              desc: "Google Ads and social media campaigns designed to quickly generate qualified leads for you. Every rupee is tracked. Every campaign is optimized. No spend goes to waste. Just real ROI that you can measure."
            },
            {
              id: "6",
              label: "SEARCH VISIBILITY",
              title: "Seo That Brings You Customer (Not Just Traffic)",
              desc: "When someone in your city searches for what you offer, you should be the very first person they see. Our SEO strategies are designed to secure you a high ranking on Google and attract people who aren't just browsing, but are ready to buy. This is growth that continues to compound, month after month."
            }
          ].map((item) => (
            <div key={item.id} className={styles.whatWeDoCard}>
              <div className={styles.cardHeader}>
                <span className={styles.cardNumber}>{item.id}</span>
                <span className={styles.cardLabel}>{item.label}</span>
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDesc}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How We Work With You Section (Lime Theme) */}
      <section className={styles.howWeWorkSection}>
        <div className={styles.howWeWorkHeader}>
          <h2 className={styles.howWeWorkTitle}>How We Work With You?</h2>
        </div>

        <div className={styles.howWeWorkGrid}>
          {[
            {
              id: "1",
              title: "Audit & Strategy",
              desc: "We analyze where you currently stand, where you want to reach, and craft a roadmap to get you there. No cookie-cutter plans—just a strategy designed specifically for your business."
            },
            {
              id: "2",
              title: "Execution & Optimization",
              desc: "We handle everything—SEO, content, advertising, and social media—and continuously make improvements based on what is working. You will receive monthly reports, without any fluff."
            },
            {
              id: "3",
              title: "Growth & Scale",
              desc: "As you grow, we grow with you. When you're ready, add more services. If needed, you can scale them back as well. No long-term contracts. No pressure. Just results."
            }
          ].map((item) => (
            <div key={item.id} className={styles.howWeWorkCard}>
              <h3 className={styles.workTitle}>{item.title}</h3>
              <p className={styles.workDesc}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Let's Work Together Section (Dark Theme) */}
      <section className={styles.ctaSectionDark}>
        <div className={styles.ctaContainer}>
          <p className={styles.ctaSublabel}>Let's Work Together</p>
          <h2 className={styles.ctaTitle}>Are You Ready To Create Something Amazing With Digniteq?</h2>
          <p className={styles.ctaText}>
            Whether you're a brand-new startup, a local shop looking for more customers, or a small business ready to take the next step — Digniteq is your affordable digital marketing partner in India. Let's talk.
          </p>
          <div className={styles.ctaButtons}>
            <Link href="/#contact" className={styles.ctaPrimary}>
              Get Free Consultation <span className={styles.arrow}>➔</span>
            </Link>
            <Link href="/services" className={styles.ctaSecondary}>
              Explore Our Services <span className={styles.arrow}>➔</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
