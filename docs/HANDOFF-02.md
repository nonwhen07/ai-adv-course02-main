# Course01 基底交接（歷史快照）

> 2027-01-02 交接入口更新：Pencil Design V2.1 已通過人工及 AI 設計驗收。下一階段請以 [COURSE02-DESIGN-HANDOFF.md](COURSE02-DESIGN-HANDOFF.md) 為準，先提出首頁套皮、RWD 與既有功能整合計畫；不再等待 Figma 設計連結。
>
> 本文以下保留 2026-12-26 的 Course01 基底交接快照。舊分支／Commit、暫存、MCP 與 Skill 安裝狀態、未開始設計的描述及舊開場指令不代表目前狀態；接手時重新核對。既有商業契約與驗收限制仍參照 ACCEPTANCE-01.md。


更新：2026-12-26。Course01 本機基底已達 Course02 開發條件；後續 UI 改版與 MCP 實驗在新 Session 另行確認範圍。

## 先讀與目前狀態

1. 專案根目錄 [AGENTS.md](../AGENTS.md)：工作限制與 skill 入口。
2. 本文：新 Session 的起點。
3. [ACCEPTANCE-01.md](./ACCEPTANCE-01.md)：已驗證、未驗證、缺漏與延後清單；完整驗收證據以此為準。

- 本階段未做 Figma 套版、Worktree、commit 或 push。
- 交接開始時：分支 main，HEAD 為 ec2d292（chore: 初始化course02），Course01 的 29 個變更檔已由使用者暫存。交接修改仍留工作目錄，不自動加入 index；開始前必須重讀 git status 與 staged/unstaged diff。
- 保留現有前後台版型與正常功能；archive 僅供歷史參考，先核對實作，勿重做。

## 技術架構與已完成功能

- Node.js 22.20.0 為已驗收環境；CommonJS、Express 4、EJS、Tailwind CSS 4。
- 前端為瀏覽器全域 Vue 3（unpkg CDN）與 public/js/，沒有 Vite／React 應用建置流程。Vue、Google Fonts、商品圖片依賴外網。
- SQLite / better-sqlite3；JWT + bcrypt；訪客購物車使用 X-Session-Id；資料表與路由見 [ARCHITECTURE.md](./ARCHITECTURE.md)。
- 已有註冊登入、商品列表／詳情、訪客／會員購物車、會員結帳與訂單、後台商品 CRUD／訂單查詢，以及綠界 AIO 信用卡測試付款與 QueryTradeInfo 驗證。
- 詳細行為見 [FEATURES.md](./FEATURES.md)，此處不重複端點表。

## UI 改版不可破壞的契約

- 商品小計未滿 500 元加運費 150 元，滿 500 免運；空車不收費。伺服器 src/utils/pricing.js 為計價來源，訂單保存 shipping_fee 與 total_amount；不可只改畫面總額。
- 註冊／登入成功才合併本瀏覽器訪客購物車；同商品數量相加，不重複合併；庫存不足仍於下單時拒絕。
- 下單交易必須保留：建訂單、品項價格／名稱快照、扣庫存、清空購物車。付款查詢不能再次扣庫存。
- 付款以伺服器驗證的 CheckMacValue、商店、交易編號、金額及信用卡付款類型為準；僅 pending → paid；不能把 URL 參數或前端提示當成付款證明。
- 保留 JWT／session headers、訂單所有權與後台權限；API 格式為 { data, error, message }，現有 request／response 欄位不可隨意改名。
- EJS 的 #app、data-order-id、data-payment-result、頁面腳本載入與掛載點等若更動，須同步檢查 public/js/；CSS 外觀調整不能使既有互動失效。

## 啟動與檢查

- 新 clone：npm ci；僅當 .env 不存在時由 .env.example 建立，設定自己的 JWT_SECRET，保留 ECPAY_ENV=staging。不要覆寫既有 .env。
- 啟動：npm start（編譯 CSS 後監聽，預設 http://localhost:3001）。開發可分開執行 npm run dev:server 與 npm run dev:css。
- 自動測試：npm test；CSS：npm run css:build；OpenAPI：npm run openapi（會產生 openapi.json，勿意外納入 UI 變更）。
- 上一階段結果：7 檔、63 項測試通過；CSS 與 OpenAPI 解析通過；Chrome 完成本機前後台操作及綠界 staging 模擬信用卡、3D OTP、實際查詢後顯示 paid。
- 付款實測金額 400 + 150 = 550。其他付款方式及返回商店按鈕點擊導回未單獨驗證。
- NODE_ENV=test 強制記憶體資料庫；瀏覽器驗收另設 DATABASE_PATH=:memory:、專用 JWT_SECRET、PORT/BASE_URL/FRONTEND_URL 一致。命令範例見 [TESTING.md](./TESTING.md)。不要拿既有 database.sqlite 做測試。
- 驗收 3101 server 已停止；關閉程序已銷毀測試 DB。Playwright 只裝於被忽略的 .tmp/browser，不是 package.json 正式測試依賴；一次性腳本不可直接視為可重跑測試。

## MCP、Skill 與本機設定

| 項目 | 已確認狀態／新 Session 注意 |
|------|--------------------------|
| Figma MCP | 使用者層 ~/.codex/config.toml 有 mcp_servers.figma，端點 https://mcp.figma.com/mcp；本 Session 暴露 Figma 工具，尚未驗證登入、檔案權限或設計內容。新 Session 先盤點，不預設可寫入。 |
| Node REPL MCP | 同設定檔有 mcp_servers.node_repl；曾因 sandbox helper 初始化錯誤無法啟動。 |
| 瀏覽器／Windows 操作 | 使用者設定可見 browser、chrome、unified-computer-use、computer-use 插件；本 Session 的 CUA／Windows helper 連續失敗，改以獨立無頭 Chrome + 暫存 Playwright 完成驗收。工具可見不代表連線正常。 |
| ecpay skill | 已 clone 至 .agents/skills/ecpay，SKILL.md 版本 3.4；入口為該目錄 AGENTS.md 與 SKILL.md。已使用其指南與官方規格索引驗收；被 Git 忽略，新 clone 需依 README 安裝。 |
| Figma skills | 本 Session 可見 figma-use、figma-design-to-code、figma-generate-design 等（本機快取 28.0.0）；未開始套版。依具體任務讀對應 SKILL.md，新 Session 重新確認可用清單。 |
| 其他技能 | 本 Session 另可見 skill-installer、computer-use 等；與 Course02 無關的套件不需複製。 |
| 專案設定 | .codex/config.toml 記錄 workspace-write、on-request、network_access 與 ~/.npm writable root；.codex/rules/default.rules 是原有 Git／危險命令限制。均維持原樣，實際權限以新 Session 生效設定為準。 |

使用者層 MCP／插件設定與登入狀態不在本 repo，不複製其中 token、環境變數或完整設定到文件。新 Session 需自行確認授權與工具健康。

## 限制與延後範圍

- Course02 當前重點是 UI 與 MCP 實驗；不用先補完退款、取消、逾期釋放庫存、出貨與所有金流方式。
- 信用卡以外未驗收，/ecpay/notify 未實作；localhost 不可接收背景通知。完整剩餘問題請維護 [驗收文件的延後清單](./ACCEPTANCE-01.md#缺漏已知故障與延後處理02-收尾追蹤)，不要另建重複清單。
- 必須記得：重送同一綠界交易編號會失敗；先查詢付款，不把「前往付款」當成完整重試。正式部署前另處理公開 HTTPS 通知與安全防護。
- 私人 .env 的 JWT_SECRET 仍為範例值；目前綠界為公開 staging 測試組。不可把此狀態視為正式商用設定。
- sandbox setup refresh had errors 在交接時仍重現；Git 另有目錄擁有權差異。先回報並唯讀確認執行環境；必要時僅單次 git -c safe.directory 指定本 repo，勿改全域設定。

## Course02 下一步與檔案邊界

1. 新 Session 先檢查 Git、文件與 MCP 可用性，釐清尚未提交的交接檔是否要先提交；不要自行 commit、push 或建立 Worktree。
2. 取得使用者指定的 Figma 檔案／節點及要改的頁面，先讀設計與盤點元件，再提出分頁實作範圍。沒有設計連結時先詢問，不猜測。
3. UI 優先調整 views/layouts、views/partials、views/pages、public/css/input.css；public/js/ 僅為必要呈現／互動配合調整，保留以上契約。
4. src/database.js、src/routes/、src/middleware/、src/utils/ecpay.js、pricing.js、mergeGuestCart.js 及 tests/ 是已驗收基底；純套版不要順手重構認證、交易、計價或金流。必要變更先說明原因與回歸範圍。
5. 保留 package.json / package-lock.json、vitest.config.js、tests/fixtures/、.env.example、AGENTS.md 與 docs；修改依賴／架構另行說明。public/css/output.css 是產物，只編譯不手改。
6. 每批 UI 修改後執行對應測試、CSS 建置與隔離瀏覽器操作；MCP 實驗先唯讀，不自動修改 Figma 原稿、發佈或切正式金流。

## Git／檔案交接

- 已檢查先前暫存的 29 檔：沒有遺漏 pricing、mergeGuestCart、baseline 測試與官方 fixture；敏感 token／私鑰樣式掃描未發現命中。測試 secret、預設管理員帳密與綠界 key pair 是公開或隔離測試值。
- .env、SQLite/WAL/SHM、node_modules、編譯 CSS、ecpay skill 與 .tmp/ 都未追蹤且符合忽略規則；不要 force-add。截圖仍只存在本機，保留或刪除由使用者決定。
- 建議兩組 commit（僅建議，未操作 index）：
  1. fix(course01): complete isolated credit-card checkout baseline — src/、已修改 public/js/ 與 views/、vitest.config.js、tests/、.env.example、.gitignore。
  2. docs(course02): record acceptance and session handoff — AGENTS.md、此次 docs/ 變更（含本文與驗收文件）。
- 現有 index 已含兩組內容；若採分組，需經使用者確認後處理，不能自行 reset／重排。此次交接只修改文件，未重跑上階段功能測試。

## 新 Session 建議開場

> 請先讀 AGENTS.md、docs/HANDOFF-02.md、docs/ACCEPTANCE-01.md，並唯讀檢查 Git staged/unstaged 差異與本次可用 MCP/Skill。Course01 已達 Course02 所需基底，不重做 archive 計畫，保留計價、購物車銜接、交易、權限與信用卡驗證契約。接下來準備 Course02 UI 改版與 MCP 實驗；請先確認 Figma 連結／節點及頁面範圍，提出影響檔案與驗證計畫後等我確認，再開始修改。其他商業規則沿用驗收文件的延後清單。不要自行建立 Worktree、commit、push、reset、clean 或修改全域設定；sandbox／需求矛盾先回報，測試使用隔離資料。
