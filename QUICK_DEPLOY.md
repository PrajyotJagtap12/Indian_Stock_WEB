# 🚀 DEPLOY TO NETLIFY - QUICK CARD

## In 5 Minutes ⏱️

```bash
# 1. Push to GitHub
git add .
git commit -m "Deploy to Netlify"
git push origin main

# 2. Visit netlify.com
# → Click "Add new site"
# → Select GitHub repo
# → Deploy (auto-detects Next.js)

# 3. Add Environment Variables
BETTER_AUTH_SECRET = <run: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))">
BETTER_AUTH_URL = https://your-site.netlify.app
DEMO_MODE = true
NEXT_PUBLIC_DEMO_MODE = true

# 4. Server builds and deploys (2-3 min)

# 5. Test at https://your-site.netlify.app ✅
```

---

## 📝 Deployment Files

| File | What It Does |
|------|-------------|
| `netlify.toml` | Build instructions for Netlify |
| `next.config.ts` | Optimized for production |
| `.env.example` | Environment variables template |
| `NETLIFY_READY.md` | **START WITH THIS** |
| `DEPLOYMENT_CHECKLIST.md` | Quick setup checklist |
| `DEPLOYMENT.md` | Full detailed guide |

---

## ✅ Environment Variables (Minimum)

```env
BETTER_AUTH_SECRET=<hex-string>
BETTER_AUTH_URL=https://your-domain.netlify.app
DEMO_MODE=true
NEXT_PUBLIC_DEMO_MODE=true
```

**Generate secret:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## 🧪 Test After Deploy

1. Email: `demo@example.com`
2. Password: `testpass123` (or any 8+ chars)
3. Should see Indian market data ✅

---

## 📊 Build Info

- **Build time:** 2-3 minutes (first), 1-2 min (updates)
- **Node version:** 20.11.0
- **Build command:** `npm run build`
- **Publish directory:** `.next`

---

## 💡 Auto Deployment

Push to `main` branch = Automatic deployment! 🎉

```bash
# ✓ Push to GitHub
git push origin main

# ✓ Netlify detects change
# ✓ Netlify builds (npm run build)
# ✓ Netlify deploys
# ✓ Your site updates (no manual steps!)
```

---

## 🔗 Links

- **Netlify Dashboard:** https://app.netlify.com
- **Netlify Docs:** https://docs.netlify.com
- **Next.js Docs:** https://nextjs.org/docs

---

## ❓ Common Issues

| Issue | Solution |
|-------|----------|
| Build fails | Check deploy log in Netlify |
| Can't login | Verify BETTER_AUTH_URL is correct |
| Slow builds | Delete cache & redeploy |
| 502 errors | Check environment variables |
| Blank page | Clear browser cache (Ctrl+Shift+R) |

---

## 🎯 Next After Deploy

- Set custom domain (optional)
- Add API keys (optional)
- Monitor analytics (optional)
- Scale database (when ready)

---

**That's it! You're ready to go live!** 🚀

Read `NETLIFY_READY.md` for complete info.
