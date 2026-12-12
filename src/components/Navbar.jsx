import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { pageLinks, routes } from "../routes.js";

function Wordmark({ compact = false }) {
  return (
    <Link className={`wordmark${compact ? " wordmark-compact" : ""}`} to={routes.home} aria-label="Web Divider home">
      <span className="wordmark-symbol" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="wordmark-type">
        WEB<span>DIVIDER</span>
      </span>
    </Link>
  );
}

export { Wordmark };

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="nav-shell container" aria-label="Main navigation">
        <Wordmark />
        <div className="desktop-nav">
          {pageLinks.map(({ label, to }) => (
            <Link className="nav-link" key={label} to={to}>
              {label}
            </Link>
          ))}
          <Link className="button button-lime button-nav" to={`${routes.contact}#contact`}>
            Let&apos;s Talk <ArrowUpRight size={15} strokeWidth={2} />
          </Link>
        </div>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>
      <div
        className={`mobile-nav${menuOpen ? " mobile-nav-open" : ""}`}
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        {pageLinks.map(({ label, to }, index) => (
          <Link
            className="mobile-nav-link"
            key={label}
            to={to}
            onClick={() => setMenuOpen(false)}
            style={{ "--link-index": index }}
          >
            <span>0{index + 1}</span>
            {label}
            <ArrowUpRight size={17} />
          </Link>
        ))}
        <Link className="button button-lime mobile-nav-cta" to={`${routes.contact}#contact`} onClick={() => setMenuOpen(false)}>
          Let&apos;s Talk <ArrowUpRight size={16} />
        </Link>
      </div>
    </header>
  );
}
