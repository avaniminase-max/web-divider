import { ArrowDown, ArrowUpRight, MoveUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { routes } from "../routes.js";

const orbitLabels = ["STRATEGY", "CREATIVITY", "GROWTH"];

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-grid container">
        <div className="hero-copy">
          <motion.p
            className="eyebrow hero-eyebrow"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <span className="live-dot" /> INDEPENDENT DIGITAL AGENCY
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            WE DON&apos;T JUST
            <br />
            BUILD BRANDS.
            <br />
            <span className="hero-last-line">
              WE MAKE THEM
              <br className="mobile-break" /> <em>UNMISSABLE.</em>
            </span>
          </motion.h1>
          <motion.div
            className="hero-bottom"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.38 }}
          >
            <p className="hero-description">
              We help ambitious businesses stand out, connect with the right audience and grow through creative digital marketing.
            </p>
            <div className="hero-actions">
              <Link className="button button-lime" to={`${routes.services}#services`}>
                Explore our services <ArrowUpRight size={16} />
              </Link>
              <Link className="text-link" to={`${routes.contact}#contact`}>
                Let&apos;s work together <MoveUpRight size={15} />
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hero-art"
          aria-label="Abstract geometric composition representing digital growth"
          role="img"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="art-grid" />
          <div className="orbit orbit-outer">
            <span className="orbit-marker marker-top" />
            <span className="orbit-marker marker-bottom" />
          </div>
          <div className="orbit orbit-inner" />
          <div className="hero-core">
            <div className="core-inner">
              <div className="core-divider" />
              <div className="core-flare" />
            </div>
          </div>
          <div className="art-pill pill-top">
            <span className="pill-icon"><MoveUpRight size={14} /></span>
            <span>MAKE YOUR<br />NEXT MOVE</span>
          </div>
          <div className="art-pill pill-bottom">
            <span className="pill-live" />
            YOUR BRAND, IN MOTION
          </div>
          <div className="art-index">WD—001</div>
          <div className="orbit-caption">
            {orbitLabels.map((label, index) => <span key={label} style={{ "--orbit-index": index }}>{label}</span>)}
          </div>
          <div className="art-cross cross-one">+</div>
          <div className="art-cross cross-two">+</div>
        </motion.div>
      </div>
      <a className="scroll-cue container" href="#about" aria-label="Scroll to introduction">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={14} />
        <span className="scroll-line" />
      </a>
    </section>
  );
}
