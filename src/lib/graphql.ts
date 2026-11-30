/**
 * Headless WordPress / WooCommerce GraphQL Client Layer
 * Endpoint configured for Hostinger WordPress instance.
 */

const WP_GRAPHQL_ENDPOINT =
  process.env.NEXT_PUBLIC_WORDPRESS_GRAPHQL_URL ||
  'https://jicreations.srv1566293.hstgr.cloud/graphql';

export async function fetchGraphQL<T = any>(query: string, variables?: Record<string, any>): Promise<T | null> {
  try {
    const res = await fetch(WP_GRAPHQL_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(process.env.WORDPRESS_AUTH_REFRESH_TOKEN && {
          Authorization: `Bearer ${process.env.WORDPRESS_AUTH_REFRESH_TOKEN}`,
        }),
      },
      body: JSON.stringify({ query, variables }),
      next: { revalidate: 60 }, // ISR 60 seconds
    });

    if (!res.ok) {
      console.warn(`[WPGraphQL Error] HTTP ${res.status}`);
      return null;
    }

    const { data, errors } = await res.json();
    if (errors) {
      console.error('[WPGraphQL Errors]', errors);
      return null;
    }

    return data as T;
  } catch (err) {
    console.warn('[WPGraphQL Connection Notice] Using local high-fidelity fallback dataset:', err);
    return null;
  }
}

export const GET_PRODUCTS_QUERY = `
  query GetProducts($first: Int = 100, $categorySlug: String) {
    products(first: $first, where: { category: $categorySlug }) {
      nodes {
        id
        databaseId
        name
        slug
        sku
        featured
        shortDescription
        description
        image {
          sourceUrl
          altText
        }
        galleryImages {
          nodes {
            sourceUrl
          }
        }
        productCategories {
          nodes {
            name
            slug
          }
        }
        ... on ProductWithAttributes {
          attributes {
            nodes {
              name
              options
            }
          }
        }
        ... on SimpleProduct {
          price
          regularPrice
          salePrice
          stockStatus
          stockQuantity
        }
        ... on VariableProduct {
          price
          regularPrice
          salePrice
          stockStatus
          variations {
            nodes {
              id
              name
              price
              stockQuantity
            }
          }
        }
      }
    }
  }
`;

export const CREATE_ORDER_MUTATION = `
  mutation CreateOrder($input: CreateOrderInput!) {
    createOrder(input: $input) {
      order {
        databaseId
        orderNumber
        status
        total
      }
    }
  }
`;
