import { Product, Workshop } from '@/types';

interface ProductJsonLdProps {
  product: Product;
}

export function ProductJsonLd({ product }: ProductJsonLdProps) {
  const schema = {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    name: product.name,
    image: product.images,
    description: product.description,
    sku: product.id,
    brand: {
      '@type': 'Brand',
      name: 'JiCreations',
    },
    offers: {
      '@type': 'Offer',
      url: `https://jicreations.com/product/${product.slug}`,
      priceCurrency: 'INR',
      price: product.price,
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface WorkshopJsonLdProps {
  workshop: Workshop;
}

export function WorkshopJsonLd({ workshop }: WorkshopJsonLdProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: workshop.title,
    description: workshop.tagline,
    image: workshop.images,
    startDate: '2026-09-27T16:00:00+05:30',
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode:
      workshop.mode.includes('Online')
        ? 'https://schema.org/OnlineEventAttendanceMode'
        : 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'VirtualLocation',
      url: 'https://jicreations.com/workshops',
    },
    offers: {
      '@type': 'Offer',
      price: workshop.priceWorkshopOnly,
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      url: `https://jicreations.com/workshops/${workshop.slug}`,
    },
    performer: {
      '@type': 'Person',
      name: workshop.instructor.name,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function OrganizationJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'JiCreations',
    url: 'https://jicreations.com',
    logo: 'https://jicreations.com/logo.jpeg',
    slogan: 'Crafting Happiness',
    sameAs: [
      'https://www.instagram.com/jicreations',
      'https://www.facebook.com/jicreations',
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
