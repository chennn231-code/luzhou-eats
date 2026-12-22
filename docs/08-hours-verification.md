# 營業時間查證流程（決策 D4）

版本 1.0｜2026-12-22

## 原則（2026-12-22 依使用者決定放寬）
- 優先用店家自己維護的來源：店家的 Facebook、Instagram、LINE 官方帳號、官網、外送平台店家頁（sourceType: official）
- 也接受一年內的媒體報導、美食整理文章、訂位或外送平台資料（sourceType: media 或 platform），網站會標示「非店家官方」
- 個人部落格、論壇、一年以上的文章、看不出發布日期的頁面都不採用
- 不從 Google 地圖複製營業時間、地址或座標（Google 使用條款）
- 來源互相矛盾時，採用日期較新的那一筆
- 查不到就維持「尚未確認」，不推測、不補造
- 店家公告暫停營業或歇業，照實記錄 status

## 欄位（寫進 data/restaurants.json）
| 欄位 | 說明 | 例 |
| --- | --- | --- |
| hours | 一週營業時間，空字串＝公休，null＝未確認；跨午夜寫成 17:00-01:00 | {"mon":"06:30-14:00","sun":""} |
| address | 店家來源上寫的地址（可省略） | 新北市蘆洲區… |
| phone | 店家來源上寫的電話（可省略） | 02-2281-0000 |
| status | operational／temporarily_closed／permanently_closed | operational |
| source | 來源種類 | 店家 Facebook |
| sourceUrl | 來源網址，必須是 https | https://www.facebook.com/… |
| locText | 小吃攤的位置說明（投稿時必填） | 得勝街和三民路口，湧蓮寺側門旁 |
| hoursNote | 營業時間補充 | 賣完為止 |
| sourceType | official（店家官方）、media（媒體或整理文章）、platform（訂位或外送平台）、resident（民眾回報、已確認） | media |
| checkedAt | 查證日期 YYYY-MM-DD（台北時間） | 2026-12-22 |
| closures | 年節或臨時休息，每筆都要有來源 | [{"from":"2027-02-05","to":"2027-02-10","note":"年節休息","source":"店家 Facebook","sourceUrl":"https://…","checkedAt":"2027-01-15"}] |
| lat、lng | 依店家公告的地址，用 OpenStreetMap 轉換的位置，只接受落在蘆洲區範圍內的結果 | 25.0866、121.4737 |
| geo | 位置來源 | OpenStreetMap |

只更新有來源支持的欄位；其他欄位保持原樣

## 年節與臨時休息
- 只採用店家自己公開的休息公告（粉專、IG、LINE 官方帳號、官網、外送平台公告），每筆都寫來源、網址和查證日
- 沒有公告不代表有營業，網站會提醒出發前再確認
- 每年 1 月 1 日到 2 月 15 日的排程，會多查有來源網址的店有沒有春節休息公告（每次最多多 15 間）
- 結束超過 30 天的休息紀錄會自動移除

## 排程（省用量版）
- 每月 1 日和 15 日凌晨 04:17 自動執行（約兩週一次），每次最多查 15 間
- 優先順序：從沒查過的店 → 有來源且超過 8 週沒查的店 → 查無公告且超過 12 週的店；都沒有就直接結束
- 每間店最多一次搜尋加一次讀頁；有來源網址的店只重讀那個網址
- 一次找不到可靠來源就放棄，12 週後再試
- 紀錄只寫三到五行，回報只傳兩三行
- 預估第一輪約 7 個月查完全部店家，之後每次通常只需確認少數幾間

## 民眾與店家投稿
- 投稿必須有：店名、位置（Google 地圖連結、地址或位置說明三選一，小吃攤一定要有位置說明）、營業時間、投稿人身分（民眾或店家）、親自確認勾選、確認日期（兩個月內）
- 管理者（網站擁有者）看過表單回覆、覺得可信，才寫進 data/restaurants.json
- 寫入時 sourceType 用 resident 或 owner，source 寫「民眾投稿」或「店家提供」，checkedAt 用投稿人的確認日期
- 有疑慮的投稿先不放；同一間店有兩位以上民眾回報一致時優先採用

## 預約與特殊須知（notice，1.9.0 起）

- 格式：`notice: {booking, tags, note, source, sourceUrl, checkedAt}`
- booking：`required` 需要預約、`recommended` 建議先訂位、`walkin` 不收訂位，查不到寫 `null`
- tags：`queue` `cashOnly` `timeLimit` `minCharge` `noFee` `svcFee` `soldOut` `petOk` `access`
- 只寫來源明確寫到的內容，note 用「來源寫……」轉述，不自行推測
- 來源規則與營業時間相同：店家公告優先，其次一年內的媒體與平台資料，標示非店家官方
