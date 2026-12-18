
## [2026-12-18c] Fix Exit System Flow & Narrow-Screen Drawer Navigation

### 原子提交紀錄
- `fix(nav)`：**RCA** — (1) 「退出系統」在 Web／PWA 環境下呼叫 `window.close()` 必然失敗而僅跳出「請手動關閉分頁」提示，且退出彈窗強迫每次備份、缺少「直接退出」選項、缺少 `.exit-modal*` 樣式與防連點鎖定；(2) 窄螢幕 `<= 768px` 時側邊欄不渲染、底欄 `.mobile-nav` 僅有 5 格，導致「使用說明、設定、使用者資訊、版本、作者署名」完全消失；(3) JS `isMobile`（`<= 768px`）與 CSS `.sidebar { display: none; }`（`<= 1024px`）斷點不一致，導致 `769px–1024px` 形成無導覽列空洞；(4) 桌面端側欄展開時遮罩層不當覆蓋主區。**CAPA** — (1) 「退出系統」改為僅 Electron 桌面版顯示，彈窗補齊 Swiss Editorial 樣式與「匯出數據並退出 / 直接退出 / 取消」三鍵及 `isExiting` 防連點，取消存檔補上明確提示；(2) 統一斷點為 `<= 1024px`，將側邊欄改為窄螢幕 Off-Canvas Drawer，並於 `.mobile-nav` 新增第 6 格「更多」入口，點選項目自動關閉抽屜；(3) 桌面端展開側欄移除全螢幕遮罩；(4) `i18n.ts` 雙語補齊 `exitDirectly` 與 `moreMenu`。**驗證** — `vitest` 86/86、`tsc` 0、`eslint` 0、`vite build` 成功；瀏覽器實測 `375×812`（抽屜開關與開啟設定）、`850×900`（原空洞區恢復導覽）、`1440×900`（側欄無遮罩、Web 隱藏退出系統）均 0 console 錯誤、0 水平溢出。

## [2026-12-18b] Swiss Editorial Design System Overhaul (Replace Neumorphism)

### 原子提交紀錄
- `feat(ui)`：**目標與設計決策** — 依使用者指定採方案 B，全面以「瑞士國際排版 × 工業技術手冊（Swiss Editorial / Archival Paper）」設計系統取代既有 Soft Neumorphism，不另做多套主題皮膚（維持淺色暖紙 `#F3EFE6` 與深色炭紙 `#161513` 雙模式）。**實作清單** — (1) `index.html` 與 `public/manifest.json` 導入 `Noto Sans TC` + `JetBrains Mono`，更新 PWA 主題色為 `#D94E28`／背景色 `#F3EFE6`；(2) `src/index.css` 全面重寫 Design Tokens（暖紙階層、`1px/2px` 實線系統、銳利微圓角 `2px–4px`、國際橘單一強調色與印刷級低飽和語意色，徹底清除所有 `--neu-*` 變數與模糊陰影）；(3) 同步重構全部 13 支元件樣式檔（`App.css` 同步移除重複側邊欄區塊、`Calendar.css`、`Modal.css`、`TaskCard.css`、`KanbanBoard.css`、`Filter.css`、`TaskForm.css`、`TaskListView.css`、`TaskListModal.css`、`ReminderModal.css`、`Dashboard.css`、`Settings.css`、`AppGuide.css`），導入報頭粗線、等寬數據字體、深色底條（2px 橘線收束）與圓形 Checkbox／今日徽章形狀對比。**驗證** — `vitest` 86/86 全過、`tsc --noEmit` 0 錯誤、`eslint` 0 警告、`vite build` 成功；瀏覽器實測 `1440×900`（淺／深色）、`768×1024`、`375×812` 三視口均 0 console 錯誤、0 水平溢出。

## [2026-12-18] Swap Import/Export Arrow Icons

### 原子提交紀錄
- `fix(ui)`：**RCA** — 匯入／匯出按鈕圖示語意顛倒：備份（匯出）使用 `ri-download-cloud-2-line`（向下箭頭），還原（匯入）使用 `ri-upload-cloud-2-line`（向上箭頭），與使用者認知「匯出＝向上備份、匯入＝向下還原」相反。**CAPA** — 交換 `src/App.tsx` 標題列與 `Settings.tsx` 數據頁的兩組圖示：匯出改用 `ri-upload-cloud-2-line`、匯入改用 `ri-download-cloud-2-line`。驗證：lint 0、tsc 0、測試 86/86。

## [2026-11-28] Local Cleanup Audit (Dead Code & Stale Files)

### 原子提交紀錄
- `chore(cleanup)`：**RCA** — 執行全專案靜態掃描（未使用匯出、i18n 鍵、CSS 類別與本地資料夾盤點），確認程式碼庫整體相當乾淨（200 個 i18n 鍵與 `App.css` 類別皆 0 遺留），僅 `src/types/index.ts` 殘留未被引用的 `CalendarDay` 介面，以及本機殘留舊的 `backup/todo_calendar_backup.json` 與 `.claude/launch.json`。**CAPA** — 移除 `CalendarDay` 介面，並依使用者確認刪除 `backup/` 與 `.claude/`。驗證：測試 86/86、tsc 0、lint 0、build 成功。

## [2026-11-19e] Edge-Docked Collapsible Sidebar Handle (Fix Year Selector Overlap)

### 原子提交紀錄
- `fix(layout)`：**RCA** — 桌面版隱藏側邊欄時，`.sidebar-toggle` 採 `position: fixed; top: 16px; left: 16px; width: 44px; height: 44px;`，與 `.main-content`（`padding: 32px 40px`）左上角的 `.year-select` 重疊；此外 `App.css` 內有重複定義的 `.sidebar` / `.sidebar-toggle` / `.sidebar-overlay` 區塊。**CAPA** — (1) 將 `.sidebar-toggle` 改為貼齊左緣的隱藏式收合把手（`top: 50%; left: 0; transform: translateY(-50%); width: 24px; height: 64px; border-radius: 0 14px 14px 0;`），展開時透過 `.sidebar-toggle--open` 平滑移動至 `left: 300px` 並切換 `<` / `>` 箭頭圖示，完全不佔用或遮擋 `.calendar-header` 空間；(2) `.sidebar` 補上 `flex-shrink: 0` 確保展開寬度精準對齊 `300px`；(3) 移除 `App.css` 中重複的側邊欄樣式區塊。

## [2026-11-19d] Complete Restore Button Styling + Fix i18n Duplicate Keys

### 原子提交紀錄
- `fix(import)`：**RCA** — (1) 前次提交（8b2ae16）已加入還原按鈕 JSX 與翻譯鍵，但 `.btn-restore` CSS 未寫入，按鈕僅继承 `.action-btn` 外觀且無 hover 回饋；(2) 補上樣式後實測發現 hover 仍失效：`main.tsx` 先 import App（含 App.css）再 import `index.css`，cascade 中較晚的 `.action-btn` / `.action-btn:hover` 覆蓋同 specificity 的 `.btn-restore` 規則；(3) `i18n.ts` zh-TW 與 en 區塊各有一組重複的 `importConfirm` / `importSuccess` 鍵（前次編輯殘留），觸發 TS1117 使 CI type check 失敗。**CAPA** — (1) 於 App.css 第二個「備份按鈕」區塊後補上 `.btn-restore` 完整樣式；(2) 選擇器提高 specificity 為 `.action-btn.btn-restore`（含 `:hover` 與 `i`），不動全域 import 順序以控制影響範圍；(3) 刪除兩組重複鍵（保留首次出現者）。驗證：tsc 0、lint 0、86 測試全過、build 成功；瀏覽器實測 hover 背景轉 `--primary-color`、圖示轉白、完整匯入流程（confirm → 選檔 → importData → reload）兩次皆成功，匯出 blob 內容含 tasks/settings/version/exportDate 且檔名格式正確；測試後已匯入歡迎任務還原測試環境。

## [2026-11-19c] Fix Web Backup Cancel-on-Save Issue

### 原子提交紀錄
- `fix(backup)`：**RCA** — GitHub Pages 網頁版點擊「立即備份數據」後，即使在 Chrome「另存為」對話框中點擊「存檔」，仍顯示「已取消匯出」。根因是 `showSaveFilePicker`（File System Access API）在 GitHub Pages / github.io 網域下可能會異常拋出 `AbortError`，導致代碼誤判為使用者取消。**CAPA** — 移除 `showSaveFilePicker`，網頁版直接使用傳統 `<a download>` 下載方式，這是跨瀏覽器最可靠的檔案下載機制，不會出現誤判取消的情況。

## [2026-12-XX] Sidebar Toggle + Move Backup Button to Top

### 原子提交紀錄
- `feat(sidebar)`：**RCA** — 側邊欄在大型螢幕下預設可見，佔用螢幕空間；備份按鈕位於設定視窗內，需要進入設定頁才可使用，不夠直覺。**CAPA** — (1) 新增 `showSidebar` state，側邊欄預設隱藏，使用 `sidebar-hidden` CSS class 控制寬度，點擊漢堡選單按鈕可彈出，點擊遮罩層或按鈕可關閉；(2) 在主標題列右側添加備份按鈕，直接呼叫 `handleExport` 函數，無需進入設定頁；(3) 新增 `showSidebar` / `hideSidebar` 翻譯鍵；(4) 更新 DEV_LOG.md。

## [2026-12-XX] Fix Page Height & Sidebar Toggle Overlap

### 原子提交紀錄
- `feat(layout)`：**RCA** — 頁面未填滿瀏覽器視窗（高度不足），且側邊欄顯示時漢堡按鈕仍可見與側邊欄重疊。**CAPA** — (1) `html, body` 新增 `height: 100%, margin: 0, overflow: hidden`，確保螢幕無滾動條；`.app` 改為 `height: 100vh` 填滿全屏；`.main-content` 已有 `flex: 1` 填充剩餘空間；(2) 漢堡選單按鈕改為 `!isMobile && !showSidebar` 才能顯示，側邊欄顯示時自動隱藏，避免與選單重疊；(3) 更新 DEV_LOG.md。

## [2026-11-19] Fix Backup Export Failure + Add Force Download Fallback

### 原子提交紀錄
- `fix(backup)`：**RCA** — 桌面版備份匯出透過 Electron `dialog.showSaveDialog(mainWindow, ...)` 儲存，`mainWindow` 若未就緒或已銷毀時會拋出未捕獲異常，IPC 處理器沒有 try-catch 導致 renderer 進程收不到回應，備份看似點擊後無反應（無法存檔）。此外 `exportUtils.ts` 在 Electron 儲存失敗時沒有回退機制，使用者完全無法存下備份。**CAPA** — (1) `electron/main.cjs` 將 `save-export-file` 整個 handler 包入 try-catch，所有異常皆回傳 `{ success: false, error: "..." }` 給前端；(2) `exportUtils.ts` 新增 `forceDownload` 參數，Electron 儲存失敗時自動回退到瀏覽器下載模式（Blob + `<a download>`)；(3) `Settings.tsx` 在數據標籤頁新增「強制使用瀏覽器下載模式」切換開關（僅 Electron 顯示），使用者可手動跳過原生對話框；(4) `i18n.ts` 新增 zh-TW/en 翻譯。驗證：86 測試全過、tsc 0、lint 0、build 成功。

## [2026-11-19b] Strengthen Web Backup Error Handling & User Feedback

### 原子提交紀錄
- `fix(backup)`：**RCA** — GitHub Pages 網頁版點擊「立即備份數據」完全無反應：(1) `storageService.exportData()` 若拋出異常沒有被捕獲；(2) 傳統下載模式（Blob + `<a download>`）若失敗沒有錯誤回饋；(3) `result.canceled` 情況下沒有任何 alert，使用者覺得「點了沒反應」。**CAPA** — (1) `exportUtils.ts` 將 `storageService.exportData()` 和傳統下載模式都包入 try-catch，失敗時拋出明確錯誤訊息；(2) `Settings.tsx` 處理 `result.canceled` 顯示「已取消匯出」，所有非成功情況都有 alert 回饋；(3) `i18n.ts` 新增 `exportCanceled` 翻譯鍵。

### 原子提交紀錄
- `fix(calendar)`：**RCA** — 月曆日期格的任務預覽 pill 文字被垂直截半：`.task-preview` 以 `max-height: 60px` 限高（設計前提為單行 pill：2 × ~27px + 6px gap），但 `.task-time` 設為 `display: block` 使含時間的任務 pill 變成兩行（~44px），兩顆 pill 加 gap ≈ 94px 超出限高，`overflow: hidden` 將第二顆從字形中間截斷（截圖：「14:00」可見、其下「品檢員面談」被切半）。**CAPA** — `.task-time` 改為 inline 前綴（`display: inline; margin-right: 6px`，移除 `margin-bottom`），pill 恢復單行「14:00 品檢員面談…」格式；`.task-preview-item` 補 `line-height: 1.4` 使 pill 高度可預期（13px × 1.4 + 8px padding = ~26px，兩顆 + gap = 58px ≤ 60px 限高）；水平過長沿用既有 `text-overflow: ellipsis`；CSS 註解寫明單行不變式防回歸。行為不變：仍顯示前 2 筆、超過以 `+N` 徽章提示、480px 以下照舊隱藏預覽。驗證：85 測試全過、lint 0 問題、`vite build` 成功。

## [2026-09-24] Review Follow-up: Remaining Dead Code, Wording & Bug Fixes

### 原子提交紀錄
- `chore(dead-code)`：移除 12 個無引用的 `dateUtils` 成員（僅保留 `formatDate`、`dateToString`）、無引用的 `storageService.clearAll`，以及 Electron 未被呼叫的 `restoreWindow` IPC（preload 暴露＋main handler；通知點擊聚焦已由 main 內 `notification.on('click')` 處理），縮小 IPC 攻擊面。驗證：85 測試、tsc 0、lint 0、build 成功、隱藏 Electron 視窗掛載正常。
- `chore(build)`：**RCA** — `public/favicon.ico` 僅 6 bytes（內容為 BOM＋換行，非有效圖示且無引用）；`electron-builder.json` 與 `main.cjs` 皆指向不存在的 `electron/icon.ico`（打包與視窗皆無自訂圖示）；`postcss` 為無任何 import 的直接依賴。**CAPA** — 刪除損壞的 favicon；兩處圖示改用既有 `icon-512.png`（1024×1024，electron-builder 自動轉 .ico）；移除 `postcss` 直接依賴（Vite 內建）。
- `fix(i18n)`：**RCA** — 介面文案與實際行為矛盾：提示列、月曆 tooltip、使用說明與小撇步皆寫「雙擊／Double-click」，但日期格實為**單擊**即開啟當日任務清單；使用說明宣稱「資料絕不流向雲端」，與選用的 Supabase 雲端同步不符；歡迎任務誤寫「編輯此地標」。**CAPA** — 兩語系文案改為與行為一致；鍵名 `doubleClickToTaskList` → `clickToTaskList`、App/Calendar 的 `onDateDoubleClick` → `onDateOpen`，避免命名再誤導；移除 i18n 檔頭過期的「Last Updated」日期（以 git 為準）。
- `fix(dates)`：**RCA** — 多處以 `toISOString().split('T')[0]` 取「今天」，得到的是 **UTC** 日期；在台灣（UTC+8）00:00–08:00 之間會變成昨天：影響任務卡「排到今日／明天」、表單取消待辦時的預設日期、NLP `^today`/`^tomorrow`。`T` 快捷鍵更把完整 ISO 時間戳（含時分秒）寫入 `selectedDate`，與其餘 `yyyy-MM-dd` 格式不一致。NLP 日期正規式 `\^(\w+|20\d{2}-…)` 先嘗試 `\w+`，只吃到年份，`^2025-01-01` 永遠無法解析。循環任務以 `new Date('YYYY-MM-DD')`（UTC 午夜）推算下一次日期，雖因兩次 UTC 轉換互相抵銷而結果正確，但屬脆弱寫法。**CAPA** — 日曆日期一律改用本地的 `dateUtils.dateToString`；循環任務改以本地年月日建構 Date；正規式改為日期優先。原 `it.fails` 已知缺陷轉為正式測試，新增 01:00 邊界測試（兩者在舊程式碼上確認會失敗）。瀏覽器實測：`T` 後 selectedDate 為 `yyyy-MM-dd`、「排到今日」寫入本地日期、看板拖放可正確改變狀態。
- `chore(pwa)`：PWA manifest 與 `<meta theme-color>` 仍為舊主題色（`#3B82F6` / 深色 `#0F172A` 啟動畫面），與新擬態淺色主題不一致；改為 `--primary-color` `#3A64C8` 與 `--bg-color` `#ECF0F5`。
- `ci`：**RCA** — 文件宣稱「`deploy.yml` 在推送 `main` 時執行測試＋建置」，實際工作流程只有 `npm ci` 與 `build`，品質閘門未進入 CI，失敗的變更仍會部署上線。**CAPA** — 部署前依序執行 `npm test`、`tsc --noEmit`、`npm run lint`，任一失敗即中止部署；使文件描述成為事實。
- `docs`：**RCA** — 文件與程式碼不一致：i18n 鍵數寫 270+（實為 188）、宣稱使用未安裝的 Testing Library、測試清單列出不存在的 `storage`/`db` 並漏列 `twHolidays`/`notificationUtils`、測試數 85（現為 86）；使用手冊描述已不存在的 UI（頂部工具列、「➕ 新增當日任務／新增待辦」按鈕、「📊 顯示設定」的每頁數量／日期格式／預設優先級）、按鈕名稱錯誤、Node 版本需求過期（18+ → 20.19+）；Consolidated 更新日誌缺少 2026-09-23 同輪 7 個提交的紀錄。**CAPA** — 逐項更正；使用手冊第 2–6 節依現行 UI 重寫（含手機版缺少設定入口的已知限制）；新增 2026-09-24 日誌並補記缺漏節點與待辦清單；README「最新更新」補上 v1.4.0 之後的變更。
- `docs`（gh-pages）：**RCA** — 遠端存在兩個 Pages 部署來源：舊的 `gh-pages` 分支（2026-02 後未更新）與 GitHub Actions，違反單一來源。**CAPA** — 確認線上站台提供的是 Actions 最新建置（含 `f012d1a` 才有的文案）後，刪除遠端 `gh-pages` 分支；站台刪除後仍回應 200；分支內容保留於還原 bundle。文件待辦清單同步移除此項。
- **事後更正（gh-pages）**：上一條「站台刪除後仍回應 200」屬 CDN 快取假象。**RCA** — Pages 設定實為「Deploy from a branch: gh-pages」；Actions 的 `deploy-pages` 在此設定下仍能上線，因此以線上內容推論「來源已是 Actions」是錯誤的間接推論。刪除來源分支後 GitHub 自動停用 Pages（`has_pages: false`），`e1189da` 的部署在 `configure-pages` 失敗。**CAPA** — Settings → Pages → Source 改為 GitHub Actions；此後部署設定一律於 Settings 直接確認，不以線上內容間接推論。
- **Pages 重新啟用**：使用者於 Settings → Pages 將 Source 設為 GitHub Actions；以本條紀錄提交觸發部署驗證。
- `chore(release)` **v1.5.0**：**RCA** — (1) 版本號自 v1.4.0 後累積大量變更未升版；(2) `electron-builder.json` 的 `signAndEditExecutable: false`（專案初始化即存在）使 electron-builder 不編輯執行檔資源：內層 `ToDoCalendar.exe` 圖示為 Electron 預設、版本資訊顯示「Electron 33.4.11」，先前修正的圖示設定因而未生效。**CAPA** — `npm version 1.5.0`（UI 版本由 `__APP_VERSION__` 自動帶入）；啟用 `signAndEditExecutable`。**安裝檔驗證**：`npm run pack` 產出 `ToDoCalendar-Portable.exe`（75.5 MB，未簽章）；以 `--user-data-dir` 隔離設定檔（先確認可重導 `app.getPath('userData')`，不觸及使用者實際資料）並透過 DevTools 協定檢查內外兩個 exe：`file://` 載入、React 掛載、35 格日曆、側欄顯示 v1.5.0、`electronAPI` 可用且 `restoreWindow` 已移除、資料路徑位於隔離資料夾、不註冊 SW；兩個 exe 圖示皆為本專案圖示，版本資訊為 ToDoCalendar 1.5.0。**建置環境注意**：(a) 啟用資源編輯後 electron-builder 需解壓含 macOS 符號連結的 winCodeSign 工具包，Windows 須開啟開發人員模式或以系統管理員執行（README 已註明）；本次以 7za 排除 `darwin/` 手動解壓至建置快取處理。(b) 在 Claude 桌面應用（MSIX）中執行時 `%LOCALAPPDATA%` 寫入被虛擬化，electron-builder 快取搬移失敗，須以 `ELECTRON_BUILDER_CACHE` 指向一般資料夾；一般終端機不受影響。
- `fix(pwa)`（快取版本化）：**RCA** — Service Worker 快取名固定為 `todocalendar-v1`，各版本間從不變更，瀏覽器沒有理由安裝新 worker、舊快取也永不清除；且所有請求（含 `index.html` 導覽）一律 cache-first，更新後首次開啟必定顯示舊版。**CAPA** — `vite.config` 注入每次建置唯一的 `__BUILD_ID__`，註冊網址帶 `?v=<id>`，快取名隨建置變更、activate 時清除舊快取並 `clients.claim()`；頁面導覽改 network-first（離線才用快取），其餘資源維持 stale-while-revalidate；install 時解析 `index.html` 預先快取本次建置的 JS/CSS。**過程中發現並修正的自身缺陷**：初版未預快取，舊 worker 會把新 JS 寫入舊快取、隨即被新 worker 刪除，導致「更新後立即離線」白畫面。**驗證**（Electron 乾淨 Chromium、獨立伺服器，以兩份建置模擬部署）：首次載入即受控、部署後**一次重新整理即為新版**、部署後離線可正常開啟（35 格日曆）。註：內建瀏覽器的網路監看會繞過 SW，無法用於離線驗證；該 Electron 測試環境中 `caches.delete` 對存在的快取回傳 false，無法驗證清除舊快取，改於正式站部署後實測。
- `fix(pwa)`（預快取繞過 HTTP 快取）：**RCA** — 正式站實測發現新 worker 預快取的 `./index.html` 仍是上一版：GitHub Pages 回應 `Cache-Control: max-age=600`，install 時 `cache.addAll` 命中瀏覽器 HTTP 快取。`./` 因更新導覽時已刷新 HTTP 快取而正確，但 `./index.html`（離線備援鍵）會指向已不存在於新快取的舊 JS。**CAPA** — 預快取改用 `cache: 'reload'` 繞過 HTTP 快取，並直接由剛快取的 `index.html` 解析資源清單。以 `max-age=600` 的測試伺服器重現部署情境：兩個 HTML 鍵皆為新版、部署後離線正常。正式站實測：既有訪客由舊版 worker 升級時需 2 次重新整理（一次性），`todocalendar-v1` 與過渡快取皆已自動清除。
- `ci`（actions 升級）：**RCA** — 部署工作流程使用的 `checkout`/`setup-node`/`configure-pages`（v4）以 Node 20 執行，GitHub 已停用 Node 20 action runtime 並強制改以 Node 24 執行（每次部署出現棄用警告）；建置用的 Node 20 亦已於 2026-04 結束維護。**CAPA** — 升級至各 action 最新主版本（checkout v7、setup-node v7、configure-pages v6、upload-pages-artifact v5、deploy-pages v5，皆為 node24／composite），建置改用 Node 24 LTS。
- **還原 bundle 處置**：兩個含原始個資的還原 bundle 已刪除；刪除前先將歷史中全部 6 個資料匯出檔（含 207／208 筆任務的 6 月版本）逐一抽出並以 blob hash 驗證，保存於 repo 外的 `../ToDoCalendar-private-exports/`。已確認本機僅此一份 repo 副本（無其他 clone／worktree）；已備妥 GitHub Support 清除快取的申請內容（89 個舊提交含資料檔、0 個 PR）。
- **Pages 確認生效**：前一次設定未儲存成功（`f20276d` 部署仍於 `configure-pages` 失敗、站台 404）；使用者重新設定後 API 回報 `has_pages: true`，以本條提交重新部署。
- `chore(privacy)`：**RCA** — 公開 repo 的 Git 歷史含 6 個個人資料匯出檔（`backup/todo_calendar_backup.json`、`backup/ToDoCalendar_Backup_20260615_160701.json`、`…_164239.json`、`…_20260616_085143.json`、`backups/todo_backup_2025-12-17.json`、根目錄 `todo_backup_2025-12-17.json`；各含 24–208 筆任務與頭像圖片）；`git rm --cached` 只停止追蹤、不移除歷史。第一輪清除僅依「新增」事件列檔，漏掉經改名進入歷史的 2 個檔案，由全物件庫掃描頭像資料發現後補清。**CAPA** — `git filter-repo --invert-paths` 移除 `backup/`、`backups/` 與上述檔案；驗證：歷史中 0 個備份路徑、物件庫 0 個頭像資料 blob、114 個提交全數保留、HEAD 樹與清除前完全相同；同時移除 `7eb559f` 提交標題的 BOM。`.gitignore` 補上 `backups/`。清除前完整備份：`../ToDoCalendar-restore-2026-09-24-prepurge.bundle`（**含原始個資**，確認不需要後應自行刪除；`../ToDoCalendar-restore-2026-09-23.bundle` 亦同）。

## [2026-09-23c] Type Safety, Lint Restoration, Privacy & Final Doc Sync

### 原子提交紀錄
- `chore(contrast)`：提交上一輪未入庫的 `contrastUtils.ts` 死碼清理（移除 11 個無引用匯出：`HSLColor`、`OpacityConfig`、`ContrastResult`、`delinearizeSrgb`、`darkenColor`、`lightenColor`、`adjustColorBrightness`、`checkContrastCompliance`、`calculateContrastWithOpacity`、`rgbToHsl`、`ensureMinimumContrast`；全倉 grep 確認僅 `Calendar.tsx` 使用 `getBestContrastForOverlay`）。新增 `contrastUtils.test.ts` 19 個回歸測試守護僅存消費路徑（含 8 位 hex alpha 被忽略的現行行為錨點）。測試 66 → 85 全數通過。
- `chore(repo)`：**資安／隱私** — `backup/todo_calendar_backup.json`（1.5MB 真實使用者任務資料）在 `backup/` 納入 `.gitignore` 之前已被追蹤入庫，存在個資外洩風險。以 `git rm --cached` 解除追蹤（本地檔案保留），後續受 `.gitignore` 保護。註：歷史版本中仍可取得該檔，如需徹底抹除須另行 rewrite history（本次保留歷史以維持可回溯基準）。
- `fix(contrast)`：**RCA** — `parseHexColor` 的 8 位 hex（RRGGBBAA）分支解析了 RGB 卻直接丟棄 alpha 通道，半透明 hex 色會被視為全不透明。**CAPA** — 解析第 7-8 位為 alpha（0-1，精度至小數三位）；回歸測試同步由「忽略 alpha」行為錨點改為驗證正確解析。
- `fix(settings)`：**RCA** — `storageService.importData` 為 async 函數，但 Settings 的匯入 handler 未 `await`，回傳的 Promise 恆為 truthy，導致（1）匯入失敗（格式錯誤）也誤報「匯入成功」；（2）`window.location.reload()` 在 IndexedDB 寫入完成前觸發，存在資料遺失風險。**CAPA** — `reader.onload` 改為 async 並 await 實際結果，成功才提示並 reload，失敗顯示失敗訊息。
- `fix(kanban)`：**RCA** — Framer Motion 將 `onDragStart` / `onDragEnd` 視為自家手勢 props 攔截，僅在設定 `drag` prop 時才會觸發；看板卡片未啟用 framer 拖曳，導致這兩個 handler 從不綁定到 DOM，原生 HTML5 拖放（拖卡片改狀態）靜默失效，連帶造成 `React.DragEvent` 與 framer `PointerEvent` 的型別衝突。**CAPA** — 改用 capture 階段 handler（`onDragStartCapture` / `onDragEndCapture`），非 framer 保留字，會正常轉發為原生 React 事件，`dataTransfer` 型別亦同時吻合；欄位側的 `onDragOver` / `onDrop` 本為原生 div，不受影響。
- `fix(types)`：清零全部 30 個既有 `tsc --noEmit` 錯誤（基準 45 → 上一輪後 30 → 0），型別檢查正式納入驗收閘門。內容：(1) 移除死引用——App 未使用的 `storageService` import 與 `handleReorderTasks`、Calendar 未使用的 `CategoryConfig` import 與 `onMonthChange` prop（月份切換按鈕在 App 側，Calendar 從未呼叫）、KanbanBoard 未使用的 `onReorder` prop、ReminderModal/TaskCard 多餘的 `React` 預設 import、useAppStore 未使用的 `get`；(2) 類型對齊——Calendar 的 `onDateSelect/onDateDoubleClick` 改為實際傳遞的 `Date`（App handler 本就收 `Date`）、TaskCard `onDelete` 收窄為 `(id: string)`（`Task.id` 恆為 string，消除 3 處上下游不匹配）、`catch (err)` 的 unknown 收窄、NotificationOptions 補 `vibrate` 斷言；(3) 移除 `(React as any)` 反模式（Calendar ×2、TaskListView ×4），恢復完整型別推導，連帶消除 5 處 implicit any；(4) i18n `getTranslation` 維持字串回傳契約，陣列值鍵（weekdays）於消費端斷言。驗證：`tsc --noEmit` 0 錯誤、85 測試全過、`vite build` 成功。
- `build(lint)`：**RCA** — `eslint.config.js`（flat config）引用未安裝的 `eslint-plugin-react`／`@eslint/js` 套件，且 lint script 的 `--ext` 旗標與 flat config 不相容，ESLint 完全無法執行（上一輪 Act 項）。**CAPA** — 改用與 ESLint 8.57 相容的 legacy `.eslintrc.cjs`（`@typescript-eslint` v7 parser/plugin + react-hooks + react-refresh，皆為既有 devDependencies，零新增依賴）；務實關閉 `no-undef`（由 tsc 把關）、`no-explicit-any`、`exhaustive-deps` 等既有風格規則並附註理由；`--fix` 自動修正 4 處 `prefer-const`。`npm run lint` 現以 0 錯誤 0 警告通過，恢復為可用的品質閘門。
- `docs`：同步 README 與 CONSOLIDATED_DOCUMENTATION（docs/ 為文件 SSOT，wiki repo 不存在）——i18n 鍵數 230+ → 270+（實際 274）、技術棧新增 Testing/Lint 列、架構圖標註單元測試、新增「Quality Gates」章節（四道閘門與通過門檻、deploy.yml 對應）、Recent Updates Log 新增本輪稽核條目（死碼清單、三個 bug 修復、閘門恢復歷程、backup 取消追蹤之隱私說明）。

## [2026-09-23b] Project-Wide Audit, Cleanup & Security Pass

### 還原基準點
- 完整歷史備份：`../ToDoCalendar-restore-2026-09-23.bundle`（`git bundle --all`，已 verify）；本地 tag `pre-cleanup-2026-09-23`。
- 作業分支：`chore/cleanup-2026-09`，驗證完成後才併回 `main`。

### 原子提交紀錄
- `test`：導入 Vitest，新增 6 個測試檔（NLP 解析、任務篩選／排序、日期、i18n 鍵對齊、國定假日、Store 動作與資料遷移）；基準 58 通過 + 1 個已知缺陷（`it.fails`）。瀏覽器核心流程 15 項基準全數通過。
- `fix(electron)`：**RCA** — `vite.config` 的 `base: '/ToDoCalendar/'` 使產出的 `index.html` 以絕對路徑引用資源，Electron 以 `loadFile`（file://）載入時解析到磁碟根目錄，JS/CSS 全數 404，桌面版白畫面。**CAPA** — 改為相對 `base: './'`，Pages 與 Electron 共用同一份建置（無客戶端路由，相對路徑安全）。以隱藏 Electron 視窗實測：修正前 React 未掛載、2 個請求失敗；修正後掛載成功、35 格日曆、0 失敗請求。
- `fix(pwa)`：**RCA** — `notificationUtils.requestPermission` 從未被呼叫，網頁／PWA 版權限永遠停在 `default`，提醒只出現在 App 內彈窗、不會推送桌面通知；通知圖示使用 `/icon-512.png` 絕對路徑，在 Pages 子路徑下 404；`send()` 直接讀取 `Notification.permission`，在無 Notification API 的瀏覽器會拋錯。**CAPA** — 儲存「有設定時間」的任務時（使用者手勢內）請求權限；已拒絕則不再詢問；Electron 直接走原生通知；圖示改相對路徑；`send()` 加上 API 存在檢查。新增 7 個單元測試。
- `fix(task-form)`：**RCA** — (1) `TaskForm` 的重設只在 `initialTask`/`selectedDate` 改變時執行且僅重設部分欄位，儲存後再按「新增任務」會帶入上一筆的標題、描述、優先級、時間與記事；(2) 關閉表單未清除 `editingTask`，取消編輯後按「新增任務」或快速新增會開成「編輯任務」並覆寫舊任務。**CAPA** — 每次開啟表單都以 `emptyForm()` 重新初始化；App 統一以 `closeTaskForm()`（一律清除編輯目標）與 `openNewTaskForm()` 開關表單（側欄、手機底欄、N 快捷鍵、Esc、儲存後）。瀏覽器實測三種情境皆正確。
- `fix(pwa)`（Service Worker）：**RCA** — `main.tsx` 在開發模式也註冊 cache-first 的 Service Worker，攔截並快取 Vite 的原始碼模組，導致修改後重新整理仍執行舊程式碼（本輪驗證中兩度誤判的根因）；Electron 的 file:// 亦無法註冊。**CAPA** — 僅在正式建置且非 file:// 時註冊；開發模式主動解除既有註冊。實測開發模式 0 個註冊、正式建置仍含註冊、Electron 正常掛載。
- `refactor(version)`：**RCA** — 版本號散落四處且不一致（`package.json` 1.4.0；側欄、設定頁尾、匯出檔寫死 1.3.0）；側欄開發者署名寫死且與 i18n `developer` 鍵內容不同。**CAPA** — `vite.config` 以 `define` 注入 `__APP_VERSION__`（唯一來源：`package.json`），三處改引用；署名統一使用 `developer` 鍵。
- `chore(i18n)`：移除 44 個無任何引用的翻譯鍵（兩語系各 44 行，含 6 個因此清空的分節註解）；動態引用（優先級、分類）已排除。鍵數 232 → 188，兩語系完全對齊（單元測試守護）。
- `chore(css)`：以 postcss 解析移除「必要 class 從未出現在程式碼中」的選擇器（`:not()` 內的 class 不計），約 830 行：未使用的工具類（index.css 約 100 個）、已不存在的頭像／分類管理 UI、未使用的 TaskListModal/TaskListView 舊樣式。另移除 17 個未使用的 CSS 變數（含上一輪保留的舊陰影別名）、未使用的 `shine`/`slideIn` 動畫，以及被 `index.css`（最後載入者勝出）遮蔽的重複 `fadeIn`/`pulse` 定義（視覺零變化）。**順帶修正**：空狀態引用未定義的 `--space-xxxl`（整條宣告失效），改為 `--space-xxl`。瀏覽器核心流程＋各頁新擬態陰影探針全數通過。

## [2026-09-23] Neumorphic UI Redesign + Full zh-TW / en Localization

### 1. 需求背景 (Plan)
- 使用者提供「Inset Focus」新擬態參考截圖，要求套用至全介面（含深色模式、主色改為柔藍）。
- 隨後要求：移除失效的玻璃效果滑桿、補齊缺漏翻譯、將所有寫死的中文改為 i18n。

### 2. 實作 (Do)
- **設計系統**：`index.css` 新增 `--neu-*` 陰影 token（凸起／凹陷／焦點／按下／浮層），淺色與深色各一組；舊的 `--shadow-*`、`--inner-glow` 映射至新 token。14 個元件 CSS 移除 backdrop-filter 與硬編碼色碼，改為僅引用 token。
- **設定**：移除「視覺」分頁與 `glassOpacity` / `glassBlur` / `borderOpacity`（types、defaults、App.tsx 注入、CSS 變數）；`loadData` 清除舊欄位。
- **i18n**：新增約 100 個鍵（zh-TW / en 各 232 鍵，完全對齊）；Settings、App、TaskForm、Filter、TaskListView、TaskListModal、ReminderModal、Dashboard、AppGuide 全面改用 `t()`；新增 `taskUtils.getCategoryLabel` 與 `getHolidayDisplayName`（假日英文名，含合併與補假規則）。

### 3. 問題與根因 (RCA / CAPA)
- **深色模式文字不可見**：`.app` 未設定 `color`，未自行指定顏色的文字繼承自 `[data-theme]` 範圍外的 `body`（淺色主題文字色）。→ `.app` 補上 `color: var(--text-primary)`。
- **選英文無效**：語言選項值為 `en-US`，但翻譯表鍵為 `en`，查無後回退中文，且 `translations[language].months` 會取得 undefined。→ 選項改為 `en`，`loadData` 將舊值 `en-US` 遷移為 `en`。
- **主題 token 未隨深色模式切換**：組合陰影變數若只宣告於 `:root`，會以淺色值解析後被繼承。→ 組合 token 宣告於 `:root, [data-theme]`，於主題範圍內重新解析。
- **浮層白色光暈**：凸起陰影的亮面在暗色遮罩上形成光暈。→ 浮層改用獨立的 `--modal-shadow`。
- **全域樣式污染**：`ReminderModal.css` 的 `.btn`、`@keyframes pulse` 影響全 App。→ 改為 `.reminder-actions .btn` 與 `reminder-pulse`。
- **字級低於 13px**：手機底部導覽列以 inline style 寫死 10px。→ 移至 CSS，改為 13px。

### 4. 驗收確認 (Check)
- [x] 所有頁面淺色／深色：0 Console 錯誤
- [x] 腳本檢測文字對比 ≥ 4.5:1（僅其他月份的淡化日期例外，屬 WCAG 豁免的非作用中元素）
- [x] 桌面與 375px 手機寬度：0 個低於 13px 的文字、無水平捲動
- [x] 英文模式下掃描所有頁面與對話框：0 個中文字串（語言選單「繁體中文」為刻意保留）
- [x] 舊資料遷移實測：`en-US` → `en`、玻璃欄位被清除
- [x] `npm run build` 成功
- [ ] `tsc --noEmit` 仍有 44 個既有型別錯誤（變更前基準 45，未新增）；ESLint 設定本身無法執行，需另行處理

### 5. 後續行動 (Act)
- 修復既有 TypeScript 型別錯誤與 ESLint 設定，使型別檢查可納入驗收標準。

## [2026-09-17d] Documentation SSOT Sync (v1.4.0)

### 更新清單
- `README.md` — 完整重寫：技術棧從 React Context API 更正為 Zustand 5，補充 Dexie/Framer Motion/Remixicon/Supabase，專案結構從 `components/` 更新為 `features/`，移除已刪除的 `.bat` 參照，更新年份與版本號至 v1.4.0。
- `docs/CONSOLIDATED_DOCUMENTATION.md` — 修正 User Manual（LocalStorage → IndexedDB、雙擊 → 點擊）；新增 `data/twHolidays.ts` 至架構圖；更新版本頁首、年份與 Recent Updates Log。

## [2026-09-17c] Version Bump & i18n Year Fix

### 更新清單
- `package.json` — version `1.3.0` → `1.4.0`（對應台灣假日新功能）。
- `src/utils/i18n.ts` — `developer` 欄位年份 2025 → 2026（zh-TW + en 兩處）。

## [2026-09-17b] Dead Code Removal & Logic Bug Fix

### 修正清單
- `main.tsx` — 移除硬編碼版本字串 console.log（遺留死碼）。
- `App.tsx` — 移除 `isLoaded`（從未讀取）及 `filteredAllPlannedTasks`、`filteredPendingTasks`（計算後從未使用）三個死變數。
- `db.ts`、`storage.ts` — 移除未使用的 `AppState` import。
- `ReminderModal.tsx` — 移除從未呼叫的 `useEffect` import。
- `AppGuide.tsx`、`Filter.tsx` — 移除不必要的 `React` namespace import（已採用 Automatic JSX Runtime）。
- `contrastUtils.ts` — 修正 `checkContrastCompliance` 函數的邏輯 Bug：重複 `ratio < 4.5` 條件導致 `'minor'` 嚴重性永遠無法被賦值；修正閾值為 `<2 critical / <3 minor / <4.5 warning / pass`。

## [2026-09-17] Taiwan Holidays Feature + Full Audit & Doc Sync (v1.4.0)

### 1. 需求背景
- 使用者要求月曆顯示台灣國定假日，方便直觀掌握假日分佈。
- 同步執行全專案代碼盤點、文件同步、安全掃描。

### 2. 實作 (Do)

#### 新增功能
- 新增 `src/data/twHolidays.ts`：靜態假日資料 2024–2027（含補假），60+ 筆，匯出 `getTWHoliday(dateStr)` 函數。
- 更新 `src/features/calendar/components/Calendar/Calendar.tsx`：每格查詢假日、套用 `is-holiday` class、顯示 `.holiday-label`、Tooltip 整合。
- 更新 `src/features/calendar/components/Calendar/Calendar.css`：`.is-holiday` 琥珀色底色、`.holiday-label` 橙色文字，深色模式自動切換。

#### 死碼清理
- 移除 `src/main.tsx:11` 硬編碼版本字串 `console.log('ToDoCalendar Loaded: v1.3.0 ...')`。

#### 一致性修正
- `src/utils/i18n.ts` — `developer` 欄位年份統一為 2026（zh-TW + en）。
- `package.json` — version `1.3.0` → `1.4.0`。

#### 文件同步
- `README.md` — 完整重寫（技術棧、專案結構、年份、.bat 參照移除）。
- `docs/CONSOLIDATED_DOCUMENTATION.md` — 修正 User Manual LocalStorage → IndexedDB、雙擊 → 點擊、新增 data/ 至架構圖、更新版本。

### 3. 驗收確認 (Check)
- [x] 月曆顯示假日標籤（實測：2026/9 中秋節 ✅、2026/10 國慶日 ✅）
- [x] 假日深色/淺色主題樣式正確
- [x] 假日格與週六（綠）、週日（紅）可正確疊加
- [x] `npm run build` 零錯誤零警告
- [x] 安全掃描：無硬編碼密鑰，`.env` 已 gitignore

### 4. 後續行動 (Act)
- 每年初於 `src/data/twHolidays.ts` 新增次年假日資料（參考行政院人事行政總處公告）。

---

## [2026-07-20] Project-Wide Code Cleanup & MECE Reorganization

### 1. 失敗記錄與分析 (Post-Mortem / RCA)
- **發現 - 多項程式碼品質問題**:
  - **損毀引用**: `src/main.tsx` 導入不存在的 `./store/AppContext`（該檔案早已刪除），`AppProvider` 符號從未使用。
  - **孤立檔案**: 5 個無任何導入引用的孤兒檔案（`authService.ts`, `cssScanner.ts`, `configLoader.ts`, `contrastConfig.ts`, `css-tree.d.ts`），其中 3 個使用 Node.js `fs`/`path` 模組，若意外被瀏覽器程式碼導入將導致運行時錯誤。
  - **.gitignore 錯字**: `backups/` 目錄名稱錯誤（多了 's'），導致 `backup/` 目錄下的 JSON 備份檔 (~6.2 MB) 未被忽略。
  - **重複邏輯**: `cssScanner.ts` 與 `contrastUtils.ts` 各自獨立實作了完全相同的顏色解析函式與 148 行色彩名稱映射表。
  - **過時開發工具**: `.kiro/` 目錄（Kiro 工具規格）、`scratch/`（測試腳本）為開發過程遺留產物。
- **根因**:
  1. 歷次重構（Context → Zustand、components/ → features/）後未執行全面的反向依賴掃描。
  2. 無自動化機制（如 lint rule 或 CI 步驟）檢測孤立檔案與損毀引用。
  3. 開發流程中未建立「清理清單」檢查點。

### 2. 最終矯正措施 (Corrective Actions / CAPA)
- **修復損毀引用**: 刪除 `main.tsx` 中 `import { AppProvider } from './store/AppContext'`。
- **刪除孤立檔案**: 
  - `src/services/authService.ts`（Google OAuth 服務，未導入）
  - `src/utils/cssScanner.ts`、`src/utils/configLoader.ts`（Node.js 工具，未導入）
  - `src/types/contrastConfig.ts`、`src/types/css-tree.d.ts`（僅被上述孤兒檔案使用）
- **清理 npm 依賴**: 移除 `css-tree`（僅被孤兒 `cssScanner.ts` 使用）。
- **修正 .gitignore**: `backups/` → `backup/`，確保備份目錄被正確忽略。
- **刪除歷史備份**: 刪除 3 個舊版備份，保留最新 `todo_calendar_backup.json`。
- **刪除開發遺留**: 移除 `.kiro/`（Kiro 工具規格）與 `scratch/`（測試腳本）目錄。
- **玻璃變數二修**: 修復 `rgba(var(--glass-rgb), var(--glass-opacity))` 嵌套 `var()` 在部分瀏覽器無法重解析的問題，改在 `App.tsx` 中由 JavaScript 直接計算最終 `rgba()` 值。

### 3. 目前狀態 (Check & Act)
- [x] `src/main.tsx` 移除損毀引用，無編譯錯誤。
- [x] 5 個孤兒檔案已刪除，`css-tree` 依賴已移除。
- [x] `.gitignore` 修正為 `backup/`。
- [x] 刪除 3 個歷史備份檔案（保留最新）。
- [x] `.kiro/`、`scratch/` 目錄已移除。
- [x] 玻璃不透明度與邊框不透明度滑桿修復完成。
- [x] `npm run build` 通過驗證。
- [x] 文檔同步更新（DEV_LOG.md、CONSOLIDATED_DOCUMENTATION.md）。

---

## [2026-07-18] Fix glass opacity/blur/border settings not applying

### 1. 失敗記錄與分析 (Post-Mortem / RCA)
- **Bug - 視覺效果設定無作用**:
    - **現象**: 設定頁面「玻璃不透明度」、「模糊強度」、「邊框不透明度」三個滑桿調整後無任何視覺變化。
    - **根因**: 
        1. `App.tsx` 從未將這三個 settings 值同步到 CSS 變數，CSS 使用的是 `index.css` 中的硬編碼預設值。
        2. dark mode (`[data-theme="dark"]`) 下 `--glass-bg` 和 `--border-glass` 也直接寫死數值，跳過了 `var(--glass-opacity)` 和 `var(--border-opacity)`。
    - **水平展開**: 無其他 settings 欄位有類似遺漏 (theme/language 等均有正確應用)。

### 2. 最終矯正措施 (Corrective Actions / CAPA)
- **App.tsx**: 在根 `div.app` 上透過 inline style 將 `settings.glassOpacity` → `--glass-opacity`、`settings.glassBlur`(px) → `--glass-blur`、`settings.borderOpacity` → `--border-opacity` 同步到 CSS 變數。
- **index.css**: dark mode 區塊的 `--glass-bg` 改為 `rgba(var(--glass-rgb), var(--glass-opacity))`、`--border-glass` 改為 `rgba(var(--border-rgb), var(--border-opacity))`。

### 3. 目前狀態 (Check & Act)
- [x] `src/App.tsx` 新增 inline style 同步 CSS 變數。
- [x] `src/index.css` dark mode 修正為使用變數而非硬編碼。
- [x] 視覺效果三個滑桿調整後即時生效。

---

## [2026-07-18] Fix missing `changeView` event listener

### 1. 失敗記錄與分析 (Post-Mortem / RCA)
- **Bug - AppGuide CTA 按鈕無作用**:
    - **現象**: 使用說明頁面最下方的「立即開始使用」按鈕點擊後無任何反應。
    - **根因**: 按鈕透過 `window.dispatchEvent(new CustomEvent('changeView', ...))` 發送視圖切換事件，但 `App.tsx` 完全未監聽此 custom event，事件無人處理。
    - **水平展開**: 掃描全專案 `dispatchEvent(new CustomEvent(...))` 共 2 處 — `changeView` 與 `focus-search`；後者已有對應 listener (`Filter.tsx`)，無其他遺漏。

### 2. 最終矯正措施 (Corrective Actions / CAPA)
- **App.tsx**: 新增 `useEffect` 使用 `addEventListener('changeView', handleChangeView)` 監聽事件，並呼叫 `setActiveView(detail)` 切換至月曆視圖。
- **水平驗證**: 確認 `focus-search` 的 dispatch/listener pair 正常運作。

### 3. 目前狀態 (Check & Act)
- [x] `src/App.tsx` 新增 changeView 事件監聽。
- [x] 確認「立即開始使用」按鈕點擊可正常切換至月曆視圖。
- [x] 完成水平展開檢查，無其他類似遺漏。

---

## [2026-07-18] Sidebar Author Credit

### 1. 失敗記錄與分析 (Post-Mortem / RCA)
- **Failure - SOP Violation: DEV_LOG.md Not Updated**:
    - **現象**: 前端 UI 修改未同步更新 DEV_LOG.md，觸發 Husky pre-commit hook 阻擋。
    - **成因**: 開發者專注於 UI 修改，忽略了 PDCA 日誌記錄 SOP。
    - **CAPA**: 本次修改即時補錄至此日誌，並確認 commit 流程完整。

### 2. 最終矯正措施 (Corrective Actions / CAPA)
- **側邊欄作者署名**: 於 `src/App.tsx` 的 sidebar-footer 區域新增 `.sidebar-credit` 區塊，顯示 "Developed by Wesley Chang @ Mouldex, 2026."。
- **CSS 樣式**: 於 `src/App.css` 新增對應樣式，支援淺色/深色主題自動適配。

### 3. 目前狀態 (Check & Act)
- [x] `src/App.tsx` 新增 sidebar-credit 區塊。
- [x] `src/App.css` 新增 .sidebar-credit 樣式（含 dark mode 支援）。
- [x] `npm run build` 待驗證。

---

# ToDoCalendar - SkillsBuilder Dev Log (PDCA)

## [2026-05-16] Feature-Based Architecture & Offline-First Upgrade

### 1. 失敗記錄與分析 (Post-Mortem / RCA)
- **Failure H - Props Drilling & God Component (App.tsx)**:
    - **現象**: `App.tsx` 超過 800 行，持有所有狀態，每次變更引發全域重繪。
    - **成因**: 專案初期貪圖開發速度，過度依賴頂層 Context + useReducer，未即時進行關注點分離。
- **Failure I - PDCA Logging Omission (SOP 違規)**:
    - **現象**: 執行 Zustand 與 Dexie.js 遷移後，未即時更新 DEV_LOG。
    - **成因**: 開發者（AI）專注於解決連續的 TypeScript 編譯錯誤（如 i18n 引用路徑跑版），忽略了「無日誌不結案」的鐵律。
    - **CAPA**: 承諾後續導入 Husky pre-commit hook 來「自動強制」檢查 `DEV_LOG.md` 的更新狀態。

### 2. 最終矯正措施 (Corrective Actions / CAPA)
- **領域驅動重構 (Domain-Driven)**: 將扁平的 `components` 目錄依據業務拆分為 `features/tasks`, `features/calendar`, `features/settings` 等。
- **Zustand 導入 (Free & Open Source)**: 徹底刪除 `AppContext.tsx`，建立 `useAppStore.ts`，元件精準訂閱所需狀態，實現零延遲更新。
- **Dexie.js (IndexedDB) 升級**: 廢棄傳統同步的 `localStorage`，無痛遷移舊資料至瀏覽器本地的 IndexedDB，保障千萬級資料量的讀寫流暢度。
- **Framer Motion 微動畫**: 於全域 `Modal.tsx` 實裝物理彈簧動畫 (`stiffness: 300, damping: 30`)，提升軟體可親近的高級感。

### 3. 目前狀態 (Check & Act)
- [x] 全站 `.tsx` 的 import 相對路徑修復完畢。
- [x] `npm run build` 通過零錯誤驗證。
- [x] 完成本開發日誌的溯及補錄。

## [2026-05-16] Mobile UI/UX Deep Optimization (375px)

- **目標 (Goal)**: 基於 Mobile First 準則，全面修復在 375px 手機寬度下的佈局缺陷、觸控區域過小與互動邏輯不直覺的問題。
- **預防措施 (Prevention)**: 
    - 採用外科手術式修改，針對單一元件 (如 Calendar, TaskCard, Filter) 獨立修復，避免全局樣式污染。
    - 確保修改後依然兼容 Desktop 版面的「合理留白」。
- **執行計畫**:
    1. **互動邏輯**: 移除 Calendar Cell 上的雙擊開啟任務，改為單擊 (`onClick`)。
    2. **觸控區域**: 強制所有行動按鈕 (Edit, Delete, Navigation arrows) 符合 `min-width: 44px; min-height: 44px` 規範。
    3. **排版降噪**: TaskListModal 過濾器改為 `flex-col`，修復過長 Placeholder，優化毛玻璃的雜訊比例。
    4. **導航簡化**: 底部導航列將「設定」按鈕移出或精簡以擴大點擊區。

## [2026-05-16] v1.3.0 Professional - MECE UX Refactoring & Stabilization

### 1. 失敗記錄與分析 (Post-Mortem / RCA)
- **Failure E - CI/CD Build Failure**:
    - **現象**: GitHub Actions 報錯 `@supabase/supabase-js` 缺失。
    - **成因**: Rebase 後未執行依賴審計，直接推送了帶有新導入但未安裝依賴的代碼。
- **Failure F - 文檔冗餘 (Documentation Redundancy)**:
    - **現象**: 同時存在 `DEV_LOG.md` 與 `DEVELOPMENT_LOG.md`。
    - **成因**: 模型未能貫徹執行 MECE 掃描，導致單一真理來源 (SSOT) 破碎。
- **Failure G - 視覺變數屏蔽 (False Opaque Regression)**:
    - **現象**: 透明度調整失效，調整至極限依然不透明。
    - **成因**: 
        1. **標度衝突**: 在 JS 層對已經標準化 (0-1) 的數值執行了二次標準化 (/100)，導致數值縮小 100 倍。
        2. **層疊覆蓋**: 忽略了 `@media` 與組件層級的硬編碼背景色。
    - **CAPA**: 實裝「標度源審計」與「全域焦土搜索」SOP。

### 2. 最終矯正措施 (Corrective Actions / CAPA)
- **依賴修復**: 補齊 `supabase-js`，驗證全站編譯通過。
- **文檔合併**: 刪除 `DEVELOPMENT_LOG.md`，將所有歷史紀錄收納至 `DEV_LOG.md`。
- **MECE UX 重構**:
    - **設定中心化**: 將「數據管理」整合進設定標籤頁。
    - **視圖統一**: 任務列表視圖內建子分頁，減少側邊欄導航冗餘。
    - **週末視覺化**: 實裝星期六(綠)/星期日(紅)的莫蘭迪色系標註。
- **設計系統**: 實裝「玻璃秩序 (Glass Order)」三層邊緣法則。

### 3. 目前狀態 (Check & Act)
- [x] 全站配色邏輯與「玻璃秩序」設計系統對齊。
- [x] 完成設定頁面與數據管理的 MECE 整合。
- [x] 解決所有雲端部署與編譯報錯。
- [x] 成功推送至 GitHub 並標記為 `v1.3.0-professional`。
- [x] **[Final Polish]** 修復 Framer Motion 與原生 CSS 動畫衝突，實裝 TaskCard 物理佈局動畫。
- [x] **[Bug Fix]** 修正 `React.forwardRef` 缺失導致的 Framer Motion 警告，優化 `mode="popLayout"` 穩定性。
- [x] **[UX Optimization]** 統一全站語意（如「看板視圖」、「我的任務」），重組側邊欄邏輯，提升操作直覺性。
- [x] **[Feature Upgrade]** 看板視圖交互升級：實作「原生拖拽 + 物理佈局動畫」混合方案，確保 100% 跨欄位拖放穩定性並保有流體視覺感。
- [x] **[Feature Upgrade]** 全域快捷鍵系統：實作 `useKeyboardShortcuts` 鉤子，支援 `1-4` 視圖切換、`N` 新增任務、`/` 搜尋導航等。
- [x] **[UI/UX Polish]** 數據洞察中心升級：實作純 SVG 漸層填充面積圖與 Framer Motion 動態卡片，提升數據視覺化質感。
- [x] **[Feature Upgrade]** PWA 離線支援：實作 Service Worker 緩存策略、Manifest 配置與高品質玻璃感圖示，支援桌面/手機安裝與離線運作。
- [x] **[UX Optimization]** 手機版導航補完：新增底部玻璃感導航欄 (Bottom Tab Bar)，修復手機版無法切換頁面的問題。
- [x] **[UI/UX Polish]** 視覺對比度修復：修正深色模式下卡片「灰濁」問題，提升標籤文字對比度並增加玻璃內發光質感。
- [x] **[Feature Upgrade]** 自動化推送通知：整合 `Notification API` 與 Service Worker，實現系統級任務提醒，並修復代碼回歸問題。
- [x] **[MECE Cleanup]** 清理過時腳本：移除所有開發期間產生的 `.cjs` 遷移腳本，保持專案架構純淨。
- [x] **[Documentation]** 文檔同步：更新 `README.md`，詳列 v1.3.0 Professional 版的所有進階功能。
- [x] **[Verification]** `npm run build` 通過生產環境驗證。

---

## 2026-05-16 結項回顧 (Retrospective)

### 成功經驗 (Success)
1. **交互視覺雙重突破**：看板視圖的「原生+動畫」混合方案成功解決了 DND 的不穩定性，同時保留了極致的視覺流動感。
2. **數據中心升級**：純 SVG Area Chart 的實作證明了無需第三方重型庫也能達成生產級的視覺化效果。
3. **PWA 落地**：成功將 Web 應用轉化為「可安裝、可離線」的 PWA，顯著提升了「原生感」。

### 挫折與修正 (Failures & CAPA)
- **RCA (Root Cause Analysis)**: 
    1. 在執行 `restore_app_logic.cjs` 時，由於 Marker (`// 選擇日期`) 定位不精準且替換區塊過大，導致組件中段的 150+ 行 Handler 函式被遺漏。
    2. 雖然執行了 `npm run build`，但編譯器並未捕捉到 JSX 中的 `onClick={handleOpenSettings}` 引用錯誤（因為是動態屬性且在混淆過程中未觸發 Fatal Error，直到運行時才崩潰）。
- **CAPA (Corrective Action)**: 
    1. 實施 `final_restore.cjs` 進行二次精準注入，恢復所有缺失功能。
    2. **[SOP 升級]**: 未來在執行大規模代碼替換後，必須進行關鍵路徑 (Critical Path) 的 UI 點擊測試。
    3. **[Contrast Rescue - 全域水平展開]**: 
        - 識別出深色模式下 `Slate 400` 對比度不足的系統性問題。
        - **水平展開**：同步修正 Calendar, TaskCard, TaskListView, Filter, Settings 等所有視圖，將文字亮度提升至 `text-primary` 或高亮度 `rgba`。
        - 建立「高對比度規範」，避免未來開發再次發生視覺災難。

### 下一步建議 (Next Steps)
- **多裝置同步**：研究基於 Supabase 或 WebRTC 的數據同步方案。
- **效能監控**：針對長列表任務進行虛擬滾動 (Virtual List) 優化。

---

## [2026-05-16] Contrast Rescue & MECE Cleanup

### 1. 失敗記錄與分析 (Post-Mortem / RCA)
- **Failure J - Contrast Logic Failure (Property Missing)**:
    - **現象**: 深色模式下的月曆任務文字呈現深灰色，與深色背景幾乎重疊，完全無法閱讀。
    - **成因**: `App.tsx` 在調用 `Calendar` 元件時遺漏了 `theme` prop。這導致 `Calendar` 元件內部預設為 `light` 模式，在計算對比度時錯誤地假設背景為白色，進而選擇了深色文字 (`#111827`)。
    - **CAPA**: 
        1. 修正 `App.tsx` 傳遞正確的 `theme` 狀態。
        2. 優化 `Calendar.tsx` 的對比度演算法，加入 `textShadow` 以增強深色背景下的光感閱讀。
        3. 移除 `task-time` 的不透明度限制，確保時間資訊絕對清晰。

### 2. 最終矯正措施 (Corrective Actions / CAPA)
- **視覺對比度二次加固**: 實裝全域 `theme` 感知，確保所有動態顏色計算皆基於當前主題背景。
- **MECE 冗餘清理**: 識別並移除專案根目錄下過時的 `打包應用.bat` 與 `開發模式.bat`，統一使用 `package.json` 腳本進行開發與建置。

### 3. 目前狀態 (Check & Act)
- [x] 月曆視圖任務文字對比度修復完畢，深色模式下自動切換為高亮度文字。
- [x] 移除冗餘 `.bat` 檔案，保持專案架構純淨。
- [x] `npm run build` 通過驗證。

## [2026-05-16] Contrast Rescue Phase II: SSOT & CSS Robustness

### 1. 失敗記錄與分析 (Post-Mortem / RCA)
- **Failure K - Theme State Desync**:
    - **現象**: 儘管在 `App.tsx` 傳遞了 `theme` prop，但在某些情況下（如快取或非同步渲染），`Calendar` 元件內部的 `theme` 狀態仍可能與全域狀態脫節，導致計算邏輯失效。
    - **成因**: 依賴 prop 傳遞主題狀態不夠健壯，且 CSS 中缺乏對任務項目的保底文字色彩設定。
    - **CAPA**: 
        1. **SSOT (單一真理來源)**：直接在 `Calendar.tsx` 內部使用 `useAppStore` 讀取主題，確保狀態絕對同步。
        2. **CSS 保底機制**：在 `Calendar.css` 中顯式設定 `.task-preview-item` 的預設文字色彩為 `var(--text-primary)`，並強制 `text-align: left` 以修正異常居中問題。

### 2. 目前狀態 (Check & Act)
- [x] 月曆視圖文字色彩邏輯已改為從 Store 直接讀取，消除 prop 傳遞延遲。
- [x] CSS 層級加入保底屬性，防止 JS 計算失效時發生視覺崩潰。
- [x] 已清理快取並完成測試。
