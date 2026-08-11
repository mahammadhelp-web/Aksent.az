# Static Export with Next.js (App Router)

This project has been configured to support both dynamic deployments on Vercel and fully static HTML exports for hosting on static-only providers.

## Prerequisites

- Node.js (Current or LTS version)
- dependencies installed (`npm install`)

## Build Modes

### 1. Normal Mode (Vercel)
This build mode preserves all dynamic features, server actions, and image optimization provided by Vercel or a Node.js server.
- **Command**: `npm run build` or `npm run build:vercel`
- **Output**: `.next` directory (standard Next.js build artifact)
- **Features**: Includes SSR, API routes (if added), Image Optimization via server, etc.

### 2. Export Mode (Static HTML)
This build mode generates a strictly static HTML/CSS/JS output suitable for hosting on any static file server (e.g. S3, GitHub Pages, Netlify static, etc.).
- **Command**: `npm run export:out`
- **Output**: `out/` directory
- **Configuration Changes**:
  - `output: 'export'`
  - `trailingSlash: true`
  - `images: { unoptimized: true }` (because static hosting cannot optimize images on the fly)
- **Features**: 
  - Dynamic routes must be pre-rendered at build time (use `generateStaticParams`).
  - No server-side runtime (no `cookies()`, `headers()`, `getServerSideProps` at runtime).
  - API routes are NOT included in the export.

## Troubleshooting

### Images Not Loading
In `export:out` mode, `next/image` is automatically set to `unoptimized: true`. This means images will be served as-is from the `public` folder or imported assets. If you see broken images, ensure they are placed correctly in `public/`.

### Dynamic Routes
If you add dynamic routes (e.g. `app/[slug]/page.tsx`), you MUST implement `generateStaticParams()` to tell Next.js which paths to generate at build time. Failure to do so will cause the static export to fail or produce an empty folder for that route.

### Environment Variables
Use `NEXT_PUBLIC_` prefix for variables needed in the browser. 
The build command `npm run export:out` sets `NEXT_EXPORT=1`, which triggers the conditional configuration in `next.config.ts`.

## Deployment
- To deploy to Vercel: simply push your code. Vercel uses `npm run build` by default.
- To deploy statically (e.g. to a VPS or another host):
  1. Run `npm run export:out`
  2. Upload the contents of the `out/` folder to your web server/bucket root.
