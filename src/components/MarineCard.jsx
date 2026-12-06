import { ArrowDown } from 'lucide-react';
import { cn } from '../utils/cn.js';

// Vertical card: photo on top (4:3) with the dive depth, text below
function MarineCard({ animal, className }) {
  return (
    <article
      className={cn(
        'flex flex-col overflow-hidden rounded-card border border-glacier-200 bg-white shadow-sm dark:border-polar-700 dark:bg-polar-800 dark:shadow-none',
        className,
      )}
    >
      <div className="relative">
        <img
          src={animal.image}
          alt={animal.alt}
          className="aspect-4/3 w-full object-cover"
        />
        <p className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-polar-950/75 px-3 py-1 text-xs font-semibold text-polar-50">
          <ArrowDown className="size-3" aria-hidden="true" />
          Dives to {animal.depth}
        </p>
      </div>

      <div className="flex flex-col gap-3 p-6">
        <div>
          <h3 className="font-display text-xl font-extrabold text-polar-900 dark:text-polar-50">
            {animal.name}
          </h3>
          <p className="text-sm text-polar-600 italic dark:text-polar-300">
            {animal.latinName}
          </p>
        </div>
        <p className="text-polar-700 dark:text-polar-200">{animal.fact}</p>
      </div>
    </article>
  );
}

export default MarineCard;
