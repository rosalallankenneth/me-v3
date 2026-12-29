import type { NextConfig } from "next";

// Pages supplies an empty path for a custom domain and /repo for a project site.
const pagesPath = process.env.NEXT_PUBLIC_PAGES_BASE_PATH;
const config: NextConfig = {
  devIndicators: false,
  basePath: pagesPath ?? "",
  output: pagesPath === undefined ? undefined : "export",
};
export default config;
