# Hook Studio

An animated React and Tailwind CSS experience for the Grade 4 **Crafting Creative Hooks** module. All eight activities retain the original order and 33-minute pacing. Added interface copy and visual presentation support the original lesson.

## Run

```sh
npm install
npm run dev
```

## Production

```sh
npm run build
npm run preview
```

## Features

- Classroom and pair modes with independent Partner A and Partner B hook sheets
- Mystery speaker, selectable openings, three hook cards, moon matching
- Pencil collaboration, two-hook workspace, listener view and starred choice
- Local draft recovery, optional browser speech playback, recoverable activity timers
- Printable final hook sheet, responsive layouts, reduced-motion support
- Full-screen spotlight sharing stage with the original listener-curiosity question
- Approved storybook theatre with velvet curtains, a wooden stage, textured characters, parchment cards, gold controls, and restrained scene transitions
- Clear class-flow strips for all eight activities, including the original writing and partner timing splits
- Lossless WebP runtime artwork; original generated images retained under `design/source-art/`
- Keyboard navigation, skip link, modal focus management, and mobile teacher controls
- Checks for missing titles, duplicate openings, and missing starred choices

Progress belongs to the current browser. Pair mode keeps separate hooks, topics, and starred choices for both learners on one device. Print each learner's sheet before clearing a shared device. Timers pause when changing activity and recover the remaining time on return or refresh. No microphone, account, or backend is required. Browser speech voice availability varies by device.

## Verification

```sh
npm test
npm run dev -- --port 5180
# In a second terminal, with Microsoft Edge installed:
npm run test:browser
```

The browser suite uses a fresh, isolated headless Edge profile. It covers the complete lesson; two independent partner sheets; navigation and refresh recovery; timer recovery; keyboard reset; reduced motion; mobile layouts at 390px and 360px; custom topics; duplicate protection; teacher guide access; print output; and the full-screen sharing stage. Test output and screenshots are ignored by Git under `test-results/`.

To test the production build without compiling scenes during browser navigation, run `npm run build`, then `node tests/serve-build.mjs` instead of the dev server. This local-only helper serves `dist` on the same test port (5180).

The verification suites cover unchanged lesson content, all eight storybook classroom pages, independent partner work, timers, keyboard use, mobile layouts, print output, and the added practice tracks. Real classroom learner testing is still useful for pacing and facilitation; the automated checks do not replace it.

## Development phases

| Phase | Implemented result |
| --- | --- |
| 1. Content and experience | Original eight activities and 33-minute sequence; examples, prompts, teacher guidance and deliverable |
| 2. React and Tailwind | Vite production build, responsive shell, navigation and reusable scene components |
| 3. Visual and motion system | Illustrated schoolbag, dog, crow, cat, pencil, moon, reveal transitions and motion control |
| 4. Discover hooks | Mystery reveal, selectable openings, three hook cards and detective matching with feedback |
| 5. Create and rehearse | Pencil collaboration, topic choices, two-hook workspace and whisper-rehearsal cue |
| 6. Speak and share | Hidden listener view, separate partner work, starred choice, printable sheet and spotlight stage |
| 7. Classroom readiness | Teacher guide, recoverable manual timers, autosave, confirmed reset and keyboard support |
| 8. Verify and release | Unit and browser checks, responsive and print inspection, production build and Site publication |

The original source PDF remains unchanged. The live opening uses the previously approved water-bottle substitution, centralized in `src/opening.js`; no other lesson wording is changed. Supportive interface labels and presentation copy are separate from the module's examples and learning task. The app does not record speech, assign confidence scores, or promise to eliminate stage fear.

## Approved nine-page design

The welcome screen and eight lesson pages follow the approved full-page concepts, using live React text, controls and writing fields. The approved blue water bottle is used throughout the schoolbag scenes. Responsive layouts preserve the lesson actions and original 33-minute pacing. Artwork provenance and prompts are documented in `design/approved-design-notes.txt`.


## Classroom reliability audit

- Revisions preserve the starred choice unless the selected opening is emptied.
- Pair-session completion requires both learners to finish their sheets; each learner can still print or share their own completed sheet.
- Whitespace-only differences do not count as different openings.
- The chosen talk title is displayed immediately above the two drafts.
- Teacher guide, reset, and sharing use native modal dialogs with keyboard focus containment, Escape, and focus restoration.
- Opening the listener question retains focus in the sharing stage, including while a timer runs.
- Switching presentation mode clears the prior session-complete status without deleting drafts.
- Storage failures show an explicit message and leave the lesson usable; malformed saved progress recovers safely.
- Existing viewport coverage checks all eight pages at seven sizes, including narrow phones, landscape phones, tablets, and desktops.

Live browser-control initialization was unavailable in this environment. Verification uses isolated Edge sessions against the actual source, production builds, visual screenshots, and the Sites deployment result.

## Additional speaking practice

Open **Teacher guide → Speaking practice & teacher checkpoints**. The eight original pages, examples, prompts, artwork and 33-minute lesson remain intact.

| Track | Existing pages | Time |
| --- | --- | --- |
| Speaking lab | Three hook types → detective → personal rehearsal → different listener → small circle | 4 + 4 + 5 + 6 + 6 = 25 minutes |
| Quick revisit | Three hook types → fresh listener → confirm starred hook | 2 + 4 + 2 = 8 minutes |

Start any round from the guide. Its practice flow and timer appear on the corresponding existing lesson page. Use **Next practice round** to continue and **Check speaking & listening** to record observations. Each round has four explicit checks: both partners spoke and both listened/responded. Teachers can move on without checking them; only fully checked rounds count as confirmed. These are observations for the pair using the device, not class-wide measurements or scores.

The original page timers and extra round timers are saved independently. Starting/restarting a practice round gives it its full allotted time; **Return to original lesson**, sidebar navigation, or finishing practice restores the original page timer. Refresh resumes a saved active round with the remaining time paused. Timer expiry never advances the page. Drafts, stars, and both partner sheets survive practice. Written lines and another try are welcome; whole-class sharing stays voluntary. Existing original activity timing strips still describe the original lesson; the separately labelled practice timer governs extra rounds.

Teacher checkpoints, active practice, and participation save locally under `hook-studio-practice-v1`. Clear a track's checks to reuse it with the same drafts. **New session** clears drafts, timers, and practice observations together. Storage failures display the existing notebook-copy warning. No new stories, required writing tasks, recording, or confidence scoring are introduced.
