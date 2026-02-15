# Hero Carousel - Quick Start Guide

## Setup (5 Minutes)

### Step 1: Prepare Your Images
- Gather 3-5 high-quality images of swimming, the beach, or your community
- Recommended size: 1920x1080px (landscape) or larger
- Keep file sizes under 500KB each
- **No need to rename!** Your images can have any filename

### Step 2: Choose Your Setup Method

**Option A: Use Manifest (Recommended for any filenames)**
1. Add your images to `hero-photos/` folder
2. Create `manifest.txt` listing your images (one per line)
3. OR run the auto-generator script:
   - Mac/Linux: `./generate-manifest.sh`
   - Windows: `generate-manifest.bat`

**Option B: Use Simple Filenames (No manifest needed)**
1. Rename images to: `1.jpg`, `2.jpg`, `3.jpg`, etc.
2. OR use: `photo1.jpg`, `photo2.jpg`, etc.
3. Place in `hero-photos/` folder

### Step 3: Verify
1. Open `index.html` in your browser
2. Check browser console (F12) for: `"Found X images"`
3. Carousel should auto-rotate!

## Manifest File Example

Create `hero-photos/manifest.txt`:
```
7bc61e66-07af-8231-07bb-300d2398d3a1.jpg
IMG_5432.jpg
beach-sunrise.png
DSC00234.jpg
my-swim-photo.webp
```

That's it! The carousel will load these images in order.

## How It Works

### Image Display Logic

```javascript
// Small image (800x600):
// ┌─────────────────────────┐
// │  [gradient background]  │
// │    ┌─────────────┐      │
// │    │   image     │      │  ← Centered, not stretched
// │    └─────────────┘      │
// │  [gradient background]  │
// └─────────────────────────┘

// Large image (3000x2000):
// ┌─────────────────────────┐
// │█████████████████████████│
// │█████████████████████████│  ← Fills space, cropped
// │█████████████████████████│
// └─────────────────────────┘
```

### Automatic Behavior
- ✅ **Auto-detects** image sizes
- ✅ **Centers** small images on gradient
- ✅ **Crops** large images to fit
- ✅ **No stretching** - maintains aspect ratios
- ✅ **Lazy loading** - fast initial page load

## User Controls

### For Visitors
1. **Previous/Next**: Click arrow buttons on sides
2. **Jump to Slide**: Click dot indicators at bottom
3. **Pause/Play**: Click pause button (bottom-right)
4. **Keyboard**: Use ← → arrow keys to navigate
5. **Auto-pause**: Hover over carousel to pause

### Settings You Can Change

In `script.js`, find `autoplayDelay: 5000`:

```javascript
carousel: {
    autoplayDelay: 5000  // Change to 3000 for 3 seconds, etc.
}
```

## Troubleshooting

### Images Not Showing?

**Check:**
1. ✅ Images are in `hero-photos/` folder
2. ✅ If using manifest: `manifest.txt` exists and lists your files correctly
3. ✅ File extensions are lowercase (`.jpg` not `.JPG`)
4. ✅ Browser console for messages (F12 → Console tab)

**You should see:**
```
Found 5 images: [list of paths]
```

**Common Issues:**

**Problem:** "No images found in hero-photos directory"
- **Solution 1:** Create `manifest.txt` with your image filenames
- **Solution 2:** Rename images to simple patterns: `1.jpg`, `2.jpg`, etc.
- **Solution 3:** Check that files are actually in `hero-photos/` folder

**Problem:** Only some images showing
- Check `manifest.txt` for typos in filenames
- Ensure all listed files actually exist
- Check file extensions match exactly

**Problem:** 404 errors in console
- File listed in manifest doesn't exist
- Check for extra spaces in manifest.txt
- Verify filename spelling and case-sensitivity

### Quick Fix: Generate Manifest

Run the auto-generator to create manifest.txt:
```bash
# Mac/Linux
cd hero-photos
./generate-manifest.sh

# Windows
cd hero-photos
generate-manifest.bat
```

This creates a manifest with ALL images in the folder.

### No Images at All?

No problem! The carousel gracefully falls back to the gradient background if no images are found. Controls automatically hide.

### Images Look Blurry?

Your images might be too small. Use:
- **Minimum**: 1280x720px
- **Recommended**: 1920x1080px
- **Best**: 2560x1440px (for retina displays)

## Accessibility Features

The carousel is fully accessible:

- ✅ **Keyboard users**: Navigate with arrow keys
- ✅ **Screen readers**: Proper ARIA labels
- ✅ **Motion sensitivity**: Respects `prefers-reduced-motion`
- ✅ **Focus management**: Clear focus indicators
- ✅ **Auto-pause**: Pauses on hover/focus

## Performance Tips

### For Best Performance:

1. **Compress images**: Use TinyPNG or similar
2. **Limit quantity**: 5-7 images max
3. **Use modern formats**: WebP is smaller than JPG
4. **Resize before upload**: Don't upload 10MB originals

### File Size Targets:
- Good: < 300KB per image
- Better: < 150KB per image
- Best: < 100KB per image (WebP)

## Advanced Customization

### Change Number of Detectable Images

In `script.js`, find the `imageFiles` array:

```javascript
const imageFiles = [
    'photo1.jpg',
    'photo2.jpg',
    'photo3.jpg',
    'photo4.jpg',
    'photo5.jpg',
    'photo6.jpg',
    'photo7.jpg',
    'photo8.jpg',
    'photo9.jpg',
    'photo10.jpg'
];
```

Add or remove entries as needed.

### Change Transition Speed

In `styles.css`, find `.carousel-slide`:

```css
.carousel-slide {
    transition: opacity 0.8s ease-in-out;  /* Change 0.8s to 0.5s for faster, 1.2s for slower */
}
```

### Disable Autoplay

In `script.js`, change:

```javascript
isPlaying: true,  // Change to false
```

## Examples

### Beach Sunrise Collection
```
photo1.jpg - Sunrise over Balmoral Beach
photo2.jpg - Morning swimmers entering water
photo3.jpg - Group photo after swim
photo4.jpg - Aerial view of beach
photo5.jpg - Close-up of waves
```

### Community Focus
```
photo1.jpg - Large group of swimmers
photo2.jpg - Weekend swim start
photo3.jpg - Post-swim coffee social
photo4.jpg - Water safety briefing
photo5.jpg - Members celebrating milestone
```

### Seasonal Mix
```
photo1.jpg - Summer swimmers (landscape)
photo2.jpg - Winter brave souls (portrait)
photo3.jpg - Autumn morning mist (landscape)
photo4.jpg - Spring wildflowers nearby (square)
photo5.jpg - Sunset swim (landscape)
```

## Getting Help

### Common Questions

**Q: Can I use different file formats?**
A: Yes! JPG, PNG, and WebP are all supported.

**Q: What if I only have 2 images?**
A: That's fine! The carousel works with any number from 1-10.

**Q: Can I mix portrait and landscape?**
A: Yes! The carousel handles mixed orientations.

**Q: Do images need to be the same size?**
A: No! That's the beauty of this carousel - it handles any size.

**Q: How do I remove the carousel?**
A: Simply don't add any images to the `hero-photos/` folder.

---

## Need More Help?

Check the full documentation in:
- `README.md` - Complete website documentation
- `hero-photos/README.md` - Detailed image guidelines
- `QA-CHECKLIST.md` - Testing procedures
