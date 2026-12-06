import { LAND_ANIMALS } from '../data/animals.js';
import AnimalCard from './AnimalCard.jsx';
import SectionHeader from './SectionHeader.jsx';

function OnTheIce() {
  // The first animal is the star of the section; the rest go in a list beside it
  const [featured, ...others] = LAND_ANIMALS;

  return (
    // scroll-mt-16: when jumping from the navbar, leave room for it (h-16)
    <section
      id="on-the-ice"
      className="mx-auto flex max-w-6xl scroll-mt-16 flex-col gap-8 px-4 py-12 sm:px-6 lg:gap-12 lg:py-16"
    >
      <SectionHeader
        number="01"
        eyebrow="On the ice"
        title="Masters of the frozen land"
      >
        Four animals that walk, hunt and raise their young where the ground
        stays frozen all year.
      </SectionHeader>

      {/* Stacked on mobile; from lg, the featured animal on the left and the list on the right */}
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <AnimalCard animal={featured} layout="featured" />
        <div className="flex flex-col gap-6">
          {others.map((animal) => (
            <AnimalCard key={animal.id} animal={animal} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default OnTheIce;
