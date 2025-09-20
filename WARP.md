# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a modern, dark-themed events website for Hard Solution, a Slovak events company specializing in hardcore/gabber electronic music events. The site showcases their completed event portfolio, merchandise, photo gallery, and newsletter signup functionality. Features a bilingual system (Slovak/English) with automatic language switching.

## Development Commands

### Running the Website
```bash
# Serve locally with a simple HTTP server (Python)
python -m http.server 8000

# Alternative with Node.js (if http-server is installed globally)
npx http-server -p 8000

# Open directly in browser
start index.html
```

### File Watching and Live Reload
```bash
# Using live-server (install: npm install -g live-server)
live-server --port=8000

# Using browser-sync (install: npm install -g browser-sync)
browser-sync start --server --files "*.html,css/*.css,js/*.js"
```

## Architecture and Structure

### Core Components
- **Single-page application** using vanilla HTML, CSS, and JavaScript
- **Bilingual system** (Slovak/English) with localStorage persistence
- **Mobile-first responsive design** with CSS Grid and Flexbox
- **Dark theme** with custom CSS properties for consistent theming
- **Smooth scroll navigation** with intersection observers for animations
- **Event portfolio showcase** featuring completed Hard Solution events

### Key Files Structure
```
webstranka-template/
├── index.html          # Main HTML structure with bilingual content
├── css/
│   └── style.css       # Complete styling with CSS custom properties and mobile optimization
├── js/
│   └── script.js       # Interactive functionality, animations, and language system
├── images/
│   └── events/         # Event artwork (hardcore-clash.jpg, gabber-solution.jpg, etc.)
├── assets/
│   └── logos/          # Hard Solution logos (white/black versions)
├── videos/
│   ├── hero-background.mp4   # Background video for hero section (main format)
│   ├── hero-background.webm  # Alternative format for better compatibility
│   └── README.md             # Video specifications and instructions
└── WARP.md             # This documentation file
```

### Section Architecture
1. **Header/Navigation**: Fixed navbar with hamburger menu for mobile
2. **Hero Section**: Background video with dark overlay and social media links
3. **Events Section**: Grid layout for event cards with sold-out overlay functionality
4. **Merchandise Section**: Product showcase with hover effects
5. **Gallery Section**: Responsive photo grid with lightbox potential
6. **Newsletter Section**: Email capture with animated form submission
7. **Footer**: Social links and language selector

### CSS Architecture
- **CSS Custom Properties** (CSS Variables) defined in `:root` for theming
- **Mobile-first approach** with responsive breakpoints
- **BEM-like naming** conventions for component classes
- **Intersection Observer API** for scroll-triggered animations

### JavaScript Architecture
- **Event-driven architecture** with DOM content loaded initialization
- **LanguageManager class** for bilingual functionality with localStorage persistence
- **Modular functionality**:
  - Language switching system
  - Mobile navigation toggle
  - Smooth scrolling
  - Navbar scroll effects
  - Newsletter form handling (bilingual)
  - Intersection observer animations
  - Fallback image handling

## Theming and Customization

### Color Scheme (CSS Custom Properties)
- `--bg-primary`: #0a0a0a (Main background)
- `--bg-secondary`: #111111 (Section backgrounds)
- `--bg-tertiary`: #1a1a1a (Card backgrounds)
- `--accent-primary`: #ff0066 (Main accent/brand color)
- `--accent-secondary`: #ff3385 (Secondary accent)

### Content Management
- **Events**: All current events are marked as "VYPREDANÉ" (Sold Out) for past events
- **Real Event Data**: Features actual events like HARDCORE CLASH, GABBER SOLUTION, UNDERGROWTH, GRILL AND KILL
- **Event Images**: Store artwork in `/images/events/` directory
- **Background Video**: Store in `/videos/` directory as `hero-background.mp4` and `.webm`
- **Logos**: Hard Solution logos stored in `/assets/logos/` (SVG white version for dark theme)
- **Merchandise**: Modify `.merch-grid` section
- **Social Media**: Update `@hardsolutionsk` handles throughout

### Current Hard Solution Events Featured:
1. **GRILL AND KILL** (23.08.2025) - FUGA Bratislava
2. **HARD SOLUTION UNDERGROWTH** (11.7.2025) - FUGA Bratislava  
3. **HARDCORE CLASH - East vs West** (13.6.2025) - FUGA Bratislava
4. **GABBER SOLUTION** (7.2.2025) - FUGA Bratislava
5. **HELL-O-WEEN NIGHT** (2.11.2024) - WAX2 Bratislava

## Development Guidelines

### Adding New Events
Events follow this structure in the HTML (with bilingual support):
```html
<div class="event-card [sold-out]">
    <div class="event-image">
        <img src="images/events/event-name.jpg" alt="Event Name">
        [<div class="sold-out-overlay" data-sk="USKUTOČNENÝ" data-en="COMPLETED">USKUTOČNENÝ</div>]
    </div>
    <div class="event-info">
        <h3>EVENT NAME</h3>
        <p class="event-subtitle">Subtitle (optional)</p>
        <p class="event-date">DD.MM.YYYY</p>
        <p class="event-venue">Venue, City</p>
        <p class="event-artists">Artist lineup</p>
        <p class="event-features" data-sk="Slovak text" data-en="English text">Features</p>
        <div class="event-price">Price (optional)</div>
        [<button class="btn btn-primary" data-sk="Slovak text" data-en="English text">Button</button>]
    </div>
</div>
```

### Bilingual System
- All text elements support `data-sk` and `data-en` attributes
- Language preference stored in localStorage as 'preferred-language'
- LanguageManager class handles all language switching
- Newsletter form includes bilingual placeholders and button states

### Image Management
- The site includes error handling for missing images with SVG placeholders
- Add actual images to `/images/` directory
- Maintain aspect ratios: events (2:1), merchandise (1:1), gallery (varies)

### Video Management
- **Background Video**: Hero section supports background video with fallback to gradient
- **Video Files**: Store as `hero-background.mp4` (main) and `hero-background.webm` (fallback) in `/videos/` directory
- **Specifications**: 1920x1080 minimum, 16:9 aspect ratio, 10-30 seconds, max 5-10MB
- **Features**: Auto-play, muted, looping, with dark overlay for text readability
- **Fallback**: Displays dark gradient background if video files are missing

### Language and Localization
- Currently supports Slovak (SK) language
- Social media handles are hardcoded as `@hardsolutionsk`
- Language toggle functionality exists but needs implementation

## Browser Compatibility
- Modern browsers with CSS Grid and Flexbox support
- ES6+ JavaScript features (arrow functions, const/let)
- Intersection Observer API for animations