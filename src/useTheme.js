import { useLayoutEffect, useState } from 'react';

const STORAGE_KEY = 'theme';

// localStorage throws when the browser blocks site data
function readTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // the choice just won't be remembered
  }
}

// The colours for each theme are CSS variables in App.css.
export default function useTheme() {
  const [theme, setTheme] = useState(readTheme);

  useLayoutEffect(() => {
    document.documentElement.dataset.bsTheme = theme;
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    saveTheme(next);
  };

  return [theme, toggleTheme];
}
