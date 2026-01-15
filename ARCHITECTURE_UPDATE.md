# Architecture Update: Static Routes with CMS Content

## Changed Architecture

**Previous Approach:**
- Fully dynamic pages from CMS (`/[slug]`)
- All routes generated from CMS content
- 404 if CMS content doesn't exist

**New Approach (Better):**
- **Static Next.js routes** (`/`, `/pricing`, `/features`)
- Routes defined in code, not CMS
- Content fetched from CMS with **fallback data**
- Works immediately without CMS setup

## Benefits

1. **Predictable URLs** - Routes always exist
2. **Better SEO** - Static pages indexed faster
3. **Faster Development** - Works without CMS setup
4. **Fallback Content** - Graceful degradation
5. **Type Safety** - Routes known at compile time

## File Structure

```
app/
├── page.tsx              # Homepage (/)
├── pricing/
│   └── page.tsx         # Pricing page (/pricing)
├── features/
│   └── page.tsx         # Features page (/features)
└── layout.tsx           # Root layout with navigation

lib/
└── content.ts           # Fallback content + CMS fetch logic
```

## How It Works

1. **Request comes in** → `/pricing`
2. **Next.js** → Matches `app/pricing/page.tsx`
3. **Server Component** → Calls `getPageContent('pricing')`
4. **Content Helper** → Returns fallback data (or CMS data when available)
5. **Section Renderer** → Renders sections
6. **Response** → HTML sent to browser

## Content Flow

```
getPageContent('home') 
  ↓
Check for CMS content (TODO)
  ↓
If not found, return fallback
  ↓
Sections rendered with SectionRenderer
```

## Adding New Pages

**Step 1:** Create route file
```bash
app/about/page.tsx
```

**Step 2:** Add fallback content
```typescript
// lib/content.ts
export const fallbackAboutContent = {
  hero: { ... },
  // ... sections
}
```

**Step 3:** Add to navigation
```typescript
// components/Navigation.tsx
{ name: 'About', href: '/about' }
```

## CMS Role (When Implemented)

The CMS will allow content editors to:
- **Update text and images** without code
- **Reorder sections** within pages
- **Customize CTAs** and links
- **Upload media** for backgrounds/avatars

The CMS will **NOT**:
- Create new routes (routes are in code)
- Change page structure (sections defined in code)
- Break the site if misconfigured (fallbacks prevent this)

## Fallback Icons

Icons use Lucide React with automatic fallback to `Zap` icon if the specified icon name doesn't exist:

```typescript
const IconComponent = (Icons as any)[feature.icon] || Icons.Zap
```

This means:
- ✅ Valid icon name ("Shield", "Zap") → Shows correct icon
- ✅ Invalid icon name ("NonExistent") → Shows Zap icon as fallback
- ✅ No errors, graceful degradation

---

**Status:** Architecture restructured successfully. Now working on Payload CMS integration for admin panel.
