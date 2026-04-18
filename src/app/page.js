"use client";

import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      {/* Navigation */}
      <nav className={styles.nav}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>D</span>
          <span className={styles.logoText}>Digitaal</span>
        </div>
        <div className={styles.navLinks}>
          <a href="#home">Home</a>
          <Link href="/services">Services</Link>
          <Link href="/about">About Us</Link>
          <a href="#contact">Contact Us</a>
        </div>
        <a href="#contact" className={styles.navCta}>Let's Talk ↗</a>
      </nav>

      <main className={styles.main}>
        {/* Decorative Background Watermark */}
        <div className={styles.watermark}>D</div>

        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroTextContainer}>
            <p className={styles.creative}>CREATIVE</p>
            <h1 className={styles.digital}>DIGITAL</h1>
            <div className={styles.agencyRow}>
              <h2 className={styles.agency}>AGENCY</h2>
              <p className={styles.description}>
                We are dedicated to delivering high-quality solutions that help your business grow. Our experienced team works closely with clients to ensure every project meets their expectations and goals.
              </p>
            </div>
          </div>
        </section>

        {/* Bottom Decorative Shape */}
        <div className={styles.bottomShapeContainer}>
          <div className={styles.bottomShape}></div>
        </div>

        {/* How Can We Help Section (Dark Theme) */}
        <section className={styles.helpSectionDark}>
          <div className={styles.helpHeaderDark}>
            <h1>How Can A Digital Marketing Services Company In India Help You?</h1>
          </div>
          
          <div className={styles.helpContentDark}>
            <p className={styles.mainParagraphDark}>
              A digital marketing agency for small businesses like Digniteq helps startups and local brands grow rapidly with smart and affordable strategies. From digital marketing for startups to small business growth marketing, Digniteq offers a complete digital marketing service, including website design, SEO (Search Engine Optimization), social media management (SMM), content creation, and paid ads (Google ads and Meta ads). As a full-service digital marketing agency provider, we focus on building your online presence, attracting the right audience, and generating quality leads that increase sales. If you're looking for a reliable digital marketing services company in India, Digniteq creates a customized plan based on your business goals so you can grow steadily, compete with big brands, and achieve long-term online success.
            </p>

            <div className={styles.whatWeDoDark}>
              <p className={styles.subLabelDark}>What We Do</p>
              <h2>EVERYTHING YOUR BUSINESS NEEDS— UNDER ONE ROOF</h2>
              <p className={styles.secondaryParagraphDark}>
                We know that as a small business owner, you wear many hats. You don't have the time or budget to hire five different agencies for five different things. That's why we've created a full-service digital marketing solution specifically for businesses like yours.
              </p>
            </div>
          </div>

          {/* Bottom Banner Section */}
          <div className={styles.bottomBanner}>
            <div className={styles.bannerContent}>
              <span className={styles.freeTag}>Free</span>
              <p>Let's make something great work together</p>
              <a href="#contact" className={styles.quoteLink}>Get Free Quote</a>
            </div>
            <h2 className={styles.watermarkBottom}>
              EVERYTHING YOUR BUSINESS NEEDS — <br/><span className={styles.highlight}>UNDER ONE ROOF</span>
            </h2>
          </div>

          <button className={styles.scrollToTop} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <span>↑</span>
          </button>
        </section>

        {/* Our Services Core Section */}
        <section id="services-core" className={styles.servicesCore}>
          <div className={styles.servicesCoreHeader}>
            <p className={styles.subLabelBlack}>• OUR CORE</p>
            <h2 className={styles.servicesCoreTitle}>Our Services <span className={styles.thinItalic}>Core</span></h2>
          </div>

          <div className={styles.servicesCoreGrid}>
            {[
              {
                step: "01",
                title: "Logo & Brand Identity Design",
                desc: "Your logo is the face of your business. We create memorable and professional brand identities—logos, color palettes, and typography—that make your business look just as magnificent as it truly is."
              },
              {
                step: "02",
                title: "Custom Websites Design & Development",
                desc: "We build fast and 'mobile-first' websites that turn visitors into customers. Custom-designed specifically for your brand—no cheap templates. From startup landing pages to full-fledged e-commerce stores."
              },
              {
                step: "03",
                title: "Social Media Marketing & Handling",
                desc: "We create, post to, and manage your entire social media presence—Instagram, Facebook, LinkedIn, and beyond. Content that looks stunning, sounds human, and genuinely grows your audience."
              },
              {
                step: "04",
                title: "SEO - Search Engine Optimization",
                desc: "Achieve high rankings on Google—and stay there. We handle On-page SEO, Backlinks, Content Strategy, and Technical Optimization to ensure a steady stream of organic traffic to your website over the long term."
              },
              {
                step: "05",
                title: "Paid Ads Management (Google & Meta)",
                desc: "As a performance-focused advertising agency, we run Google Ads, Facebook Ads, and Instagram Ads that generate real leads and sales—with budgets specifically tailored for small businesses."
              },
              {
                step: "06",
                title: "Google My Business & Local SEO",
                desc: "Ensure you are easily found when people search for 'near me.' We optimize your Google Business Profile, build local citations, and drive real customers to your shop or office."
              }
            ].map((service) => (
              <div key={service.step} className={styles.serviceProcessCard}>
                <div className={styles.stepIndicator}>
                  <div className={styles.stepLine}></div>
                  <span className={styles.stepText}>Step {service.step}</span>
                </div>
                <div className={styles.blackCard}>
                  <h3 className={styles.cardTitleLime}>{service.title}</h3>
                  <p className={styles.cardDescWhite}>{service.desc}</p>
                  <div className={styles.learnMoreLime}>Learn More ↗</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose Us Section (Dark Theme) */}
        <section id="why-us" className={styles.whyUs}>
          <div className={styles.whyUsHeader}>
            <p className={styles.subLabelLime}>Why Choose Us</p>
            <h2 className={styles.whyUsTitle}>why small businesses trust us</h2>
            <p className={styles.whyUsDesc}>
              There are plenty of big agencies that will take your money and hand your account. We're different. When you work with us, you're working with a team that truly cares about your success—because your growth is our reputation.
            </p>
          </div>

          <div className={styles.whyUsGrid}>
            {[
              {
                label: "Plain Talk",
                title: "We Speak Your Language",
                desc: "No unnecessary technicalities or corporate buzzwords. We explain everything clearly and keep you informed of what we're doing and why. You always know where your money is going."
              },
              {
                label: "Made For You",
                title: "We Are Built For Small Businesses",
                desc: "Our pricing, strategy, and timeline are designed to address the realities of running a local shop or startup—not a Fortune 500 company. Affordable, efficient, and tailored to your size."
              },
              {
                label: "All In One",
                title: "full Services Of Digital Marketing",
                desc: "You get everything in one place—SEO, social media, website, Google listings, content, and more. No need to manage multiple vendors or add things yourself. We're your complete digital team."
              },
              {
                label: "Measurable",
                title: "We Are Focused On Real Results",
                desc: "More calls. More walk-ins. More orders. More inquiries. We track what's really important and report back to you honestly every step of the way. No fancy metrics—just business impact."
              }
            ].map((card, idx) => (
              <div key={idx} className={styles.trustCard}>
                <p className={styles.cardSublabel}>{card.label}</p>
                <h3 className={styles.cardTitleWhite}>{card.title}</h3>
                <p className={styles.cardDescription}>{card.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
