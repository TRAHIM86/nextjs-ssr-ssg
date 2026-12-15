import type { NextConfig } from "next";

// Плагин next-intl
import createNextIntlPlugin from "next-intl/plugin";

// Инициализация плагина
const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// Обернуть nextConfig в withNextIntl перед экспортом !!
export default withNextIntl(nextConfig);
