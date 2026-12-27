# 01 基底驗收紀錄

驗收日期：2026-12-26；同日交接核對，未重跑功能測試。Course01 已達 Course02 開發所需的本機基底條件，不代表正式商用驗收。範圍：保留現有網站與版型，補齊可用的本機信用卡測試付款流程；不進行 02 Figma 套皮。

## 結果

- 自動測試：7 檔案、63 項通過；原有 32 項全部保留並通過，新增 31 項回歸驗證。
- CSS：npm run css:build 通過。
- 官方 AIO SHA256 測試向量：5 組通過；獨立副本位於 tests/fixtures/ecpay-aio-vectors.json，測試不依賴本機 skill 安裝。
- 瀏覽器：獨立無頭 Chrome + 暫存 Playwright；首頁 Vue 載入正常，前台流程未見本機 JavaScript 錯誤。
- 綠界：staging 信用卡模擬付款與 3D OTP 1234 完成。實際 QueryTradeInfo 回應驗證成功，本機訂單顯示 paid。
- 本機與綠界金額：商品 400 + 運費 150 = 應付 550，三者一致。
- 驗收交易：MerchantTradeNo F2c96cfb71738427cb38；本機 order_no ORD-20261226-1D623。僅為公開 staging 帳號下的隔離交易，沒有實際扣款或出貨。

## 已實作且已驗證

| 項目 | 證據 |
|------|------|
| 註冊、登入、商品、購物車、訂單、後台 API | 原有 32 項 API 測試通過 |
| 運費 | 0、400、499、500、501 元邊界測試；400 元瀏覽器結帳與綠界 550 元金額實測 |
| 訪客轉會員 | 瀏覽器註冊後保留商品；API 驗證登入合併、錯誤帳密不轉移、重複登入不重複合併、不同使用者隔離 |
| 庫存與訂單 | 下單扣庫存並清空購物車；不足時不建單；重複付款查詢不再扣庫存 |
| 查詢付款 | 驗證回應 CheckMacValue、MerchantID、MerchantTradeNo、TradeAmt、信用卡 PaymentType；不符或網路失敗時保持 pending |
| 付款狀態與權限 | 他人不能查詢付款；已付款不重複聯絡綠界；非 pending 不重新產生付款表單 |
| 除錯 API | PATCH /api/orders/:id/pay 預設關閉；僅顯式啟用、NODE_ENV 非 production 且 ECPAY_ENV=staging 時才能使用 |
| 付款頁 | ChoosePayment=Credit；長中文商品名安全截斷；無交易編號舊訂單清楚拒絕 |
| 前台 | 商品詳情、加購物車、錯誤登入提示、訪客註冊後結帳、訂單 paid 畫面、已付款重新載入，以及網址偽造 payment=success 不會顯示假成功，均經 Chrome 操作 |
| 後台 | Chrome 管理員登入、商品管理頁、已付款訂單篩選及詳情通過 |

## 實測方式與限制

1. 本機使用 PORT=3101、DATABASE_PATH=:memory: 及專用 JWT_SECRET 啟動，不讀寫既有 database.sqlite。
2. 建立獨立的 400 元商品與測試帳號，收件資料使用 example.com 與虛構測試地址。
3. 從本機結帳進入綠界 staging。現行頁面點「立即付款」會提示這是測試環境；使用頁面提供的「測試付款請點此」，於新分頁填入測試卡並送出。
4. 測試卡 4311-9522-2222-2222、有效期 12/30、安全碼 222；完成模擬發卡行 OTP 1234。
5. OTP 分頁完成後關閉；此次另開本機 /orders/:id?payment=pending，驗證頁面自動呼叫實際 QueryTradeInfo，簽章核對後顯示已付款。綠界「返回商店」按鈕點擊導回未單獨驗證。
6. 截圖與暫存瀏覽器狀態只留於被忽略的 .tmp/；已停止驗收 server，銷毀本機記憶體測試資料，並移除暫存登入狀態與訂單中繼資料。公開綠界 staging 的交易紀錄可能仍保留。
7. CUA 與 Windows Computer Use 皆因 sandbox helper 初始化失敗，故改用獨立 Playwright；沒有變更系統、瀏覽器或全域 Git 設定。

## 未驗證（不代表已完整實作）

- ATM、CVS、BARCODE、WebATM、BNPL、其他錢包：本輪未驗收，付款表單先指定信用卡。即使綠界頁面另外顯示錢包選項，也不代表已驗證。
- 舊資料庫檔案升級實測：新增 shipping_fee 預設 0，設計上不改舊單總額；本輪未操作使用者既有資料庫。
- 真實扣款、正式環境、實際銀行授權與行動裝置皆不在本輪驗收內。
- 除錯付款 API 的顯式啟用與 production 封鎖分支、真實 15 秒逾時情境未獨立實測；已驗證的是預設關閉與模擬網路失敗。

## 缺漏／已知故障與延後處理（02 收尾追蹤）

依使用者決定延後，不在本輪擴充商業規則。下列包含尚未實作或仍會故障的情境，不列為通過：

- /ecpay/notify 尚未實作；localhost 無法接收綠界背景通知，通知驗簽、重送與非同步入帳皆未驗收。

- 同一 MerchantTradeNo 再次送 AIO 會收到重複編號（實測 10300028）；「前往付款」不是完整付款重試機制，尚需付款嘗試模型與重試規則。首次送單後，優先查詢付款狀態。
- 未付款／失敗訂單的取消、逾期、庫存釋放，以及退款、對帳與出貨流程。
- 正式環境與非即時付款的公開 HTTPS ReturnURL、背景通知、冪等與查詢節流。官方建議信用卡尚未收到通知時等候查詢，銀行結果可能延遲，不宜密集點擊查詢。
- 現有商品被購物車引用時直接刪除可能觸發外鍵錯誤；應另決定拒絕刪除或軟刪除規則。
- 合併購物車保留原數量；若超出即時庫存，下單時拒絕並要求調整，尚未加入專用合併提示。
- 商品價格變動時，結帳預覽與送出間的告知／再次確認規則。
- 公開付款頁沿用 UUID 入口；付款入口的所有權與有效期設計、登入 redirect 限制、完整輸入型別驗證與正式部署防護需另行處理。
- JWT_SECRET 現有 .env 仍為範例值；本輪測試以獨立程序的專用 secret 覆寫，未改動私人 .env。正式部署前須自行設定。

## 官方規格與 Skill

- 安裝：git clone https://github.com/ECPay/ECPay-API-Skill.git .agents/skills/ecpay
- 已讀取 ecpay SKILL.md、AGENTS.md、AIO 與 CheckMacValue 指南，並核對官方現行規格：
  - https://developers.ecpay.com.tw/2858.md
  - https://developers.ecpay.com.tw/2862/
  - https://developers.ecpay.com.tw/2890/
  - https://developers.ecpay.com.tw/2878/
- SimulatePaid 是通知回傳標記；不可按歷史計畫直接在建立訂單表單加入 SimulatePaid=1 來當作完成付款。
- archive 文件維持歷史內容，不作為現行規格。

## 交接與證據保存

- 下一階段請先讀 [HANDOFF-02.md](./HANDOFF-02.md)，再依需要讀本文與現有架構／測試文件。
- 交接核對：3101 驗收伺服器未監聽；暫存登入狀態與訂單 JSON 已不存在。`.tmp/` 仍有截圖、一次性腳本與 Playwright 安裝，均被 Git 忽略；腳本依賴已刪除的狀態，不是可直接重跑的正式 E2E 測試。
- 截圖為本機補充證據，未納入 Git；新 clone 應以本文、測試與重新驗收為準。
