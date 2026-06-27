# MVP Test Plan

This GitHub Pages web version is a free full-use prototype. Monetization and parent-gate flows are excluded from the active demo.

Use this checklist before deploying to GitHub Pages.

## 1. First Visit

- Open `/` or `/boot`.
- Expected: first screen shows `누리의 한글 왕국`, subtitle text, and one large `모험 시작하기` button.
- Expected: fullscreen is not requested before tapping the button.

## 2. Start Fullscreen Landscape

- Tap `모험 시작하기`.
- Expected: fullscreen request happens only after this tap.
- Expected: app attempts `screen.orientation.lock("landscape")`.
- Expected: unsupported fullscreen or orientation APIs do not crash the app.
- Expected: app routes to `/title`.

## 3. Title Screen

- Verify the title artwork loads.
- Verify buttons are visible:
  - `새 모험 시작`
  - `이어하기`
  - `설정`
- Tap `새 모험 시작`.
- Expected: routes to `/story/intro`.
- Tap `이어하기`.
- Expected: routes to `/world`.
- Tap `설정`.
- Expected: routes to `/settings`.

## 4. Intro Story

- Open `/story/intro`.
- Expected: intro Eraser Monster image loads.
- Tap `다음` through all three story pages.
- Expected: after page 3, app routes to `/world`.
- Tap `건너뛰기`.
- Expected: routes to `/world`.

## 5. World Map

- Open `/world`.
- Expected: world map background loads at 16:9.
- Expected: all regions are visible:
  - `기억의 초원`
  - `울림의 호수`
  - `글자 조각의 탑`
  - `이름 없는 마을`
  - `지우개 몬스터의 성`
  - `왕국 축제 엔딩`
- Expected: no locked or paid state appears.
- Expected: statuses are only `준비됨`, `진행 중`, or `완료`.

## 6. Memory Meadow Stage Completion

- Tap `기억의 초원`.
- Expected: routes to `/region/memory-meadow`.
- Expected: five consonant stages are visible: `ㄱ`, `ㄴ`, `ㄷ`, `ㄹ`, `ㅁ`.
- Complete each stage by choosing the correct answer.
- Expected: correct answer shows sparkle feedback and `글자를 되찾았어요!`.
- Expected: each completed stage persists in localStorage.
- Expected: completing `ㅁ` routes forward to `/region/echo-lake`.

## 7. Echo Lake Vowels

- Open `/region/echo-lake`.
- Expected: five vowel stages are visible: `ㅏ`, `ㅑ`, `ㅓ`, `ㅕ`, `ㅗ`.
- Complete all vowel stages.
- Expected: correct answer shows feedback and `모음을 되찾았어요!`.
- Expected: completing `ㅗ` routes to `/region/letter-tower`.
- Expected: no paywall or parent gate appears.

## 8. Letter Tower Syllables

- Open `/region/letter-tower`.
- Expected: five syllable stages are visible.
- Complete examples such as `ㄱ + ㅏ = 가`.
- Expected: completing all stages routes to `/region/nameless-village`.

## 9. Nameless Village Words

- Open `/region/nameless-village`.
- Expected: five simple no-batchim word stages are visible.
- Complete word choices such as `나_` -> `나무`.
- Expected: completing all stages routes to `/region/monster-castle`.

## 10. Monster Castle Review

- Open `/region/monster-castle`.
- Expected: five mixed review questions are visible.
- Complete all review stages.
- Expected: completing the final review routes to `/ending/festival`.

## 11. Festival Ending

- Open `/ending/festival`.
- Expected: celebration animation appears.
- Expected: restored resident names are visible.
- Expected: `왕국 지도로` button routes to `/world`.
- Expected: `왕국 축제 엔딩` is marked completed in localStorage.

## 12. Refresh After Progress Saved

- Complete at least one stage.
- Refresh the browser.
- Expected: completed stage progress remains.
- Complete the full journey and refresh again.
- Expected: all completed region states remain.
- Open hash deep links after refresh:
  - `/nuri-hangul/#/world`
  - `/nuri-hangul/#/region/memory-meadow`
  - `/nuri-hangul/#/region/letter-tower`
  - `/nuri-hangul/#/ending/festival`

## 13. Mobile Portrait Fallback

- On a mobile phone, open the app in portrait.
- Tap `모험 시작하기`.
- If orientation lock fails or is unsupported, expected: friendly overlay appears:
  - `휴대폰을 가로로 돌려서 시작해 주세요.`
- Rotate to landscape.
- Expected: overlay disappears.
- Expected: 16:9 game viewport is centered and scaled.

## 14. GitHub Pages Deployed URL Test

- Deploy with GitHub Actions from `main`.
- Open the Pages URL:

```text
https://<github-user-or-org>.github.io/nuri-hangul/
```

- Expected: app loads with no missing JS/CSS.
- Expected: images load from `/nuri-hangul/assets/images/...`.
- Expected: refresh works on hash routes.
- Expected: mobile landscape fullscreen flow works from the deployed URL.
- Expected: full free demo can be completed from first visit to festival ending.

## Settings Reset

- Open `/settings`.
- Tap `진행 상태 초기화`.
- Expected: progress returns to 0 for all regions.
- Expected: every MVP region remains available in free demo mode.

## Automated Quality Commands

Run before committing:

```bash
npm install
npm run lint
npm run build
npm run dev
npm run preview
```

For `dev` and `preview`, verify the printed `/nuri-hangul/` URL returns HTTP 200.
