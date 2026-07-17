import React, { useState } from "react";
import SearchBar from "../components/SearchBar";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import Home2 from "../components/Home2";

const Home = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <>
    <div className="flex flex-col md:flex-row px-4 sm:px-6 md:px-8 lg:px-12">
  <div className="md:w-3/5">

    <h1 className="text-red-800 flex justify-center text-3xl sm:text-4xl font-bold mt-8 sm:mt-10 md:mt-20">
      Search Plant Diseases
    </h1>

    <p className="text-slate-700 text-lg sm:text-xl flex justify-center text-center font-semibold mt-5 sm:mt-6 md:mt-6 px-2 sm:px-6">
      Enter symptoms like: yellow leaves, brown spots, fungus
    </p>

    <div className="flex justify-center mt-6 md:mt-1">
      <SearchBar />
    </div>
  </div>

  <div className="flex-none mt-10 sm:mt-12 md:mt-20 md:mr-10 md:w-2/5">

    <Swiper
      modules={[Autoplay]}
      spaceBetween={30}
      slidesPerView={1}
      speed={2000}
      autoplay={{ delay: 2500, disableOnInteraction: false }}
      loop
      onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
    >
      <SwiperSlide>
        <div className="h-64 sm:h-72 md:h-80 text-white flex items-end justify-end relative">

          <img
            src="/images/1.jpg"
            alt="1"
            className="h-full w-full absolute object-cover md:rounded-lg"
          />

          <h1
            className={`relative text-lg sm:text-xl md:text-2xl font-mono mb-5 sm:mb-6 md:mb-8 mr-3 sm:mr-4 md:mr-5 transition-all duration-1000 delay-500 ${
              activeIndex === 0
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            “Nature feeds when we care.”
          </h1>

        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className="h-64 sm:h-72 md:h-80 text-white flex items-end justify-end relative">

          <img
            src="/images/2.jpg"
            alt="2"
            className="h-full w-full absolute object-cover md:rounded-lg"
          />

          <h1
            className={`relative text-lg sm:text-xl md:text-2xl font-mono mb-5 sm:mb-6 md:mb-8 mr-3 sm:mr-4 md:mr-5 transition-all duration-1000 delay-500 ${
              activeIndex === 1
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            “Farm organic, live healthier.”
          </h1>

        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className="h-64 sm:h-72 md:h-80 text-white flex items-end justify-end relative">

          <img
            src="/images/3.jpg"
            alt="3"
            className="h-full w-full absolute object-cover md:rounded-lg"
          />

          <h1
            className={`relative text-lg sm:text-xl md:text-2xl font-mono mb-5 sm:mb-6 md:mb-8 mr-3 sm:mr-4 md:mr-5 transition-all duration-1000 delay-500 ${
              activeIndex === 2
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            “Good food starts with healthy soil.”
          </h1>

        </div>
      </SwiperSlide>
    </Swiper>
  </div>
</div>
<Home2/>
</>
  );
};

export default Home;
