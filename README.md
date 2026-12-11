# Hook Studio

An interactive React classroom application for the Grade 4 Crafting Creative Hooks lesson, with eight activities, partner writing, timers, draft recovery, and printable hook sheets.

## Development

```sh
npm ci
npm run dev
```

## Production

```sh
npm run build
npm run preview
```

## Tests

```sh
npm test
```

For browser tests, start the development server on port 5180 and run the suite in a second terminal. The browser configuration uses Microsoft Edge.

```sh
npm run dev -- --port 5180
npm run test:browser
```

Drafts are stored in the current browser. No account or backend is required.
