# DEV // PORTFOLIO Design System

Treat `DESIGN.md` as the authoritative design specification. Do not approximate,
replace, modernize, or add to the supplied values.

## Colour tokens

Use these exact colours only:

- `--color-surface: #000000`
- `--color-on-surface: #F2F2F2`
- `--color-surface-elevated: #0A0A0A`
- `--color-on-surface-elevated: #F2F2F2`
- `--color-primary: #F2F2F2`
- `--color-on-primary: #000000`
- `--color-secondary: #A0A0A0`
- `--color-on-secondary: #000000`
- `--color-muted: #666666`
- `--color-outline: #292929`
- `--color-outline-subtle: #171717`
- `--color-pure-white: #FFFFFF`

Do not introduce accent hues, green terminal text, neon, gradients, shadows,
glows, or 3D effects.

For rendered text, use one theme-wide ink color through `--color-text`: pure
white (`#FFFFFF`) in night mode and black (`#000000`) in day mode. This includes
metadata, navigation, secondary labels, links, and headings; do not use muted
gray text. Keep the specified surface and outline colors unchanged.

## Typography

Load the fonts locally through `@fontsource`:

- **Crimson Pro**: display headings.
- **Commissioner**: body copy and project descriptions.
- **Spline Sans Mono**: navigation paths, command prompts, section identifiers,
  stack tags, labels, commands, and system metadata.

Use these exact specifications:

- `display-lg`: Crimson Pro, 64px, weight 400, line-height 68px,
  letter-spacing -1.5px.
- `display-lg-mobile`: Crimson Pro, 32px, weight 400, line-height 36px,
  letter-spacing -0.75px.
- `headline-lg`: Crimson Pro, 40px, weight 400, line-height 44px,
  letter-spacing -0.75px.
- `headline-lg-mobile`: Crimson Pro, 28px, weight 400, line-height 32px,
  letter-spacing -0.5px.
- `headline-md`: Commissioner, 24px, weight 500, line-height 30px,
  letter-spacing -0.25px.
- `title-md`: Commissioner, 18px, weight 500, line-height 24px,
  letter-spacing -0.1px.
- `body-lg`: Commissioner, 16px, weight 400, line-height 26px,
  letter-spacing 0px.
- `body-md`: Commissioner, 14px, weight 400, line-height 22px,
  letter-spacing 0px.
- `label-md`: Spline Sans Mono, 12px, weight 400, line-height 16px,
  letter-spacing 0.75px.
- `label-sm`: Spline Sans Mono, 11px, weight 400, line-height 14px,
  letter-spacing 0.5px.

Do not substitute font families or approximate font metrics.
Apply these role-specific values consistently across sections while preserving
the display, headline, body, and label hierarchy; do not flatten them into one
typographic style.

## Layout

- Desktop: 12-column CSS grid, maximum content width 1280px, 48px page
  margins, 16px likely grid gutter.
- Mobile at 390px and below: 24px page margins and clean vertical hierarchy.
- The root page background is pure black (`#000000`).
- Use `#0A0A0A` only for elevated surfaces and terminal rows.
- Use 1px hairline dividers in `#292929`; use `#171717` only for subtle
  outlines.
- All containers, buttons, inputs, and dividers have 0px corner radius.

## Spacing

Use only the 4px/8px rhythm:

- `--space-1: 4px`
- `--space-2: 8px`
- `--space-3: 16px`
- `--space-4: 24px`
- `--space-5: 32px`
- `--space-6: 64px`
- `--page-margin-desktop: 48px`
- `--page-margin-mobile: 24px`

## Borders and shape

- `--border-hairline: 1px solid #292929`
- `--radius-none: 0px`
- `--radius-default: 0px`
- No drop shadows, ambient blurs, 3D transforms, or other elevation effects.

## Motion

There are no background animations or particle fields.

Interactive state changes may use only `opacity`, `border-color`, and `color`
with 150ms to 250ms duration and `cubic-bezier(0.2, 0, 0, 1)`.

- State change: 150ms, 0ms delay, `cubic-bezier(0.2, 0, 0, 1)`
- Surface enter: 280ms, 0ms delay, `cubic-bezier(0.16, 1, 0.3, 1)`

Surface enter is reserved for actual surface entry, not perpetual animation.
Honor `prefers-reduced-motion`.

## Component conventions

- Components must consume `src/styles/tokens.css`; do not hard-code design
  values.
- Use semantic HTML and visible keyboard focus states.
- Preserve sharp 0px geometry and hairline borders.
- Keep terminal metadata in Spline Sans Mono with `font-variant-numeric:
  tabular-nums`.
- Use restrained terminal conventions such as `dev@portfolio:~`, `~/work`,
  `~/about`, `~/contact`, `[STATUS: AVAILABLE]`, `01 - PROJECTS`, `whoami`,
  and `connection.status`.
- Use direct action labels such as `$ open ~/work`, `$ cat profile`, and
  `send_message`.
- Do not invent component stickers or restyle existing components until the
  matching implementation task is provided.
- Existing component sticker files under `components/`, if present, are
  canonical and must be read before use.

## Responsive requirements

- Desktop uses a 12-column Swiss editorial grid.
- Preserve the 1280px maximum content width and 48px desktop gutters.
- On narrow screens, use 24px page margins and a compact vertical hierarchy.
- No overflow: grids and media must reflow at the mobile breakpoint.
- Mobile display headings use the exact mobile type specifications.
