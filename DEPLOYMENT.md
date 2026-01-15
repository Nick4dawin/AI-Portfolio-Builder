# Deployment Guide

Complete guide for deploying your AI Landing Builder to production.

## Deployment Options

### Option 1: Vercel + MongoDB Atlas (Recommended)

**Best for:** Production deployments, automatic scaling, zero DevOps

**Cost:** Free tier available for both services

#### Step 1: Setup MongoDB Atlas

1. **Create Account**
   - Visit https://cloud.mongodb.com
   - Sign up for free account

2. **Create Cluster**
   - Click "Build a Database"
   - Choose "M0 Free" tier
   - Select region closest to your users
   - Click "Create Cluster"

3. **Configure Access**
   - Database Access → Add New Database User
   - Username: `ailandingadmin`
   - Password: Generate secure password (save it!)
   - Database User Privileges: Atlas admin

4. **Network Access**
   - Network Access → Add IP Address
   - Click "Allow Access from Anywhere" (0.0.0.0/0)
   - Note: In production, restrict to Vercel IPs

5. **Get Connection String**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy connection string
   - Replace `<password>` with your password
   - Example: `mongodb+srv://ailandingadmin:PASSWORD@cluster0.xxxxx.mongodb.net/ai-landing-builder`

#### Step 2: Deploy to Vercel

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: AI Landing Builder"
   git branch -M main
   git remote add origin https://github.com/yourusername/ai-landing-builder.git
   git push -u origin main
   ```

2. **Import to Vercel**
   - Visit https://vercel.com/new
   - Sign in with GitHub
   - Click "Import Project"
   - Select your repository
   - Click "Import"

3. **Configure Environment Variables**
   
   Add these in Vercel dashboard:
   
   ```bash
   MONGODB_URI=mongodb+srv://ailandingadmin:PASSWORD@cluster0.xxxxx.mongodb.net/ai-landing-builder
   PAYLOAD_SECRET=your-super-secret-key-minimum-32-characters
   NEXT_PUBLIC_SERVER_URL=https://your-project.vercel.app
   ```
   
   **Generate PAYLOAD_SECRET:**
   ```bash
   openssl rand -base64 32
   ```

4. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Your site will be live!

5. **Create Admin Account**
   - Visit `https://your-project.vercel.app/admin`
   - Create your first admin account
   - Start adding content!

#### Step 3: Custom Domain (Optional)

1. In Vercel dashboard → Settings → Domains
2. Add your domain: `yourdomain.com`
3. Configure DNS records as shown
4. Update `NEXT_PUBLIC_SERVER_URL` to your domain

### Option 2: Railway

**Best for:** Full-stack deployment in one place

1. **Create Account**
   - Visit https://railway.app
   - Sign up with GitHub

2. **New Project**
   - Click "New Project"
   - Choose "Deploy from GitHub repo"
   - Select your repository

3. **Add MongoDB**
   - Click "New"
   - Select "Database" → "MongoDB"
   - Railway provides connection string automatically

4. **Configure Variables**
   - Click on your Next.js service
   - Variables tab
   - Add same variables as Vercel

5. **Deploy**
   - Railway auto-deploys
   - Get public URL from settings

### Option 3: Self-Hosted (VPS)

**Best for:** Full control, custom infrastructure

**Requirements:**
- VPS (DigitalOcean, AWS, etc.)
- Node.js 18+
- MongoDB installed or access to MongoDB Atlas
- Domain name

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
   git clone https://github.com/yourusername/ai-landing-builder.git
   cd ai-landing-builder
   ```

3. **Install Dependencies**
   ```bash
   npm install
   ```

4. **Configure Environment**
   ```bash
   cp .env.example .env
   nano .env
   # Fill in your values
   ```

5. **Build**
   ```bash
   npm run build
   ```

6. **Start with PM2**
   ```bash
   pm2 start npm --name "ai-landing-builder" -- start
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

## Post-Deployment Checklist

### Security
- [ ] Change default admin password
- [ ] Rotate `PAYLOAD_SECRET`
- [ ] Enable 2FA for admin accounts
- [ ] Restrict MongoDB IP whitelist
- [ ] Setup rate limiting
- [ ] Configure CORS properly

### Performance
- [ ] Enable Vercel Analytics
- [ ] Configure image domains in `next.config.mjs`
- [ ] Setup CDN for media files
- [ ] Enable compression (automatic on Vercel)
- [ ] Test Lighthouse scores

### Monitoring
- [ ] Setup error tracking (Sentry)
- [ ] Configure uptime monitoring
- [ ] Setup MongoDB alerts
- [ ] Enable Vercel logs
- [ ] Configure backup schedule

### SEO
- [ ] Submit sitemap to Google
- [ ] Verify Google Search Console
- [ ] Setup Google Analytics
- [ ] Configure robots.txt
- [ ] Test Open Graph tags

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
| `MONGODB_URI` | ✅ | MongoDB connection string | `mongodb+srv://...` |
| `PAYLOAD_SECRET` | ✅ | Secret for encrypting data | `openssl rand -base64 32` |
| `NEXT_PUBLIC_SERVER_URL` | ✅ | Your public URL | `https://yourdomain.com` |
| `OPENAI_API_KEY` | ❌ | For AI features | `sk-...` |

## Troubleshooting

### Build Fails

**Error:** Module not found
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**Error:** TypeScript errors
```bash
# Check types
npm run type-check
```

### MongoDB Connection Fails

- Verify connection string format
- Check IP whitelist (0.0.0.0/0 for allowed)
- Confirm user credentials
- Ensure cluster is active

### Images Not Loading

- Check `next.config.mjs` image domains
- Verify S3/media storage configuration
- Ensure uploads directory exists
- Check file permissions

### Admin Panel 404

- Verify Payload routes are configured
- Check `app/api/[[...slug]]/route.ts` exists
- Clear Next.js cache: `rm -rf .next`

## Performance Optimization

### 1. Database Indexes

```javascript
// In MongoDB Atlas
db.pages.createIndex({ slug: 1 })
db.media.createIndex({ filename: 1 })
```

### 2. Vercel Edge Config

Enable edge runtime for API routes:
```typescript
export const runtime = 'edge'
```

### 3. Image Optimization

Customize in `next.config.mjs`:
```javascript
images: {
  formats: ['image/avif', 'image/webp'],
  deviceSizes: [640, 750, 828, 1080, 1200, 1920],
}
```

## Backup & Recovery

### Manual Backup

```bash
# MongoDB backup
mongodump --uri="mongodb+srv://..." --out=backup/

# Restore
mongorestore --uri="mongodb+srv://..." backup/
```

### Automated Backups

**MongoDB Atlas:**
- Cloud Backups (available on paid tiers)
- Point-in-time recovery
- Scheduled snapshots

**Alternative: Custom Script**
```bash
# Schedule with cron
0 2 * * * cd /path/to/project && ./backup.sh
```

## Scaling Considerations

### When to Scale

Monitor these metrics:
- Response time > 2 seconds
- Memory usage > 80%
- CPU usage consistently high
- Database connections maxed out

### Horizontal Scaling

Next.js (Vercel):
- Auto-scales automatically
- No configuration needed

### Database Scaling

MongoDB Atlas:
- Upgrade to M10+ for auto-scaling
- Add read replicas
- Enable sharding for large datasets

---

**Need help?** Check the [README](./README.md) or open a GitHub issue.
