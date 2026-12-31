'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

export default function ThemeToggle() {
  const { setTheme } = useTheme();

  function toggleTheme() {
    setTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark');
  }

  return (
    <button className="icon-button theme-toggle" type="button" onClick={toggleTheme} aria-label="Toggle light and dark theme">
      <Moon aria-hidden="true" className="moon-icon" size={18} />
      <Sun aria-hidden="true" className="sun-icon" size={18} />
    </button>
  );
}
