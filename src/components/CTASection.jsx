import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Reveal from "./Reveal.jsx";
import { routes } from "../routes.js";

export default function CTASection() {
  return (
    <section className="cta-section section-pad" id="contact">
      <div className="container">
        <Reveal className="cta-panel">
          <div className="cta-deco" aria-hidden="true"><span /><span /><span /></div>
          <p className="eyebrow">06 / YOUR MOVE</p>
          <h2>
            READY TO MAKE
            <br />
            YOUR BRAND
            <br />
            <span>STAND OUT?</span>
          </h2>
          <div className="cta-bottom">
            <p>Let&apos;s turn your next big idea into something extraordinary.</p>
            <motion.div whileHover={{ scale: 1.035 }} whileTap={{ scale: 0.97 }}>
              <Link className="button button-dark" to={`${routes.contact}#contact`}>
                Start a conversation <ArrowUpRight size={17} />
              </Link>
            </motion.div>
          </div>
          <span className="cta-index">WEB DIVIDER<br />DIGITAL GROWTH, REIMAGINED.</span>
        </Reveal>
      </div>
    </section>
  );
}
