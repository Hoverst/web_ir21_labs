import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { products } from "../data";

import "swiper/css";
import "swiper/css/pagination";

export default function ProductSlider() {
  return (
    <section className="products" aria-label="You may like">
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
        {products.map((p) => (
          <SwiperSlide key={p.id}>
            <article className="product">
              <div className="product-img">
                {p.image ? (
                  <img src={p.image} alt={p.title} />
                ) : (
                  <PoolArt tone={p.tone} shape={p.shape} />
                )}
              </div>
              <div className="product-body">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="product-foot">
                  <span className="price">$ {p.price}</span>
                  <button className="btn-outline">Shop Now</button>
                </div>
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
