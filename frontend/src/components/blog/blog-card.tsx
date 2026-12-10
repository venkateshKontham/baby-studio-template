import Link from "next/link";

import { StudioImage } from "@/components/media/studio-image";
import { categoryName } from "@/content/categories";
import type { BlogPost } from "@/content/types";
import { formatDateKey } from "@/lib/format";

export function BlogCard({ post, headingLevel = "h3" }: { post: BlogPost; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article className="group flex h-full flex-col gap-5" data-testid="blog-card">
      <Link href={`/blog/${post.slug}`} tabIndex={-1} aria-hidden className="block">
        <StudioImage
          fill
          image={post.image}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
          className="aspect-[3/2] rounded-theme-lg"
          imageClassName="transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transform-none"
        />
      </Link>
      <div className="flex flex-col gap-3">
        <p className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span className="eyebrow">{categoryName(post.category)}</span>
          <span aria-hidden>·</span>
          <time dateTime={post.publishedOn}>{formatDateKey(post.publishedOn, "short")}</time>
          <span aria-hidden>·</span>
          <span>{post.readingMinutes} min read</span>
        </p>
        <Heading className="text-2xl leading-snug">
          <Link href={`/blog/${post.slug}`} className="hover:text-primary">
            {post.title}
          </Link>
        </Heading>
        <p className="leading-relaxed text-muted-foreground">{post.excerpt}</p>
      </div>
    </article>
  );
}
