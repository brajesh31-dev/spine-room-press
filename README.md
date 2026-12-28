# Spine Room Press
**Four fictional jackets, a quiet editorial catalogue and a working shelf composition desk.**

![Two original imagined jackets on linen](site/assets/cover.svg)

Spine Room Press is an independently designed fictional book-jacket studio. The four invented editions form a small, browsable catalogue with original vectors, individual jacket notes and an actual local shelf workbench. The workbench arranges proportional spines, not merely static cards: select a volume, add or remove it, reorder the selected volume, vary capacity and inspect the visual boundary and numerical receipts. Nothing is sold, printed, ordered, booked or sent.

## Contents
- [Catalogue](#catalogue)
- [Run and edit](#run-and-edit)
- [Shelf model](#shelf-model)
- [Accessibility and privacy](#accessibility-and-privacy)
- [Verification and deployment](#verification-and-deployment)
- [Provenance](#provenance)

## Catalogue
| Fictional volume | Sample width | Imagined pages |
| --- | ---: | ---: |
| Still, the window | 42 | 136 |
| The longer interval | 64 | 224 |
| Salt on the margin | 38 | 112 |
| An evening of paper | 76 | 272 |

![Original jacket Still, the window](site/assets/still.svg)

The source includes a studio landing page, catalogue, four individual jacket detail pages, studio notes, shelf bench, privacy and custom 404. The aesthetic pairs linen and moss with oxblood, quiet serif page headings and generously spaced book plates. Each title is invented, with distinct original jacket geometry and commentary rather than borrowed book covers. Quantities are intentionally synthetic graphic units; they are not physical dimensions, book-manufacturing specifications or actual publication records.

## Run and edit
Python 3 generates deterministic static output; Node.js executes pure model and actual application synthetic DOM fixtures. No dependency install or bundler.
```sh
python3 tools/build.py
python3 tools/verify.py
node tools/model-check.mjs
node tools/interaction-check.mjs
python3 tools/preview-check.py
```
For real browser verification where Chrome already exists, set BROWSER to its executable and run `node tools/browser-check.mjs site`. Do not open generated pages directly under file://: HTTP is needed for modules and the Pages project path. The loopback preview fixture checks every generated file byte.
Read [Editor](docs/EDITOR.md), [Design](docs/DESIGN.md), [Interaction](docs/INTERACTION.md), [Accessibility](docs/ACCESSIBILITY.md), [Testing](docs/TESTING.md), [SEO](docs/SEO.md) and [Deployment](docs/DEPLOYMENT.md).

## Shelf model
```mermaid
flowchart LR
    Select[Select fictional volume] --> State[Stable selected ID]
    Add[Add / remove] --> Order[Unique ordered shelf]
    Shift[Earlier / later] --> Order
    State --> Order
    Capacity[Capacity 80–240 units] --> Metrics[Sum width/pages and capacity delta]
    Order --> Metrics
    Metrics --> SVG[Actual proportional spines and boundary]
    Metrics --> Text[Used, remaining, overflow, pages and list]
    Reset[Reset] --> Order
```
Default: Still and Interval, 106 used, capacity 180, 74 remaining, 360 pages. Add both other volumes to reach 220 used and 744 pages, with 40 overflow at capacity 180. Increase to capacity 240 to fit all four with 20 remaining. The order is independent of widths and pages. Empty shelves show zero volumes/pages and full remaining capacity. Scale is 600 divided by the greater of used or capacity, allowing overflow to remain visible rather than clipped. The actual SVG uses the computed scale and cumulative spine offsets.

## Accessibility and privacy
Every operation is a native button, select or range with visible focus and truthful disabled state. The ordered list is an accessible mirror of the actual diagram, with exact synthetic widths and counts. Stable identity survives reorder. The status receipt explains capacity and empty states independently of color. No account, storage, analytics, checkout, forms, real service, external data requests, download or audio. A known volume URL parameter selects a bounded fictional ID on entry only.

## Verification and deployment
Local static validation passed for 10 pages, 9 canonical routes, 127 local references, 6 original SVGs and 22 exact HTTP transfers. The pure model passed 41,860 independently checked combinations; the actual app synthetic DOM tests add/remove/reorder, proportional geometry, capacity, overflow, empty/reset. Real Chrome fixture visits every route at three widths and both motion modes, then exercises actual pointer/touch/keyboard interactions and receipts. Local Chrome is unavailable. Initial exact main 5361808fc1814398fb7a887d3f7d429fee76ac26 passed hosted Verify 52354214223, Pages 52354214152 and CodeQL 52354214147, but an independent live retest exposed a visible overflow number stuck at zero while the narrative receipt correctly reported 2 or 102 units. The SVG boundary attribute had collided with the numeric receipt selector; the candidate repair separates the boundary state from explicitly scoped visible receipt elements. Stronger independent regression fails against the initial source and passes the corrected local candidate for overflow 2, 102 and 40. The repaired exact main 8ecd4ce4c3a98785a2bab86a993054cc8eb4cec1 passed Verify 52355773981 and Pages 52355774017, with 30/30 exact public bytes and custom 404. However, a fresh browser tab still had old cached HTML and script, and ordinary reload received new HTML with old script; the visible overflow bug persisted under mixed versions. The cache-correction candidate adds exact SHA-256 query versions to app and stylesheet URLs on every generated page, and to the app’s model import. Local deterministic rebuild, existing regression, and versioned HTTP byte checks pass. The content-key correction was independently verified at exact main 73d4a955276efe15ecbbbd76efcb0465fbedc8ef: [Verify](https://github.com/brajesh31-dev/spine-room-press/actions/runs/52356771928), [CodeQL](https://github.com/brajesh31-dev/spine-room-press/actions/runs/52356772035) and [Pages](https://github.com/brajesh31-dev/spine-room-press/actions/runs/52356772117) all passed. The [live shelf](https://brajesh31-dev.github.io/spine-room-press/bench/) returned correct versioned assets after a normal reload, and visible receipts independently proved overflow 2 (adding Evening), 102 (capacity80), zero (capacity240), and the original reset. Direct HTTP verified 33/33 public paths and versioned queries plus the actual custom404. Existing cached HTML still needs normal revalidation to discover new asset references; see [Testing](docs/TESTING.md) for evidence and limits. No release claim.

## Provenance
[NOTICE.md](NOTICE.md) documents the sole broad literary composition reference, [The Reading Room official Framer marketplace listing](https://www.framer.com/marketplace/templates/the-reading-room/). This is plain independent authored HTML/CSS/JavaScript, not a Framer project or a derivative copy. No source, artwork, template or text was acquired from that listing. No license is granted by this draft.
