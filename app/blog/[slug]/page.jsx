import { getBlogPostBySlug, getAllBlogSlugs, BLOG_POSTS } from "@/data/blogData";
import BlogPostDetail from "@/components/BlogPostDetail";

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const post = getBlogPostBySlug(resolvedParams?.slug);
  return {
    title: `${post.title} — Blog | CyberShield Technologies`,
    description: post.excerpt || post.subtitle,
    openGraph: {
      title: `${post.title} — Blog | CyberShield Technologies`,
      description: post.excerpt || post.subtitle,
      images: [
        {
          url: post.image,
          alt: post.title,
        },
      ],
    },
  };
}

export default async function BlogDetailPage({ params }) {
  const resolvedParams = await params;
  const post = getBlogPostBySlug(resolvedParams?.slug);

  // Get related posts
  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  return <BlogPostDetail post={post} relatedPosts={related} />;
}
