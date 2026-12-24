# Night Shift

A short horror text adventure that runs in the browser. You work the night desk for a sealed polar station, typing instructions to Dalca, a maintenance worker who should have left months ago. She describes each room; you check it against the official record. If one detail is wrong, she isn't in that room.

This is a prototype of the first night. It has six endings, and the details change every shift.

## Play

Open `index.html` in a browser. There is nothing to install. Fonts load from Google Fonts when you're online.

## Two-player version

`two/index.html` is a co-operative version. One player is inside the station and sees the rooms; the other works the desk and has the records. Both enter the same four-letter code and talk on a call. No server is needed: the code alone gives both players the same shift.

The built-in chat and position tracking only work when the game is opened inside Claude.

## Test

```
node test.js
node two/test.js
```

These play thousands of automated games. The solo test also types random commands to look for crashes.

## How the code is laid out

Each game is one HTML file. In the solo `index.html`:

- `<script id="engine">` holds the rooms, story and rules, with no dependence on the page. `Game(seed).step(text)` returns the lines to show, and the same seed and commands always replay the same game.
- The second script handles the terminal, map, sound and saving.
