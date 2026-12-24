## Fix before publishing
- [1] `.tag` uses `Bowlby One` for text that isn't the brand name (example/before.html:23). Fix: Use `Atkinson Hyperlegible` for `.tag`.
- [2] `.price` uses the loose color `#ba3b21` (example/before.html:24). Fix: Use `var(--signal)` or add a token to `:root`.
- [3] The order link has no `data-product`, so clicks aren't counted (example/before.html:50). Fix: Add `data-product="Espresso Blend, 250 g"`.
- [4] The `<img>` has no `width` and `height` (example/before.html:38). Fix: Add the bag image's intrinsic `width` and `height` attributes.
- [5] The price and the quantity `<output>` don't set `font-variant-numeric: tabular-nums` (example/before.html:24, 28). Fix: Add `font-variant-numeric: tabular-nums` to `.price` and `.amount output`.
- [6] The quantity buttons are 34×34 px (example/before.html:27). Fix: Make them at least 44×44 px.
- [8] `.order:hover` is outside `@media (hover: hover)` (example/before.html:30). Fix: Move the hover rule into `@media (hover: hover)`.
- [9] `.card::after` is an invisible absolutely positioned layer over the card and the buttons inside it (example/before.html:19). Fix: Remove the pseudo-element and use padding if a bigger touch area is needed.
- [10] `.order` uses `transition: all .6s ease-in`, which is both `all` and over 300 ms (example/before.html:29). Fix: Transition only `background` and keep it at 300 ms or less.

## Passed
7, 11
