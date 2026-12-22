# 蘆洲食光 Luzhou Eats

蘆洲人互相分享的美食地圖：依口味、星期、時間篩選，看店家有沒有開，一鍵開 Google 地圖、複製給家人、存成資訊小卡

## 文件

產品規範都在 `docs/`：產品憲章、資料字典、設計系統、互動契約、功能登錄表、差距分析與分階段計畫、回饋閉環、風險管理（`docs/risk-management/`）、品牌語言與文案（`docs/content-design/`）
更新紀錄見 `CHANGELOG.md`

## 檔案

| 檔案 | 用途 |
| --- | --- |
| `index.html` | 整個網站（畫面、樣式、程式都在這裡） |
| `config.js` | 設定：Google Maps 金鑰、GitHub 專案名稱 |
| `data/restaurants.json` | 公開店家清單，一行一間 |
| `data/snapshot.local.json` | 私人 Google 快照（不推上 GitHub） |

## 推上 GitHub 並發佈成網頁

1. 在 GitHub 建一個新的 repository，例如 `luzhou-food-map`（設成 Public）
2. 把這個資料夾裡的所有檔案上傳（包含 `.nojekyll`）
3. 到 repository 的 **Settings → Pages**，Source 選 **Deploy from a branch**，Branch 選 `main`、資料夾選 `/ (root)`，按 Save
4. 一兩分鐘後網址會出現在同一頁，格式是 `https://你的帳號.github.io/luzhou-food-map/`

## 店家資料格式（公開檔）

```json
{"id":"g5227620093447073866","name":"店名","cuisine":["noodles"],"meals":["latenight"],"diet":["veg"],"url":"https://maps.google.com/?cid=…","placeId":null}
```

- `cuisine` 口味代碼：noodles 麵食/水餃、rice 滷肉飯/飯類/便當、fried 炸物/串燒/滷味、chinese 中式、hotpot 火鍋、japanese 日式/居酒屋、bbq 燒肉/牛排、italian 義式、thai 泰式、american 美式、brunch 早午餐、drinks 飲品/點心/冰品/咖啡廳/麵包店、healthy 健康餐盒、other 其它
- `meals` 只放收藏清單特別標記的時段（目前只有 latenight）；其餘時段依營業時間自動判斷
- `diet` 飲食需求（目前只有 veg），未查證飲食戒律與過敏原
- 完整欄位說明見 `docs/02-data-dictionary.md`

## 店家資料與 Google 即時讀取（決策 D1）

- 公開的 `data/restaurants.json` 只有店名、分類與 Google 地圖連結
- `data/snapshot.local.json` 是從 Google 地圖讀到的私人快照，只用來在自己電腦或 Claude 預覽裡看效果，已列入 `.gitignore`，不會推上 GitHub
- 公開網站要顯示營業時間與位置，需要在 `config.js` 填 Google 金鑰並把 `livePlaces` 改成 `true`
- 費用提醒：目前設計是「打開店家才查一次」，每次約一筆 Places 查詢；若要讓「營業中」篩選涵蓋全部 216 間店，每位訪客會需要約 216 筆查詢，很快就會超過免費額度，啟用前請先在 Google Cloud 設定每日用量上限與預算警示

## 散步路線

編輯 `data/routes.json`，例如 `[{"id":"temple","title":"廟口小吃一條街","sub":"從湧蓮寺出發","stops":[{"id":"店家代碼","note":"先來一碗切仔麵"}]}]`；路線由網站擁有者自己決定，空陣列時不顯示

## 過年營業清單

`config.js` 可以加上 `cny:{from:"2027-02-05", to:"2027-02-10", showFrom:"2027-01-10", showTo:"2027-02-14"}` 調整日期；清單只列有查到休息公告的店

## 店家照片

1. 只用自己拍的、親友同意的，或店家同意提供的照片（不要用 Google 地圖或別人部落格的照片）
2. 放在 `images/shops/`，檔名用店家代碼，例如 `images/shops/g5238738474445164618.jpg`，建議寬 1200px、JPG
3. 在 `data/restaurants.json` 那間店加上 `"photo":{"src":"images/shops/檔名.jpg","credit":"自己拍攝","alt":"招牌乾麵"}`

## 蘆洲人說

在 `data/restaurants.json` 那間店加上 `"says":[{"text":"乾麵一定要加辣","by":"阿姨"}]`，最多顯示三句；只放自己或親友真的說過的話

## 回報營業時間表單（選填）

1. 到 Google 表單建一份表單，建議題目：店名（簡答）、營業時間（段落）、年節或臨時休息（段落）、資訊從哪裡看到的（簡答，例如店門口公告、粉專網址）
2. 按「傳送」複製表單網址，貼到 `config.js` 的 `reportFormUrl`
3. 想讓按鈕自動帶入店名：表單右上角選單 →「取得預先填入的連結」→ 店名填「測試」→ 取得連結，網址裡 `entry.` 開頭、後面接數字的那段就是欄位代碼，貼到 `reportFormNameField`
4. 回覆只有你看得到；確認可信後再寫進 `data/restaurants.json`，並在 source 寫「民眾回報（已確認）」與查證日

## 自動帶入店家資料（選填）

1. 到 Google Cloud Console 建立專案並啟用 **Maps JavaScript API** 與 **Places API (New)**（需要綁定帳單，有每月免費額度，請以 Google 官方說明為準）
2. 建立 API 金鑰，在「應用程式限制」選 **網站**，只允許 `https://你的帳號.github.io/*`
3. 把金鑰貼到 `config.js` 的 `googleMapsApiKey`

沒填金鑰也能用：系統會從分享文字讀出店名和地址，營業時間由民眾手動填

## 民眾推薦店家的流程

- 民眾按「存到我的地圖」：只存在他自己的瀏覽器
- 民眾按「送出推薦給大家」：若 `config.js` 有填 `githubRepo`，會開一張 GitHub Issue，管理者確認後把資料貼進 `data/restaurants.json` 就上線了
- 系統只接受地址含「蘆洲」的店，其他地區會提示不能放
