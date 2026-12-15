import { InstagramIcon as Instagram } from "@/components/instagram-icon";
import { InstagramPost } from "@/components/instagram-post";
import { getInstagramPosts } from "@/lib/instagram";
import { site } from "@/lib/site";

export async function InstagramFeed({ limit = 9 }: { limit?: number }) {
  const posts = await getInstagramPosts(limit);

  return (
    <div>
      {posts.length > 0 ? (
        <div className="grid grid-cols-2 gap-1 md:grid-cols-3">
          {posts.map((p) => (
            <InstagramPost key={p.id} post={p} />
          ))}
        </div>
      ) : (
        <a
          href={site.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col items-center justify-center gap-4 rounded-2xl border border-line bg-white/[0.015] px-6 py-20 text-center transition-colors hover:border-accent"
        >
          <Instagram size={28} className="text-accent" />
          <p className="display text-xl md:text-2xl">Follow us on Instagram</p>
          <p className="text-sm text-muted">Work in progress, launches and behind-the-scenes from the studio.</p>
        </a>
      )}
      <div className="mt-10 flex justify-center">
        <a
          href={site.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-fg px-8 py-4 text-sm font-medium text-ink transition-colors hover:bg-accent"
        >
          <Instagram size={16} /> Follow @{site.instagramHandle}
        </a>
      </div>
    </div>
  );
}
