import { useState, useEffect } from 'react';

const TestimonialData = [
  {
    id: 1,
    name: 'Victor',
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio',
    img: 'https://picsum.photos/101/101',
  },
  {
    id: 2,
    name: 'Satya Nadella',
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio',
    img: 'https://picsum.photos/102/102',
  },
  {
    id: 3,
    name: 'Virat Kohli',
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio',
    img: 'https://picsum.photos/104/104',
  },
  {
    id: 5,
    name: 'Sachin Tendulkar',
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio',
    img: 'https://picsum.photos/103/103',
  },
];

export const Testimonial = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(3);

  // Handle responsive slidesToShow
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setSlidesToShow(1);
      } else if (window.innerWidth < 1024) {
        setSlidesToShow(2);
      } else {
        setSlidesToShow(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-play functionality
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % (TestimonialData.length - slidesToShow + 1));
    }, 2000);
    
    return () => clearInterval(timer);
  }, [slidesToShow]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const totalDots = TestimonialData.length - slidesToShow + 1;

  return (
    <div className="py-10 mb-10">
      <div className="container mx-auto px-4 sm:px-12">
        {/* header */}
        <div className="text-center mb-10 max-w-[600px] mx-auto">
          <p data-aos="fade-up" className="text-sm text-primary">
            What our customers are saying
          </p>
          <h1 data-aos="fade-up" className="text-3xl font-bold">
            Testimonials
          </h1>
          <p data-aos="fade-up" className="text-xs text-gray-400">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sit
            asperiores modi Sit asperiores modi
          </p>
        </div>
        
        {/* testimonial */}
        <div data-aos="zoom-in">
          <div className="relative overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ 
                transform: `translateX(-${currentSlide * (100 / slidesToShow)}%)`,
              }}
            >
              {TestimonialData.map((data) => (
                <div 
                  key={data.id}
                  className="px-4 flex-shrink-0"
                  style={{ width: `${100 / slidesToShow}%` }}
                >
                  <div className="flex flex-col gap-4 shadow-lg py-8 px-6 rounded-xl dark:bg-gray-800 bg-primary/10 relative">
                    <div className='mb-4'>
                      <img 
                        src={data.img} 
                        alt={data.name} 
                        className="rounded-full w-20 h-20 object-cover" 
                      />
                    </div>
                    <div className='flex flex-col items-center gap-4'>
                      <div className='space-y-3 text-center'>
                        <p className="text-xs text-gray-500">{data.text}</p>
                        <h1 className="text-xl font-bold text-black/80 dark:text-light">{data.name}</h1>
                      </div>
                    </div>
                    <p className="text-black/20 text-9xl font-serif absolute top-0 right-0">
                      ''
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Dots indicator */}
            {totalDots > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                {Array.from({ length: totalDots }).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => goToSlide(idx)}
                    className={`transition-all duration-300 rounded-full ${
                      currentSlide === idx 
                        ? 'w-8 bg-primary h-2' 
                        : 'w-2 h-2 bg-gray-400'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};