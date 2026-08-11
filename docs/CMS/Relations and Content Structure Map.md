Relations and Content Structure Map

Below is the mapping of relationships between the content types, showing how they connect and populate each other:

SiteSettings (Single) – holds global data:

Has many socialLinks (could be an array of Link components).

Has many navLinks (Link components for primary navigation menu, if we choose to manage menu in CMS).

Has many legalLinks (Link components for footer legal links like Terms, Privacy).

(Other fields in SiteSettings are standalone, not relations, except perhaps logo image, etc.)

Contains an array of serviceBenefits (BenefitCard components) – used on all Service pages.

Could contain footer content as structured text or components (like address, contact info, etc., see SiteSettings section).

HomePage (Single) – may reference collections:

featuredServices (relation to Service, many-to-many or one-to-many): If using manual selection for service preview, HomePage will have a field linking to multiple Service entries to display on home.

featuredProjects (relation to Project): Similarly, to choose which projects to show on home.

featuredBlogs (relation to BlogPost): to choose blog posts for home. (If not using dynamic latest fetch.)

These relations are optional fields on HomePage single. If not set, the frontend could default to showing latest items (logic outside CMS). Including them gives editorial control.

Other fields of HomePage (hero, etc.) are mostly text/media components, not relations to other types.

ServicesPage (Single) – likely no direct relation fields, since it simply lists all Service entries. The content of ServicesPage is just title/subtitle.

PortfolioPage (Single) – no direct relation fields for project listing (will list all Projects). It does include the steps (Step components list) embedded.

Service (Collection):

relatedProjects: many-to-many relation with Project. This is the inverse side of Project.servicesUsed. We can define it on one side and Strapi will manage both. Each Service can have multiple related Projects; each Project can belong to multiple Services
strapi.io
. In Strapi v4, we might set this up by adding a relation field in Service like “projects: many-to-many with Project”, which implicitly also adds a field in Project of services (or we define from Project side – either approach works).

If we define relations on both sides (Service and Project) we must be careful to not duplicate; ideally define it once. The content builder UI allows choosing many-to-many and it handles both ends.

FAQ items: a repeatable component list within Service (not a relation to another collection, just a component).

Project (Collection):

servicesUsed: many-to-many relation to Service (the counterpart of Service.relatedProjects). This allows querying Projects with their linked Services and vice versa.

BlogPost:

Possibly author: If we had an Author collection or use built-in Strapi user, we could relate BlogPost to Author/User. Not specified, so we may leave it as a simple text field or skip.

tags/categories: not initially included, but could be added later. No other relations needed for now.

FAQ (if it existed as collection): not using now, as we handle FAQs in service via component.

Benefit (if as collection): not using separate, using component in relevant places.

Step (if separate): no, using component inside PortfolioPage.

Relationship summary:

Service <--> Project: Many-to-Many (each Service can feature multiple Projects; each Project can fall under multiple Services)
strapi.io
.

SiteSettings -> socialLinks: One-to-Many (or rather a repeatable component list of Link).

SiteSettings -> serviceBenefits: Repeatable Component (BenefitCard list for service pages).

HomePage -> Service: Many-to-Many (featuredServices, optional).

HomePage -> Project: Many-to-Many (featuredProjects, optional).

HomePage -> BlogPost: Many-to-Many (featuredBlogs, optional).

(If needed, we might treat those as many-to-many so that we can have multiple HomePages? But HomePage is single. In Strapi, a single type can still have a relational field to many entries. That’s fine.)

The rest are embeddings (components) rather than cross-content relations.

This structure means the homepage and global settings aggregate data from collections (services, projects, etc.) via relations or via queries, and detail pages link to each other through the Service-Project relation.

We should also define slugs/URLs clearly for Next.js routing:

Services listing page at /services (data from ServicesPage single + Service collection).

Service detail pages at /services/[slug] for each Service.

Portfolio listing at /portfolio (or /projects – use one consistently, say “portfolio”).

Project detail at /portfolio/[slug] (each Project).

Blog listing at /blog.

Blog detail at /blog/[slug].

Terms at /terms (or /terms-and-conditions).

Possibly homepage at / obviously.

These slugs correspond to either single types (with fixed route) or collection entries. We'll rely on the slug fields for collections to generate paths.