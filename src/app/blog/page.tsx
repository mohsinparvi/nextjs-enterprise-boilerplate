import { generateMetadata as generateSEOMetadata } from "@/lib/seo";
import { Suspense } from "react";
import Image from "next/image";
import { ClientFilters } from "@/components/blog/ClientFilters";

// Types
interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  image: string;
  category: string;
  tags: string[];
  slug: string;
}

interface BlogFilters {
  search?: string;
  category?: string;
  tag?: string;
  page?: number;
  sortBy?: 'date' | 'title' | 'author';
  sortOrder?: 'asc' | 'desc';
}

interface BlogResponse {
  posts: BlogPost[];
  totalPosts: number;
  totalPages: number;
  categories: string[];
  tags: string[];
}

// Server-side data fetching with filters
async function getBlogPosts(filters: BlogFilters): Promise<BlogResponse> {
  const params = new URLSearchParams();
  
  if (filters.search) params.append('search', filters.search);
  if (filters.category) params.append('category', filters.category);
  if (filters.tag) params.append('tag', filters.tag);
  if (filters.page) params.append('page', filters.page.toString());
  if (filters.sortBy) params.append('sortBy', filters.sortBy);
  if (filters.sortOrder) params.append('sortOrder', filters.sortOrder);

  const res = await fetch(`https://api.example.com/blog?${params.toString()}`, {
    next: { revalidate: 600 }, // Cache for 10 minutes
  });
  
  if (!res.ok) {
    throw new Error("Failed to fetch blog posts");
  }
  
  return res.json();
}

// Generate SEO metadata based on filters
export async function generateMetadata({ 
  searchParams 
}: { 
  searchParams: { [key: string]: string | string[] | undefined } 
}) {
  const filters: BlogFilters = {
    search: typeof searchParams.search === 'string' ? searchParams.search : undefined,
    category: typeof searchParams.category === 'string' ? searchParams.category : undefined,
    tag: typeof searchParams.tag === 'string' ? searchParams.tag : undefined,
  };

  let title = "Blog";
  let description = "Read our latest blog posts and articles";

  if (filters.search) {
    title = `Search: ${filters.search}`;
    description = `Search results for "${filters.search}" in our blog`;
  } else if (filters.category) {
    title = `${filters.category} Articles`;
    description = `Browse articles in the ${filters.category} category`;
  } else if (filters.tag) {
    title = `Posts tagged with ${filters.tag}`;
    description = `All blog posts tagged with ${filters.tag}`;
  }

  return generateSEOMetadata({
    title,
    description,
    url: `/blog`,
    keywords: ['blog', 'articles', filters.category, filters.tag, filters.search].filter(Boolean) as string[],
  });
}

// Blog listing component
export default async function BlogPage({ 
  searchParams 
}: { 
  searchParams: { [key: string]: string | string[] | undefined } 
}) {
  const filters: BlogFilters = {
    search: typeof searchParams.search === 'string' ? searchParams.search : undefined,
    category: typeof searchParams.category === 'string' ? searchParams.category : undefined,
    tag: typeof searchParams.tag === 'string' ? searchParams.tag : undefined,
    page: typeof searchParams.page === 'string' ? parseInt(searchParams.page) : 1,
    sortBy: typeof searchParams.sortBy === 'string' && ['date', 'title', 'author'].includes(searchParams.sortBy) 
      ? searchParams.sortBy as 'date' | 'title' | 'author' : 'date',
    sortOrder: typeof searchParams.sortOrder === 'string' && ['asc', 'desc'].includes(searchParams.sortOrder)
      ? searchParams.sortOrder as 'asc' | 'desc' : 'desc',
  };

  const { posts, totalPosts, totalPages, categories, tags } = await getBlogPosts(filters);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar with Filters */}
        <aside className="lg:w-1/4">
          <Suspense fallback={<div>Loading filters...</div>}>
            <ClientFilters 
              categories={categories} 
              tags={tags}
            />
          </Suspense>
        </aside>

        {/* Main Content */}
        <main className="lg:w-3/4">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">
              {filters.search ? `Search: ${filters.search}` : 
               filters.category ? `${filters.category} Articles` :
               filters.tag ? `Posts tagged: ${filters.tag}` : 'Blog'}
            </h1>
            <div className="text-sm text-gray-600">
              {totalPosts} post{totalPosts !== 1 ? 's' : ''} found
            </div>
          </div>

          <Suspense fallback={<div>Loading posts...</div>}>
            <BlogPostList posts={posts} />
          </Suspense>

          <Suspense fallback={<div>Loading pagination...</div>}>
            <Pagination 
              currentPage={filters.page || 1} 
              totalPages={totalPages}
              baseUrl="/blog"
              searchParams={searchParams}
            />
          </Suspense>
        </main>
      </div>
    </div>
  );
}

// Blog Post List Component
function BlogPostList({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">No blog posts found matching your criteria.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1">
      {posts.map((post) => (
        <article key={post.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <Image 
                src={post.image} 
                alt={post.title}
                width={96}
                height={96}
                className="w-24 h-24 object-cover rounded-lg"
              />
            </div>
            <div className="flex-grow">
              <h2 className="text-xl font-semibold mb-2">
                <a href={`/blog/${post.slug}`} className="hover:text-blue-600">
                  {post.title}
                </a>
              </h2>
              <p className="text-gray-600 mb-3">{post.excerpt}</p>
              <div className="flex items-center text-sm text-gray-500">
                <span>By {post.author}</span>
                <span className="mx-2">•</span>
                <time>{new Date(post.publishedAt).toLocaleDateString()}</time>
                <span className="mx-2">•</span>
                <span className="bg-gray-100 px-2 py-1 rounded text-xs">{post.category}</span>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

// Pagination Component
function Pagination({ 
  currentPage, 
  totalPages, 
  baseUrl,
  searchParams 
}: { 
  currentPage: number; 
  totalPages: number; 
  baseUrl: string;
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const createPageUrl = (page: number) => {
    const params = new URLSearchParams();
    
    Object.entries(searchParams).forEach(([key, value]) => {
      if (key !== 'page' && value) {
        if (Array.isArray(value)) {
          value.forEach(v => params.append(key, v));
        } else {
          params.append(key, value);
        }
      }
    });
    
    if (page > 1) params.append('page', page.toString());
    
    return `${baseUrl}${params.toString() ? `?${params.toString()}` : ''}`;
  };

  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center items-center space-x-2 mt-8">
      {currentPage > 1 && (
        <a
          href={createPageUrl(currentPage - 1)}
          className="px-3 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
        >
          Previous
        </a>
      )}
      
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <a
          key={page}
          href={createPageUrl(page)}
          className={`px-3 py-2 border rounded-md ${
            page === currentPage
              ? 'bg-blue-600 text-white border-blue-600'
              : 'border-gray-300 hover:bg-gray-50'
          }`}
        >
          {page}
        </a>
      ))}
      
      {currentPage < totalPages && (
        <a
          href={createPageUrl(currentPage + 1)}
          className="px-3 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
        >
          Next
        </a>
      )}
    </div>
  );
}
