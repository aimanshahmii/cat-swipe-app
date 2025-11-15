# Design Guidelines: Paws & Preferences Cat Swiping App

## Design Approach

**Reference-Based: Tinder/Dating App Pattern**
This app draws inspiration from Tinder's swipeable card interface, adapted with a playful, cat-themed personality. The focus is on immediate visual impact, smooth gestural interactions, and delightful micro-moments.

**Key Design Principles:**
- Image-first: Cat photos dominate the interface
- Gestural fluidity: Smooth, physics-based card animations
- Minimal UI chrome: Let the cats shine
- Playful personality: Lighthearted, fun aesthetic without being childish

---

## Typography

**Primary Font:** Poppins (Google Fonts) - friendly, rounded, modern
- App Title/Branding: 700 weight, 32px
- Card Counter: 600 weight, 14px
- Summary Headings: 600 weight, 24px
- Button Text: 600 weight, 16px
- Body/Instructions: 400 weight, 14px

**Hierarchy:** Minimal text overall - the interface is primarily visual. Text serves functional purposes (counts, labels) rather than content.

---

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, and 8 for consistency
- Component padding: p-4, p-6
- Button spacing: gap-4
- Section margins: mb-6, mb-8
- Card container: p-4

**Mobile-First Structure:**
- Single-column centered layout
- Maximum content width: 480px on desktop
- Full viewport height utilization
- Fixed position controls at bottom

---

## Component Library

### 1. Header
- Centered app title with paw emoji decoration
- Card counter (e.g., "3 / 15") positioned top-right
- Minimal height, semi-transparent background when cards visible

### 2. Card Stack
- Centered card container taking majority of viewport
- Card dimensions: 90vw max-width, 65vh height on mobile; 380px × 520px on desktop
- Rounded corners (24px border-radius)
- Prominent shadow for depth (0 20px 40px rgba(0,0,0,0.15))
- Image fills entire card with object-fit: cover
- Stack shows subtle hint of next card behind (slight scale and offset)

### 3. Swipe Controls
- Fixed bottom position with generous safe-area padding
- Two large circular buttons (80px diameter on mobile, 70px on desktop)
- Dislike (left): X icon, positioned left of center
- Like (right): Heart icon, positioned right of center
- Buttons have backdrop blur effect and semi-transparent backgrounds
- Icons are bold, easily recognizable (use Heroicons)
- Spacing between buttons: gap-6

### 4. Summary Screen
- Hero section with celebration icon and liked count
- Large, friendly heading: "You loved X cats!"
- Gallery grid of liked cats below
  - 2 columns on mobile (grid-cols-2)
  - 3 columns on tablet/desktop (md:grid-cols-3)
  - gap-4 between images
- Each gallery image: square aspect ratio, rounded corners (12px), subtle hover scale
- "Start Over" button at bottom: full-width on mobile, centered fixed-width on desktop

### 5. Empty/Loading States
- Simple centered loading indicator when fetching cats
- "No more cats!" message when stack depleted before showing summary

---

## Animations

**Card Swipe:**
- Rotation and translation during drag (subtle tilt matching swipe direction)
- Velocity-based throw animation on release
- Exit animations: fly off-screen with rotation (left for dislike, right for like)
- Duration: 300-400ms with ease-out timing

**Like/Dislike Indicators:**
- Show "LIKE" or "NOPE" overlay on card during swipe threshold
- Fade in based on swipe distance
- Position in top corners of card

**Summary Entry:**
- Staggered fade-up animation for gallery images
- 50ms delay between each image appearing

**Button Interactions:**
- Scale down on press (transform: scale(0.95))
- Subtle pulse animation on like button to encourage interaction

---

## Images

**Cat Images:** 15 images fetched from Cataas API
- Display as card backgrounds filling entire card area
- Ensure images cover full card without distortion (object-fit: cover, object-position: center)
- No hero image needed - the card stack IS the hero element

**Summary Gallery:** 
- Display all liked cat images in responsive grid
- Maintain aspect ratio, add subtle border/shadow for definition

---

## Accessibility

- Ensure sufficient touch target size (min 48px × 48px) for all interactive elements
- Buttons maintain readable contrast against any background via backdrop blur and semi-transparent fills
- Keyboard navigation: arrow keys can trigger like/dislike actions
- Screen reader labels for all icon buttons
- Focus visible states for keyboard users

---

**Overall Aesthetic:** Clean, modern, playful. Bright interface with emphasis on cat imagery. Similar to dating apps but with whimsical cat-loving personality. Mobile-optimized first, gracefully scaling to desktop.