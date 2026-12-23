# Qalu
A global community for proverbs, sayings, and cultural wisdom.

## Application foundation

Qalu is being built as a self-hostable Next.js and TypeScript modular monolith. The current milestone adds the bilingual Arabic/English interface and responsive community-feed foundation. The feed is intentionally an empty state until a real content store is connected; authentication, search, publishing, and social actions are not implemented yet.

## Local development

Use Node.js 26.15.1 LTS, the version pinned in `.nvmrc`. With nvm, run `nvm install` and `nvm use` from the repository root. Install the locked dependencies with `npm ci`, then start the development server with `npm run dev`. Open `http://localhost:3000` for the Arabic interface or `/en` for English. `npm run typecheck` checks the TypeScript project, and `npm run build` creates a production build.

PostgreSQL, Drizzle ORM, authentication providers, and content workflows are planned for later milestones and are not configured in this foundation.
