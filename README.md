# E7DOME 科技運動中心（純前端靜態重構版）

本專案為 2018 年資策會團體專題 **E7DOME 科技運動中心** 的去 PHP 靜態化重構版本，完整保留原版視覺設計、FullPage 滾動、GSAP SVG 動態、3D 場館導覽與前後台互動流程，並改以瀏覽器 `localStorage` Mock 資料層模擬資料庫，可直接部署於 **GitHub Pages** 免費託管執行。

## 體驗帳號

- **前台會員**：帳號 `e7demo` / 密碼 `1234`（登入燈箱亦提供「一鍵體驗登入」，亦可自行註冊新帳號獲得 5000 點與迎新刮刮卡）
- **後台管理員**：帳號 `admin` / 密碼 `admin`（已預填於後台登入頁）

> 所有預約、開團、參團、留言、評價、儲值與後台修改都會儲存在瀏覽器的 `localStorage`，重新整理不會遺失。

## 頁面導覽

- `index.html` — SVG 動畫入口頁（選擇進入前台或後台）
- **前台頁面 (`E7DOME/`)**
  - `index.html` — 全螢幕 5 段式首頁（影片背景、4 大運動館 SVG 動畫、揪團輪播、3D 傾斜點數卡、營業資訊）
  - `site_info.html` — 場地介紹總覽與動態轉場（`basketball.html`、`bowling.html`、`badminton.html`、`climbimg.html`）
  - `3dfac.html` — 3D 立體場館樓層導覽
  - `booking.html` / `boo_creat.html` — 場地預約、電子票券 QR Code 與即時開團
  - `group.html` / `groupInfo.html` — 運動揪團（Isotope 分類篩選）、參團/退團/收藏、團長管理與討論區
  - `about.html` — 關於我們（視差與滾動動畫）
  - `chat-robot.html` — 諮詢專區聊天機器人（關鍵字自動回覆）
  - `points_buy.html` — 點數儲值結帳流程
  - `mem_enroll.html` / `maskBrush.html` — 會員註冊與 PixiJS 迎新刮刮卡
  - `memberinfo.html` / `memberbooking.html` / `membergroup.html` / `memberpoints.html` / `evaluate.html` — 會員中心與場地評分
- **後台管理 (`E7DOME/`)**
  - `back_login.html` — 管理員登入
  - `back_book.html` — 預約訂單管理
  - `back_card.html` — 點數卡商品管理
  - `back_card_order01.html` — 儲值紀錄查詢
  - `back_fac.html` — 場地管理（新增／編輯／上下架）
  - `back_mem.html` — 會員管理（查詢／停權）
  - `back_robot_1.html` — 聊天機器人問答與待回答問題維護
  - `back_admin.html` — 管理員權限管理

## 本地預覽與開發

```bash
# 重新編譯 SCSS（修改 E7DOME/sass/*.scss 時使用）
npm install
npm run build:css

# 啟動本地靜態伺服器
npm run dev
# 開啟 http://localhost:8080/
```

## 部署到 GitHub Pages

1. 將此專案推送至 GitHub 儲存庫（`main` 或 `master` 分支）。
2. 進入儲存庫的 **Settings → Pages**。
3. **Source** 選擇 **GitHub Actions**（本專案已內建 `.github/workflows/deploy.yml`），或直接選擇 **Deploy from a branch (`main` / `/ (root)`)** 即可立即上線！
