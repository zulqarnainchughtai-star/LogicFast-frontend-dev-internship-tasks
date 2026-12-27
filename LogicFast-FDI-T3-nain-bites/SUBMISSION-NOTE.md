# Task 3 Submission Note — Nain Bites

## 1. Task Overview

**Task 3: Layout with Flexbox & Grid — Menu Cards**

The goal of this task was to create a clean and organized restaurant menu layout using CSS Grid and Flexbox.

I updated my existing Nain Bites restaurant website by adding six fictional menu items, arranging them in a responsive grid, and using Flexbox to keep the prices aligned at the bottom of each card.

I also improved the existing page structure, styling, navigation, and images based on what I learned and the feedback received in Tasks 1 and 2.

## 2. Requirements and Implementation

### A. Six Menu Cards

I created six fictional restaurant menu items. Each card contains:

- Dish name
- Short description
- Price in Pakistani Rupees (PKR)
- Food image

The menu includes:

1. Nain Special Pizza — Rs. 1,450
2. Creamy Alfredo Pasta — Rs. 1,100
3. Smoky Grilled Steak — Rs. 1,850
4. Classic Smash Burger — Rs. 950
5. Loaded Cheese Fries — Rs. 650
6. Chocolate Lava Cake — Rs. 750

Each item is placed inside its own semantic HTML article element.

### B. CSS Grid for the Menu Layout

I used **CSS Grid** on the menu container to arrange the cards into three equal columns on desktop screens.

The main purpose of Grid here is to manage the overall two-dimensional layout. It keeps the cards organized in rows and columns and automatically places additional cards in the next available grid position.

This also means that adding another menu item does not require manually adjusting the existing layout.

### C. Flexbox Inside Each Card

I used **Flexbox** inside each menu card to control its internal layout.

The card uses a vertical flex direction, while the content area is also arranged with Flexbox. The price section uses `margin-top: auto` to stay at the bottom of the available card content.

This keeps prices aligned even when descriptions have different lengths.

I avoided fixed pixel heights on the cards so their content can determine their height naturally.

### D. Flexbox for Navigation

I used **Flexbox** in the website header to position the restaurant branding on the left and the navigation links on the right.

I also used Flexbox to align the logo and restaurant name within the branding section and to maintain consistent spacing between navigation links.

This creates a clean and balanced header layout.

### E. No Fixed Card Heights

I did not assign fixed pixel heights to the menu cards.

Instead, Flexbox handles the internal arrangement, allowing each card to accommodate its content naturally while keeping the price at the bottom.

This makes the layout easier to maintain when descriptions or menu items change.

## 3. Grid vs Flexbox — Where and Why?

| Technology | Where I Used It | Why I Used It |
|---|---|---|
| CSS Grid | Menu card container | To arrange menu cards into three desktop columns and manage rows and columns automatically. |
| Flexbox | Inside each menu card | To arrange card content vertically and push the price to the bottom. |
| Flexbox | Website header | To place branding on the left and navigation links on the right. |
| Flexbox | Branding and navigation lists | To align items and maintain consistent spacing. |

**In short:** Grid manages the overall menu layout, while Flexbox manages the alignment of elements inside individual components.

## 4. Additional Improvements

Along with the required Grid and Flexbox implementation, I made several improvements to the website:

- Improved the overall visual consistency with a warm restaurant-inspired colour palette.
- Added individual food images for all six menu items.
- Optimized images and converted them to WebP format to reduce file sizes and improve loading performance.
- Adjusted food image dimensions so they fit neatly inside the cards.
- Improved the spacing, borders, and overall appearance of the menu cards.
- Styled the opening hours list with consistent spacing and separators.
- Improved the hero section's call-to-action link.
- Added basic mobile layout adjustments for smaller screens.
- Kept the HTML semantic and the CSS organized using reusable variables.
- Used consistent typography, spacing, and colours throughout the website.

## 5. Improvements Based on Task 1 and Task 2 Feedback

I also considered the feedback from my previous internship tasks and applied relevant improvements.

### Task 1 — Project Setup & Semantic Page Structure

- Improved the semantic organization of the page using appropriate HTML elements.
- Kept the main content organized into meaningful sections.
- Maintained a single main page heading (`h1`).
- Kept the stylesheet in a separate CSS file.
- Organized images into the project's image folders.

**Task 1 Repository:**  
https://github.com/zulqarnainchughtai-star/LogicFast-FDI-T1-nain-bites

### Task 2 — Design System: Colours, Fonts & Spacing

- Improved consistency in the colour palette.
- Used CSS custom properties in `:root` for colours, typography, and spacing.
- Maintained a consistent font family and type scale.
- Improved spacing between sections and elements.
- Removed unnecessary duplication and kept the page structure organized.
- Improved colour contrast and visual readability.

**Task 2 Repository:**  
https://github.com/zulqarnainchughtai-star/LogicFast-FDI-T2-nain-bites

## 6. Colour Palette and Typography

I selected a warm brown, orange, and cream palette to give the restaurant website a welcoming appearance.

| Purpose | Colour | Hex Code |
|---|---|---|
| Primary | Dark Brown | `#6B3410` |
| Accent | Burnt Orange | `#B94F0A` |
| Neutral | Warm Cream | `#FFF5EB` |

**Typography:** Arial, Helvetica, sans-serif

I also used CSS variables for consistent font sizes and spacing values, making the design easier to maintain and update.

## 7. Technologies Used

- HTML5
- CSS3
- CSS Grid
- CSS Flexbox
- CSS Custom Properties
- WebP Images
- Git and GitHub

## 8. Learning Outcomes

Through this task, I improved my understanding of:

- The difference between CSS Grid and Flexbox.
- When to use Grid for overall layouts and Flexbox for component alignment.
- Building reusable and maintainable card layouts.
- Aligning elements consistently despite different content lengths.
- Creating layouts that can accommodate additional items without manual adjustments.
- Improving visual consistency and image optimization.
- Applying feedback from previous tasks to improve an existing project.

## 9. Project Repository

**Task 3 — Nain Bites:**  
https://github.com/zulqarnainchughtai-star/LogicFast-FDI-T3-nain-bites

**Previous Tasks:**
- Task 1: https://github.com/zulqarnainchughtai-star/LogicFast-FDI-T1-nain-bites
- Task 2: https://github.com/zulqarnainchughtai-star/LogicFast-FDI-T2-nain-bites

## 10. Conclusion

This task helped me understand how CSS Grid and Flexbox work together to create organized, flexible, and maintainable website layouts.

Rather than relying on fixed heights or manually adjusting margins, I used the appropriate layout tools to handle card positioning and content alignment.

I also used this opportunity to improve the existing Nain Bites website and address lessons from my previous tasks.

**The result is a more polished and maintainable restaurant website that meets the main requirements of Task 3.**