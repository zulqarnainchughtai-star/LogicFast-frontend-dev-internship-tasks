# Task 6 — JavaScript Basics: Interactive Menu Filter

**Project:** Nain Bites  
**Internship:** LogicFast Front-End Web Development

## Overview
Added an interactive category filter to the Nain Bites restaurant menu using JavaScript. Visitors can filter dishes without reloading the webpage.

## Features Implemented
- Four category buttons: All, Starters, Mains and Desserts.
- Added `data-category` attributes to menu cards.
- Implemented filtering using JavaScript event listeners.
- Highlighted the active filter button.
- Organized JavaScript in a separate `js/main.js` file.
- Maintained the existing responsive website design.

## How It Works
JavaScript selects the filter buttons and menu cards. When a visitor clicks a button, the script reads its selected category and compares it with each card's category. Matching cards remain visible, while the others are hidden. The active class is updated to highlight the selected button.

## Testing
All four filter buttons were tested twice. Repeated clicks, switching between categories, returning to All and page refresh behaviour were checked. All filters worked correctly without reloading the page.

## Technologies Used
- HTML5
- CSS3
- JavaScript

## Conclusion
This task provided practical experience with DOM selection, event listeners, data attributes, conditional element visibility and interactive user interface development.