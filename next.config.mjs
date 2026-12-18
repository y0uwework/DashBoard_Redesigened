// Enable polling-based file watching; more reliable on OneDrive/synced folders
// than native filesystem events.
process.env.WATCHPACK_POLLING = process.env.WATCHPACK_POLLING || "true";

/** @type {import('next').NextConfig} */
export default {
  reactStrictMode: true,
  webpack: (config, { dev }) => {
    if (dev) {
      config.cache = false;
    }
    return config;
  },
};
