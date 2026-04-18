import Link from "next/link";
import styles from "./about.module.css";

export default function About() {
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

      <header className={styles.header}>
        <h1>ABOUT US</h1>
        <div className={styles.introContainer}>
          <p className={styles.introSub}>About Digniteq</p>
          <h2 className={styles.introTitle}>The Best Digital Marketing Agency Built For Businesses Like Yours</h2>
          <p className={styles.introText}>
            We're Digniteq — an affordable digital marketing company in India that helps startups, local shops, and small businesses build powerful brands, beautiful websites, and real online growth. No nonsense. Just results.
          </p>
        </div>
      </header>

      <main className={styles.content}>
        {[
          {
            id: "1",
            sublabel: "Our Promise",
            title: "Affordable doesn't mean average",
            desc: "We provide premium-quality digital marketing services at affordable prices for small businesses and startups in India."
          },
          {
            id: "2",
            sublabel: "Our Approach",
            title: "Strategy first. Execution always.",
            desc: "Every brand is different. We create a custom digital strategy tailored to your business, your market, and your goals—not a copy-and-paste template."
          },
          {
            id: "3",
            sublabel: "Our Reach",
            title: "Local expertise. Digital fast-mindset",
            desc: "We deeply understand the Indian markets — from local search behavior to regional customer psychology — giving your brand a real competitive edge."
          }
        ].map((section) => (
          <div key={section.id} className={styles.card}>
            <div className={styles.number}>{section.id}</div>
            <div className={styles.imagePlaceholder}>
            </div>
            <div className={styles.cardInfo}>
              <p className={styles.cardSublabel}>{section.sublabel}</p>
              <h2 className={styles.cardTitle}>{section.title}</h2>
              <p className={styles.cardDesc}>{section.desc}</p>
              <div className={styles.pill}>Learn More ↗</div>
            </div>
          </div>
        ))}
      </main>

      {/* What Drives Us Section (Dark Theme) */}
      <section className={styles.drivesUsSection}>
        <div className={styles.drivesUsHeader}>
          <p className={styles.drivesUsSublabel}>What Drives Us</p>
          <h2 className={styles.drivesUsTitle}>Our Mission, Vision & Values</h2>
          <p className={styles.drivesUsText}>
            These aren't just words on the wall. That's why we show up every day and fight for our clients' success.
          </p>
        </div>

        <div className={styles.drivesUsGrid}>
          {[
            {
              label: "Mission",
              title: "Empower every small business to win online",
              desc: "Our mission is to make world-class digital marketing easy and affordable for every startup, local shop, and small business in India. We believe the size of your budget should never limit the size of your online dreams."
            },
            {
              label: "Vision",
              title: "India's Most Trusted Digital Partner for Growing Businesses",
              desc: "We envision a future where every small business in India has a strong, visible, and profitable digital presence. Digniteq will be the partner that gets them there—from their first Google listing to a nationally recognized brand."
            },
            {
              label: "Our Promise",
              title: "Transparency, Honesty, and Real Results — Always",
              desc: "We promise to never oversell, never overpromise, and never disappear once you sign your contract. You'll always know what we're doing, why we're doing it, and what results it's delivering for your business."
            },
            {
              label: "Our Culture",
              title: "Curious, Creative, and Obsessed With Your Growth",
              desc: "We're a team of strategists, designers, writers, and ad experts who truly love what we do. We stay ahead of every algorithm, trend, and platform change so your business always has the competitive advantage it needs."
            }
          ].map((item, idx) => (
            <div key={idx} className={styles.drivesUsCard}>
              <div className={styles.drivesUsCardHeader}>
                <span className={styles.drivesUsCardLabel}>{item.label}</span>
              </div>
              <h3 className={styles.drivesUsCardTitle}>{item.title}</h3>
              <p className={styles.drivesUsCardDesc}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Who We Are Section (Lime Theme) */}
      <section className={styles.whoWeAreSection}>
        <div className={styles.whoWeAreContainer}>
          <p className={styles.whoWeAreSublabel}>Who We Are</p>
          <h2 className={styles.whoWeAreTitle}>We Started Digniteq Because Every Small Businesses Deserved</h2>
          
          <div className={styles.whoWeAreContent}>
            <p>
              When we started, small business owners in India faced a disturbing reality. They had only two options: hire expensive large agencies that treated them like just another invoice, or struggle to understand digital marketing on their own. Neither option was right. None was good enough.
            </p>
            <p>
              So we decided to change that. We created Digniteq—a digital marketing company built with a clear and firm mission: to provide every small business, every local shop, every large startup, and every passionate entrepreneur with the same quality marketing that big brands receive, but at prices that are truly affordable and realistic for businesses operating in India.
            </p>
            <p>
              We believe that the size of your budget should never limit your growth. Every business—no matter how small or new—deserves to be found online, to be taken seriously, and to have a real chance to compete in its market.
            </p>
            <p>
              Today, we're proud to be one of the most trusted names in affordable digital marketing services across India. We've helped hundreds of businesses grow their brands, expand their audiences, and increase their revenues—not through cookie-cutter templates, but through honest, one-on-one strategies tailored to each client's goals, industry, and budget.
            </p>
            <p className={styles.whoWeAreMission}>
              For us, this is not just a business. It's a mission.
            </p>
          </div>
        </div>
      </section>

      {/* Why Digniteq Section (Dark Theme) */}
      <section className={styles.whyDigniteqSection}>
        <div className={styles.whyDigniteqHeader}>
          <p className={styles.whyDigniteqSublabel}>Why Digniteq</p>
          <h2 className={styles.whyDigniteqTitle}>What Makes Us the Best Digital Marketing Agency for Startups</h2>
        </div>

        <div className={styles.whyDigniteqGrid}>
          {[
            {
              id: "1",
              title: "Affordable Pricing",
              desc: "premium results tailored to the budget of indian startups and small businesses. No hidden fees, ever"
            },
            {
              id: "2",
              title: "Custom Everything",
              desc: "Custom website, custom logo, custom strategy. Nothing is copy-pasted. Everything is built for you."
            },
            {
              id: "3",
              title: "Full- Service Team",
              desc: "SEO, ads, social media, website, branding—all in one place. You get a complete marketing team without any overhead."
            },
            {
              id: "4",
              title: "Honest Reporting",
              desc: "Real numbers. Real results. We report what matters—traffic, leads, conversions—not gimmicky metrics that look good but don't mean anything."
            }
          ].map((item) => (
            <div key={item.id} className={styles.whyDigniteqCard}>
              <div className={styles.whyDigniteqNumber}>{item.id}</div>
              <h3 className={styles.whyDigniteqCardTitle}>{item.title}</h3>
              <p className={styles.whyDigniteqCardDesc}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section (Lime Theme) */}
      <section className={styles.processSection}>
        <div className={styles.processHeader}>
          <h2 className={styles.processTitle}>About Digital Marketing Process Of Digniteq</h2>
        </div>

        <div className={styles.processGrid}>
          {[
            {
              id: "1",
              title: "Initial Consultation",
              desc: "A detailed discussion of the digital marketing process to understand your business, objectives, and problems."
            },
            {
              id: "2",
              title: "Industry Analysis",
              desc: "Research your industry, competitors, and target audience to identify the best opportunities."
            },
            {
              id: "3",
              title: "Strategy Development",
              desc: "Create a unique digital marketing strategy tailored to your goals, SEO, social media, PPC, and branding."
            },
            {
              id: "4",
              title: "Implementation",
              desc: "The strategy is implemented with precision to increase traffic, engagement, and conversions."
            },
            {
              id: "5",
              title: "Continuous Optimizations",
              desc: "We track results and continually refine campaigns to ensure performance and ROI."
            },
            {
              id: "6",
              title: "Reporting & Scaling",
              desc: "You get transparent reports with insights to measure growth and plan future expansion."
            }
          ].map((item) => (
            <div key={item.id} className={styles.processCard}>
              <div className={styles.processNumber}>{item.id}</div>
              <div className={styles.processCardContent}>
                <h3 className={styles.processCardTitle}>{item.title}</h3>
                <p className={styles.processCardDesc}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Let's Work Together Section (Dark Theme) */}
      <section className={styles.ctaSectionDark}>
        <div className={styles.ctaContainer}>
          <p className={styles.ctaSublabel}>LET'S WORK TOGETHER</p>
          <h2 className={styles.ctaTitle}>Are You Ready To Create Something Amazing With Digniteq?</h2>
          <p className={styles.ctaText}>
            Whether you're a brand-new startup, a local shop looking for more customers, or a small business ready to take the next step — Digniteq is your affordable digital marketing partner in India. Let's talk.
          </p>
          <div className={styles.ctaButtons}>
            <Link href="/#contact" className={styles.ctaPrimary}>
              Get Free Consultation <span className={styles.arrow}>➔</span>
            </Link>
            <Link href="/#services" className={styles.ctaSecondary}>
              Explore Our Service <span className={styles.arrow}>➔</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
