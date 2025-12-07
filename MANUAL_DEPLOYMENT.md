# 🎯 MANUAL DEPLOYMENT GUIDE (Step-by-Step)

If you prefer to deploy manually instead of using the automation script, follow this guide.

---

## PART 1: GitHub Setup (2 minutes)

### Step 1.1: Create Repository
1. Go to **[github.com/new](https://github.com/new)**
2. Repository name: `mental-health-chat`
3. Select **PRIVATE** (for security)
4. Click "Create repository"
5. You'll see a page with commands - **COPY** these or follow below

### Step 1.2: Push Code
```bash
cd /Users/apple/mental-health-chat

# Set your GitHub email and name
git config --global user.email "your@email.com"
git config --global user.name "Your Name"

# Add GitHub remote
git remote add origin https://github.com/YOUR_USERNAME/mental-health-chat.git

# Set main branch and push
git branch -M main
git push -u origin main
```

✅ **Your code is now on GitHub!**

---

## PART 2: Deploy Frontend to Vercel (3 minutes)

### Step 2.1: Sign In to Vercel
1. Go to **[vercel.com](https://vercel.com)**
2. Click "Sign Up"
3. Select "Continue with GitHub"
4. Authorize Vercel to access GitHub

### Step 2.2: Create New Project
1. Click "New Project"
2. Select your `mental-health-chat` repository
3. Click "Import"

### Step 2.3: Configure Project
In the import dialog, set:

**Root Directory:** `client`

**Build Command:** `npm run build`

**Output Directory:** `build`

**Framework Preset:** React

Leave Environment Variables empty for now.

Click **"Deploy"** → Wait 2-3 minutes

### Step 2.4: Get Frontend URL
After deployment completes:
- Copy your frontend URL (looks like: `https://your-project.vercel.app`)
- Save it for Step 3

✅ **Frontend is live!**

---

## PART 3: Deploy Backend to Railway (3 minutes)

### Step 3.1: Sign In to Railway
1. Go to **[railway.app](https://railway.app)**
2. Click "Login"
3. Select "Login with GitHub"
4. Authorize Railway

### Step 3.2: Create New Project
1. Click "New Project"
2. Select "Deploy from GitHub repo"
3. Choose your `mental-health-chat` repository
4. Click "Deploy"

### Step 3.3: Configure Backend
1. Wait for Railway to import the repo
2. Look for a "server" service
3. Click on the "server" service
4. Go to "Settings"
5. Set **Start Command** to: `npm start`

### Step 3.4: Add Environment Variables
1. Go to "Variables" tab
2. Add these variables:

```
PORT=5000
NODE_ENV=production
CORS_ORIGIN=https://your-project.vercel.app
```

(Use your actual Vercel URL from Step 2.4)

3. Click "Add"

### Step 3.5: Deploy
1. Go to "Deployments" tab
2. You should see a deployment in progress
3. Wait for it to complete (~3-5 minutes)

### Step 3.6: Get Backend URL
1. Go to "Networking" or click the service
2. Find the public URL (looks like: `https://your-backend.up.railway.app`)
3. Save it for Step 4

✅ **Backend is live!**

---

## PART 4: Connect Frontend to Backend (2 minutes)

### Step 4.1: Set Frontend Environment Variable
1. Go back to **[vercel.com/dashboard](https://vercel.com/dashboard)**
2. Click your project
3. Go to "Settings" → "Environment Variables"
4. Click "Add New"

**Name:** `REACT_APP_API_URL`
**Value:** (Your Railway backend URL from Step 3.6)

Example: `https://your-backend.up.railway.app`

Click "Add"

### Step 4.2: Redeploy Frontend
1. Go to "Deployments" tab
2. Click the most recent deployment
3. Click the three dots (...) menu
4. Select "Redeploy"
5. Wait 1-2 minutes

✅ **Frontend and Backend are connected!**

---

## PART 5: Test Everything (2 minutes)

### Step 5.1: Open Your App
1. Go to: `https://your-project.vercel.app`
2. You should see the form

### Step 5.2: Test Connection
1. Fill in the form:
   - Name: Test
   - Email: test@example.com
   - Age: 25
   - Interests: mental health
2. Select "I'm seeking support"
3. Click "Join Queue"

You should see:
- Loading spinner
- Chat interface appears
- No error messages

If you see errors:
- Check browser console (F12)
- Look for Socket.IO connection error
- Make sure backend is running

### Step 5.3: Test Chat (Optional - Need 2 Devices)
1. Open the app on another device
2. Both fill the form and join queue
3. They should match and see each other
4. Send messages back and forth
5. Verify messages appear instantly

✅ **App is working!**

---

## 🌍 Final URLs

**Share these links with anyone:**

### Installation Page (Best)
```
https://your-project.vercel.app/install.html
```
People see step-by-step iPhone/Android installation instructions

### Direct App Link
```
https://your-project.vercel.app
```
People can use it directly or install it

---

## 📱 How People Install on Their Phone

**iPhone:**
1. Open link in Safari
2. Tap Share (↗️)
3. Tap "Add to Home Screen"
4. Tap "Add"
5. App appears on home screen!

**Android:**
1. Open link in Chrome
2. Wait for install prompt
3. Tap "Install"
4. App appears in app drawer!

---

## 🔄 How to Update the App

```bash
cd /Users/apple/mental-health-chat

# Make your changes
# Then:

git add .
git commit -m "Your changes"
git push origin main
```

Both Vercel and Railway will **automatically redeploy** in 2-5 minutes!

---

## 🆘 Troubleshooting

### Frontend deployment fails
- Check the "Deployment" tab logs
- Common issue: Missing build command
- Solution: Make sure `client/package.json` has `"build": "react-scripts build"`

### Backend won't start
- Check Railway logs (Deployments → Logs)
- Common issue: Port conflict
- Solution: Make sure PORT=5000 is set in variables

### Frontend can't connect to backend
- Verify backend URL is correct
- Make sure `REACT_APP_API_URL` is set in Vercel
- Redeploy frontend after setting env var
- Check CORS_ORIGIN in backend env vars

### Chat messages not working
- Open browser console (F12)
- Look for Socket.IO errors
- Try refreshing the page
- Check both frontend and backend are running

### App is slow
- Vercel provides global CDN (should be fast)
- Railway might be cold-starting (takes 10 seconds first time)
- Check Network tab in browser to see response times

---

## 💰 Costs

| Service | Free Tier | When Paid |
|---------|-----------|-----------|
| Vercel | 100GB/month | > 100k requests |
| Railway | $5 free monthly | > $5 usage |
| Total | **FREE** | ~$5-10/month |

Great for prototyping and small projects!

---

## 🎉 You're Done!

Your Mental Health Chat app is now live globally. Anyone can:
1. Visit your installation page
2. Install the app on their phone
3. Start chatting immediately
4. No app store submission needed!

**Next Steps:**
- Share the link with friends
- Monitor Vercel/Railway dashboards
- Make updates and push to GitHub
- Watch users connect and support each other

---

## 📞 Support Links

- **Vercel Docs:** https://vercel.com/docs
- **Railway Docs:** https://railway.app/docs
- **Socket.IO Docs:** https://socket.io/docs
- **React Docs:** https://react.dev

Good luck! 🚀
