import { cn } from '../utils/cn.js';

// No box: framed photo (4:3) with a caption underneath
function MarineCard({ animal, className }) {
  return (
    <article className={cn('flex flex-col gap-4', className)}>
      <div className="overflow-hidden rounded-card">
        <img
          src={animal.image}
          alt={animal.alt}
          className="aspect-4/3 w-full object-cover"
        />
      </div>

      <div className="flex flex-col gap-2">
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
