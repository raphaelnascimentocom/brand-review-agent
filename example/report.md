## Fix before publishing
- [1] The `.tag` text "Made to order" is set in `Belleza`, which is only for the brand and product name (example/before.html:44). Fix: Use `Figtree` for `.tag`.
- [2] A loose color `#28493d` is used instead of a `:root` token (example/before.html:43). Fix: Use `var(--green)`, or a `color-mix` of tokens.
- [3] The order link has no `data-product`, so clicks are not counted (example/before.html:87). Fix: Add `data-product="Raiz table lamp"`.
- [4] The first `<img class="photo">` has no `width` or `height` (example/before.html:66). Fix: Add `width="2400" height="1278"`.
- [5] The price and the quantity output don't use `font-variant-numeric: tabular-nums` (example/before.html:43, example/before.html:49). Fix: Add `font-variant-numeric: tabular-nums` to `.price` and `.amount output`.
- [6] The quantity buttons are 34 by 34 px, below the 44 by 44 px minimum (example/before.html:48). Fix: Make them at least 44 by 44 px (the `.amount` pill is 54 px tall, so there is room).
- [8] `.order:hover` is outside `@media (hover: hover)` (example/before.html:51). Fix: Move the hover rule into `@media (hover: hover)`.
- [9] `.buy::after` is an invisible pseudo-element layer that extends 10 px over the buttons (example/before.html:46). Fix: Delete it and enlarge the touch area with padding.
- [10] `.order` uses `transition: all .6s ease-in`, which is `all` and longer than 300 ms (example/before.html:50). Fix: Transition only `background` and keep it at 300 ms or less.

## Passed
7, 11
