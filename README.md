# DIKA. Portfolio

Landing page portfolio M Andika Fadhil Eka Putra, dibangun dengan Astro dan TypeScript sebagai static site.

## Development

```bash
npm install
npm run dev
```

## Quality Check

```bash
npm run check
npm audit
npm run build
```

## Production Preview

```bash
npm run preview
```

## Cloudflare Pages

Gunakan konfigurasi berikut saat membuat project di Cloudflare Pages:

- Framework preset: `Astro`
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`
- Node.js: `22.12` atau lebih baru
- Environment variable opsional: `NODE_VERSION=24`

Target custom domain:

```text
port.dikadevit.my.id
```

File `public/_headers` menyediakan security headers dan cache policy untuk aset produksi.

Deployment dan konfigurasi DNS dilakukan secara manual melalui Cloudflare Dashboard.
