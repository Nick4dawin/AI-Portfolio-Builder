# CMS Usage Guide

Complete guide for content creators using the AI Landing Builder CMS.

## Table of Contents
- [Getting Started](#getting-started)
- [Creating Your First Page](#creating-your-first-page)
- [Section Types Guide](#section-types-guide)
- [Best Practices](#best-practices)
- [Tips & Tricks](#tips--tricks)

## Getting Started

### Accessing the Admin Panel

1. Navigate to `http://localhost:3000/admin` (or your production URL + `/admin`)
2. On first visit, create an admin account:
   - **Email:** your-email@example.com
   - **Password:** Choose a strong password
   - **Name:** Your full name

3. You'll be logged in automatically

### Admin Dashboard Overview

The dashboard shows:
- **Pages:** All your landing pages
- **Media:** Uploaded images and files
- **Users:** Admin user accounts

## Creating Your First Page

### Step 1: Create New Page

1. Click **"Pages"** in the sidebar
2. Click **"Create New"** button
3. You'll see the page editor

### Step 2: Basic Information

**Title:** Internal name for your page (not shown to visitors)
- Example: "Product Launch Page 2024"

**Slug:** URL path for your page
- Example: `product-launch`
- Will be accessible at `/product-launch`
- Auto-formatted (lowercase, hyphens)

### Step 3: SEO Settings

Click **"SEO Settings"** to expand:

**Meta Title** (50-60 characters)
- Shows in search results and browser tabs
- Example: "Revolutionary SaaS Product | Company Name"

**Meta Description** (150-160 characters)
- Shows in search results snippet
- Example: "Discover how our SaaS platform helps teams collaborate 10x faster with AI-powered tools."

**Open Graph Image** (Optional)
- Image shown when sharing on social media
- Recommended: 1200x630px
- Upload via Media library

### Step 4: Add Sections

Click **"Add Section"** and choose a type:

#### Hero Section
Perfect for: Page top, first impression

**Required fields:**
- Headline (5-10 words)
- Subheadline (1-2 sentences)
- Primary CTA text and link

**Optional:**
- Secondary CTA
- Background image
- Theme (Gradient/Dark/Light)

**Example:**
```
Headline: "Build Landing Pages 10x Faster"
Subheadline: "AI-powered builder with drag-and-drop simplicity"
Primary CTA: "Start Free Trial" → /signup
Secondary CTA: "Watch Demo" → /demo
```

#### Features Section
Perfect for: Explaining product benefits

**Fields:**
- Heading: Section title
- Subheading: Optional description
- Features: Add 3-6 feature items
  - Icon: Lucide icon name (see lucide.dev)
  - Title: Feature name
  - Description: 2-3 sentences

**Example Features:**
```
Icon: "Zap"
Title: "Lightning Fast"
Description: "Pages load in under 1 second"

Icon: "Shield"
Title: "Enterprise Security"
Description: "Bank-grade encryption for all data"

Icon: "Users"
Title: "Team Collaboration"
Description: "Work together in real-time"
```

#### Pricing Section
Perfect for: Showcasing plans and pricing

**Fields:**
- Heading: Section title
- Tiers: Add 2-4 pricing tiers

**For each tier:**
- Name: "Starter", "Pro", "Enterprise"
- Price: "$29", "$99", "Custom"
- Period: "/month", "/year"
- Description: Who it's for
- Features: List of included features
- Highlighted: Check for "Most Popular" badge
- CTA Text: "Get Started"
- CTA Link: /signup

**Tip:** Highlight your most popular tier to guide users

#### Testimonials Section
Perfect for: Building trust and credibility

**Fields:**
- Heading: Section title
- Testimonials: Add 3-6 testimonials

**For each testimonial:**
- Quote: Customer feedback (2-4 sentences)
- Author: Full name
- Role: Job title
- Company: Company name (optional)
- Avatar: Upload photo (recommended)
- Rating: 1-5 stars

**Best practices:**
- Use real photos
- Include full names and companies
- Keep quotes specific and authentic

#### CTA Section
Perfect for: Converting visitors at key points

**Fields:**
- Headline: Action-focused message
- Description: Supporting text (optional)
- Button Text: "Start Free Trial", "Get Started"
- Button Link: Where to send users
- Theme: Primary/Dark/Light

**Example:**
```
Headline: "Ready to Transform Your Workflow?"
Description: "Join 10,000+ teams already using our platform"
Button: "Start Free Trial" → /signup
```

### Step 5: Reorder Sections

- **Drag the handle** (⋮⋮) on the left of each section
- Drop in new position
- Recommended order:
  1. Hero
  2. Features
  3. Testimonials
  4. Pricing
  5. CTA

### Step 6: Preview & Publish

**Save as Draft:**
- Click "Save" to save without publishing
- Preview by visiting `/{your-slug}` while logged in

**Publish:**
- Click "Publish" button
- Page goes live immediately
- Accessible at `/{your-slug}`

## Section Types Guide

### When to Use Each Section

| Section | Use Case | Placement |
|---------|----------|-----------|
| **Hero** | Grab attention, explain value | Top of page (always first) |
| **Features** | Explain what you offer | After hero |
| **Testimonials** | Build trust | Middle or before pricing |
| **Pricing** | Show plans and prices | Middle to end |
| **CTA** | Drive specific action | Between sections or at end |

### Recommended Page Structures

**Product Landing Page:**
1. Hero
2. Features
3. Testimonials
4. Pricing
5. CTA

**Event/Webinar Page:**
1. Hero (with countdown)
2. Features (benefits)
3. Testimonials
4. CTA

**Simple Conversion Page:**
1. Hero
2. Features
3. CTA

## Best Practices

### Writing Headlines

✅ **Good:**
- "Build Landing Pages 10x Faster"
- "The All-in-One Marketing Platform"
- "Ship Products Customers Love"

❌ **Avoid:**
- "Welcome to Our Website"
- "Homepage"
- Long, rambling sentences

**Rules:**
- 5-10 words maximum
- Clear value proposition
- Action-oriented when possible

### Writing CTAs

✅ **Good:**
- "Start Free Trial"
- "Get Started Now"
- "Download the Guide"

❌ **Avoid:**
- "Click Here"
- "Submit"
- "Learn More" (too vague)

**Rules:**
- Action verbs
- Specific outcome
- Create urgency when appropriate

### Choosing Icons

1. Visit **lucide.dev**
2. Search for relevant icon
3. Copy icon name (e.g., "Zap", "Shield", "Users")
4. Paste in Icon field
5. Icon appears automatically

**Popular icons:**
- Speed: Zap, Rocket, TrendingUp
- Security: Shield, Lock, CheckCircle
- Team: Users, Group, Contact
- Features: Star, Sparkles, Award

### Image Guidelines

**Hero backgrounds:**
- 1920x1080px minimum
- Use high-quality images
- Consider contrast (text must be readable)

**Feature images:**
- 1024x576px recommended
- Clear, focused subjects
- Professional quality

**Testimonial avatars:**
- 400x400px minimum
- Headshots work best
- Real photos > stock photos

**OG images (social sharing):**
- 1200x630px exactly
- Include headline or logo
- High contrast, bold text

## Tips & Tricks

### Keyboard Shortcuts

- **Save:** Ctrl/Cmd + S
- **Publish:** Ctrl/Cmd + Shift + P
- **New Section:** Click "+ Add Section"

### Duplicating Content

Want to use similar sections across pages?
1. Open existing page
2. Copy section content
3. Create new page
4. Paste into section fields

### A/B Testing Ideas

Test different versions by creating multiple pages:
- `/pricing-v1` vs `/pricing-v2`
- Compare conversion rates
- Keep winning version

### Performance Tips

- **Compress images** before uploading (TinyPNG.com)
- Use **WebP format** when possible
- Keep page to **5-7 sections** max
- Limit **section content** to essentials

### SEO Checklist

Before publishing, ensure:
- ✅ Meta title filled (50-60 chars)
- ✅ Meta description filled (150-160 chars)
- ✅ All images have alt text
- ✅ Page slug is descriptive
- ✅ Primary keyword in headline
- ✅ OG image uploaded

### Common Mistakes to Avoid

❌ **Too many sections**
- Limit to 5-7 sections
- Users get overwhelmed

❌ **Stock photo overload**
- Use real product screenshots
- Real customer photos

❌ **Weak CTAs**
- Be specific and action-oriented
- Create clear next steps

❌ **No mobile testing**
- Always preview on mobile
- Most traffic is mobile

❌ **Forgetting SEO fields**
- Always fill meta title/description
- Huge impact on traffic

## Troubleshooting

### "Page not found" after publishing

**Solution:**
- Check slug doesn't have spaces or special characters
- Ensure status is "Published" not "Draft"
- Clear browser cache

### Images not showing

**Solution:**
- Check file size (max 5MB)
- Use supported formats (JPG, PNG, WebP)
- Verify alt text is filled

### Section not appearing

**Solution:**
- Ensure section is saved
- Check section isn't collapsed
- Verify page is published

### Changes not visible

**Solution:**
- Hard refresh: Ctrl/Cmd + Shift + R
- Clear browser cache
- Wait 60 seconds for revalidation

## Getting Help

Need assistance?
- Check [README.md](./README.md) for technical docs
- Review [ARCHITECTURE.md](./ARCHITECTURE.md) for system details
- Open GitHub issue for bugs

---

**Happy building! 🚀**
