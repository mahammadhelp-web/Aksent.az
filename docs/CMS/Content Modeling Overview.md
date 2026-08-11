We will use a combination of Single Types, Collection Types, and Components to model the site content:

Single Types: For unique, one-off content entries (e.g. Home page, global settings). Strapi ensures only one entry exists for these
strapi.io
. This fits pages like Home or an About page that appear once, and global config like SiteSettings.

Collection Types: For repeatable content that has multiple entries (e.g. Services, Projects, Blog posts)
strapi.io
strapi.io
. Each entry in a collection represents an item (a service, a project, etc.).

Components: Reusable groups of fields for structured data used in multiple places
strapi.io
. For example, we’ll create an SEO component to hold meta title/description and share image, and use it in various content types
strapi.io
. Similarly, components for things like FAQ items or CTA sections help avoid duplicating fields.

Following these patterns ensures consistency and reusability. Use Single Types when content exists only once (e.g. global settings), use Collection Types for lists of similar items, and use Components for repeating field groups like SEO or links
strapi.io
.