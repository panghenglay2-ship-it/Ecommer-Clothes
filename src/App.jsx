import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { Products } from './components/Products/Products';
import AOS from 'aos'
import 'aos/dist/aos.css'
import { useEffect, useState } from 'react';
import { TopProduct } from './components/TopProduct/TopProduct';
import { Banner } from './components/Banner/Banner';
import { Subscribe } from './Subscribe/Subscribe';
import { Testimonial } from './components/Testimonial/Testimonial';
import { Footer } from './Footer/Footer';
import { Popup } from './components/Popup/Popup';

function App() {

  const [orderPopup, setOrderPopup] = useState(false)
   const handleOrderPopup = () => {
    setOrderPopup(!orderPopup)
   }

  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
    });
    AOS.refresh();
  }, []);

  return (
    <div className='bg-white dark:bg-gray-900 dark:text-white duration-200'>
      <Navbar handleOrderPopup={handleOrderPopup}/>
      <Hero handleOrderPopup={handleOrderPopup}/>
      <Products />
      <TopProduct handleOrderPopup={handleOrderPopup}/>
      <Banner />
      <Subscribe/>
      <Products />
      <Testimonial />
      <Footer />
      <Popup orderPopup={orderPopup} setOrderPopup={setOrderPopup}/>
    </div>
  );
}

export default App;
