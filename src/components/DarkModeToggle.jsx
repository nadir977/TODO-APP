import React, { useState, useEffect } from 'react';
import { FaSun, FaMoon } from 'react-icons/fa'; 

const DarkModeToggle = () => {
  const [DarkMode, setDarkMode] = useState(
    () => localStorage.getItem('theme') === 'dark'
  );

  useEffect(() => {
    const root = window.document.documentElement;
    if (DarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [DarkMode]);

  return (
    <button
      className="flex items-center gap-2 bg-purple-500 cursor-pointer text-white rounded-md py-2 px-4"
      onClick={() => setDarkMode(prev => !prev)}
    >
      {DarkMode ? <FaSun /> : <FaMoon />}  
    </button>
  );
};

export default DarkModeToggle;
