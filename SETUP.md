# Setup Instructions for Akanksha Musande Portfolio

## Quick Start Guide

### Option 1: Windows Users
Double-click `start.bat` to automatically set up and run the portfolio.

### Option 2: Manual Setup (All Platforms)

#### Step 1: Install Dependencies
```bash
npm install
```

#### Step 2: Start Development Server
```bash
npm start
```

#### Step 3: Open in Browser
Navigate to: `http://localhost:3000`

---

## What's Included

✅ **Professional React Application**
- Modern dark theme with glassmorphism design
- 100% responsive (mobile, tablet, desktop)
- Smooth animations and transitions

✅ **8 Main Sections**
1. Navigation Header with smooth scrolling
2. Hero Section with CTA buttons
3. About Me with skills and interests
4. Technical Skills (8 categories)
5. Professional Experience (expandable projects)
6. Education & Certifications
7. Contact Form & Information
8. Footer with social links

✅ **Features**
- Smooth scroll navigation
- Expandable project details
- Contact form with validation
- Social media links
- Mobile-responsive navigation
- Glass morphism UI effects
- Gradient text and backgrounds
- Hover animations

---

## Customization Guide

### Update Portfolio Content
Edit `src/portfolio-data.js`:
```javascript
export const portfolioData = {
  personal: { /* Your info */ },
  skills: { /* Your skills */ },
  experience: [ /* Your jobs */ ],
  education: [ /* Your education */ ],
  // ... more sections
}
```

### Change Colors
Edit `tailwind.config.js` theme colors or modify `src/index.css`

### Update Contact Information
Edit the `personal` object in `src/portfolio-data.js`

---

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

---

## Deployment Options

### Vercel (Recommended - 1 click)
1. Push to GitHub
2. Connect repo to Vercel
3. Auto-deploys on every push

### Netlify
```bash
npm run build
# Upload 'build' folder to Netlify
```

### Traditional Hosting
1. Run `npm run build`
2. Upload `build/` folder to your server

---

## Technologies Used

- **React 18** - UI Framework
- **Tailwind CSS** - Styling
- **React Icons** - Icons
- **React Scroll** - Smooth scrolling

---

## Project Structure

```
akanksha-portfolio-app/
├── src/
│   ├── components/
│   │   ├── Header.js        (Navigation)
│   │   ├── Hero.js          (Introduction)
│   │   ├── About.js         (About + Skills)
│   │   ├── Skills.js        (Technical Skills)
│   │   ├── Experience.js    (Work Experience)
│   │   ├── Education.js     (Education + Certs)
│   │   ├── Contact.js       (Contact Form)
│   │   └── Footer.js        (Footer)
│   ├── App.js               (Main Component)
│   ├── index.js             (Entry Point)
│   ├── index.css            (Global Styles)
│   └── portfolio-data.js    (All Content)
├── public/
│   └── index.html           (HTML Template)
├── tailwind.config.js       (Tailwind Config)
├── postcss.config.js        (PostCSS Config)
├── package.json             (Dependencies)
└── README.md                (Documentation)
```

---

## Troubleshooting

### Port 3000 Already in Use
```bash
# On Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# On Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### Dependencies Issue
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Issues
```bash
npm run build -- --verbose
```

---

## Browser Support

✅ Chrome (latest)
✅ Firefox (latest)
✅ Safari (latest)
✅ Edge (latest)

---

## Need Help?

1. Check `README.md` for detailed documentation
2. Review `src/portfolio-data.js` for content structure
3. Edit `src/index.css` for custom styling
4. Check component files for HTML structure

---

**Portfolio Created**: March 16, 2026
**Framework**: React 18 + Tailwind CSS
**Status**: Production Ready
