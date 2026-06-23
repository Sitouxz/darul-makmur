# Darul Makmur Mosque Imagery Enhancement

## Goal

Give the home page an immediate, authentic sense of place by adding a real photograph of Masjid Darul Makmur, while preserving the approved brand palette, the established hero hierarchy, and all current home-page functionality.

## Image source and treatment

Use the existing Darul Makmur image source already used by the previous homepage implementation:

`https://darulmakmur.sg/wp-content/uploads/2026/03/Website-Banner.png`

It is real mosque photography, not an AI-generated or stock substitute. Render it as a plain architectural image with `object-fit: cover`; do not add a colour wash, gradient, logo, text, border radius, shadow, or CSS reconstruction over it. Its accessible alt text is `Masjid Darul Makmur in Yishun`.

## Layout

On desktop, `.dm-home-hero` becomes a two-column composition:

- Left: the existing teal identity field with the original welcome, mosque name, large `A Home for Spiritual Growth` heading, actions, and address.
- Right: the real mosque photograph, cropped around the building/minaret using an object position that preserves the architecture.

The photograph is structurally adjacent to the text field, not a background image. The teal field and photograph meet edge-to-edge, with no overlay obscuring either.

On mobile below 768px, the layout becomes one column: the teal identity field first, then the photograph in a stable 16:10 ratio. The headline, actions, address, and navigation continue to be readable and keyboard accessible.

## Constraints

- Retain the existing header’s complete approved logo and the exact guide palette.
- Add no new visible marketing copy, badges, cards, or decorative motifs.
- Keep all existing Home route sections, actions, data, and navigation behavior unchanged.
- Do not alter interior routes, shared primitives, external form handling, or image data.

## Verification criteria

1. The home hero contains exactly one image with the approved mosque alt text and existing Darul Makmur source URL.
2. Desktop shows side-by-side teal copy and un-tinted architectural photography; mobile stacks copy above a 16:10 image.
3. The hero source contains no background-image, linear-gradient, radial-gradient, overlay, or `IslamicStar` usage.
4. The existing hero heading, actions, and Home-to-Programs navigation remain available.
5. Tests, lint, build, desktop Browser/IAB screenshot, and mobile no-overflow checks pass.
