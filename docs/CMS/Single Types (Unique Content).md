Single Types (Unique Content)

The project will have several Single Type content entries, each meant to exist only once in the CMS:

SiteSettings: Global site configuration (site-wide info). Contains data like site name, logo, contact info, social links, and footer content. Also holds default SEO values and any content used across the site (e.g. a “Why Us (Services)” list common to all service pages). This is a single type because this content is global to the entire site
strapi.io
. (Detailed fields in the Global Site Settings section below.)

HomePage: Content for the Home page. Fields for each section described:

Hero Section: background image (or media), title, subtitle, primary CTA button (text & link), and possibly a list of social media links/icons (could come from SiteSettings if shared globally).

About Us Section: section label (e.g. “Haqqımızda”), title, optional description, a CTA link (e.g. “View Portfolio”), and an image gallery (multiple images, draggable carousel). Gallery can be a media list field.

Why Us Section: section label (e.g. “Niyə Biz”), main title, and a list of 4 benefit cards. Each Benefit Card could be a component with title and subtitle (short blurb). These four highlight why the company is beneficial. (Since the Home page’s benefits differ from service pages, these are specific to Home.)

Services Preview: a section highlighting services. Likely includes a section title and a list of service items. We can either:

Option A: Dynamically fetch all services from the Services collection to display (e.g. list all service names with short description, revealing image on hover).

Option B: Have a field (relation) in HomePage to select specific featured services to show. This could be a relation to the Service collection (allowing multiple selections). This gives editors control over which services appear on Home.

Each service preview shows its title and short detail by default, and on hover shows an image. (The Service entries themselves will hold these fields – title, short description, and image – so the Home page can simply pull them.)

CTA Strip 1: A call-to-action banner section with title, subtitle, and a CTA button (e.g. “Contact us” or similar). This is a standalone content block to direct users toward an action.

Portfolio Preview: section label (e.g. “Portfolio”), a title, and a set of Project cards as examples of work. Similar to services, we can either dynamically show recent projects or use a relation to pick specific featured projects. Each project card shows an image, title, short subtitle, and a link (CTA text like “Ətraflı” meaning "Details") to the project detail.

CTA Strip 2: Another call-to-action section, this one includes an image along with title, subtitle, and CTA button. (For example, a banner with an image on one side and text on the other.)

Blog Preview: section title, and a few recent blog posts. Likely display a few blog cards (each with image, date, title, short excerpt). This can be automatically the latest 3 blog posts or chosen via relation. Each blog card links to the full blog post.

Pre-Footer Section: content that appears above the footer – for example, a background image with an overlay text (title, subtitle) and a CTA button (perhaps a newsletter signup or contact prompt).

The HomePage single type should also include an SEO component field for meta title/description specific to the home page.

ServicesPage: Content for the Services index page (listing all services). Likely fields: a main Title (e.g. “Services”) and subtitle/intro text for the page header. The list of services itself will be pulled from the Service collection (all service entries). Each service will be shown as a card with its photo, name, short description, and a “Read more” CTA. (No need to store the list of services in the single type; it’s generated from the collection, but the page can have its own intro text/banner.) Include an SEO component for the Services page.

PortfolioPage: Content for the Projects (Portfolio) index page. Fields: Title (e.g. “Portfolio” or “Projects”) and subtitle/description text. All Project entries from the Project collection will be listed as project cards (each with image, title, subtitle, and CTA). After the list, this page has a Business Model / Process section as described:

Business Model Section: A section explaining “How we work” or the process. Fields: section label text (if any), title, maybe a description or can use the title as the main text, and a CTA button (if they invite the user to learn more or contact). Below that, a series of Step Cards (each step card has an image/icon, a step title, and a subtitle/description). We will model Step Cards as a repeatable component (to allow any number of steps, likely 3-5). This component will be used only in this section.

The PortfolioPage single also gets an SEO component for metadata.

BlogPage: (If needed) Content for the blog listing page. If the blog listing needs a header title or description, we create a single type for it. For example, Title (“Blog”) and maybe an intro or banner image. All Blog Posts from the BlogPost collection will be listed below. (If the design is straightforward, this single type is optional – we could also hardcode “Blog” as a page title in front-end. But a single type allows editors to change the page title or add an intro blurb.)

SEO component included for the blog listing page.

TermsPage: A single type for the Terms & Conditions (and similarly Privacy Policy if needed). This can hold rich text or markdown for the legal content. It’s a one-off page with static text content managed via CMS. Include SEO fields as well (for the page meta title, etc., possibly using the page title and some default meta description).

(Potential) AboutPage: The description for “About Us” was given as a section on Home. If the site also had a dedicated About Us page, we would create a single type for it. Based on the info, it seems “Haqqımızda” content is just on the home page, so no separate About page type is needed unless expanded later.

Each single type entry will have a Slug field or fixed URI:

For pages like Home, slug is essentially “/” (home is root, we won’t need a slug).

ServicesPage could use slug “services” (for the route /services), PortfolioPage “portfolio” or “projects”, BlogPage “blog”, TermsPage “terms`”, etc. Since these are unique, we might not need a slug field if the front-end routes are fixed. But having a slug field in each single type (or a known convention) can be useful for consistency or linking (the slug can be fixed value). This can be a simple text or a UID field if supported (unique across single type anyway).