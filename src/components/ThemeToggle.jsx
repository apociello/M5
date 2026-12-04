import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

const STORAGE_KEY = 'theme';

function ThemeToggle() {
  // index.html already set the class before the first paint: start from it
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains('dark'),
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem(STORAGE_KEY, isDark ? 'dark' : 'light');
  }, [isDark]);

  return (
    <button
      type="button"
      onClick={() => setIsDark(!isDark)}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="flex size-11 cursor-pointer items-center justify-center rounded-full text-polar-700 transition hover:bg-polar-200 focus-visible:ring-2 focus-visible:ring-glacier-500 focus-visible:outline-hidden dark:text-polar-200 dark:hover:bg-polar-800 dark:focus-visible:ring-glacier-300"
    >
      {isDark ? (
        <Sun className="size-5" aria-hidden="true" />
      ) : (
        <Moon className="size-5" aria-hidden="true" />
      )}
    </button>
  );
}

export default ThemeToggle;
