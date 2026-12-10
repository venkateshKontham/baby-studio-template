import { BlogCard } from "@/components/blog/blog-card";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CtaBanner } from "@/components/sections/cta-banner";
import { SectionHeading } from "@/components/sections/section";
import { blogPosts } from "@/content/blog";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Journal",
  description:
    "Practical advice for planning newborn, maternity, cake smash and family photography sessions.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = [...blogPosts].sort((a, b) => b.publishedOn.localeCompare(a.publishedOn));
  return (
    <>
      <div className="container-page flex flex-col gap-12 pt-12 pb-8 sm:pt-16">
        <Breadcrumbs items={[{ name: "Journal", path: "/blog" }]} />
        <SectionHeading
          as="h1"
          eyebrow="Journal"
          title="Tips, guides and stories"
          description="Practical advice for planning your session. Demo articles for this template."
        />
        <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {posts.map((post) => (
            <li key={post.slug}>
              <BlogCard post={post} headingLevel="h2" />
            </li>
          ))}
        </ul>
      </div>
      <CtaBanner />
    </>
  );
}
