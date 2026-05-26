# Netlify Deployment Guide

This guide will help you deploy your Indian stock market application to Netlify.

## Prerequisites

- A [Netlify account](https://netlify.com) (sign up for free)
- Your project pushed to GitHub, GitLab, or Bitbucket
- Node.js 20+ installed locally

## Step 1: Prepare Your Project

### 1.1 Verify Build Configuration
Your project is already configured for Netlify with:
- `netlify.toml` - Build and runtime configuration
- `next.config.ts` - Optimized for standalone deployment
- `.env.example` - Environment variables template

### 1.2 Test Build Locally
```bash
npm run build
npm start
```
Verify the app builds and runs without errors.

### 1.3 Commit and Push to Git
```bash
git add .
git commit -m "Prepare for Netlify deployment"
git push origin main
```

## Step 2: Connect to Netlify

### Option A: Deploy from GitHub (Recommended)

1. Go to [https://netlify.com](https://netlify.com) and sign in
2. Click **"Add new site"** → **"Import an existing project"**
3. Choose **GitHub** (or your Git provider)
4. Authorize Netlify to access your repositories
5. Select your `bytestock-ai-web` repository
6. Click **"Deploy"**

Netlify will automatically detect Next.js and use the configuration in `netlify.toml`.

### Option B: Deploy with Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

## Step 3: Set Environment Variables

After connecting to Netlify:

1. Go to your Netlify site dashboard
2. Navigate to **Site settings** → **Build & deploy** → **Environment**
3. Click **"Edit variables"** and add the following:

### Minimum for Demo Mode (Testing)
```
DEMO_MODE=true
NEXT_PUBLIC_DEMO_MODE=true
BETTER_AUTH_SECRET=<generate-a-random-long-string>
BETTER_AUTH_URL=https://your-domain.netlify.app
```

### For Production with Real Database
```
MONGODB_URI=<your-mongodb-atlas-connection-string>
BETTER_AUTH_SECRET=<generate-a-random-long-string>
BETTER_AUTH_URL=https://your-domain.netlify.app
DEMO_MODE=false
NEXT_PUBLIC_DEMO_MODE=false
```

### Optional API Keys
```
GROQ_API_KEY=<your-groq-key>
GEMINI_API_KEY=<your-gemini-key>
FINNHUB_API_KEY=<your-finnhub-key>
INNGEST_API_KEY=<your-inngest-key>
```

## Step 4: Generate BETTER_AUTH_SECRET

Generate a secure random secret:

```bash
# Using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Or using OpenSSL
openssl rand -hex 32
```

Set this value in your Netlify environment variables.

## Step 5: Database Setup (Optional)

### For Demo Mode (No Database Required)
- Leave `DEMO_MODE=true`
- Users can sign up/login with demo credentials
- All authentication works without MongoDB

### For Production (Real Database)

#### Option 1: MongoDB Atlas (Cloud)
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster and database
3. Get your connection string: `mongodb+srv://user:password@cluster.mongodb.net/bytestock_ai_web?retryWrites=true&w=majority`
4. Set `MONGODB_URI` in Netlify environment variables
5. Set `DEMO_MODE=false`

#### Option 2: Self-Hosted MongoDB
- Deploy MongoDB on a server or VM
- Ensure it's accessible from Netlify
- Update `MONGODB_URI` with your connection details

## Step 6: Verify Deployment

1. Netlify will automatically build and deploy when you push to your repo
2. Watch the build logs in **Netlify Dashboard** → **Deploys**
3. Once complete, your site will be live at:
   ```
   https://your-site-name.netlify.app
   ```

### Test Your Deployment
- Visit your Netlify URL
- Test demo signup: `demo@example.com` + any 8+ char password
- Verify Indian market data displays (Nifty 50, NSE stocks)
- Test logout and login flow

## Troubleshooting

### Build Fails
- Check build logs in **Netlify Dashboard** → **Deploys** → **Deploy log**
- Ensure all required environment variables are set
- Verify TypeScript compiles: `npm run build` locally

### Database Connection Fails
- If using MongoDB Atlas, ensure:
  - IP whitelist includes Netlify's servers (0.0.0.0/0 for development)
  - Connection string is correct
  - `MONGODB_URI` is set in environment
- Consider using demo mode if DB issues persist

### Environmental Issues
- Clear build cache: **Netlify Dashboard** → **Build & Deploy** → **Clear cache and deploy site**
- Redeploy: `netlify deploy --prod --clear-cache`

### 502 Bad Gateway
- Usually caused by:
  - Long database queries timing out
  - Environment variables not loaded
  - Try rebuilding with cache clear

## Continuous Deployment

Netlify automatically deploys whenever you push to your repository:

```bash
# Make changes
git add .
git commit -m "Update Indian market data"
git push origin main

# Netlify automatically builds and deploys!
```

## Custom Domain

1. Netlify Dashboard → **Site settings** → **Domain management**
2. Click **"Add custom domain"**
3. Enter your domain and follow DNS setup instructions
4. SSL certificate is auto-provisioned by Netlify

## Performance Optimization

Your Next.js config includes optimizations:
- Standalone build (smaller size, faster deploy)
- Image optimization disabled for Netlify
- ESLint and TypeScript errors ignored during build
- Caching headers configured in `netlify.toml`

## Rollback

To rollback to a previous version:
1. Netlify Dashboard → **Deploys**
2. Find the deployment you want to restore
3. Click **"Restore this deploy"**

## Environment Variables Reference

| Variable | Required | Notes |
|----------|----------|-------|
| `BETTER_AUTH_SECRET` | ✅ | Random 64-char hex string |
| `BETTER_AUTH_URL` | ✅ | Your deployed URL |
| `MONGODB_URI` | ❌ | Only if not using demo mode |
| `DEMO_MODE` | ✅ | Set to `false` for production |
| `NEXT_PUBLIC_DEMO_MODE` | ✅ | Same as `DEMO_MODE` |
| `GROQ_API_KEY` | ❌ | For AI features |
| `GEMINI_API_KEY` | ❌ | For AI features |
| `FINNHUB_API_KEY` | ❌ | For stock search |

## Support

For issues or questions:
1. Check Netlify [documentation](https://docs.netlify.com)
2. Review build logs in Netlify dashboard
3. Test locally with `npm run build && npm start`

---

**Happy deploying!** 🚀
