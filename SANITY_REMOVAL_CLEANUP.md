# Sanity Removal Cleanup Guide

## Package Removal

Run this command to remove all Sanity-related packages:

```bash
pnpm remove @sanity/client @sanity/image-url @sanity/vision next-sanity sanity
```

## Files to Delete

### Sanity Directory & Config
```bash
# Remove the entire sanity directory
rm -rf sanity/

# Remove Sanity config file
rm sanity.config.ts
```

### Sanity Studio Route
```bash
# Remove the studio route
rm -rf app/studio/
```

### Legacy Sanity Library Files
```bash
rm lib/sanity.ts
rm lib/sanity-admin.ts
rm lib/sanity-mutations.ts
```

### Old Scripts
```bash
rm scripts/migrate-existing-documents.ts
rm scripts/flush-cms.ts
```

### Documentation
```bash
rm SANITY_SETUP.md
```

## Environment Variables

Update your `.env.local` file to remove Sanity variables and ensure MongoDB is configured:

```bash
# Remove these:
# NEXT_PUBLIC_SANITY_PROJECT_ID=...
# NEXT_PUBLIC_SANITY_DATASET=...
# SANITY_API_TOKEN=...

# Ensure you have:
MONGODB_URI=your_mongodb_connection_string
```

## Verification

After cleanup, run:

```bash
# Check for any remaining Sanity references
grep -r "sanity" --exclude-dir=node_modules --exclude-dir=.next --exclude="*.md"

# Build the project to check for errors
pnpm run build
```

## Note

The migration is complete! Your portfolio now uses:
- **MongoDB** for data storage
- **Custom UI** at `/dashboard/edit` for editing
- **Local file storage** for images in `public/uploads/`
- **Clerk** for authentication (unchanged)
