import { Link, NavLink } from 'react-router-dom';
import LogoMark from '../../brand/LogoMark';

const Header = () => {
  return (
    <header className="meme-header">
      <div className="meme-header-brand">
        <Link to="/" className="meme-logo-link" aria-label="Sceiiya Studio home">
          <LogoMark className="meme-logo" />
        </Link>
        <div className="meme-header-copy">
          <p className="meme-kicker">Sceiiya Studio</p>
          <p className="meme-header-title">Meme Generator</p>
        </div>
      </div>
      <nav className="meme-nav" aria-label="Primary">
        <NavLink to="/" end className={({ isActive }) => (isActive ? 'is-active' : undefined)}>
          Home
        </NavLink>
        <NavLink
          to="/meme-generator"
          className={({ isActive }) => (isActive ? 'is-active' : undefined)}
        >
          Memes
        </NavLink>
        <NavLink
          to="/scoreboard"
          className={({ isActive }) => (isActive ? 'is-active' : undefined)}
        >
          Scoreboard
        </NavLink>
        <NavLink
          to="/scoreboard2"
          className={({ isActive }) => (isActive ? 'is-active' : undefined)}
        >
          Scoreboard 2
        </NavLink>
      </nav>
    </header>
  );
};

export default Header;
