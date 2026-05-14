# FocusFlow ✦ ADHD Life Planner

## How to Deploy to Vercel (takes ~10 minutes)

### Step 1 — Push to GitHub
1. Go to github.com and create a free account if you don't have one
2. Click + → New repository → name it `focusflow-planner` → Public → Create
3. Click "uploading an existing file"
4. Drag ALL files from this folder into the upload area
5. Click "Commit changes"

### Step 2 — Deploy on Vercel
1. Go to vercel.com → Sign up with GitHub
2. Click "Add New Project"
3. Select your `focusflow-planner` repo → click Import
4. Vercel auto-detects Vite/React — just click Deploy
5. Done! You get a live link in ~2 minutes

### Step 3 — Share with buyers
Your live link will look like: https://focusflow-planner.vercel.app

Put this link in your Etsy/Gumroad buyer PDF.

---

## Updating the app
1. Make changes to src/App.jsx in this conversation with Claude
2. Download the updated file
3. Replace src/App.jsx in your GitHub repo
4. Vercel auto-deploys in ~60 seconds
5. All buyers instantly get the update — no action needed from them

---

## Project Structure
```
focusflow-planner/
├── index.html          ← App shell + meta tags
├── package.json        ← Dependencies
├── vite.config.js      ← Build config
├── README.md           ← This file
└── src/
    ├── main.jsx        ← React entry point
    └── App.jsx         ← The entire FocusFlow app
```

---

Built with React + Vite. No backend required. All data saves to user's localStorage.
