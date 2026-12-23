# Qalu
A global community for proverbs, sayings, and cultural wisdom.

## Application foundation

Qalu is being built as a self-hostable Next.js and TypeScript modular monolith. The current milestone adds the bilingual Arabic/English interface and responsive community-feed foundation. The feed is intentionally an empty state until a real content store is connected; authentication, search, publishing, and social actions are not implemented yet.

## Local development

Use Node.js 20.9 or later. Install the project dependencies with `npm install`, then start the development server with `npm run dev`. Open `http://localhost:3000` for the Arabic interface or `/en` for English. `npm run typecheck` checks the TypeScript project, and `npm run build` creates a production build.

PostgreSQL, Drizzle ORM, authentication providers, and content workflows are planned for later milestones and are not configured in this foundation.
