export interface ArchiveEntry {
  id: string;
  code: string;
  title: string;
  category: string;
  year: string;
  mediaType: "image" | "video";
  src: string;
  poster?: string;
  aspectClass: string;
  dimensions: string;
}

export const archiveEntries: ArchiveEntry[] = [
  {
    id: "arc-01",
    code: "ARC—01",
    title: "Swiss Grid Proofing Table",
    category: "Print Study",
    year: "2026",
    mediaType: "image",
    src: "/media/archive/studio-specimen.jpg",
    aspectClass: "aspect-[4/3]",
    dimensions: "297 × 420 MM",
  },
  {
    id: "arc-02",
    code: "ARC—02",
    title: "Numeral 01 Letterpress",
    category: "Typography",
    year: "2026",
    mediaType: "image",
    src: "/media/archive/type-poster-01.jpg",
    aspectClass: "aspect-[4/3]",
    dimensions: "500 × 700 MM",
  },
  {
    id: "arc-03",
    code: "ARC—03",
    title: "Mono Press 12-Inch Sleeve",
    category: "Packaging",
    year: "2025",
    mediaType: "image",
    src: "/media/archive/vinyl-sleeve.jpg",
    aspectClass: "aspect-[4/3]",
    dimensions: "315 × 315 MM",
  },
  {
    id: "arc-04",
    code: "ARC—04",
    title: "Kinetic Sequence Loop",
    category: "Motion",
    year: "2026",
    mediaType: "video",
    src: "/media/video/kinetic-pulse.mp4",
    poster: "/media/projects/kinetic-pulse.jpg",
    aspectClass: "aspect-[4/3]",
    dimensions: "1920 × 1080 PX",
  },
  {
    id: "arc-05",
    code: "ARC—05",
    title: "Gallery Poster Detail",
    category: "Exhibition",
    year: "2026",
    mediaType: "image",
    src: "/media/projects/form-poster.jpg",
    aspectClass: "aspect-[4/3]",
    dimensions: "594 × 841 MM",
  },
  {
    id: "arc-06",
    code: "ARC—06",
    title: "Tempo Light Study Cut",
    category: "Film",
    year: "2025",
    mediaType: "video",
    src: "/media/video/tempo-study.mp4",
    poster: "/media/projects/tempo-film.jpg",
    aspectClass: "aspect-[4/3]",
    dimensions: "1920 × 1200 PX",
  },
];
