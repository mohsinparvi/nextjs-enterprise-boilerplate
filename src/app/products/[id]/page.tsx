import { generateServerMetadata } from "@/lib/seo";

// Example Product type
interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
}

// Server-side data fetching
async function getProduct(id: string): Promise<Product> {
  const res = await fetch(`https://api.example.com/products/${id}`, {
    next: { revalidate: 3600 }, // Cache for 1 hour
  });
  
  if (!res.ok) {
    throw new Error("Failed to fetch product");
  }
  
  return res.json();
}

// Generate metadata using server-side data
export async function generateMetadata({ params }: { params: { id: string } }) {
  return generateServerMetadata(
    () => getProduct(params.id),
    (product: Product) => ({
      title: product.name,
      description: product.description,
      image: product.image,
      url: `/products/${product.id}`,
      keywords: ["product", product.name.toLowerCase()],
    })
  );
}

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await getProduct(params.id);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
      <p className="text-gray-600 mb-6">{product.description}</p>
      <div className="text-2xl font-semibold">${product.price}</div>
    </div>
  );
}
