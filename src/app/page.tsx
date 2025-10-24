import type { ReactElement, SVGProps } from "react";
import Image from "next/image";
import styles from "./page.module.css";

type IconProps = SVGProps<SVGSVGElement>;

type SocialLink = {
  name: string;
  caption: string;
  href: string;
  icon: (props: IconProps) => ReactElement;
  tone: "whatsapp" | "instagram" | "facebook";
};

const socialLinks: SocialLink[] = [
  {
    name: "WhatsApp",
    caption: "Chat with us directly to order",
    href: "https://whatsapp.com/channel/0029VbBLtUlCRs1kdtdhOL3v",
    icon: WhatsAppIcon,
    tone: "whatsapp",
  },
  {
    name: "Instagram",
    caption: "See the latest designs & new fabrics",
    href: "https://www.instagram.com/yannasutra8/",
    icon: InstagramIcon,
    tone: "instagram",
  },
  {
    name: "Facebook",
    caption: "Join our community",
    href: "https://www.facebook.com/people/Yanna-Sutra/61580968174721/",
    icon: FacebookIcon,
    tone: "facebook",
  },
];

const collections = [
  {
    name: "Artisanal Totes",
    tagline: "Colorful printed & quilted bags",
    description:
      "Roomy, durable totes perfect for daily errands, college, or a day out. Made from vibrant fabrics.",
    bullets: [
      "Durable cotton, corduroy, and quilted fabrics",
      "Vibrant traditional and floral prints",
      "Select sets include a matching pouch",
    ],
    accent: "sun",
  },
  {
    name: "Festive Potlis",
    tagline: "Embellished bags for celebrations",
    description:
      "Elegant drawstring potli bags perfect for weddings, festivals, and gifting. Finished with beautiful details.",
    bullets: [
      "Rich velvet and georgette fabrics",
      "Detailed with sequins, embroidery, and beads",
      "Pearl and traditional tassel drawstrings",
    ],
    accent: "noir",
  },
  {
    name: "Handy Pouches",
    tagline: "Versatile bags for your essentials",
    description:
      "From simple zipper pouches to multi-pocket clutches, keep your essentials organized in style.",
    bullets: [
      "Perfect for gifting or as a purse organizer",
      "Brocade, cotton, and embroidered designs",
      "Available with wristlets and multiple zippers",
    ],
    accent: "earth",
  },
];

const experience = [
  {
    title: "Handcrafted with care",
    detail:
      "Each bag is handmade by our local artisans in Pune, making every piece uniquely yours.",
  },
  {
    title: "Quality fabrics & materials",
    detail:
      "We source vibrant cottons, rich velvets, and beautiful brocades to create bags that are both beautiful and durable.",
  },
  {
    title: "Personal shopping via Chat",
    detail:
      "See something you like? Message us directly on WhatsApp for orders, sizing, and gifting help.",
  },
];

const highlights = [
  {
    title: "Crafted in small batches",
    description:
      "We handcraft our items to preserve exclusivity and ensure impeccable attention to detail.",
  },
  {
    title: "Affordable & accessible",
    description:
      "We believe beautiful, handmade items should be accessible. Discover unique styles at great prices.",
  },
  {
    title: "Supporting local artisans",
    description:
      "Yaana Sutra is proudly woman-founded and employs a majority female studio, supporting independent artisans.",
  },
];

const currentYear = new Date().getFullYear();

export default function Home() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroBrand}>
            <Image
              className={styles.heroBrandLogo}
              src="/images/logo.png"
              alt="Yaana Sutra"
              width={48}
              height={48}
              priority
            />
            <span className={styles.heroBrandText}>
              <span className={styles.heroBrandName}>Yaana Sutra</span>
              <span className={styles.heroBrandTagline}>
                Artisanal Handbags
              </span>
            </span>
          </div>
          <span className={styles.heroBadge}>
            Handmade in Pune • Shipping across India
          </span>
          <h1 className={styles.heroTitle}>
            Beautiful handmade bags for every occasion
          </h1>
          <p className={styles.heroParagraph}>
            Discover statement pieces crafted from vibrant fabrics, traditional
            prints, and artful textures. Each Yaana Sutra handbag is a unique,
            handmade keepsake, crafted with love.
          </p>
          <div className={styles.ctaGroup}>
            <a
              className={`${styles.cta} ${styles.ctaPrimary}`}
              href={socialLinks[0].href}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              className={`${styles.cta} ${styles.ctaSecondary}`}
              href="#collections"
            >
              Explore collections
            </a>
          </div>
          <dl
            className={styles.heroMeta}
            aria-label="Yaana Sutra service highlights"
          >
            <div>
              <dt>Personal help on WhatsApp</dt>
              <dd>We reply quickly!</dd>
            </div>
            <div>
              <dt>Affordable shipping</dt>
              <dd>Charges based on location</dd>
            </div>
            <div>
              <dt>Festive & Gifting Orders</dt>
              <dd>Bulk orders welcome</dd>
            </div>
          </dl>
        </div>
        <div className={styles.heroShowcase} aria-hidden="true">
          <span className={styles.heroGlow} />
          <div className={`${styles.heroCard} ${styles.heroCardPrimary}`}>
            <div className={styles.heroCardMedia}>
              <Image
                src="/images/printed-cotton-tote.png"
                alt="Printed cotton tote set with matching pouch"
                fill
                sizes="(min-width: 1024px) 260px, (min-width: 640px) 40vw, 70vw"
                priority
              />
            </div>
            <div className={styles.heroCardInfo}>
              <span className={styles.cardLabel}>Printed Cotton Tote Set</span>
              {/* <span className={styles.cardPrice}>₹499</span> */}
              {/* <span className={styles.cardBadge}>Bestseller</span> */}
            </div>
          </div>
          <div className={`${styles.heroCard} ${styles.heroCardSecondary}`}>
            <div className={styles.heroCardMedia}>
              <Image
                src="/images/velvet-potli-bag.png"
                alt="Embellished velvet potli bag with pearls"
                fill
                sizes="(min-width: 1024px) 220px, (min-width: 640px) 36vw, 60vw"
              />
            </div>
            <div className={styles.heroCardInfo}>
              <span className={styles.cardLabel}>Velvet Potli Bag</span>
              {/* <span className={styles.cardPrice}>₹150</span> */}
            </div>
          </div>
        </div>
      </section>

      <section id="collections" className={styles.collections}>
        <div className={styles.sectionHeading}>
          <span className={styles.sectionEyebrow}>Our collections</span>
          <h2>Designed for your life story</h2>
          <p>
            From daily errands to festive weddings, there&apos;s a handmade
            statement waiting to be discovered. Tap to see our latest designs
            and place an order.
          </p>
        </div>
        <div className={styles.collectionGrid}>
          {collections.map((collection) => (
            <article
              key={collection.name}
              className={`${styles.collectionCard} ${
                styles[`collection${capitalize(collection.accent)}`]
              }`}
            >
              <header className={styles.collectionHeader}>
                <h3>{collection.name}</h3>
                <span>{collection.tagline}</span>
              </header>
              <p>{collection.description}</p>
              <ul className={styles.collectionList}>
                {collection.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <a
                className={styles.collectionLink}
                href={socialLinks[0].href}
                target="_blank"
                rel="noreferrer"
              >
                Request this style
                <ArrowIcon aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.story}>
        <div className={styles.storyVisual} aria-hidden="true">
          <div className={styles.storyFrame}>
            <span className={styles.storyLabel}>Est. 2025</span>
          </div>
          <div className={styles.storyOverlay}>
            <span>Created by women, <br></br>for you</span>
          </div>
        </div>
        <div className={styles.storyContent}>
          <span className={styles.sectionEyebrow}>The Yaana Sutra promise</span>
          <h2>By artisans, for you</h2>
          <p>
            We believe beautiful design should be personal. That&apos;s why every
            Yaana Sutra handbag is handmade with timeless silhouettes,
            thoughtful details, and a direct-to-you service that feels special.
          </p>
          <ul className={styles.storyList}>
            {experience.map((item) => (
              <li key={item.title}>
                <span>{item.title}</span>
                <p>{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.highlights}>
        {highlights.map((highlight) => (
          <article key={highlight.title} className={styles.highlightCard}>
            <h3>{highlight.title}</h3>
            <p>{highlight.description}</p>
          </article>
        ))}
      </section>

      <section className={styles.socials}>
        <div className={styles.sectionHeading}>
          <span className={styles.sectionEyebrow}>Connect with us</span>
          <h2>We&apos;re one tap away</h2>
          <p>
            Prefer to shop socially? Message us on your favourite channel to
            ask about pricing, place an order, or see our latest designs.
          </p>
        </div>
        <div className={styles.socialButtonGroup}>
          {socialLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.name}
                className={`${styles.socialButton} ${
                  styles[`social${capitalize(link.tone)}`]
                }`}
                href={link.href}
                target="_blank"
                rel="noreferrer"
              >
                <span className={styles.socialIconWrap}>
                  <Icon aria-hidden="true" />
                </span>
                <span className={styles.socialCopy}>
                  <span className={styles.socialName}>{link.name}</span>
                  <span className={styles.socialCaption}>{link.caption}</span>
                </span>
                <ArrowIcon aria-hidden="true" />
              </a>
            );
          })}
        </div>
      </section>

      <footer className={styles.footer}>
        <p>© {currentYear} Yaana Sutra. Crafted with love in Pune.</p>
        <div className={styles.footerMeta}>
          <a href="mailto:hello@yaanasutra.com">hello@yaanasutra.com</a>
          <span>Studio visits by appointment</span>
        </div>
      </footer>
    </main>
  );
}

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function ArrowIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={20}
      height={20}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function WhatsAppIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={20}
      height={20}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.1-.472-.149-.67.15s-.767.967-.94 1.166-.347.224-.644.075c-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.1-.198.05-.373-.025-.522-.075-.149-.669-1.612-.916-2.205-.242-.58-.487-.5-.67-.51l-.57-.01c-.198 0-.52.074-.792.373s-1.04 1.017-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.08 4.487.709.306 1.262.489 1.693.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.414.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347z" />
      <path d="M12.004 2.003a9.94 9.94 0 0 0-9.94 9.94c0 1.75.457 3.445 1.324 4.94L2 22.003l5.24-1.37a9.936 9.936 0 0 0 4.764 1.21h.004a9.94 9.94 0 0 0 9.94-9.94 9.94 9.94 0 0 0-9.944-9.9zm0 17.868h-.003a7.9 7.9 0 0 1-4.025-1.104l-.288-.171-3.109.812.83-3.03-.188-.312a7.9 7.9 0 1 1 6.783 3.805z" />
    </svg>
  );
}

function InstagramIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={20}
      height={20}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x={3.5} y={3.5} width={17} height={17} rx={5} />
      <circle cx={12} cy={12} r={3.3} />
      <circle cx={17.2} cy={6.8} r={1} fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={20}
      height={20}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 3h-2.2C10 3 9 4.7 9 6.9V9H7v3h2v9h3v-9h2.5l.4-3H12V7c0-.6.3-1 1-1h2z" />
    </svg>
  );
}
