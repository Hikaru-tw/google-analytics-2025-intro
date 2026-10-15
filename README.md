# GA4 / GTM 入門簡報

給行銷與非技術同仁的繁體中文互動簡報，介紹 Google Analytics 的演變、GA4 的事件模型，以及 Google Tag Manager 在追蹤流程中的角色。

由 [光曜町數位行銷 Hikaru Digital Marketing](https://www.hikaru.com.tw/) 整理，使用 Reveal.js 與 Vite 製作。

## 內容大綱

- Google Analytics 從早期追蹤到 Universal Analytics、GA4 的演變。
- 直接嵌入追蹤程式與使用 GTM 管理代碼的差異。
- UA 與 GA4 的資料模型、事件與指標比較。
- GA4 主要功能、資料串流、基本設定與驗證方式。

## 在本機觀看

先安裝 Node.js 與 npm，再執行：

```bash
git clone https://github.com/Hikaru-tw/google-analytics-2025-intro.git
cd google-analytics-2025-intro
npm ci
npm run dev
```

開啟終端機顯示的本機網址。使用方向鍵切換投影片與同章節的子頁。

## 開發指令

| 指令 | 用途 |
| --- | --- |
| `npm run dev` | 啟動本機開發與簡報預覽。 |
| `npm run build` | 產生 `dist/` 靜態網站檔案。 |
| `npm run preview` | 預覽已建置的 `dist/`。 |

## 專案結構

| 檔案 | 內容 |
| --- | --- |
| `index.html` | 投影片內容與章節。 |
| `src/main.js` | Reveal.js 設定與外掛。 |
| `src/style.css` | 簡報樣式。 |
| `public/` | 靜態資源。 |
| [links.md](links.md) | 延伸參考資料。 |

修改投影片內容時，編輯 `index.html`；修改主題或版面時，編輯 `src/style.css`。

## English

A Traditional Chinese introductory presentation about Google Analytics 4 and Google Tag Manager, created by Hikaru Digital Marketing. Built with Reveal.js and Vite. Run `npm ci` and `npm run dev` to view it locally.
