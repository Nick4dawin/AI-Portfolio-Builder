# Multi-Tenant Portfolio Builder

A production-quality, multi-tenant portfolio builder platform that enables users to create, manage, and export stunning portfolio websites. Built with Next.js, Tailwind CSS, Sanity.io CMS, and featuring AI-powered content assistance. This platform demonstrates advanced frontend architecture, CMS integration, dynamic routing, and real-world SaaS patterns suitable for senior-level portfolios.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?style=flat-square&logo=tailwind-css)
![Sanity.io](https://img.shields.io/badge/Sanity.io-3-F03E2F?style=flat-square&logo=sanity)
![Clerk](https://img.shields.io/badge/Clerk-Auth-6C47FF?style=flat-square)

## ✨ Features

### Portfolio Management
- 🎨 **Beautiful Portfolio Templates** - Multiple professional portfolio templates (Minimal, Creative, Professional, etc.)
- 📱 **Fully Responsive** - Mobile-first design that looks stunning on all devices
- ⚡ **Dynamic User Portfolios** - Each user gets their own portfolio at `/{username}`
- 🎬 **Smooth Animations** - Framer Motion animations for engaging user experience
- 🎯 **Portfolio Completeness Score** - Real-time tracking of profile completion with actionable suggestions
- 📊 **Section Management** - Add, edit, and manage portfolio sections (About, Experience, Education, Skills, Projects, Testimonials)

### Multi-Tenant Architecture
- � **User Authentication** - Secure authentication with Clerk
- 🗂️ **Document Filtering** - Automatic isolation of user data in Sanity CMS
- 🎭 **Template Selection** - Users can choose and switch between different portfolio templates
- 🖼️ **Custom Branding** - Upload logos, profile photos, and customize colors per portfolio
- � **Real-time Updates** - Changes in CMS instantly reflect in portfolio pages

### AI-Powered Content Assistance
- 🤖 **AI Generation** - Google Gemini integration for generating professional content
- ✍️ **Smart Suggestions** - ATS-optimized job descriptions and role summaries
- 📝 **Content Enhancement** - Improve existing content with AI assistance
- � **Multiple Content Types** - AI support for experience, education, projects, and skills

### Export & Deployment
- 📦 **Full Website Export** - Export complete, standalone portfolio websites as ZIP files
- 🖼️ **Asset Bundling** - Automatically includes all images, stylesheets, and dependencies
- 🚀 **Self-Contained** - Exported sites work without any backend (static HTML/CSS/JS)
- ⚙️ **Template-Specific Exports** - Each template exports with its unique design system

### CMS & Content Management
- 📝 **Sanity.io CMS** - Powerful headless CMS with intuitive Studio interface  
- 🔧 **Flexible Schemas** - Structured content types for all portfolio sections
- 🖼️ **Media Management** - Image uploads with automatic optimization via Sanity CDN
- 📊 **Document Validation** - Built-in validation for required fields and data integrity
- 🔍 **Reference Management** - Link skills, technologies across projects and experiences

### Technical Excellence
- 🔒 **Type-Safe** - Full TypeScript coverage with strict mode
- ♿ **Accessible** - WCAG compliant with semantic HTML
- 🚀 **SEO Optimized** - Server-side rendering, meta tags, Open Graph support
- 🎨 **Design System** - Shadcn UI components with custom Tailwind configuration
- 📱 **Modern Stack** - Next.js App Router, React Server Components, Sanity GROQ queries

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18.17.0 or higher
- **Sanity.io Account** (free tier available at [sanity.io](https://www.sanity.io))
- **Clerk Account** (for authentication, free tier at [clerk.com](https://clerk.com))
- **Google AI API Key** (optional, for AI features at [ai.google.dev](https://ai.google.dev))
- **npm** or **pnpm** package manager

### Installation

1. **Clone and Navigate**
```bash
cd "d:\Work\AI Landing"
```

2. **Install Dependencies**
```bash
npm install
# or
pnpm install
```

3. **Environment Setup**

Create a `.env.local` file in the root directory:

```bash
# Clerk Authentication (get from https://dashboard.clerk.com)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

# Sanity Configuration (get from https://www.sanity.io/manage)
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your-api-token

# Google AI (optional, for AI content generation)
GOOGLE_API_KEY=your-google-ai-api-key

# Server URL
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
```

4. **Set up Sanity Project**

```bash
# Login to Sanity
npx sanity login

# Initialize Sanity (if not already done)
npx sanity init

# Deploy Sanity Studio
npx sanity deploy
```

5. **Start Development Server**
```bash
npm run dev
```

6. **Access the Application**
- **Portfolio Homepage:** http://localhost:3000
- **Sanity Studio (CMS):** http://localhost:3000/studio
- **Sign In/Up:** http://localhost:3000/sign-in
- **User Portfolio:** http://localhost:3000/{username} (after creating account)

## 📚 Project Structure

```
portfolio-builder/
├── app/                           # Next.js App Router
│   ├── [username]/                # Dynamic user portfolio routes
│   │   ├── page.tsx              # User portfolio page with template rendering
│   │   └── layout.tsx            # Portfolio layout wrapper
│   ├── studio/                    # Sanity Studio route
│   │   └── [[...index]]/         # Sanity Studio catchall
│   ├── sign-in/                   # Authentication pages
│   ├── sign-up/
│   ├── api/                       # API routes
│   │   ├── clerk/                # Clerk webhook handlers
│   │   ├── ai/                   # AI content generation endpoints
│   │   └── export/               # Portfolio export functionality
│   ├── layout.tsx                # Root layout with providers
│   ├── page.tsx                  # Homepage/dashboard
│   └── globals.css               # Global styles + Tailwind
├── components/                    # React components
│   ├── templates/                # Portfolio templates
│   │   ├── minimal/             # Minimal template
│   │   ├── creative/            # Creative template
│   │   ├── professional/        # Professional template
│   │   └── modern/              # Modern template
│   ├── portfolio/                # Portfolio-specific components
│   │   ├── PortfolioScore.tsx
│   │   ├── SectionManager.tsx
│   │   └── ExportButton.tsx
│   ├── ui/                       # Shadcn UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   └── form.tsx
│   └── Navigation.tsx            # Global navigation
├── sanity/                        # Sanity CMS configuration
│   ├── schemas/                  # Content schemas
│   │   ├── user.ts              # User profile schema
│   │   ├── experience.ts        # Work experience
│   │   ├── education.ts         # Education
│   │   ├── project.ts           # Projects
│   │   ├── skill.ts             # Skills
│   │   ├── testimonial.ts       # Testimonials
│   │   └── settings.ts          # Portfolio settings
│   ├── lib/                      # Sanity utilities
│   │   ├── client.ts            # Sanity client configuration
│   │   ├── queries.ts           # GROQ queries
│   │   ├── documentFiltering.ts # Multi-tenant data filtering
│   │   └── image.ts             # Image URL builder
│   └── structure/                # Studio structure
├── lib/                          # Utility functions
│   ├── export-utils.ts          # Portfolio export logic
│   ├── portfolio-score.ts       # Completeness calculation
│   ├── ai-generator.ts          # AI content generation
│   └── utils.ts                 # General helpers
├── scripts/                      # Utility scripts
│   └── migrate-existing-documents.ts  # Data migration
└── sanity.config.ts             # Sanity Studio configuration
```

## 🎨 Portfolio Templates

### Minimal Template
Clean, minimalist design focused on content readability. Perfect for developers and designers who want their work to speak for itself.

**Features:** Clean typography, ample whitespace, subtle animations, mobile-optimized

### Creative Template  
Bold, vibrant design with eye-catching visuals and dynamic layouts. Ideal for creatives, designers, and artists.

**Features:** Color gradients, animated sections, grid layouts, visual hierarchy

### Professional Template
Traditional, business-oriented design with professional aesthetics. Best for corporate professionals and executives.

**Features:** Classic layout, professional color scheme, structured sections, resume-like format

### Modern Template
Contemporary design with glassmorphism effects and modern UI patterns. Great for tech professionals and innovators.

**Features:** Glass effects, gradient backgrounds, smooth transitions, modern card layouts

## 📊 Portfolio Sections

Each template supports the following customizable sections:

- **About** - Personal introduction, bio, and professional summary
- **Experience** - Work history with company details, dates, and achievements
- **Education** - Academic background and certifications
- **Skills** - Technical skills, tools, and proficiency levels
- **Projects** - Portfolio projects with descriptions, images, and links
- **Testimonials** - Client and colleague recommendations
- **Contact** - Contact information and social links

## 🛠️ Tech Stack

| Category | Technology | Purpose |
|----------|-----------|---------|
| **Framework** | Next.js 14 | React framework with App Router |
| **Language** | TypeScript | Type safety and developer experience |
| **Styling** | Tailwind CSS | Utility-first CSS framework |
| **Components** | Shadcn UI | High-quality React components |
| **Animations** | Framer Motion | Smooth, performant animations |
| **CMS** | Sanity.io | Structured content platform with Studio |
| **Authentication** | Clerk | User authentication and management |
| **AI** | Google Gemini | AI-powered content generation |
| **Icons** | Lucide React, Simple Icons | Beautiful, consistent icon sets |
| **Utilities** | JSZip, Mammoth, pdf2json | File handling and export |

## 📖 Usage Guide

### Creating Your Portfolio

1. **Sign Up**
   - Navigate to http://localhost:3000/sign-up
   - Create your account with Clerk authentication
   - Choose a unique username (this becomes your portfolio URL)

2. **Access Sanity Studio**
   - After signing in, go to http://localhost:3000/studio
   - You'll see your personalized content management interface
   - Only your documents are visible (multi-tenant isolation)

3. **Build Your Profile**
   - Click "User" to edit your basic profile information
   - Add your name, title, bio, profile photo, and resume
   - Set your portfolio template (Minimal, Creative, Professional, Modern)
   - Configure social links and contact information

4. **Add Content**
   - **Experience:** Add your work history with company details and achievements
   - **Education:** Include your academic background and certifications
   - **Projects:** Showcase your portfolio projects with images and links
   - **Skills:** List your technical skills and expertise
   - **Testimonials:** Add client or colleague recommendations

5. **Monitor Completion**
   - View your portfolio at http://localhost:3000/{your-username}
   - Check the Portfolio Completeness Score in the header
   - Follow suggestions to improve your profile completeness

6. **Use AI Assistance** (Optional)
   - In Sanity Studio, use AI buttons to generate content
   - Get ATS-optimized job descriptions
   - Generate professional summaries and descriptions
   - Enhance existing content with AI suggestions

7. **Export Your Portfolio**
   - Click the "Export Portfolio" button on your portfolio page
   - Download a complete, standalone website as a ZIP file
   - Includes all HTML, CSS, JavaScript, and images
   - Deploy anywhere (GitHub Pages, Netlify, Vercel, etc.)

### Best Practices

- **Profile Photo:** Use a professional, high-quality headshot
- **Bio:** Keep it concise (2-3 paragraphs) and highlight key achievements
- **Experience:** Use action verbs and quantify achievements
- **Projects:** Include live demos and GitHub links when possible
- **Skills:** Organize by proficiency level or category
- **Testimonials:** Use full names and companies for credibility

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
     - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
     - `CLERK_SECRET_KEY`
     - `NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in`
     - `NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up`
     - `NEXT_PUBLIC_SANITY_PROJECT_ID`
     - `NEXT_PUBLIC_SANITY_DATASET=production`
     - `SANITY_API_TOKEN`
     - `GOOGLE_API_KEY` (optional)
     - `NEXT_PUBLIC_SERVER_URL` (will be your Vercel URL)
   - Deploy!

3. **Sanity Production Setup**
   - Your Sanity project is already cloud-hosted
   - Update CORS origins in Sanity dashboard to include Vercel URL
   - Deploy Studio: `npx sanity deploy`
   - Access Studio at `https://your-project.sanity.studio`

4. **Clerk Production Setup**
   - Update Clerk dashboard with production URLs
   - Set allowed callback URLs to your Vercel domain
   - Configure webhook endpoints if using user sync

### Alternative Hosting

**Netlify:**
- Similar process to Vercel
- Add environment variables in Netlify dashboard
- Build command: `npm run build`
- Publish directory: `.next`

**Self-Hosted:**
- Build: `npm run build`
- Start: `npm run start`
- Requires Node.js server
- Set environment variables on your server

## 🔧 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Check TypeScript types
```

### Adding a New Portfolio Template

1. **Create Template Component** in `components/templates/your-template/`
2. **Implement Required Sections** (About, Experience, Education, Skills, Projects)
3. **Add Template Styles** using Tailwind CSS
4. **Register Template** in the template selection logic
5. **Add Export Support** in `lib/export-utils.ts`

### Customizing Sanity Schemas

1. **Edit Schema Files** in `sanity/schemas/`
2. **Update TypeScript Types** by regenerating types
3. **Test in Sanity Studio** at `/studio`
4. **Update Queries** in `sanity/lib/queries.ts` if needed

### Customizing Design

- **Colors:** Edit `tailwind.config.ts`
- **Global Styles:** Modify `app/globals.css`
- **Components:** Update files in `components/ui/`
- **Templates:** Customize individual templates in `components/templates/`

## 🎯 Design Decisions

### Why Next.js App Router?
- Server Components for better performance
- Built-in SEO with metadata API
- Dynamic routing for user portfolios (`/[username]`)
- Automatic code splitting and optimization

### Why Sanity.io?
- Real-time collaboration and content management
- Powerful GROQ query language
- Built-in image CDN with automatic optimization
- Excellent TypeScript support
- Portable Text for rich content editing
- Multi-tenant document filtering capabilities

### Why Clerk Authentication?
- Production-ready authentication out of the box
- User management with webhooks for sync
- Social login support
- Secure session management
- Easy integration with Next.js

### Why Google Gemini AI?
- Cost-effective AI generation
- Fast response times
- Good context understanding for professional content
- Easy integration with simple API

### Architecture Highlights

- **Multi-Tenant Isolation:** Document-level filtering ensures users only see their own data
- **Template System:** Modular template architecture allows easy addition of new designs
- **Export Functionality:** Complete static site generation with asset bundling
- **Portfolio Score:** Gamified completion tracking encourages profile optimization  
- **Type Safety:** End-to-end TypeScript from database to UI
- **Performance:** Server-side rendering, image optimization, lazy loading

## 📊 Performance

### Lighthouse Scores (Target)
- **Performance:** 90+
- **Accessibility:** 100
- **Best Practices:** 100
- **SEO:** 100

### Optimizations
- Next.js Image component for automatic optimization
- Sanity CDN for fast image delivery
- Lazy loading for images and sections
- Font optimization with next/font
- Tree-shaking for minimal bundle size
- Server Components reduce client JavaScript
- Static export for zero server cost deployment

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
- Check the documentation files:
  - [CMS Guide](./CMS_GUIDE.md)
  - [Architecture](./ARCHITECTURE.md)
  - [Deployment Guide](./DEPLOYMENT.md)
- Review Sanity.io docs: https://www.sanity.io/docs
- Review Clerk docs: https://clerk.com/docs

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Sanity.io Documentation](https://www.sanity.io/docs)
- [Clerk Authentication](https://clerk.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Shadcn UI Documentation](https://ui.shadcn.com)
- [Google AI Documentation](https://ai.google.dev/docs)

---

**Built with ❤️ using Next.js, Sanity.io, Clerk, and Tailwind CSS**
