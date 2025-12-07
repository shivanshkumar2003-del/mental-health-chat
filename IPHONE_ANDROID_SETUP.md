# iPhone & Android Installation Guide

## 📱 Installation Methods

### **For iPhone (iOS)**

#### Method 1: Add to Home Screen (Easiest) ⭐

1. **Open the app in Safari:**
   - On your iPhone, open Safari
   - Go to: `http://YOUR_MAC_IP:3000` or `https://yourapp.com`
   - Wait for the page to load completely

2. **Add to Home Screen:**
   - Tap the **Share** button (bottom center - looks like a square with arrow)
   - Scroll down and tap **"Add to Home Screen"**
   - Give it a name (default: "Mental Health Chat")
   - Tap **"Add"** (top right)

3. **Launch the app:**
   - The app icon now appears on your home screen
   - Tap it to open the app
   - It runs in **full-screen mode** like a native app
   - Swipe from top to access Safari controls

#### Features on iPhone:
✅ Full-screen app experience (no address bar)  
✅ Offline support (cached data)  
✅ Appears on home screen with icon  
✅ Works on WiFi or cellular  
✅ Status bar auto-hides  

#### Tips:
- Create a home screen folder to organize the app
- Works offline for reading cached chats
- Push notifications (coming soon)
- Can be installed on multiple iOS devices

---

### **For Android**

#### Method 1: Chrome Install Prompt (Easiest) ⭐

1. **Open the app in Chrome:**
   - On your Android phone, open **Chrome**
   - Go to: `http://YOUR_MAC_IP:3000` or `https://yourapp.com`
   - Wait for the page to fully load (5-10 seconds)

2. **Install the app:**
   - You should see an **install popup** at the bottom of the screen
   - Tap **"Install"** (or "Add to Home screen")
   - The app installs in ~1-2 seconds

3. **Launch the app:**
   - Open it from your home screen or app drawer
   - It runs in **full-screen mode** without Chrome UI
   - Swipe from top for system info

#### Method 2: Manual Installation via Menu

1. Tap the **menu** (three dots ⋮) in top right
2. Select **"Install app"** or **"Add to Home screen"**
3. Confirm the installation

#### Features on Android:
✅ Full-screen immersive mode  
✅ Appears as native app in app drawer  
✅ Works offline with service worker  
✅ Fast loading from cache  
✅ Can uninstall like regular app  

#### Tips:
- Works best on Chrome, Firefox, Edge
- Grant notification permission for real-time alerts
- Clear cache if having issues: Chrome Settings → Storage → Clear data
- Works on Android 5.0+

---

### **Method 2: Samsung Internet (Samsung Devices)**

1. Open **Samsung Internet** browser
2. Go to your app URL
3. Tap menu → **"Add page to Home screen"**
4. Choose to keep shortcuts: **Yes**

---

### **Method 3: Progressive Web App (PWA) Features**

Once installed, your app has:

**Offline Support:**
- Chat history cached automatically
- Read cached messages without internet
- Auto-sync when online

**App Shortcuts (Android only):**
- Long-press app icon → "Connect Now"
- Quick access to chat

**Background Sync (Android only):**
- Messages sync in background
- Notifications when friends message you

**Installation Size:**
- ~3-5 MB (much smaller than native app)
- Updates automatically when you refresh

---

## 🔧 Setup Instructions

### **Step 1: Find Your Computer's IP Address**

**On Mac/Linux:**
```bash
ifconfig | grep "inet " | grep -v 127.0.0.1
```
Look for something like: `192.168.1.100` or `10.0.0.5`

**On Windows:**
```bash
ipconfig
```
Look for "IPv4 Address"

### **Step 2: Start the App Locally**

**Terminal 1 - Backend:**
```bash
cd /Users/apple/mental-health-chat/server
PORT=5001 npm start
```

**Terminal 2 - Frontend:**
```bash
cd /Users/apple/mental-health-chat/client
npm start
```

The app runs at `http://localhost:3000`

### **Step 3: Access from Your Phone**

**Same WiFi Network:**
- Phone and computer on **same WiFi**
- On phone browser: `http://192.168.X.X:3000` (use your IP from Step 1)
- Wait for page to load completely
- Follow the "Add to Home Screen" instructions above

### **Step 4: Deploy to Cloud (Optional)**

For access from anywhere (not just local WiFi):

**Option A: Deploy to Vercel (Easiest)**
```bash
npm i -g vercel
cd /Users/apple/mental-health-chat/client
vercel deploy
```

**Option B: Deploy to Railway (Recommended)**
1. Go to [railway.app](https://railway.app)
2. Connect GitHub account
3. Import `/mental-health-chat` folder
4. Deploy both `server` and `client`
5. Get public URL
6. Install app from that URL

---

## ❓ Troubleshooting

### **iPhone: "Add to Home Screen" not appearing**
- Clear Safari cache: Settings → Safari → Clear History and Website Data
- Make sure you're on WiFi or strong cellular
- Reload the page and wait 5-10 seconds

### **Android: Install prompt not appearing**
- Make sure you're on Chrome, Firefox, or Edge
- Manifest.json must be accessible
- Refresh the page (pull down)
- Check Chrome version (4.4+)

### **App crashes after install**
- Clear app cache: Settings → Apps → Mental Health Chat → Storage → Clear Cache
- Uninstall and reinstall
- Try a different browser

### **Can't connect to backend**
- Make sure backend is running: `PORT=5001 npm start`
- Verify IP address is correct
- Check firewall isn't blocking port 3000 or 5001
- Try from different WiFi or use cloud deployment

### **App works offline but no messages**
- Messages sync when you have internet
- Service worker caches last 50 messages
- Restart the app to force sync

### **"This site can't be reached"**
- Phone and computer must be on **same WiFi**
- IP address from `ifconfig` - not `localhost`
- Try: `http://192.168.X.X:3000` (with your actual IP)
- Ping from terminal: `ping 192.168.X.X` to verify connection

---

## 🚀 Quick Start Commands

**Mac/Computer:**
```bash
# Start everything
cd /Users/apple/mental-health-chat
PORT=5001 npm start server &  # Terminal 1
cd client && npm start         # Terminal 2

# Find IP to give to phone:
ifconfig | grep "inet " | grep -v 127.0.0.1
```

**Phone - On Chrome/Safari:**
1. Go to: `http://YOUR_IP_HERE:3000`
2. Wait for load
3. Share → Add to Home Screen
4. Launch and enjoy!

---

## 📊 Device Compatibility

| Device | Browser | Support | Install Method |
|--------|---------|---------|-----------------|
| iPhone 12+ | Safari | ✅ Full | Share → Add to Home |
| iPad | Safari | ✅ Full | Share → Add to Home |
| iPhone 6-11 | Safari | ✅ Most | Share → Add to Home |
| Android 9+ | Chrome | ✅ Full | Install prompt |
| Android 7-8 | Chrome | ✅ Most | Menu → Add to Home |
| Android 5-6 | Chrome | ⚠️ Basic | Menu → Add to Home |
| Samsung | Samsung Internet | ✅ Full | Add to Home screen |
| OnePlus | Chrome | ✅ Full | Install prompt |

---

## 💡 Pro Tips

1. **Create a folder** on home screen: Add the app to a folder with other productivity apps
2. **Pin to dock** (iOS): Long press → Edit home screen → Pin to dock
3. **Share the app**: Use the install.html page (`/install.html`) to guide friends
4. **Update the app**: Just refresh the page - auto-updates happen in background
5. **Performance**: App is faster than web but slower than native (but much easier to update!)

---

## 🔐 Security Notes

- All data encrypted in transit (HTTPS)
- Anonymous - no personal data stored
- Messages deleted after chat ends
- Can report/block inappropriate users
- Optional: Deploy to your own server for full privacy

---

## 📞 Support

- **Installation issues?** Check the Troubleshooting section
- **Feature requests?** Open an issue on GitHub
- **Report bugs?** Use in-app report button
- **Need help?** Contact: support@mentalhealthchat.app

---

**Enjoy connecting anonymously! 🧠💚**
