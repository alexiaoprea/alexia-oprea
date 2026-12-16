import Logo from '../Logo/Logo.jsx';
import './Header.css';

const NAV_LINKS = [
  { href: '#servizi', label: 'Servizi', hideOnMobile: false },
  { href: '#metodo', label: 'Metodo', hideOnMobile: true },
  { href: '#stack', label: 'Stack', hideOnMobile: true },
];

function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <a href="#" className="header-brand">
          <Logo size={24} className="header-logo" />
          <span>ALEXIA — WEB DEVELOPER</span>
        </a>

        <nav className="header-nav" aria-label="Navigazione principale">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`header-link${
                link.hideOnMobile ? ' header-link-desktop' : ''
              }`}
            >
              {link.label}
            </a>
          ))}
          <a href="#contatti" className="header-cta">
            Contatti →
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
