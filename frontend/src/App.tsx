import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Books from "./pages/Books";
import Photography from "./pages/Photography";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cartilla from "./pages/Cartilla";
import { hasCartilla } from "./config/cartilla";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/libros" element={<Books />} />
          <Route path="/fotografia" element={<Photography />} />
          {hasCartilla && <Route path="/cartilla" element={<Cartilla />} />}
          <Route path="/sobre-mi" element={<About />} />
          <Route path="/contacto" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

