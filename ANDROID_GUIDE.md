# How to Download & Install on Android

This guide provides multiple ways to use Mental Health Chat on Android devices.

## Option 1: Progressive Web App (PWA) - Easiest ⭐

No download needed! Access directly from your Android browser and install as an app.

### Steps:
1. **Open on Your Android Phone:**
   - Go to your computer and start the app (see "Running Locally" below)
   - Find your computer's IP address:
     ```bash
     # On Mac/Linux:
     ifconfig | grep "inet " | grep -v 127.0.0.1
     
     # On Windows:
     ipconfig | find "IPv4"
     ```
   - Example: `192.168.1.100`

2. **On Your Android Phone Browser:**
   - Open Chrome or Firefox
   - Go to: `http://192.168.1.100:3000` (replace with your IP)
   - Wait for the app to load

3. **Install as App:**
   - **Chrome:** Tap menu (⋮) → "Install app" or "Add to Home screen"
   - **Firefox:** Tap menu → "Install" or hold home button → "Add shortcut"
   - The app now appears on your home screen with an icon

### Pros:
- ✅ No installation needed
- ✅ Auto-updates when you refresh
- ✅ Works offline (with caching)
- ✅ Instant access

### Cons:
- ❌ Requires running server on your computer/cloud
- ❌ Slower performance than native

---

## Option 2: Cloud Deployment (Production) 🚀

Host the app online so anyone can access it from Android (or any device).

### Option 2A: Deploy to Heroku (Free tier available)

1. **Prerequisites:**
   - GitHub account
   - Heroku account (free tier: heroku.com)

2. **Create Heroku App:**
   ```bash
   # Install Heroku CLI
   npm install -g heroku
   
   # Login to Heroku
   heroku login
   
   # Create app
   cd /Users/apple/mental-health-chat
   heroku create your-app-name
   ```

3. **Deploy:**
   ```bash
   # Push to Heroku
   git init
   git add .
   git commit -m "Initial commit"
   git push heroku main
   ```

4. **Access on Android:**
   - Browser: `https://your-app-name.herokuapp.com`
   - Install as PWA (Chrome menu → Install app)

### Option 2B: Deploy to Vercel (Frontend) + Railway (Backend)

**Frontend on Vercel:**
```bash
npm i -g vercel
cd /Users/apple/mental-health-chat/client
vercel deploy
```

**Backend on Railway:**
1. Go to railway.app
2. Deploy the server folder
3. Get the URL (e.g., `https://app-prod.up.railway.app`)
4. Set `REACT_APP_API_URL=https://app-prod.up.railway.app` in Vercel

---

## Option 3: React Native (Native Android App)

For a true native Android app with better performance and offline support.

### Setup:
```bash
# Install Node.js first, then:
npm install -g expo-cli

# Create React Native project
cd /Users/apple/mental-health-chat
expo init mental-health-chat-mobile
cd mental-health-chat-mobile
```

### Install Dependencies:
```bash
npm install react-native socket.io-client
```

### Build APK:
```bash
# Requires Expo account (expo.dev)
eas build --platform android --local
```

### Install on Android:
- Download the `.apk` file
- Transfer to Android phone
- Open file manager → Tap `.apk` → Install
- Accept permissions

---

## Option 4: Running Locally on Android (Termux)

Use Termux to run the app directly on your Android device.

### Steps:

1. **Install Termux:**
   - Download from: [F-Droid](https://f-droid.org/packages/com.termux)
   - Or Google Play Store

2. **Setup Node.js in Termux:**
   ```bash
   pkg update
   pkg upgrade
   pkg install nodejs
   node --version  # Verify
   ```

3. **Clone or Transfer Project:**
   ```bash
   # Download via curl or transfer files
   mkdir -p ~/mental-health-chat
   cd ~/mental-health-chat
   ```

4. **Install Dependencies:**
   ```bash
   npm install  # for server and client
   ```

5. **Start Server:**
   ```bash
   cd server
   npm start
   ```

6. **Start Client (in another Termux window):**
   ```bash
   cd client
   npm start
   ```

7. **Access App:**
   - Open browser on same device
   - Go to: `http://localhost:3000`

---

## Option 5: Docker + Cloud Run

Deploy with Docker to Google Cloud, AWS, or DigitalOcean.

### Build Docker Image:
```bash
cd /Users/apple/mental-health-chat
docker build -t mental-health-chat:latest .
```

### Push to Docker Hub:
```bash
docker tag mental-health-chat your-username/mental-health-chat
docker push your-username/mental-health-chat
```

### Deploy to Cloud:
- **Google Cloud Run:** `gcloud run deploy --image your-image`
- **AWS ECS:** Use AWS console to deploy
- **DigitalOcean:** One-click Docker deployment

---

## Quick Start: Running Locally

### 1. Start Backend:
```bash
cd /Users/apple/mental-health-chat/server
PORT=5001 npm start
```

### 2. Find Your Computer's IP:
**Mac:**
```bash
ifconfig | grep "inet " | grep -v 127.0.0.1
```

**Windows:**
```bash
ipconfig
```

### 3. Start Frontend:
```bash
cd /Users/apple/mental-health-chat/client
REACT_APP_API_URL=http://YOUR_IP:5001 npm start
```

### 4. On Android Phone:
- Open Chrome
- Go to: `http://YOUR_IP:3000`
- Install as app (menu → Install app)

---

## Recommended Approach by Use Case

| Use Case | Best Option | Setup Time |
|----------|-------------|-----------|
| **Testing locally** | PWA (Option 1) | 5 min |
| **Personal use** | Termux (Option 4) | 30 min |
| **Share with friends** | Vercel + Railway (Option 2B) | 30 min |
| **Production app** | React Native (Option 3) | 2-3 hours |
| **Enterprise** | Docker + Cloud (Option 5) | 1-2 hours |

---

## Troubleshooting

### "Can't connect to server"
- Ensure backend is running: `curl http://YOUR_IP:5001/health`
- Check firewall: Backend must allow port 5001
- Verify IP address in browser

### "App is slow"
- Use Option 2 or 3 for better performance
- Check network speed
- Disable animations in settings

### "Socket.IO connection fails"
- Verify `REACT_APP_API_URL` is correct
- Check CORS is enabled in server
- Ensure both on same network

### "Can't install as app"
- Use Chrome/Firefox (not Safari)
- Wait for page to fully load
- Try "Add to Home screen" in menu

---

## Advanced: Environment Variables

Create `.env` file in project root:

```
# Server
PORT=5001
CLIENT_ORIGIN=http://YOUR_IP:3000
NODE_ENV=development

# Frontend
REACT_APP_API_URL=http://YOUR_IP:5001
```

---

## Support

- **Documentation:** See `API_DOCS.md` in server folder
- **Issues:** Check logs: `server/logs/`
- **Questions:** Review README.md in project root

