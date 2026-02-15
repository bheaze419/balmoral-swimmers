# Hero Photos Directory

This directory contains images for the hero carousel on the home page.

## How to Add Images

1. Place your images in this directory (`hero-photos/`)
2. Name them `photo1.jpg`, `photo2.jpg`, `photo3.jpg`, etc.
3. The carousel will automatically detect and display them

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

```
hero-photos/
├── photo1.jpg          ← Beach sunrise
├── photo2.jpg          ← Group swim
├── photo3.jpg          ← Ocean waves
├── photo4.jpg          ← Swimmers in water
└── photo5.jpg          ← Balmoral Beach aerial
```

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
