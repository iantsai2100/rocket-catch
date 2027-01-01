# 筷子夾火箭

3D 火箭回收網頁遊戲。純靜態網站，沒有建置步驟，也沒有後端。

- `public/index.html`：版面與介面
- `public/world.js`：3D 場景、粒子與破壞效果
- `public/game.js`：關卡、物理、操作、聲音與聲控
- `public/three.min.js`：Three.js 0.160.0（MIT 授權，見 `public/three-LICENSE.txt`）
- `public/_headers`：Cloudflare 的回應標頭設定

本機試玩：在這個資料夾執行 `python3 -m http.server 8000 -d public`，再開啟 http://localhost:8000

本遊戲為個人創作，與任何航太公司無關。
- `wrangler.jsonc`：Cloudflare 部署設定，網站內容在 `public`
