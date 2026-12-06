import { cn } from '../utils/cn.js';

// featured: big photo on top, caption below. From lg the photo grows (flex-1) to match
// the height of the list beside it · compact: small square photo beside the text
const LAYOUTS = {
  featured: {
    card: 'flex-col gap-4',
    photo: 'aspect-4/3 w-full lg:aspect-auto lg:flex-1',
    name: 'text-3xl',
  },
  compact: {
    card: 'items-center gap-5',
    photo: 'size-28 shrink-0 sm:size-32 lg:size-36',
    name: 'text-xl',
  },
};

function AnimalCard({ animal, layout = 'compact' }) {
  const styles = LAYOUTS[layout];

  return (
    <article className={cn('flex', styles.card)}>
      <div
        className={cn('relative overflow-hidden rounded-card', styles.photo)}
      >
        <img
          src={animal.image}
          alt={animal.alt}
          className="absolute inset-0 size-full object-cover"
        />
      </div>

      <div className="flex flex-col gap-2">
        <div>
          <h3
            className={cn(
              'font-display font-extrabold text-polar-900 dark:text-polar-50',
              styles.name,
            )}
          >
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

export default AnimalCard;
