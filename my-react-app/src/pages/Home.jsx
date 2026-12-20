import Hero from "../components/Hero";
import Categories from "../components/Categories";
import BrandsCarousel from "../components/BrandsCarousel";
import ProductSlider from "../components/ProductSlider";
import "../components/main.css";

export default function Home() {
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
