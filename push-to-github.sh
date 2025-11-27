#!/bin/bash

echo "🚀 Pushing to GitHub..."
echo ""
echo "This script will push your code to GitHub."
echo "You'll need to enter your GitHub username and personal access token."
echo ""
echo "To create a token:"
echo "1. Go to: https://github.com/settings/tokens/new"
echo "2. Name: github-actions-demo"
echo "3. Select scope: 'repo' (full control)"
echo "4. Generate and copy the token"
echo ""
read -p "Enter your GitHub username: " username
read -s -p "Enter your GitHub personal access token: " token
echo ""

# Push to GitHub
git push https://${username}:${token}@github.com/rajatrajawat23/github-actions-demo.git main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Successfully pushed to GitHub!"
    echo ""
    echo "🎉 Your GitHub Actions workflows are now running!"
    echo ""
    echo "Check them here:"
    echo "👉 https://github.com/rajatrajawat23/github-actions-demo/actions"
    echo ""
    echo "Next steps:"
    echo "1. Visit the Actions tab to see workflows running"
    echo "2. Create a Pull Request to see automated checks"
    echo "3. Create an issue with 'auto-fix' label to test automation"
else
    echo ""
    echo "❌ Push failed. Please check your credentials and try again."
fi