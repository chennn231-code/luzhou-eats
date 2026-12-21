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
  feedbackFormUrl: ""
};
