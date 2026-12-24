---
name: ui-review
description: Reviews a changed screen of this project the way its owner does - real pictures at four widths, controls at double size, every state. Use after any change to the interface and before saying that it looks good.
---

# Interface review

Take pictures of the changed screens at 390, 768, 1024 and 1440 px, in both themes if there are two, and look at them. Then look at the controls at double size. Write down what is wrong before you fix it.

- Selects have their own chevron, 12 to 14 px from the edge. No native arrow stuck to the border.
- Every control has hover, focus, active, disabled and error states, and one height per size.
- The first screen shows the product or its subject, large and sharp. It is not a plain dark rectangle, and it says in one sentence what the page is for.
- No large empty areas: columns end at a similar height, sections do not stand apart by more than their own content needs.
- Text does not touch an edge, break in the middle of a word or leave a button on a second line. Nothing scrolls sideways at 320 px.
- The navigation marks the current page, works from the keyboard and becomes a full sheet on a phone.
- The look belongs to this project. No amber glow on black, cream with terracotta, purple gradients, glass, or the same rounded card repeated.
- Contrast and names of controls pass axe; motion stops with `prefers-reduced-motion`.
- The title, description, canonical address, language links and sharing picture of a new page are set.
