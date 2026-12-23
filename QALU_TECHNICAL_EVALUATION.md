# Qalu Technical Evaluation

## 1. Repository Assessment

### 1.1 Current State

The repository is in a documentation-only or concept stage.

- Repository branch: `main`
- Tracked files: `README.md` only
- Current commit: `1d40308` (`Initial commit`)
- Existing application code: none
- Existing backend/API: none
- Existing frontend: none
- Existing database: none
- Existing authentication system: none
- Existing test suite: none
- Existing CI/CD configuration: none
- Existing deployment configuration: none
- Existing dependencies or package manifest: none

The README currently describes Qalu as:

> “A global community for proverbs, sayings, and cultural wisdom.”

This establishes a product concept but does not define an MVP, target audience, required language coverage, content ownership model, source-policy, moderation workflow, or technical requirements.

### 1.2 Important Finding

There is no existing implementation to compare or preserve. Technology selection is therefore a greenfield decision, not a migration decision. The primary short-term objective should be to select the simplest stack that can validate content discovery, multilingual publishing, user contributions, and expert review.

## 2. Requirements Baseline

The following requirements are inferred from the repository description and should be confirmed with the product owner.

### Functional Requirements

- Browse proverbs, sayings, and cultural wisdom.
- Search and filter by language, culture, topic, and region.
- Show original text and reliable translations.
- Display context, meanings, sources, and related expressions.
- Accept user contributions.
- Provide moderation and editorial review before publication.
- Support culturally appropriate explanations and source attribution.
- Share indexable content pages.
- Support users, roles, and permissions.
- Extend later to reactions, collections, audio, and community features.

### Non-Functional Requirements

- Full multilingual support, including RTL languages.
- Strong SEO and shareable server-rendered pages.
- Fast search across text and metadata.
- Clear source provenance and content version history.
- Data integrity and moderation audit trails.
- Responsive and accessible web experience.
- Reasonable infrastructure cost during MVP validation.
- Maintainability for a small team.
- Separation of original text, translations, and interpretations.

## 3. Technology Stack Comparison

### 3.1 Candidate A: Next.js + PostgreSQL

**Recommended structure:**

- Next.js for the frontend and server-rendered pages
- React for reusable UI components
- TypeScript
- PostgreSQL for relational content and moderation records
- Prisma or Drizzle as the database layer
- OpenSearch or PostgreSQL full-text search initially
- Vercel or a managed Node.js service for hosting
- Managed PostgreSQL from a cloud provider
- Optional object storage for media

**Strengths:**

- One application and language for UI and server logic.
- Good SEO with server rendering and static generation.
- Mature ecosystem and hosting support.
- Strong fit for content-rich, rapidly changing pages.
- Prisma/Drizzle and PostgreSQL provide typed, maintainable data access.
- Easy to evolve toward a separate API if needed.

**Tradeoffs:**

- Serverless hosting can introduce cold-starts and provider coupling.
- PostgreSQL full-text search is adequate initially but may need replacement as relevance requirements grow.
- Media, moderation, localization, and search still require custom implementation.
- A monolithic Next.js application can become difficult to organize if service boundaries are not maintained.

**Estimated MVP cost:**

- Small team: 2-4 engineers may be excessive for a first MVP, but 1-3 engineers is practical.
- Infrastructure: approximately USD 20-150/month for low-traffic MVP hosting, database, and storage.
- Additional cost for authentication, monitoring, email, domains, and third-party search can increase the total.
- OpenAI or other translation services should be avoided as the source of truth; they may add paid usage cost and still require human review.

### 3.2 Candidate B: Django + PostgreSQL

**Recommended structure:**

- Django for server-side rendering and APIs
- Django REST Framework if a separate API is required
- PostgreSQL
- Django admin for editorial moderation
- Next.js or a server-rendered Django frontend
- Managed cloud hosting

**Strengths:**

- Django admin is highly suitable for content moderation and editorial workflows.
- Mature authentication and permission systems.
- Strong ORM and migration tooling.
- Good fit for structured data and administrative operations.
- Python ecosystem is useful for future translation, NLP, or metadata processing.

**Tradeoffs:**

- A frontend and API split can add unnecessary coordination for the MVP.
- Django template rendering can be less flexible than React for complex interactive states.
- Requires Python and Django expertise in addition to frontend expertise.
- Full-text search is less mature than a purpose-built search index.

**Estimated MVP cost:**

- Infrastructure: approximately USD 25-200/month for low-traffic hosting and managed PostgreSQL.
- A separate React frontend may add USD 20-50/month in hosting plus engineering effort.
- Operational cost is similar to Next.js unless a managed PaaS is used.

### 3.3 Candidate C: Laravel + PostgreSQL/MySQL

**Recommended structure:**

- Laravel monolith
- Blade or Inertia with Vue/React
- PostgreSQL or MySQL
- Laravel Admin panels or Filament
- Managed PHP hosting

**Strengths:**

- Excellent administrative tooling ecosystem.
- Mature authentication, queue, mail, storage, and migration features.
- Often lower-cost to deploy on shared or managed PHP hosting.
- Good fit for a conventional content management workflow.

**Tradeoffs:**

- May offer less SEO and frontend flexibility without a deliberate server-rendered strategy.
- Team familiarity is the largest success factor.
- Operational integrations can differ between hosts.
- Less effective for teams already standardized on JavaScript or Python.

**Estimated MVP cost:**

- Infrastructure: approximately USD 15-150/month for low-traffic MVP hosting and database.
- Lower initial platform cost, but higher risk if the team lacks PHP/Laravel expertise.

### 3.4 Candidate D: Managed CMS/Headless CMS

**Examples:** Strapi, Payload, Sanity, or a hosted CMS.

**Strengths:**

- Fast setup for content schemas, media, roles, and editors.
- Built-in or ecosystem-supplied administration.
- Often supports localization and preview workflows.
- Useful for validating content and editorial operations quickly.

**Tradeoffs:**

- CMS cost, API limits, and data-export constraints may become problematic.
- Cultural-content relationships often require custom schema and validation work.
- Hosted CMS vendor lock-in can reduce future flexibility.
- Search, moderation, analytics, and translation workflows still require integration.
- Long-term hosting cost may exceed a self-managed application.

**Estimated MVP cost:**

- Free or low tiers may be approximately USD 0-50/month, but production capacity often reaches USD 100-500+/month.
- Asset bandwidth and seat-based pricing can dominate costs.

### 3.5 Candidate E: Supabase/Firebase + Next.js

**Recommended structure:**

- Managed PostgreSQL or Firestore
- Supabase/Firebase authentication
- Next.js frontend
- Managed storage and edge functions
- PostgreSQL full-text search initially

**Strengths:**

- Fastest setup for authentication, storage, and database access.
- Suitable for rapid MVP validation.
- Supabase offers PostgreSQL, SQL, and row-level security.
- Small teams can reduce infrastructure administration.

**Tradeoffs:**

- Platform and data-access rules can become the core of the architecture.
- High-traffic or complex moderation queries may require revisiting the data model.
- RLS and edge functions need careful security testing.
- Vendor pricing and usage limits must be monitored.
- Firebase Firestore is less suitable for relational source, translation, and review data than PostgreSQL.

**Estimated MVP cost:**

- Approximately USD 0-100/month for very low usage.
- Paid database, authentication, bandwidth, backup, and storage limits can raise costs to USD 100-300+/month as usage grows.

## 4. Direct Stack Comparison

| Criterion | Next.js + PostgreSQL | Django + PostgreSQL | Laravel | Headless CMS | Supabase/Firebase |
|---|---:|---:|---:|---:|---:|
| MVP speed | High | High | High | Very high | Very high |
| SEO | Very high | High | Medium-High | High | High |
| Multilingual support | High | High | High | High | High |
| Editorial workflow | Medium | Very high | Very high | High | Medium |
| TypeScript fit | Very high | Medium | Low-Medium | High | High |
| Python/NLP fit | Low | Very high | Low | Medium | Medium |
| Infrastructure simplicity | High | High | Medium | Very high | Very high |
| Early cost | Low-Medium | Low-Medium | Low | Medium | Low |
| Vendor lock-in | Medium | Low | Low | High | Medium-High |
| Flexibility | Very high | Very high | High | Medium | High |
| Small-team suitability | Very high | High | High | High | Very high |

## 5. Recommendation

### Primary Recommendation: Next.js + PostgreSQL

Next.js with PostgreSQL is the strongest default for Qalu because it combines:

- Strong SEO for public cultural content.
- Excellent support for RTL and complex responsive interfaces.
- A TypeScript-first workflow.
- Flexible relational modeling for original text, translations, sources, cultures, tags, and reviews.
- Mature deployment and managed database options.
- A clear migration path to a separate API or search service.

Use this recommended architecture:

- Modular monolith in the first release.
- PostgreSQL as the system of record.
- TypeScript on frontend and backend.
- Server-rendered Next.js pages for discovery and SEO.
- PostgreSQL full-text search for MVP search.
- Managed object storage for optional media.
- A dedicated moderation interface inside or alongside the application.
- OpenSearch or another search platform only after search quality or scale justifies it.

### Alternative Recommendation: Django + PostgreSQL

Choose Django instead if:

- The team is stronger in Python than TypeScript.
- NLP, language tooling, or content-analysis pipelines are expected early.
- Django admin is more important than a React-first frontend.
- The product plan relies heavily on editorial operations in the first year.

For this team, Django would add more backend expertise while Next.js is likely to produce a faster public-content experience.

## 6. Proposed Architecture

### 6.1 MVP Architecture

```text
Browser
  -> Next.js application
       -> Public content routes
       -> API routes or application services
       -> Authentication
       -> Contribution workflow
       -> Moderation workflow
       -> PostgreSQL
       -> Object storage
       -> Managed monitoring and email
```

### 6.2 Content Data Model

Minimum entities:

- `User`
- `Culture`
- `Language`
- `Proverb`
- `Translation`
- `Interpretation`
- `Source`
- `Tag`
- `Contribution`
- `Review`
- `Media`
- `ContentRevision`

Important rule: an original text, translation, interpretation, source, and reviewer should be separate records. A translation must not overwrite the original meaning, and every publicly published item should retain an audit trail.

### 6.3 Content Workflow

1. Contributor submits original text or cites an existing source.
2. System validates required fields and source format.
3. Cultural/editorial reviewer verifies language, attribution, and context.
4. Translation receives separate review by a qualified reviewer.
5. Published revision is indexed and shown publicly.
6. Future edits create revisions rather than destructive updates.

## 7. Search Strategy

### MVP Search

Start with PostgreSQL full-text search:

- Index original text.
- Index translations.
- Index interpretations.
- Add language and culture facets.
- Store normalized text for reliable matching.

### Future Search Upgrade

Move to OpenSearch, Elasticsearch, or Typesense when:

- Search relevance is a significant user complaint.
- Full-text indexes become slow or too complex.
- Typo tolerance and semantic search become required.
- Content volume or query volume materially exceeds current plans.

Do not introduce a dedicated search service in the MVP unless search quality is a core differentiator that PostgreSQL cannot provide.

## 8. Security and Moderation

### Minimum Controls

- Server-side authorization, never only UI restrictions.
- Strongly generated passwords or managed identity provider.
- Role separation for contributor, editor, reviewer, and administrator.
- Content validation for XSS and malformed input.
- Rate limiting on submissions and authentication.
- CSRF protection where applicable.
- Secure session cookies and secret management.
- Database backups and restore testing.
- Audit logs for publication and destructive actions.
- Privacy policy and data deletion workflow.

### Cultural Moderation

- Publish only when attribution and cultural context are recorded.
- Separate machine-generated translation from human-reviewed translation.
- Require source links or citations where available.
- Avoid presenting uncertain origins as fact.
- Add review metadata for language and culture.
- Provide corrections and dispute workflows.

## 9. Risks and Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Unverified proverb attribution | High | Source records, confidence levels, reviewer approval, and corrections |
| Translation changes meaning | High | Separate translation records and native-speaking review |
| Wrong cultural interpretation | High | Culture-specific review and context fields |
| Copyright or licensing disputes | High | Track source ownership and license; avoid publishing restricted text |
| Scope expansion | High | Launch with browse, search, contribution, and moderation only |
| SEO for low-volume or thin pages | Medium | Require meaningful context and structured data |
| Multilingual search quality | Medium | Normalize text and add language-aware search |
| Moderation backlog | Medium | Define queue priorities, reviewer roles, and required fields |
| Database cost growth | Medium | Index management, query monitoring, backups, and usage alerts |
| Vendor lock-in | Medium | Keep data in portable PostgreSQL and retain export tools |
| Low community adoption | High | Start with one or a few cultures/languages and validate demand |

## 10. Cost Considerations and Assumptions

### Cost Assumptions

- Monthly estimates exclude employee salaries and design work.
- Estimates assume low-to-medium MVP traffic.
- Prices are planning estimates, not quotes.
- Cloud prices can change and region-dependent pricing is not included.
- Human translation and cultural review are likely the largest recurring non-infrastructure costs.
- Translation APIs, if added later, should be separately budgeted by character volume.

### Typical MVP Budget Tiers

| Tier | Typical Monthly Scope | Estimated Range |
|---|---|---:|
| Minimal | Static hosting, shared database, basic storage | USD 20-100/month |
| Managed MVP | Managed database, hosting, monitoring, email, backups | USD 100-300/month |
| Growth-ready | CDN, managed search, stronger monitoring, backup retention | USD 300-800+/month |

The infrastructure should remain at the Minimal tier until real usage proves the need for more capacity.

## 11. Recommended MVP Scope

### Include

- Public browse and search.
- One or more defined language and cultural areas.
- Original text, translations, interpretations, sources, and tags.
- Responsive, accessible RTL-capable interface.
- User registration and role separation.
- Contribution submission.
- Editorial moderation dashboard.
- Basic analytics and error monitoring.
- Indexable URLs and structured metadata.
- Automated tests for critical content and authorization workflows.

### Exclude from MVP

- Large-scale social networking features.
- Community chat or live rooms.
- Advanced recommendation algorithms.
- Semantic or AI-generated search.
- Audio or video production.
- A mobile application unless web usage demonstrates demand.
- Regional microservices.
- Dedicated search clusters.
- Multi-tenant enterprise administration.

## 12. Implementation Sequence

1. Confirm target audience, initial languages, and initial culture coverage.
2. Write content and provenance policies.
3. Define the entity model and review workflow.
4. Initialize the Next.js and PostgreSQL project.
5. Implement authentication and role separation.
6. Implement browse, detail pages, search, and language handling.
7. Implement the contribution and moderation workflow.
8. Add source, revision, and audit fields.
9. Add CI, tests, backups, monitoring, and deployment.
10. Invite a small curated contributor and reviewer group.
11. Measure search, publication, correction, and retention behavior.
12. Add search or infrastructure complexity only after data demonstrates a need.

## 13. Validation Before Final Stack Selection

Before committing to implementation, resolve:

- Which language and RTL audiences are first priorities.
- Which cultures are supported at launch.
- Whether the team is TypeScript-first or Python-first.
- Whether Django admin or a custom moderation UI is preferred.
- Expected content volume in the first year.
- Expected translation and moderation volume.
- Source and copyright policy.
- Hosting and data-region requirements.
- Expected SEO and traffic objectives.
- Whether the team has existing provider accounts or platform commitments.

## 14. Final Conclusions

- Qalu is currently a concept with no implementation or infrastructure.
- The repository has no evidence requiring a specific framework or migration strategy.
- Use a modular monolith rather than microservices.
- Use Next.js and PostgreSQL as the default greenfield stack.
- Use Django and PostgreSQL if Python and Django admin are stronger product priorities.
- Start PostgreSQL search before deploying a dedicated search system.
- Invest first in source provenance, review workflows, multilingual correctness, and cultural review.
- Keep infrastructure conservative and evolve it based on usage evidence.
