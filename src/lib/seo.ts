import type { Metadata } from "next";

export const siteConfig = {
  name: "Next.js Enterprise App",
  description: "Production-ready Next.js application with enterprise architecture",
  url: "https://your-domain.com",
  ogImage: "https://your-domain.com/og.jpg",
  author: "Your Company",
  keywords: ["Next.js", "TypeScript", "Enterprise", "React", "Production"],
};

export interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  keywords?: string[];
  author?: string;
  noIndex?: boolean;
}

export function generateMetadata(props: SEOProps = {}): Metadata {
  const {
    title,
    description = siteConfig.description,
    image = siteConfig.ogImage,
    url = siteConfig.url,
    keywords = siteConfig.keywords,
    author = siteConfig.author,
    noIndex = false,
  } = props;

  const metaTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.name;

  return {
    title: metaTitle,
    description,
    keywords,
    authors: [{ name: author }],
    creator: author,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      title: metaTitle,
      description,
      siteName: siteConfig.name,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: metaTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description,
      images: [image],
      creator: "@yourhandle",
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

// Server-side metadata generation for dynamic content
export async function generateServerMetadata<T>(
  dataFetcher: () => Promise<T>,
  transformer: (data: T) => SEOProps
): Promise<Metadata> {
  try {
    const data = await dataFetcher();
    const seoProps = transformer(data);
    return generateMetadata(seoProps);
  } catch (error) {
    console.error("Error generating server metadata:", error);
    return generateMetadata(); // fallback to defaults
  }
}

export const defaultMetadata = generateMetadata();
