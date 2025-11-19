import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const HeroSlider = () => {
  const [slides, setSlides] = useState([]);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    fetch("/heroSlides.json")
      .then(res => res.json())
      .then(data => setSlides(data))
      .catch(err => console.error("Failed to load hero slides:", err));

    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);


  return (
    <section className="mb-16">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        navigation={isDesktop} // show arrows only on desktop
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper h-[400px] md:h-[500px]"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="relative h-full flex items-center justify-center bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.img})` }}
            >
              <div className="absolute inset-0 bg-black/50 brightness-75"></div>

              {/* text content */}
              <div className="relative text-center text-white px-4 z-10">
                <h1 className="text-4xl md:text-6xl font-bold mb-4">
                  {slide.title}
                </h1>
                <p className="text-lg md:text-xl mb-6">{slide.description}</p>
                <button
                  className={`bg-white ${slide.buttonColor} px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition`}
                >
                  {slide.buttonText}
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default HeroSlider;