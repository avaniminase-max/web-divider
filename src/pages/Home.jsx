import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import BrandIntro from "../components/BrandIntro.jsx";
import ServicesPreview from "../components/ServicesPreview.jsx";
import WhyWebDivider from "../components/WhyWebDivider.jsx";
import WorkPreview from "../components/WorkPreview.jsx";
import Process from "../components/Process.jsx";
import CTASection from "../components/CTASection.jsx";
import Footer from "../components/Footer.jsx";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BrandIntro />
        <ServicesPreview />
        <WhyWebDivider />
        <WorkPreview />
        <Process />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
