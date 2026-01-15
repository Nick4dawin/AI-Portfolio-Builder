# Deployment Guide

Complete guide for deploying your Multi-Tenant Portfolio Builder to production.

## Deployment Options

### Option 1: Vercel + Sanity.io + Clerk (Recommended)

**Best for:** Production deployments, automatic scaling, zero DevOps

**Cost:** Free tier available for all services

#### Step 1: Setup Sanity.io

1. **Create Account**
   - Visit https://www.sanity.io
   - Sign up for free account
   - Verify your email

2. **Create Project**
   ```bash
   # Login to Sanity
   npx sanity login
   
   # Initialize project (if not already done)
   npx sanity init
   ```
   
   - Choose a project name: `portfolio-builder`
   - Select "Create new project"
   - Choose dataset: `production`
   - Save your **Project ID** (you'll need this)

3. **Generate API Token**
   - Visit https://www.sanity.io/manage
   - Select your project
   - Navigate to "API" → "Tokens"
   - Click "Add API token"
   - Name: `Production Token`
   - Permissions: `Editor`
   - Save the token (you won't see it again!)

4. **Configure CORS**
   - In Sanity Manage → API → CORS Origins
   - Add your Vercel domain (will add after deployment)
   - Add `http://localhost:3000` for local testing
   - Enable credentials if needed

#### Step 2: Setup Clerk Authentication

1. **Create Account**
   - Visit https://clerk.com
   - Sign up for free account

2. **Create Application**
   - Click "Add application"
   - Name: `Portfolio Builder`
   - Choose sign-in methods: Email, Google, GitHub (recommended)
   - Click "Create application"

3. **Get API Keys**
   - In Clerk Dashboard → API Keys
   - Copy **Publishable key** (starts with `pk_test_...`)
   - Copy **Secret key** (starts with `sk_test_...`)
   - Save both keys securely

4. **Configure Webhooks** (Optional, for user sync)
   - Clerk Dashboard → Webhooks
   - Click "Add Endpoint"
   - Endpoint URL: `https://your-domain.vercel.app/api/clerk/webhook`
   - Subscribe to: `user.created`, `user.updated`, `user.deleted`
   - Copy the signing secret

#### Step 3: Setup Google AI (Optional)

1. **Get API Key**
   - Visit https://ai.google.dev
   - Click "Get API key"
   - Create new project or use existing
   - Enable Gemini API
   - Copy your API key

#### Step 4: Deploy to Vercel

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Portfolio Builder"
   git branch -M main
   git remote add origin https://github.com/yourusername/portfolio-builder.git
   git push -u origin main
   ```

2. **Import to Vercel**
   - Visit https://vercel.com/new
   - Sign in with GitHub
   - Click "Import Project"
   - Select your repository
   - Click "Import"

3. **Configure Environment Variables**
   
   Add these in Vercel dashboard (Settings → Environment Variables):
   
   ```bash
   # Clerk Authentication
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxx
   CLERK_SECRET_KEY=sk_test_xxxxxxxxxxxxx
   NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
   NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
   
   # Sanity CMS
   NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
   NEXT_PUBLIC_SANITY_DATASET=production
   SANITY_API_TOKEN=skxxxxxxxxxxxxx
   
   # Google AI (Optional)
   GOOGLE_API_KEY=your-google-ai-key
   
   # Server URL (update after first deployment)
   NEXT_PUBLIC_SERVER_URL=https://your-project.vercel.app
   
   # Clerk Webhook Secret (Optional)
   CLERK_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxx
   ```

4. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Your site will be live!

5. **Update CORS and Redirects**
   - Copy your Vercel URL: `https://your-project.vercel.app`
   - In Sanity Manage → CORS Origins → Add the Vercel URL
   - In Clerk Dashboard → Paths → Add Vercel URL to allowed origins
   - Update `NEXT_PUBLIC_SERVER_URL` in Vercel with your actual URL

6. **Deploy Sanity Studio** (Optional - for standalone Studio)
   ```bash
   npx sanity deploy
   ```
   - Choose a studio hostname: `your-project.sanity.studio`
   - Access at: `https://your-project.sanity.studio`
   - Or use embedded Studio at: `https://your-project.vercel.app/studio`

7. **Test Your Deployment**
   - Visit `https://your-project.vercel.app`
   - Click "Sign Up" to create an account
   - Choose your username
   - Access Sanity Studio at `/studio`
   - Build your portfolio!

#### Step 5: Custom Domain (Optional)

1. In Vercel dashboard → Settings → Domains
2. Add your domain: `yourdomain.com`
3. Configure DNS records as shown
4. Update environment variables:
   - `NEXT_PUBLIC_SERVER_URL=https://yourdomain.com`
5. Update Clerk allowed origins with your custom domain
6. Update Sanity CORS origins with your custom domain

### Option 2: Netlify

**Best for:** Alternative to Vercel with similar features

1. **Push to GitHub** (same as Vercel steps)

2. **Deploy to Netlify**
   - Visit https://app.netlify.com/start
   - Connect GitHub repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `.next`
   
3. **Configure Environment Variables**
   - Add all the same environment variables as Vercel
   - Update `NEXT_PUBLIC_SERVER_URL` with your Netlify URL
   
4. **Update Services**
   - Add Netlify URL to Sanity CORS origins
   - Add Netlify URL to Clerk allowed origins

### Option 3: Self-Hosted (VPS)

**Best for:** Full control, custom infrastructure

**Requirements:**
- VPS (DigitalOcean, AWS, Linode, etc.)
- Node.js 18+
- Domain name
- Sanity.io and Clerk accounts (cloud services)

**Steps:**

1. **Setup Server**
   ```bash
   # Update system
   sudo apt update && sudo apt upgrade -y
   
   # Install Node.js 18
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt install -y nodejs
   
   # Install PM2 for process management
   sudo npm install -g pm2
   ```

2. **Clone Repository**
   ```bash
   git clone https://github.com/yourusername/portfolio-builder.git
   cd portfolio-builder
   ```

3. **Install Dependencies**
   ```bash
   npm install
   ```

4. **Configure Environment**
   ```bash
   cp .env.local.example .env.local
   nano .env.local
   # Fill in your Sanity, Clerk, and Google AI keys
   ```

5. **Build**
   ```bash
   npm run build
   ```

6. **Start with PM2**
   ```bash
   pm2 start npm --name "portfolio-builder" -- start
   pm2 save
   pm2 startup
   ```

7. **Configure Nginx**
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;
       
       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

8. **Setup SSL (Let's Encrypt)**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d yourdomain.com
   ```

9. **Update Service URLs**
   - Add your domain to Sanity CORS origins
   - Add your domain to Clerk allowed origins
   - Update `NEXT_PUBLIC_SERVER_URL` in `.env.local`

## Post-Deployment Checklist

### Security
- [ ] Enable 2FA for Clerk dashboard
- [ ] Enable 2FA for Sanity.io account
- [ ] Rotate API tokens if shared during development
- [ ] Configure Clerk session settings (timeout, multi-session)
- [ ] Review Sanity CORS origins (remove wildcards)
- [ ] Set up rate limiting for API routes
- [ ] Enable Clerk bot detection
- [ ] Review user permissions in Sanity

### Performance
- [ ] Enable Vercel Analytics
- [ ] Configure image domains in `next.config.mjs`
- [ ] Test Sanity CDN image delivery
- [ ] Enable compression (automatic on Vercel)
- [ ] Test Lighthouse scores
- [ ] Verify lazy loading works correctly
- [ ] Check bundle size and optimize if needed

### Monitoring
- [ ] Setup error tracking (Sentry recommended)
- [ ] Configure uptime monitoring (Uptime Robot, Pingdom)
- [ ] Enable Vercel logs and alerts
- [ ] Setup Sanity webhook monitoring
- [ ] Configure Clerk webhook monitoring
- [ ] Test AI API usage and set up billing alerts

### SEO & Analytics
- [ ] Submit sitemap to Google Search Console
- [ ] Verify domain in Google Search Console
- [ ] Setup Google Analytics or Plausible
- [ ] Configure robots.txt
- [ ] Test Open Graph tags with social media debuggers
- [ ] Verify meta tags for all pages
- [ ] Test structured data (Schema.org)

### User Experience
- [ ] Test user sign-up flow end-to-end
- [ ] Verify email verification works
- [ ] Test portfolio creation and editing
- [ ] Verify template switching works
- [ ] Test portfolio export functionality
- [ ] Check mobile responsiveness
- [ ] Test AI content generation
- [ ] Verify portfolio completeness score accuracy

## Continuous Deployment

### Vercel (Automatic)

Every push to main branch:
1. Vercel detects commit
2. Runs build automatically
3. Deploys if successful
4. Updates production URL

### Manual Revalidation

Force Next.js to regenerate pages:

```bash
curl -X POST https://your-domain.com/api/revalidate?secret=YOUR_REVALIDATE_TOKEN
```

## Environment Variables Reference

| Variable | Required | Description | Example |
|----------|----------|-------------|---------|
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | ✅ | Clerk publishable key | `pk_test_...` |
| `CLERK_SECRET_KEY` | ✅ | Clerk secret key | `sk_test_...` |
| `NEXT_PUBLIC_CLERK_SIGN_IN_URL` | ✅ | Sign-in page path | `/sign-in` |
| `NEXT_PUBLIC_CLERK_SIGN_UP_URL` | ✅ | Sign-up page path | `/sign-up` |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | ✅ | Sanity project ID | `abc12345` |
| `NEXT_PUBLIC_SANITY_DATASET` | ✅ | Sanity dataset name | `production` |
| `SANITY_API_TOKEN` | ✅ | Sanity API token with Editor permissions | `sk...` |
| `NEXT_PUBLIC_SERVER_URL` | ✅ | Your public URL | `https://yourdomain.com` |
| `GOOGLE_API_KEY` | ❌ | Google AI API key for content generation | `AI...` |
| `CLERK_WEBHOOK_SECRET` | ❌ | Clerk webhook signing secret | `whsec_...` |

## Troubleshooting

### Build Fails

**Error:** Module not found
```bash
# Clear cache and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
# or
rm -rf node_modules package-lock.json
npm install
```

**Error:** TypeScript errors
```bash
# Check types
npm run type-check

# Regenerate Sanity types if needed
npx sanity schema extract
```

### Sanity Connection Issues

**Error:** "Project not found" or authentication fails
- Verify `NEXT_PUBLIC_SANITY_PROJECT_ID` is correct
- Check that `SANITY_API_TOKEN` has proper permissions (Editor)
- Ensure token hasn't expired
- Confirm dataset name matches (`production` vs `development`)

**CORS errors in browser:**
- Add your domain to Sanity CORS origins
- Include `http://localhost:3000` for local development
- Enable "Allow credentials" if needed

### Clerk Authentication Issues

**Users can't sign in:**
- Verify Clerk API keys are correct (publishable and secret)
- Check that sign-in/sign-up URLs match your configuration
- Ensure domain is added to Clerk allowed origins
- Verify webhook endpoint is accessible (if using webhooks)

**Infinite redirect loops:**
- Check `NEXT_PUBLIC_CLERK_SIGN_IN_URL` and `NEXT_PUBLIC_CLERK_SIGN_UP_URL`
- Ensure middleware is properly configured
- Verify no conflicting redirect logic

### Images Not Loading

**Sanity images not displaying:**
- Check Sanity CDN URL format in image builder
- Verify image references in Sanity Studio
- Ensure images are published (not just drafts)
- Check `next.config.mjs` image domains include Sanity CDN

**User uploaded images missing:**
- Verify Sanity asset upload permissions
- Check file size limits
- Ensure proper image field configuration in schemas

### Studio Issues

**Studio not loading at `/studio`:**
- Verify `app/studio/[[...index]]/page.tsx` exists
- Check Sanity config file `sanity.config.ts`
- Clear Next.js cache: `rm -rf .next`
- Restart dev server

**Documents not showing in Studio:**
- Check document filtering in `sanity/lib/documentFiltering.ts`
- Verify user is authenticated with Clerk
- Ensure correct userId is being used for filtering
- Check Sanity query syntax

### AI Generation Not Working

**AI requests failing:**
- Verify `GOOGLE_API_KEY` is set correctly
- Check API quota and billing in Google AI console
- Ensure API endpoint is accessible
- Check error logs for specific error messages

### Portfolio Export Issues

**Export generates empty or broken ZIP:**
- Check that all portfolio data exists in Sanity
- Verify image URLs are accessible
- Ensure template components are rendering correctly
- Check browser console for JavaScript errors

**Missing styles in exported portfolio:**
- Verify CSS is being inlined correctly
- Check that Tailwind classes are being processed
- Ensure all assets are being bundled

## Performance Optimization

### 1. Sanity Queries

**Use projection to fetch only needed fields:**
```groq
*[_type == "user" && username == $username][0] {
  name,
  title,
  bio,
  "profileImage": profileImage.asset->url,
  // Only fetch what you need
}
```

**Use references wisely:**
```groq
*[_type == "project"] {
  title,
  description,
  "skills": skills[]->name  // Expand references only when needed
}
```

### 2. Image Optimization

**Sanity CDN parameters:**
```typescript
import imageUrlBuilder from '@sanity/image-url'

const builder = imageUrlBuilder(client)

function urlFor(source) {
  return builder.image(source)
    .width(800)
    .quality(80)
    .format('webp')  // Modern format
    .fit('max')      // Responsive sizing
}
```

**Next.js Image component:**
```typescript
<Image
  src={imageUrl}
  width={800}
  height={600}
  quality={80}
  loading="lazy"
  alt="Portfolio image"
/>
```

### 3. Vercel Edge Config

Enable edge runtime for API routes:
```typescript
export const runtime = 'edge'
export const dynamic = 'force-dynamic'
```

### 4. Caching Strategies

**Enable ISR (Incremental Static Regeneration):**
```typescript
export const revalidate = 3600 // Revalidate every hour

export default async function PortfolioPage({ params }) {
  // Page will be regenerated at most once per hour
}
```

**Client-side caching with SWR or React Query:**
```typescript
import useSWR from 'swr'

const { data, error } = useSWR('/api/portfolio', fetcher, {
  revalidateOnFocus: false,
  revalidateOnReconnect: false,
})
```

### 5. Bundle Optimization

**Analyze bundle size:**
```bash
# Install analyzer
npm install @next/bundle-analyzer

# Add to next.config.mjs
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

# Run analysis
ANALYZE=true npm run build
```

**Dynamic imports for heavy components:**
```typescript
const TemplateRenderer = dynamic(() => import('./TemplateRenderer'), {
  loading: () => <Skeleton />,
})
```

## Backup & Recovery

### Sanity Data Export

**Manual export via CLI:**
```bash
# Export entire dataset
npx sanity dataset export production backup-$(date +%Y%m%d).tar.gz

# Export to a different location
npx sanity dataset export production ./backups/backup.tar.gz
```

**Import backup:**
```bash
# Import from backup
npx sanity dataset import backup-20260116.tar.gz production

# Replace existing data (careful!)
npx sanity dataset import backup.tar.gz production --replace
```

### Automated Backups

**Using Sanity's Built-in History:**
- Sanity automatically keeps document history
- Access via Studio: Document → "Review changes"
- Can restore to any previous version
- History retention depends on plan (30 days on free tier)

**Custom Backup Script:**
```bash
#!/bin/bash
# backup-sanity.sh

DATE=$(date +%Y%m%d-%H%M%S)
BACKUP_DIR="./sanity-backups"
DATASET="production"

mkdir -p $BACKUP_DIR

echo "Starting Sanity backup..."
npx sanity dataset export $DATASET "$BACKUP_DIR/backup-$DATE.tar.gz"

# Optional: Upload to cloud storage
# aws s3 cp "$BACKUP_DIR/backup-$DATE.tar.gz" s3://your-bucket/sanity-backups/

echo "Backup complete: backup-$DATE.tar.gz"

# Optional: Keep only last 30 days of backups
find $BACKUP_DIR -name "backup-*.tar.gz" -mtime +30 -delete
```

**Schedule with cron:**
```bash
# Run daily at 2 AM
0 2 * * * cd /path/to/project && ./backup-sanity.sh
```

### Clerk User Backup

Clerk handles user data automatically. However, you can:
- Export user list via Clerk Dashboard → Users → Export
- Use Clerk API to fetch user data programmatically
- Sync users to your own database via webhooks (recommended)

### Portfolio Data Export

Users can export their own portfolios:
- Use the built-in export functionality
- Generates standalone HTML/CSS/JS sites
- All user-generated content is preserved
- Can be re-imported or hosted anywhere

## Scaling Considerations

### When to Scale

Monitor these metrics:
- Response time > 2 seconds consistently
- Memory usage > 80% on self-hosted
- High API request volume
- Sanity API rate limits being hit
- Clerk user count approaching plan limits

### Application Scaling (Vercel)

**Automatic scaling:**
- Vercel auto-scales based on traffic
- No configuration needed
- Serverless functions scale independently
- Edge functions distribute globally

**Manual optimizations:**
- Enable Edge Runtime for API routes
- Use ISR for frequently accessed pages
- Implement proper caching strategies
- Optimize bundle size

### Sanity Scaling

**Free tier limits:**
- 100k API requests/month
- 5GB assets
- 3 datasets
- Unlimited documents

**When to upgrade:**
- Exceeding API request limits
- Need more asset storage
- Require additional datasets
- Want longer document history
- Need higher performance tier

**Optimization strategies:**
- Use CDN parameters for image optimization
- Implement client-side caching
- Use GROQ projections to fetch less data
- Cache frequently accessed queries
- Use webhooks to sync static copies

### Clerk Scaling

**Free tier:**
- 10,000 Monthly Active Users (MAU)
- Unlimited total users
- All authentication methods

**When to upgrade:**
- Exceeding MAU limits
- Need advanced features (organizations, SAML SSO)
- Want custom branding
- Require higher rate limits

### CDN and Assets

**Sanity Image CDN:**
- Automatically scales globally
- Optimized image delivery
- Automatic format conversion (WebP, AVIF)
- Built-in caching

**Additional optimization:**
- Use Vercel's built-in CDN
- Configure proper cache headers
- Implement lazy loading
- Use responsive images

### Database Considerations

**Sanity is fully managed:**
- No database scaling needed
- Automatic replication
- Global CDN distribution
- High availability built-in

**Best practices:**
- Structure documents efficiently
- Avoid deeply nested references
- Use appropriate field types
- Implement proper indexing (automatic)

---

**Need help?** Check the [README](./README.md) or open a GitHub issue.
