#!/usr/bin/env bash
# ============================================================================
# Push ZAM Central to GitHub in one shot.
#
# Usage:
#   1. Open Terminal
#   2. cd ~/Documents/Business/Coding/zam-central
#   3. chmod +x push-to-github.sh   (only the first time)
#   4. ./push-to-github.sh
#
# This script will:
#   - init a git repo (if not already)
#   - commit everything
#   - create a NEW public repo on your GitHub called "zam-central"
#   - push the code up
#
# Requirements:
#   - GitHub CLI installed:   brew install gh
#   - Logged in:              gh auth login   (one-time, follow prompts)
# ============================================================================

set -e

REPO_NAME="zam-central"
VISIBILITY="public"   # change to "private" if you want it private

# --- sanity checks --------------------------------------------------------
if ! command -v git >/dev/null 2>&1; then
  echo "❌ git is not installed. Install Xcode Command Line Tools: xcode-select --install"
  exit 1
fi

if ! command -v gh >/dev/null 2>&1; then
  echo "❌ GitHub CLI (gh) is not installed."
  echo "   Install it with:    brew install gh"
  echo "   Then log in with:   gh auth login"
  exit 1
fi

if ! gh auth status >/dev/null 2>&1; then
  echo "❌ You are not logged into GitHub CLI."
  echo "   Run:   gh auth login"
  exit 1
fi

# --- init repo if needed --------------------------------------------------
if [ ! -d .git ]; then
  echo "➡️  Initialising git repo..."
  git init -b main
fi

# --- stage + commit -------------------------------------------------------
echo "➡️  Staging files..."
git add .

if git diff --cached --quiet; then
  echo "ℹ️  Nothing new to commit."
else
  echo "➡️  Committing..."
  git commit -m "Initial commit — ZAM Central demo"
fi

# --- create remote + push -------------------------------------------------
if git remote get-url origin >/dev/null 2>&1; then
  echo "ℹ️  Remote 'origin' already exists, just pushing..."
  git push -u origin main
else
  echo "➡️  Creating GitHub repo and pushing..."
  gh repo create "$REPO_NAME" --"$VISIBILITY" --source=. --remote=origin --push
fi

echo ""
echo "✅ Done!"
echo ""
echo "Your repo:"
gh repo view --json url -q .url
echo ""
echo "Next: go to https://vercel.com/new and import the repo. Vercel auto-detects Next.js."
