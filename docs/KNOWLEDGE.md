# br-fgts-saque 專案知識庫

> 最後壓縮日期：2027-01-01
> 本檔為 `br-fgts-saque` 專案專屬知識（純標準 Markdown、隨專案 Git 保存，換任何 AI 皆可無痛接手）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

### 專案願景與「為什麼要做」
- 為巴西受僱者提供 100% 本機離線的 FGTS 8% 月提撥餘額推估與官方 7 級 Saque-Aniversário 生日提領階梯試算，清楚對比「Saque-Rescisão 保留餘額」與「Saque-Aniversário 提領後餘額／40% 解僱罰金基準」。

### 🏛️ 不可動憲法原則
- **(A) 類硬法規地區限定**：`data-region="BR"`，主畫面與「？」說明頁必附清晰免責聲明與 2025–2026 官方常數來源。
- **雙導流與極簡底線**：`#moreApps` 僅放「？」底部（不放主頁），`#share` 依 R053 放「？」頂端；零外部 CDN、零輸入上傳、`tabular-nums` 不抖動。

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

- **2026-12-27｜7 級階梯連續性與實務提醒**：Caixa 官方 7 級階梯（50%＋0 到 5%＋R$ 2.900）在每個級距邊界（R$ 500、1.000、5.000、10.000、15.000、20.000）為數學連續函數，但實務上選擇 Saque-Aniversário 後若遭無正當理由解僱（demissão sem justa causa），僅能領取 40% 解僱罰金，原 FGTS 餘額仍鎖定，且申請切回 Saque-Rescisão 需滿 25 個月才生效；因此在圖表與「？」說明均明確提示此規則。
- **2026-12-27｜Beta 語系範圍**：依 Phase 2 規格，目前內文 UI 支援 `[pt, en]`（其餘語系回退 `en`），`tools/directory-names.json` 已填齊全 18 語系並註明巴西（BR）。轉正移除 `Beta` 前可再補齊全 18 語系 UI 與 5 角色假人驗貨（Persona QA）。

## ⭐ 第三層：核心決策與踩坑解法

### 關鍵決策（為何這樣做）
- **2026-12-27｜主頁 80/20 控件配置**：主頁保留「目前餘額、月薪（含 8%/月推算）、距生日月數（0–12m）」三個高頻輸入，將「提撥率 8% CLT / 2% Aprendiz」與「年化收益模式（TR+3% / 含利潤分配 ~6.9% / 0%）」收進「？」設定區，保持首屏 1 秒可用。
- **2027-01-01｜A 軌 `calculator-kit` 單一引擎與 12 個月展開 DAG**：將 7 級 Caixa 階梯（`tier.whole`）、8%/2% 提撥、40% 罰金及完整 12 個月雙軌複利（`rBal0..12`、`aBal0..12`，採用 `10^24` 精確 12 次方根常數與深度 ≤4 平衡選擇樹）全數編譯進 `tools/calculator-kit/descriptor.json`（457 節點、深度 ≤31），`calc.js` 僅作薄轉接層並保留既有 API 簽章。
- **2027-01-01｜年度有效窗與 `reviewDue` 提醒分離**：`ruleSets` 嚴守 `LAW-SPEC.md` 有效窗 `[2020-01-01, 2027-01-01)` 且絕不因換代順延 `reviewDue: 2027-01-15`；`calc.js` 預設傳入 `2026-06-01` 避免跨年後強制停擺，由 `checkReviewDue(LAW_META)`（`America/Sao_Paulo`）於到期後顯示低調 `#reviewNotice` 黃條提醒確認最新官方公告。
- **2027-01-01｜非破壞儲存遷移與雙寫鏡像**：`br-fgts-saque.state.v1` → `v2` 採唯讀解析、保留損毀／未來版號 `v2`、寫入讀回驗證，並於每次更新同步鏡像回 `v1` 確保無損回退演練通過；且不引用裸 `localStorage` 以通過 `tools/history.mjs` 封存隔離檢查。

### 踩坑與解法（防重踩）
- **2027-01-01｜舊版 IEEE-754 浮點 `.005` 低估陷阱**：三方對拍（2,200 組）抓出 4 筆 `.005` 臨界點因浮點誤差被 `Math.round(x*100)/100` 捨去 1 分錢（如 `1642.35` Tier 3 得 `642.70` 而非 `642.71`、`108503.75 * 2%` 得 `2170.07` 而非 `2170.08`）。改由 `calculator-kit` BigInt 最小貨幣單位（分）精確計算 `HALF_UP` 根治，4 筆案例均已納入 `tools/oracles/index.json` 永久回歸。
- **2027-01-01｜`lookup.range` 回傳型別與 `stability-lint` 儲存包裝**：`lookup.range` 回傳原始 JSON 字串（如 `"1"`），R230 邊界探針預期值須同為字串；另外 `app.js` 轉交 `localStorage` 給 `migrateState`/`saveStateDual` 時，包裝物件內每個 `getItem/setItem/removeItem` 均須各自包在 `try/catch` 中才符合 `stability-lint --strict`。
- **2027-01-01｜連續函數邊界突變測試**：Caixa 7 級階梯在 `R$ 500.00` 數學連續（Tier 1 與 Tier 2 皆算出 `250.00`），因此端點 off-by-one 突變測試須斷言命中級距／費率（`marginalRateNum`），不能只看金額。

### 🚫 故意不做／已否決方案（Anti-Patterns）
- 不推測或虛構個別銀行預支貸款（antecipação）利率，僅聚焦法規明訂之 FGTS 餘額與 Caixa 7 級提領額計算。

## 📥 第四層：近期討論收件區（待壓縮）

- 2026-12-27：Phase 2 首版 `v001 · Beta` 完成實作與本機驗收，待 GH 發布員統一建倉與發布。
- 2027-01-01：`v003` 完成 A 軌 `calculator-kit` 同位取代，三方 2,200 組對拍 0 未決（修正 4 筆 IEEE-754 bug）、17/17 突變攔截、`verify-calc-app --require-law-spec --smoke` 全綠（0 error / 0 warn, 8/8 gates）、評審團 2.1 自評 96/100（0 P0/P1）。
