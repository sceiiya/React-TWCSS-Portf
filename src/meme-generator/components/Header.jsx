import { Link } from 'react-router-dom';
import sample from '../assets/images/Meme-Faces-PNG.png';

const Header = () => {
  return (
    <header className="meme-header">
      <div className="meme-header-brand">
        <a
          href="https://www.pngmart.com/image/514243"
          className="meme-logo-link"
          target="_blank"
          rel="noreferrer"
        >
          <img src={sample} alt="Meme faces logo" className="meme-logo" />
        </a>
        <div>
          <p className="meme-kicker">Mini React Project</p>
          <h1>Meme Generator</h1>
        </div>
      </div>
      <nav className="meme-nav" aria-label="Mini projects">
        <Link to="/meme-generator" className="is-active">
          Memes
        </Link>
        <Link to="/scoreboard">Scoreboard</Link>
        <Link to="/scoreboard2">Scoreboard 2</Link>
      </nav>
    </header>
  );
};

export default Header;
