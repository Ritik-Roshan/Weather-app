# Weather App — Design Notes

This document describes the design approach so you can mirror or extend it in **Adobe XD** (or Figma/Sketch).

## Design goals

- **Clarity** — Weather and forecast are the main focus; search supports them.
- **Atmosphere** — Dark, sky-like gradient and glass-style cards suggest “weather” without clutter.
- **Accessibility** — Sufficient contrast, readable type, and semantic structure.

## Layout (for XD artboards)

1. **Header** (top)
   - Logo + app name on the left.
   - Search bar on the right (or centered on mobile).
   - Max width ~560px for main content; header can be full width.

2. **Main content** (single column, centered)
   - **Current weather card** — Location name, large temperature, condition, then a small grid: humidity, wind, pressure.
   - **7-day forecast** — Rows: day name, icon, condition, high / low.

3. **Empty state**
   - Icon + “Search for a city” + short instruction.

## Colors

- **Background:** Gradient from `#0f172a` → `#1e293b` → `#0f172a` → `#1e3a5f` (dark blue/slate).
- **Cards:** Semi-transparent white (e.g. `rgba(255,255,255,0.1)`), subtle border `rgba(255,255,255,0.15)`.
- **Text:** White `#fff` for primary; `rgba(255,255,255,0.7–0.85)` for secondary.
- **Error:** Red tint, e.g. `rgba(239,68,68,0.2)` background.

## Typography

- **Font:** Outfit (Google Fonts) — 400, 500, 600, 700.
- **Scale:** ~1rem base; location/title ~1.5rem; temperature ~3.5rem; labels smaller, uppercase optional.

## Components to design in XD

- Search bar (rounded pill, icon + input).
- Dropdown list for search suggestions (dark card, list rows).
- Current weather card (location, temp block, description, 3-column details).
- Forecast row (day, icon, description, high/low).
- Loading spinner.
- Error banner with dismiss.

## Responsive

- Single column on all sizes.
- Search bar and cards stack; padding ~1rem mobile, ~1.5rem desktop.
- Max content width ~560px for readability.

You can export assets from XD and align the app’s SCSS (spacing, radii, shadows) with these specs.
