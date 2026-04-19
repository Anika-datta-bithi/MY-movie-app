import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "./index.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Navigation, Pagination, Autoplay } from "swiper/modules";

// 👉 Import images
import img1 from "./assets/download (1).jfif";
import img2 from "./assets/download (2).jfif";
import img3 from "./assets/download (3).jfif";
import img4 from "./assets/download.jfif";

const images = [img1, img2, img3, img4];

export default function Slider() {
  return (
    <div className="slider-container my-3">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 2500 }}
        loop={true}
        slidesPerView={1}   // ✅ only 1 slide
        spaceBetween={0}
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <div className="slide">
              <img src={img} alt={`slide-${index}`} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}