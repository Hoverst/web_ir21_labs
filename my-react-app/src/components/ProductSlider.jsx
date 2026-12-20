import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useProducts } from "../context/ProductsContext";
import ProductCard from "./ProductCard";

import "swiper/css";
import "swiper/css/pagination";

export default function ProductSlider() {
  const { products } = useProducts();

  return (
    <section className="products" id="you-may-like" aria-label="You may like">
      <div className="products-head">
        <h2>You may like</h2>

        <div className="products-controls">
          <button className="square-arrow products-prev" aria-label="Previous">
            <ChevronLeft />
          </button>
          <div className="products-dots dots" />
          <button className="square-arrow products-next" aria-label="Next">
            <ChevronRight />
          </button>
        </div>
      </div>

      <Swiper
        className="products-swiper"
        modules={[Navigation, Pagination]}
        navigation={{ prevEl: ".products-prev", nextEl: ".products-next" }}
        pagination={{ el: ".products-dots", clickable: true }}
        spaceBetween={20}
        slidesPerView={1}
        slidesPerGroup={1}
        breakpoints={{
          640: { slidesPerView: 2, slidesPerGroup: 2 },
          900: { slidesPerView: 3, slidesPerGroup: 3 },
        }}
      >
        {products.slice(0, 6).map((product) => (
          <SwiperSlide key={product.id}>
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
