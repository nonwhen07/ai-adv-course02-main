# 測試規範與指南

## 執行

```bash
npm test
npm run css:build
```

目前 7 個測試檔共 63 項。測試一律由 vitest.config.js 指定 NODE_ENV=test、專用 JWT_SECRET、管理員測試帳密與綠界 staging 設定。
src/database.js 在 NODE_ENV=test 下強制使用 :memory:，即使 DATABASE_PATH 指向其他檔案亦不讀寫。程序結束即釋放資料，不會寫入既有 database.sqlite。

## 測試檔案

| 檔案 | 範圍 |
|------|------|
| auth.test.js | 註冊、重複信箱、登入與個人資料 |
| products.test.js | 商品列表、分頁、詳情與 404 |
| cart.test.js | 訪客與會員購物車 CRUD |
| orders.test.js | 建立、列表、詳情、空車與權限 |
| adminProducts.test.js | 商品 CRUD 與後台權限 |
| adminOrders.test.js | 訂單詳情、列表與篩選 |
| baseline.test.js | 運費門檻、資料隔離、購物車銜接、庫存、付款表單、官方向量、簽章／交易／金額驗證、重複查詢與錯誤處理 |

每個檔案自行準備需要的帳號與資料，不依賴其他測試檔的執行順序。fileParallelism=false 僅表示不平行執行檔案；原先的 sequence.files 不是有效排序設定，已移除。
baseline.test.js 每案建立專用帳號與商品，模擬 fetch 僅用於自動化付款回歸；每案結束還原，npm test 不會聯絡真實綠界服務。
官方 5 組 AIO 向量已存於 tests/fixtures/ecpay-aio-vectors.json，測試不依賴 skill 安裝路徑。

## 瀏覽器／綠界驗收

完整紀錄見 [ACCEPTANCE-01.md](./ACCEPTANCE-01.md)。本輪使用隔離記憶體伺服器與獨立 Chrome context，完成實際綠界 staging 信用卡模擬付款、3D OTP 及 QueryTradeInfo 查詢。

PowerShell 啟動隔離環境範例（只影響當前程序）：

```powershell
$env:DATABASE_PATH=':memory:'
$env:JWT_SECRET='replace-with-a-disposable-test-secret'
$env:PORT='3101'
$env:BASE_URL='http://localhost:3101'
$env:FRONTEND_URL='http://localhost:3101'
$env:ECPAY_ENV='staging'
node server.js
```

使用獨立瀏覽器設定檔／context；暫存資料放 .tmp/。停止 server 即清除本機記憶體測試資料。不要對既有 database.sqlite 執行驗收或測試。
新 clone 請先 npm install、npm run css:build。註冊端點仍以 bcrypt 10 rounds 運作，只有 seed admin 在 NODE_ENV=test 時使用 1 round。
