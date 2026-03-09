"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const UseCases = ({ heading = "Real-World Use Cases", cases = [] }) => {
  return (
    <section className="section-block-padding container-padding transition-colors duration-300 bg-surfaceAlt">
      <h2 className="fl1 text-white! title-content-gap">{heading}</h2>

      <div className="flex justify-center w-full">
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={10}
          slidesPerView="auto"
          autoplay={{
            delay: 3000,
            disableOnInteraction: true,
            pauseOnMouseEnter: true,
          }}
          pagination={{
            clickable: true,
            bulletClass: "swiper-pagination-bullet hero-bullet",
            bulletActiveClass:
              "swiper-pagination-bullet-active hero-bullet-active",
          }}
          touchEventsTarget="container"
          simulateTouch={true}
          allowTouchMove={true}
          className="overflow-hidden hero-swiper "
        >
          {cases.map((item, index) => (
            <SwiperSlide
              key={index}
              className="!h-auto p-4 pt-0 pr-0 pb-6 "
              style={{ width: "min(420px, 90vw)" }}
            >
              <div
                className="rounded-lg p-6
                        bg-gray-700 border border-secondary! transition-all duration-300 h-full"
              >
                <h3 className="fl2-1 text-white! mb-3">{item.title}</h3>
                <p className="fl3-1 text-white! mb-3 leading-relaxed ">
                  {item.description}
                </p>
                <ul className="list-disc pl-5 fl4 text-white! space-y-1">
                  {item.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default UseCases;