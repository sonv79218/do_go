import { Routes, Route } from "react-router-dom";

// pages
import Home from "../pages/Home";
import Products from "../pages/Products";
import ProductDetail from "../pages/ProductDetail";
import ProductsByCategory from "../pages/ProductsByCategory";
import ProductsByStyle from "../components/home/ProductsByStyle";

import Projects from "../pages/Projects";
import ProjectDetail from "../pages/ProjectDetail";

import StyleDetail from "../pages/StyleDetail";

import About from "../pages/About";
import Contact from "../pages/Contact";
import QuyTrinh from "../pages/QuyTrinh";
import Policy from "../pages/Policy";

export default function AppRoutes() {
  return (
    <Routes>
      {/* HOME */}
      <Route path="/" element={<Home />} />

      {/* PRODUCTS - Specific routes FIRST to avoid conflict */}
      <Route path="/san-pham" element={<Products />} />
      <Route path="/san-pham/detail/:slug" element={<ProductDetail />} />
      <Route path="/san-pham/:category" element={<ProductsByCategory />} />

      {/* STYLES */}
      <Route path="/phong-cach" element={<ProductsByStyle />} />
      <Route path="/phong-cach/:style" element={<StyleDetail />} />

      {/* PROJECTS */}
      <Route path="/du-an" element={<Projects />} />
      <Route path="/du-an/:slug" element={<ProjectDetail />} />

      {/* INFO */}
      <Route path="/quy-trinh" element={<QuyTrinh />} />
      <Route path="/chinh-sach" element={<Policy />} />
      <Route path="/ve-chung-toi" element={<About />} />
      <Route path="/lien-he" element={<Contact />} />
    </Routes>
  );
}
