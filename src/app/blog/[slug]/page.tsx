import { generateServerMetadata } from "@/lib/seo";

// Example Blog Post type
interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  image: string;
  tags: string[];
}

// Server-side data fetching
async function getBlogPost(slug: string): Promise<BlogPost> {
  const res = await fetch(`https://api.example.com/blog/${slug}`, {
    next: { revalidate: 1800 }, // Cache for 30 minutes
  });
  
  if (!res.ok) {
    throw new Error("Failed to fetch blog post");
  }
  
  return res.json();
}

// Generate metadata using server-side data
export async function generateMetadata({ params }: { params: { slug: string } }) {
  return generateServerMetadata(
    () => getBlogPost(params.slug),
    (post: BlogPost) => ({
      title: post.title,
      description: post.excerpt,
      image: post.image,
      url: `/blog/${params.slug}`,
      author: post.author,
      keywords: post.tags,
    })
  );
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getBlogPost(params.slug);

  return (
    <article className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
      <div className="flex items-center gap-4 mb-6 text-gray-600">
        <span>By {post.author}</span>
        <span>•</span>
        <time>{new Date(post.publishedAt).toLocaleDateString()}</time>
      </div>
      <div className="prose max-w-none">
        <p className="text-xl text-gray-700 mb-8">{post.excerpt}</p>
        <div dangerouslySetInnerHTML={{ __html: post.content }} />
      </div>
    </article>
  );
}
