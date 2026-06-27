# MVP Test Plan

Use this checklist for every MVP stabilization pass before deploying to GitHub Pages.

## 1. First Visit

- Open the app at the local dev URL or GitHub Pages URL.
- Expected: the first screen shows `누리의 한글 왕국`, subtitle text, and one large `모험 시작하기` button.
- Expected: fullscreen is not requested before tapping the button.

## 2. Start Fullscreen Landscape

- Tap `모험 시작하기`.
- Expected: the app calls fullscreen only after this tap.
- Expected: the app attempts landscape orientation lock.
- Expected: unsupported fullscreen or orientation APIs do not crash the app.
- Expected: the app routes to `/title`.

## 3. Title Screen

- Verify the title artwork loads.
- Verify real React buttons are visible:
  - `새 모험 시작`
  - `이어하기`
  - `보호자 설정`
- Tap `새 모험 시작`.
- Expected: routes to `/story/intro`.
- Return to title and tap `이어하기`.
- Expected: routes to `/world`.

## 4. Intro Story

- Open `/story/intro`.
- Expected: intro Eraser Monster image loads.
- Tap `다음` through all three story pages.
- Expected: after page 3, the app routes to `/world`.
- Tap `건너뛰기`.
- Expected: routes to `/world`.

## 5. World Map

- Open `/world`.
- Expected: world map background loads at 16:9.
- Expected: five React region markers are visible:
  - `기억의 초원`
  - `울림의 호수`
  - `글자 조각의 탑`
  - `이름 없는 마을`
  - `지우개 몬스터의 성`
- Expected: `기억의 초원` is available by default.
- Expected: unpaid locked regions show locked status.

## 6. Memory Meadow Stage Completion

- Tap `기억의 초원`.
- Expected: routes to `/region/memory-meadow`.
- Expected: five consonant stages are visible: `ㄱ`, `ㄴ`, `ㄷ`, `ㄹ`, `ㅁ`.
- Expected: only stage 1 is initially unlocked.
- Complete `ㄱ` by selecting the correct answer card.
- Expected: sparkle feedback appears, success sound attempts to play, and `글자를 되찾았어요!` appears.
- Tap `다음으로`.
- Expected: next consonant stage is available.
- Complete all five stages.
- Expected: Memory Meadow is marked completed.
- Expected: Echo Lake teaser becomes available.

## 7. Echo Lake Teaser

- Open `/region/echo-lake` after completing Memory Meadow.
- Expected: Echo Lake background loads.
- Expected: one teaser vowel stage for `ㅏ` appears.
- Select the correct answer.
- Expected: teaser success feedback appears.
- Expected: locked continuation popup appears with:
  - `모음 모험이 시작되었어요!`
  - `다음 길은 보호자와 함께 열 수 있어요.`
- Tap `나중에 하기`.
- Expected: routes to `/world`.
- Repeat and tap `보호자 부르기`.
- Expected: routes to `/parent-gate`.

## 8. Locked Popup

- On `/world`, tap a locked paid region before purchase.
- Expected: child-friendly popup appears:
  - `이 길은 아직 잠겨 있어요.`
  - `보호자와 함께 열 수 있어요.`
- Tap `돌아가기`.
- Expected: popup closes and remains on `/world`.
- Tap `보호자 부르기`.
- Expected: routes to `/parent-gate`.

## 9. Parent Gate

- Open `/parent-gate`.
- Expected: page shows `보호자만 진행해 주세요.`
- Expected: a dynamic math problem appears, with both numbers between 3 and 20.
- Enter a non-matching number.
- Expected: gentle retry text appears.
- Fail three times.
- Expected: app returns to `/world`.
- Reopen `/parent-gate`, enter the correct answer.
- Expected: routes to `/purchase`.

## 10. Purchase Mock

- Open `/purchase`.
- Expected: product data is shown:
  - `기본 한글 왕국 팩`
  - `4,400원`
  - `1회 결제`
- Expected: included list is visible:
  - `모음 본학습`
  - `글자 조합`
  - `받침 없는 단어`
  - `지우개 몬스터의 성`
  - `왕국 축제 엔딩`
- Expected: not-included list is visible:
  - `받침 왕국`
  - `쌍자음 왕국`
  - `복합모음 왕국`
  - `문장 왕국`
- Tap `나중에 하기`.
- Expected: routes to `/world`.
- Tap `기본 한글 왕국 팩 열기`.
- Expected: MVP regions are marked unlocked in localStorage and app routes to `/unlock-success`.
- Tap `구매 복원`.
- Expected: same mock unlock behavior.

## 11. Unlock Success

- Open `/unlock-success`.
- Expected: bright map unlock animation plays.
- Expected: large unlocked lock SVG is visible.
- Expected: text appears:
  - `왕국의 문이 열렸어요!`
  - `누리와 함께 남은 모험을 떠나요!`
- Expected: paid content is marked unlocked in Zustand localStorage.
- Tap `모험 계속하기`.
- Expected: routes to `/world`.
- Expected: paid MVP region markers are now available and route to their region placeholder screens.

## 12. Refresh After Progress Saved

- Complete at least one Memory Meadow stage.
- Refresh the browser.
- Expected: completed stage progress remains.
- Unlock MVP regions through purchase mock.
- Refresh the browser.
- Expected: paid region unlock state remains.
- Expected: HashRouter deep links still load after refresh.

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
- Expected: refresh works on hash routes such as:
  - `/nuri-hangul/#/world`
  - `/nuri-hangul/#/region/memory-meadow`
  - `/nuri-hangul/#/purchase`
- Expected: mobile landscape fullscreen flow works from the deployed URL.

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
