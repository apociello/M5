import ThemeToggle from './ThemeToggle.jsx';

const NAV_LINKS = [
  { href: '#on-the-ice', label: 'On the ice' },
  { href: '#under-the-ice', label: 'Under the ice' },
  { href: '#adaptations', label: 'Adaptations' },
  { href: '#threats', label: 'Threats' },
];

function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-polar-200 bg-polar-50/80 backdrop-blur dark:border-polar-800 dark:bg-polar-950/80">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          className="rounded-sm font-display text-xl font-extrabold text-glacier-700 focus-visible:ring-2 focus-visible:ring-glacier-500 focus-visible:outline-hidden dark:text-glacier-300"
        >
          Arctic Wild
        </a>

        <div className="flex items-center gap-6">
          <ul className="hidden gap-6 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-sm text-sm font-semibold text-polar-600 transition hover:text-glacier-700 focus-visible:ring-2 focus-visible:ring-glacier-500 focus-visible:outline-hidden dark:text-polar-300 dark:hover:text-glacier-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
