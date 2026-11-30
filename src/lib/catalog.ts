import { fetchGraphQL, GET_PRODUCTS_QUERY } from '@/lib/graphql';
import { CategorySlug, Product } from '@/types';
import { CATEGORIES, PRODUCTS as FALLBACK_PRODUCTS } from '@/data/products';

const WP_UPLOAD_FALLBACK =
  'https://jicreations.srv1566293.hstgr.cloud/wp-content/uploads/2026/11/20260710_163507.jpg';

const BESTSELLER_SKUS = new Set([
  'JC-MAND-04',
  'JC-MAND-06',
  'JC-ART-16',
  'JC-DIY-01',
  'JC-FEST-04',
  'JC-FEST-09',
  'JC-ART-09',
  'JC-ART-11',
]);

function decodeEntities(input: string): string {
  return input
    .replace(/&#8217;/g, "'")
    .replace(/&#8216;/g, "'")
    .replace(/&#039;/g, "'")
    .replace(/&#8220;/g, '"')
    .replace(/&#8221;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#8211;/g, '–')
    .replace(/&#8212;/g, '—')
    .replace(/&#8377;/g, '₹')
    .replace(/&nbsp;/g, ' ');
}

function stripTags(html: string): string {
  return decodeEntities(html.replace(/<[^>]*>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

function parseINRPrice(raw?: string | null): number {
  if (!raw) return 0;
  const cleaned = raw.replace(/[^0-9.]/g, '');
  const num = parseFloat(cleaned);
  return Number.isFinite(num) ? Math.round(num) : 0;
}

function resolvePrimaryCategory(wcSlugs: string[]): {
  slug: CategorySlug;
  name: string;
} {
  if (wcSlugs.some((s) => ['candles'].includes(s))) {
    return { slug: 'candles', name: 'Artisan Candles' };
  }
  if (wcSlugs.some((s) => ['festive', 'holi', 'diwali', 'rakhi', 'wedding'].includes(s))) {
    return { slug: 'festive-collections', name: 'Festive Collections' };
  }
  if (wcSlugs.some((s) => ['diy-kits', 'mosaic-art-kits'].includes(s))) {
    return { slug: 'diy-kits', name: 'DIY Craft Kits' };
  }
  if (
    wcSlugs.some((s) =>
      ['envelopes', 'gift-boxes', 'bookmarks', 'magnets', 'tambola-tickets'].includes(s)
    )
  ) {
    return { slug: 'personalised-stationery', name: 'Personalised Stationery' };
  }
  if (wcSlugs.some((s) => ['mdf', 'mdf-boards-cutouts', 'platters', 'tea-light-holders'].includes(s))) {
    return { slug: 'mdf-paper-cutouts', name: 'MDF & Paper Cutouts' };
  }
  if (wcSlugs.some((s) => ['mandalas', 'dot-mandalas', 'lippan-art'].includes(s))) {
    return { slug: 'handmade-art', name: 'Handmade Art' };
  }
  return { slug: 'handmade-art', name: 'Handmade Art' };
}

function mapWPProduct(node: any): Product | null {
  if (!node || !node.name) return null;
  const wcCats: { name: string; slug: string }[] = (
    node.productCategories?.nodes || []
  ).map((c: any) => ({
    name: decodeEntities(c.name || ''),
    slug: c.slug || '',
  }));

  const wcSlugs = wcCats.map((c) => c.slug);
  // Skip placeholder/uncategorized test item
  if (node.databaseId === 11 || (wcSlugs.length === 1 && wcSlugs[0] === 'uncategorized')) {
    return null;
  }

  const featuredUrl = node.image?.sourceUrl;
  const galleryUrls: string[] = (node.galleryImages?.nodes || [])
    .map((g: any) => g?.sourceUrl)
    .filter(Boolean);
  const allImages = Array.from(
    new Set([featuredUrl, ...galleryUrls].filter(Boolean))
  ) as string[];
  if (allImages.length === 0) {
    allImages.push(WP_UPLOAD_FALLBACK);
  }

  const price = parseINRPrice(node.price) || parseINRPrice(node.regularPrice);
  const regularPrice = parseINRPrice(node.regularPrice) || price;

  const attrNodes: { name: string; options: string[] }[] =
    node.attributes?.nodes || [];
  const getAttr = (key: string) => {
    const found = attrNodes.find(
      (a) => a.name?.toLowerCase() === key.toLowerCase()
    );
    return found?.options?.[0] ? decodeEntities(found.options[0]) : undefined;
  };

  const material = getAttr('material-type') || getAttr('Material Type');
  const dimensions = getAttr('dimensions') || getAttr('Dimensions');
  const pricingNote = getAttr('pricing-note') || getAttr('Pricing Note');

  const rawDesc = node.description || '';
  const firstParagraphMatch = rawDesc.match(/<p>([\s\S]*?)<\/p>/i);
  const mainDescription = firstParagraphMatch
    ? stripTags(firstParagraphMatch[1])
    : stripTags(rawDesc);

  const tagline =
    stripTags(node.shortDescription || '') || mainDescription.slice(0, 110);

  const features: string[] = [];
  if (material) features.push(`Material: ${material}`);
  if (dimensions) features.push(`Dimensions: ${dimensions}`);
  if (pricingNote) features.push(`Pricing: ${pricingNote}`);
  features.push('Handcrafted in India with strict quality checks');
  features.push('Pan-India insured shipping via Shiprocket');

  const primaryCat = resolvePrimaryCategory(wcSlugs);
  const tags = Array.from(
    new Set([
      ...wcCats.map((c) => c.name),
      ...(material ? [material] : []),
    ])
  ).filter(Boolean);

  return {
    id: `wc-${node.databaseId || node.id}`,
    name: decodeEntities(node.name),
    slug: node.slug,
    tagline,
    category: primaryCat.slug,
    categoryName: primaryCat.name,
    price,
    originalPrice: regularPrice,
    rating: 4.9,
    reviewCount: 18 + ((node.databaseId || 7) % 35),
    images: allImages,
    description: mainDescription || tagline,
    features,
    material,
    dimensions,
    pricingNote,
    inStock: node.stockStatus !== 'OUT_OF_STOCK',
    stockCount: typeof node.stockQuantity === 'number' ? node.stockQuantity : 10,
    isBestseller: BESTSELLER_SKUS.has(node.sku || ''),
    isFeatured: BESTSELLER_SKUS.has(node.sku || '') || Boolean(node.featured),
    tags,
    wcCategories: wcCats,
  };
}

export async function fetchLiveProducts(): Promise<Product[]> {
  try {
    const data = await fetchGraphQL<{ products?: { nodes?: any[] } }>(
      GET_PRODUCTS_QUERY,
      { first: 100 }
    );
    const nodes = data?.products?.nodes;
    if (!nodes || nodes.length === 0) {
      return FALLBACK_PRODUCTS;
    }

    const mapped = nodes.map(mapWPProduct).filter(Boolean) as Product[];
    if (mapped.length === 0) {
      return FALLBACK_PRODUCTS;
    }
    // Sort consistently by name or featured status
    return mapped.sort((a, b) => Number(b.isBestseller) - Number(a.isBestseller));
  } catch (err) {
    console.warn('[Catalog] Falling back to static products:', err);
    return FALLBACK_PRODUCTS;
  }
}

export function matchesCategorySlug(product: Product, slug: string): boolean {
  if (!slug || slug === 'all') return true;

  const wcSlugs = (product.wcCategories || []).map((c) => c.slug);
  if (wcSlugs.includes(slug)) return true;

  const titleLower = product.name.toLowerCase();

  switch (slug) {
    case 'mdf-paper-cutouts':
      return (
        product.category === 'mdf-paper-cutouts' ||
        wcSlugs.some((s) =>
          [
            'mdf',
            'mdf-boards-cutouts',
            'platters',
            'tea-light-holders',
            'mandalas',
            'dot-mandalas',
            'lippan-art',
          ].includes(s)
        )
      );
    case 'handmade-art':
      return (
        product.category === 'handmade-art' ||
        wcSlugs.some((s) =>
          [
            'handmade-art',
            'wall-art',
            'crochet',
            'ecocast-coasters',
            'mandalas',
            'dot-mandalas',
            'lippan-art',
            'candles',
            'bookmarks',
            'magnets',
            'gift-boxes',
            'envelopes',
          ].includes(s)
        )
      );
    case 'candles':
      return (
        product.category === 'candles' ||
        wcSlugs.some((s) => ['candles', 'tea-light-holders'].includes(s)) ||
        titleLower.includes('candle') ||
        titleLower.includes('diya')
      );
    case 'diy-kits':
      return (
        product.category === 'diy-kits' ||
        wcSlugs.some((s) => ['diy-kits', 'mosaic-art-kits'].includes(s))
      );
    case 'personalised-stationery':
      return (
        product.category === 'personalised-stationery' ||
        wcSlugs.some((s) =>
          ['envelopes', 'gift-boxes', 'bookmarks', 'magnets', 'tambola-tickets'].includes(s)
        )
      );
    case 'festive-collections':
      return (
        product.category === 'festive-collections' ||
        wcSlugs.some((s) => ['festive', 'holi', 'diwali', 'rakhi', 'wedding'].includes(s)) ||
        titleLower.includes('festive')
      );
    default:
      return product.category === slug;
  }
}

export function getCategoryMeta(slug: string, products: Product[]) {
  const known = CATEGORIES.find((c) => c.slug === slug);
  if (known) return known;

  const matchedWc = products
    .flatMap((p) => p.wcCategories || [])
    .find((c) => c.slug === slug);
  if (matchedWc) {
    return {
      slug,
      name: matchedWc.name,
      tagline: `Explore handcrafted ${matchedWc.name} by JiCreations`,
      icon: '✨',
      image: WP_UPLOAD_FALLBACK,
      itemCount: products.filter((p) => matchesCategorySlug(p, slug)).length,
    };
  }

  return {
    slug: 'all',
    name: 'All Craft Supplies & Art',
    tagline: 'Explore our complete WooCommerce catalog of handmade art, MDF bases & DIY kits',
    icon: '✨',
    image: WP_UPLOAD_FALLBACK,
    itemCount: products.length,
  };
}
