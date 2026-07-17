import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import Footer from "./Footer";

const Home2 = () => {
  return (
    <div>
      <h1
        className="
          text-center
          font-extrabold
          font-mono
          text-red-800
          text-4xl
          sm:text-5xl
          md:text-6xl
          lg:text-8xl
          mt-12
          md:mt-20
          mb-10
          md:mb-16
          px-4
        "
      >
        Organic Fertilizers
      </h1>

      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={30}
        slidesPerView={1}
        loop={true}
        speed={2000}
        autoplay={{
          delay: 7600,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        className="pb-12"
      >
        {/* Compost */}

        <SwiperSlide>
          <div className="flex flex-col md:flex-row m-4 md:m-8 lg:m-10 min-h-[300px] items-center">

            <div className="bg-red-800 w-full md:w-2/5 h-56 sm:h-64 md:h-72 overflow-hidden rounded-lg shadow-lg">
              <img
                src="/images/compost-still-life-concept.jpg"
                alt="Compost"
                className="h-full w-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>

            <div className="w-full md:w-3/5 mt-6 md:mt-0 md:ml-8 lg:ml-10">
              <h1 className="text-2xl md:text-3xl font-bold text-red-800">
                Compost
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-slate-700 mt-3 leading-relaxed">
                Made from decomposed food waste, crop residue, and leaves.
                It improves soil structure and increases water-holding
                capacity.
              </p>
            </div>

          </div>
        </SwiperSlide>

        {/* FYM */}

        <SwiperSlide>
          <div className="flex flex-col-reverse md:flex-row m-4 md:m-8 lg:m-10 items-center">

            <div className="w-full md:w-3/5 mt-6 md:mt-0 md:mr-8 lg:mr-10">
              <h1 className="text-2xl md:text-3xl font-bold text-red-800">
                Farmyard Manure (FYM)
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-slate-700 mt-3 leading-relaxed">
                Prepared from cow dung, urine, straw, and farm waste.
                It enriches soil with essential nutrients.
              </p>

              <h2 className="text-lg md:text-xl text-slate-700 mt-4">
                Uses:
              </h2>

              <ol className="list-disc ml-6 mt-2 text-base sm:text-lg md:text-xl text-slate-700">
                <li>Field crops</li>
                <li>Fruits and vegetables</li>
              </ol>
            </div>

            <div className="bg-red-800 w-full md:w-2/5 h-56 sm:h-64 md:h-72 overflow-hidden rounded-lg shadow-lg">
              <img
                src="/images/Farmyard.jpg"
                alt="Farmyard Manure"
                className="h-full w-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>

          </div>
        </SwiperSlide>

        {/* Vermicompost */}

        <SwiperSlide>
          <div className="flex flex-col md:flex-row m-4 md:m-8 lg:m-10 items-center">

            <div className="bg-red-800 w-full md:w-2/5 h-56 sm:h-64 md:h-72 overflow-hidden rounded-lg shadow-lg">
              <img
                src="/images/vermi.jpg"
                alt="Vermicompost"
                className="h-full w-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>

            <div className="w-full md:w-3/5 mt-6 md:mt-0 md:ml-8 lg:ml-10">
              <h1 className="text-2xl md:text-3xl font-bold text-red-800">
                Vermicompost
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-slate-700 mt-3 leading-relaxed">
                Produced using earthworms that convert organic waste into
                rich manure. It contains plant-friendly nutrients and
                beneficial microbes.
              </p>

              <h2 className="text-lg md:text-xl text-slate-700 mt-4">
                Uses:
              </h2>

              <ol className="list-disc ml-6 mt-2 text-base sm:text-lg md:text-xl text-slate-700">
                <li>Nursery plants</li>
                <li>Organic farming</li>
                <li>Home gardening</li>
              </ol>
            </div>

          </div>
        </SwiperSlide>

        {/* Green Manure */}

        <SwiperSlide>
          <div className="flex flex-col-reverse md:flex-row m-4 md:m-8 lg:m-10 items-center">

            <div className="w-full md:w-3/5 mt-6 md:mt-0 md:mr-8 lg:mr-10">
              <h1 className="text-2xl md:text-3xl font-bold text-red-800">
                Green Manure
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-slate-700 mt-3 leading-relaxed">
                Plants like sunhemp and dhaincha are grown and ploughed
                back into the soil. They add organic matter and nitrogen.
              </p>

              <h2 className="text-lg md:text-xl text-slate-700 mt-4">
                Uses:
              </h2>

              <ol className="list-disc ml-6 mt-2 text-base sm:text-lg md:text-xl text-slate-700">
                <li>Paddy fields</li>
                <li>Soil fertility improvement</li>
              </ol>
            </div>

            <div className="bg-red-800 w-full md:w-2/5 h-56 sm:h-64 md:h-72 overflow-hidden rounded-lg shadow-lg">
              <img
                src="/images/green.jpg"
                alt="Green Manure"
                className="h-full w-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>

          </div>
        </SwiperSlide>

        {/* Oil Cakes */}

        <SwiperSlide>
          <div className="flex flex-col md:flex-row m-4 md:m-8 lg:m-10 items-center">

            <div className="bg-red-800 w-full md:w-2/5 h-56 sm:h-64 md:h-72 overflow-hidden rounded-lg shadow-lg">
              <img
                src="/images/neem.jpg"
                alt="Oil Cakes"
                className="h-full w-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>

            <div className="w-full md:w-3/5 mt-6 md:mt-0 md:ml-8 lg:ml-10">
              <h1 className="text-2xl md:text-3xl font-bold text-red-800">
                Oil Cakes
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-slate-700 mt-3 leading-relaxed">
                By-products of oil extraction (neem cake, groundnut cake).
                They supply nutrients and also act as pest control.
              </p>

              <h2 className="text-lg md:text-xl text-slate-700 mt-4">
                Uses:
              </h2>

              <ol className="list-disc ml-6 mt-2 text-base sm:text-lg md:text-xl text-slate-700">
                <li>Fruit crops</li>
                <li>Vegetables</li>
                <li>Soil pest management</li>
              </ol>
            </div>

          </div>
        </SwiperSlide>

      </Swiper>

      <Footer />
    </div>
  );
};

export default Home2;