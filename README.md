# 中華民國童軍進程手冊（線上閱讀版）

依據中華民國童軍總會民國 110 年 2 月 21 日修正通過之《中華民國童軍進程合格標準（童軍、行義童軍訓練進程）》編寫的線上閱讀手冊。

- **線上閱讀網址**：[https://James921007.github.io/scout-handbook/](https://James921007.github.io/scout-handbook/)
- **涵蓋範圍**：初級、中級、高級童軍完整條文詳解與原創步驟 SVG 圖解（共 27 篇內容頁面、28 張原創向量圖解），以及獅級、長城級、國花級總覽與可列印六級自我檢核表。

## 本機預覽方式

```bash
pip install mkdocs-material mkdocs-glightbox
mkdocs serve
```

開啟瀏覽器前往 `http://127.0.0.1:8000` 即可預覽。

## 自動部署

本儲存庫已內建 `.github/workflows/deploy.yml`。每次推送更新至 `main` 分支時，GitHub Actions 會自動建置並更新 GitHub Pages 網站。
