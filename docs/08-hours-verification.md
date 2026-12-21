# 營業時間查證流程（決策 D4）

版本 1.0｜2026-12-22

## 原則
- 只用店家自己維護的來源：店家的 Facebook、Instagram、LINE 官方帳號、官網，或店家自己在外送平台（Uber Eats、foodpanda）設定的店家頁
- 不從 Google 地圖複製營業時間、地址或座標（Google 使用條款）
- 部落格、新聞、懶人包只能當線索，不能當來源；一年以上的貼文不採用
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
| checkedAt | 查證日期 YYYY-MM-DD（台北時間） | 2026-12-22 |

只更新有來源支持的欄位；其他欄位保持原樣

## 每週排程
- 每週一凌晨自動執行一次
- 每次最多查 40 間：先查從沒查過的，再查 checkedAt 最舊的；約 6 週輪完全部店家
- 有變動的店（時間改了、暫停營業、找不到來源）列在 docs/verification-log.md，最新一次放最上面
- 檢查 JSON 格式正確、每行一間店、id 不變之後才提交並推上 main
