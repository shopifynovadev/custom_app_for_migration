import { config } from "dotenv";
config();

export default {
  port: process.env.PORT,
  base_url: process.env.BASE_URL,
  database_url: process.env.DATABASE_URL,
  store_domain: process.env.STORE_DOMAIN,
  admin_api: process.env.ADMIN_API,
};
