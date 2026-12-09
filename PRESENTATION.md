# Kaelor Technologies Website — Change Documentation

## Presentation overview

This change refreshes the website's landing page and adds a persistent light/dark theme. It also updates the hero visual system, adapts shared site colors to the selected theme, and makes several supporting content and image-loading adjustments.

## What changed

### 1. Light and dark theme support

- Added a theme state in `client/src/App.jsx` and pass it to the navigation and home page.
- The selected theme is saved in browser `localStorage` using the `kaelor-theme` key. On a first visit, the site uses the operating system's `prefers-color-scheme` setting; a saved user choice takes precedence on later visits.
- Added a sun/moon toggle to both desktop and mobile navigation. Its accessible label describes the theme it will switch to.
- Added theme-aware CSS variables for page backgrounds, text, surfaces, borders, and brand colors in `client/src/index.css`; Tailwind color tokens now reference those variables in `client/tailwind.config.js`.
- Added a brief color transition when changing themes and honors the reduced-motion preference for that transition.

### 2. Redesigned, theme-aware hero

- Replaced the former hero's rotating product mockup and trust badges with a full-width visual background and a focused headline, supporting copy, and calls to action.
- Added separate light and dark hero artwork (`client/public/hero-light.webp` and `client/public/hero-dark.webp`). The page fades between the matching image and overlay as the theme changes.
- The active hero image is given high fetch priority. The initial HTML selects the saved/system theme and preloads its hero image before React starts, reducing the chance of showing the wrong theme or a blank hero during startup.
- Added a branded startup screen in `client/index.html`. The app reveals after the active hero image loads or decodes, with a 900 ms fallback so a slow image cannot leave the loader on screen indefinitely.
- Adjusted hero text sizing, spacing, and artwork positioning for desktop and narrow viewports.

### 3. Navigation and shared styling

- Updated `client/src/components/Navbar.jsx` with theme-aware logo artwork, colors, mobile menu styling, and the theme toggle.
- Added separate logo assets (`client/public/logo-light.png` and `client/public/logo-dark.png`).
- Updated shared theme colors and component overrides so common light surfaces, text, and borders remain legible in dark mode.

### 4. Responsive content and image handling

- Added lazy loading and asynchronous image decoding to below-the-fold images in About, Blog, Team, Testimonials, Work, and Footer components.
- Added flexible sizing and word wrapping to the contact information layout to help long values fit smaller screens.
- Corrected the displayed contact email from `kaelortechnologies@gmail.comm` to `kaelortechnologies@gmail.com`.
- Removed the “Myo Sandi Htwe” entry from the Team component's displayed team-member data.

### 5. New and updated visual assets

| Asset | Purpose |
|---|---|
| `client/public/hero-light.webp` | Light-theme hero background |
| `client/public/hero-dark.webp` | Dark-theme hero background |
| `client/public/logo-light.png` | Logo variant for light surfaces |
| `client/public/logo-dark.png` | Logo variant for dark surfaces |
| `client/src/assets/backgroundimg.png` and `.webp` | Additional source/background artwork in the client assets |
| `client/src/assets/darkthemebackground.png` | Additional dark-theme background artwork |
| `artifacts/theme-previews/hero-*-desktop.png` | Desktop theme preview screenshots |
| `artifacts/theme-previews/hero-*-tablet.png` | Tablet theme preview screenshots |
| `artifacts/theme-previews/hero-*-mobile.png` | Mobile theme preview screenshots |

## Visual previews

### Light theme

| Desktop | Tablet | Mobile |
|---|---|---|
| ![Light theme desktop preview](artifacts/theme-previews/hero-light-desktop.png) | ![Light theme tablet preview](artifacts/theme-previews/hero-light-tablet.png) | ![Light theme mobile preview](artifacts/theme-previews/hero-light-mobile.png) |

### Dark theme

| Desktop | Tablet | Mobile |
|---|---|---|
| ![Dark theme desktop preview](artifacts/theme-previews/hero-dark-desktop.png) | ![Dark theme tablet preview](artifacts/theme-previews/hero-dark-tablet.png) | ![Dark theme mobile preview](artifacts/theme-previews/hero-dark-mobile.png) |

These are static screenshots stored in the repository; they are not hosted live preview URLs.

## Technical notes for a presentation

1. `client/index.html` reads the saved or system theme before rendering React, applies it to the document root, and preloads the corresponding hero image.
2. `useTheme()` in `client/src/App.jsx` owns the current theme, persists user changes, and provides the toggle action to the UI.
3. CSS variables in `client/src/index.css` provide the active palette. The hero contains both theme images and changes their opacity based on the active theme.
4. The startup screen is removed after the active hero image is ready, or after the fallback delay.

## Verification results

Commands were run from `client/` using the project's existing scripts:

| Command | Result | Details |
|---|---|---|
| `npm run build` | **Passed** | Vite production build completed successfully (2,143 modules transformed). |
| `npm run lint` | **Failed** | ESLint reported 31 errors. Reported categories include unused `motion` imports, React Fast Refresh export-rule violations, undefined `React` references in utility files, and unused values in `imageOptimization.jsx`. |

The lint result is a project-wide run and includes files beyond the modified set. No claim is made here that all reported lint issues were introduced by this change.

## Running the project and showing it live locally

From the repository root:

```bash
cd client
npm install
npm run dev
```

To verify a production build locally:

```bash
cd client
npm run build
npm run preview
```

The preview screenshots above can be used directly in a slide deck. A shareable public preview link requires deploying the branch to a hosting provider; this repository currently has no checked-in deployment configuration for that.

## Files changed

- `client/index.html`
- `client/tailwind.config.js`
- `client/src/App.jsx`
- `client/src/index.css`
- `client/src/pages/Home.jsx`
- `client/src/components/About.jsx`
- `client/src/components/Blog.jsx`
- `client/src/components/Contact.jsx`
- `client/src/components/Footer.jsx`
- `client/src/components/Hero.jsx`
- `client/src/components/Navbar.jsx`
- `client/src/components/Team.jsx`
- `client/src/components/Testimonials.jsx`
- `client/src/components/WorkGrid.jsx`
- The hero, logo, and background assets listed above
- Six responsive hero preview screenshots under `artifacts/theme-previews/`
