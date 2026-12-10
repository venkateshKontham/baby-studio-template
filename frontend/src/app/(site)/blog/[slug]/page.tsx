import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ArticleBody } from "@/components/blog/article-body";
import { BlogCard } from "@/components/blog/blog-card";
import { Spinner } from "@/components/feedback/feedback";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { StudioImage } from "@/components/media/studio-image";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Section } from "@/components/sections/section";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { blogPosts, getPost, relatedPosts } from "@/content/blog";
import { categoryName } from "@/content/categories";
import { formatDateKey } from "@/lib/format";
import { articleJsonLd, createMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return createMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image,
    type: "article",
    publishedTime: post.publishedOn,
  });
}

/*
 * URL data (params) is read inside <Suspense>, so every link to this route shares
 * one prefetched App Shell. Known slugs are still fully prerendered at build time.
 */
export default function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <Suspense fallback={<PageFallback />}>
      <PostContent params={params} />
    </Suspense>
  );
}

function PageFallback() {
  return (
    <div className="container-page flex min-h-[60vh] items-center justify-center">
      <Spinner label="Loading page" />
    </div>
  );
}

async function PostContent({ params }: { params: PageProps<"/blog/[slug]">["params"] }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const related = relatedPosts(post);

  return (
    <>
      <JsonLd data={articleJsonLd(post)} />
      <article className="container-page flex flex-col gap-10 pt-12 pb-16 sm:pt-16">
        <Breadcrumbs
          items={[
            { name: "Journal", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]}
        />
        <header className="mx-auto flex max-w-3xl flex-col gap-5 text-center">
          <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-muted-foreground">
            <Badge variant="soft">{categoryName(post.category)}</Badge>
            <time dateTime={post.publishedOn}>{formatDateKey(post.publishedOn)}</time>
            <span aria-hidden>·</span>
            <span>{post.readingMinutes} min read</span>
            {post.isDemo ? <Badge variant="demo">Demo article</Badge> : null}
          </div>
          <h1 className="text-4xl leading-tight sm:text-5xl lg:text-6xl">{post.title}</h1>
          <p className="text-lg text-muted-foreground">{post.excerpt}</p>
        </header>
        <StudioImage
          fill
          image={post.image}
          priority
          sizes="(min-width: 1280px) 1200px, 94vw"
          className="mx-auto aspect-[16/9] w-full max-w-5xl rounded-theme-lg"
        />
        <div className="mx-auto w-full max-w-2xl">
          <ArticleBody blocks={post.body} />
        </div>
      </article>

      {related.length > 0 ? (
        <Section tone="surface" aria-labelledby="related-heading">
          <div className="container-page flex flex-col gap-10">
            <h2 id="related-heading" className="text-4xl">
              Related articles
            </h2>
            <ul className="grid gap-8 md:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <BlogCard post={p} />
                </li>
              ))}
            </ul>
          </div>
        </Section>
      ) : null}
      <CtaBanner />
    </>
  );
}
