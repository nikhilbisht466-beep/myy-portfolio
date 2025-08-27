# Adding Your Photo to the Portfolio

## 📸 **To Add Your Photo:**

1. **Save your photo** in the `public` folder of your project
   - Recommended filename: `nikhil-photo.jpg` or `nikhil-photo.png`
   - Recommended size: 400x400 pixels or larger (square format works best)

2. **Update the photo source** in `src/pages/Home.jsx`:
   
   **Find this line:**
   ```jsx
   src="https://via.placeholder.com/400x400/667eea/ffffff?text=Nikhil+Bisht"
   ```
   
   **Replace it with:**
   ```jsx
   src="/nikhil-photo.jpg"
   ```
   
   (Use your actual filename)

3. **Your photo will now appear** in the hero section with:
   - Circular border effect
   - Hover animations
   - Responsive sizing for all devices

## 🎯 **Photo Requirements:**
- **Format**: JPG, PNG, or WebP
- **Size**: 400x400 pixels minimum (larger is fine)
- **Style**: Professional headshot or portrait
- **Background**: Clean, professional setting

## 📁 **File Structure:**
```
your-portfolio/
├── public/
│   └── nikhil-photo.jpg  ← Add your photo here
├── src/
│   └── pages/
│       └── Home.jsx      ← Update the src attribute here
```

## 🚀 **After Adding:**
- Run `npm run dev` to see your photo
- The photo will automatically have modern styling and animations
- It's fully responsive for mobile and desktop

Your portfolio is now personalized with your actual information and ready for your photo!
