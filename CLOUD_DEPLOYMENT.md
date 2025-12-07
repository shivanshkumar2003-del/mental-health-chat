# Cloud Deployment Guide - Vercel + Railway

Deploy your Mental Health Chat app to production in 10 minutes!

## 🚀 Quick Start

**Everything you need:**
- GitHub account (free)
- Vercel account (free) - for frontend
- Railway account (free) - for backend

---

## Step 1: Push to GitHub

### 1.1 Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Create repository: `mental-health-chat` (keep it private for security)
3. Copy the commands shown

### 1.2 Push Your Code

```bash
cd /Users/apple/mental-health-chat

# Add remote and push
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/mental-health-chat.git
git push -u origin main
```

Done! Your code is now on GitHub.

---

## Step 2: Deploy Frontend to Vercel (2 minutes)

### 2.1 Connect to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "New Project"
4. Select your `mental-health-chat` repository
5. Click "Import"

### 2.2 Configure Frontend

In the Vercel import screen:

**Root Directory:** `client`

**Build Command:** `npm run build`

**Output Directory:** `build`

**Environment Variables:** (we'll add these in Step 3)

Click "Deploy" → Wait 2-3 minutes

**Your frontend is live at:** `https://YOUR_PROJECT.vercel.app`

---

## Step 3: Deploy Backend to Railway (3 minutes)

### 3.1 Connect to Railway

1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Click "New Project"
4. Select "Deploy from GitHub repo"
5. Choose your `mental-health-chat` repository
6. Click "Deploy"

### 3.2 Configure Backend

In Railway dashboard:

**Root Directory:** `server`

**Start Command:** `npm start`

**Environment Variables:**
- Go to "Variables" tab
- Add:
  ```
  PORT=5000
  NODE_ENV=production
  ```

Click "Deploy" → Wait 3-5 minutes

**Your backend URL:** `https://YOUR_BACKEND.up.railway.app`

---

## Step 4: Connect Frontend to Backend

### 4.1 Get Backend URL

In Railway dashboard:
1. Click your deployment
2. Copy the URL (looks like `https://abc123xyz.up.railway.app`)

### 4.2 Update Frontend Environment

In Vercel dashboard:

1. Go to Settings → Environment Variables
2. Add new variable:
   ```
   REACT_APP_API_URL=https://YOUR_BACKEND.up.railway.app
   ```
3. Redeploy: Click "Deployments" → Latest → "Redeploy"

---

## Step 5: Test Everything

### Test Your Deployed App

1. Open frontend: `https://YOUR_PROJECT.vercel.app`
2. Fill out the form
3. You should connect to the backend
4. Send a message to test Socket.IO

### Common Issues

| Issue | Solution |
|-------|----------|
| **Frontend loads but can't connect** | Check `REACT_APP_API_URL` is set correctly |
| **Backend returns 502 error** | Backend crashed - check Railway logs |
| **Chat doesn't work** | Verify Socket.IO is connecting - check browser console |

---

## 🔗 Final Links to Share

Once deployed, share these links with anyone:

**Installation Page (with setup instructions):**
```
https://YOUR_PROJECT.vercel.app/install.html
```

**Direct App Link:**
```
https://YOUR_PROJECT.vercel.app
```

Anyone can now:
1. Visit the link
2. Follow installation instructions (iPhone/Android)
3. Install the app on their phone
4. Start chatting!

---

## 📊 What's Deployed

### Frontend (Vercel)
- React app with beautiful UI
- Installation page
- Service worker for offline support
- PWA manifest for mobile installation
- Automatic HTTPS
- Global CDN (fast everywhere)

### Backend (Railway)
- Express.js server
- Socket.IO for real-time chat
- User matching algorithm
- Health check endpoints
- Logging to files
- Auto-restarts on crash

---

## 🔄 Updating the App

When you make changes:

```bash
cd /Users/apple/mental-health-chat

# Make your changes
git add .
git commit -m "Your changes"
git push origin main
```

Both Vercel and Railway will **automatically redeploy** within 2-5 minutes!

---

## 📈 Next Steps (Optional)

### Add Custom Domain

**Vercel:**
1. Settings → Domains
2. Add your domain
3. Follow DNS setup instructions

**Railway:**
1. Settings → Networking
2. Add custom domain

### Enable Database (for scaling)

**Option 1: Railway PostgreSQL**
1. In Railway dashboard → New → Database → PostgreSQL
2. It auto-connects! No setup needed

**Option 2: MongoDB**
1. Create free cluster at [mongodb.com](https://mongodb.com)
2. Add connection string to environment variables

### Monitor Performance

- **Vercel:** Analytics tab shows traffic
- **Railway:** Logs tab shows real-time activity

---

## 💰 Cost

| Service | Free Tier | When You Need Paid |
|---------|-----------|-------------------|
| **Vercel** | 100GB/month | > 100k requests/month |
| **Railway** | $5 free monthly | > $5 usage/month |
| **Total** | Free! | ~$5-10/month starting |

Great for side projects and testing!

---

## ⚡ Performance

After deployment:

- **Frontend load:** ~1-2 seconds (global CDN)
- **Backend response:** ~50-200ms (depends on location)
- **Chat message delivery:** <100ms
- **Offline support:** ∞ (Service Worker caches)

---

## 🔒 Security

Everything is production-ready:

✅ HTTPS enabled (automatic)
✅ Environment variables secured
✅ Rate limiting on backend
✅ Input validation
✅ CORS configured
✅ Helmet security headers
✅ No secrets in code

---

## 🆘 Troubleshooting

### Deploy fails on Vercel

Check build logs:
1. Deployments tab
2. Click failed deployment
3. Scroll to "Build" section
4. Look for error messages

Common fixes:
- `npm install` failed: Try `npm ci` instead
- Build optimization: Reduce bundle size
- Missing env vars: Add to Vercel settings

### Backend crashes on Railway

Check Railway logs:
1. Deployments tab
2. Click latest deployment
3. "Logs" tab
4. Look for errors

Common fixes:
- Port error: Change PORT in env vars
- Module not found: Run `npm install`
- Memory: Free tier has 512MB limit

### Can't connect frontend to backend

1. Check `REACT_APP_API_URL` in Vercel
2. Verify backend is running (check Railway logs)
3. Test manually: `curl https://YOUR_BACKEND.up.railway.app/health`
4. Check CORS: Should allow your frontend domain

---

## 📞 Need Help?

- **Vercel Support:** [vercel.com/support](https://vercel.com/support)
- **Railway Support:** [railway.app/docs](https://railway.app/docs)
- **Socket.IO Docs:** [socket.io/docs](https://socket.io/docs)

---

**You're live! 🎉 The Mental Health Chat app is now globally accessible.**

Anyone with the link can install it on their iPhone or Android device and start chatting!
