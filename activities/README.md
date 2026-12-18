# Activities

Interactive pieces (MindTap-style checks, glossing drills, tree builders) live here, one file per chapter, e.g. `02-morphology.js`.

Every slide has a hidden slot: `<div class="activity-slot" data-activity="02-morphology-s05" hidden>`.
An activity fills it with:

```js
LIN201.activity('02-morphology-s05', slot => {
  slot.innerHTML = '<p>Your question here…</p>';
});
```

Then add `<script src="../activities/02-morphology.js"></script>` at the bottom of that chapter page.
