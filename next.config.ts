import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Local placeholder banners/avatar are SVGs — allow Next/Image to
    // optimize them safely. Replace with raster photos in production
    // if you'd rather not enable this.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
