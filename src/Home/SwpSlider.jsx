import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const SwpSlider = ({ data }) => {
  // Debug: check data structure
  console.log("Swiper Data:", data);

  return (
    <div className="w-full mx-auto mb-5">
      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        pagination={false}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        loop={true}
        speed={1500}
        effect="fade"
      >
        {Array.isArray(data) &&
          data.map((movie) => (
            <SwiperSlide key={movie._id}>
              <img
                src={movie.posterUrl} // 🎯 main image
                alt={movie.title} // alt for accessibility
                className="w-full h-[430px] object-cover rounded-2xl"
              />
            </SwiperSlide>
          ))}
      </Swiper>
    </div>
  );
};

export default SwpSlider;
