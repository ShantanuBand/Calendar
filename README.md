# Wall Calendar — Interactive React Component

A polished, interactive wall calendar component built with React, closely inspired by the physical wall calendar aesthetic from the design brief.

![Calendar Preview](preview.png)

## Features

- **Wall Calendar Aesthetic** — Spiral binding, large hero image panel with a decorative SVG illustration that changes each month, and a blue chevron label matching the reference design.
- **Day Range Selector** — Click a start date, then an end date. All days in between highlight in blue. Clear visual states for start (blue pill), end (darker blue pill), and in-range (light blue fill).
- **Integrated Notes** — Notes panel styled like lined paper on the left side. Add notes attached to a date/range or as general memos. Notes persist via `localStorage`. Dot indicators appear on day cells that have notes.
- **Holiday Markers** — Indian + universal holidays are pre-marked (red text + dot). Hover for the holiday name.
- **Month Navigation** — Prev/next arrows with a smooth slide animation.
- **Dark Mode** — Toggle between light and dark themes.
- **Fully Responsive** — Desktop: two-column layout (notes left, grid right). Mobile (≤560px): stacks vertically (hero → notes → grid).

## Tech Stack

- React 18 (Create React App)
- CSS (no CSS-in-JS, no Tailwind — hand-crafted stylesheet)
- Google Fonts: Oswald + Source Sans 3
- `localStorage` for notes persistence

## Project Structure

```
src/
  components/
    Calendar.jsx      # Root component, layout, navigation
    HeroPanel.jsx     # Top image panel with SVG illustrations
    DateCell.jsx      # Individual day cell
    NotesPanel.jsx    # Notes input + display
  hooks/
    useCalendar.js    # All state: range selection, notes, navigation
  utils/
    dateUtils.js      # Pure date helpers, holidays map
  styles/
    calendar.css      # All styles
  index.js            # Entry point
public/
  index.html
```

## Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Install & Run

```bash
npm install
npm start
```

Opens at [http://localhost:3000](http://localhost:3000).

### Build for Production

```bash
npm run build
```

Output in `build/` — ready to deploy on Vercel, Netlify, or GitHub Pages.

### Deploy to Vercel (one command)

```bash
npx vercel
```

## Design Decisions

- **Calendar starts Monday** — matching the reference image (MON → SUN columns), not the US-standard Sunday start.
- **Oswald font** for month names and headers — gives the bold, editorial print feel of a real wall calendar.
- **SVG scene illustrations** — each month gets a unique illustration (mountains, ocean, winter, etc.) instead of a static photo, keeping the bundle zero-asset.
- **CSS-only animations** — slide-in on month change using `@keyframes`, no animation library needed.
- **No external state library** — all state lives in `useCalendar` hook with plain `useState`/`useCallback`.
