/**
 * Bunny.net Stream helpers (server-side only for API key usage).
 */

export type BunnyVideo = {
  videoLibraryId: number;
  guid: string;
  title: string;
  length: number;
  status: number;
  dateUploaded?: string;
  thumbnailFileName?: string;
};

function requireBunnyConfig() {
  const apiKey = process.env.BUNNY_STREAM_API_KEY;
  const libraryId = process.env.BUNNY_LIBRARY_ID || process.env.NEXT_PUBLIC_BUNNY_LIBRARY_ID;

  if (!apiKey) throw new Error("Missing BUNNY_STREAM_API_KEY");
  if (!libraryId) throw new Error("Missing BUNNY_LIBRARY_ID");

  return { apiKey, libraryId };
}

export function getBunnyEmbedUrl(videoId: string) {
  const libraryId = process.env.NEXT_PUBLIC_BUNNY_LIBRARY_ID || process.env.BUNNY_LIBRARY_ID;
  if (!libraryId) return null;
  return `https://iframe.mediadelivery.net/embed/${libraryId}/${videoId}?autoplay=false&preload=true`;
}

export function getBunnyThumbnailUrl(videoId: string) {
  const host = process.env.NEXT_PUBLIC_BUNNY_CDN_HOSTNAME;
  if (!host) return null;
  return `https://${host}/${videoId}/thumbnail.jpg`;
}

export async function listBunnyVideos(options?: {
  page?: number;
  itemsPerPage?: number;
  search?: string;
}): Promise<{ totalItems: number; items: BunnyVideo[] }> {
  const { apiKey, libraryId } = requireBunnyConfig();
  const page = options?.page ?? 1;
  const itemsPerPage = options?.itemsPerPage ?? 100;
  const search = options?.search ? `&search=${encodeURIComponent(options.search)}` : "";

  const res = await fetch(
    `https://video.bunnycdn.com/library/${libraryId}/videos?page=${page}&itemsPerPage=${itemsPerPage}${search}`,
    {
      headers: {
        AccessKey: apiKey,
        Accept: "application/json",
      },
      next: { revalidate: 60 },
    }
  );

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Bunny list videos failed (${res.status}): ${body}`);
  }

  const data = await res.json();
  return {
    totalItems: data.totalItems ?? 0,
    items: (data.items ?? []) as BunnyVideo[],
  };
}
