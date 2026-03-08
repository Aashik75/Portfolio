# Advanced Cybersecurity Portfolio

This is a modern, responsive Single Page Application (SPA) built with React, Vite, and designed with a pure Vanilla CSS dark-themed cybersecurity aesthetic. 

## Features
- Interactive glow and glassmorphic UI cards
- Dynamic custom-built smooth scroll animations
- Cyber-themed icons (powered by Lucide React)
- Fully responsive across desktop, tablet, and mobile displays

## Local Development
To run this project locally:

1. Ensure Node.js is installed.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Visit `http://localhost:5173`

---

## How to Host this Portfolio on GitHub Pages

Hosting this site on GitHub Pages is incredibly simple. Follow these exact steps:

### 1. Create a GitHub Repository
1. Log into your GitHub account.
2. Click the **+** icon in the top right and select **New repository**.
3. Name the repository (e.g., `modern-portfolio`).
4. **Important:** Leave "Add a README file" unchecked (we already have one).
5. Click **Create repository**.

### 2. Push Your Local Code to GitHub
Open your terminal (Command Prompt, PowerShell, or Git Bash), navigate to the `e:/Portfolio` folder, and run these commands **one by one**:

```bash
git init
git add .
git commit -m "Initial commit - Advanced Portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git
git push -u origin main
```
*(Make sure to replace `YOUR_USERNAME` and `YOUR_REPOSITORY_NAME` with your actual GitHub username and the repository name you just created).*

### 3. Update the Base URL (Crucial Step)
In order for GitHub Pages to locate your CSS and JS files correctly, you must update the `vite.config.js` file:
1. Open `vite.config.js` in your editor.
2. Add a `base` property with your repository name. It should look like this:
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/YOUR_REPOSITORY_NAME/', // <-- ADD THIS LINE
})
```

### 4. Deploy the Site!
Once the code is pushed and the configuration is updated, run the following command in your terminal:

```bash
npm run deploy
```

This command will automatically bundle your code and push it to a special `gh-pages` branch on your GitHub repository.

### 5. Final Configuration in GitHub Settings
1. Go back to your repository on GitHub.
2. Click on the **Settings** tab.
3. Click on **Pages** in the left sidebar.
4. Under "Build and deployment", ensure the **Source** drop-down says "Deploy from a branch".
5. Under **Branch**, select `gh-pages` and select `/ (root)`. 
6. Click **Save**.

Wait about 1-2 minutes, refresh the page, and GitHub will provide you with the live URL to your magnificent new advanced portfolio!
