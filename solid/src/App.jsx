import swap from './assets/swap.webp'
import kalmann from './assets/kalmann.webm'
import ars from './assets/ars.webm'
import styles from './App.module.css';

// Career started in 2015 — years of experience are computed at render time
// so the page never goes stale again.
const CAREER_START = new Date(2015, 0, 1);
const MS_PER_YEAR = 365.25 * 24 * 60 * 60 * 1000;
const yearsOfExperience = Math.max(
  1,
  Math.floor((Date.now() - CAREER_START.getTime()) / MS_PER_YEAR),
);

const socialLinks = [
  { href: 'https://github.com/swd543', label: 'GitHub', icon: 'github' },
  { href: 'https://www.linkedin.com/in/swapneel-datta', label: 'LinkedIn', icon: 'linkedin' },
  { href: 'https://www.researchgate.net/profile/Swapneel-Datta', label: 'ResearchGate', icon: 'researchgate' },
  { href: 'https://forum.radxa.com/u/swd543/activity', label: 'Radxa forum', icon: 'discourse' },
  { href: 'https://www.facebook.com/swappy.d.scientist', label: 'Facebook', icon: 'facebook' },
  { href: 'https://www.twitter.com/swapneeldatta8', label: 'Twitter', icon: 'twitter' },
  { href: 'https://www.instagram.com/swapneeldatta/', label: 'Instagram', icon: 'instagram' },
];

const otherSites = [
  {
    href: 'https://swd543.github.io/playground/',
    title: 'Playground',
    blurb: 'My other portfolio website — experiments, demos and projects.',
  },
  {
    href: 'https://pdf.bugaboxes.com',
    title: 'PDF tools',
    blurb: 'Free, private PDF tools — compress, merge, convert and sign. 100% client-side, your files never leave your device.',
  },
  {
    href: 'https://tools.bugaboxes.com',
    title: 'Browser tools',
    blurb: 'Guitar tuner, JSON/YAML formatter, regex checker, JWT decoder and more — everything runs on your device.',
  },
  {
    href: 'https://events.auranscape.co.uk/',
    title: 'Aura & Scape',
    blurb: 'Luxury event planning, decor and experiences in Edinburgh — weddings, private celebrations and corporate events.',
  },
];

// Inline SVG icons (no third-party CDN, no giant icon font)
function SocialIcon({ name }) {
  const paths = {
    github: 'M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z',
    linkedin: 'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zm1.78 13.02H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z',
    facebook: 'M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.51H7.08v-3.42h3.05V9.41c0-3.02 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.42h-2.8V24C19.61 23.09 24 18.1 24 12.07z',
    twitter: 'M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.46l8.6-9.83L0 1.15h7.6l5.24 6.93 6.06-6.93zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41z',
    instagram: 'M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.88 5.88 0 0 0-2.13 1.38A5.88 5.88 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.8.72 1.48 1.38 2.13a5.88 5.88 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.13-1.38 5.88 5.88 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.38-2.13A5.88 5.88 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 12 18.16 6.16 6.16 0 0 0 12 5.84zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z',
    researchgate: 'M19.586 0c-.818 0-1.508.19-2.073.565-.563.377-.97.936-1.213 1.68a3.193 3.193 0 0 0-.112.437 8.365 8.365 0 0 0-.078.53 9 9 0 0 0-.05.727c-.01.282-.013.621-.013 1.016a31.121 31.123 0 0 0 .014 1.017 9 9 0 0 0 .05.727 7.946 7.946 0 0 0 .077.53h-.005a3.334 3.334 0 0 0 .113.438c.245.743.65 1.303 1.214 1.68.565.376 1.256.564 2.075.564.8 0 1.536-.213 2.105-.603.57-.39.94-.916 1.175-1.65.076-.235.135-.558.177-.93a10.9 10.9 0 0 0 .043-1.207v-.82c0-.095-.047-.142-.14-.142h-3.064c-.094 0-.14.047-.14.141v.956c0 .094.046.14.14.14h1.666c.056 0 .084.03.084.086 0 .36 0 .62-.036.865-.038.244-.1.447-.147.606-.108.385-.348.664-.638.876-.29.212-.738.35-1.227.35-.545 0-.901-.15-1.21-.353-.306-.203-.517-.454-.67-.915a3.136 3.136 0 0 1-.147-.762 17.366 17.367 0 0 1-.034-.656c-.01-.26-.014-.572-.014-.939a26.401 26.403 0 0 1 .014-.938 15.821 15.822 0 0 1 .035-.656 3.19 3.19 0 0 1 .148-.76 1.89 1.89 0 0 1 .742-1.01c.344-.244.593-.352 1.137-.352.508 0 .815.096 1.144.303.33.207.528.492.764.925.047.094.111.118.198.07l1.044-.43c.075-.048.09-.115.042-.199a3.549 3.549 0 0 0-.466-.742 3 3 0 0 0-.679-.607 3.313 3.313 0 0 0-.903-.41A4.068 4.068 0 0 0 19.586 0zM8.217 5.836c-1.69 0-3.036.086-4.297.086-1.146 0-2.291 0-3.007-.029v.831l1.088.2c.744.144 1.174.488 1.174 2.264v11.288c0 1.777-.43 2.12-1.174 2.263l-1.088.2v.832c.773-.029 2.12-.086 3.465-.086 1.29 0 2.951.057 3.667.086v-.831l-1.49-.2c-.773-.115-1.174-.487-1.174-2.264v-4.784c.688.057 1.29.057 2.206.057 1.748 3.123 3.41 5.472 4.355 6.56.86 1.032 2.177 1.691 3.839 1.691.487 0 1.003-.086 1.318-.23v-.744c-1.031 0-2.063-.716-2.808-1.518-1.26-1.376-2.95-3.582-4.355-6.074 2.32-.545 4.04-2.722 4.04-4.9 0-3.208-2.492-4.698-5.758-4.698zm-.515 1.29c2.406 0 3.839 1.26 3.839 3.552 0 2.263-1.547 3.782-4.097 3.782-.974 0-1.404-.03-2.063-.086v-7.19c.66-.059 1.547-.059 2.32-.059z',
    discourse: 'M12.103 0C18.666 0 24 5.485 24 11.997c0 6.51-5.33 11.99-11.9 11.99L0 24V11.79C0 5.28 5.532 0 12.103 0zm.116 4.563c-2.593-.003-4.996 1.352-6.337 3.57-1.33 2.208-1.387 4.957-.148 7.22L4.4 19.61l4.794-1.074c2.745 1.225 5.965.676 8.136-1.39 2.17-2.054 2.86-5.228 1.737-7.997-1.135-2.778-3.84-4.59-6.84-4.585h-.008z',
  };
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true" focusable="false">
      <path d={paths[name]} />
    </svg>
  );
}

function App() {
  return (
    <div class={styles.App}>
      <div class={`${styles.header} ${styles.row}`}>
        <div class={styles.column}>
          <h1>Hi, I'm Swapneel Datta</h1>
          <p class={styles.tagline}>
            And I'm an experienced software engineer from the 21<sup>st</sup> century
          </p>
        </div>
        <img src={swap} alt="Portrait of Swapneel Datta" class={styles.portrait} />
      </div>

      <div class={styles.row}>
        <h3 class={styles.text}>
          I have a Master of Science from <a class={styles.inlineLink} href="https://www.clinicaldatascience.nl/Staff/swapneel-datta">Maastricht University</a> specializing in Artificial Intelligence.
          I also have a bachelor's degree in Electronics and Telecommunication from VIT Pune.
        </h3>
        <video
          src={kalmann}
          alt="A Kalman filter tracking demo, with uncertainty ellipses and measurements"
          aria-label="A Kalman filter tracking demo, with uncertainty ellipses and measurements"
          autoplay muted loop playsinline preload="metadata"
          class={styles.demo}
        />
      </div>

      <div class={`${styles.row} ${styles.reverseOnMobile}`}>
        <video
          src={ars}
          alt="A low budget robot simulator showing many interacting robot agents"
          aria-label="A low budget robot simulator showing many interacting robot agents"
          autoplay muted loop playsinline preload="metadata"
          class={styles.demo}
        />
        <h3 class={styles.text}>
          I have {yearsOfExperience}+ years of programming experience, in industries ranging from
          manufacturing, internet-of-things, medical imaging, robotics, payments and financial sectors.
        </h3>
      </div>

      <div class={`${styles.column} ${styles.centered}`}>
        <h2>Taming computers and computables since 2015</h2>
        <p class={styles.body}>
          Be it modernizing the web, making a high throughput backend server or a database or making
          reactive frontends for cross platform usage. I'm interested in taming anything and everything
          that computes, from microcontrollers to HPCs.
        </p>
        <p class={styles.body}>
          I love eeking out the last bit of performance from any hardware! Not a single clock cycle
          should go wasted. Sceptical? This page is built with Solidjs + Rust + webassembly. There's
          more where that came from.
        </p>
      </div>

      <div class={`${styles.column} ${styles.centered}`}>
        <h2>My other work</h2>
        <div class={styles.projects}>
          {otherSites.map((site) => (
            <a href={site.href} class={styles.projectCard} rel="noopener noreferrer" target="_blank">
              <h3>{site.title}</h3>
              <p>{site.blurb}</p>
            </a>
          ))}
        </div>
      </div>

      <footer class={styles.footer}>
        <h2>Find me on</h2>
        <div class={styles.social}>
          {socialLinks.map((link) => (
            <a
              href={link.href}
              aria-label={link.label}
              title={link.label}
              rel="noopener noreferrer"
              target="_blank"
            >
              <SocialIcon name={link.icon} />
            </a>
          ))}
        </div>
      </footer>
    </div>
  );
}

export default App;