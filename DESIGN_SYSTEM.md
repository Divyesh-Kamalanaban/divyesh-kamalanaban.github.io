# Material Design 3 Design System Specification

**Product:** Divyesh K — AI Engineering & Software Portfolio  
**Design Authority:** [Google Material Design 3](https://m3.material.io/)  
**Version:** 1.0  
**Implementation:** React 19 + TypeScript + Vite 6 + Tailwind CSS 4 Token Layer  

---

## 1. Executive Design Principles

This portfolio is engineered strictly to Google Material Design 3 guidelines. It is not merely an assemblage of Material components; the entire digital product behaves as a native Material experience.

### 1.1 Core Tenets
1. **Typography before decoration:** Visual hierarchy is commanded by the M3 typescale (`display-large`, `headline-large`, etc.) using `Roboto Flex`, rather than arbitrary badges, glowing borders, or 3D gimmicks.
2. **Surface before shadow:** Elevation is communicated predominantly through Material tonal surfaces (`surface-container-lowest` through `surface-container-highest`). Shadows are soft, physically grounded, and secondary.
3. **Semantic color before arbitrary color:** All components consume semantic M3 token roles. No ad-hoc hex values (`#ff0088`), glassmorphism, or neon gradients are permitted.
4. **Components before custom widgets:** Any interaction that aligns with a standard M3 component pattern strictly adheres to that component's interaction model, state layers, and token mappings.
5. **Motion communicates:** Motion conveys continuity, spatial hierarchy, and state changes via M3 easing curves (`emphasized`, `standard`), with complete support for `prefers-reduced-motion`.
6. **Visuality without clutter:** Visual richness emerges from spatial density, shape scales, tonal surfaces, and crisp Google Material Symbols Rounded iconography.

---

## 2. Color System & Semantic Roles

The portfolio uses an expressive M3 HCT (Hue, Chroma, Tone) palette featuring a deep Indigo primary, warm Secondary slate, energetic Amber tertiary, and high-fidelity tonal surface ramps.

### 2.1 Semantic Token Layer

| Token Role | Light Mode Value | Dark Mode Value | Semantic Purpose |
|---|---|---|---|
| `primary` | `#005BC0` | `#A8C7FA` | Primary call to actions, prominent interactive elements |
| `on-primary` | `#FFFFFF` | `#003063` | Text/icons on `primary` |
| `primary-container` | `#D8E2FF` | `#00458E` | High-emphasis containers, active badges |
| `on-primary-container` | `#001A41` | `#D8E2FF` | Text/icons on `primary-container` |
| `secondary` | `#575E71` | `#BEC6DC` | Supporting actions, category chips |
| `secondary-container` | `#DBE2F9` | `#3F4759` | Selected chip surfaces, active navigation items |
| `on-secondary-container`| `#141B2C` | `#DBE2F9` | Text/icons on `secondary-container` |
| `tertiary` | `#715573` | `#DEBCDF` | Research badges, writing accents, analytical highlights |
| `tertiary-container` | `#FBD7FC` | `#583E5B` | Editorial accents, code block headers |
| `on-tertiary-container` | `#29132D` | `#FBD7FC` | Text/icons on `tertiary-container` |
| `surface` | `#FEF7FF` | `#141218` | Base window background |
| `surface-dim` | `#DED8E1` | `#141218` | Dimmed surface under modals or sheets |
| `surface-bright` | `#FEF7FF` | `#3B383E` | Elevated surface highlight |
| `surface-container-lowest` | `#FFFFFF` | `#0F0D13` | Deepest surface level (e.g. code snippets) |
| `surface-container-low` | `#F8F2FA` | `#1D1B20` | Secondary grouping backgrounds, list rows |
| `surface-container` | `#F3EDF7` | `#211F26` | Standard cards, top app bar on scroll, navigation bars |
| `surface-container-high` | `#EDE7F1` | `#2B2930` | Interactive card hover state, dialog background |
| `surface-container-highest`| `#E7E1EB`| `#36343B` | Elevated cards, search bars, inputs |
| `on-surface` | `#1D1B20` | `#E6E1E5` | High-emphasis body text and headings |
| `on-surface-variant` | `#49454E` | `#CAC4D0` | Medium-emphasis secondary text, metadata |
| `outline` | `#7A757F` | `#948F99` | Component borders (outlined cards, text fields) |
| `outline-variant` | `#CAC4D0` | `#49454E` | Subtle dividers and structural separator lines |

---

## 3. Typography System

The typography strictly adheres to the **Material Design 3 Typescale**, powered by the variable font `Roboto Flex` and `Roboto Mono`.

### 3.1 Typescale Hierarchy

| Role | Font Family | Size | Weight | Tracking | Line Height | Intended Usage |
|---|---|---|---|---|---|---|
| `display-large` | Roboto Flex | 57px (3.56rem) | 400 Regular / 700 Bold | -0.25px | 64px | Hero headline "DIVYESH K" |
| `display-medium` | Roboto Flex | 45px (2.81rem) | 400 Regular | 0px | 52px | Hero sub-heading |
| `display-small` | Roboto Flex | 36px (2.25rem) | 400 Regular | 0px | 44px | Section titles ("SELECTED WORK") |
| `headline-large` | Roboto Flex | 32px (2.00rem) | 400 Regular | 0px | 40px | Project & article titles |
| `headline-medium` | Roboto Flex | 28px (1.75rem) | 400 Regular | 0px | 36px | Sub-section headings |
| `headline-small` | Roboto Flex | 24px (1.50rem) | 400 Regular | 0px | 32px | Card headings, dialog titles |
| `title-large` | Roboto Flex | 22px (1.375rem) | 400 Regular | 0px | 28px | Subsection titles, drawer header |
| `title-medium` | Roboto Flex | 16px (1.00rem) | 500 Medium | +0.15px | 24px | Project card title, list title |
| `title-small` | Roboto Flex | 14px (0.875rem) | 500 Medium | +0.1px | 20px | Chip labels, metadata titles |
| `body-large` | Roboto Flex | 16px (1.00rem) | 400 Regular | +0.5px | 24px | Default reading text, article copy |
| `body-medium` | Roboto Flex | 14px (0.875rem) | 400 Regular | +0.25px | 20px | Secondary copy, descriptions |
| `body-small` | Roboto Flex | 12px (0.75rem) | 400 Regular | +0.4px | 16px | Captions, dates, timestamps |
| `label-large` | Roboto Flex | 14px (0.875rem) | 500 Medium | +0.1px | 20px | Button text, navigation items |
| `label-medium` | Roboto Flex | 12px (0.75rem) | 500 Medium | +0.5px | 16px | Micro-badges, category tags |
| `label-small` | Roboto Flex | 11px (0.6875rem) | 500 Medium | +0.5px | 16px | Mobile nav bar destination labels |

---

## 4. Shape & Elevation System

### 4.1 Shape Scale

| Token | Border Radius | Component Usage |
|---|---|---|
| `shape-none` | 0px | Full-bleed hero banners, divider rules |
| `shape-extra-small` | 4px | Code tags, micro tooltips |
| `shape-small` | 8px | Text fields, snackbars |
| `shape-medium` | 12px | Standard cards, dialog corners |
| `shape-large` | 16px | Featured cards, navigation drawer items |
| `shape-extra-large` | 28px | Navigation drawer container, bottom sheet top corners |
| `shape-full` | 9999px (Pill) | Buttons, chips, navigation indicator pills, badges |

### 4.2 Elevation Model

M3 expresses elevation primarily through surface color shifts (`surface-container-*`), augmented with delicate, physically authentic shadow depths:

- **Level 0 (0dp):** Flat surface, 0px shadow (`surface`). Used for basic sections.
- **Level 1 (1dp):** `surface-container-low` + `0 1px 3px rgba(0,0,0,0.12)`. Used for outlined cards and inactive lists.
- **Level 2 (3dp):** `surface-container` + `0 2px 6px rgba(0,0,0,0.15)`. Used for scrolled Top App Bar and elevated cards.
- **Level 3 (6dp):** `surface-container-high` + `0 4px 12px rgba(0,0,0,0.16)`. Used for Navigation Drawer, Dialogs, Dropdowns.
- **Level 4 (8dp):** `surface-container-highest` + `0 6px 16px rgba(0,0,0,0.18)`. Used for active bottom sheets.
- **Level 5 (12dp):** `surface-container-highest` + `0 8px 24px rgba(0,0,0,0.22)`. Floating Action Buttons and modal focus targets.

---

## 5. Interaction States & Ripple Layer

Every interactive element supports M3 state layers rendered via semi-transparent overlays (`--md-sys-state-*`):

- **Hover:** 8% opacity overlay of content color (`on-surface` or `primary`).
- **Focus:** 12% opacity overlay + 2px high-contrast outline ring with 2px offset.
- **Pressed / Active:** 12% opacity overlay with scale micro-transition.
- **Dragged:** 16% opacity overlay with elevated shadow jump.
- **Disabled:** 38% content opacity on 12% container opacity.

---

## 6. Motion Specification

All transitions and animations adhere to standard Material 3 timing and curves:

```css
/* Curves */
--md-sys-motion-easing-emphasized: cubic-bezier(0.2, 0, 0, 1);
--md-sys-motion-easing-emphasized-decelerate: cubic-bezier(0.05, 0.7, 0.1, 1);
--md-sys-motion-easing-emphasized-accelerate: cubic-bezier(0.3, 0, 0.8, 0.15);
--md-sys-motion-easing-standard: cubic-bezier(0.2, 0, 0, 1);

/* Durations */
--md-sys-motion-duration-short2: 100ms;
--md-sys-motion-duration-short4: 200ms;
--md-sys-motion-duration-medium2: 300ms;
--md-sys-motion-duration-long2: 500ms;
```

Reduced motion is strictly respected via `@media (prefers-reduced-motion: reduce)`.

---

## 7. Component Library Catalog

All components reside in `src/components/material/`:

1. **`Button`:**
   - Variants: `filled`, `elevated`, `filled-tonal`, `outlined`, `text`.
   - Supports leading icon, trailing icon, router `to`, external `href`, and accessibility labels.
2. **`IconButton`:**
   - Variants: `standard`, `filled`, `tonal`, `outlined`.
   - 48x48px accessible touch target with centered 24x24px Material Symbol icon.
3. **`Card`:**
   - Variants: `elevated`, `filled`, `outlined`.
   - Supports router link wrapping (`to="..."`) and interactive hover lift.
4. **`Chip`:**
   - Variants: `assist`, `filter`, `input`, `suggestion`.
   - Interactive selection state, checkmark icon transition.
5. **`TopAppBar`:**
   - Sticky header with scroll detection shifting from `surface` to `surface-container`.
   - Desktop navigation links, theme switcher, and résumé link.
6. **`NavigationBar`:**
   - Fixed mobile bottom navigation with pill indicator (`secondary-container`) and 5 primary destinations (`Home`, `Work`, `About`, `Writing`, `Contact`).
7. **`NavigationDrawer`:**
   - 320px wide modal drawer with scrim, backdrop dismiss, ESC keybinding, and route auto-close.
8. **`Dialog` & `BottomSheet`:**
   - Modal focus trap, backdrop blur prevention, responsive full-width sheet on compact screens.
9. **`TextField`:**
   - Filled and Outlined variants with floating label animation, helper text, error state, and leading/trailing icons.
10. **`List` & `ListItem`:**
    - High-density and standard rows with supporting text, leading avatars/icons, and trailing metadata.
11. **`Snackbar`:**
    - Level 3 elevated notification surface with optional action button.
12. **`ProgressIndicator`:**
    - Linear and Circular progress indicators with indeterminate and determinate states.
13. **`Divider`:**
    - Structural separator consuming `outline-variant` with full-bleed and inset variants.
14. **`Badge`:**
    - Small notification dot or large number badge.

---

## 8. Adaptive Responsive Breakpoints

| Breakpoint | Window Width | Columns | Margins / Gutters | Navigation Pattern |
|---|---|---|---|---|
| **Compact** | `< 600px` | 4 columns | 16px / 16px | Bottom Navigation Bar + Top App Bar |
| **Medium** | `600px - 840px` | 8 columns | 24px / 24px | Top App Bar + Navigation Drawer |
| **Expanded** | `> 840px` | 12 columns | 24px / 24px (max 1280px) | Top App Bar with horizontal destination links |

---

## 9. Accessibility (a11y) Verification

- **Semantic HTML5:** Strict utilization of `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>`.
- **Keyboard Navigation:** Full tab ring order with visible focus indicators and `#main-content` skip link.
- **Color Contrast:** All token pairings guarantee minimum 4.5:1 contrast for normal text and 3:1 for large text / components per WCAG 2.1 AA.
- **Screen Reader Support:** Accessible `aria-label`, `role="dialog"`, `aria-modal="true"`, and `aria-hidden` attributes on decorative icons.
