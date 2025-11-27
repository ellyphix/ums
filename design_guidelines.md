# Nexus Gym Design Guidelines

## Design Approach

**Hybrid Strategy**: Material Design principles for dashboard consistency + fitness industry visual inspiration (ClassPass, Mindbody, Nike Training Club) for landing pages.

**Rationale**: Administrative dashboards require standardized patterns for rapid learning across roles, while public-facing pages need energetic brand presence.

## Color System

**Brand Colors**:
- Primary Action: `#E63946` (vibrant red) - CTAs, active states, key metrics
- Dark Foundation: `#212121` - text, headers, navigation bars
- Background: `#F9F9F9` - main content areas, card backgrounds
- Pure White: `#FFFFFF` - elevated surfaces, modals, cards

**Semantic Extensions**:
- Success: `#10B981` - attendance confirmed, payment successful
- Warning: `#F59E0B` - membership expiring, pending actions
- Error: `#EF4444` - failed payments, access denied
- Info: `#3B82F6` - informational messages

**Usage Rules**:
- Red accent limited to <10% of interface (buttons, badges, chart highlights)
- Dark gray for all body text, maintaining 7:1 contrast on light backgrounds
- Background gray for main canvas, white for elevated components
- Gradient overlays on hero images: `linear-gradient(135deg, rgba(33,33,33,0.8) 0%, rgba(230,57,70,0.6) 100%)`

## Typography

**Font Stack**:
- Headers: `'Inter', sans-serif` (700, 600) - clean, modern, professional
- Body: `'Inter', sans-serif` (400, 500) - excellent readability at all sizes
- Data/Metrics: `'JetBrains Mono', monospace` - invoice numbers, locker PINs, IDs

**Type Scale**:
- Hero Display: 3.5rem / 4rem (desktop), 2rem (mobile) - landing hero headlines
- Section Headers: 2rem / 2.5rem - dashboard section titles
- Card Titles: 1.25rem / 1.5rem - feature cards, member names
- Body Large: 1.125rem - primary content, form labels
- Body Regular: 1rem - standard text, table cells
- Small/Meta: 0.875rem - timestamps, auxiliary info, badges

## Layout System

**Spacing Primitives**: Tailwind units of `2, 4, 6, 8, 12, 16, 20, 24` for consistent rhythm.

**Grid Structure**:
- Landing Pages: Full-width sections with `max-w-7xl` inner containers
- Dashboards: Fixed sidebar (256px) + fluid content area with `max-w-screen-2xl`
- Cards: 16px padding mobile, 24px desktop
- Section Spacing: py-16 mobile, py-24 desktop

**Responsive Breakpoints**:
- Mobile: < 768px (single column, stacked navigation)
- Tablet: 768px - 1024px (2-column grids, simplified dashboards)
- Desktop: > 1024px (full multi-column layouts, side-by-side panels)

## Component Library

### Navigation
**Public Nav**: Transparent on hero (blur background on scroll), sticky, logo left + links right, red underline on active
**Dashboard Sidebar**: Dark (#212121) fixed left panel, red accent for active route, collapsible on mobile to hamburger menu
**Role Switcher**: Dropdown in top-right with avatar, clearly labeled role badge

### Cards & Surfaces
**Stat Cards**: White background, subtle shadow (`shadow-sm`), red accent bar on left edge, large metric numbers in dark gray
**Member Cards**: Profile photo left, name/status stacked right, action menu top-right corner, hover elevates (`hover:shadow-md`)
**Locker Cards**: Grid layout, status indicator (green=available, red=occupied), PIN display blurred until reveal

### Forms & Inputs
**Input Fields**: Gray border, red focus ring, floating labels, helper text below in small gray
**Buttons Primary**: Red background, white text, rounded-lg, shadow on hover
**Buttons Secondary**: White background, red border/text, transparent hover with light red fill
**Buttons on Hero Images**: Semi-transparent white background with backdrop blur, dark text, no border

### Data Display
**Tables**: Zebra striping (alternating row backgrounds), sticky headers, red highlight on selected row
**Charts**: Chart.js with red primary series, gray secondary, clean grid lines
**Badges**: Rounded-full pills - green (active), yellow (expiring), red (expired), gray (inactive)
**Progress Bars**: Gray background, red fill, rounded, percentage overlay

### Dashboards
**Admin Dashboard**: 4-column stat grid at top, followed by revenue chart (full width), then 2-column split (recent payments + quick actions)
**Coach Dashboard**: Assigned clients table (searchable), attendance quick-mark interface, session notes panel
**Client Dashboard**: Membership card (prominent), assigned locker info, payment history accordion, goals tracker

## Images

**Hero Section (Landing)**:
- Full-width background: Modern gym interior with equipment, people working out in motion blur, energetic atmosphere
- Overlay gradient as specified above
- Three role cards overlaid on hero with semi-transparent backgrounds and blur effect
- Minimum 100vh height on desktop, 80vh mobile

**About/Plans Pages**:
- Gym facility photos showcasing equipment, classes, amenities
- Coach/trainer action shots for team sections
- Clean, high-energy fitness photography with consistent lighting

**Dashboard Avatars**:
- Circular user profile photos (96px dashboard, 40px sidebar)
- Fallback: Initials on colored background based on role (red=admin, blue=coach, green=client)

## Animations

**Micro-interactions Only**:
- Button scale on click: `scale-95` transition
- Card hover elevation: smooth shadow transition (200ms)
- Sidebar expand/collapse: slide animation (300ms ease)
- Loading states: Simple spinner in brand red
- Page transitions: Fade in content (150ms)

**Prohibited**: Scroll-triggered animations, parallax effects, auto-playing carousels

## Role Differentiation

**Visual Cues**:
- Admin: Red accent throughout, full access indicators
- Coach: Blue secondary accent for assigned items
- Client: Green accent for personal progress/goals

**Navigation Customization**:
- Each role sees only relevant menu items
- Dashboard widgets adapt to role permissions
- Consistent header structure across all roles

## Accessibility

- Minimum touch targets: 44x44px
- Form validation: Inline error messages with red icon + descriptive text
- Keyboard navigation: Visible focus states (red outline)
- Screen reader: Semantic HTML, ARIA labels on icon buttons