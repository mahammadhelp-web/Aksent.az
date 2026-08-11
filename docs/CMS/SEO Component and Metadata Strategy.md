SEO Component and Metadata Strategy

We’ve included an SEO component in all relevant content types (pages, services, projects, blog posts). This ensures editors can specify SEO metadata for each page. The structure (fields) of the SEO component is as described in the Components section (metaTitle, metaDescription, etc.).

Using this data in Next.js:

In the Next.js App Router, we can utilize the generateMetadata function in each page (or layout) to produce <head> tags. For example, when rendering a Service detail page, after fetching the service data in a server component, we feed its SEO fields into generateMetadata to set the page <title> and meta description, etc.
strapi.io
. If an entry has no custom SEO filled, we fallback to sensible defaults (like metaTitle = Service name + " | CompanyName", metaDescription = excerpt of description or a default from SiteSettings).

We will also use the SEO data for Open Graph and Twitter Card tags. The shareImage from SEO component will be used as the OG image. If not set, perhaps fall back to a global default OG image (which we can store in SiteSettings, e.g. a default social share image).

Canonical URL: Using the slug and site domain, we can construct the canonical URL if not manually specified.

We should ensure each page has a unique meta title and description for good SEO. The CMS structure supports that by having these fields per entry
strapi.io
.

Consider adding JSON-LD structured data for certain pages (like FAQPage structure if a page has FAQs, or Organization schema for the site). For example, if we have FAQ sections (like on service pages), we could generate an FAQPage schema JSON-LD in the head. The content for that comes from the FAQ items in the CMS. This can improve SEO snippets (Google can show FAQ rich results)
strapi.io
strapi.io
. We can implement this in Next.js by using the data to output <script type="application/ld+json"> tags in the page. While not explicitly requested, it's a good enhancement using the structured content (and Next.js 13 can server-render these safely
strapi.io
).

Global SEO defaults: In SiteSettings, we can have fields for default meta title suffix or default description. For instance, a defaultMetaTitle like “Company Name – Digital Solutions” and a defaultMetaDescription. These can be used if a specific page’s SEO is not set. Also, possibly a default fallbackShareImage (like a company logo or generic image) for pages that don’t have one. This ensures no page goes without meta tags.

We should also generate a sitemap.xml listing all the pages and posts. There are plugins or we can generate one at build time using the data. The sitemap will use the slugs from all collections and known single pages.

By centralizing SEO fields in the content model, editors can manage metadata easily without code changes
strapi.io
. This approach is recommended to keep SEO workflow scalable
strapi.io
. We’ll verify that each page’s meta tags output correctly by testing (Next.js and Strapi guide to SEO confirms this pattern
strapi.io
).