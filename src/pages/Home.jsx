import Hero from "../components/home/Hero";
import BrandStats from "../components/home/BrandStats";
import AboutPreview from "../components/home/AboutPreview";
import Categories from "../components/home/Categories";
import Products from "../components/home/Products";
import ProcessPreview from "../components/home/ProcessPreview";
import Projects from "../components/home/Projects";
import Testimonials from "../components/home/Testimonials";
import PolicyHighlights from "../components/home/PolicyHighlights";
import Contact from "../components/home/Contact";
import Footer from "../components/home/Footer";

export default function Home() {
  return (
    <div>
      <Hero />

      <BrandStats />

      <AboutPreview />

      <Categories />

      <Products />

      <ProcessPreview />

      <Projects />

      <Testimonials />

      <PolicyHighlights />

      <Contact />

      <Footer />
    </div>
  );
}
