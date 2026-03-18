# PHARMORIS Dashboard 

## Overview

This is a frontend dashboard built for the PHARMORIS pharmaceutical platform.  
The main goal was to create a clean, modern and high-trust interface that looks like a real product, not a template.

I focused on keeping the UI minimal, readable and properly structured so that data is easy to understand.

I intentionally kept the color palette minimal to maintain a high-trust, data-focused interface rather than using flashy UI.
---

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Recharts (for charts)
- Framer Motion (for animations)

---

## Features

### Dashboard Layout
- Clean and structured layout
- Sidebar + top navbar
- Proper spacing and alignment

### KPI Cards
- 4 key metrics shown clearly
- Subtle hover and entry animations
- Trend indicators (up/down)

### Charts
- Line chart for cost savings over time
- Bar chart for category comparison
- Pie chart for stock distribution

### Data Table
- Sortable columns
- Status indicators (In Stock, Low, Out)
- Hover effects for better readability
- Responsive scroll for smaller screens

### UX Improvements
- Loading skeletons for better experience
- Smooth transitions and interactions
- Consistent design system

---

## Code Structure

- Components are modular and reusable
- Data is separated into a mock data file
- Types are defined using TypeScript for safety
- No single large file, everything is structured properly

---

## Performance Considerations

- Used dynamic imports for heavy components like charts
- Avoided unnecessary re-renders
- Kept animations smooth and minimal

---

## How to Run

```bash
npm install
npm run dev
```

---

## Deployment

The project is deployed using Vercel.

---

## Author

Akash Kumar