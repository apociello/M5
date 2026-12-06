import { ArrowDown } from 'lucide-react';
import ButtonLink from './ButtonLink.jsx';

const HERO_IMAGE = '/images/hero.jpg';
const HERO_ALT = 'Arctic fox sitting in the snow, looking at the camera';

function Hero() {
  // lg:-mt-16 pulls the hero under the sticky navbar (h-16), so it fits exactly one screen
  return (
    <section className="relative isolate lg:-mt-16 lg:flex lg:min-h-svh lg:items-center lg:pt-16">
      {/* From lg: the photo is the background, and the text stays dark in both
          themes (lg:dark:) to be readable on the snow */}
      <img
        src={HERO_IMAGE}
        alt={HERO_ALT}
        className="absolute inset-0 -z-10 hidden size-full object-cover object-left-bottom lg:block"
      />

      <div className="mx-auto flex w-full max-w-6xl px-4 py-8 sm:px-6 lg:py-24">
        <div className="flex flex-col gap-6 motion-safe:animate-fade-up lg:ml-auto lg:w-5/12">
          <p className="text-sm font-semibold tracking-widest text-glacier-700 uppercase dark:text-glacier-200 lg:dark:text-glacier-700">
            A field guide to the far north
          </p>
          <h1 className="font-display text-5xl leading-none font-extrabold text-polar-900 sm:text-6xl lg:text-7xl dark:text-polar-50 lg:dark:text-polar-900">
            Life at the top of the world
          </h1>
          {/* Up to lg: the photo sits under the title, framed like a card.
              Only one of the two images is visible (and read aloud) at a time */}
          <img
            src={HERO_IMAGE}
            alt={HERO_ALT}
            className="aspect-4/3 w-full rounded-card object-cover object-left lg:hidden"
          />
          <p className="text-lg text-polar-700 dark:text-polar-200 lg:dark:text-polar-700">
            Meet the animals that thrive where the sea freezes and the sun
            disappears for months.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink
              href="#on-the-ice"
              className="lg:dark:bg-glacier-700 lg:dark:text-polar-50 lg:dark:hover:bg-glacier-800"
            >
              Meet the animals
              <ArrowDown className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href="#under-the-ice"
              variant="outline"
              className="lg:dark:border-polar-900/30 lg:dark:text-polar-900 lg:dark:hover:bg-polar-900/5"
            >
              Dive under the ice
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
