---
name: booster-design-system
description: The "Bold & Human" design system skill (Linear structure + Uber typography + ManyChat soul).
---
# Booster Design System

This skill encapsulates the **"Bold & Human"** design aesthetic established for the Booster project. Use this skill when the user requests work related to the "Booster" style or "Bold & Human" interface.

## Core Philosophy

1. **Linear Structure**: Clean layouts, bento grids, sticky navbars, keyboard-centric feel.
2. **Uber Typography**: High contrast, Stark White (`#FFFFFF`) backgrounds, Massive Black (`#111827`) headings, `Inter` font.
3. **ManyChat Soul**: **Hot Pink (`#d946ef`)** primary actions, **Pill Shapes** (`rounded-full`), and human-centric copy.
4. **Tennders Function**: Functional data cards, secondary blue accents for logistics.

---

## Design Tokens

### Colors

| Token | Value | Usage |
| :--- | :--- | :--- |
| `primary` / `bg-accent-pink` | `#d946ef` | **Main Call-to-Action Buttons**, Highlights |
| `background` / `bg-white` | `#FFFFFF` | Main Page Backgrounds |
| `surface` / `bg-gray-50` | `#F9FAFB` | Card Backgrounds, Secondary Areas |
| `text-primary` / `text-rich-black` | `#111827` | Headings, Main Copy |
| `text-secondary` / `text-charcoal` | `#374151` | Body Text |
| `accent-blue` | `#3b82f6` | Secondary Links, Info States |
| `accent-lime` | `#84cc16` | Success States, Badges |

### Typography

* **Font**: `Inter` (sans-serif).
* **Headings**: `font-[900]` or `font-extrabold` (800). **Tracking Tighter (`-0.05em`)**.
* **Body**: `font-medium` (500).

### Shapes

* **Buttons**: `rounded-full` (Pills). **NO standard rounded corners for buttons**.
* **Cards**: `rounded-3xl` (Large curvature).

---

## Component Rules

### 1. Navbar

* **Sticky**: Always sticky at top.
* **Glass**: `backdrop-blur-md bg-white/80`.
* **Border**: Thin `border-b border-gray-100`.
* **CTA**: Pill-shaped "Get Started" button in **Pink**.

### 2. Hero Section

* **Typography**: H1 must be `text-6xl` to `text-8xl` (Massive).
* **Underlines**: Use floating SVG underlines for emphasis (Pink/Blue).
* **Layout**: Split text (left) and visual (right).

### 3. Bento Grid

* **Container**: `grid-cols-3` typically.
* **Cards**: Mix of White (shadow) and Gray-50 (flat) cards.
* **Icons**: Lucide icons in rounded squares.

---

## Usage Instructions

When implementing new features for Booster:

1. **Always** use `rounded-full` for buttons.
2. **Always** use `#d946ef` (Pink) for the primary conversion action.
3. **Never** use pure black (`#000000`); use `#111827` (`gray-900`) for text.
4. Keep backgrounds strictly White (`#FFFFFF`) or very light gray (`#F9FAFB`).
