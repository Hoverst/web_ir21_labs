import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { brands } from "../data";

import "swiper/css";
import "swiper/css/pagination";

export default function BrandsCarousel() {
  return (
    <section className="panel brands" aria-label="Brands">
      <div className="brands-row">
        <button className="round-arrow brands-prev" aria-label="Previous">
          <ChevronLeft />
        </button>

        <Swiper
          className="brands-swiper"
          modules={[Navigation, Pagination]}
          navigation={{ prevEl: ".brands-prev", nextEl: ".brands-next" }}
          pagination={{ el: ".brands-dots", clickable: true }}
          spaceBetween={16}
          slidesPerView={2}
          slidesPerGroup={2}
          breakpoints={{
            640: { slidesPerView: 3, slidesPerGroup: 3 },
            900: { slidesPerView: 4, slidesPerGroup: 4 },
          }}
        >
          {brands.map((b) => (
            <SwiperSlide key={b.id}>
              <div className="brand">
                <div className="brand-img">
                  {b.image ? <img src={b.image} alt={b.name} /> : <PoolArt tone={b.tone} shape={b.shape} />}
                </div>
                <span>{b.name}</span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <button className="round-arrow brands-next" aria-label="Next">
          <ChevronRight />
        </button>
      </div>

      <div className="brands-dots dots" />
    </section>
  );
}
