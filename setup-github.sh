#!/bin/bash

# Script to setup GitHub repository and push code
# Run this script after creating your GitHub repository

set -e

echo "🚀 IPTV Player Brasil - GitHub Setup"
echo "======================================"
echo ""

# Check if GitHub repository URL is provided
if [ -z "$1" ]; then
    echo "❌ Error: GitHub repository URL is required"
    echo ""
    echo "Usage: ./setup-github.sh <github-repo-url>"
    echo "Example: ./setup-github.sh https://github.com/eduardollanda/iptv-player-brasil.git"
    echo ""
    echo "Steps to get your repository URL:"
    echo "1. Go to https://github.com/new"
    echo "2. Create a repository named 'iptv-player-brasil'"
    echo "3. Copy the repository URL"
    echo "4. Run this script with that URL"
    exit 1
fi

GITHUB_REPO_URL=$1

echo "📝 Repository URL: $GITHUB_REPO_URL"
echo ""

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "❌ Error: Not a git repository"
    echo "Run 'git init' first"
    exit 1
fi

# Remove existing github remote if it exists
if git remote | grep -q "^github$"; then
    echo "🔄 Removing existing github remote..."
    git remote remove github
fi

# Add GitHub as remote
echo "➕ Adding GitHub as remote..."
git remote add github "$GITHUB_REPO_URL"

# Verify remote was added
if git remote | grep -q "^github$"; then
    echo "✅ GitHub remote added successfully"
else
    echo "❌ Error: Failed to add GitHub remote"
    exit 1
fi

# Show current branch
CURRENT_BRANCH=$(git branch --show-current)
echo "📌 Current branch: $CURRENT_BRANCH"
echo ""

# Push to GitHub
echo "📤 Pushing code to GitHub..."
if git push -u github "$CURRENT_BRANCH"; then
    echo ""
    echo "✅ Code pushed successfully to GitHub!"
    echo ""
    echo "🎉 Next Steps:"
    echo "1. Visit your repository: ${GITHUB_REPO_URL%.git}"
    echo "2. Follow the DEPLOY.md guide to deploy to Railway"
    echo "3. Connect Railway to your GitHub repository"
    echo ""
else
    echo ""
    echo "❌ Error: Failed to push to GitHub"
    echo ""
    echo "Common issues:"
    echo "- Repository doesn't exist: Create it at https://github.com/new"
    echo "- Authentication failed: Run 'gh auth login' or setup SSH keys"
    echo "- Branch conflicts: Make sure the GitHub repository is empty"
    exit 1
fi
