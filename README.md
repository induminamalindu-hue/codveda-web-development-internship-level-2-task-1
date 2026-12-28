# Level 2, Task 1 — Responsive Web Design with Flexbox and Grid

**Program:** Codveda Technologies — Web Development Internship (Level 2: Intermediate)  
**Author:** Kirambage Malindu Vikash Indumina  
**Folder:** `level-2-task-01-flexbox-grid/`

## Overview

**Field Notes** is a responsive editorial journal and visual archive built with semantic HTML5, CSS custom properties, Flexbox, and CSS Grid—without CSS frameworks.

## Layout Architecture

- **Flexbox Flow:** Sticky header bar, responsive mobile drawer toggle, filter toolbar, metadata strips, card action footers, and footer alignment.
- **CSS Grid Structure:** Asymmetric hero section, main archive paired with a sticky sidebar, `auto-fit` / `minmax()` article cards, and a 12-column adaptive photo gallery (`span 7`, `span 5`, `span 4`).
- **Breakpoints:**
  - Desktop: `> 1024px`
  - Tablet: `768px – 1024px` (multi-column spans collapse cleanly)
  - Mobile: `<= 640px` (drawer menu, stacked stats, single-column gallery)

## Project Structure

```text
level-2-task-01-flexbox-grid/
├── index.html
├── styles.css
├── main.js
└── README.md
