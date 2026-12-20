import "./main.css";
import Hero from "./Hero";
import Categories from "./Categories";
import BrandsCarousel from "./BrandsCarousel";
import ProductSlider from "./ProductSlider";

export default function Main() {
  return (
    <main className="main">
      <div className="container">
        <Hero />
        <Categories />
        <BrandsCarousel />
        <ProductSlider />
      </div>
    </main>
  );
}
