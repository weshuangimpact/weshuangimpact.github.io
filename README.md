# wesmartai.net

可信智慧整合有限公司（WesmartAI）官方網站原始碼，以 GitHub Pages 發布於 https://wesmartai.net 。

## 檔案結構

```
/
├─ index.html            首頁（英文）
├─ agentverdict.html     AgentVerdict 產品頁（英文）
├─ gdo.html              GDO 產品頁（英文）
├─ report.html           SVG 驗證報告（英文）
├─ ceo.html              執行長介紹（英文）
├─ zh/                   繁體中文版，檔名與英文版相同
│  ├─ index.html
│  ├─ agentverdict.html
│  ├─ gdo.html
│  ├─ report.html
│  └─ ceo.html
├─ assets/
│  ├─ site.css           全站樣式
│  ├─ layout.js          共用頁首、導覽、頁尾、語言切換
│  ├─ agentverdict-compact-hardware-spec.pdf   AgentVerdict 輕量機種硬體規格表
│  ├─ img/
│  │  ├─ agentverdict-intro-poster.jpg
│  │  ├─ agentverdict-version-lock.jpg
│  │  ├─ ceo-portrait.jpg
│  │  ├─ gdo-ainew-intro-poster.jpg
│  │  ├─ gdo-trial-main.jpg
│  │  ├─ gdo-trial-sandbox.jpg
│  │  ├─ svg-module-mobile-robot.jpg
│  │  └─ svg-chip-integration.jpg
│  └─ video/
│     ├─ agentverdict-intro.mp4
│     ├─ agentverdict-intro.zh.vtt
│     ├─ agentverdict-intro.en.vtt
│     ├─ ceo-intro.mp4
│     ├─ gdo-ainew-intro.mp4
│     └─ gdo-ainew-intro.en.vtt
├─ CNAME
├─ .nojekyll
└─ README.md
```

## 命名規則

- 英文版放在根目錄，繁體中文版放在 `zh/`，兩邊檔名相同。
- 圖片放 `assets/img/`，影片放 `assets/video/`。
- 檔名一律使用小寫英文，用 `-` 連接，表達內容；不以數字區分語言版本。
- `zh/` 內的頁面以 `../assets/` 引用共用資源。
- 每頁都有 `canonical`，並以 `hreflang`（`en`／`zh-Hant`）互相指向另一語言的同一頁。

## 頁面對照表

| 英文 | 繁體中文 | 頁面用途 |
|---|---|---|
| `index.html` | `zh/index.html` | 首頁：SVG 矽裁決閘、專利、驗證、合作模式 |
| `agentverdict.html` | `zh/agentverdict.html` | AgentVerdict 金融版產品頁：介紹影片、兩個機種、版本鎖定、硬體規格 |
| `gdo.html` | `zh/gdo.html` | GDO 產品頁：AI 新銳緣由、成果介紹影片、四個步驟、線上試用 |
| `report.html` | `zh/report.html` | SVG 產品原型驗證報告 |
| `ceo.html` | `zh/ceo.html` | 執行長介紹與里程碑 |

## 更新紀錄

- 2026-11-30｜全站改版：更新專利與獎項內容，新增共用頁首、導覽與頁尾｜a25e0c0
- 2026-11-30｜首頁「商業模式」改為「合作模式」｜8101578
- 2026-12-01｜首頁專利區更新專利號 I948767｜0180358
- 2026-12-01｜首頁專利卡狀態標籤統一用詞｜e5b2519
- 2026-12-01｜首頁專利區改為兩條產品線｜3d7dd4f
- 2026-12-08｜執行長頁新增 2026/12 里程碑｜a51757f
- 2026-12-20｜執行長頁新增 2026/12 AgentVerdict 金融版 MVP 里程碑｜0b00cdb
- 2026-12-20｜執行長頁移除 2026/08 AgentVerdict MVP 里程碑｜aa66f3e
- 2026-12-20｜新增 AgentVerdict 產品頁（中英），導覽與首頁加入連結｜0a3a49d
- 2026-12-20｜網站改為英文在根目錄、中文在 zh/，檔名重新整理｜aa12078
- 2026-12-20｜AgentVerdict 頁專利說明更新為四件中華民國發明專利（中英）｜36c1537
- 2026-12-20｜執行長頁 2026/12 高雄金融科技創新園區里程碑改寫（中英）｜1b78029
- 2026-12-20｜執行長頁專利相關說法改為中性用詞（中英）｜cad8137
- 2026-12-20｜報告頁與執行長頁專利說法改為中性用詞，執行長頁更新美國專利審查狀態（中英）｜795df3a
- 2026-12-20｜執行長頁 2026/10 里程碑美國專利狀態與其他三項統一（中英）｜27fcd2a
- 2026-12-22｜AgentVerdict 頁新增介紹影片、兩個機種、版本鎖定、硬體規格與實績，數字更新（中英）｜671c065
- 2026-12-23｜新增 GDO 產品頁（中英）：成果介紹影片、四個步驟與線上試用連結，導覽與首頁加入連結｜d9b3ae2
- 2026-12-23｜AgentVerdict 頁介紹影片更新為 v1.5，字幕與封面同步更新（中英）｜3740e80
