# Darul Makmur Full Brand Redesign

## Goal

Redesign the existing Darul Makmur website so every route expresses the supplied branding guide, while preserving the current content, routes, data, and working interactions.

## Source of truth

The supplied `Darul Makmur Branding Guide.pdf` governs visual decisions. The approved palette is:

- Teal: `#145957`
- Yellow: `#FEB616`
- Sand: `#DCC6AC`
- Cream: `#F6ECD1`
- Charcoal: `#5B595A`

Montserrat is the sole typeface. Only Light (300), Regular (400), Medium (500), and Bold (700) are permitted. The primary logo asset is `public/logo.png`, whose opaque pixels exactly match guide teal and yellow. It must be used as a complete lockup: no recolouring, shadows, gradients, outlines, rebuilding, or separately typeset name beside it.

## Visual direction

The site will feel editorial, calm, dignified, and spacious instead of dashboard-like. A small family of shared bands, headings, buttons, form controls, media frames, and page layouts will replace dense stacks of rounded cards and route-specific styling.

The home page will open with a restrained teal identity hero centred on “A Home for Spiritual Growth”, with one intentional visual focus and direct program/donation actions. It will lead into service content through alternating white, cream, and teal bands. All interior pages will use the same editorial title band and service-page grid, with clear hierarchy, ample whitespace, and a consistent content rhythm.

## System rules

### Palette

- Teal is the primary background, action, and heading colour.
- Yellow is the primary emphasis and action accent; its text colour is teal.
- Sand and cream are the only warm surface colours.
- Charcoal is the only neutral text/border colour.
- White is allowed as a neutral paper surface and logo safe area.
- Transparent tints of the five guide colours are allowed for hover, focus, borders, and utility states. New blue, green, mustard, red, or grey brand swatches are not.

### Typography

- Large display headings use Montserrat Light, with generous tracking and line height.
- Body copy uses Montserrat Regular.
- Navigation, labels, inputs, and supporting information use Montserrat Medium.
- Key calls to action and short, emphatic labels use Montserrat Bold.
- Existing 800 and 900 weights are removed.

### Logo

- The header and footer present `public/logo.png` only as a complete approved mark, on a white or cream safe area.
- Manual “Darul Makmur” and “Masjid - Yishun” text next to the mark is removed.
- A dark teal hero or footer does not receive a manufactured white logo. If an official approved white logo file becomes available, it may be added as an explicit asset variant; until then, the full-colour mark stays in a light safe area.

### Components and layout

- The header becomes an uncluttered brand bar: approved mark, essential navigation, and one donation action.
- Prayer times become a quiet information band instead of visual chrome competing with the hero.
- Shared page intros, section headings, buttons, inputs, chips, cards, and the footer use the exact palette and typography rules above.
- Decorative `IslamicStar` illustrations are removed rather than approximating the guide’s separate geometric motif asset.
- Section composition favours editorial bands and open layouts. Borders are fine, but large radii, pervasive shadows, and repeated floating-card framing are not.

## Route application

- `/`: Signature teal welcome, guide tagline, key services, announcements, programs, mosque story, and donation callout in a varied editorial rhythm.
- `/programs`, `/booking`, `/directory`, `/ustaz`, `/media`, `/capacity`, `/donate`, and `/volunteer`: shared title treatment, uniform controls, brand-safe imagery, and page-specific service layouts.
- Existing filters, selections, accordion states, form inputs, navigation, and calls to action retain their present behaviour and wording.

## Images and external media

Existing mosque images and program thumbnails remain only where they load correctly and fit the brand-safe media treatment. No generic stock imagery, arbitrary visual motifs, or CSS-reconstructed brand artwork will be introduced. Any future official white logo or motif must be supplied as an approved source asset.

## Accessibility and responsiveness

- Text and interactive states must meet readable contrast against their guide-palette surfaces.
- Focus indicators use the guide yellow or teal at a visible contrast.
- The header, prayer band, grid layouts, forms, and actions must reflow cleanly at a narrow mobile viewport with no horizontal overflow.
- Controls retain semantic elements, labels, keyboard focus, and their existing useful interactions.

## Verification criteria

1. The local logo’s source colours remain `#145957` and `#FEB616`, and no manual lockup reconstruction remains.
2. Production styles contain the five guide palette values as their visual source, without superseded blue, hunter-green, mustard, or arbitrary grey branding tokens.
3. Montserrat loads only at 300, 400, 500, and 700 weights, and headings no longer use 800 or 900.
4. All nine routes render without framework overlays, relevant console errors, or horizontal overflow at desktop and mobile widths.
5. Navigation, a primary CTA, route filters/selections, and a representative form control still update real UI state.
6. Browser screenshots of the home page and representative interior/form pages visibly match this design direction and the guide’s palette, typography, spacing, and logo constraints.
