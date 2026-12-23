# Qalu
A global community for proverbs, sayings, and cultural wisdom.

## Application foundation

Qalu is being built as a self-hostable Next.js and TypeScript modular monolith. The application includes an Arabic/English interface, responsive proverb discovery, local search and filters, and shareable proverb detail pages. The bundled proverbs are clearly marked demonstration content with no asserted historical origins or sources; they are not user submissions and are not persisted.

## Local development

Use Node.js 26.15.1 LTS, the version pinned in `.nvmrc`. With nvm, run `nvm install` and `nvm use` from the repository root. Install the locked dependencies with `npm ci`, then start the development server with `npm run dev`. Open `http://localhost:3000` for the Arabic interface or `/en` for English. `npm run typecheck` checks the TypeScript project, and `npm run build` creates a production build.

PostgreSQL, Drizzle ORM, authentication providers, real sourced content, and publishing workflows are planned for later milestones and are not configured. Search and filters currently work only against the bundled in-memory demonstration dataset; no database, external API, authentication, or social features are connected.
