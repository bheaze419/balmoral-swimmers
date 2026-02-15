# Balmoral Swimmers Website - QA Checklist

## Accessibility (WCAG 2.2 AA Compliance)

### Keyboard Navigation
- [x] All interactive elements reachable via Tab key
- [x] Tab order follows visual/logical order
- [x] Skip link present and functional (jumps to main content)
- [x] No keyboard traps
- [x] Focus visible on all interactive elements
- [x] Enter/Space activates buttons and links

### Semantic HTML & Landmarks
- [x] Exactly one H1 per page
- [x] Heading hierarchy logical (no skipping levels)
- [x] Proper landmark structure: header, nav, main, footer
- [x] Lists use ul/ol elements
- [x] Navigation wrapped in <nav> with aria-label

### Forms & Inputs
- [x] All inputs have associated <label> elements
- [x] Required fields marked with * and aria-label
- [x] Error messages use aria-describedby
- [x] Error summary at top with role="alert"
- [x] Error summary links focus correct fields
- [x] aria-invalid="true" set on invalid fields
- [x] Helper text provided for complex fields
- [x] Autocomplete attributes used where appropriate

### Color & Contrast
- [x] Text contrast meets AA (4.5:1 for normal, 3:1 for large)
- [x] UI component contrast meets AA (3:1)
- [x] Color not sole means of conveying information
- [x] Focus indicators have sufficient contrast
- [x] Error states use text + color + icon where possible

### Images & Media
- [x] Decorative icons use aria-hidden="true"
- [x] Map iframe has descriptive title attribute
- [x] No images requiring alt text (all decorative emojis)

### Motion & Animation
- [x] Respects prefers-reduced-motion query
- [x] Animations disabled when user requests reduced motion
- [x] No auto-playing content

### ARIA Usage
- [x] ARIA used minimally and correctly
- [x] aria-current="page" on current navigation item
- [x] aria-labelledby connects sections to headings
- [x] aria-live regions for dynamic content
- [x] No unnecessary ARIA (semantic HTML preferred)
- [x] Carousel uses proper ARIA roles (carousel, tabpanel, tab)

### Hero Carousel Accessibility
- [x] Carousel has aria-label
- [x] Slides use role="tabpanel"
- [x] Indicators use role="tab"
- [x] Previous/Next buttons have aria-label
- [x] Pause/Play button updates aria-label
- [x] Keyboard navigation works (arrow keys)
- [x] Auto-pauses on hover/focus
- [x] Respects prefers-reduced-motion
- [x] Images are decorative (empty alt)

---

## Responsive Design

### Breakpoint Testing
- [x] 360px: No horizontal scroll, content readable
- [x] 640px: Layout adjusts appropriately
- [x] 768px: Two-column grids engage
- [x] 968px: Full desktop layout
- [x] 1440px+: Max-width constrains content, no weird spacing

### Touch Targets
- [x] All interactive elements minimum 44x44px on mobile
- [x] Sufficient spacing between touch targets
- [x] Buttons sized appropriately for touch

### Typography
- [x] Text scales responsively using clamp()
- [x] Line length comfortable (45-75 characters)
- [x] Font sizes readable at all viewport sizes

### Layout
- [x] Grid systems collapse properly
- [x] Navigation remains accessible on mobile
- [x] Forms stack vertically on narrow screens
- [x] Cards reflow appropriately

---

## Performance

### Assets
- [x] Minimal JavaScript (progressive enhancement)
- [x] No heavy external libraries
- [x] System fonts used (no web font downloads)
- [x] No large images

### Loading
- [x] Map uses loading="lazy"
- [x] No render-blocking resources
- [x] CSS organized for critical path

### Best Practices
- [x] Semantic HTML reduces DOM complexity
- [x] CSS variables for efficient updates
- [x] No unnecessary animations/transitions

---

## Content & SEO

### Meta Information
- [x] Unique <title> per page
- [x] Meta description per page
- [x] Proper heading hierarchy
- [x] Descriptive link text (no "click here")

### Structure
- [x] Content organized logically
- [x] One idea per section
- [x] Scannable with headings and white space

---

## Browser Testing

### Modern Browsers (Latest 2 versions)
- [ ] Chrome/Edge
- [ ] Firefox
- [ ] Safari
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

### Screen Reader Testing
- [ ] NVDA (Windows/Firefox)
- [ ] JAWS (Windows/Chrome)
- [ ] VoiceOver (macOS/Safari)
- [ ] VoiceOver (iOS/Safari)
- [ ] TalkBack (Android/Chrome)

---

## Functional Testing

### Navigation
- [x] All internal links work
- [x] Navigation highlights current page
- [x] Logo links to home
- [x] Footer navigation functional

### Forms
- [x] Required field validation works
- [x] Email format validation works
- [x] Error messages clear and helpful
- [x] Error summary appears and links work
- [x] Success message displays
- [x] Mailto link opens correctly with data
- [x] Form resets after successful submission

### Hero Carousel
- [x] Images load from hero-photos directory
- [x] Auto-rotation works (5 second interval)
- [x] Previous/Next buttons navigate slides
- [x] Indicator dots navigate to specific slides
- [x] Pause/Play button toggles autoplay
- [x] Keyboard arrows navigate slides
- [x] Pauses on hover/mouse enter
- [x] Resumes on mouse leave (if was playing)
- [x] Small images centered on gradient background
- [x] Large images cropped and centered
- [x] Graceful fallback if no images (gradient only)
- [x] Carousel pauses when page not visible

### General
- [x] No console errors
- [x] No broken links
- [x] Map loads and displays correctly

---

## Material Design Compliance

### Design Tokens
- [x] Color roles defined and used consistently
- [x] Typography scale applied via classes
- [x] Spacing uses 4px/8px grid
- [x] Shape corners consistent (8/12/16px)
- [x] Elevation levels appropriate

### Components
- [x] Buttons use filled/tonal variants
- [x] Cards have proper elevation
- [x] State layers on interactive elements (hover/focus/pressed)
- [x] Inputs follow Material design patterns

### Visual Consistency
- [x] Coherent color palette throughout
- [x] Typography hierarchy clear
- [x] Spacing rhythm consistent
- [x] Component patterns reused appropriately

---

## User Experience

### Content
- [x] Clear page purposes (H1 communicates intent)
- [x] Primary CTAs obvious
- [x] Microcopy helpful and action-oriented
- [x] Tone appropriate for audience

### Flow
- [x] Logical information architecture
- [x] Easy to find key information (schedule, contact)
- [x] Contact form accessible from multiple pages
- [x] Clear path to join/contact

---

## Notes for Developers

### Design Token Documentation
All design tokens defined in `:root` in styles.css:
- Color roles follow Material Design 3 naming
- Typography uses clamp() for fluid sizing
- Spacing scale: 4/8/12/16/24/32/48/64px
- Shape corners: 8/12/16/28px
- Elevation: 0-4 levels

### Accessibility Features
- Skip link (keyboard users)
- Semantic landmarks (header/nav/main/footer)
- ARIA only where HTML semantics insufficient
- Error summary with focusable links
- Live regions for dynamic content announcements

### Browser Support
- Modern browsers (last 2 versions)
- Graceful degradation for older browsers
- Progressive enhancement approach

### Known Constraints
- Mailto form submission (no backend)
- Map requires internet connection
- Emoji icons (could be replaced with SVG/icon font)

---

## Future Enhancements (Optional)

- [ ] Mobile hamburger menu for small screens
- [ ] Progressive Web App features
- [ ] Dark mode support
- [ ] Backend form submission
- [ ] Photo gallery
- [ ] Member testimonials
- [ ] Event calendar integration
