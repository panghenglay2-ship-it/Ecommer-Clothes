import { useState, useEffect } from 'react';
import Image1 from '../../assets/hero/women.png';
import Image2 from '../../assets/hero/shopping.png';
import Image3 from '../../assets/hero/sale.png';
import './Hero.css';

const ImageList = [
  {
    id: 1,
    img: Image2,
    title: "Upto 50% off on all Men's Wear",
    description:
      'lorem His Life will forever be Changed dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
  {
    id: 2,
    img: Image1,
    title: "30% off on all Women's Wear",
    description:
      "Who's there lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 3,
    img: Image3,
    title: '70% off on all Products Sale',
    description:
      'consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
];

export const Hero = ({handleOrderPopup}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-play functionality
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % ImageList.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const currentData = ImageList[currentSlide];

  return (
    <div className="relative overflow-hidden min-h-[550px] sm:min-h-[650px] bg-gray-100 flex justify-center items-center dark:bg-gray-950 dark:text-white duration-200">
      {/* Background */}
      <div className="h-[700px] w-[700px] bg-primary/40 absolute -top-1/2 right-0 rounded-3xl rotate-45 -z[8]"></div>

      {/* Hero */}
      <div className="container mx-auto px-4 sm:px-16 pb-8 sm:pb-0">
        <div className="grid grid-cols-1 sm:grid-cols-2">
          {/* text content */}
          <div className="flex flex-col justify-center gap-4 pt-12 sm:pt-0 text-left order-2 sm:order-1 relative z-10 fade-in">
            <h1
              data-aos="zoom-out"
              data-aos-duration="500"
              data-aos-once="true"
              className="text-5xl sm:text-6xl lg:text-7xl font-bold"
            >
              {currentData.title}
            </h1>
            <p
              data-aos="fade-up"
              data-aos-duration="500"
              data-aos-delay="100"
              className="text-sm"
            >
              {currentData.description}
            </p>
            <div
              data-aos="fade-up"
              data-aos-duration="500"
              data-aos-delay="300"
            >
              <button onClick={() => handleOrderPopup()} className="bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-2 px-4 rounded-full">
                Order Now
              </button>
            </div>

            {/* Dots indicator */}
            <div className="flex gap-2 mt-4">
              {ImageList.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    currentSlide === idx ? 'w-8 bg-primary' : 'bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* image content */}
          <div className="order-1 sm:order-2 fade-in">
            <div
              data-aos="zoom-in"
              data-aos-once="true"
              className="relative z-10"
            >
              <img
                src={currentData.img}
                alt={currentData.title}
                className="w-[300px] h-[300px] sm:h-[450px] sm:w-[450px] sm:scale-105 lg:scale-120 object-contain mx-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
