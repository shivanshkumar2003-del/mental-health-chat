# GitHub Quick Reference

## 🚀 Push Your Code to GitHub (3 steps)

### Step 1: Create GitHub Repository
1. Go to https://github.com/new
2. Repository name: `mental-health-chat`
3. Select **PRIVATE** (recommended)
4. Click "Create repository"
5. Copy the repository URL from the next page

### Step 2: Push Your Code

**Option A: Using Helper Script (Easiest)**
```bash
cd /Users/apple/mental-health-chat
chmod +x push-to-github.sh
./push-to-github.sh
```

The script will ask for your repository URL and handle everything!

**Option B: Manual Commands**
```bash
cd /Users/apple/mental-health-chat

# Replace with your actual repository URL
git remote add origin https://github.com/YOUR_USERNAME/mental-health-chat.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Verify on GitHub
- Go to your repository: `https://github.com/YOUR_USERNAME/mental-health-chat`
- You should see all your code there!

---

## ✅ What Gets Pushed

Your repository will include:
- ✓ `server/` - Backend code with modular architecture
- ✓ `client/` - React frontend with PWA support
- ✓ `deploy.sh` - Automated deployment script
- ✓ Documentation files (guides, API docs)
- ✓ Configuration files (Vercel, Railway, Docker)
- ✓ `.gitignore` - Excludes node_modules, logs, etc.

**NOT included (filtered by .gitignore):**
- ✗ `node_modules/` - Dependencies (reinstalled with npm install)
- ✗ `.env` - Local environment (created on deployment)
- ✗ Logs - Generated at runtime
- ✗ Build artifacts - Regenerated on deployment

---

## 🔑 Git Commands You Might Need

### See current changes
```bash
git status
```

### See what changed
```bash
git diff
```

### Stage changes
```bash
git add .
```

### Commit with message
```bash
git commit -m "Your commit message"
```

### Push to GitHub
```bash
git push origin main
```

### Check commit history
```bash
git log --oneline
```

### Undo last commit (if not pushed)
```bash
git reset --soft HEAD~1
```

### Check remotes
```bash
git remote -v
```

---

## 🔐 Security Tips

1. **Private Repository** - Keep your repo private for security
2. **No Secrets in Code** - Use environment variables for sensitive data
3. **Review .gitignore** - Ensure sensitive files aren't committed
4. **SSH Keys (Optional)** - Use SSH instead of HTTPS for added security

---

## 🔄 After Code is on GitHub

### Vercel Deployment
1. Go to vercel.com
2. "New Project"
3. Select your GitHub repo
4. Auto-deploys on every push!

### Railway Deployment
1. Go to railway.app
2. "New Project"
3. Deploy from GitHub
4. Auto-deploys on every push!

---

## 📊 GitHub Dashboard

Once your repo is on GitHub, you can:
- 👀 View all your code files
- 📝 See commit history
- 🔀 Create branches for features
- 🔗 Integrate with Vercel & Railway
- 📌 Add issues and project management
- 👥 Add collaborators

---

## 🚀 Next Steps

After pushing to GitHub:

1. **Deploy to Vercel + Railway**
   ```bash
   chmod +x deploy.sh
   ./deploy.sh
   ```

2. **Or Manual Deployment**
   - See QUICK_DEPLOY.md
   - Or MANUAL_DEPLOYMENT.md

3. **Share Your App**
   - Get installation link
   - Share with friends/users
   - See analytics on Vercel/Railway

---

## ❓ Troubleshooting

### "fatal: not a git repository"
```bash
cd /Users/apple/mental-health-chat
```

### "remote already exists"
```bash
git remote remove origin
git remote add origin https://your-url.git
```

### Authentication failed
- Use HTTPS with personal access token (GitHub Settings → Developer settings)
- Or use SSH keys (more advanced)

### .gitignore not working
```bash
# Remove cached files
git rm -r --cached .
git add .
git commit -m "Apply gitignore"
```

---

## 📚 Resources

- **GitHub Docs:** https://docs.github.com
- **Git Basics:** https://git-scm.com/book/en/v2
- **GitHub Help:** https://github.community

---

**You're ready! Your code is about to go live! 🚀**
