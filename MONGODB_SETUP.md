# Portfolio Website - Setup Guide

## MongoDB Setup Required

Your portfolio website is ready, but needs a MongoDB database to enable the CMS admin panel.

### Option 1: MongoDB Atlas (Free, Recommended)

**Steps:**

1. **Create Account**
   - Go to https://www.mongodb.com/cloud/atlas/register
   - Sign up for free (no credit card required)

2. **Create Cluster**
   - Click "Build a Database"
   - Choose "M0 Free" tier
   - Select a region close to you
   - Click "Create Cluster"

3. **Create Database User**
   - Go to "Database Access"
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Username: `portfolio_admin`
   - Generate a strong password
   - Set role to "Read and write to any database"
   - Click "Add User"

4. **Allow Network Access**
   - Go to "Network Access"
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Click "Confirm"

5. **Get Connection String**
   - Go back to "Database"
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - It looks like: `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`

6. **Update .env File**
   - Open `d:\Work\AI Landing\.env`
   - Replace the MongoDB URI:
   ```
   MONGODB_URI=mongodb+srv://portfolio_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority
   ```
   - Replace `YOUR_PASSWORD` with your actual password
   - Replace `cluster0.xxxxx` with your cluster name

### Option 2: Local MongoDB (For offline development)

**Steps:**

1. **Install MongoDB**
   - Download from https://www.mongodb.com/try/download/community
   - Install and start MongoDB service

2. **Update .env**
   ```
   MONGODB_URI=mongodb://localhost:27017/portfolio
   ```

---

## After MongoDB Setup

1. **Stop and restart dev server**
   ```bash
   # Press Ctrl+C in terminal
   pnpm run dev
   ```

2. **Access CMS Admin**
   - Visit: http://localhost:3000/admin
   - Create your first admin account
   - Start adding content!

---

## Current Status

✅ All pages built and working  
✅ All components ready  
✅ Fallback content displays correctly  
⚠️ **Waiting for MongoDB connection**  

Once MongoDB is connected:
- `/admin` will work
- You can add your content
- CMS data will replace fallback content

---

## Quick MongoDB URI Examples

**Atlas (Cloud):**
```
mongodb+srv://username:password@cluster0.mongodb.net/portfolio?retryWrites=true&w=majority
```

**Local:**
```
mongodb://localhost:27017/portfolio
```

---

## Need Help?

The `.env.example` file has detailed instructions. Your `.env` file should look like:

```env
# MongoDB Connection
MONGODB_URI=mongodb+srv://your_username:your_password@your_cluster.mongodb.net/portfolio

# Payload CMS Secret (already set)
PAYLOAD_SECRET=yPdh4luAkSBj9WZCFI2dCz3QsaMFYmTVWo4DfLHP4rU=

# Server URL (already set)
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
```

Only the `MONGODB_URI` needs to be updated with a real MongoDB connection.
