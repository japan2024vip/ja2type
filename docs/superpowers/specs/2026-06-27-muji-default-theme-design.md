# Muji Default Theme Design

## Confirmed Direction

Use "Clean Store Muji" as the base visual direction, with a small amount of "Warm Paper Muji" warmth. The result should feel like a practical local study tool with Muji-style restraint: mostly white, warm off-white page background, soft gray-beige borders, small radii, minimal shadow, and one quiet red-brown accent.

## Scope

- Change the default theme only. Do not add a theme switcher.
- Keep the current layout, navigation, view structure, and app behavior.
- Update CSS tokens and existing component styling in `styles.css`.
- Update the stylesheet cache query in `index.html` if needed.
- Add a lightweight CSS regression test that checks the default theme tokens and key component rules.

## Visual System

- Page background: warm near-white, not green.
- Surfaces: true white or very close to white.
- Text: soft black, with muted warm gray for labels and helper text.
- Borders: warm gray-beige.
- Accent: Muji-like deep red-brown for primary actions and focus.
- Selection state: pale warm paper color, not pale green.
- Radius: compact `4px` to `6px` for panels, fields, rows, and buttons.
- Shadow: very subtle and neutral, avoiding the current soft green depth.

## Component Treatment

- Header/nav stays horizontal and compact.
- Brand mark stays code-native text but becomes a quiet store-label square.
- Buttons become small-radius rectangular controls instead of pill buttons.
- Inputs/selects/textareas use compact Muji-style borders and focus rings.
- Course rows and lesson cards keep their current information hierarchy but lose the rounded, green feel.
- Practice full-screen mode keeps the centered, low-distraction layout while adopting the same warm background, red-brown focus, and neutral success/error colors.

## Testing

- Add `test/muji-theme.test.js`.
- The test reads `styles.css` and asserts the key default theme tokens and component rules are present.
- Existing `npm test` must continue to pass.

## Constraints

- No business logic changes.
- No new dependencies.
- No generated image assets.
- No git commit because this workspace is not a git repository.
