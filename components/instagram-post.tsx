import Image from "next/image";
import { Images, Play } from "lucide-react";
import { postImage, type InstagramPost as Post } from "@/lib/instagram";

export function InstagramPost({ post }: { post: Post }) {
  const caption = post.caption?.split("\n")[0].slice(0, 90) ?? "View on Instagram";
  const date = new Date(post.timestamp).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

  return (
    <a
      href={post.permalink}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block aspect-square overflow-hidden bg-line"
      aria-label={`Instagram post: ${caption}`}
    >
      <Image
        src={postImage(post)}
        alt={caption}
        fill
        sizes="(min-width: 768px) 33vw, 50vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      {post.media_type !== "IMAGE" && (
        <span className="absolute right-3 top-3 text-fg drop-shadow">
          {post.media_type === "VIDEO" ? <Play size={16} /> : <Images size={16} />}
        </span>
      )}
      <div className="absolute inset-0 flex flex-col justify-end bg-ink/80 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
        <p className="line-clamp-3 text-sm">{caption}</p>
        <p className="label mt-2">{date}</p>
      </div>
    </a>
  );
}
