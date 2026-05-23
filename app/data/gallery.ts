export type GalleryItem = {
  id: string;
  title: string;
  description: string;
  src?: string;
};

export const galleryItems: GalleryItem[] = [
  {
    id: "algiers-bay",
    title: "Algiers Bay",
    description: "White city, sea line, late afternoon color.",
    src: "/gallery/algiers-bay.png",
  },
  {
    id: "casbah-steps",
    title: "Casbah Steps",
    description: "Stone, walls, and warm light from the capital.",
    src: "/gallery/casbah-steps.png",
  },
  {
    id: "hamma-garden",
    title: "Hamma Garden",
    description: "Green shade and quiet paths in Algiers.",
    src: "/gallery/hamma-garden.png",
  },
  {
    id: "sahara-dunes",
    title: "Sahara Dunes",
    description: "Film grain, long shadows, open desert.",
    src: "/gallery/sahara-dunes.png",
  },
  {
    id: "atlas-pass",
    title: "Atlas Pass",
    description: "Mountain road under low cloud.",
    src: "/gallery/atlas-pass.png",
  },
  {
    id: "algerian-coast",
    title: "Algerian Coast",
    description: "A calm cliff line facing the sea.",
    src: "/gallery/algerian-coast.png",
  },
  {
    id: "oasis-path",
    title: "Oasis Path",
    description: "Palm shade and old stone texture.",
    src: "/gallery/oasis-path.png",
  },
];
