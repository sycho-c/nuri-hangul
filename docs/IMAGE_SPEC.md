# Image Spec

Generated images are prototype concept art. Keep the raw originals in
`public/assets/images/raw/` and use the organized copies below only as visual
references during MVP development.

Do not rely on text baked into generated images. Real buttons, labels, dialogue,
stage names, and instructional text must be implemented in React so they remain
editable, accessible, localizable, and responsive.

| Asset filename | Raw source | Original purpose | Used in | Type | Future splitting notes |
| --- | --- | --- | --- | --- | --- |
| `public/assets/images/backgrounds/title_screen.png` | `raw/concept-08.png` | Title screen concept with Nuri, companion character, kingdom map, and main menu mood. | Title route visual direction. | Background / temporary concept | Split into clean background, logo/title treatment, Nuri character, companion character, world labels, menu button references, and decorative icons. |
| `public/assets/images/story/intro_erasing_letters.png` | `raw/concept-07.png` | Intro story beat showing the Eraser Monster erasing Hangul from the kingdom. | Story intro sequence. | Story image / temporary concept | Split monster, erased sign, frightened villagers, Nuri reaction, background damage layer, and effects. Replace all story text with React-rendered dialogue. |
| `public/assets/images/story/starting_village.png` | `raw/concept-06.png` | First village story scene introducing missing letters around Nuri's small village. | Early story and tutorial setup. | Story image / temporary concept | Split village background, Nuri, companion, villagers, missing-letter sign props, and dialogue bubbles. Rebuild bubbles and text in React. |
| `public/assets/images/backgrounds/world_map.png` | `raw/concept-05.png` | Full kingdom map showing the major learning regions and progression structure. | World map route reference. | Background / temporary concept | Split base map, region markers, stage plaques, lock icons, progress legend, character portrait, and settings/home buttons. React should own every interactive marker. |
| `public/assets/images/stages/memory_meadow.png` | `raw/concept-04.png` | Consonant kingdom stage concept in a bright meadow with level nodes. | Memory Meadow stage reference. | Stage concept / temporary concept | Split meadow background, path nodes, lock area, portal, character art, floating consonants, and navigation buttons. Stage numbers and labels must be React UI. |
| `public/assets/images/stages/echo_lake.png` | `raw/concept-03.png` | Vowel kingdom stage concept in a lake environment with lily-pad progression. | Echo Lake stage reference. | Stage concept / temporary concept | Split lake background, vowel stones, stage pads, castle, locks, portal, character art, and instruction panel. Recreate all text in React. |
| `public/assets/images/ui/locked_stage_concept.png` | `raw/concept-02.png` | Locked stage modal concept over a dimmed world map. | Parent gate, locked content, and purchase boundary reference. | UI reference / temporary concept | Split modal frame, lock icon, preview image, guardian button style, dim overlay, and character helper poses. Copy should be React-rendered. |
| `public/assets/images/stages/nameless_village.png` | `raw/concept-01.png` | Nameless village stage concept where residents' names and word signs are missing letters. | Nameless Village stage reference. | Stage concept / temporary concept | Split village background, resident characters, sign props, restoration status panel, next-stage sign, and Nuri helper pose. Word tiles and labels must be real UI components. |

## Runtime Asset Folders

- `public/assets/images/backgrounds/`: large screen or route backgrounds.
- `public/assets/images/story/`: narrative sequence images.
- `public/assets/images/stages/`: learning stage concept art and later stage backgrounds.
- `public/assets/images/ui/`: UI references and later sliced UI pieces.
- `public/assets/images/raw/`: original generated images, retained for traceability.

## Production Rules

- Use generated images only as prototype references until they are split and
  optimized.
- Prefer WebP or AVIF for large runtime backgrounds after the visual direction
  stabilizes.
- Keep interactive elements as React components, not pixels inside images.
- Keep Hangul learning content as structured data, not baked into art.
