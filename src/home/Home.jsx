import { Link } from 'react-router-dom';
import LogoMark from '../brand/LogoMark';
import Header from '../meme-generator/components/Header';
import '../meme-generator/App.css';
import './Home.css';

const FEATURES = [
  {
    title: 'Instant templates',
    body: 'Browse live meme templates, search the set, or generate a random image in one tap.',
  },
  {
    title: 'Custom uploads',
    body: 'Drop a PNG, JPG, WEBP, or GIF anywhere on the generator and use it as your canvas.',
  },
  {
    title: 'Custom typography',
    body: 'Tune font size, fill, outline, uppercase, and optional middle captions with a live preview.',
  },
  {
    title: 'CORS-safe PNG export',
    body: 'Download, copy, or share a finished meme. Remote templates load through a CORS-safe image proxy.',
  },
];

const Home = () => {
  return (
    <div className="meme-app home-app">
      <Header />

      <main className="home-main">
        <section className="home-hero" aria-labelledby="home-heading">
          <div className="home-hero-copy">
            <p className="home-kicker">Sceiiya Studio</p>
            <h1 id="home-heading">Make a meme that looks finished.</h1>
            <p className="home-lede">
              A dark, focused studio for templates, custom images, and sharp
              captions. Start creating, then export a PNG without leaving the
              browser.
            </p>
            <div className="home-hero-actions">
              <Link to="/meme-generator" className="home-cta">
                Start Creating
              </Link>
              <a href="#features" className="home-secondary">
                See features
              </a>
            </div>
          </div>

          <div className="home-hero-mark" aria-hidden="true">
            <LogoMark className="home-hero-logo" />
            <p>Templates · Type · Export</p>
          </div>
        </section>

        <section id="features" className="home-features" aria-labelledby="features-heading">
          <div className="home-section-heading">
            <h2 id="features-heading">Everything you need to ship a meme</h2>
            <p>Four studio tools, one clean workflow.</p>
          </div>
          <ul className="home-feature-grid">
            {FEATURES.map((feature) => (
              <li key={feature.title} className="home-feature-card">
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="home-footer">
        <p>Sceiiya Studio · Meme Generator</p>
        <Link to="/meme-generator">Open the generator</Link>
      </footer>
    </div>
  );
};

export default Home;
