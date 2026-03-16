# 📸 How to Add Your Profile Image

## Quick Setup (2 Steps)

### Step 1: Prepare Your Image
1. Take a professional headshot photo (preferably square or vertical)
2. Recommended specs:
   - Format: JPG, PNG, or WEBP
   - Size: 600x800px or 400x500px (minimum)
   - File name: `profile.jpg` or `profile.png`
   - File size: Under 500KB (for fast loading)

### Step 2: Add Image to Portfolio
1. Save your image as `profile.jpg` in the `public` folder:
   ```
   akanksha-portfolio-app/public/profile.jpg
   ```

2. The image will automatically appear in:
   - **Hero Section** (right side of the screen)
   - **About Section** (left side with professional styling)

## Folder Structure After Adding Image
```
akanksha-portfolio-app/
├── public/
│   ├── index.html
│   ├── profile.jpg                    ← Add your image here!
│   └── Akanksha_Musande_Resume.pdf   ← Resume for download
└── src/
    └── ...
```

## Image Best Practices

### Recommended Dimensions
- Desktop: 280-400px width
- Mobile: Full width responsive
- Aspect Ratio: 3:4 or 1:1

### Photo Tips
- Professional headshot
- Good lighting
- Clean background
- Smile naturally
- High resolution (at least 600px width)

## Styling Features

Your profile image will have:
- ✨ Rounded corners (border-radius)
- 🎨 Blue/Purple border
- ✨ Shadow effects
- 🌟 Gradient overlay
- 🎯 Professional framing
- 📱 Fully responsive

## File Upload Methods

### Method 1: Direct Copy (Windows)
```cmd
copy "C:\Users\YourName\Pictures\profile_photo.jpg" "e:\backup\akanksha-portfolio-app\public\profile.jpg"
```

### Method 2: File Explorer
1. Open: `e:\backup\akanksha-portfolio-app\public\`
2. Drag and drop your image there
3. Rename to `profile.jpg`

### Method 3: VS Code
1. Open the project in VS Code
2. Right-click on `public` folder
3. Click "Open in Integrated Terminal"
4. Paste: `copy "path\to\your\image.jpg" profile.jpg`

## Image Support
The portfolio automatically displays a placeholder if image is not found:
- Shows a gradient background
- Professional icon
- Maintains layout integrity

## Performance Optimization

For best performance:
1. Compress image (use tools like TinyPNG)
2. Use JPG format (smaller file size)
3. Optimal size: 300x400px max
4. File size target: 100-200KB

## Troubleshooting

**Image not showing?**
- Check file is named exactly: `profile.jpg`
- Verify it's in the `public` folder
- Restart the development server: `npm start`
- Clear browser cache (Ctrl+Shift+Delete)

**Image looks blurry?**
- Use higher resolution source
- Check compression didn't reduce quality too much
- Try PNG format instead of JPG

**Image aspect ratio wrong?**
- The component uses `object-cover` (crops to fit)
- Use a 3:4 aspect ratio image for best results
- Vertical orientation recommended

## File Conversion Commands

### Convert to JPG (Windows)
```cmd
# Using ImageMagick (if installed)
magick convert image.png profile.jpg
```

### Using Online Tools
Visit: https://convertio.co/ or https://image.online-convert.com/

## Resume Download

The resume download button is now fully functional!
- Downloads: `Akanksha_Musande_Resume.pdf`
- Located in: `public` folder
- Already set up and working ✅

---

**Updated**: March 16, 2026
**Status**: Ready for image setup ✨
