import "server-only";

export type InstagramMediaType = "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";

export type InstagramPost = {
  id: string;
  caption?: string;
  media_type: InstagramMediaType;
  media_url: string;
  thumbnail_url?: string;
  permalink: string;
  timestamp: string;
};

export async function getInstagramPosts(limit = 9): Promise<InstagramPost[]> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return [];
  const fields = "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp";
  try {
    const res = await fetch(
      `https://graph.instagram.com/me/media?fields=${fields}&limit=${limit}&access_token=${token}`,
      { next: { revalidate: 3600 } },
    );
    if (!res.ok) return [];
    const json = (await res.json()) as { data?: InstagramPost[] };
    return json.data ?? [];
  } catch {
    return [];
  }
}

export const postImage = (p: InstagramPost) =>
  p.media_type === "VIDEO" ? (p.thumbnail_url ?? p.media_url) : p.media_url;
