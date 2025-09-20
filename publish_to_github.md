# Publishing Banana Bash to GitHub

## Step 1: Create GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in to your account
2. Click the "+" icon in the top right corner and select "New repository"
3. Fill in the repository details:
   - **Repository name**: `banana-bash`
   - **Description**: `A side-scrolling platform game where a monkey recovers stolen bananas from baddies across three challenging stages`
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
4. Click "Create repository"

## Step 2: Connect Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these commands in your terminal:

```bash
git remote add origin https://github.com/YOUR_USERNAME/banana-bash.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Step 3: Verify Upload

1. Go to your repository on GitHub
2. You should see all the files:
   - `index.html` - Main game file
   - `game.js` - Game logic
   - `create_assets.html` - Asset creation tool
   - `README.md` - Documentation
   - `package.json` - Project configuration
   - `.gitignore` - Git ignore file

## Step 4: Enable GitHub Pages (Optional)

To make your game playable online:

1. Go to your repository on GitHub
2. Click on "Settings" tab
3. Scroll down to "Pages" section
4. Under "Source", select "Deploy from a branch"
5. Choose "main" branch and "/ (root)" folder
6. Click "Save"
7. Your game will be available at: `https://YOUR_USERNAME.github.io/banana-bash/`

## Alternative: Use GitHub Desktop

If you prefer a GUI:

1. Download and install [GitHub Desktop](https://desktop.github.com/)
2. Open GitHub Desktop
3. Click "Add an Existing Repository from your Hard Drive"
4. Select the "Banana Bash" folder
5. Click "Publish repository" in GitHub Desktop
6. Choose repository name and visibility
7. Click "Publish repository"

## Files Ready for Upload

Your local repository is ready with:
- ✅ Complete game code
- ✅ Comprehensive documentation
- ✅ Asset creation tools
- ✅ Git configuration
- ✅ Initial commit made

Just follow the steps above to create the GitHub repository and push your code!
