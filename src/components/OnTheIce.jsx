import { LAND_ANIMALS } from '../data/animals.js';
import AnimalCard from './AnimalCard.jsx';
import SectionHeader from './SectionHeader.jsx';

function OnTheIce() {
  return (
    // scroll-mt-16: when jumping from the navbar, leave room for it (h-16)
    <section
      id="on-the-ice"
      className="mx-auto flex max-w-6xl scroll-mt-16 flex-col gap-8 px-4 py-12 sm:px-6 lg:gap-12 lg:py-16"
    >
      <SectionHeader eyebrow="On the ice" title="Masters of the frozen land">
        Four animals that walk, hunt and raise their young where the ground
        stays frozen all year.
      </SectionHeader>

      {/* 1 column → 2 (sm) → 4 (lg). The featured card takes 2×2, the wide one 2×1 */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {LAND_ANIMALS.map((animal) => (
          <AnimalCard key={animal.id} animal={animal} />
        ))}
      </div>
    </section>
  );
}

export default OnTheIce;
