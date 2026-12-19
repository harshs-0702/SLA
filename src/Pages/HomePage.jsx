import About from "./about";
import Gallary from "./gallary";
import Hero from "./hero";
import Products from "./products";
import Contact from "./contact";
import Testimonials from "./testimonals";
import Location from "./location";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Gallary />
      <Products />
      <Contact />
      <Testimonials />
      <Location />
    </>
  );
}
