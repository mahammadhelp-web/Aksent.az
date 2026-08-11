Database and Media Configuration (PostgreSQL & Local Uploads)

We will use PostgreSQL as the database for our CMS (instead of the default SQLite). This choice gives us better performance and scalability for production use
strapi.io
. PostgreSQL supports complex queries and larger data volume, which is beneficial as the project grows
strapi.io
. Key points and steps for using Postgres:

Setup Postgres: Ensure PostgreSQL server is installed and running (locally for development, and a managed DB for production). Create a database (e.g. named mywebsite_cms) and a user with password that has access to it
strapi.io
strapi.io
. (During installation, remember the port (usually 5432), DB name, user, password – we will need these for Strapi config.)

Strapi Configuration: In the Strapi project’s config, update the database connection:

In config/database.js, set the client to 'postgres' and provide the connection details (host, port, database name, username, password, schema)
strapi.io
. For example:

// config/database.js
module.exports = ({ env }) => ({
  connection: {
    client: 'postgres',
    connection: {
      host: env('DATABASE_HOST', '127.0.0.1'),
      port: env.int('DATABASE_PORT', 5432),
      database: env('DATABASE_NAME', 'mywebsite_cms'),
      user: env('DATABASE_USERNAME', 'myuser'),
      password: env('DATABASE_PASSWORD', 'mypassword'),
      schema: env('DATABASE_SCHEMA', 'public'),
      ssl: false,
    },
    debug: false,
  },
});


We will use environment variables for these settings so as not to hardcode secrets (the above code uses env() to pull from a .env file or environment). On development, we can store them in a .env file.

Strapi will create the necessary tables in Postgres on first run (all content types and components become SQL tables).

Install the Postgres client: If Strapi complains that it "cannot find module 'pg'", we must install the Node Postgres driver. Run npm install pg (or yarn add pg) to add it
strapi.io
.

Benefits of Postgres: With Postgres, we get robust data integrity and the ability to handle more simultaneous connections than SQLite, plus it avoids file-based DB issues. This is ideal as the content grows or if multiple instances of the app connect to the DB
strapi.io
.

Local Media Provider: We will store uploads on the local file system (Strapi’s default behavior). When using local disk, uploaded images and files will be stored in the public/uploads/ directory of the Strapi app. This is fine for development and can work in production if the server has persistent storage.

We should ensure that the uploads folder is persisted and backed up, especially if deployments involve Docker or ephemeral systems. If using a platform like Heroku or Vercel for Strapi, local files can be lost on deploy – in such cases, a cloud storage provider (AWS S3, Cloudinary, etc.) would be needed. But since the requirement is specifically local disk, we assume the hosting environment will preserve the files.

No additional config is needed for local provider (it’s default). Just be sure .gitignore is configured to ignore the actual uploaded files (we don’t commit user-uploaded media).

In the future, switching to an external provider is possible with a Strapi plugin if needed (but not required now).

Postgres Basics to know: Since it's the first time using PostgreSQL, a few tips:

Postgres is a separate service – you need to have it running and accessible. During development you might use Docker or a local install.

Manage your DB with a tool like pgAdmin or the psql command-line. e.g., to view tables, run \dt in psql once connected to the database.

Strapi will handle creating tables and columns based on your content types. If you change content structure, Strapi’s migrations will update the schema (in v4+, it manages schema changes automatically). Always check that your Strapi application has permission to alter the schema (the default user should, if it’s an admin role).

Keep the database credentials secure. For production, use environment variables. Also, consider using separate DB instances for development and production.

Backup strategy: Since content editors might add content, schedule regular backups of the Postgres DB (or use a managed service that handles backups). This can usually be done via pg_dump or your DB host’s features.

In summary, switching to Postgres involves a one-time setup of the DB and updating Strapi config. Once configured, run yarn develop and Strapi should start using Postgres (you’ll see tables for each content type appear in the DB). If any errors occur, check the config and ensure the pg package is installed. The advantages of this approach will be realized as the project scales
strapi.io
.