export type ShopifyImage = {
  id: string;
  url: string;
  altText: string | null;
};

export type ShopifyVariant = {
  id: string;
  title: string;
  sku: string | null;
  price: { amount: string; currencyCode: string };
  compareAtPrice: { amount: string; currencyCode: string } | null;
  availableForSale: boolean;
  selectedOptions: Array<{ name: string; value: string }>;
};

export type ShopifyOption = {
  name: string;
  values: string[];
};

export type ShopifyCollectionRef = {
  handle: string;
  title: string;
};

export type ShopifyProduct = {
  id: string;
  title: string;
  handle: string;
  description: string;
  descriptionHtml: string;
  productType: string;
  tags: string[];
  vendor: string;
  availableForSale: boolean;
  featuredImage: ShopifyImage | null;
  images: {
    edges: Array<{ node: ShopifyImage }>;
  };
  options: ShopifyOption[];
  variants: {
    edges: Array<{ node: ShopifyVariant }>;
  };
  collections: {
    edges: Array<{ node: ShopifyCollectionRef }>;
  };
  priceRange: {
    minVariantPrice: { amount: string; currencyCode: string };
    maxVariantPrice: { amount: string; currencyCode: string };
  };
  compareAtPriceRange: {
    minVariantPrice: { amount: string; currencyCode: string };
  };
};

// ── Core fetch ───────────────────────────────────────────────
export async function shopifyFetch(query: string, variables?: Record<string, unknown>) {
  const domain = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN;
  const token = import.meta.env.VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN;

  const endpoint = `https://${domain}/api/2024-04/graphql.json`;

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": token,
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!res.ok) {
    const text = await res.text();
    console.error("[Shopify] Error response:", text);
    throw new Error(`Shopify API error: ${res.status}`);
  }

  const json = await res.json();

  if (json.errors) {
    console.error("[Shopify] GraphQL errors:", json.errors);
    throw new Error(json.errors[0]?.message ?? "GraphQL error");
  }

  console.log("[Shopify] data received:", json.data);
  return json;
}
// ── Product fragment ─────────────────────────────────────────
const PRODUCT_FRAGMENT = `
  fragment ProductFields on Product {
    id
    title
    handle
    description
    descriptionHtml
    productType
    tags
    vendor
    availableForSale
    featuredImage {
      id
      url
      altText
    }
    images(first: 12) {
      edges {
        node {
          id
          url
          altText
        }
      }
    }
    options {
      name
      values
    }
    variants(first: 10) {
      edges {
        node {
          id
          title
          sku
          price {
            amount
            currencyCode
          }
          compareAtPrice {
            amount
            currencyCode
          }
          availableForSale
          selectedOptions {
            name
            value
          }
        }
      }
    }
    collections(first: 1) {
      edges {
        node {
          handle
          title
        }
      }
    }
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
      maxVariantPrice {
        amount
        currencyCode
      }
    }
    compareAtPriceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
  }
`;

// ── Get all products ─────────────────────────────────────────
export async function getProducts(first = 24): Promise<ShopifyProduct[]> {
  const data = await shopifyFetch(`
    ${PRODUCT_FRAGMENT}
    {
      products(first: ${first}) {
        edges {
          node {
            ...ProductFields
          }
        }
      }
    }
  `);

  return data.data.products.edges.map((e: { node: ShopifyProduct }) => e.node);
}

// ── Get products by collection handle ───────────────────────
export async function getCollectionProducts(handle: string, first = 24): Promise<ShopifyProduct[]> {
  const products: ShopifyProduct[] = [];
  let hasNextPage = true;
  let endCursor: string | null = null;

  while (hasNextPage) {
    const data = await shopifyFetch(
      `
      ${PRODUCT_FRAGMENT}

      query CollectionProducts($handle: String!, $first: Int!, $after: String) {
        collection(handle: $handle) {
          title
          products(first: $first, after: $after) {
            edges {
              node {
                ...ProductFields
              }
            }
            pageInfo {
              hasNextPage
              endCursor
            }
          }
        }
      }
      `,
      { handle, first, after: endCursor },
    );

    if (!data.data.collection) {
      console.warn(`[Shopify] Collection "${handle}" not found — returning empty array`);
      return [];
    }

    const pageProducts = data.data.collection.products.edges.map(
      (e: { node: ShopifyProduct }) => e.node,
    );
    products.push(...pageProducts);

    hasNextPage = data.data.collection.products.pageInfo.hasNextPage;
    endCursor = data.data.collection.products.pageInfo.endCursor;
  }

  return products;
}

// ── Get single product by handle ────────────────────────────
export async function getProductByHandle(handle: string): Promise<ShopifyProduct | null> {
  const data = await shopifyFetch(
    `
    ${PRODUCT_FRAGMENT}

    query ProductByHandle($handle: String!) {
      product(handle: $handle) {
        ...ProductFields
      }
    }
    `,
    { handle },
  );

  return data.data.product ?? null;
}
export async function getProductsByHandles(
  handles: string[],
): Promise<Array<ShopifyProduct | null>> {
  if (handles.length === 0) {
    return [];
  }

  const variables = handles.reduce<Record<string, string>>((acc, handle, index) => {
    acc[`handle${index}`] = handle;
    return acc;
  }, {});

  const variableDefinitions = handles.map((_, index) => `$handle${index}: String!`).join(", ");

  const productQueries = handles
    .map(
      (_, index) =>
        `product${index}: product(handle: $handle${index}) {\n        ...ProductFields\n      }`,
    )
    .join("\n");

  const data = await shopifyFetch(
    `
    ${PRODUCT_FRAGMENT}

    query ProductsByHandles(${variableDefinitions}) {
      ${productQueries}
    }
    `,
    variables,
  );

  return handles.map((_, index) => data.data[`product${index}`] ?? null);
}

export async function createCheckout(
  variantId: string,
  quantity: number,
): Promise<string> {
  const data = await shopifyFetch(
    `
    mutation CreateCart($lines: [CartLineInput!]!) {
      cartCreate(input: { lines: $lines }) {
        cart {
          id
          checkoutUrl
        }
        userErrors {
          field
          message
        }
      }
    }
    `,
    { lines: [{ merchandiseId: variantId, quantity }] },
  );

  const cartCreate = data.data.cartCreate;
  const checkoutUrl = cartCreate?.cart?.checkoutUrl;
  const errors = cartCreate?.userErrors ?? [];

  if (checkoutUrl) {
    return checkoutUrl;
  }

  const message = errors.map((error: { message: string }) => error.message).join(" ") || "Unable to create checkout.";
  throw new Error(message);
}

// ── Format price helper ──────────────────────────────────────
export function formatShopifyPrice(amount: string): string {
  return "₹" + Math.round(Number(amount)).toLocaleString("en-IN");
}
