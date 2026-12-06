import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // GitHub Pages serves plain files: emit a fully static site.
  output: 'export',
  // Emit /about/index.html rather than /about.html so URLs work without a rewrite layer.
  trailingSlash: true,
  images: {
    // A static export has no server to resize an image, so the smaller copies
    // kept beside the large ones in public/ (listed in lib/image-variants.json)
    // are offered to the browser through lib/image-loader.ts: a phone takes a
    // phone-sized file.
    loader: 'custom',
    loaderFile: './lib/image-loader.ts',
    // The widths copies are written at, and the widest original: above the
    // last copy the loader answers with the original, so a large screen at
    // twice its density still gets the whole file. No smaller sizes: the
    // smallest copy is 640px, and a hint below that would only repeat it.
    deviceSizes: [640, 960, 1280, 1920, 2880],
    imageSizes: [],
  },
  experimental: {
    // The site has three root layouts (the language gate, [locale], and this
    // 404), so there is no single layout a not-found page could render in.
    globalNotFound: true,
  },
};

export default nextConfig;
