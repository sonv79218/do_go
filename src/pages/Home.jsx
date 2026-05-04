import Header from "../components/home/Header";
import Hero from "../components/home/Hero";
import Categories from "../components/home/Categories";
import ComboVip from "../components/home/ComboVip";
import Products from "../components/home/Products";
import Projects from "../components/home/Projects";
import VideoSection from "../components/home/VideoSection";
import Blog from "../components/home/Blog";
import Contact from "../components/home/Contact";
import Footer from "../components/home/Footer";
import ProductsByStyle from "../components/home/ProductsByStyle";
import Styles from "../components/home/Styles";

export default function Home() {
  return (
    <div>
      {/* <Header /> */}

      <Hero />

      <Categories />

      <ComboVip />

      <Products />

      <Styles />

      <Projects />

      <VideoSection />

      <Blog />

      <Contact />

    </div>
  );
}