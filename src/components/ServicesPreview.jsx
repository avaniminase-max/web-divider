import { ArrowUpRight, BarChart3, Clapperboard, Code2, Megaphone, Search, Shapes } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { routes } from "../routes.js";

const services = [
  {
    number: "01",
    title: "Social media\nmarketing",
    description: "Build a more meaningful presence and turn the right attention into real connection.",
    icon: Megaphone,
    tag: "BE SEEN",
    visual: "social",
  },
  {
    number: "02",
    title: "Search engine\noptimisation",
    description: "Help the people looking for you find you, with a smarter search strategy.",
    icon: Search,
    tag: "BE FOUND",
    visual: "search",
  },
  {
    number: "03",
    title: "Website design\n& development",
    description: "Create a distinctive digital home that makes every visit count.",
    icon: Code2,
    tag: "BE REMEMBERED",
    visual: "website",
  },
  {
    number: "04",
    title: "Performance\nmarketing",
    description: "Put thoughtful, targeted campaigns to work across the channels that matter.",
    icon: BarChart3,
    tag: "BE EFFECTIVE",
    visual: "performance",
  },
  {
    number: "05",
    title: "Branding &\ncreative design",
    description: "Shape a clear identity that feels unmistakably and consistently yours.",
    icon: Shapes,
    tag: "BE DISTINCT",
    visual: "branding",
  },
  {
    number: "06",
    title: "Content creation\n& strategy",
    description: "Find the stories worth telling and give them a thoughtful place to land.",
    icon: Clapperboard,
    tag: "BE HEARD",
    visual: "content",
  },
];

function ServiceArtwork({ kind, Icon }) {
  return (
    <div className={`service-art service-art-${kind}`} aria-hidden="true">
      <div className="service-art-shape shape-a" />
      <div className="service-art-shape shape-b" />
      <div className="service-art-shape shape-c" />
      <div className="service-art-core"><Icon size={20} strokeWidth={1.5} /></div>
      <span className="service-art-label">{kind === "website" ? "WEB / 01" : "WD / 0" + (services.findIndex((item) => item.visual === kind) + 1)}</span>
    </div>
  );
}

export default function ServicesPreview() {
  return (
    <section className="services-section section-pad" id="services">
      <div className="container">
        <Reveal>
          <SectionHeading eyebrow="02 / WHAT WE DO" description="Thoughtful ideas, made real across the places your audience lives online.">
            WHAT WE BRING
            <br className="desktop-break" /> TO THE TABLE.
          </SectionHeading>
        </Reveal>
        <div className="services-grid">
          {services.map(({ number, title, description, icon: Icon, tag, visual }, index) => (
            <Reveal className={`service-card service-card-${index + 1}`} delay={(index % 3) * 0.07} key={number}>
              <div className="service-card-top">
                <span className="service-number">{number} / 06</span>
                <span className="service-tag">{tag}</span>
              </div>
              <ServiceArtwork kind={visual} Icon={Icon} />
              <div className="service-card-copy">
                <h3>{title.split("\n").map((line, i) => <span key={line}>{i > 0 && <br />}{line}</span>)}</h3>
                <p>{description}</p>
                <Link className="service-link" to={`${routes.services}#services`}>
                  Explore service <ArrowUpRight size={15} />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="services-footer">
          <p>One focused team. A whole lot of possibility.</p>
          <Link className="button button-outline" to={`${routes.services}#services`}>
            Explore all services <ArrowUpRight size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
