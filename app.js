// 📦 1. API 資料來源（YouBike 即時資料 JSON 檔）
const api = "https://tcgbusfs.blob.core.windows.net/dotapp/youbike/v2/youbike_immediate.json";

// 🔍 2. 抓取 HTML 裡的搜尋欄與表單元素
const keyword = document.querySelector("#searchKeyword");  // 搜尋輸入框
const form = document.querySelector("#searchForm");        // 搜尋表單（用來監聽 submit）

// 🧠 3. 監聽表單送出事件
form.addEventListener("submit", (e) => {
  e.preventDefault(); // ← 阻止表單預設重新整理頁面的行為

  // ✏️ 4. 取得使用者輸入的關鍵字，去除前後空白並轉小寫（方便比對）
  const query = keyword.value.trim().toLowerCase();
  if (!query) return; // 若沒輸入任何字就不執行

  // 🌐 5. 向 API 發出請求，取得 JSON 資料
  fetch(api)
    .then(res => res.json())  // 將回傳結果轉換成 JSON 格式
    .then(sites => {          // sites 是整份 YouBike 的站點資料陣列

      // 🧱 6. 找出 HTML 裡顯示結果的容器（class 名稱要和 HTML 對上）
      const siteList = document.querySelector(".siteList");
      if (!siteList) {
        console.warn("找不到結果列表的容器，請確認 class 名稱正確");
        return;
      }

      // 🔄 7. 清空上次搜尋結果
      siteList.innerHTML = "";

      // 🔍 8. 篩選出符合搜尋條件的站點
      sites
        .filter(site =>
          (site.ar ?? "").toLowerCase().includes(query) || // 比對站點地址 (ar)
          (site.sna ?? "").toLowerCase().includes(query)   // 比對站點名稱 (sna)
        )

        // 🧩 9. 逐一產生顯示 HTML 元素
        .forEach(site => {
          const name = (site.sna ?? "").replace("YouBike2.0_", ""); // 移除站名前綴
          const item = `
            <li class="list-group-item fs-5">
              <i class="fas fa-bicycle"></i>
              ${name} (${site.sbi})<br>
              <small class="text-muted">${site.ar ?? ""}</small>
            </li>
          `;
          // 💡 10. 把每一筆結果插入到結果區域
          siteList.insertAdjacentHTML("beforeend", item);
        });
    });
});
