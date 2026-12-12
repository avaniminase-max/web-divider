import { ArrowUpRight, Crosshair, Lightbulb, Radar, RefreshCw, SlidersHorizontal } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

const values = [
  { number: "01", name: "Creative thinking", text: "Fresh perspectives to help your brand take a less expected path.", icon: Lightbulb },
  { number: "02", name: "Strategic execution", text: "Clear intent behind every idea, with the details to bring it to life.", icon: Crosshair },
  { number: "03", name: "Data-informed decisions", text: "Use relevant signals to learn what resonates and where to focus.", icon: SlidersHorizontal },
  { number: "04", name: "Audience-first approach", text: "Start with the people you want to reach, and make their needs matter.", icon: Radar },
  { number: "05", name: "Consistent improvement", text: "Keep looking, learning and refining as your business moves forward.", icon: RefreshCw },
];

export default function WhyWebDivider() {
  return (
    <section className="why-section section-pad">
      <div className="container why-layout">
        <div className="why-heading-column">
          <Reveal>
            <SectionHeading eyebrow="03 / HOW WE THINK" light>
              WHY SETTLE
              <br /> FOR ORDINARY?
            </SectionHeading>
          </Reveal>
          <Reveal className="why-note" delay={0.1}>
            <p>Good work comes from good questions. We bring curiosity, clarity and care to every challenge.</p>
            <span className="why-stamp"><span>THE<br />DIVIDER<br />DIFFERENCE</span><ArrowUpRight size={16} /></span>
          </Reveal>
        </div>
        <div className="values-list">
          {values.map(({ number, name, text, icon: Icon }, index) => (
            <Reveal className="value-row" delay={index * 0.04} key={number}>
              <span className="value-number">{number}</span>
              <div className="value-copy">
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
              <Icon className="value-icon" size={21} strokeWidth={1.35} aria-hidden="true" />
              <span className="value-arrow"><ArrowUpRight size={17} /></span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
