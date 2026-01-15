# Sanity Project Setup Instructions

## Create Your Sanity Project (2 minutes)

Your portfolio builder is ready for Sanity CMS! Follow these steps:

### Step 1: Create Sanity Account
1. Go to: https://www.sanity.io/manage
2. Sign up with your email (free tier is perfect)

### Step 2: Create New Project
1. Click "Create Project"
2. Name: `Portfolio Builder` (or your choice)
3. Select dataset: `production`
4. Click "Create"

### Step 3: Get Your Project Credentials
After creating the project:

1. **Copy Project ID**
   - You'll see it in the project dashboard
   - Format: `abc12xyz` (alphanumeric string)

2. **Dataset Name**
   - Usually: `production`

3. **API Token** (Optional for now)
   - Go to "API" tab
   - Click "Add API token"
   - Name: "Development"
   - Permissions: "Editor"
   - Copy the token

### Step 4: Update .env File
Open `d:\Work\AI Landing\.env` and add:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_token_here
```

### What Happens Next:
Once you update the `.env` file, I will:
1. Build the multi-tenant routes (`/[username]`)
2. Create all portfolio pages
3. Build the export functionality
4. Test everything

**Let me know when you've updated the .env file!**
