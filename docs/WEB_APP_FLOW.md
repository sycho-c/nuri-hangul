# Web App Flow

This GitHub Pages web version is a free full-use prototype. Monetization and parent-gate flows are excluded from the active demo.

## Active Demo Flow

1. `/boot`
   - First entry screen.
   - User taps `모험 시작하기`.
   - App requests fullscreen and attempts landscape orientation lock.

2. `/title`
   - Title screen with `새 모험 시작`, `이어하기`, and `설정`.

3. `/story/intro`
   - Three-page intro story about the Eraser Monster erasing letters.
   - Ends at `/world`.

4. `/world`
   - All MVP regions are visible and available.
   - Visual states are `available`, `in_progress`, and `completed`.
   - No locked or paid state appears in the active demo.

5. `/region/memory-meadow`
   - Consonant region.
   - Stages: `ㄱ`, `ㄴ`, `ㄷ`, `ㄹ`, `ㅁ`.
   - Learning route: `/learning/consonant/:letter`.

6. `/region/echo-lake`
   - Vowel region.
   - Stages: `ㅏ`, `ㅑ`, `ㅓ`, `ㅕ`, `ㅗ`.
   - Learning route: `/learning/vowel/:letter`.

7. `/region/letter-tower`
   - Syllable combination region.
   - Examples: `ㄱ + ㅏ = 가`, `ㄴ + ㅏ = 나`.
   - Learning route: `/learning/syllable/:id`.

8. `/region/nameless-village`
   - Simple no-batchim word region.
   - Examples: `나무`, `나비`, `다리`, `머리`, `노래`.
   - Learning route: `/learning/word/:id`.

9. `/region/monster-castle`
   - Final review region.
   - Five mixed review questions.
   - Learning route: `/learning/review/:id`.

10. `/ending/festival`
    - Completion reward screen.
    - Restored residents and celebration feedback.

11. `/settings`
    - Free demo settings.
    - Includes `진행 상태 초기화`.
    - Reset clears progress but keeps all regions available.

## Archived Routes

Earlier parent-gate and purchase prototype files may remain in the codebase for future reference, but they are not active routes and are not part of normal gameplay.
