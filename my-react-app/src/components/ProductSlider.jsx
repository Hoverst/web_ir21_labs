import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useProducts } from "../context/productsContext";
import ProductCard from "./ProductCard";
import Loader from "./Loader";
import StateMessage from "./StateMessage";

import "swiper/css";
import "swiper/css/pagination";

export default function ProductSlider() {
  const { products, loading, error, reload } = useProducts();
  const sliderProducts = products.slice(0, 6);

  return (
    <section className="products" id="you-may-like" aria-label="You may like">
      <div className="products-head">
        <h2>You may like</h2>

        {sliderProducts.length > 0 && !loading && !error && (
          <div className="products-controls">
            <button className="square-arrow products-prev" aria-label="Previous">
              <ChevronLeft />
            </button>
            <div className="products-dots dots" />
            <button className="square-arrow products-next" aria-label="Next">
              <ChevronRight />
            </button>
          </div>
        )}
      </div>

      {loading ? (
        <Loader label="Loading products…" size="sm" />
      ) : error ? (
        <StateMessage
          tone="error"
          title="Could not load products"
          actionLabel="Try again"
          onAction={reload}
        >
          {error}
        </StateMessage>
      ) : sliderProducts.length === 0 ? (
        <StateMessage title="No products found">
          The catalog is empty right now.
        </StateMessage>
      ) : (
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
          {sliderProducts.map((product) => (
            <SwiperSlide key={product.id}>
              <ProductCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </section>
  );
}
