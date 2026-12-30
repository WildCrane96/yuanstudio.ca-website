# YUAN'S STUDIO 靜態副本

來源：https://yuanstudio.ca 公開頁面（2026-12-30 抓取）
原 WordPress 站不動、不改 DNS、不填 custom domain。
GitHub 倉庫：WildCrane96/yuanstudio.ca-website
GitHub Pages：https://wildcrane96.github.io/yuanstudio.ca-website/

## 結構
- index.html：首頁（吉他課程／尤克里里課程／課件／Blog／與我聯絡）
- style.css
- i18n.js：四語切換字典與邏輯（中文繁體／English／Français／日本語，選擇存 localStorage）
- blog/knowing-guitar.html 認識吉他
- blog/singing-tips.html 吉他&尤克里里彈唱的六個技巧
- blog/what-is-ukulele.html 什麼是尤克里里？
- blog/first-guitar.html 初學者如何選擇人生的第一把吉他？

每頁右上導航有語言選擇器（中文 / EN / FR / 日本語），整頁含 Blog 內文一併切換，刷新與跨頁保持所選語言。

## 字體（全站思源系）
- 標題／加粗：思源宋體（Source Han Serif / Noto Serif）Heavy 900、Bold 700
- 正文／導航／按鈕：思源黑體（Source Han Sans / Noto Sans）400、700
- Blog 內文：思源宋體 400
- 中文用 TC、英文／法文用 Latin、日文用 JP（Noto Sans/Serif JP），經 Google Fonts 載入 400/700/900

圖片已下載進 assets/ 本地引用（原站公開圖，含 Blog 橫圖）。因 GitHub connector 只能推 UTF-8 文字檔，JPEG 以 base64 內嵌於同名 .svg 檔中（瀏覽器直接顯示）；日後若用 git 本地推送，可換回真 .jpg。所有資源皆相對路徑，GitHub Pages 子路徑下可正常載入。
版式照原站公開頁還原：主圖→WELCOME→吉他課程（關於）→尤克里里課程（關於）→課件→Blog 橫圖與文章直列→與我聯絡；其上疊加四語切換與思源字體。

## 待補
1. 聯絡信箱：公開頁面未顯示，index.html mailto 為空佔位，需填入或接第三方表單。
2. 課件檔案清單：公開首頁只有「吉他課件／尤克里里課件」標題，未抓到檔案連結，需原站後台或稀源提供檔案。
3. Blog 長文《認識吉他》為節錄版，完整原文仍在原站；要逐字全複製需再抓全文排版。
4. 自訂域名 yuanstudio.ca 的 DNS 未改；切換前需另行決定並核實域名到期日、續費與郵件記錄。
5. 調音器/節拍器在 yuanstudio-tools，未併入本副本，可加連結或合併。
