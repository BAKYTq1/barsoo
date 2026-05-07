import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function ProjectsCarousel({ items }) {
  return (
    <Swiper
      modules={[Navigation, Pagination]}
      navigation
      pagination={{ clickable: true }}
      spaceBetween={20}
      slidesPerView={1}
      breakpoints={{ 768: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } }}
    >
      {items.map((item) => (
        <SwiperSlide key={item.title}>
          <article className="overflow-hidden rounded-xl bg-white shadow-md">
            <img src={item.image} alt={item.title} className="h-52 w-full object-cover" />
            <div className="p-5">
              <h3 className="text-xl font-semibold text-brand-900">{item.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{item.text}</p>
            </div>
          </article>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default ProjectsCarousel;
