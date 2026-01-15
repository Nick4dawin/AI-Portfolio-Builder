# Environment Configuration Guide

To complete the setup of your Portfolio Builder with Authentication and AI features, you need to configure the following environment variables in your `.env.local` file.

## Required Environment Variables

Create a `.env.local` file in the root of your project with the following variables:

### 1. Clerk Authentication

1. Go to [clerk.com](https://clerk.com) and create a new application
2. In your Clerk Dashboard, go to **API Keys**
3. Copy the following values:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard
```

### 2. Clerk Webhook (for Sanity User Auto-Creation)

1. In Clerk Dashboard, go to **Webhooks**
2. Click **Add Endpoint**
3. Set URL to: `https://your-domain.com/api/webhooks/clerk` (or use ngrok for local testing)
4. Subscribe to the `user.created` event
5. Copy the **Signing Secret**:

```env
CLERK_WEBHOOK_SECRET=whsec_...
```

### 3. Sanity CMS

You should already have these from your existing setup:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
```

**New:** You need an **Admin Token** with write permissions:

1. Go to [sanity.io/manage](https://sanity.io/manage)
2. Select your project
3. Go to **API** → **Tokens**
4. Create a new token with **Editor** permissions
5. Copy the token:

```env
SANITY_API_TOKEN=sk...
```

### 4. Google Gemini AI

1. Go to [ai.google.dev](https://ai.google.dev/)
2. Get your API key from **Google AI Studio**
3. Add it to your environment:

```env
GOOGLE_GEMINI_API_KEY=AIza...
```

## Testing the Webhook Locally

For local development, you can use [ngrok](https://ngrok.com/) to expose your local server:

```bash
# In a separate terminal
ngrok http 3000
```

Then use the ngrok URL in your Clerk webhook configuration:
```
https://your-ngrok-url.ngrok.io/api/webhooks/clerk
```

## Verification

After setting up all environment variables:

1. Restart your dev server: `pnpm run dev`
2. Sign up for a new account
3. Check your Sanity Studio to verify the user was created
4. Test uploading a resume
5. Test the AI chat feature

All features should now be fully functional!
