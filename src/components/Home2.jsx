import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import Footer from "./Footer";

const Home2 = () => {
  return (
    <div>
      <h1 className="font-extrabold font-mono md:text-8xl text-5xl w-full flex justify-center text-red-800 mt-20 mb-16">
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
        className="pb-10"
      >
        
        <SwiperSlide>
          <div className="flex md:flex-row flex-col m-5 min-h-[300px]">
            <div className="bg-red-800 md:w-2/5 h-60 overflow-hidden rounded-lg shadow-lg">
              <img
                src="/images/compost-still-life-concept.jpg"
                alt="Compost"
                className="h-full w-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="md:w-3/5 m-10">
              <h1 className="text-2xl text-red-800 font-bold">Compost</h1>
              <p className="text-xl text-slate-700">
                Made from decomposed food waste, crop residue, and leaves.
                It improves soil structure and increases water-holding capacity.
              </p>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="flex md:flex-row flex-col-reverse md:h-64 m-5 transition-all duration-700">
            <div className="md:w-3/5 m-10">
              <h1 className="text-2xl text-red-800 font-bold">
                Farmyard Manure (FYM)
              </h1>
              <p className="text-xl text-slate-700">
                Prepared from cow dung, urine, straw, and farm waste.
                It enriches soil with essential nutrients.
              </p>
              <h2 className="text-xl text-slate-700 mt-3">Uses:</h2>
              <ol className="text-xl text-slate-700 list-disc ml-6">
                <li>Field crops</li>
                <li>Fruits and vegetables</li>
              </ol>
            </div>
            <div className="bg-red-800 md:w-2/5 md:h-64 h-60 overflow-hidden rounded-lg shadow-lg">
              <img
                src="/images/Farmyard.jpg"
                alt="Farmyard Manure"
                className="h-full w-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="flex md:flex-row flex-col md:h-64 m-5 transition-all duration-700">
            <div className="bg-red-800 md:w-2/5 md:h-64 h-60 overflow-hidden rounded-lg shadow-lg">
              <img
                src="/images/vermi.jpg"
                alt="Vermicompost"
                className="h-full w-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="md:w-3/5 m-10">
              <h1 className="text-2xl text-red-800 font-bold">Vermicompost</h1>
              <p className="text-xl text-slate-700">
                Produced using earthworms that convert organic waste into rich
                manure. It contains plant-friendly nutrients and beneficial microbes.
              </p>
              <h2 className="text-xl text-slate-700 mt-3">Uses:</h2>
              <ol className="text-xl text-slate-700 list-disc ml-6">
                <li>Nursery plants</li>
                <li>Organic farming</li>
                <li>Home gardening</li>
              </ol>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="flex md:flex-row flex-col-reverse md:h-64 m-5 transition-all duration-700">
            <div className="md:w-3/5 m-10">
              <h1 className="text-2xl text-red-800 font-bold">Green Manure</h1>
              <p className="text-xl text-slate-700">
                Plants like sunhemp and dhaincha are grown and ploughed back
                into the soil. They add organic matter and nitrogen.
              </p>
              <h2 className="text-xl text-slate-700 mt-3">Uses:</h2>
              <ol className="text-xl text-slate-700 list-disc ml-6">
                <li>Paddy fields</li>
                <li>Soil fertility improvement</li>
              </ol>
            </div>
            <div className="bg-red-800 md:w-2/5 md:h-64 h-60 overflow-hidden rounded-lg shadow-lg">
              <img
                src="/images/green.jpg"
                alt="Green Manure"
                className="h-full w-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="flex md:flex-row flex-col md:h-64 m-5 transition-all duration-700">
            <div className="bg-red-800 md:w-2/5 md:h-64 h-60 overflow-hidden rounded-lg shadow-lg">
              <img
                src="/images/neem.jpg"
                alt="Oil Cakes"
                className="h-full w-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="md:w-3/5 m-10">
              <h1 className="text-2xl text-red-800 font-bold">Oil Cakes</h1>
              <p className="text-xl text-slate-700">
                By-products of oil extraction (neem cake, groundnut cake).
                They supply nutrients and also act as pest control.
              </p>
              <h2 className="text-xl text-slate-700 mt-3">Uses:</h2>
              <ol className="text-xl text-slate-700 list-disc ml-6">
                <li>Fruit crops</li>
                <li>Vegetables</li>
                <li>Soil pest management</li>
              </ol>
            </div>
          </div>
        </SwiperSlide>

      </Swiper>
      <Footer/>
    </div>
  );
};

export default Home2;
