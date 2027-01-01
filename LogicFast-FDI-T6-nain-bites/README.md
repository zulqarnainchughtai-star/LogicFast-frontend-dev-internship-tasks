# Nain Bites — Interactive Menu Filter

A responsive restaurant website enhanced with JavaScript category filtering, developed as part of the LogicFast Front-End Web Development Internship.

## Project Overview

Task 6 introduces JavaScript interactivity to the existing Nain Bites restaurant website. Visitors can filter menu items by category without refreshing the webpage.

## Live Demo & Repository

- **Live Demo:** https://zulqarnainchughtai-star.github.io/LogicFast-FDI-T6-nain-bites/
- **GitHub Repository:** https://github.com/zulqarnainchughtai-star/LogicFast-FDI-T6-nain-bites

## Features

- Responsive restaurant homepage.
- Four interactive category filters: All, Starters, Mains and Desserts.
- Instant filtering without page reloads.
- Active button highlighting.
- JavaScript organized in a separate `js/main.js` file.
- Responsive filter button layout.
- Six menu items with descriptions, images and PKR prices.

## Menu Categories

| Category | Menu Items |
|---|---|
| Starters | Loaded Cheese Fries |
| Mains | Nain Special Pizza, Creamy Alfredo Pasta, Smoky Grilled Steak, Classic Smash Burger |
| Desserts | Chocolate Lava Cake |

## How the Filter Works

1. JavaScript selects all filter buttons and menu cards.
2. Each button and menu card uses a `data-category` attribute.
3. Event listeners detect button clicks.
4. The selected category is compared with each menu card's category.
5. Matching cards remain visible, while other cards are hidden.
6. The active class updates to highlight the selected button.

Selecting All displays all six menu items.

## Technologies Used

- HTML5
- CSS3
- JavaScript

## Project Structure

```text
LogicFast-FDI-T6-nain-bites/
├── css/
│   └── style.css
├── images/
├── js/
│   └── main.js
├── screenshots/
│   ├── filter-all.webp
│   ├── filter-starters.webp
│   ├── filter-mains.webp
│   ├── filter-desserts.webp
│   └── filter-mobile.webp
├── index.html
├── README.md
└── SUBMISSION-NOTE.md
```

## Screenshots

### All Menu Items
![All menu items](screenshots/filter-all.png)

### Starters
![Starters](screenshots/filter-starters.png)

### Mains
![Mains](screenshots/filter-mains.png)

### Desserts
![Desserts](screenshots/filter-desserts.png)

### Mobile View
![Mobile menu filter](screenshots/filter-mobile.png)

## Testing

All four filter buttons were tested twice.

- Correct dishes appear for each category.
- All restores all six dishes.
- Active button highlighting works.
- Repeated clicks work consistently.
- No page reload occurs when filtering.
- Mobile layout remains usable.

## Learning Outcomes

This task provided practical experience with:

- DOM selection.
- JavaScript event listeners.
- HTML data attributes.
- Conditional element visibility.
- Updating CSS classes through JavaScript.
- Separating JavaScript from HTML.

## Internship Information

**Task 6:** JavaScript Basics — Interactive Menu Filter  
**Organization:** LogicFast Front-End Web Development Internship