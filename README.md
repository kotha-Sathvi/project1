# Simple To‑Do List

This small project is designed to help you learn Git & GitHub by practicing with a simple front-end project.

## What’s included
- `index.html` — markup and app container
- `styles.css` — styling (responsive)
- `script.js` — minimal JS for add/edit/delete/complete and localStorage
- `README.md` — this file
- `.gitignore` — ignore common files

## Try it locally
1. Unzip the files.
2. Open `index.html` in your browser.

## Quick Git/GitHub steps to practice
```bash
# Initialize repo
git init
git add .
git commit -m "Initial commit - simple todo app"

# Create GitHub repo and push (replace URL)
git remote add origin git@github.com:YOURUSERNAME/todo_project.git
git branch -M main
git push -u origin main

# Make a new feature branch
git checkout -b add-persistence

# After changes
git add .
git commit -m "Add localStorage persistence"
git push -u origin add-persistence

# Open a Pull Request on GitHub, review, merge
```

## Learning suggestions
- Practice making commits with clear messages.
- Use branches and create pull requests.
- Enable Issues on your repo and track features/bugs.
- Try GitHub Pages: publish the `index.html` on `gh-pages` branch or via repository settings.
