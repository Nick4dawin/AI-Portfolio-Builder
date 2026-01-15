# Architecture Documentation

## Table of Contents
- [System Overview](#system-overview)
- [Data Flow](#data-flow)
- [CMS Schema Design](#cms-schema-design)
- [Component Hierarchy](#component-hierarchy)
- [Performance Optimizations](#performance-optimizations)
- [Security Considerations](#security-considerations)

## System Overview

### High-Level Architecture

```mermaid
graph TB
    User[User Browser]
    NextJS[Next.js Frontend]
    Payload[Payload CMS]
    MongoDB[(MongoDB)]
    Vercel[Vercel CDN]
    
    User -->|Requests Page| Vercel
    Vercel -->|Serves Static| User
    NextJS -->|Fetches Data| Payload
    Payload -->|Queries| MongoDB
    NextJS -->|Renders| Vercel
    User -->|Admin Access| Payload
```

### Technology Stack Rationale

#### Frontend Layer
- **Next.js 14 (App Router)**
  - Server Components reduce client-side JavaScript
  - Built-in data fetching with caching
  - Automatic code splitting per route
  - SEO-friendly with server-side rendering
  
- **TypeScript**
  - Catches errors at compile time
  - Better IDE support and autocomplete
  - Self-documenting code with interfaces
  - Safer refactoring

- **Tailwind CSS**
  - Utility-first approach matches component architecture
  - Purges unused styles automatically
  - Consistent design tokens
  - Faster development than writing custom CSS

#### Backend/CMS Layer
- **Payload CMS**
  - Code-first approach integrates with TypeScript
  - Flexible block-based content model
  - Built-in authentication and access control
  - Modern admin UI with excellent UX

- **MongoDB**
  - Flexible schema for dynamic content
  - Excellent with JSON-like documents
  - Scales horizontally
  - Free tier available (MongoDB Atlas)

## Data Flow

### Page Rendering Flow

```mermaid
sequenceDiagram
    participant User
    participant Next.js
    participant Payload API
    participant MongoDB
    
    User->>Next.js: Request /pricing
    Next.js->>Payload API: GET /api/pages?slug=pricing
    Payload API->>MongoDB: Query pages collection
    MongoDB-->>Payload API: Return page document
    Payload API-->>Next.js: Return page data + sections
    Next.js->>Next.js: Render sections with SectionRenderer
    Next.js-->>User: Return HTML (SSR/SSG)
```

### Content Management Flow

```mermaid
sequenceDiagram
    participant Admin
    participant Payload UI
    participant Payload API
    participant MongoDB
    participant Next.js
    
    Admin->>Payload UI: Access /admin
    Admin->>Payload UI: Create/Edit Page
    Payload UI->>Payload API: POST /api/pages
    Payload API->>MongoDB: Insert/Update document
    MongoDB-->>Payload API: Confirm
    Payload API-->>Payload UI: Success
    Payload API->>Next.js: Trigger revalidation
    Next.js->>Next.js: Regenerate static pages
```

## CMS Schema Design

### Collection: Pages

**Purpose:** Core collection for landing pages

```typescript
interface Page {
  id: string
  title: string              // Internal title
  slug: string               // URL slug (unique)
  
  // SEO Metadata
  seo: {
    title?: string          // Meta title
    description?: string    // Meta description
    ogImage?: Media         // Open Graph image
  }
  
  // Dynamic Sections
  sections: Section[]       // Array of block types
  
  // Publishing
  publishedAt?: Date
  _status?: 'draft' | 'published'
  
  // Timestamps
  createdAt: Date
  updatedAt: Date
}
```

### Collection: Media

**Purpose:** File uploads and image management

```typescript
interface Media {
  id: string
  filename: string
  mimeType: string
  filesize: number
  width?: number
  height?: number
  
  // Generated sizes
  sizes?: {
    thumbnail?: ImageSize
    card?: ImageSize
    feature?: ImageSize
  }
  
  // SEO
  alt: string              // Required for accessibility
  
  // Timestamps
  createdAt: Date
  updatedAt: Date
}
```

### Block Types

Each section type is defined as a Payload block with specific fields:

#### Hero Block
- `headline` (text)
- `subheadline` (textarea)
- `primaryCTA` (group: text, link)
- `secondaryCTA` (group: text, link)
- `backgroundImage` (upload)
- `theme` (select: gradient, dark, light)

#### Features Block
- `heading` (text)
- `subheading` (textarea)
- `features` (array)
  - `icon` (text - Lucide icon name)
  - `title` (text)
  - `description` (textarea)
- `layout` (select: grid-2, grid-3, grid-4)

#### Pricing Block
- `heading` (text)
- `subheading` (textarea)
- `tiers` (array)
  - `name` (text)
  - `price` (text)
  - `period` (text)
  - `description` (textarea)
  - `features` (array of text)
  - `highlighted` (checkbox)
  - `ctaText` (text)
  - `ctaLink` (text)

#### Testimonials Block
- `heading` (text)
- `subheading` (textarea)
- `testimonials` (array)
  - `quote` (textarea)
  - `author` (text)
  - `role` (text)
  - `company` (text)
  - `avatar` (upload)
  - `rating` (number 1-5)
- `layout` (select: grid, carousel)

#### CTA Block
- `headline` (text)
- `description` (textarea)
- `buttonText` (text)
- `buttonLink` (text)
- `secondaryButtonText` (text)
- `secondaryButtonLink` (text)
- `theme` (select: primary, dark, light)

## Component Hierarchy

### Application Structure

```
RootLayout (app/layout.tsx)
├── Metadata Provider
├── Font Loader (Inter)
└── Body
    ├── HomePage (app/page.tsx)
    │   └── SectionRenderer
    │       ├── HeroSection
    │       ├── FeaturesSection
    │       └── CTASection
    │
    └── DynamicPage (app/[slug]/page.tsx)
        └── SectionRenderer
            └── [Dynamic Sections from CMS]
```

### Section Component Pattern

Each section component follows this pattern:

```typescript
interface SectionProps {
  // Strongly typed props from CMS
}

export function Section(props: SectionProps) {
  return (
    <section className="py-20">
      <div className="container">
        {/* Animated content */}
        <motion.div>
          {/* Section-specific content */}
        </motion.div>
      </div>
    </section>
  )
}
```

**Key patterns:**
- Props interface matches CMS block schema
- Consistent spacing (py-20 for sections)
- Container for max-width and padding
- Framer Motion for animations
- Responsive classes (sm:, md:, lg:)

### SectionRenderer Logic

The renderer maps block types to components:

```typescript
switch (section.blockType) {
  case 'hero':
    return <HeroSection {...section} />
  case 'features':
    return <FeaturesSection {...section} />
  // ... other cases
}
```

**Benefits:**
- Type-safe props
- Single source of truth for section order
- Easy to add new section types
- Centralized rendering logic

## Performance Optimizations

### 1. Static Site Generation (SSG)

```typescript
export async function generateStaticParams() {
  // Pre-render all pages at build time
  const pages = await fetchAllPageSlugs()
  return pages.map(page => ({ slug: page.slug }))
}
```

**Benefits:**
- Pages served as static HTML
- No database queries on each request
- Instant page loads
- Better SEO

### 2. Image Optimization

```typescript
<Image
  src={imageSrc}
  alt={alt}
  fill
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
/>
```

**Next.js handles:**
- Automatic WebP/AVIF conversion
- Responsive image sizes
- Lazy loading
- Blur placeholder

### 3. Code Splitting

- Automatic route-based splitting
- Dynamic imports for heavy components
- Server Components reduce client JS

### 4. Caching Strategy

```typescript
// Revalidate every 60 seconds
fetch(url, { next: { revalidate: 60 } })
```

- ISR (Incremental Static Regeneration)
- On-demand revalidation from CMS
- CDN caching on Vercel

### 5. Font Optimization

```typescript
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
})
```

- Self-hosted fonts via next/font
- No layout shift (font-display: swap)
- Optimized font loading

## Security Considerations

### Authentication
- Payload CMS built-in auth
- JWT tokens for API access
- Password hashing with bcrypt
- Admin-only access to CMS

### Access Control

```typescript
{
  slug: 'pages',
  access: {
    read: () => true,        // Public reading
    create: ({ req }) => !!req.user,  // Authenticated writes
    update: ({ req }) => !!req.user,
    delete: ({ req }) => !!req.user,
  }
}
```

### Environment Variables
- Never commit `.env` to git
- Use environment variable validation
- Rotate secrets regularly

### Content Security
- Sanitize user input in CMS
- XSS protection via React
- CSRF tokens in Payload

### Database Security
- Connection string in env vars
- MongoDB authentication required
- IP whitelist on MongoDB Atlas
- Regular backups

## Scalability Considerations

### Horizontal Scaling
- Stateless Next.js server
- MongoDB supports sharding
- CDN handles traffic spikes

### Vertical Scaling
- Increase server resources as needed
- Database indexes for query performance
- Connection pooling

### Monitoring
- Vercel Analytics (built-in)
- MongoDB Atlas monitoring
- Error tracking (Sentry recommended)
- Performance monitoring (Lighthouse CI)

## Future Enhancements

### Phase 2 Features
- [ ] A/B testing for sections
- [ ] Real-time preview
- [ ] Multi-language support
- [ ] Advanced analytics integration
- [ ] Form builder section
- [ ] Video section type
- [ ] AI copy suggestions (OpenAI integration)

### Technical Improvements
- [ ] E2E tests (Playwright)
- [ ] Unit tests (Jest + React Testing Library)
- [ ] Storybook for component documentation
- [ ] Performance monitoring dashboard
- [ ] Automated accessibility testing

---

This architecture balances:
- **Developer Experience:** Type safety, modern tools
- **Performance:** SSG, image optimization, code splitting
- **Maintainability:** Clear patterns, documentation
- **Scalability:** Stateless design, CDN delivery
- **Security:** Authentication, access control, env vars
