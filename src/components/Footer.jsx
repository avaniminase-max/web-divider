import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { pageLinks, routes } from "../routes.js";
import { Wordmark } from "./Navbar.jsx";

const serviceLinks = [
  "Social media marketing",
  "Search engine optimisation",
  "Website design & development",
  "Performance marketing",
  "Branding & creative design",
  "Content creation & strategy",
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Wordmark />
            <p>Where creativity meets digital growth. Helping ambitious brands find their place in a crowded digital world.</p>
            <Link className="footer-contact-link" to={`${routes.contact}#contact`}>
              Have a project in mind? <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="footer-links">
            <div className="footer-column">
              <p className="footer-label">EXPLORE</p>
              {pageLinks.map(({ label, to }) => <Link key={label} to={to}>{label}</Link>)}
            </div>
            <div className="footer-column footer-service-column">
              <p className="footer-label">WHAT WE DO</p>
              {serviceLinks.map((label) => <Link key={label} to={`${routes.services}#services`}>{label}</Link>)}
            </div>
            <div className="footer-column footer-connect">
              <p className="footer-label">SAY HELLO</p>
              <span className="footer-placeholder">Email details coming soon</span>
              <p className="footer-label footer-social-label">FOLLOW ALONG</p>
              <span className="footer-placeholder">Social links coming soon</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} WEB DIVIDER. ALL RIGHTS RESERVED.</span>
          <span>MADE TO MAKE A DIFFERENCE <span className="footer-heart">✳</span></span>
          <Link to={routes.home}>BACK TO TOP ↑</Link>
        </div>
      </div>
    </footer>
  );
}
