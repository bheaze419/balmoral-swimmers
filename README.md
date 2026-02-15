# Hero Photos Directory

This directory contains images for the hero carousel on the home page.

## Quick Start - Two Easy Methods

### Method 1: Use a Manifest File (Recommended)

This is the easiest and most reliable method. Just create a simple text file that lists your images.

1. Add your images to this directory (any filenames work!)
2. Create a file called `manifest.txt` in this directory
3. List one image filename per line:

```
7bc61e66-07af-8231-07bb-300d2398d3a1.jpg
my-beach-photo.png
IMG_1234.jpg
another-image.webp
```

**Auto-generate the manifest:**
- **Mac/Linux**: Run `./generate-manifest.sh`
- **Windows**: Run `generate-manifest.bat`

These scripts automatically create `manifest.txt` with all images in the folder.

### Method 2: Use Simple Filenames (No Manifest)

If you don't create a manifest.txt file, the carousel will automatically scan for common filename patterns:

- Numbers: `1.jpg`, `2.jpg`, `3.png`, etc.
- Photo: `photo1.jpg`, `photo2.png`, etc.
- Image: `image1.jpg`, `img1.png`, etc.
- Descriptive: `hero.jpg`, `swim1.jpg`, `beach2.png`, etc.

**Supported extensions:** `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`

## Why Use a Manifest?

✅ **Any filenames work** - Use UUIDs, camera names, whatever you have
✅ **Faster loading** - No need to scan for files
✅ **Control order** - Images display in the order you list them
✅ **Easy updates** - Just regenerate the manifest when you add/remove images

## How to Add Images

## Supported Formats

- `.jpg` / `.jpeg`
- `.png`
- `.webp` (recommended for best performance)

## Image Guidelines

### Size Recommendations
- **Landscape images**: 1920x1080px or higher
- **Portrait images**: 1080x1920px or higher
- **Square images**: 1080x1080px or higher

### Best Practices
- **File size**: Keep under 500KB per image for good performance
- **Optimization**: Compress images before uploading (use tools like TinyPNG, ImageOptim)
- **Aspect ratio**: Mixed aspect ratios are supported
- **Resolution**: Use high-resolution images for crisp display on retina screens

## How Images are Displayed

The carousel intelligently handles different image sizes:

### Small Images
- Displayed centered on the gradient background
- Will not be stretched or distorted
- Maintains original aspect ratio
- Background gradient visible around image

### Large Images
- Centered and cropped to fit the hero container
- Excess pixels are cut off
- Image covers entire hero area
- Creates dramatic full-screen effect

## Image Behavior

```
Small image (800x600):
┌─────────────────────────┐
│  [gradient background]  │
│    ┌─────────────┐      │
│    │   image     │      │
│    └─────────────┘      │
│  [gradient background]  │
└─────────────────────────┘

Large image (3000x2000):
┌─────────────────────────┐
│█████████████████████████│ ← Image fills container
│█████████████████████████│   Excess cropped off
│█████████████████████████│   Centered positioning
└─────────────────────────┘
```

## Accessibility

- All carousel images are decorative (empty alt text)
- Carousel has proper ARIA labels
- Keyboard navigation supported (arrow keys)
- Pause/play control available
- Auto-pauses on hover/focus
- Respects `prefers-reduced-motion`

## Carousel Features

- **Auto-rotation**: 5 seconds per slide
- **Manual controls**: Previous/Next buttons
- **Indicators**: Click dots to jump to specific image
- **Pause/Play**: Bottom-right button
- **Keyboard**: Left/Right arrows navigate
- **Responsive**: Adapts to all screen sizes

## Example File Structure

**With manifest.txt (recommended):**
```
hero-photos/
├── manifest.txt                                  ← Lists all images
├── 7bc61e66-07af-8231-07bb-300d2398d3a1.jpg     ← Any filename!
├── IMG_5432.jpg
├── beach-sunrise.png
├── DSC00234.jpg
└── my-favorite-swim.webp
```

**Without manifest.txt:**
```
hero-photos/
├── 1.jpg              ← Simple numbered names
├── 2.jpg
├── photo1.png         ← Or "photo" pattern
├── photo2.jpg
└── swim1.webp         ← Or descriptive names
```

## Creating manifest.txt

### Option 1: Auto-Generate (Easiest!)

**Mac/Linux:**
```bash
cd hero-photos
chmod +x generate-manifest.sh
./generate-manifest.sh
```

**Windows:**
```
cd hero-photos
generate-manifest.bat
```

### Option 2: Manually Create

Create a file named `manifest.txt` and list your images:

```
7bc61e66-07af-8231-07bb-300d2398d3a1.jpg
another-uuid-filename.png
IMG_1234.jpg
beach-photo.webp
```

**Important:** 
- One filename per line
- Include the file extension (.jpg, .png, etc.)
- No folder paths, just the filename
- Images will display in the order listed

## Testing

To test the carousel:
1. Add at least 2-3 images to this directory
2. Open `index.html` in a browser
3. Images should rotate automatically
4. Try the navigation controls

## Notes

- The carousel looks for files named `photo1.jpg` through `photo10.jpg`
- Only existing files will be loaded (missing files are skipped)
- If no images are found, the gradient background displays
- Images load lazily (except first image) for better performance
