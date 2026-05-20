# Reelax Assignment

A responsive React JS implementation of the Reelax billing review and order-summary UI from the supplied Figma assignment.

## Tech Stack

- React JS
- Vite
- CSS with explicit design tokens
- Component-based structure

## Project Structure

```text
src/
├── components/
│   ├── billing/
│   ├── common/
│   ├── layout/
│   └── order/
├── data/
├── styles/
├── App.jsx
└── main.jsx
```

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run build
```

## Notes

- The page is decomposed into layout, form, summary, and reusable common components.
- The form, coupon selection, plan upgrade, and coupon input are interactive React state.
- Responsive breakpoints are included for tablet and mobile screens.
