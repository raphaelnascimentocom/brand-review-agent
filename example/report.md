## Fix before publishing
- [1] `.tag` uses `Marcellus` for "Made to order", which is not the brand name (example/before.html:25). Fix: change it to `Figtree`.
- [2] `.price` uses the loose color `#28493d` (example/before.html:28). Fix: use `var(--green)` or add a token to `:root`.
- [3] The order link has no `data-product`, so the click is not counted (example/before.html:59). Fix: add `data-product="Raiz table lamp"`.
- [4] The `<img>` has no `width` and `height` (example/before.html:43). Fix: add the image's real dimensions as attributes.
- [5] The price and the quantity `<output>` lack `font-variant-numeric: tabular-nums` (example/before.html:28, 33). Fix: add the property to `.price` and `.amount output`.
- [6] The quantity buttons are 34×34 px, below 44×44 (example/before.html:32). Fix: make them at least 44×44 px, and widen `.amount` if needed.
- [8] `.order:hover` is outside `@media (hover: hover)` (example/before.html:35). Fix: move the rule inside that media query.
- [9] `.buy::after` adds an invisible layer over the buttons (example/before.html:30). Fix: remove it and enlarge the touch areas with padding.
- [10] `.order` uses `transition: all` and lasts 600 ms, over the 300 ms limit (example/before.html:34). Fix: use `transition: background-color .2s ease-out`.

## Passed
7, 11
