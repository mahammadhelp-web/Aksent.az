Next.js Frontend Implementation Notes

(Although not explicitly asked, here we briefly tie the plan to the Next.js App Router usage since it was mentioned.)

We will use Next.js 13+ App Router, organizing pages in the app directory. Each major route (services, portfolio, blog, etc.) will be a segment in app.

Dynamic routes for [slug] will be used for service, project, and blog detail pages. We will use generateStaticParams to pre-build these routes. The slug values will come from the Strapi entries (fetched via API or a build script).

Layout and shared data: The App Router allows creating a layout that wraps pages. We can fetch SiteSettings in the root layout (or a higher layout) so that header, footer, and possibly SEO default logic can use it. For instance, the <header> and <footer> components can be rendered in the layout using SiteSettings content (navigation links, logo, etc.). This saves us from passing that data to every page manually.

SSG vs SSR: We intend to pre-render (SSG) all pages. If some content needs to update often (e.g. blog might get new posts), we can consider ISR. But likely we’ll use webhook-based rebuilds for simplicity.

CTA and linking: Ensure that internal links (like “View Portfolio” button in About Us section on home, which should link to the PortfolioPage) use Next <Link> and match the slug. Because the CMS will store just a URL or maybe we could allow them to pick a reference (Strapi doesn't natively support an internal link picker without a plugin, so storing a URL string /portfolio is fine).

Testing & Preview: During development, we can use the Strapi content directly at localhost:1337 for API. For preview mode (if needed), Next can fetch draft content using an API token and preview secret. If editors want to preview unpublished changes, we’d implement Next Preview Mode toggling fetch from draft. This is an advanced feature we can set up if needed.

App Router Metadata API: Next.js App Router provides a way to define metadata either statically or dynamically per route. We will utilize the dynamic approach:

Export generateMetadata({ params }) in the dynamic route components. Inside, fetch the SEO fields for the item identified by params (or possibly simpler: fetch the item data in the page and pass to generateMetadata).

Then return an object with title, description, etc. Next will use that to render <head>. For example, Next’s docs show usage like:

export async function generateMetadata({ params }) {
  const data = await fetch(...); // e.g. service by slug
  return {
    title: data.seo.metaTitle,
    description: data.seo.metaDescription,
    openGraph: {
      images: data.seo.shareImage?.url,
    },
    alternates: { canonical: data.seo.canonicalUrl },
  };
}


This ties in the CMS SEO component data directly
strapi.io
. We should handle fallback if data.seo is null (then use global default from SiteSettings).

We will also ensure to handle 404 for not found content (if a slug is wrong). Next can generate a notFound if data fetching returns empty.

Finally, after implementing according to this plan, we will have a well-structured content architecture:
The CMS (Strapi + Postgres) provides a clean content model with single types for each page and collection types for repeating content, all connected via relations and enriched with SEO data
strapi.io
. The frontend (Next.js) will statically render pages using this content, ensuring fast load and SEO-friendly output. By using global settings and components, we avoid duplication and make content management easier for editors
strapi.io
strapi.io
.