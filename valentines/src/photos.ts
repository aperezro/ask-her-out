export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// The matching game and the Valentine collage share these six photos.
export const photos = [1, 2, 3, 4, 5, 6].map(
  (id) => `${basePath}/game-photos/${id}.avif`,
);
