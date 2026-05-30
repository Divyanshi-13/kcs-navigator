#!/bin/bash

echo "=================================================================="
echo "  KCS Navigator - GitHub Push Script"
echo "=================================================================="
echo ""
echo "This script will help you push your code to GitHub."
echo ""
echo "Before running this script, you need a GitHub Personal Access Token."
echo ""
echo "If you don't have one yet:"
echo "1. Go to: https://github.com/settings/tokens/new"
echo "2. Description: kcs-navigator-deploy"
echo "3. Expiration: 90 days"
echo "4. Check: repo (all)"
echo "5. Click 'Generate token'"
echo "6. COPY the token"
echo ""
echo "=================================================================="
echo ""

read -p "Do you have your Personal Access Token ready? (yes/no): " response

if [[ ! "$response" =~ ^[Yy]([Ee][Ss])?$ ]]; then
    echo ""
    echo "Please create your token first, then run this script again:"
    echo "  bash /root/kcs-navigator/push-to-github.sh"
    echo ""
    exit 1
fi

echo ""
echo "Great! Let's authenticate with GitHub..."
echo ""

# Authenticate with GitHub CLI
gh auth login

if [ $? -ne 0 ]; then
    echo ""
    echo "❌ Authentication failed. Please try again."
    exit 1
fi

echo ""
echo "✅ Authentication successful!"
echo ""
echo "Now creating repository and pushing code..."
echo ""

# Navigate to project directory
cd /root/kcs-navigator

# Create repository and push
gh repo create kcs-navigator \
    --public \
    --description "AI-Powered KCS Article Recommendations for OpenShift Container Platform" \
    --source=. \
    --remote=origin \
    --push

if [ $? -eq 0 ]; then
    echo ""
    echo "=================================================================="
    echo "  ✅ SUCCESS! Your code is now on GitHub!"
    echo "=================================================================="
    echo ""
    echo "Repository URL: https://github.com/Divyanshi6789/kcs-navigator"
    echo ""
    echo "Next steps:"
    echo "1. Visit: https://github.com/Divyanshi6789/kcs-navigator"
    echo "2. Verify all files are there"
    echo "3. Deploy to Vercel:"
    echo "   - Go to: https://vercel.com"
    echo "   - Sign in with GitHub"
    echo "   - Import kcs-navigator repository"
    echo "   - Click Deploy"
    echo "   - Get your live URL!"
    echo ""
    echo "=================================================================="
else
    echo ""
    echo "❌ Push failed. Trying alternative method..."
    echo ""

    # Try manual method
    git remote add origin https://github.com/Divyanshi6789/kcs-navigator.git 2>/dev/null || true
    git push -u origin main

    if [ $? -eq 0 ]; then
        echo ""
        echo "✅ Push successful via alternative method!"
        echo "Visit: https://github.com/Divyanshi6789/kcs-navigator"
    else
        echo ""
        echo "Please try manually:"
        echo "1. Create repo at: https://github.com/new (name: kcs-navigator)"
        echo "2. Run: git remote add origin https://github.com/Divyanshi6789/kcs-navigator.git"
        echo "3. Run: git push -u origin main"
    fi
fi
