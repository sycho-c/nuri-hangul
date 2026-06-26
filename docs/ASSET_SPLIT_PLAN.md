# Asset Split Plan

The current PNG files are full generated concept images. They are useful for
visual direction, but production screens should be assembled from separate
assets and React components.

Do not destructively edit or overwrite the raw images in
`public/assets/images/raw/`. When a concept image is useful, keep it as a
temporary reference and regenerate or extract clean runtime assets separately.

## Target Asset Types

- Background images: clean scenery without baked-in text, buttons, stage labels, or dialogue.
- Character images: transparent PNG/WebP character poses for Nuri, the companion, the Eraser Monster, and residents.
- UI overlays: reusable frames, panels, plaques, bubbles, modal containers, and HUD pieces.
- Stage markers: React components with optional image pieces for stones, paths, stars, and portals.
- Lock icons: reusable React/icon assets for locked stages and parent-gated areas.
- Floating Hangul letters: separate letter art only when decorative; learning content should be structured React text/data.
- Reward effects: sparkles, glow bursts, restoration particles, stars, and celebratory animations.

## Per-Image Plan

### `backgrounds/title_screen.png`

- Keep as temporary title background and mood reference.
- Later regenerate a clean title background without logo, labels, menu text, or buttons.
- Extract or regenerate Nuri as transparent character art.
- Extract or regenerate the companion character as transparent character art.
- Create real React buttons for start, story, guide, shop, sound, and parent settings.
- Build the title logo as React/SVG/text artwork or a separate logo asset, not baked into the full background.
- Split decorative region signs and castle/monster areas only if they remain visible behind interactive UI.

### `story/intro_erasing_letters.png`

- Keep as temporary story image for the Eraser Monster introduction.
- Later regenerate a clean damaged-kingdom background without paragraph text or speech bubbles.
- Extract or regenerate the Eraser Monster as transparent monster art with at least idle, attack, and laugh poses.
- Extract/regenerate frightened resident character poses separately.
- Extract/regenerate Nuri and companion reaction poses separately.
- Implement all narration and speech bubble text in React.
- Create erasing dust, broken-letter fragments, purple smoke, and impact particles as separate reward/effect assets.

### `story/starting_village.png`

- Keep as temporary story scene for the first village setup.
- Later regenerate the village background without title panels, speech bubbles, or baked-in Hangul signs.
- Extract/regenerate Nuri thinking pose and companion pose as transparent assets.
- Extract/regenerate resident characters separately for reuse in Nameless Village.
- Split village sign boards as reusable UI/prop pieces.
- Implement missing-letter prompts, dialogue, and instructions in React.
- Create restoration glow and question-mark effects separately.

### `backgrounds/world_map.png`

- Keep as temporary world map background.
- Later regenerate a clean base kingdom map without labels, lock icons, stage plaques, stars, buttons, or legend.
- Create region backgrounds separately for Memory Meadow, Echo Lake, Letter Tower, Nameless Village, Monster Castle, and Festival.
- Build stage markers as React components placed over the map.
- Create lock icons as reusable UI/icon assets.
- Create status tokens for complete, in-progress, and locked states as React components or small SVG/PNG assets.
- Keep region names and progress labels as React text.
- Split Nuri/companion portrait art only if the map keeps a guide portrait area.

### `stages/memory_meadow.png`

- Keep as temporary Memory Meadow stage concept.
- Later regenerate a clean meadow background without stage title, signs, stage numbers, lock text, or bottom navigation.
- Extract/regenerate Nuri and companion stage-guide poses.
- Create stage node markers as React components with star ratings and lock states.
- Create floating consonant letter assets only for decorative effects; actual learning letters should be React text/data.
- Split portal/next-region doorway as a reusable stage transition prop.
- Create leaf sparkle and restoration reward effects separately.

### `stages/echo_lake.png`

- Keep as temporary Echo Lake stage concept.
- Later regenerate a clean lake background without stage title, instruction panels, buttons, lock icons, or baked-in vowels.
- Extract/regenerate Nuri and companion lake-guide poses.
- Create lily-pad or stone stage nodes as React components.
- Create vowel stone props as separate decorative assets, not as the source of lesson content.
- Split castle, portal, locks, and instruction panel styles into reusable assets or React components.
- Create water ripple, glow, and sound-wave reward effects separately.

### `ui/locked_stage_concept.png`

- Keep as temporary reference for locked-stage modal design.
- Do not use it directly as a modal in production.
- Rebuild the dim overlay in CSS/React.
- Split or recreate the modal frame, lock badge, preview card frame, and guardian button as reusable UI assets/components.
- Extract/regenerate Nuri and companion helper poses if needed.
- Keep lock copy, guardian prompts, and stage description as React text.
- Create a reusable locked-state component for stages, parent gate, and future purchase boundaries.

### `stages/nameless_village.png`

- Keep as temporary Nameless Village stage concept.
- Later regenerate a clean village background without top title panels, speech bubbles, sign labels, or status panel.
- Extract/regenerate resident characters as transparent PNG/WebP assets.
- Extract/regenerate Nuri and companion helper poses.
- Create sign boards and word tiles as reusable React/UI components.
- Keep all Hangul words, missing-letter slots, and restoration status in structured data.
- Create name-restoration reward effects, smiles/celebration overlays, and sparkle particles separately.

## Placeholder Folder Purpose

- `public/assets/images/characters/nuri/`: Nuri poses and expressions.
- `public/assets/images/characters/monster/`: Eraser Monster poses and effects-ready layers.
- `public/assets/images/characters/residents/`: village residents and learner-friendly character props.
- `public/assets/images/ui/buttons/`: button frames and press-state pieces if not pure CSS.
- `public/assets/images/ui/icons/`: reusable UI icons and small badges.
- `public/assets/images/effects/`: particles, sparkles, restoration effects, glow bursts.
- `public/assets/images/letters/`: decorative Hangul letter art only.

## Implementation Rule

Use images to support the scene, not to define the interface. Interactive
buttons, labels, stage numbers, dialogue, learning letters, and progress state
must be React-rendered and data-driven.
