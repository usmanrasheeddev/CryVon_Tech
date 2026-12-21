export const SITE_ORIGIN = "https://getcryvon.tech";
export const ECOMMERCE_PATH = "/services/ecommerce-website-development";
export const PUBLIC_PATHS = [
  "/", "/services", ECOMMERCE_PATH, "/projects", "/tech", "/team", "/careers", "/online-coaching", "/contact",
];
export const absoluteSiteUrl = path => new URL(path, SITE_ORIGIN).href;
