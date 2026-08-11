Development Workflow: Schema in Git, Content Seeding, and Admin

To maintain a healthy development workflow, we will separate content structure (schema) from content data:

Schema in Git: The definition of content types, components, and relations (the Strapi schema) should be part of source control. Strapi v4 stores these definitions in files (e.g. in the src/api/* folders, with schema JSON or JS for each content type, and component schemas in src/components/*). We will commit these files to the Git repository. This way, any developer or environment that runs the project can create the same schema. It also allows code reviews of schema changes.

We might use Strapi’s Content-Type Builder UI to create these models initially. After creation, we ensure the generated schema files are committed. Alternatively, one can write the schema files manually (especially if using TypeScript or the Strapi CLI to generate content types)
strapi.io
.

Having schema in Git means no need to manually click and create content types in each environment; it’s automated by code. This also ties in with proper migration if fields change.

Content Data Management: Content (actual entries like the HomePage text, actual Service entries, etc.) is typically not in Git (since it’s stored in the database or upload files). We need a strategy to bootstrap some initial content for development or new deployments:

Seeding Data: We can write a bootstrap script in Strapi that runs on server start to check and create initial content if it’s not there
stackoverflow.com
. For example:

On bootstrap, check if an Admin user exists; if not, create one with credentials from env (for the first time setup)
stackoverflow.com
.

Check if SiteSettings exists (there will be a single entry). If not, create a default SiteSettings entry with placeholders (so that the front-end isn’t empty). This could include a default site name, maybe empty lists for links, etc.

Similarly, we could seed a HomePage entry with some example content structure (even if just placeholder text) so that the page is not blank. (Strapi Single Types usually have no entry until you create one; we might automate creating that one entry for convenience.)

Insert any default required content. For instance, if the site should always have the “Why Us” benefits (serviceBenefits) filled with something, seeding ensures it's there.

We can use the Strapi API or query engine in the bootstrap function (strapi.entityService.create etc.) to create these entries in code.

This bootstrap runs on first launch or every launch (we can guard it to only run when data is missing, to not override existing content). This approach ensures new deployments have essential content.

(Alternatively, we could export a dump of the data and import it, but scripting in bootstrap is cleaner for small sets.)

Admin User: On first run of Strapi, it usually prompts to create an admin user via the UI. In an automated deployment (CI/CD), we can bypass manual step by using environment variables for an initial admin user. Strapi supports STRAPI_ADMIN_EMAIL, STRAPI_ADMIN_PASSWORD, etc., which if set, it will create an admin user on startup. We should use that in production deployment so an admin account is automatically created (or we manually create and document it).

We will not commit content (like JSON exports of entries) to Git, to avoid content drift and secret leaks. Only the schema and configuration are in Git. Content is managed via the database and through the Strapi admin or seed scripts.

Git and Deployment: When deploying to production, the code (with schema) will run, connect to the production Postgres (which might start empty), then the bootstrap will create the needed initial data. Content editors can then modify/add content in the CMS. Those content changes live in the database (and in uploaded files), which should be persisted. We won’t overwrite the DB on deploy, since schema migrations update in place and bootstrap will detect existing content and not duplicate it (if written carefully).

Versioning Content Model Changes: If we change a content type (like add a field), those changes should be done via either Strapi UI (which updates the schema files) or editing the schema files, and then migrating. Strapi handles simple schema changes automatically; for complex data migrations, we might need scripts. Keeping schema in Git helps track these changes.

Admin roles & permissions: After setting up, ensure the public role permissions are configured to allow reading of the needed content (if using REST without token). For example, enable find and findOne for services, projects, etc., so that Next.js can fetch them without auth if we choose to not use API tokens
strapi.io
. If using API token, we’ll store the token in Next.js and restrict public access in Strapi.

Documentation: We should document in the repo (perhaps in a README or this plan file) how to start the CMS, how to seed content, etc., so future contributors know the setup.

By following this schema vs content separation, we ensure consistent environments and avoid the scenario "it works on my environment but not on production due to missing content type". The use of bootstrap seeding covers the minimal content needed for the site structure to render, without hardcoding content in the frontend.