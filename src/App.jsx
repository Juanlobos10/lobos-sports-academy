import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Nosotros from "./pages/Nosotros";
import Proceso from "./pages/Proceso";
import Universidades from "./pages/Universidades";
import Testimonios from "./pages/Testimonios";
import FAQ from "./pages/FAQ";
import Contacto from "./pages/Contacto";

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/proceso" element={<Proceso />} />
          <Route path="/universidades" element={<Universidades />} />
          <Route path="/testimonios" element={<Testimonios />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contacto" element={<Contacto />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
