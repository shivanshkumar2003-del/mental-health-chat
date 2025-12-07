#!/bin/bash

# Mental Health Chat - Automated Cloud Deployment Script
# This script automates the deployment to Vercel (Frontend) and Railway (Backend)

set -e

echo "🚀 Mental Health Chat - Cloud Deployment Automation"
echo "=================================================="
echo ""

# Check if git is initialized
if [ ! -d .git ]; then
  echo "❌ Git not initialized. Initializing..."
  git init
  git add .
  git commit -m "Initial commit"
fi

# Check GitHub credentials
echo ""
echo "📝 Step 1: GitHub Repository"
echo "------------------------"
echo ""
echo "⚠️  You need to create a GitHub repository first."
echo ""
echo "Steps:"
echo "1. Go to https://github.com/new"
echo "2. Create a repository named 'mental-health-chat'"
echo "3. Make it PRIVATE for security"
echo "4. Copy the repository URL"
echo ""
read -p "Enter your GitHub repository URL (e.g., https://github.com/username/mental-health-chat): " GITHUB_URL

if [ -z "$GITHUB_URL" ]; then
  echo "❌ Repository URL is required"
  exit 1
fi

# Add remote and push
echo ""
echo "🔄 Pushing code to GitHub..."
git remote remove origin 2>/dev/null || true
git remote add origin "$GITHUB_URL"
git branch -M main
git push -u origin main

echo "✅ Code pushed to GitHub!"
echo ""

# Check for Vercel CLI
echo "📝 Step 2: Vercel Frontend Deployment"
echo "------------------------------------"
echo ""

if ! command -v vercel &> /dev/null; then
  echo "📦 Installing Vercel CLI..."
  npm install -g vercel
fi

echo ""
echo "🔄 Deploying frontend to Vercel..."
echo "Instructions:"
echo "1. You'll be prompted to login/authenticate"
echo "2. Select 'Link to existing project' or create new"
echo "3. Set root directory to: client"
echo "4. Build command: npm run build"
echo "5. Output directory: build"
echo ""

cd client
vercel link --yes || true
FRONTEND_URL=$(vercel env add REACT_APP_API_URL --yes 2>/dev/null | grep -o 'https://[^/]*' | head -1)
if [ -z "$FRONTEND_URL" ]; then
  echo "⚠️  Frontend URL not auto-detected. You'll need to set it manually in Vercel dashboard."
  read -p "Enter your Vercel frontend URL (e.g., https://yourproject.vercel.app): " FRONTEND_URL
fi
vercel deploy --prod
cd ..

echo "✅ Frontend deployed to Vercel!"
echo "Frontend URL: $FRONTEND_URL"
echo ""

# Railway deployment
echo "📝 Step 3: Railway Backend Deployment"
echo "-----------------------------------"
echo ""

if ! command -v railway &> /dev/null; then
  echo "📦 Installing Railway CLI..."
  npm install -g @railway/cli
fi

echo ""
echo "🔄 Deploying backend to Railway..."
echo "Instructions:"
echo "1. You'll be prompted to login with GitHub"
echo "2. Create a new project"
echo "3. Select this GitHub repository"
echo ""

railway login
railway init

echo ""
echo "Setting environment variables..."
railway variables set PORT=5000
railway variables set NODE_ENV=production
railway variables set CORS_ORIGIN="$FRONTEND_URL"

echo ""
echo "Deploying..."
railway up

BACKEND_URL=$(railway status 2>/dev/null | grep -o 'https://[^/]*' | head -1)
if [ -z "$BACKEND_URL" ]; then
  read -p "Enter your Railway backend URL (e.g., https://yourapp.up.railway.app): " BACKEND_URL
fi

echo "✅ Backend deployed to Railway!"
echo "Backend URL: $BACKEND_URL"
echo ""

# Final configuration
echo "📝 Step 4: Connect Frontend to Backend"
echo "-----------------------------------"
echo ""
echo "Setting REACT_APP_API_URL in Vercel..."

cd client
vercel env add REACT_APP_API_URL "$BACKEND_URL" --prod
vercel deploy --prod
cd ..

echo ""
echo "✅ All done! Your app is now live!"
echo ""
echo "=================================================="
echo "🎉 DEPLOYMENT COMPLETE!"
echo "=================================================="
echo ""
echo "📱 Installation Links (Share these!):"
echo ""
echo "📧 Installation Page:"
echo "   $FRONTEND_URL/install.html"
echo ""
echo "💬 Direct App Link:"
echo "   $FRONTEND_URL"
echo ""
echo "=================================================="
echo ""
echo "Next steps:"
echo "1. Users can visit the links above"
echo "2. They'll see installation instructions for iPhone/Android"
echo "3. They can install the app on their home screen"
echo "4. They can start chatting immediately!"
echo ""
echo "To update the app:"
echo "  git push origin main"
echo "  Both Vercel and Railway will auto-redeploy!"
echo ""
