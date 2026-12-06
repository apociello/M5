// size: 'featured' (big, 2×2), 'wide' (2 columns) or 'normal'
export const LAND_ANIMALS = [
  {
    id: 'polar-bear',
    name: 'Polar bear',
    latinName: 'Ursus maritimus',
    fact: 'Its fur is not white: each hair is transparent and hollow, and the skin underneath is black to soak up the sun.',
    image: '/images/polar-bear.jpg',
    alt: 'Polar bear standing on its hind legs, raising a paw',
    size: 'featured',
  },
  {
    id: 'arctic-fox',
    name: 'Arctic fox',
    latinName: 'Vulpes lagopus',
    fact: 'Its coat changes with the seasons: thick and white in winter, thin and brown-grey in summer.',
    image: '/images/arctic-fox.webp',
    alt: 'White arctic fox walking along an icy riverbank',
    size: 'normal',
  },
  {
    id: 'snowy-owl',
    name: 'Snowy owl',
    latinName: 'Bubo scandiacus',
    fact: 'Unlike most owls it hunts by day, because in the Arctic summer the sun never sets.',
    image: '/images/snowy-owl.jpg',
    alt: 'Snowy owl resting on the snow at sunset',
    size: 'normal',
  },
  {
    id: 'reindeer',
    name: 'Reindeer',
    latinName: 'Rangifer tarandus',
    fact: 'Its eyes turn from gold in summer to deep blue in winter, to see better in the long polar night.',
    image: '/images/reindeer.jpg',
    alt: 'Reindeer with antlers walking through a snowy forest',
    size: 'wide',
  },
];

// Sorted from shallowest to deepest diver: the layout steps down in the same order
export const MARINE_ANIMALS = [
  {
    id: 'walrus',
    name: 'Walrus',
    latinName: 'Odobenus rosmarus',
    fact: 'It uses its tusks like ice picks to haul its body, over a tonne, out of the water.',
    depth: '80 m',
    image: '/images/walrus.jpg',
    alt: 'Walrus with long tusks resting on the ice',
  },
  {
    id: 'harp-seal',
    name: 'Harp seal',
    latinName: 'Pagophilus groenlandicus',
    fact: 'Its pups are born with a white coat that blends with the ice, and swap it for grey fur after about three weeks.',
    depth: '370 m',
    image: '/images/harp-seal.webp',
    alt: 'White harp seal pup lying on the ice',
  },
  {
    id: 'narwhal',
    name: 'Narwhal',
    latinName: 'Monodon monoceros',
    fact: 'Its "horn" is really a tooth: a spiral tusk that can grow up to 3 metres long.',
    depth: '1,500 m',
    image: '/images/narwhal.jpeg',
    alt: 'Narwhal swimming underwater with its long spiral tusk',
  },
  {
    id: 'greenland-shark',
    name: 'Greenland shark',
    latinName: 'Somniosus microcephalus',
    fact: 'It can live around 400 years, longer than any other known vertebrate, and swims slower than you walk.',
    depth: '2,200 m',
    image: '/images/greenland-shark.webp',
    alt: 'Greenland shark swimming in dark water under the ice',
  },
];
