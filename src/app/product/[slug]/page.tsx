import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { fetchLiveProducts } from '@/lib/catalog';
import ProductDetailClient from '@/components/product/ProductDetailClient';

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const products = await fetchLiveProducts();
  const product = products.find((p) => p.slug === slug);
  if (!product) {
    return { title: 'Product Not Found | JiCreations' };
  }
  return {
    title: `${product.name} | JiCreations`,
    description: product.tagline,
    openGraph: {
      title: product.name,
      description: product.tagline,
      images: product.images[0] ? [{ url: product.images[0] }] : [],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const products = await fetchLiveProducts();
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter((p) => p.slug !== product.slug && p.category === product.category)
    .slice(0, 4);

  return <ProductDetailClient product={product} relatedProducts={relatedProducts} />;
}
