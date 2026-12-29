# Task 4 — Responsive Design: Mobile First

## Project
**Nain Bites — Restaurant Website**

## Task Objective
Make the existing Nain Bites website responsive using a mobile-first CSS approach. The layout should adapt to mobile, tablet, and desktop screens while remaining readable and easy to use.

## Work Completed

1. **Mobile-first CSS:** Set the default styles for mobile screens and used media queries to enhance the layout for larger screens.
2. **Responsive breakpoints:** Added tablet and desktop breakpoints.
3. **Navigation:** Changed the navigation layout to stack vertically on smaller screens and align horizontally on larger screens.
4. **Menu grid:** Adjusted the menu layout to display one column on mobile, two columns on tablet, and three columns on desktop.
5. **Hero section:** Used responsive heading sizes and maintained a minimum button height of 44px for comfortable tapping.
6. **Spacing and typography:** Adjusted spacing and text sizes across different screen widths.
7. **Overflow prevention:** Checked the layout at 360px to ensure that horizontal scrolling and overlapping elements were avoided.

## Breakpoints Used

| Screen | CSS breakpoint | Layout |
|---|---|---|
| Mobile | Default styles (below 481px) | 1 menu column |
| Tablet | `min-width: 481px` | 2 menu columns |
| Desktop | `min-width: 769px` | 3 menu columns |

## Testing

The website was checked at the following viewport widths:

- Mobile: 360px
- Tablet: 768px
- Desktop: 1366px

## Screenshots

Responsive screenshots are included in the `screenshots/` folder.

## Technologies Used

- HTML5
- CSS3
- CSS Grid
- Flexbox
- CSS Media Queries

**Result:** The Nain Bites website now uses a mobile-first responsive layout that adapts to different screen sizes.