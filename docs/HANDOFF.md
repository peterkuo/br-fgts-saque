# br-fgts-saque 接手紀錄

## 專案定位與地區標記
- **產品名稱**：BR FGTS & Saque-Aniversário（中文：巴西 FGTS 與生日提領階梯）
- **Slug / Repo**：`br-fgts-saque` / `peterkuo/br-fgts-saque`（尚待建倉）
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`BR`**（Brazil），公開清單 `webApps` 標記為 `data-region="BR"`。
- **語系政策**：依 Phase 2 規格與 `webapp-kit/languages.md`，產品內文 UI 支援 `[pt, en]`（其餘首選語系自動回退 `en`）；`tools/directory-names.json` 已填齊全 18 語系簡短名稱並註明巴西（BR）。
- **目前版本**：`v001 · Beta`（`version.js` 為 `v001`，頁首低調顯示 `v001 · Beta by TaiOne`）。

## 預覽編號與離線單檔
- 已執行 `node tools/icons.mjs` 產生圖示、`node tools/prepare-preview.mjs` 確認 `v001` 並建置 `offline.html`。
- `offline.html` 為單檔零 CDN 離線包，僅保留 `#moreApps`（`https://peterkuo.github.io/webApps/`）與 `#feedback`（`https://peterkuo.github.io/webApps/feedback/`）精確白名單連結，含完整 MIT License。
- 雙導流分流：`#share` 置於「？」說明彈窗頂端（依 R053 純個人試算工具規則）；`#moreApps` 僅置於「？」說明彈窗底部（`#feedback` 旁），主頁未放。

## 本機預覽、測試與建置指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs br-fgts-saque --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs br-fgts-saque
```

## GitHub 儲存庫、Pages 與公開目錄狀態
- **目前狀態**：**已完成本機驗收與乾淨 `main` 提交，待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`**（依 GH 單線發布解耦規定，本對話未執行 `gh repo create` / `git push`）。
- **預計 GitHub 儲存庫**：`https://github.com/peterkuo/br-fgts-saque`（Public，主分支 `main`）
- **預計 Pages 正式網址**：`https://peterkuo.github.io/br-fgts-saque/`（`main` `/` 根目錄部署，HTTPS 強制）
- **Local 測試清單**：已透過 `catalog.mjs --add br-fgts-saque "BR FGTS & Saque-Aniversário"` 登記至 `webapp-kit/catalog.local`。

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產生 `180/192/512` PNG 圖示）
- `node tools/prepare-preview.mjs`：PASS（確認 `v001` 並產出 `offline.html`）
- `node --test tools/verify.mjs`：19/19 PASS（含 `calc.js` 8%/2% 提撥、7 級階梯連續性、收益模式、`[pt, en]` 回退、18 語系 `directory-names.json`、`#moreApps` / `#feedback` 白名單、SW 與離線單檔一致性）
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs br-fgts-saque --strict`：PASS（0 error, 0 warn）
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs br-fgts-saque`：PASS（5/5 gates：`clean-load`、`corrupt-storage`、`viewports-overflow`、`offline-mode`、`rapid-clicks`）
- 無頭 Edge DOM / Hit-Test 檢查（桌面 `1280x800` 與手機 `390x844`、`?lang=pt`、`file://offline.html`）：PASS（0 水平溢位、0 遮擋、手機所有按鈕 ≥ 44×44px、`#share` 與 `#moreApps` 僅在 `<dialog>` 內、離線單檔互動正常）

## 免責與法規常數依據
- 主畫面結果區與「？」說明頁均明示「僅供本機試算參考，非正式法律／稅務／財務意見」。
- 法規與公式來源（2025–2026）：
  - Lei nº 8.036/1990 與 Lei nº 13.932/2019（FGTS 8% CLT 月提撥 / 2% Jovem Aprendiz 與 Saque-Aniversário 制度）。
  - Caixa Econômica Federal 官方 7 級階梯（50%+0 / 40%+50 / 30%+150 / 20%+650 / 15%+1.150 / 10%+1.900 / 5%+2.900）。
  - 年化收益參考：TR + 3% a.a.（約 4.5% a.a. 基準）與 2025/2026 利潤分配含息總收益參考（6.90% a.a.；STF Tema 1444 保障不低於 IPCA 通膨）。
  - 提示 Saque-Aniversário 遭無故解僱僅領 40% 罰金且切回 Saque-Rescisão 須 25 個月等待期。

## 已知限制與下一步
- 各期實際 TR 與每年 FGTS 理事會核定之利潤分配係數會依年度變動，結果僅供趨勢與級距估算。
- 下一步：由「GH 發布員」依序建倉、推送 `main`、啟用 Pages、投遞 `directory-queue`（帶 `data-region="BR"` 與 `Beta` 標記）。
- 未來轉正（移除 `Beta`）前，需通過 5 角色黑盒假人驗貨（Persona QA）並評估是否補齊全 18 語系 UI。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-27T01:17:38.952Z
- **GitHub 儲存庫**：https://github.com/peterkuo/br-fgts-saque（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/br-fgts-saque/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs br-fgts-saque --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。

## v003 本機候選（A 軌 `calculator-kit` 同位取代完成）

- **基底與承接**：保留前次未提交之 `syncAmountRange`（`balance` 與 `balanceRange` 錨定步距 100，支援 `90000` 往返與上下界）、`<html data-region="BR" lang="en">`、`#language` 移至 `<dialog>` 與 CSS `grid-template-columns: minmax(0, 1fr)` 防護，並保留 `docs/REVIEW.md`（前次 2026-12-27 基準 91/100）。
- **Parity Matrix（零功能閹割）**：
  - `preserved`：8% CLT / 2% Jovem Aprendiz 月提撥、40% 無故解僱罰金、Caixa 官方 7 級 Saque-Aniversário 階梯、12 個月 SVG 雙軌比較折線圖（Saque-Rescisão vs Saque-Aniversário）、7 級點擊預覽、複製摘要、重置＋撤銷、`?` 設定彈窗、`[pt, en]` 語系回退、18 語系 `directory-names.json`、雙導流分流（R053/R110）、離線單檔 `offline.html` 與 SW 雙軌更新。
  - `improved`：單一 BigInt 引擎（`calc-kit.js` + `calc-descriptor.js`，457 節點、深度 ≤31），`calc.js` 轉為無重複公式之薄轉接層；補齊 `LAW_META`、`checkReviewDue()` 與 `#reviewNotice` 黃條（`reviewDue: 2027-01-15`，不順延覆核日，維持開放試算，R130/R196）；`br-fgts-saque.state.v1` → `v2` 非破壞遷移並雙寫鏡像回退相容。
  - `corrected`（三方對拍抓出 4 項舊版 IEEE-754 `.005` 浮點低估 Bug，附獨立手算 Oracle）：
    1. `1642.35`（Tier 3）：`642.705` → 舊 `642.70` / 新 `642.71`（`BR-FGTS-IEEE754-FIX-1-TIER3-1642-35`）
    2. `1269180.50`（Tier 7）：`66359.025` → 舊 `66359.02` / 新 `66359.03`（`BR-FGTS-IEEE754-FIX-2-TIER7-1269180-50`）
    3. `1356623.90`（Tier 7）：`70731.195` → 舊 `70731.19` / 新 `70731.20`（`BR-FGTS-IEEE754-FIX-3-TIER7-1356623-90`）
    4. `108503.75 * 2%`（Aprendiz）：`2170.075` → 舊 `2170.07` / 新 `2170.08`（`BR-FGTS-IEEE754-FIX-4-APRENDIZ-108503-75`）
- **雙軌法規與時區保護**：`ruleSets` 鎖定 `[2020-01-01, 2027-01-01)`（與 `docs/LAW-SPEC.md` 有效窗一致）；`DEFAULT_EVAL_DATE = '2026-06-01'` 避免跨年硬鎖死，同時由 `checkReviewDue(LAW_META)`（`America/Sao_Paulo`）於 `2027-01-15` 後顯示低調提醒黃條。
- **驗收結果（全綠）**：
  - 三方對拍（舊版基準 × `calculator-kit` × 18 筆獨立 Oracle，共 2,200 組＋6,600 次守恆不變量檢查）：PASS（`matched: 2196`, `legacyBugsFixed: 4`, `regressions: 0`, `bothWrong: 0`, `unresolved: 0`）。
  - 雙向突變測試（M01–M16，共 17 項）：17/17 攔截成功。
  - `node tools/prepare-preview.mjs`：`v003` 並重建 `offline.html`。
  - `node --test tools/verify.mjs`：22/22 PASS（新增 `LAW_META`/`reviewDue`、IEEE-754 修正、非破壞遷移＋雙向回退演練、`syncAmountRange` 測試）。
  - `node tools/verify-calc-app.mjs br-fgts-saque --require-law-spec --smoke`：PASS（18 Oracle、7 項 R230 探針、`stability-lint --strict` **0 error(s), 0 warn(s)**、`stability-smoke` **8/8 gates**）。
  - 實機截圖自評（桌機 `1280×800` EN/PT/Dialog、手機 `390×844` EN/PT、`file://offline.html`、R203 最短路徑 `30000` + `0m` → `R$ 4.400,00`）：**96 / 100（0 P0 / 0 P1）**，高於前次 91/100 基準；雙端 0 水平溢位、手機 24/24 按鈕 ≥ 44×44px。
- **待跨年度法規覆核**：`2027-01-15` 前需獨立查證 2027 年官方 Caixa 手冊、FGTS 利潤分配係數與 `20,000.01` 邊界敘述（R274 備註）。

## 本機交接（已完成發布前驗收）
- 本輪執行 `git commit & push`（含 `4e12fa4` `LAW-SPEC.md` 與本輪 `v003` 同位取代檔案）並以 `publish-app.mjs br-fgts-saque --sync --queue` 投遞 `directory-queue`，釋放專案鎖。
