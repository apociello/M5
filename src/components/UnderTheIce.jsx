import { MARINE_ANIMALS } from '../data/animals.js';
import MarineCard from './MarineCard.jsx';
import SectionHeader from './SectionHeader.jsx';

// From lg, each card sits lower than the previous one: deeper divers, deeper cards
const DEPTH_STEPS = ['', 'lg:mt-12', 'lg:mt-24', 'lg:mt-36'];

function UnderTheIce() {
  return (
    // Full-width band in an icy water colour, to feel like going under the surface
    <section
      id="under-the-ice"
      className="scroll-mt-16 bg-glacier-100 dark:bg-polar-900"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 lg:gap-12 lg:py-16">
        <SectionHeader
          number="02"
          eyebrow="Under the ice"
          title="Life in the frozen sea"
        >
          Below the floating ice lies a cold, dark ocean. The deeper you go, the
          stranger it gets.
        </SectionHeader>

        {/* 1 column → 2 (sm) → 4 (lg). items-start: each card keeps its own height */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
          {MARINE_ANIMALS.map((animal, index) => (
            <MarineCard
              key={animal.id}
              animal={animal}
              className={DEPTH_STEPS[index]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default UnderTheIce;
