import { useEffect, useState } from 'react';
import { pieces } from './data/content.js';
import { encryptedBlog } from './data/blog.enc.js';
import Lightbox from './components/Lightbox.jsx';

const pages = [
  { id: 'home', label: 'Home' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'about', label: 'About' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
];

function useHashPage() {
  const get = () => {
    const h = window.location.hash.replace('#/', '').replace('#', '');
    return pages.some((p) => p.id === h) ? h : 'home';
  };
  const [page, setPage] = useState(get);
  useEffect(() => {
    const onChange = () => {
      setPage(get());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return page;
}

const VENMO_WEB = 'https://venmo.com/u/EPIC-NRG';
const VENMO_APP = 'venmo://paycharge?txn=pay&recipients=EPIC-NRG';

function openVenmo(event) {
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  if (!isMobile) return;
  event.preventDefault();
  const fallback = setTimeout(() => {
    window.location.href = VENMO_WEB;
  }, 1500);
  const cancel = () => clearTimeout(fallback);
  window.addEventListener('pagehide', cancel, { once: true });
  document.addEventListener('visibilitychange', cancel, { once: true });
  window.location.href = VENMO_APP;
}

const GMAIL_WEB = 'https://mail.google.com/mail/?view=cm&fs=1&to=ericnrgnash@gmail.com&su=Art%20inquiry';
const GMAIL_APP = 'googlegmail:///co?to=ericnrgnash@gmail.com&subject=Art%20inquiry';

function openGmail(event) {
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  if (!isMobile) return;
  event.preventDefault();
  const fallback = setTimeout(() => {
    window.location.href = GMAIL_WEB;
  }, 1500);
  const cancel = () => clearTimeout(fallback);
  window.addEventListener('pagehide', cancel, { once: true });
  document.addEventListener('visibilitychange', cancel, { once: true });
  window.location.href = GMAIL_APP;
}

function GmailIcon() {
  return (
    <svg className="contact-icon" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M6 40V14l18 13 18-13v26a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z" opacity="0" />
      <path fill="#4285F4" d="M42 40h-6V22l6-4.5z" />
      <path fill="#34A853" d="M6 40h6V22L6 17.5z" />
      <path fill="#FBBC04" d="M12 22V10.5L6 6v11.5z" />
      <path fill="#EA4335" d="M36 10.5V22L24 13 12 22V10.5L24 19z" transform="translate(0,-4)" />
      <path fill="#C5221F" d="M42 6l-6 4.5V22l6-4.5z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg className="contact-icon" viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id="ig-grad" x1="0" y1="48" x2="48" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FEDA75" /><stop offset=".35" stopColor="#FA7E1E" />
          <stop offset=".65" stopColor="#D62976" /><stop offset="1" stopColor="#4F5BD5" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="40" height="40" rx="11" fill="url(#ig-grad)" />
      <circle cx="24" cy="24" r="9" fill="none" stroke="#fff" strokeWidth="3.5" />
      <circle cx="36" cy="12" r="2.6" fill="#fff" />
    </svg>
  );
}

function VenmoIcon() {
  return (
    <svg className="contact-icon" viewBox="0 0 48 48" aria-hidden="true">
      <rect x="4" y="4" width="40" height="40" rx="10" fill="#008CFF" />
      <path fill="#fff" d="M35.5 14.5c.8 1.6 1.2 3.2 1.2 5.2 0 7.6-6.5 17.4-9.8 23.3H16.4L12.6 13.6l10.4-1 2 19.4c1.7-2.9 5-9.3 5-13.7 0-2-.3-3.4-.9-4.6z" transform="scale(.92) translate(2,0)" />
    </svg>
  );
}

function Header({ page }) {
  return (
    <header className="site-header">
      <a className="brand" href="#/home">
        ERIC SIMMONS
      </a>
      <nav>
        {pages.map((p) => (
          <a key={p.id} href={`#/${p.id}`} className={page === p.id ? 'active' : ''}>
            {p.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <p className="footer-name">ERIC SIMMONS</p>
      <p>Mirrored realities. Nashville, Tennessee.</p>
      <p className="footer-links">
        <a href="https://instagram.com/epic.nrg" target="_blank" rel="noreferrer">
          Instagram @epic.nrg
        </a>
        <span aria-hidden="true">·</span>
        <a href={VENMO_WEB} onClick={openVenmo} target="_blank" rel="noreferrer">
          Venmo epic-nrg
        </a>
      </p>
    </footer>
  );
}

function Home({ onOpenPiece }) {
  return (
    <main>
      <section className="hero">
        <img src="assets/train-yard.jpg" alt="Train yard photograph mirrored into a symmetrical cityscape" />
        <div className="hero-overlay">
          <p className="eyebrow">Nashville · Mirrored Photography</p>
          <h1>ERIC SIMMONS</h1>
          <p className="hero-line">Mirrored realities.</p>
          <div className="hero-actions">
            <a className="button gold" href="#/gallery">View the gallery</a>
            <a className="button ghost" href="#/about">Meet the artist</a>
          </div>
        </div>
      </section>

      <section className="section intro">
        <p className="eyebrow">The work</p>
        <h2>Real photographs, mirrored into new realities</h2>
        <p>
          Train yards, city lights, forests, an eclipse sky — each piece starts as a real
          photograph, then mirrors into something symmetrical, strange, and new. Always pictured
          big, on canvas. Never as little prints.
        </p>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Selected pieces</h2>
          <a href="#/gallery">Full gallery →</a>
        </div>
        <div className="grid three">
          {pieces.slice(0, 3).map((piece) => (
            <PieceCard key={piece.slug} piece={piece} onOpen={onOpenPiece} />
          ))}
        </div>
      </section>

      <section className="section booth">
        <img src="assets/booth.jpg" alt="Eric Simmons booth with ten canvases at New Heights Brewing" />
        <div>
          <p className="eyebrow">First show in years</p>
          <h2>Ten canvases, one Mustang, zero glitter</h2>
          <p>
            The full collection, hung together — a little kaleidoscope cave built in a brewery.
            Read what the night taught me about rooms, prices, and where this work belongs next.
          </p>
          <a className="button ghost" href="#/blog">Read the blog</a>
        </div>
      </section>
    </main>
  );
}

function PieceCard({ piece, onOpen }) {
  return (
    <article className="piece-card">
      <button
        type="button"
        className="piece-frame piece-open"
        onClick={() => onOpen(piece.slug)}
        aria-label={`View ${piece.title} full screen`}
      >
        <img src={piece.image} alt={`${piece.title} — ${piece.subject}`} loading="lazy" />
        <span className="piece-zoom-hint" aria-hidden="true">Tap to enlarge</span>
      </button>
      <h3>{piece.title}</h3>
      <p className="piece-subject">{piece.subject}</p>
      <p>{piece.note}</p>
      <p className="piece-meta">
        Limited signed edition · Canvas, 32″ × 22.5″ · <strong>$300</strong>
      </p>
    </article>
  );
}

function Gallery({ onOpenPiece }) {
  return (
    <main className="page">
      <p className="eyebrow">Gallery</p>
      <h1 className="page-title">Mirrored realities</h1>
      <p className="lede">
        Each canvas is a limited, signed and numbered edition. Artist-supervised archival print
        on canvas. Original photograph by the artist, digitally mirrored — process disclosed.
        Additional sizes available on request, including large-format for lobbies and offices.
        Pricing on inquiry.
      </p>
      <div className="grid two">
        {pieces.map((piece) => (
          <PieceCard key={piece.slug} piece={piece} onOpen={onOpenPiece} />
        ))}
      </div>
      <p className="note">
        The full ten-canvas collection. For availability, commissions, or licensing, reach out
        on the contact page.
      </p>
    </main>
  );
}

function About() {
  return (
    <main className="page about">
      <div className="about-grid">
        <div className="portrait-frame">
          <img src="assets/portrait.jpg" alt="Portrait of Eric Simmons wearing glasses" />
        </div>
        <div>
          <p className="eyebrow">About the artist</p>
          <h1 className="page-title tall">ERIC SIMMONS</h1>
          <p className="hero-line small">Mirrored realities.</p>
          <p>
            My father was a Disney animator. He brought Photoshop into our house when I was 13,
            and I have been self-taught in Photoshop and photography ever since — along with just
            about every other form of art I could get my hands on, from digital work to painting.
          </p>
          <p>
            These pieces start as real photographs — subway rides, city lights, forests, an eclipse
            sky — then I mirror them in on themselves until they become something symmetrical,
            strange, and new. I always pictured them big, on canvas, not as little prints.
          </p>
          <p>
            By day I am a software engineer. The rest of the time, I am this. A complex,
            left-brained and right-brained individual — logic on one side, kaleidoscopes on the
            other — and somehow both halves keep ending up in the work. Based in the Nashville,
            Tennessee area.
          </p>
        </div>
      </div>
    </main>
  );
}

// Blog posts are encrypted (AES-256-GCM, PBKDF2-SHA256 key derivation) before
// they ever reach this repo, so the public source only contains ciphertext.
// Decryption happens here in the browser; the passphrase is never stored.
function base64ToBytes(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

async function decryptPosts(passphrase) {
  const normalized = passphrase.trim().toLowerCase().replace(/\s+/g, ' ');
  // Accept the ou/oo spelling variants of the name either way.
  const candidates = [
    normalized,
    normalized.replace('leeloo', 'leelou'),
    normalized.replace('leelou', 'leeloo'),
  ].filter((v, i, a) => a.indexOf(v) === i);
  let lastError;
  for (const candidate of candidates) {
    try {
      return await decryptWith(candidate);
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

async function decryptWith(normalized) {
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(normalized),
    'PBKDF2',
    false,
    ['deriveKey'],
  );
  const key = await crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: base64ToBytes(encryptedBlog.salt),
      iterations: encryptedBlog.iterations,
      hash: 'SHA-256',
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt'],
  );
  const plaintext = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: base64ToBytes(encryptedBlog.iv) },
    key,
    base64ToBytes(encryptedBlog.ciphertext),
  );
  return JSON.parse(new TextDecoder().decode(plaintext));
}

function BlogGate({ onUnlock }) {
  const [value, setValue] = useState('');
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const posts = await decryptPosts(value);
      onUnlock(posts);
    } catch {
      setError(true);
      setValue('');
    } finally {
      setBusy(false);
    }
  };
  return (
    <main className="page narrow blog-gate">
      <p className="eyebrow">Blog</p>
      <h1 className="page-title">Notes from both brains</h1>
      <p className="lede">
        This corner of the site is passphrase-only — and actually encrypted, not just hidden.
        If Eric gave you the passphrase, enter it below.
      </p>
      <form className="gate-form" onSubmit={submit}>
        <label>
          Passphrase
          <input
            type={show ? 'text' : 'password'}
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck="false"
            autoFocus
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setError(false);
            }}
            placeholder="Passphrase"
            aria-label="Blog passphrase"
          />
        </label>
        <button className="button ghost" type="button" onClick={() => setShow(!show)}>
          {show ? 'Hide passphrase' : 'Show passphrase'}
        </button>
        <button className="button gold" type="submit" disabled={busy}>
          {busy ? 'Decrypting…' : 'Enter'}
        </button>
        {error && (
          <p className="gate-error" role="alert">
            That's not it — try again.
          </p>
        )}
      </form>
    </main>
  );
}

function Blog() {
  const [posts, setPosts] = useState(null);
  const [open, setOpen] = useState(null);
  if (!posts) {
    return (
      <BlogGate
        onUnlock={(decrypted) => {
          setPosts(decrypted);
          setOpen(decrypted[0]?.slug ?? null);
        }}
      />
    );
  }
  return (
    <main className="page narrow">
      <p className="eyebrow">Blog</p>
      <h1 className="page-title">Notes from both brains</h1>
      <p className="lede">
        Process, shows, and the engineer / artist life — written as it happens.
      </p>
      {posts.map((post) => (
        <article key={post.slug} className="post">
          <p className="post-date">{post.date}</p>
          <h2>{post.title}</h2>
          <p className="post-excerpt">{post.excerpt}</p>
          {open === post.slug ? (
            <div className="post-body">
              {post.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
              <p>{post.signoff}</p>
            </div>
          ) : (
            <button className="button ghost" onClick={() => setOpen(post.slug)}>
              Read post
            </button>
          )}
        </article>
      ))}
    </main>
  );
}

function Contact() {
  return (
    <main className="page narrow">
      <p className="eyebrow">Contact</p>
      <h1 className="page-title">Commissions &amp; inquiries</h1>
      <p className="lede">
        Interested in a canvas, a commission, licensing for a hotel or office, or a show
        invitation? Reach out — I read everything.
      </p>
      <div className="contact-cards">
        <a className="contact-card" href={GMAIL_WEB} onClick={openGmail} target="_blank" rel="noreferrer">
          <GmailIcon />
          <span className="contact-label">Email</span>
          <strong>ericnrgnash@gmail.com</strong>
        </a>
        <a className="contact-card" href="https://instagram.com/epic.nrg" target="_blank" rel="noreferrer">
          <InstagramIcon />
          <span className="contact-label">Instagram</span>
          <strong>@epic.nrg</strong>
        </a>
        <a className="contact-card" href={VENMO_WEB} onClick={openVenmo} target="_blank" rel="noreferrer">
          <VenmoIcon />
          <span className="contact-label">Venmo</span>
          <strong>epic-nrg</strong>
        </a>
      </div>
      <p className="note">
        For purchases, commissions, and licensing, email is best. For a quick hello, Instagram
        DM works too.
      </p>
    </main>
  );
}

export default function App() {
  const page = useHashPage();
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const openPiece = (slug) => {
    const i = pieces.findIndex((piece) => piece.slug === slug);
    if (i >= 0) setLightboxIndex(i);
  };
  return (
    <div className="app">
      <Header page={page} />
      {page === 'home' && <Home onOpenPiece={openPiece} />}
      {page === 'gallery' && <Gallery onOpenPiece={openPiece} />}
      {page === 'about' && <About />}
      {page === 'blog' && <Blog />}
      {page === 'contact' && <Contact />}
      <Footer />
      {lightboxIndex !== null && (
        <Lightbox
          pieces={pieces}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  );
}
