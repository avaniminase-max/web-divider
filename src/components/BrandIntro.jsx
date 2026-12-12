import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "./Reveal.jsx";
import { routes } from "../routes.js";

export default function BrandIntro() {
  return (
    <section className="intro-section section-pad" id="about">
      <div className="container intro-layout">
        <Reveal className="intro-side">
          <p className="eyebrow">01 / THE DIVIDER EFFECT</p>
          <span className="intro-mark" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <p className="intro-aside">A little different<br />makes a big difference.</p>
        </Reveal>
        <Reveal className="intro-content" delay={0.1}>
          <h2>
            THE DIGITAL WORLD
            <br />
            IS CROWDED.
            <br />
            YOUR BRAND
            <br />
            <span>SHOULDN&apos;T BLEND IN.</span>
          </h2>
          <div className="intro-bottom">
            <p>
              Attention is earned, not given. We bring sharp thinking and original creative together to help your brand find its voice, show up with purpose and make a lasting connection.
            </p>
            <Link className="circle-link" to={`${routes.about}#about`} aria-label="Learn about Web Divider">
              <ArrowUpRight size={20} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
