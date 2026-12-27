# Nain Bites – Task 3: Layout with Flexbox & CSS Grid

## Project Overview

Nain Bites is a fictional restaurant website developed as part of the **LogicFast Front-End Web Development Internship – Task 3**.

The purpose of this task was to improve the website layout using CSS Grid and Flexbox. The main focus was to create an organized menu section with properly aligned food cards and a consistent navigation layout.

## Task Objectives

The main requirements of Task 3 were:

- Create at least six fictional restaurant menu items.
- Display each item's name, short description, and price in PKR.
- Use CSS Grid to arrange menu cards in three columns on desktop screens.
- Use Flexbox inside each card to organize its content.
- Keep menu prices aligned at the bottom of their respective cards.
- Use Flexbox to align the restaurant logo and navigation links.
- Avoid fixed pixel heights on menu cards.

## What We Implemented

### 1. Website Structure
- Created a semantic HTML structure using header, nav, main, section, article, and footer elements.
- Added Home, About, Menu, and Opening Hours sections.
- Added six fictional restaurant menu items.

### 2. Navigation with Flexbox
- Positioned the restaurant logo and name on the left.
- Aligned navigation links on the right.
- Added spacing and hover effects to navigation links.
- Kept the navigation in normal page flow rather than making it sticky.

### 3. Menu Layout with CSS Grid
- Created a three-column menu layout for desktop screens.
- Used equal-width columns.
- Added consistent spacing between menu cards.

### 4. Menu Cards with Flexbox
- Used Flexbox to arrange card content vertically.
- Organized food images, item names, descriptions, and prices.
- Used `margin-top: auto` to push prices towards the bottom of each card.
- Avoided fixed pixel heights on menu cards.

### 5. Image Optimization
- Optimized the restaurant logo and food images to reduce file sizes.
- Used WebP images to improve loading performance.
- Used `object-fit: cover` to display food images neatly.

### 6. Additional Styling
- Added borders and rounded corners to menu cards.
- Styled the opening hours list with individual bottom borders.
- Added consistent spacing and typography.
- Retained basic mobile styling for smaller screens.

## Changes from Task 2 to Task 3

Task 2 focused mainly on establishing the website's visual identity and design system. Task 3 built upon that foundation by introducing more structured layouts and improved content alignment.

| Task 2 | Task 3 |
|---|---|
| Basic semantic page structure | Improved structure with six menu cards |
| Colour and typography system | Refined restaurant colour scheme |
| Basic header and navigation styling | Flexbox-based navigation layout |
| Basic menu section | Three-column CSS Grid layout |
| No individual card layout | Individual cards styled with Flexbox |
| Basic content presentation | Improved price and content alignment |
| Initial image assets | Optimized WebP images |

## Design System

The website uses a warm, natural colour palette suitable for a restaurant brand.

| Colour | Hex Code | Usage |
|---|---|---|
| Primary – Dark Brown | `#6B3410` | Header, hero section, footer and main text |
| Accent – Burnt Orange | `#B94F0A` | Buttons, borders and highlights |
| Neutral – Warm Cream | `#FFF5EB` | Main background and light surfaces |

### Typography

- Font family: Arial, Helvetica, sans-serif
- Main heading: 48px
- Section headings: 32px
- Body text: 16px
- Navigation text: 15px

### Spacing

- Small spacing: 10px
- Medium spacing: 20px
- Large spacing: 40px
- Section padding: 50px

All these values are managed through CSS custom properties in the `:root` selector.

## Technologies Used

- HTML5
- CSS3
- CSS Flexbox
- CSS Grid
- Git and GitHub
- WebP image format

## Project Structure

```text
nain-bites/
│
├── index.html
│
├── css/
│   └── style.css
│
├── images/
│   ├── logo.webp
│   │
│   └── menu/
│       ├── pizza.webp
│       ├── pasta.webp
│       ├── steak.webp
│       ├── burger.webp
│       ├── fries.webp
│       └── dessert.webp
│
├── screenshots/
│   └── Task 3.png
│
├── README.md
│
└── SUBMISSION_NOTE.md
```

## Learning Outcomes

Through this task, I gained practical experience in:

- Building layouts using CSS Grid.
- Using Flexbox for navigation and card content.
- Aligning elements consistently across multiple cards.
- Understanding how flexible layouts handle different content lengths.
- Optimizing images for better website performance.
- Maintaining a consistent design system while improving a project.

## Internship Information

**Program:** LogicFast Front-End Web Development Internship  
**Task:** Task 3 – Layout with Flexbox & CSS Grid  
**Project:** Nain Bites  
**Repository:** [Nain Bites – Task 3](https://github.com/zulqarnainchughtai-star/LogicFast-FDI-T3-nain-bites)

---

*This project is part of my ongoing journey in learning and practicing front-end web development.*