# RentVeloce - Premium Car Rental Website

RentVeloce is a modern, interactive, and responsive Car Rental Website built using HTML5 semantic elements, vanilla CSS (utilizing CSS variables, flexbox, grid layouts, and smooth animations), and native ES6+ JavaScript.

## Folder Structure

```
c:\Users\karth\Downloads\carwebsite/
│
├── index.html            # Main Landing / Home Page
├── style.css             # Global Stylesheet (Light & Dark theme variables)
├── script.js             # Core App logic (Forms, Database, Dynamic Filters, Compare Engine)
│
├── assets/               # Workspace directory for media resources
│   ├── images/
│   │   ├── cars/
│   │   ├── banners/
│   │   ├── customers/
│   │   └── icons/
│   ├── videos/
│   └── fonts/
│
└── pages/                # Multi-page layout files
    ├── cars.html         # Cars Catalogue & Search/Filter Sidebar
    ├── booking.html      # Date-validated Reservation Sheet & Live Calculator
    ├── offers.html       # Promo codes & special packages lists
    ├── about.html        # Corporate Vision & Milestones
    ├── contact.html      # Headquarters info & support message form
    └── faq.html          # Interactive accordions FAQ desk
```

## Features Implemented

1. **Light & Dark Theme Toggle**: Saves user preferences using local storage and applies smooth theme transition colors instantly.
2. **Dynamic Search & Filtration**: Search cars catalog in real-time by model name, category (SUV, Sedan, Electric, Sports, Hatchback, Luxury), price per day slider, fuel type, seating capacity, ratings, and active availability.
3. **Interactive Side-by-Side Compare**: Add up to 3 cars to comparison tray and view specifications side-by-side inside a modal table.
4. **Calculative Booking Engine**: Real-time calculation of daily base rate, taxes (8%), insurance coverage options, long-term (7+ days, 15%) or weekend (2+ days, 10%) discount adjustments, and grand total.
5. **Date Check Validation**: Prevents past dates selection, invalid return times, and zero rental days checkout.
6. **Detailed Image Gallery**: Switch thumbnail views, zoom main image on hover, and launch fullscreen image previews.
7. **Favorites List**: Persistent local storage bookmarking for favorite vehicles.
8. **Toast Notifications**: Interactive sliding status popups for discount copies, favorites actions, errors, and booking successes.
9. **FAQ Accordion & Contact validation**: Sleek CSS max-height transitions for questions and validator checker blocks for the input forms.
10. **Scroll Reveal Animations**: Smooth fade-in, slide-up, and zoom-in classes trigger as elements enter the viewport.
11. **Responsive Viewports**: Extensively configured CSS media-queries scaling navigation, drawers, sidebar filters, grids, and hero columns for mobile, tablet, and widescreen layouts.
