export const SHOPIFY_GRAPHQL_QUERIES = {
  FETCH_PRODUCT: `#graphql
    query GetProduct($id: ID!) {
      product(id: $id) {
        id
        title
        metafields(first: 3) {
          edges {
            node {
              namespace
              key
              value
            }
          }
        }
      }
    }`,
};
