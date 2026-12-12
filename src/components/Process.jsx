import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const steps = [
  { number: "01", name: "Discover", text: "Understand your business, your audience and what success means to you.", mark: "?" },
  { number: "02", name: "Strategize", text: "Develop a considered digital strategy shaped around your goals.", mark: "↗" },
  { number: "03", name: "Create", text: "Design, develop and bring the strategy into the world.", mark: "✳" },
  { number: "04", name: "Grow", text: "Monitor what matters, learn from it and keep improving.", mark: "↑" },
];

export default function Process() {
  return (
    <section className="process-section section-pad" id="process">
      <div className="container">
        <Reveal>
          <SectionHeading eyebrow="05 / THE WAY WE WORK">
            FROM FIRST IDEA
            <br className="desktop-break" /> TO DIGITAL IMPACT.
          </SectionHeading>
        </Reveal>
        <div className="process-track">
          <div className="process-rule" />
          {steps.map(({ number, name, text, mark }, index) => (
            <Reveal className="process-step" delay={index * 0.08} key={number}>
              <div className="process-node">
                <span>{mark}</span>
              </div>
              <p className="process-number">STEP {number}</p>
              <h3>{name}</h3>
              <p className="process-description">{text}</p>
              {index < steps.length - 1 && <ArrowUpRight className="process-arrow" size={16} aria-hidden="true" />}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
