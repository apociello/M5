import { MapPin } from 'lucide-react';
import { cn } from '../utils/cn.js';

// How many grid cells each card takes (complete class names for Tailwind)
const SIZES = {
  featured: 'sm:col-span-2 lg:row-span-2',
  wide: 'sm:col-span-2',
  normal: '',
};

function AnimalCard({ animal }) {
  const isFeatured = animal.size === 'featured';

  return (
    <article
      className={cn(
        'flex flex-col overflow-hidden rounded-card border border-polar-200 bg-white shadow-sm dark:border-polar-800 dark:bg-polar-900 dark:shadow-none',
        SIZES[animal.size],
      )}
    >
      {/* flex-1: the photo grows to fill the card, so big cards get a big photo */}
      <div className="relative min-h-56 flex-1">
        <img
          src={animal.image}
          alt={animal.alt}
          className="absolute inset-0 size-full object-cover"
        />
      </div>

      <div className="flex flex-col gap-3 p-6">
        <div>
          <h3
            className={cn(
              'font-display text-xl font-extrabold text-polar-900 dark:text-polar-50',
              isFeatured && 'lg:text-3xl',
            )}
          >
            {animal.name}
          </h3>
          <p className="text-sm text-polar-600 italic dark:text-polar-300">
            {animal.latinName}
          </p>
        </div>
        <p className="text-polar-700 dark:text-polar-200">{animal.fact}</p>
        <p className="flex items-center gap-2 text-sm text-polar-600 dark:text-polar-300">
          <MapPin className="size-4 shrink-0" aria-hidden="true" />
          {animal.habitat}
        </p>
      </div>
    </article>
  );
}

export default AnimalCard;
