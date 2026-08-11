Reusable Components

To avoid repeating field structures, we define these components and use them in the content types:

SEO (component): Holds SEO metadata fields to attach to pages and content entries. Fields:

metaTitle (string) – custom title for the HTML <title> (if not provided, we can default to content Title).

metaDescription (text) – meta description (usually ~160 chars).

shareImage (media) – an image for social sharing (Open Graph/Twitter card). If not set, can default to a global default image or the content’s main image.

canonicalUrl (URL, optional) – canonical link if needed to avoid duplicate content issues (defaults can be the page URL).

(Optionally, noIndex (boolean) if we want to allow excluding a page from indexing, though not mentioned explicitly.)

We create this as a component to centralize all SEO fields in one reusable block, ensuring every page or post has proper metadata easily managed
strapi.io
. Strapi best practices recommend using a component for SEO fields reused across many types
strapi.io
. We will include this SEO component in Single types and relevant Collection types. This allows editors to set SEO tags per page in one place and we can programmatically use it in Next.js to populate <head> metadata.

BenefitCard (component): Fields: title (string) and description (text). Used for the “Why Us” benefits. The HomePage will use 4 of these (could be a fixed number of fields or a repeatable component list of exactly 4 entries). We can make it a repeatable component on HomePage called homeBenefits (max 4). For the service pages’ benefits (which are shared globally), we can have a similar repeatable component list in SiteSettings (e.g. serviceBenefits: an array of BenefitCard, containing the 4 standard reasons to choose the company for any service). This way Home benefits and Service-page benefits are managed separately.

FAQ Item (component): Fields: question (string) and answer (rich text or text). Used as a repeatable component in Service entries for service-specific FAQs.

Step (component): For the business process steps. Fields: title (string) – step title, description (text) – short explanation, and iconImage (media) – an icon or image for the step. The PortfolioPage will have a repeatable list of Steps (ordered to represent step 1, 2, 3, etc). This component could also include a numeric order field, but since it will be ordered in the list by default, it’s not necessary to have a number field unless needed for styling.

CTA Section (component): We can define a component for the CTA strip sections, to reuse the structure for CTA Strip 1, CTA Strip 2, and possibly anywhere else a full-width call-to-action is needed. Fields: title (string), subtitle (text), image (media, optional – for cases like CTA Strip 2 that has an image), buttonText (string), buttonLink (URL or link type). Using this component, the HomePage could have e.g. a repeatable component list or two separate component fields for the two CTA strips. Alternatively, since Home will always have exactly those two in a fixed layout, we might simply keep them as separate fields or use two instances of the component (CTA1 and CTA2). Defining it as a component still promotes consistency if the design or fields need to repeat. (We could also include CTA content in SiteSettings if it were a site-wide promo, but in this case they seem page-specific.)

Gallery (component, optional): If we want to attach captions or additional data to gallery images, we could define a component for gallery items (with image and maybe caption). Otherwise, we can use the media field’s native multiple upload for galleries. Likely, a simple media list is enough, so we may skip a component for gallery unless captions are needed.

Link (component, optional): In some cases, it’s useful to have a generic Link component with fields for text and URL (and maybe whether it’s an internal or external link). For example, if we want to store navigation links or social links in a structured way. According to best practices, a Link component can be reused in header, footer, social, etc
strapi.io
. We might use this for SiteSettings (for nav links, legal links, etc.). If the number of links is small, we can also just use simple fields or JSON, but component keeps it consistent.

Header & Footer (components, optional advanced): Some models treat the header and footer as components too
strapi.io
. We could make a FooterLinks component to group footer navigation and info, but since our SiteSettings will directly hold those fields, we might not need a separate component. If the footer gets complex, a component could structure it (e.g. have a Footer component that contains multiple Link components for each column). For now, we plan to store footer content in SiteSettings fields (possibly using repeatable Link components for lists of links).

In summary, components like SEO, Link, BenefitCard, FAQItem, Step, CTA will be created. This avoids duplicating field definitions across content types and makes future changes easier (for example, if we add a field to BenefitCard, it updates for Home and Service pages both). Using components for reusable structures is aligned with Strapi best practices
strapi.io
.