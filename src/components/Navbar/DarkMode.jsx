import Light from '../../assets/website/light-mode-button.png';
import Dark from '../../assets/website/dark-mode-button.png';
import { useEffect, useState } from 'react';

export const DarkMode = () => {
  const [theme, setTheme] = useState(
    localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light',
  );
  const element = document.documentElement;

  useEffect(() => {
    if (theme === 'dark') {
      element.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      element.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  return (
    <div className="relative">
      {theme === 'light' ? (
        <img
          src={Light}
          alt="Light Mode"
          onClick={() => setTheme('dark')}
          className={`w-12 cursor-pointer drop-shadow-[1px_1px_1px_rgba(0,0,0,0.1)] transition-all duration-300 ${theme === "dark" ? "opacity-0" : "opacity-100"}`}
        />
      ) : (
        <img
          src={Dark}
          alt="Dark Mode"
          onClick={() => setTheme('light')}
          className="w-12 cursor-pointer drop-shadow-[1px_1px_1px_rgba(0,0,0,0.1)] transition-all duration-300"
        />
      )}
    </div>
  );
};
