# 🎨 Library Theme - CSS Quick Reference

## Color Variables & Hex Codes

```css
/* Main Colors */
--library-dark: #1a1a2e;           /* Deep navy background */
--library-deep-blue: #0f3460;      /* Header & sidebar */
--library-accent: #d4af37;          /* Primary gold accent */
--library-gold: #ffd700;            /* Bright gold for gradients */
--library-wood: #5d4037;            /* Book spine brown */
--library-light-bg: #f5f1e8;       /* Light cream (unused in dark theme) */
--library-text-dark: #2c2c2c;      /* Dark text (unused in dark theme) */
--library-text-light: #e8e8e8;     /* Light text on dark */
--library-text-muted: #b8b8c8;     /* Muted text */
```

## CSS Classes Cheat Sheet

### Cards & Containers
```css
.glass-card {}              /* Translucent card with blur */
.library-card {}            /* Similar to glass-card */
.dashboard-card {}          /* Statistics display card */
.book-card {}               /* Book container */
.library-sidebar {}         /* Navigation sidebar */
.library-header {}          /* Top navigation bar */
```

### Buttons
```css
.btn-primary {}             /* Gold gradient button */
.btn-secondary {}           /* Transparent gold border button */
.btn-primary:hover {}       /* Lift + shadow effect */
.btn-secondary:hover {}     /* Background fill on hover */
```

### Text & Typography
```css
.library-header h1 {}       /* Gold gradient title */
.dashboard-card-value {}    /* Large gold stat number */
.badge {}                   /* Status indicator */
.badge-pending {}           /* Orange pending status */
.badge-approved {}          /* Green approved status */
.badge-rejected {}          /* Red rejected status */
```

### Forms
```css
input, textarea, select {}  /* Transparent with gold border */
input:focus {}              /* Gold glow on focus */
input::placeholder {}       /* Muted placeholder text */
```

### Sidebar Items
```css
.sidebar-item {}            /* Navigation item */
.sidebar-item:hover {}      /* Gold background + slide right */
.sidebar-item.active {}     /* Gold border + gradient bg */
```

### Animations
```css
@keyframes shimmer {}       /* Book spine shine (3s) */
@keyframes fadeIn {}        /* Opacity fade (0.5s) */
@keyframes fadeInUp {}      /* Fade + slide up (0.5s) */
@keyframes spin {}          /* Loading spinner (1s) */
```

### Messages & Alerts
```css
.success-message {}         /* Green border, green text */
.error-message {}           /* Red border, red text */
.loading-spinner {}         /* Animated gold border */
```

## Tailwind Custom Classes

### Color Tokens
```tailwind
bg-library-dark             /* #1a1a2e */
bg-library-deep-blue        /* #0f3460 */
text-library-accent         /* #d4af37 */
border-library-accent       /* Gold border */
```

### Background Gradients
```tailwind
bg-library-gradient         /* Main background gradient */
bg-book-spine               /* Book spine gradient */
bg-amber-gradient           /* Amber button gradient */
```

### Shadows
```tailwind
shadow-library              /* Subtle gold glow */
shadow-library-lg           /* Strong gold glow */
shadow-book                 /* 3D book effect */
```

### Animations
```tailwind
animate-shimmer             /* Shine effect */
animate-fade-in             /* Fade in */
animate-fade-in-up          /* Fade in + slide up */
```

## Common CSS Patterns

### Glass Card with Hover
```css
.glass-card {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  transition: all 0.3s ease;
}

.glass-card:hover {
  background: rgba(255, 255, 255, 0.12);
  box-shadow: 0 12px 48px 0 rgba(212, 175, 55, 0.2);
}
```

### Gold Gradient Text
```css
color: #d4af37;
background: linear-gradient(135deg, #d4af37, #ffd700);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
background-clip: text;
```

### Responsive Grid
```css
grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));

/* Mobile */
@media (max-width: 768px) {
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
}
```

## Spacing Scale

```css
/* Padding/Margin */
p-0   → 0px
p-2   → 8px
p-4   → 16px
p-6   → 24px
p-8   → 32px
p-12  → 48px
```

## Border Radius Scale

```css
rounded-lg   → 8px
rounded-xl   → 12px
rounded-2xl  → 16px
rounded-3xl  → 20px
rounded-full → 9999px
```

## Z-Index Values

```css
z-0   → 0
z-10  → 10
z-40  → 40 (navbar sticky)
z-50  → 50 (modals, dropdowns)
```

## Responsive Breakpoints (Tailwind)

```tailwind
sm   → 640px   (tablets)
md   → 768px   (small laptops)
lg   → 1024px  (desktops)
xl   → 1280px  (large desktops)
2xl  → 1536px  (extra large)

Usage: md:grid-cols-3  (3 columns on medium+ screens)
```

## Opacity Scales

```css
Background Transparency
rgba(255, 255, 255, 0.05)  → Very subtle
rgba(255, 255, 255, 0.08)  → Standard card
rgba(255, 255, 255, 0.12)  → Stronger hover
rgba(255, 255, 255, 0.2)   → Visible
```

## Shadow Combinations

```css
/* Standard card shadow */
box-shadow: 0 8px 32px 0 rgba(212, 175, 55, 0.1);

/* Hover shadow */
box-shadow: 0 12px 48px 0 rgba(212, 175, 55, 0.2);

/* Book 3D effect */
box-shadow: 
  inset 2px 2px 5px rgba(0, 0, 0, 0.3),
  4px 8px 20px rgba(0, 0, 0, 0.4),
  0 0 20px rgba(212, 175, 55, 0.2);
```

## Quick Customization

### Change Accent Color Globally
Find and replace in App.css:
- `#d4af37` → your-color
- `#ffd700` → lighter-shade
- `212, 175, 55` → new RGB values

### Make Cards More Opaque
Change in `.glass-card`:
```css
/* From: */
background: rgba(255, 255, 255, 0.08);
/* To: */
background: rgba(255, 255, 255, 0.15);
```

### Speed Up Shimmer Animation
Change in `@keyframes shimmer`:
```css
/* From: */
animation: shimmer 3s infinite;
/* To: */
animation: shimmer 1.5s infinite;
```

### Increase Button Shadow
Change in `.btn-primary`:
```css
/* From: */
box-shadow: 0 4px 15px rgba(212, 175, 55, 0.3);
/* To: */
box-shadow: 0 8px 30px rgba(212, 175, 55, 0.5);
```

## Browser Prefixes Used

```css
-webkit-background-clip    /* Safari/Chrome gradient text */
-webkit-text-fill-color    /* Safari/Chrome gradient text */
backdrop-filter             /* For blur effect (all modern browsers) */
```

## CSS Unit Conversions

```
1rem = 16px (default)
8px = 0.5rem
12px = 0.75rem
16px = 1rem
20px = 1.25rem
24px = 1.5rem
32px = 2rem
48px = 3rem
```

---

**Pro Tips:**
- Use Tailwind classes when possible (faster to write)
- Use CSS classes for complex animations
- Maintain consistent spacing (multiples of 4px or 8px)
- Test hover states on all interactive elements
- Use custom utilities for repeated patterns
