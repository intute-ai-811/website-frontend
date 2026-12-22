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
import NotFound from "./pages/NotFound/notFound";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

// The router itself lives in main.jsx (browser) and entry-server.jsx (prerender).
// When adding a route here, also add it to src/seo/routes.js so it gets
// a title, description, prerendered HTML and a sitemap entry.
const App = () => {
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
        <Route path="/products/veloconnect-lite" element={<VeloConnectLite />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
