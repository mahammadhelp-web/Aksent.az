Collection Types (Repeatable Content)

We will create these Collection Types for content that has multiple entries:

Service (collection): Each entry is a service the company offers.

Fields:

Name (string) – name of the service (used as title).

Slug (UID field, unique) – for generating the service detail page URL (e.g. “web-design”). This can auto-generate from Name
strapi.io
.

ShortDescription (text) – a brief summary of the service (shown on listings and home page).

Description (rich text or Markdown) – a detailed description of the service, used on the service detail page’s “About this service” section.

HeroImage (media) – an image for the top banner or hero of the service page. (The Service detail hero has no text overlay, but we might use a striking image or background here.)

GalleryImages (media, multiple) – a set of images to show in a gallery for this service. (This could also be a component or just an array of media files. Using a media field with multiple selection is simplest for images.)

CTA Text and CTA Link (string and URL) – a call-to-action for the service “about” section. For example, after describing the service, a CTA like “Get started” or “Contact us for this service”. If not needed, this can be optional.

FAQ Items (component, repeatable) – a list of frequently asked questions & answers related to this service. Each FAQ Item component will have a Question (text) and Answer (rich text or text). We embed this in the service entry so that each service can have its own Q&A list. (This avoids needing a separate FAQ collection unless we wanted to manage all FAQs globally. Here they seem specific to each service.)

RelatedProjects (relation to Projects) – (Optional, via relation) A connection to portfolio projects that are relevant to this service. If we want to showcase case studies on a service page, we can link projects here. This could be a many-to-many relation: each Service can have multiple Projects, and each Project can relate to multiple Services it involved. (For example, a “Web Design” service page might show 2-3 projects that were web design projects.) This relation can be used to populate the Portfolio preview section on the service detail page. If the content editors prefer manual control, they can select specific projects per service. Alternatively, we could derive this by tagging projects with their service (see Project below). We will set up the relation in a way that it’s easy to query from either side (Strapi supports many-to-many)
strapi.io
.

SEO (component) – SEO metadata for the service detail page (meta title, description, etc.). If not filled, front-end can fall back to the service Name and an excerpt of Description.

Why Us (Service) – We will not store the “Why Choose Us” benefit cards content in each service entry, since the user mentioned it’s standard across all service pages and only the home page had a different set. Instead, the service pages will all display a common set of 4 benefit cards (with text explaining the company’s strengths). We will manage that content globally (likely in SiteSettings). This way, if those benefit points need editing, it’s done once and reflected on all service detail pages. (E.g., SiteSettings could have a repeatable component ServiceBenefit with title & subtitle for each of the 4 items used on service pages.)

Project (Portfolio items collection): Each entry is a project case study or portfolio item.

Fields:

Name (string) – project title/name.

Slug (UID, unique) – for the project detail page URL.

Subtitle (text) – a short tagline or description of the project (shown on listing cards and as subheading on detail).

HeroImage (media) – main image for the project hero banner. Alternatively, we can use one of the gallery images as the hero backdrop.

GalleryImages (media, multiple) – images showcasing the project (for a carousel or grid in the project detail page).

Description/Overview (rich text) – detailed case study content describing the project, what it entailed (not explicitly mentioned by the user, but possibly needed to actually have content under the hero; if not given, we can consider the combination of subtitle and challenge/solution as the content).

Challenge (text or rich text) – description of the challenge faced in the project. The project detail page has a “Challenge” section. We can have:

A small section label (like “Challenge”) – this could be hardcoded or a field.

Challenge Title/Heading (text) – a brief title for the challenge section.

Challenge Description (rich text) – explaining the challenge in detail (if needed, unless the title itself suffices as a one-liner).

Challenge Image (media) – one image illustrating the challenge or initial state.

Solution (text or rich text) – description of the solution provided:

Section label “Solution”.

Solution Title (text) – heading for the solution section.

Solution Description (rich text) – details of the solution (or use title if short).

Solution Images (media, multiple) – two images for the solution section (the design calls for two images side by side presumably).

(If needed, we could also have Results/Outcome fields, but the user didn’t mention, so skipping.)

ServicesUsed (relation to Service) – a many-to-many relation linking which services were involved in this project. This complements the RelatedProjects on Service. For example, a Project entry can be tagged with “Web Design” and “SEO” if those services were provided. This relation makes it easy to query projects by service. We will implement this as a many-to-many (each Project can link to multiple Services, and each Service can have many Projects)
strapi.io
. By establishing this relation, editors can either assign projects on the Service side or services on the Project side (Strapi will synchronize the relation). On the frontend, to populate a service detail’s portfolio section, we can query all projects where services include that service.

CTA Text & URL – if the project is something publicly accessible (like a website link or app), we might include a CTA on the project page (e.g. “Visit Website”). The design mentions a CTA button on the project hero; this likely is such a link. So fields for an optional external link (URL) and link text.

SEO (component) – SEO meta for the project page.

BlogPost (collection): Each entry is a blog post or news article.

Fields:

Title (string).

Slug (UID).

FeaturedImage (media) – main image for the blog card and header.

Date (date) – publication date (could also use createdAt/publishedAt, but an explicit date field allows backdating or scheduling).

Excerpt (text) – short summary for listing (the “subtitle” mentioned for blog cards).

Content (rich text / markdown) – the full blog post content.

Author (relation to a User or a simple text field for author name). If the blog is maintained by the site editors, we might skip a dedicated author content type and just use the default Strapi user who wrote it. But for simplicity, we can have a text field for author name or later a relation if needed.

SEO (component) – meta title, description (could default to title and excerpt if not set).

Blog posts can be listed by date on the BlogPage. We can also allow tagging or categories if needed (not specified, so not including now). If needed in future, Tag or Category collections can be added for blog and related accordingly.

(Optional) FAQ: Since we included FAQ as a component within Service, a separate FAQ collection is not necessary. However, if we wanted a centralized FAQ section or page, we could have an FAQ collection type (with question, answer, maybe category) and then relate it to pages or embed via dynamic zones. For now, each service manages its FAQs internally, and the global “Why Us” on service pages is handled via SiteSettings, so no standalone FAQ or Benefit collections are needed.

All collection types will have Draft & Publish enabled (default in Strapi), so content can be drafted and published. Each will also have an SEO component field. By structuring content with SEO fields attached, we ensure every page (whether built from a single type or a collection entry) can have proper metadata easily maintained in the CMS
strapi.io
.