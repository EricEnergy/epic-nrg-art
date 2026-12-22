import { useEffect, useState } from 'react';
import { pieces } from './data/content.js';
import { encryptedBlog } from './data/blog.enc.js';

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
      <p>Photographs, folded. Nashville, Tennessee.</p>
      <p className="footer-links">
        <a href="https://instagram.com/epic.nrg" target="_blank" rel="noreferrer">
          Instagram @epic.nrg
        </a>
        <span aria-hidden="true">·</span>
        <span>Venmo epic-nrg</span>
      </p>
    </footer>
  );
}

function Home() {
  return (
    <main>
      <section className="hero">
        <img src="assets/train-yard.jpg" alt="Train yard photograph folded into a symmetrical cityscape" />
        <div className="hero-overlay">
          <p className="eyebrow">Nashville · Mirrored Photography</p>
          <h1>ERIC SIMMONS</h1>
          <p className="hero-line">Photographs, folded.</p>
          <div className="hero-actions">
            <a className="button gold" href="#/gallery">View the gallery</a>
            <a className="button ghost" href="#/about">Meet the artist</a>
          </div>
        </div>
      </section>

      <section className="section intro">
        <p className="eyebrow">The work</p>
        <h2>Real photographs, folded in on themselves</h2>
        <p>
          Train yards, city lights, forests, an eclipse sky — each piece starts as a real
          photograph, then folds into something symmetrical, strange, and new. Always pictured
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
            <PieceCard key={piece.slug} piece={piece} />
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

function PieceCard({ piece }) {
  return (
    <article className="piece-card">
      <div className="piece-frame">
        <img src={piece.image} alt={`${piece.title} — ${piece.subject}`} loading="lazy" />
      </div>
      <h3>{piece.title}</h3>
      <p className="piece-subject">{piece.subject}</p>
      <p>{piece.note}</p>
      <p className="piece-meta">
        Limited signed edition · Canvas, approx. 30″ × 16″ · <strong>$300</strong>
      </p>
    </article>
  );
}

function Gallery() {
  return (
    <main className="page">
      <p className="eyebrow">Gallery</p>
      <h1 className="page-title">Photographs, folded</h1>
      <p className="lede">
        Each canvas is a limited, signed and numbered edition. Artist-supervised archival print
        on canvas. Original photograph by the artist, digitally folded — process disclosed.
      </p>
      <div className="grid two">
        {pieces.map((piece) => (
          <PieceCard key={piece.slug} piece={piece} />
        ))}
      </div>
      <p className="note">
        More pieces from the ten-canvas collection are being photographed for the site. For
        availability, commissions, or licensing, reach out on the contact page.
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
          <p className="hero-line small">Photographs, folded.</p>
          <p>
            My father was a Disney animator. He brought Photoshop into our house when I was 13,
            and I have been self-taught in Photoshop and photography ever since — along with just
            about every other form of art I could get my hands on, from digital work to painting.
          </p>
          <p>
            These pieces start as real photographs — train yards, city lights, forests, an eclipse
            sky — then I fold them in on themselves until they become something symmetrical,
            strange, and new. I always pictured them big, on canvas, not as little prints.
          </p>
          <p>
            By day I am a software engineer. The rest of the time, I am this. A complex,
            left-brained and right-brained individual — logic on one side, kaleidoscopes on the
            other — and somehow both halves keep ending up in the work.
          </p>
          <ul className="facts">
            <li>Son of a Disney animator — Photoshop landed in his house at age 13 and never left</li>
            <li>Self-taught in Photoshop, photography, digital art, and painting</li>
            <li>Software engineer by day, artist the rest of the time</li>
            <li>Complex, left-brained and right-brained</li>
            <li>Based in the Nashville, Tennessee area</li>
          </ul>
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
  const [sent, setSent] = useState(false);
  return (
    <main className="page narrow">
      <p className="eyebrow">Contact</p>
      <h1 className="page-title">Commissions &amp; inquiries</h1>
      <p className="lede">
        Interested in a canvas, a commission, licensing for a hotel or office, or a show
        invitation? Reach out — I read everything.
      </p>
      <div className="contact-cards">
        <a className="contact-card" href="https://instagram.com/epic.nrg" target="_blank" rel="noreferrer">
          <span className="contact-label">Instagram</span>
          <strong>@epic.nrg</strong>
        </a>
        <div className="contact-card">
          <span className="contact-label">Venmo</span>
          <strong>epic-nrg</strong>
        </div>
      </div>
      {sent ? (
        <p className="note">Thanks — your note is noted. For the fastest reply, DM @epic.nrg on Instagram.</p>
      ) : (
        <form
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <label>
            Name
            <input required name="name" autoComplete="name" />
          </label>
          <label>
            Email
            <input required type="email" name="email" autoComplete="email" />
          </label>
          <label>
            What are you interested in?
            <select name="interest" defaultValue="A canvas">
              <option>A canvas</option>
              <option>A commission</option>
              <option>Licensing / hotel or corporate art</option>
              <option>A show or exhibition</option>
              <option>Something else</option>
            </select>
          </label>
          <label>
            Message
            <textarea required name="message" rows="6" />
          </label>
          <button className="button gold" type="submit">Send inquiry</button>
          <p className="form-note">
            Form is a front-end placeholder until email handling is wired up — Instagram DM is
            fastest for now.
          </p>
        </form>
      )}
    </main>
  );
}

export default function App() {
  const page = useHashPage();
  return (
    <div className="app">
      <Header page={page} />
      {page === 'home' && <Home />}
      {page === 'gallery' && <Gallery />}
      {page === 'about' && <About />}
      {page === 'blog' && <Blog />}
      {page === 'contact' && <Contact />}
      <Footer />
    </div>
  );
}
