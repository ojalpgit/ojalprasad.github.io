# 🚀 Portfolio Website Deployment & Maintenance Guide

## 📋 **Deployment Options**

### **Option 1: GitHub Pages (Recommended - Free)**
1. **Create GitHub Repository:**
   ```bash
   # Go to GitHub.com and create a new repository named: ojalprasad.github.io
   # This will make your site available at: https://ojalprasad.github.io
   ```

2. **Push to GitHub:**
   ```bash
   git remote add origin https://github.com/ojalprasad/ojalprasad.github.io.git
   git branch -M main
   git push -u origin main
   ```

3. **Enable GitHub Pages:**
   - Go to your repository on GitHub
   - Click "Settings" → "Pages"
   - Select "Deploy from a branch"
   - Choose "main" branch and "/ (root)" folder
   - Click "Save"

4. **Your site will be live at:** `https://ojalprasad.github.io`

### **Option 2: Netlify (Free)**
1. **Push to GitHub first** (follow steps above)
2. **Go to Netlify.com** and sign up
3. **Click "New site from Git"**
4. **Connect your GitHub repository**
5. **Deploy settings:**
   - Build command: (leave empty)
   - Publish directory: (leave empty)
6. **Your site will be live at:** `https://your-site-name.netlify.app`

### **Option 3: Vercel (Free)**
1. **Push to GitHub first** (follow steps above)
2. **Go to Vercel.com** and sign up
3. **Click "New Project"**
4. **Import your GitHub repository**
5. **Deploy settings:**
   - Framework Preset: Other
   - Root Directory: ./
6. **Your site will be live at:** `https://your-project.vercel.app`

## 🔧 **How to Update Your Portfolio**

### **Adding New Experience**

**Location:** `index.html` - Find the Experience Section

**Template for new experience:**
```html
<div class="experience-item">
    <h3 class="experience-title">Your New Role - Company Name</h3>
    <p class="experience-period">Month Year - Present • Location</p>
    <ul class="experience-details">
        <li>First achievement or responsibility</li>
        <li>Second achievement or responsibility</li>
        <li>Third achievement or responsibility</li>
    </ul>
</div>
```

**Steps:**
1. Open `index.html`
2. Find the section: `<!-- Experience Section -->`
3. Add your new experience item above the existing ones (newest first)
4. Save the file
5. Commit and push to GitHub

### **Adding New Projects**

**Location:** `index.html` - Find the Projects Section

**Template for new project:**
```html
<div class="project-card" data-project="project-name">
    <h3 class="project-title">Project Name</h3>
    <p class="project-description">
        Detailed description of your project, what it does, and your role in it.
    </p>
    <div class="project-tech">
        <span class="tech-tag">Technology 1</span>
        <span class="tech-tag">Technology 2</span>
        <span class="tech-tag">Technology 3</span>
    </div>
</div>
```

**Steps:**
1. Open `index.html`
2. Find the section: `<!-- Projects Section -->`
3. Add your new project card above existing ones
4. Update the `data-project` attribute with a unique name
5. Save, commit, and push

### **Adding New Skills**

**Location:** `index.html` - Find the Skills Section

**Template for new skill:**
```html
<span class="skill-item">New Skill Name</span>
```

**Steps:**
1. Open `index.html`
2. Find the appropriate skills category
3. Add your new skill item
4. Save, commit, and push

### **Updating Education**

**Location:** `index.html` - Find the Education Section

**What you can update:**
- GPA
- Dean's List status
- Relevant coursework
- Expected graduation date

### **Updating Contact Information**

**Location:** `index.html` - Find both Hero Section and Contact Section

**Update these locations:**
1. Hero section links (around line 50)
2. Contact section links (around line 300)

## 📝 **Git Commands for Updates**

```bash
# After making changes to your files:
git add .
git commit -m "Added new experience/project/skill"
git push origin main
```

## 🎨 **Customization Tips**

### **Changing Colors**
**Location:** `styles.css` - Find CSS Variables section

```css
:root {
    --accent: #00a8ff;        /* Main blue color */
    --accent-2: #0097e6;      /* Secondary blue */
    --accent-3: #00d2ff;      /* Light blue */
    --accent-4: #0099cc;      /* Dark blue */
}
```

### **Changing Fonts**
**Location:** `index.html` - Find the Google Fonts link

```html
<link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@300;400;600;700&display=swap" rel="stylesheet">
```

### **Adding New Sections**
1. Add navigation link in the navbar
2. Create new section with proper ID
3. Add corresponding CSS styles
4. Update JavaScript if needed

## 🔍 **Important Things to Remember**

### **Before Making Changes:**
1. **Backup your work** - Always commit before making major changes
2. **Test locally** - Open `index.html` in browser to test changes
3. **Check responsiveness** - Test on mobile devices

### **When Adding Content:**
1. **Keep it concise** - Don't make sections too long
2. **Use consistent formatting** - Follow existing patterns
3. **Update dates** - Keep experience dates current
4. **Check links** - Ensure all external links work

### **File Structure:**
```
portfolio-website/
├── index.html          # Main content
├── styles.css          # All styling
├── script.js           # Interactive features
├── README.md           # Project documentation
├── DEPLOYMENT_GUIDE.md # This guide
└── .gitignore          # Git ignore rules
```

### **Common Issues & Solutions:**

**Problem:** Changes not showing on live site
**Solution:** Wait 1-2 minutes for deployment, or check GitHub Actions

**Problem:** Styling looks broken
**Solution:** Check browser console for errors, ensure CSS is properly linked

**Problem:** Navigation not working
**Solution:** Verify section IDs match navigation href attributes

## 🚀 **Quick Update Workflow**

1. **Edit files** locally
2. **Test** in browser
3. **Commit changes:**
   ```bash
   git add .
   git commit -m "Description of changes"
   git push origin main
   ```
4. **Wait 1-2 minutes** for deployment
5. **Check live site**

## 📞 **Need Help?**

- **GitHub Issues:** Create an issue in your repository
- **CSS/HTML:** Use browser developer tools to debug
- **Deployment:** Check GitHub Pages settings or deployment logs

---

**Your portfolio is now ready to showcase your amazing work! 🎉** 