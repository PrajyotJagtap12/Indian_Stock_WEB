# Netlify Deployment Checklist

## Quick Start (5 minutes)

- [ ] Push your project to GitHub
  ```bash
  git add .
  git commit -m "Prepare for Netlify deployment"
  git push origin main
  ```

- [ ] Go to [netlify.com](https://netlify.com) and sign in/sign up

- [ ] Click **"Add new site"** → **"Import an existing project"**

- [ ] Connect your GitHub account and select your repository

- [ ] Netlify will auto-detect Next.js settings - just click **Deploy**

## Configuration Already Done ✅

Your project is pre-configured for Netlify:

✅ `netlify.toml` - Build configuration  
✅ `next.config.ts` - Standalone build setup  
✅ `.env.example` - Environment template  
✅ `DEPLOYMENT.md` - Full deployment guide  

## Environment Variables to Set

After Netlify deploys, go to **Site settings** → **Build & deploy** → **Environment** and add:

### Essential (Demo Mode - No Database)
```
BETTER_AUTH_SECRET = <generate-secure-random-string>
BETTER_AUTH_URL = https://your-domain.netlify.app
DEMO_MODE = true
NEXT_PUBLIC_DEMO_MODE = true
```

### Optional (Real Database)
```
MONGODB_URI = <your-mongodb-atlas-connection>
DEMO_MODE = false
NEXT_PUBLIC_DEMO_MODE = false
```

### Optional (Feature Keys)
```
FINNHUB_API_KEY = <key>
GROQ_API_KEY = <key>
GEMINI_API_KEY = <key>
```

## Generate BETTER_AUTH_SECRET

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the output and paste in Netlify environment variables.

## Test Your Deployment

Once live:
- Visit `https://your-site.netlify.app`
- Test demo login: `demo@example.com` + any password (8+ chars)
- Verify Indian market data displays
- Check console for any errors

## Auto Deploy

Every time you push to GitHub, Netlify automatically:
1. Pulls the latest code
2. Runs `npm run build`
3. Deploys to production
4. No manual action needed!

## Helpful Netlify Links

- **Dashboard**: [app.netlify.com](https://app.netlify.com)
- **Docs**: [docs.netlify.com](https://docs.netlify.com)
- **Support**: [netlify.com/support](https://netlify.com/support)

---

**For detailed instructions, see `DEPLOYMENT.md`**
