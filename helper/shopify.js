import { createAdminApiClient } from "@shopify/admin-api-client";
import config from "../variable/index.js";

export const createShopifyClient = async () => {
  const client = createAdminApiClient({
    storeDomain: config.store_domain,
    apiVersion: "2025-10",
    accessToken: config.admin_api,
  });
  return client;
};
