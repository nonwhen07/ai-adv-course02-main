# Course02 Design Acceptance & Session Handoff

更新：2027-01-02。Design V2.1：**Botanical Journeys（花藝生活與旅行記憶）已通過人工及 AI 設計驗收，設計階段正式結束**。驗收依據為使用者本次明確確認；不代表前端套皮、RWD 或功能整合已完成。

本文件是下一個 Codex Session 的設計與實作交接入口。[HANDOFF-02.md](HANDOFF-02.md) 保留 Course01 功能基底與歷史交接資訊；不要依其舊 Figma 任務、分支、Skill 安裝或暫存狀態開始本次 Pencil 套皮。

## 1. 專案、版本與完成狀態

### Git 與 Worktree 快照

| 項目 | 本次唯讀核對結果 |
|---|---|
| Branch | `feature/codex-pencil` |
| Worktree | `D:\文件\前端Class\AI 開發進化營\course02\Course02-Codex-Pencil` |
| 最新 Commit | `06712768f183463b459023cd4d9556cbf63c5829`（`0671276`） |
| Commit 標題 | `docs(course02): finalize Botanical Journeys design v2.1` |
| Commit 時間 | `2027-01-02T06:57:58+08:00` |
| 遠端比較 | 與本機 `origin/feature/codex-pencil` 追蹤參照一致；本輪未 fetch |
| 工作區 | 恢復本次交接工作時乾淨；本次交接文件修改尚未提交 |

上述是文件建立時的快照，不是要求新 Session 固定停在該 Commit。接手前重新檢查 branch、worktree、HEAD 及 staged／unstaged 差異，不擅自切分支、重建 Worktree 或改動使用者暫存區。

### 已完成

- V2.1 桌面首頁、行動首頁、商品卡、Header、Footer 與共用設計規範。
- Botanical Journeys 藝術指導、四套字體分工、品牌配色及局部質感規範。
- 最終精修：郵戳自然裁切與獨立旋轉、手機商品卡留白、手機旅誌段落留白。
- 10 個主要畫框、17 張 PNG 預覽、素材與來源索引。
- 人工及 AI 設計驗收通過，後續以此已核准版本為依據，不自行另開 V2.2 或 V3。

### 尚未完成

- V2.1 前端套皮、響應式 CSS、DOM／元件實作及既有互動整合。
- 其他內頁及完整操作狀態的 V2.1 獨立設計，詳見第 3 節。
- 平板、極窄螢幕、動態商品資料、鍵盤／讀屏及實際瀏覽器驗收。
- 套皮後的完整功能回歸與核准範圍的 E2E 驗收。

Course01 功能驗收是既有基底，證據與限制以 [ACCEPTANCE-01.md](ACCEPTANCE-01.md) 為準；本次設計交接沒有重跑該輪測試。

### 歷史版本

- [flower-life-v2.pen](design/flower-life-v2.pen) 與 [v2/](design/v2/) 仍存在，僅作思路演變備份；本輪不修改或刪除。
- [flower-life.pen](design/flower-life.pen) 是 V1 歷史探索，曾涵蓋其他頁面與狀態；不得把那些畫面視為已完成 V2.1 設計。
- 歷史檔名或內部舊命名不代表新的現行方案。下一階段不得回退使用 V1／V2 視覺取代已核准的 V2.1。

## 2. 最終設計交付物與使用順序

**V2.1 是下一階段首頁套皮及共用視覺的設計依據。**

| 交付物 | 路徑／用途 |
|---|---|
| Pencil 原檔 | [design/flower-life-v2.1.pen](design/flower-life-v2.1.pen)，可編輯的最終依據 |
| 設計說明與精修紀錄 | [design/v2.1/README.md](design/v2.1/README.md) |
| 畫框、節點及預覽索引 | [design/v2.1/screens.json](design/v2.1/screens.json) |
| 桌面首頁 | [home-desktop.png](design/v2.1/screenshots/home-desktop.png)，1440 × 4680；節點 `m5cTh` |
| 行動首頁 | [home-mobile.png](design/v2.1/screenshots/home-mobile.png)，390 × 5142；節點 `NsO0M` |
| 共用設計規範 | [design-system.png](design/v2.1/screenshots/design-system.png)，節點 `OmJfi` |
| 質感與郵戳規範 | [materials-guide.png](design/v2.1/screenshots/materials-guide.png)，節點 `NGfPh` |
| 商品卡 | [桌面](design/v2.1/screenshots/product-card-desktop.png)／[手機](design/v2.1/screenshots/product-card-mobile.png)，節點 `UpCkX`／`IwIFn` |
| Header | [桌面](design/v2.1/screenshots/header-desktop.png)／[手機](design/v2.1/screenshots/header-mobile.png)，節點 `HRI6T`／`eIPZT` |
| Footer | [桌面](design/v2.1/screenshots/footer-desktop.png)／[手機](design/v2.1/screenshots/footer-mobile.png)，節點 `x1HcNw`／`EI6zq` |
| 細節預覽 | [screenshots/](design/v2.1/screenshots/)，含開場、選物、旅誌與明信片 |
| 本地素材 | [assets/](design/v2.1/assets/)，6 檔 |
| Pencil 材質來源 | [shaders/](design/v2.1/shaders/)，`paper.glsl`、`grain.glsl` |

主要畫框名稱為 `V2.1 桌面首頁`、`V2.1 行動首頁`、`V2.1 共用設計規範`、`V2.1 局部質感與郵戳規範`，其餘為桌面／手機各一組商品卡、Header、Footer。

使用原檔核對元件與裁切，使用 PNG 對照最終視覺；不要把整張首頁 PNG 當成網頁內容。畫框高度是參考快照，不是網頁固定高度。

`screens.json` 的 `refinement.status` 仍保留當時匯出的「awaiting human review」快照；它不是最新驗收結論。本文件與設計 README 已記錄使用者最新的通過確認。本輪不為更新交接而改動原檔、預覽或設計索引。

`transfer-design.json`、`node-map.json` 是中斷前移轉紀錄，不是目前設計的載入依賴，也不是完整頁面規格；目前節點以 `screens.json` 及 Pencil 原檔為準。

## 3. V2.1 設計涵蓋範圍與缺口

### 已核准的直接實作依據

- `/`：首頁與商品列表的桌面、手機正常展示。
- 桌面／手機商品卡、訪客 Header、Footer。
- 共用配色、字體、間距、按鈕、焦點、加購處理中與售完等元件示意。
- 首頁內的花藝旅誌與明信片構圖；不是新文章頁或新商品分類。

元件示意不等於已完成所有頁面、全部資料情境或完整狀態機的設計。

### 尚無 V2.1 獨立完整設計稿的頁面

以下路由／模板已存在，但不能標示為 V2.1 設計完成：

| 現有頁面 | 路由 | 既有模板或來源 |
|---|---|---|
| 商品詳情 | `/products/:id` | `views/pages/product-detail.ejs` |
| 購物車與移除確認 | `/cart` | `views/pages/cart.ejs` |
| 結帳與收件表單 | `/checkout` | `views/pages/checkout.ejs` |
| 登入及註冊分頁 | `/login` | `views/pages/login.ejs` |
| 我的訂單 | `/orders` | `views/pages/orders.ejs` |
| 訂單詳情與付款結果 | `/orders/:id` | `views/pages/order-detail.ejs` |
| 自站綠界付款轉接 | `/ecpay/payment/:orderId` | `src/routes/pageRoutes.js`、`src/utils/ecpay.js` 產生 HTML |
| 找不到頁面 | 未匹配頁面路由 | `views/pages/404.ejs`、`app.js` |

第三方綠界收單頁不屬於自站視覺重畫範圍。後台也沒有 V2.1 改版設計，本輪不擴充其範圍；共用 CSS 調整仍需避免造成後台退化。

### 尚需規劃的操作狀態

- 首頁：載入中、無商品、載入失敗、分頁變化、加購成功與失敗的完整呈現。
- 導覽：登入會員的姓名／登出、我的訂單、管理員入口、購物車徽章變化。
- 商品詳情：找不到商品、數量上下限、售完、加購中與錯誤回饋。
- 購物車：空車、數量修改、移除確認、運費門檻、庫存不足及更新失敗。
- 登入／註冊：分頁切換、欄位驗證、錯誤帳密、重複信箱、提交中與登入失效。
- 結帳：未登入／空車導向、三項收件欄位驗證、提交中、建單失敗與庫存不足。
- 訂單：空列表、讀取失敗、無權限或不存在、`pending`／`paid`／`failed`。
- 付款：轉接中、回站待確認、查詢中、尚未付款、查詢失敗、舊訂單缺交易編號、非待付款單導向。
- 404／其他錯誤、通知及鍵盤焦點管理的完整頁面效果。

先以既有程式碼盤點實際狀態，提出延伸共用視覺規範的方案與驗收標準，再取得確認。不要因 V1 有歷史畫面，或 V2.1 有通用按鈕樣本，就直接認定這些畫面已核准。

## 4. 已核准的 Art Direction

### 品牌與配色

Flower Life／花漾生活，以「全球花藝文化、當代生活編輯誌、品牌電商」為主體；旅行記憶來自花店、器皿、光線與照片構圖，不做旅遊行程、景點導覽或國家分類網站。

| 色彩 | 值 | 用途 |
|---|---|---|
| 純白 | `#FFFFFF` | 閱讀與購物底色 |
| 鈷藍 | `#243E90` | 品牌刊頭與操作 |
| 花蕊黃 | `#F5DA75` | 明信片、封面操作 |
| 花粉紅 | `#F2D2D9` | 編輯段落 |
| 墨藍 | `#202B44` | 主文字 |
| 石灰 | `#656C7A` | 次要文字 |
| 輔助邊界 | `#C9CEDB` | 控制與邊界 |
| 錯誤 | `#A22D46` | 錯誤文字，須搭配文字說明 |

### 字體角色

| 字體 | 使用情境 |
|---|---|
| Bodoni Moda | 英文品牌、刊頭與編輯大字 |
| Noto Serif TC | 中文主標、編輯段落及花藝觀察 |
| LXGW WenKai TC | 照片旁註、明信片短句及手寫註記 |
| Noto Sans TC | 導覽、商品名稱、價格、購物操作及表單 |

現有 `views/partials/head.ejs` 只載入 Noto Sans TC、Noto Serif TC 的部分字重；Bodoni Moda、LXGW WenKai TC 與所需字重尚待實作。不可把設計檔正常顯示誤當網站字型已完成。

### 裝飾使用限制

- 撕紙只在局部明信片下緣；紙張材質限於明信片與花藝編輯段落，油墨質感限於大型刊頭。
- 商品卡維持乾淨，不全面套用撕紙、郵戳、顆粒或材質濾鏡。
- 每張明信片最多一個郵戳，不規則裁切、保持缺墨與獨立角度；不刻意與紙框對齊，也不趨近水平。
- 郵戳只出現在約 5–10% 的圖片構圖。目前每個首頁 11 幅攝影中使用 1 次，約 9.1%。
- 桌面：左側裁切，相對紙框 +27°，露出原稿面積約 34.5%。
- 手機：上方偏中裁切，相對紙框 −31°，露出約 36.7%。
- 紙框本身 −4°；不可把郵戳旋轉直接繼承成相同角度。
- 比例以旋轉後原稿矩形與紙框的交集面積計算，參考 30–40%，不得超過一半。
- 不遮花藝主體、商品資訊與購物操作；不因共用元件而讓所有圖片自動出現郵戳。
- 不新增國家、日期、海外據點、合作關係或配送承諾；避免過度復古、泛黃與旅遊網站化。

### 版型與 RWD 參考

- 桌面樣張 1440 寬、內容邊界 48；大型刊頭、寬幅花店攝影、局部明信片、三欄選物。
- 桌面商品欄寬 432、欄距 24；首格編輯導讀與 8 張示例商品卡共用格線。
- 手機樣張 390 寬、邊界 20；雙行刊頭與直向攝影重新構圖，商品兩欄、每欄 168、欄距 14。
- 手機商品卡參考高度 346；目前商品名稱與價格間距約 18，按鈕 48 高，列距 366。
- 同列名稱、價格及按鈕對齊；動態長名稱依同列最長內容決定列高，不截字或縮小字體硬塞。
- 手機旅誌四段起點間距 160、標題與內文約 13；保持原字級、行高、紙張質感。
- 參考斷點：≥1024 三欄；768–1023 較寬雙欄；<768 緊湊雙欄。平板與極窄螢幕尚未在瀏覽器實測。
- 控制高度 48，操作區不得小於 44；鍵盤焦點為 2px 鈷藍框與 3px 外間距。
- 不固定整頁高度，不以截圖寬度硬寫網頁；實作需內容自適應、無水平溢出，並檢查字型載入造成的換行。
- 不加入自動播放裝飾動畫；新增動態須說明必要性並尊重 reduced motion。

## 5. 現有程式架構與不可破壞的契約

### 技術入口

| 範圍 | 實際入口 |
|---|---|
| 啟動與應用 | `server.js`、`app.js`；Express、CommonJS |
| 前台路由 | `src/routes/pageRoutes.js` |
| 模板 | `views/layouts/front.ejs`、`views/partials/`、`views/pages/` |
| 樣式來源 | `public/css/input.css`；Tailwind CSS 4 |
| 樣式產物 | `public/css/output.css`，由 build 產生，不手改 |
| 前端互動 | 瀏覽器全域 Vue 3 CDN＋`public/js/`，不是 React／Vite 專案 |
| 共用腳本 | `auth.js`、`api.js`、`notification.js`、`header-init.js` |
| 分頁腳本 | `public/js/pages/index.js` 等 |
| 資料庫 | SQLite／better-sqlite3；`src/database.js` |

先閱讀 [ARCHITECTURE.md](ARCHITECTURE.md)、[FEATURES.md](FEATURES.md)、[DEVELOPMENT.md](DEVELOPMENT.md)，再提出實作計畫。不要為了套皮直接引入新框架或重做 API。

現有前台 layout 的 main 使用最大寬度與固定 padding，需規劃首頁寬幅區塊與內頁容器的差異。現有 CSS 使用玫瑰／奶油色 tokens，且有全域 body 樣式；變更時注意後台也可能受到影響。

### 必須保留

- 以既有 API 的商品名稱、圖片、價格、庫存及分頁資料驅動畫面；樣張「8件／1頁」不是將 API limit 改成 8 或移除分頁的授權。現有首頁腳本使用 limit 9。
- 保留 `#app` 掛載、Vue 綁定、`data-product-id`、`data-order-id`、`data-payment-result`、分頁腳本載入與必要 DOM 入口。
- 保留 Header 的 `auth-nav`、`cart-badge`、`orders-link` 與登入／管理員／會員導覽行為；必要標記更動須同步檢查腳本。
- 訪客 session 與會員 JWT、headers、購物車所有權與合併行為不變；合併只在成功註冊／登入後觸發。
- 加購、修改數量、移除、庫存檢查、登入／註冊、結帳與訂單權限繼續使用既有流程。
- 結帳仍為收件人姓名、Email、地址三欄，不新增電話、送達日、留言等沒有功能依據的必填欄位。
- 伺服器 `src/utils/pricing.js` 為計價來源：小計大於 0 且未滿 500 收 150，滿 500 免運，空車運費 0。
- 保留建單、品項名稱／價格快照、扣庫存與清空購物車的交易；查詢付款不重複扣庫存。
- 付款成功只依伺服器驗證；URL `payment=success` 不是付款證明。訂單狀態維持 `pending`、`paid`、`failed`。
- 不將「前往付款」改造成沒有後端依據的完整付款重試；已操作付款時先查詢狀態。
- 保留 API response 的 `data`、`error`、`message` 與既有 request／response 欄位。
- 訂閱商品仍是既有商品，不新增週期扣款。花藝旅誌仍為首頁內文，不新增文章或旅遊功能。

## 6. 素材、Skill 與環境注意事項

### 素材與外部依賴

- `assets/` 有 `florist.png`、`ikebana.png`、`lily.png`、`wreath.png`、`postmark.png`、`postmark.svg`。
- 前四張為既有設計示意照片的獨立副本；不是實際海外據點、採購地或商品實物保證。
- 其餘 6 件商品照片仍用既有 Unsplash 遠端引用。先確認新 Session／瀏覽器可載入，不藉更換資料庫或 seed 圖片掩蓋素材問題。
- 設計示意商品圖與 API 現有 `image_url` 可能不同；切版計畫需明列素材呈現對應，不直接修改商品資料來配稿。
- 字型、Vue CDN、遠端圖片都可能受網路影響；不能只憑本地 PNG 正常就判定網站可用。
- `shaders/` 是 Pencil 材質來源，不是可直接貼進 CSS 的網站實作。後續提出輕量且可維護的對應方式，再比對視覺；不要把整頁截圖當作實作。
- `docs/design/` 是設計交付路徑，不是 Express 的既有靜態目錄；若要放入 `public/`，先在計畫列出複製與引用方式，不移動或破壞原交付物。
- 保留現有花藝圖片，不重新生成或替換，除非使用者另外同意。

### Skill 與 Pencil MCP

- 本機 `.agents/skills/frontend-design/SKILL.md` 存在；設計延伸與前端套皮需搭配此 Skill。
- 新 Session 先確認 Pencil app 開啟、MCP 已連線，再透過 MCP 讀取原檔與上述節點。工具可見不代表當下連線或權限正常。
- .pen 透過 Pencil MCP 讀取，不以一般文字工具讀取、重寫或手動拼接。
- 本次唯讀檢查時，`.agents/skills/ecpay/AGENTS.md` 與 `SKILL.md` 不存在；不要沿用舊交接「已安裝」的歷史結論。
- 後續若涉及金流相關工作，依 [README.md](README.md) 安裝指令取得本地 ECPay Skill，閱讀其 AGENTS／SKILL 與 references 並核對官方規格；Skill 原始碼不納入專案版控。本輪只寫文件，未安裝或重串金流。

### 環境與 workdir

目前指定範圍已通過 Sandbox 寫入驗收。後續 `exec_command.workdir` 優先固定為本文件第 1 節的 Worktree 根目錄，使用相對路徑操作；若權限錯誤再現，先停止並唯讀確認，不改 ACL 或安全設定。

此環境驗收不等於新 Session 的工具連線、依賴、字型或網站啟動已完成驗證。只做接手所需的最小確認，不無故重跑 Course01 全部金流流程。

## 7. 下一個 Session 的讀取與執行順序

1. 閱讀根目錄 [AGENTS.md](../AGENTS.md)、[README.md](README.md) 與本文件。
2. 閱讀 [設計 README](design/v2.1/README.md)、[screens.json](design/v2.1/screens.json)，查看首頁、元件與質感預覽，再以 Pencil MCP 核對原檔。
3. 閱讀 [ARCHITECTURE.md](ARCHITECTURE.md)、[DEVELOPMENT.md](DEVELOPMENT.md)、[FEATURES.md](FEATURES.md) 及實際前台模板／腳本；文件與實作不一致時先核對現行程式。
4. 閱讀 [ACCEPTANCE-01.md](ACCEPTANCE-01.md)、[TESTING.md](TESTING.md)；[HANDOFF-02.md](HANDOFF-02.md) 只補充歷史基底背景。
5. 唯讀確認最新 Git 狀態、Worktree、Skill、Pencil、素材與必要啟動條件，不覆寫既有 .env、不自行改依賴或提交。
6. **先提出切版計畫與驗收標準，等待使用者確認後才開始實作。**

切版計畫至少包含：

- 首頁、共用 Header／Footer、商品卡及 tokens 的檔案範圍與分批順序。
- 目前 layout、CSS、Vue 與 API 互動如何保留，不以重構商業邏輯配合外觀。
- 第 3 節各未設計頁面／狀態的延伸方案、待確認決策與是否需要補充畫面。
- 桌面、手機、平板及極窄螢幕的驗收寬度、文字換行、長名稱及商品數變化。
- 字型與素材載入、明信片裁切、紙墨質感的實作策略。
- 隔離資料庫、功能回歸、瀏覽器檢查與核准範圍 E2E 的安排。
- 已知限制、受影響的後台共用樣式與人工審核節點。

不要把「延伸方案」當成已獲核准的完整設計，也不要先寫完全部內頁再要求確認。

## 8. 驗收、風險與禁止任意修改的範圍

### 後續完成標準

- 首頁在桌面／手機對照 V2.1 原檔與最終 PNG，品牌、字體、攝影、商品卡、明信片及郵戳規則一致。
- 核准的其他頁面／狀態延伸已完成；未核准項目明確列為待辦，不宣稱全站設計或實作已完成。
- RWD、長文字、圖片比例、價格與按鈕對齊、空／載入／錯誤狀態可用；不水平溢出，不依靠固定頁高裁切內容。
- 鍵盤操作、可見焦點、表單 label、錯誤訊息、圖片替代文字與 reduced motion 經實際檢查。
- 商品、訪客／會員購物車、登入／註冊、結帳、訂單及核准付款場景不退化；管理員入口與後台不被共用樣式破壞。
- 完成與改動相稱的自動測試、`npm run css:build`、隔離瀏覽器及核准範圍 E2E，記錄實際結果，不以 Course01 歷史通過結果替代。
- 只有核准的呈現層變更，沒有意外資料、產物、依賴或安全設定修改；交付人工審查，不自行 commit 或 push。

### 測試隔離與金流邊界

- 自動測試一律記憶體資料庫；`vitest.config.js` 已設定 `NODE_ENV=test` 與 `DATABASE_PATH=:memory:`。
- 瀏覽器驗收也另設 `DATABASE_PATH=:memory:`、獨立瀏覽器 context 與程序級測試設定；不得污染既有 `database.sqlite`。
- `npm test` 的付款回歸使用模擬，不聯絡真實綠界；歷史 7 檔 63 項結果見既有文件，本輪未重新執行。
- 不在接手或單純外觀規劃時立即重跑完整付款；切版完成後依核准計畫統一回歸。
- 外部 staging 交易、完整金流／E2E 應明列在計畫及授權範圍；不得切正式環境或進行真實扣款。
- 原有缺漏仍見 [ACCEPTANCE-01.md](ACCEPTANCE-01.md)：背景通知、付款重試、取消／退款／逾期釋放庫存、出貨及正式部署安全等，不因套皮而視為完成，也不順手擴充。

### 禁止順手修改

- `src/database.js`、`src/routes/`、`src/middleware/`、`src/utils/ecpay.js`、`src/utils/pricing.js`、`src/utils/mergeGuestCart.js` 及既有測試契約。
- 既有資料庫、環境變數檔案、金流參數、認證與所有權、庫存交易及 API 格式。
- 套件／框架架構、`package.json`／lockfile、測試 fixtures 與安全設定，除非先說明必要性並獲授權。
- V2 備份與已核准設計原檔；不要在切版時擅自重新設計。
- 不手改 `public/css/output.css`；只透過既有 CSS build 產生。
- 不執行 Git commit、push、reset、clean、合併或修改全域 Git 設定；Git 內容由使用者審核決定。

本次交接只寫文件：沒有執行網站、CSS build、功能測試或金流測試，也沒有修改正式設計稿或程式碼。交接文件本身仍待人工審核；設計驗收已完成，兩者狀態不可混淆。