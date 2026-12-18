# Build Gate Checker

A free, offline, installable web app that tells you which **badges, takeovers and dribble animations** your NBA 2K27 MyPLAYER build has unlocked, which are still locked, and exactly how many attribute points away each one is.

**Live:** https://jamitheone.github.io/build-gate-checker/

No account. No tracking. No server. Everything runs on your device and works offline once loaded. Add it to your phone's home screen and it opens like a native app.

## Why it's honest about VC

The VC cost per attribute point has never been shown in any verified source. So this tool does **not** invent one. Instead of a fake "that costs X VC" number, it shows the **point gap** — how many points you still need on each attribute to hit the next unlock. That's the real, checkable information.

## How to use

1. Type in your current attribute values (and caps, which are build-specific).
2. The **Gates** panel updates live: green ✓ for unlocked, amber "+N stat" for how far off you are.
3. Unlocked gates sort to the top; locked ones sort by how close you are.
4. Your build saves in the browser, so it's there next time.

Caps default to a reference build and are fully editable, so any position/height/weight build works.

## The gate data

The 12 gates (badge/takeover/animation unlock thresholds) are hand-verified from NBA 2K27 research, not scraped guesses. Attribute names and the reference caps come from a real MyPLAYER build. The logic lives in `gates.js` and has a runnable test:

```bash
node test.js
```

If 2K changes a threshold in a patch, edit `gates.js` and the test, and the live readout follows.

## Run it locally

It's plain HTML/CSS/JS — no build step, no dependencies.

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Not affiliated

This is an independent, fan-made tool. "NBA" and "2K" are trademarks of their respective owners; they're referenced here only to describe what the tool is for.

## License

MIT. Do whatever you want with it.
