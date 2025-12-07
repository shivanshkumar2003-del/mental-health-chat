#!/bin/bash

# GitHub Push Helper Script
# This script helps you push your code to GitHub

echo "🚀 Mental Health Chat - GitHub Push Helper"
echo "=========================================="
echo ""

# Check if git is initialized
if [ ! -d .git ]; then
  echo "❌ Git not initialized in this directory"
  exit 1
fi

# Check current status
echo "📋 Current git status:"
git status --short | head -10
echo ""

echo "📝 To push your code to GitHub:"
echo ""
echo "1. If you haven't created a GitHub repo yet:"
echo "   Go to: https://github.com/new"
echo "   Name: mental-health-chat"
echo "   Make it PRIVATE"
echo ""

read -p "Enter your GitHub repository URL (e.g., https://github.com/username/mental-health-chat.git): " REPO_URL

if [ -z "$REPO_URL" ]; then
  echo "❌ Repository URL is required"
  exit 1
fi

# Check if remote already exists
if git remote | grep -q origin; then
  echo ""
  echo "⚠️  Remote 'origin' already exists"
  read -p "Update it? (y/n): " -n 1 -r
  echo
  if [[ $REPLY =~ ^[Yy]$ ]]; then
    git remote remove origin
  else
    echo "❌ Cancelled"
    exit 1
  fi
fi

# Add remote
echo ""
echo "🔗 Adding GitHub remote..."
git remote add origin "$REPO_URL"

# Push to GitHub
echo ""
echo "📤 Pushing to GitHub... (this may ask for authentication)"
git branch -M main
git push -u origin main

if [ $? -eq 0 ]; then
  echo ""
  echo "✅ SUCCESS! Your code is now on GitHub!"
  echo ""
  echo "🌐 View your repo at: ${REPO_URL%.git}"
  echo ""
  echo "🚀 Next steps:"
  echo "   1. Run: chmod +x deploy.sh && ./deploy.sh"
  echo "   2. Or follow: QUICK_DEPLOY.md"
else
  echo ""
  echo "❌ Push failed. Check your credentials and try again."
  exit 1
fi
