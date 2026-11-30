import { fetchLiveProducts, getCategoryMeta, matchesCategorySlug } from '@/lib/catalog';
import CategoryClient from '@/components/category/CategoryClient';

export const revalidate = 60;

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const allProducts = await fetchLiveProducts();
  const filteredProducts = allProducts.filter((p) => matchesCategorySlug(p, slug));
  const currentCategory = getCategoryMeta(slug, allProducts);

  return (
    <CategoryClient
      slug={slug}
      currentCategory={currentCategory}
      products={filteredProducts}
    />
  );
}
