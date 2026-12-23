// 蘆洲食光｜網站設定檔
// 只要改這個檔案，不用動 index.html

window.LUZHOU_CONFIG = {
  // Google Maps 瀏覽器金鑰（選填），申請與限制方式見 README.md
  googleMapsApiKey: "",

  // 是否在使用者打開店家時，向 Google 即時讀取地址與營業時間（產品決策 D1）
  // 會產生 Places API 費用，確認預算與用量上限之前請保持 false
  livePlaces: false,

  // GitHub 專案，格式 "帳號/專案名稱"，填了之後「推薦給大家」會開 GitHub Issue
  githubRepo: "",

  // Google 表單網址（必須是 https://docs.google.com/forms/... 或 https://forms.gle/...）
  // 沒填時，網站只會顯示「回饋表單準備中」，不會出現假的按鈕
  feedbackFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdcPBC5ghZQbEDevbcAXvvmMVphnF4Qu_yMNr487do_rLgKeg/viewform",

  // 「回報營業時間」用的 Google 表單網址（同樣只接受 docs.google.com/forms 或 forms.gle）
  // 沒填時，店家詳情不會出現回報按鈕
  reportFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdcPBC5ghZQbEDevbcAXvvmMVphnF4Qu_yMNr487do_rLgKeg/viewform",

  // 選填：表單裡「店名」題目的欄位代碼，格式像 "entry.123456789"
  // 填了之後按回報會自動帶入店名，取得方式見 README.md
  reportFormNameField: "",

  // 照片上傳用的 Google 表單網址（表單裡要有「檔案上傳」題目，建議獨立一份）
  // 沒填時，照片選項顯示「準備中」，文字心得仍可使用；內容規格見 docs/11-photo-consent.md
  photoFormUrl: "",

  // 「找店」頁的地圖底圖（Leaflet 圖磚網址），留空就不顯示地圖，清單會排滿整頁
  // 原本用的 CARTO 改成需要金鑰，已停用，換新的底圖前先確認使用條款
  tileUrl: "",
  tileUrlDark: "",
  tileCredit: "",

  // 首頁天氣，資料來自 Open-Meteo（免金鑰，限非商業網站，網站放廣告或收費前要先關掉）
  // 預設查蘆洲；使用者按同意後，改查他附近（只送約 1 公里範圍的大概位置），改成 false 就不顯示
  weather: true,

  // 正式網址，用來產生「分享這間店」的連結
  siteUrl: "https://chennn231-code.github.io/luzhou-eats/"
};
