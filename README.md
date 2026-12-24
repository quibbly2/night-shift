# Night Shift

A short horror text adventure that runs in the browser. You work the night desk for a sealed polar station, typing instructions to Dalca, a maintenance worker who should have left months ago. She describes each room; you check it against the official record. If one detail is wrong, she isn't in that room.

This is a prototype of the first night. It has six endings, and the details change every shift.

## Play

Open `index.html` in a browser. There is nothing to install. Fonts load from Google Fonts when you're online.

## Test

```
node test.js
```

Plays thousands of automated games through every ending, then types random commands to look for crashes.

## How the code is laid out

Everything is in `index.html`:

- `<script id="engine">` holds the rooms, story and rules, with no dependence on the page. `Game(seed).step(text)` returns the lines to show, and the same seed and commands always replay the same game.
- The second script handles the terminal, map, sound and saving.
