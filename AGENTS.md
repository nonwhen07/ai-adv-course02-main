# 專案工作規則

- 修改前閱讀 docs/README.md；目前只維護 01 基底，02 Figma 套皮另行授權。
- 綠界相關工作使用 .agents/skills/ecpay/AGENTS.md 與 SKILL.md，依 references/ 核對官方最新規格。
- Skill 缺少時，依 docs/README.md 的安裝指令安裝；不要把 skill 原始碼納入本專案版控。
- 自動測試一律使用記憶體資料庫；瀏覽器驗收另設 DATABASE_PATH=:memory:，不得污染既有 database.sqlite。
- docs/plans/archive/ 僅供歷史參考，先核對是否已實作。現行驗收範圍見 docs/ACCEPTANCE-01.md。
- 文件矛盾、需求不清或 sandbox 權限問題先回報；同症狀連續重現 2～3 次先檢查執行環境。
- 不執行 git commit、push、reset、clean，不修改系統或全域 Git 設定。
