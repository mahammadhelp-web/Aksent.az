Global Site Settings

The SiteSettings single type holds content and configuration that apply globally or to multiple parts of the site. Structuring this as a single type guarantees there is exactly one set of these settings in the CMS
strapi.io
. Here’s the breakdown of SiteSettings fields:

Site Identity:

Site Name (text) – The company/site name (for use in titles or footer).

Logo (media image) – Site logo file (could have variants for light/dark if needed).

Tagline or Site Subtitle (text) – A short slogan or descriptor for the company (if applicable, can be used in SEO default or footer).

Contact Information:

Address (text or structured as multiple fields like street, city, etc.) – Physical address.

Phone (text).

Email (email).

These can be displayed in footer contact section.

(If multiple offices, could be structured as a component, but likely just one address.)

Social Media Links: A repeatable Link component for each social platform. Fields: platform name (or an icon enum) and URL. We’ll populate this list to display icons in the footer and potentially in the hero section of Home. For example, entries for Facebook, Twitter, LinkedIn, etc. The Home hero’s social icons can be bound to this list (we can either include all or allow a subset specifically flagged for hero – but simplest is use the same list in both places).

Navigation Links: We can manage the header navigation via CMS:

A repeatable Link component for main navigation menu links (e.g. “Home”, “Services”, “Portfolio”, “Blog”, “Contact”). Each with a title and URL/path. This way, if the site structure changes or we add a page, editors can update the menu easily. If the site has a stable small menu, this could also be hardcoded in the front-end, but having it in SiteSettings adds flexibility.

We might have separate link lists for header vs footer, but often they can share (header menu and one column of footer might be the same).

Footer Content:

Footer Intro Section: The top part of footer was described as having a background image, title, subtitle, and CTA. We can include fields in SiteSettings for this:

footerBannerImage (media), footerBannerTitle (string), footerBannerSubtitle (text), footerBannerButtonText and footerBannerButtonLink. This corresponds to that pre-footer call-to-action block that appears just above the actual footer.

Alternatively, since this is very page-specific (only used on footer across all pages), SiteSettings is the right place because it’s global (it will appear on all pages above the footer). Editors can change that message globally.

Footer Columns: We likely have a structured footer with columns:

Column 1: Company/About – Could include the logo (or we just display the same logo), site name, and the tagline/short about text. We might have a field footerAboutText for a short description of the company to put in footer.

Column 2: Navigation links – list of links (we might reuse the Navigation Links list or have a separate one if footer has different links). Possibly the main sections of site.

Column 3: Contact info – we will use the address/phone/email fields here. Optionally, a Google Maps embed link or opening hours if needed (not mentioned, so likely just the contact info text).

Column 4: Social links – icons linking to social media (we have those in Social Media Links field, can display them here).

The column structure doesn’t have to be explicitly modeled as separate fields for each column; we can derive it. For instance, Column 2 can use the Navigation Links list, Column 3 uses Contact fields, Column 4 uses Social Links. So we already have those. Column 1 can use Site Name, tagline, maybe logo (we have those too). So by filling SiteSettings, we inherently cover the footer content.

Legal Links: A list of links for legal pages (Terms & Conditions, Privacy Policy). We can either include these in the Navigation Links list or keep separate. It might be cleaner to have a separate field legalLinks (repeatable Link). Then in the UI, these could be shown as small text links at bottom. We know Terms exists as a page. Privacy Policy might as well be included even if not mentioned (we can prepare for it).

Footer Disclaimer/Text: Perhaps a copyright text field, like “© 2025 CompanyName. All rights reserved.” – This could be generated automatically (with year and name), but if they want custom text, provide a field.

Global “Why Us” for Services: As discussed, we include a field for the benefit cards that are shown on every Service detail page. For example, serviceBenefits (repeatable BenefitCard component, 4 items). This content might say things like “Professional Team – Years of experience”, “Quality Assurance – We prioritize quality”, etc., which apply generally. Editors fill these once, and all service pages can pull from it. (Home has its own separate benefit cards configured on the HomePage entry).

Default SEO: Some projects include default SEO in SiteSettings:

defaultMetaTitle (text) – e.g. “CompanyName – [Tagline]”.

defaultMetaDescription (text).

defaultShareImage (media).

These can be used as fallback for any page that doesn’t have the SEO component filled out. It’s nice to have, though if every page is expected to have custom SEO, it’s optional.

Other Global Config: If we need Google Analytics ID, or social share default settings, those could go here. Not specifically requested, but SiteSettings is the place for any other site-wide configs.

Using SiteSettings:

The front-end will fetch SiteSettings (it’s a single type, typically Strapi exposes it at /api/site-settings or similar). We will populate its fields (like populate=deep to get nested components and media).

Since SiteSettings includes a lot of needed info (logo, footer, default SEO), we might fetch it once at a high level (e.g. in Next.js layout for the whole app) so that it’s available to all pages (App Router allows loading data in a root layout). This prevents fetching it on every page separately.

SiteSettings being a single type ensures consistency: only one source of truth for things like company name or social links, avoiding inconsistency.

To reinforce why we do this: GlobalSettings as a single type is a best practice for site-wide content
strapi.io
. It “simplifies life for developers and editors” by not repeating these fields in every content type and by enforcing only one entry (no confusion of multiple configs)
strapi.io
.