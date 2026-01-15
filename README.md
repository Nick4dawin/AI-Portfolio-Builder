# AI Landing Page Builder

A production-quality, AI-powered landing page builder built with Next.js, Tailwind CSS, and Payload CMS. This project demonstrates advanced frontend skills, modern UI/UX patterns, and real-world business architecture suitable for senior-level portfolios.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?style=flat-square&logo=tailwind-css)
![Payload CMS](https://img.shields.io/badge/Payload-3-000000?style=flat-square)

## ✨ Features

### Landing Pages
- 🎨 **Beautiful, Modern Design** - Premium SaaS-quality UI with professional aesthetics
- 📱 **Fully Responsive** - Mobile-first design that looks great on all devices
- ⚡ **Lightning Fast** - Built on Next.js 14 with optimized performance
- 🎬 **Smooth Animations** - Subtle Framer Motion animations for engagement
- 🎯 **Conversion Optimized** - Sections designed following proven best practices

### CMS-Driven Architecture
- 📝 **Flexible Content Management** - Payload CMS with intuitive admin panel
- 🔧 **Reorderable Sections** - Drag-and-drop section ordering
- 🎭 **5 Section Types** - Hero, Features, Pricing, Testimonials, CTA
- 🖼️ **Media Management** - Image uploads with automatic optimization
- 📊 **SEO Fields** - Built-in meta tags, Open Graph, and social sharing

### Technical Excellence
- 🔒 **Type-Safe** - Full TypeScript coverage with strict mode
- ♿ **Accessible** - WCAG compliant with semantic HTML
- 🚀 **SEO Optimized** - Server-side rendering, meta tags, sitemap ready
- 🎨 **Design System** - Shadcn UI components with Tailwind
- 📱 **Modern Stack** - Next.js App Router, React Server Components

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18.17.0 or higher
- **MongoDB** database (local or MongoDB Atlas)
- **npm** or **yarn** package manager

### Installation

1. **Clone and Navigate**
```bash
cd "d:\Work\AI Landing"
```

2. **Install Dependencies**
```bash
npm install
```

3. **Environment Setup**

Create a `.env` file in the root directory:

```bash
# MongoDB Connection (get from MongoDB Atlas: https://cloud.mongodb.com)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ai-landing-builder

# Payload Secret (generate with: openssl rand -base64 32)
PAYLOAD_SECRET=your-super-secret-key-minimum-32-characters

# Server URL
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
```

4. **Start Development Server**
```bash
npm run dev
```

5. **Access the Application**
- **Frontend:** http://localhost:3000
- **CMS Admin:** http://localhost:3000/admin

## 📚 Project Structure

```
ai-landing-builder/
├── app/                          # Next.js App Router
│   ├── [slug]/                   # Dynamic page routes
│   │   └── page.tsx             # CMS-driven pages
│   ├── api/                      # API routes
│   │   └── [[...slug]]/         # Payload CMS API
│   ├── layout.tsx               # Root layout with SEO
│   ├── page.tsx                 # Homepage
│   ├── globals.css              # Global styles + Tailwind
│   └── not-found.tsx            # 404 page
├── components/                   # React components
│   ├── sections/                # Section components
│   │   ├── HeroSection.tsx
│   │   ├── FeaturesSection.tsx
│   │   ├── PricingSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   └── CTASection.tsx
│   ├── ui/                      # Shadcn UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   └── badge.tsx
│   └── SectionRenderer.tsx      # Dynamic section renderer
├── payload/                      # Payload CMS configuration
│   ├── collections/             # CMS collections
│   │   ├── Pages.ts            # Page collection
│   │   └── Media.ts            # Media/uploads
│   └── blocks/                  # Section blocks
│       ├── Hero.ts
│       ├── Features.ts
│       ├── Pricing.ts
│       ├── Testimonials.ts
│       └── CTA.ts
├── lib/                         # Utility functions
│   └── utils.ts                # Helpers (cn, formatDate, etc.)
└── payload.config.ts           # Payload CMS config
```

## 🎨 Section Components

### Hero Section
Large, attention-grabbing section with headline, subheadline, and CTAs. Supports gradient, dark, and light themes.

**Fields:** Headline, Subheadline, Primary CTA, Secondary CTA, Background Image, Theme

### Features Section
Grid layout showcasing product features with icons, titles, and descriptions. Supports 2, 3, or 4 column layouts.

**Fields:** Heading, Subheading, Features Array (Icon, Title, Description), Layout

### Pricing Section
Professional pricing table with highlighted tiers, feature lists, and CTAs.

**Fields:** Heading, Subheading, Pricing Tiers (Name, Price, Features, Highlight, CTA)

### Testimonials Section
Customer testimonials with avatars, ratings, and company information. Grid or carousel layout.

**Fields:** Heading, Subheading, Testimonials (Quote, Author, Role, Company, Avatar, Rating)

### CTA Section
Conversion-focused section with bold headline and action button. Multiple theme options.

**Fields:** Headline, Description, Button Text/Link, Secondary Button, Theme

## 🛠️ Tech Stack

| Category | Technology | Purpose |
|----------|-----------|---------|
| **Framework** | Next.js 14 | React framework with App Router |
| **Language** | TypeScript | Type safety and developer experience |
| **Styling** | Tailwind CSS | Utility-first CSS framework |
| **Components** | Shadcn UI | High-quality React components |
| **Animations** | Framer Motion | Smooth, performant animations |
| **CMS** | Payload CMS | Modern, code-first headless CMS |
| **Database** | MongoDB | Flexible NoSQL database |
| **Icons** | Lucide React | Beautiful, consistent icon set |

## 📖 Usage Guide

### Creating a New Landing Page

1. **Access Admin Panel**
   - Navigate to http://localhost:3000/admin
   - Create an account on first visit

2. **Create a New Page**
   - Click "Pages" → "Create New"
   - Enter page title and URL slug
   - Fill in SEO metadata (title, description, OG image)

3. **Add Sections**
   - Click "Add Section" and choose a block type
   - Fill in the section content
   - Drag to reorder sections
   - Preview as you build

4. **Publish**
   - Save as draft to preview
   - Click "Publish" when ready
   - Page will be live at `/{your-slug}`

### Section Recommendations

**Effective Landing Page Structure:**
1. **Hero** - Grab attention immediately
2. **Features** - Explain value proposition
3. **Testimonials** - Build trust with social proof
4. **Pricing** - Present clear options
5. **CTA** - Drive conversion

### Best Practices

- **Headlines:** 5-10 words, clear value proposition
- **CTAs:** Action-oriented language ("Start Free Trial" vs "Submit")
- **Features:** 3-6 items for optimal scanning
- **Testimonials:** Use real photos and full names
- **Pricing:** 2-4 tiers maximum

## 🚀 Deployment

### Vercel (Recommended for Next.js)

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

2. **Deploy to Vercel**
   - Visit https://vercel.com/new
   - Import your GitHub repository
   - Add environment variables:
     - `MONGODB_URI`
     - `PAYLOAD_SECRET`
     - `NEXT_PUBLIC_SERVER_URL` (will be your Vercel URL)
   - Deploy!

3. **MongoDB Atlas Setup**
   - Create account at https://cloud.mongodb.com
   - Create new cluster (free tier available)
   - Get connection string
   - Add to Vercel environment variables

### Alternative: Railway

1. Deploy both Next.js and MongoDB on Railway
2. Set environment variables in Railway dashboard
3. Railway provides automatic deployments

## 🔧 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Check TypeScript types
```

### Adding a New Section Type

1. **Create Block Schema** in `payload/blocks/YourBlock.ts`
2. **Add to Pages Collection** in `payload/collections/Pages.ts`
3. **Create Component** in `components/sections/YourSection.tsx`
4. **Update Renderer** in `components/SectionRenderer.tsx`

### Customizing Design

- **Colors:** Edit `tailwind.config.ts` and `app/globals.css`
- **Fonts:** Change in `app/layout.tsx`
- **Components:** Modify files in `components/ui/`

## 🎯 Design Decisions

### Why Next.js App Router?
- Server Components for better performance
- Built-in SEO with metadata API
- Simplified data fetching
- Automatic code splitting

### Why Payload CMS?
- Code-first approach (no GUI setup)
- Type-safe with TypeScript
- Modern admin UI
- Flexible block-based content

### Why Tailwind CSS?
- Rapid development with utilities
- Consistent design system
- Small production bundle
- Easy responsive design

### Architecture Highlights

- **Server-Side Rendering:** SEO-friendly, fast initial load
- **Static Generation:** Pre-render pages at build time
- **Type Safety:** End-to-end TypeScript coverage
- **Component Reusability:** Shadcn UI base + custom sections
- **Performance:** Image optimization, code splitting, lazy loading

## 📊 Performance

### Lighthouse Scores (Target)
- **Performance:** 95+
- **Accessibility:** 100
- **Best Practices:** 100
- **SEO:** 100

### Optimizations
- Next.js Image component for automatic optimization
- Lazy loading for images and sections
- Font optimization with next/font
- Tree-shaking for minimal bundle size
- Server Components reduce client JavaScript

## 🤝 Contributing

This is a portfolio project, but contributions are welcome!

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📝 License

MIT License - feel free to use for your own projects!

## 🙋 Support

For questions or issues:
- Open an issue on GitHub
- Check the [Architecture Documentation](./ARCHITECTURE.md)
- Review Payload CMS docs: https://payloadcms.com/docs

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Payload CMS Documentation](https://payloadcms.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Shadcn UI Documentation](https://ui.shadcn.com)

---

**Built with ❤️ using Next.js, Tailwind CSS, and Payload CMS**
