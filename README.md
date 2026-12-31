# Caples Lake Resort: homepage redesign concept

Independent website redesign concept by MossByte Agency. **Not the official Caples Lake Resort website**, and not affiliated with or endorsed by the resort. The official site is https://www.capleslakeresort.com/.

One static homepage built with React, TypeScript and Tailwind CSS. No backend, booking integration, payments or tracking. The request form is a demo: nothing is sent or stored. The page is marked `noindex, nofollow`.

```
npm install
npm run dev
npm test
npm run build
```

Pushing to `main` tests, builds and deploys to GitHub Pages.

- `src/data/resort.ts`: all resort facts, rates, photo credits and the places where official sources disagree. Read from the official site on December 31, 2026.
- `src/lib/stay.ts`: matching and minimum-stay rules, with tests beside it.

The logo belongs to Caples Lake Resort and is shown only to illustrate this proposal. The color palette is sampled from it.

Photos are from Wikimedia Commons under the licenses listed in the page footer. Edited CC BY-SA photos stay under their original license. The kayak photo shows June Lake, not Caples Lake.
