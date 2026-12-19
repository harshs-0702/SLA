import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import "./Styles/main.css";
import Navbar from "./Pages/navbar";
import Footer from "./Pages/footer";
import UseCustomScripts from "./script";
import ScrollToTop from "./components/ScrollToTop";

const HomePage = lazy(() => import("./Pages/HomePage"));
const About = lazy(() => import("./Pages/about"));
const Gallary = lazy(() => import("./Pages/gallary"));
const Products = lazy(() => import("./Pages/products"));
const Contact = lazy(() => import("./Pages/contact"));
const Testimonials = lazy(() => import("./Pages/testimonals"));
const Location = lazy(() => import("./Pages/location"));
const ProductDetails = lazy(() => import("./Pages/ProductDetails"));
const Cart = lazy(() => import("./Pages/Cart"));
const CategoryPage = lazy(() => import("./Pages/Category"));
const ProductPage = lazy(() => import("./Pages/ProductPage"));

function App() {
  return (
    <>
      <UseCustomScripts />
      <Navbar />
      <ScrollToTop />

      <Suspense
        fallback={
          <div className="route-loading" role="status" aria-live="polite">
            Loading page...
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallary />} />
          <Route path="/products" element={<Products />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/location" element={<Location />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/category" element={<CategoryPage />} />
          <Route path="/category/:name" element={<CategoryPage />} />
          <Route path="/product/:categoryName/:id" element={<ProductPage />} />
        </Routes>
      </Suspense>

      <Footer />

      <a
        href="https://wa.me/918690909918"
        target="_blank"
        rel="noreferrer"
        className="whatsapp-float"
      >
        <i className="fab fa-whatsapp"></i>
      </a>
    </>
  );
}

export default App;
