import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/navbar";
import Footer from "./components/Footer/footer";
import RouteMeta from "./seo/RouteMeta";
import Home from "./pages/Homepage/homepage";
import About from "./pages/Aboutpage/aboutpage";
import Contact from "./pages/Contactpage/contactPage";
import Teampage from "./pages/TeamPage/teampage";
import VisionPage from "./pages/Visionpage/visionpage";
import BlogPage from "./pages/Blogpage/blogpage";
import Demo from "./pages/DemoPage/demoPage";
import VeloConnectLite from "./pages/VeloConnectLite/VeloConnectLite";
import VeloConnectPro from "./pages/Products/VeloConnectPro";
import Evcc from "./pages/Products/Evcc";
import Telematics from "./pages/Products/Telematics";
import Erp from "./pages/Products/Erp";
import FactoryAutomation from "./pages/Products/FactoryAutomation";
import ProductsHub from "./pages/Products/ProductsHub";
import NotFound from "./pages/NotFound/notFound";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import "./components/Reveal/reveal.css";
import useReveal from "./components/Reveal/useReveal";

// The router itself lives in main.jsx (browser) and entry-server.jsx (prerender).
// When adding a route here, also add it to src/seo/routes.js so it gets
// a title, description, prerendered HTML and a sitemap entry.
const App = () => {
  useReveal();
  return (
    <>
      <RouteMeta />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/team" element={<Teampage />} />
        <Route path="/vision" element={<VisionPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/get-demo" element={<Demo />} />
        <Route path="/products" element={<ProductsHub />} />
        <Route path="/products/veloconnect-lite" element={<VeloConnectLite />} />
        <Route path="/products/veloconnect-pro" element={<VeloConnectPro />} />
        <Route path="/products/evcc" element={<Evcc />} />
        <Route path="/products/telematics" element={<Telematics />} />
        <Route path="/products/erp" element={<Erp />} />
        <Route path="/factory-automation" element={<FactoryAutomation />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
