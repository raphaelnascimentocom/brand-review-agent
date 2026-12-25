# Lavra: brand and interface rules

Lavra is a made-up lighting brand. Replace the rules with yours and keep the numbers: the agent reports by rule number.

## Brand

1. `Belleza` is only for the brand name and the product name. Every other text uses `Figtree`.
2. Colors come from the tokens in `:root`, pure or mixed with each other. No loose color value anywhere else.

## Measurement

3. Every order button has `data-product` with the name of the product. Without it the click is not counted.

## Images and numbers

4. Every image has `width` and `height`, so the page does not jump while it loads.
5. Prices and quantities use `font-variant-numeric: tabular-nums`.

## Touch and keyboard

6. Touch targets measure at least 44 by 44 px.
7. Everything clickable has a visible `:focus-visible` state.
8. Hover styles live inside `@media (hover: hover)`.
9. No invisible layer over a button. A bigger touch area comes from padding, never from a pseudo-element.

## Motion

10. Never `transition: all`. Interface motion lasts up to 300 ms. The lamp turning on and off is the only exception.
11. Pages with motion have a `prefers-reduced-motion` version.
