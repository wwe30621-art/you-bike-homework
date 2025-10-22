const api = "https://tcgbusfs.blob.core.windows.net/dotapp/youbike/v2/youbike_immediate.json";

const keyword = document.querySelector("#searchKeyword");
const form    = document.querySelector("#searchForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const query = keyword.value.trim().toLowerCase();   // ← 用 value，而且統一小寫
  if (!query) return;

  fetch(api)
    .then(res => res.json())
    .then(sites => {
      const siteList = document.querySelector(".siteList"); // ← 確認和 HTML 一樣（或改成 ".sitelist"）
      if (!siteList) {
        console.warn("找不到結果列表的容器，請確認 class 名稱");
        return;
      }
      siteList.innerHTML = "";

      sites
        .filter(site =>
          (site.ar  ?? "").toLowerCase().includes(query) ||   // ← 欄位保護 & 同一大小寫
          (site.sna ?? "").toLowerCase().includes(query)
        )
        .forEach(site => {
          const name = (site.sna ?? "").replace("YouBike2.0_", "");
          const item = `
            <li class="list-group-item fs-5">
              <i class="fas fa-bicycle"></i>
              ${name} (${site.sbi})<br>
              <small class="text-muted">${site.ar ?? ""}</small>
            </li>`;
          siteList.insertAdjacentHTML("beforeend", item);
        });
    })
    .catch(err => console.error("抓資料失敗：", err));
});
