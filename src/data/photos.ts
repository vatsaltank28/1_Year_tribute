export interface Photo {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  isCat?: boolean;
}

// Placeholder array for 20-30 real photos
// To use real photos:
// 1. Drop image files into /public/photos/ directory
// 2. Update the 'src' string below to match the filename (e.g. '/photos/image1.jpg')
export const photos: Photo[] = [
  // Mocking 10 general photos
  ...Array.from({ length: 15 }).map((_, i) => ({
    id: `photo-${i}`,
    src: `https://picsum.photos/seed/friend${i}/400/${300 + (i % 3) * 100}`,
    alt: `Memory ${i + 1}`,
    caption: i % 4 === 0 ? "That one time we definitely didn't throw the match." : undefined
  })),
  // Mocking 5 cat photos for the bonus strip
  ...Array.from({ length: 5 }).map((_, i) => ({
    id: `cat-${i}`,
    src: `https://picsum.photos/seed/cat${i}/400/400`,
    alt: `Cat ${i + 1}`,
    caption: "The real carry.",
    isCat: true
  }))
];

export const mainPhotos = photos.filter(p => !p.isCat);
export const catPhotos = photos.filter(p => p.isCat);
