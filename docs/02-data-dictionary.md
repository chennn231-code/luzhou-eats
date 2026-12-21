# 02 資料治理與資料字典

版本 0.1｜2026-12-21

## 資料檔

依決策 D1（2026-12-22）資料分成兩份
- `data/restaurants.json`（公開）：`id`、`name`、`cuisine`、`meals`（收藏清單標記的宵夜）、`diet`（素食）、`url`、`placeId`
- `data/snapshot.local.json`（私人，.gitignore）：從 Google 地圖讀到的地址、座標、價位、類型、營業時間、營運狀態、查證日；只供私人預覽
- 即時模式：使用者打開店家時才向 Google Places 讀取，快取在使用者瀏覽器最多 30 天（Google 條款允許的上限），place ID 可以長期保存


`data/restaurants.json`：一個陣列，每行一間店（方便 Git 比對差異）
資料結構版本：`schema 1`（變更欄位時須在 CHANGELOG 記錄，並提供轉換方式）

## 欄位

| 欄位 | 型態 | 必填 | 允許值與規則 | 來源 | 更新規則 |
| --- | --- | --- | --- | --- | --- |
| `id` | string | 是 | `g` + Google 地圖 CID；無法取得時 `n` + 流水號；永不重複、不重用 | Google 地圖 | 不可變更 |
| `name` | string | 是 | 店家在 Google 地圖上的正式名稱 | Google 地圖 | 店家改名時更新 |
| `listName` | string | 否 | 收藏清單上的原始名稱（可能含公告文字） | 收藏清單 | 僅供比對 |
| `nameEn` | string | 否 | 英文名稱；沒有就不填，不自行翻譯店名 | 店家官方 | 人工 |
| `cats` | string[] | 是 | 料理類型代碼，見下表；可多個 | 收藏清單 | 人工 |
| `address` | string | 是* | 完整地址，必須含「蘆洲」 | Google 地圖 | 每次查證 |
| `lat` / `lng` | number | 是* | WGS84，小數 6 位；必須落在蘆洲範圍 | Google 地圖 | 每次查證 |
| `price` | string \| null | 否 | Google 地圖每人價位區間，例如 `$1-200`；未知為 `null` | Google 地圖 | 每次查證 |
| `type` | string \| null | 否 | Google 地圖的店家型態，例如「麵店」 | Google 地圖 | 每次查證 |
| `hours` | object \| null | 否 | `{mon..sun: "HH:MM-HH:MM,..."}`；空字串＝當天休息；跨午夜寫 `18:00-02:00`；`null`＝尚未確認 | Google 地圖 | 每次查證 |
| `status` | string | 是 | `operational` / `temporarily_closed` / `permanently_closed` / `unknown` | Google 地圖 | 每次查證 |
| `url` | string | 否 | `https://maps.google.com/?cid=…` | 系統產生 | 隨 id |
| `source` | string | 是 | 資料來源說明 | 系統 | — |
| `checkedAt` | string | 是 | 最後查證日期 `YYYY-MM-DD`（台北時間） | 系統 | 每次查證 |
| `verified` | string[] | 是 | 已查證欄位，例如 `["address","hours","location"]`；不在清單內的欄位視為尚未確認 | 系統 | 每次查證 |
| `note` | string | 否 | 站方推薦語（客觀描述，非評分） | 人工 | 人工 |

\* 至少要有地址或座標其一，否則不上架

時區一律為 Asia/Taipei

## 可信狀態

| 狀態 | 判定 | 介面呈現 |
| --- | --- | --- |
| 已查證 | 欄位在 `verified` 內，且 `checkedAt` 在 90 天內 | 正常顯示 |
| 可能過期 | 已查證但超過 90 天 | 顯示「資料更新於 …」提醒 |
| 尚未查證 | 欄位不在 `verified` 內 | 顯示「尚未確認」 |
| 暫時無法取得 | 查證時來源讀不到 | 顯示「尚未確認」 |
| 來源矛盾 | 兩個來源不一致 | 不上架該欄位，列入人工處理 |
| 不適用 | 例如攤販沒有固定地址 | 顯示「不適用」 |

禁止把未知的營業時間顯示成「休息中」，也禁止把未知價位顯示成免費或 0

## 料理類型（cats）

| 代碼 | 名稱 |
| --- | --- |
| fried | 炸物/串燒/滷味 |
| other | 其它美食 |
| italian | 義式料理 |
| thai | 泰式料理 |
| chinese | 中式料理 |
| drinks | 飲品/點心/冰品/咖啡廳/麵包店 |
| brunch | 早午餐 |
| rice | 滷肉飯/飯類/便當 |
| veg | 素食 |
| hotpot | 火鍋 |
| japanese | 日式料理/居酒屋 |
| latenight | 宵夜場 |
| bbq | 燒肉店/牛排店 |
| healthy | 健康系列 |
| american | 美式料理 |
| noodles | 麵食/水餃 |

目前的分類沿用收藏清單，其中混了不同維度（例如「宵夜場」是用餐時段、「素食」是飲食需求、「健康系列」是風格），見 06 差距分析的建議

## 重複與分店

- 以 `id`（Google CID）判定是否為同一間店；同名不同分店是不同的店，各自一筆
- 同一間店出現在多個清單，合併成一筆，`cats` 列出全部分類
- 新推薦送進來時先比對 CID，再比對「名稱＋地址」

## 個人資料分離

收藏、已造訪、私人筆記只存在使用者瀏覽器（localStorage `lz.*` 鍵），不寫入 `restaurants.json`，也不送進回饋表單

## 資料來源與授權注意

目前店家資料取自產品負責人自己的 Google 地圖收藏清單，並在 Google 地圖逐店讀取地址、營業時間與座標
Google 地圖平台的服務條款對「把 Google 地圖內容抄存並在其他網站重新發布」有限制
上線公開前，請產品負責人決定以下其中一種做法（見 06 決策 D1）：
1. 只保存店名、分類、座標與 Google 地圖連結，地址與營業時間在使用者端用官方 Places API 即時讀取
2. 由站方人工查證（店家門口、官方粉專）後自行登錄，來源改為「站方查證」
3. 維持現狀作為私人使用，不公開
