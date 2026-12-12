import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { routes } from "../routes.js";

const projects = [
  { number: "01", category: "BRAND IDENTITY", name: "A little more\nout there.", style: "project-one", symbol: "S", label: "CONCEPT / 01" },
  { number: "02", category: "WEBSITE DESIGN", name: "Made for\nthe next.", style: "project-two", symbol: "N", label: "CONCEPT / 02" },
  { number: "03", category: "SOCIAL CAMPAIGN", name: "Color outside\nthe scroll.", style: "project-three", symbol: "!", label: "CONCEPT / 03" },
  { number: "04", category: "DIGITAL STRATEGY", name: "A clearer\nway forward.", style: "project-four", symbol: "→", label: "CONCEPT / 04" },
];

function ProjectArtwork({ project }) {
  return (
    <div className={`project-art ${project.style}`} aria-label={`${project.category} conceptual project artwork`}>
      <div className="project-art-grid" />
      <span className="project-art-label">{project.label}</span>
      <span className="project-symbol">{project.symbol}</span>
      <span className="project-art-caption">WEB DIVIDER — CONCEPT STUDY</span>
      {project.style === "project-two" && <div className="project-window"><span /><span /><span /><div className="window-content">FIND<br />YOUR<br /><b>NEXT.</b></div></div>}
      {project.style === "project-three" && <div className="project-sticker">NOT<br />ANOTHER<br />AD.</div>}
      {project.style === "project-four" && <div className="project-route"><i /><i /><i /><i /></div>}
    </div>
  );
}

export default function WorkPreview() {
  return (
    <section className="work-section section-pad" id="work">
      <div className="container">
        <Reveal>
          <SectionHeading eyebrow="04 / SELECTED DIRECTIONS" description="A glimpse at the ideas we like to explore. These concept studies are not client work.">
            IDEAS INTO
            <br className="desktop-break" /> IMPACT.
          </SectionHeading>
        </Reveal>
        <div className="work-grid">
          {projects.map((project, index) => (
            <Reveal className={`project-card${index % 2 ? " project-card-offset" : ""}`} delay={index * 0.06} key={project.number}>
              <Link className="project-link" to={`${routes.work}#work`} aria-label={`Explore ${project.category.toLowerCase()} concept`}>
                <ProjectArtwork project={project} />
                <div className="project-info">
                  <div>
                    <span className="project-category">{project.category} <span>· CONCEPT</span></span>
                    <h3>{project.name.split("\n").map((line) => <span key={line}>{line}<br /></span>)}</h3>
                  </div>
                  <span className="project-open"><ArrowUpRight size={18} /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal className="work-footer">
          <span>ALL WORK SHOWN IS CONCEPTUAL</span>
          <Link className="button button-outline" to={`${routes.work}#work`}>
            Explore our work <ArrowUpRight size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
