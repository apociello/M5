import { ArrowUp } from 'lucide-react';

function Footer() {
  return (
    <footer className="border-t border-polar-200 dark:border-polar-800">
      {/* Stacked on mobile, one row from sm */}
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-col gap-1">
          <p className="font-display text-lg font-extrabold text-glacier-700 dark:text-glacier-300">
            Arctic Wild
          </p>
          <p className="text-sm text-polar-600 dark:text-polar-300">
            A visual guide to the animals of the far north.
          </p>
          <p className="text-sm text-polar-600 dark:text-polar-300">
            Photos from Unsplash and other free-licence sources.
          </p>
        </div>

        <a
          href="#top"
          className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full px-4 text-sm font-semibold text-polar-700 transition hover:bg-polar-200 focus-visible:ring-2 focus-visible:ring-glacier-500 focus-visible:outline-hidden dark:text-polar-200 dark:hover:bg-polar-800 dark:focus-visible:ring-glacier-300"
        >
          <ArrowUp className="size-4" aria-hidden="true" />
          Back to top
        </a>
      </div>
    </footer>
  );
}

export default Footer;
