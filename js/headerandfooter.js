document.addEventListener("DOMContentLoaded", () => {
  // 載入導覽列
  fetch("pages/header.html")
    .then(response => {
      if (!response.ok) throw new Error("找不到 pages/header.html");
      return response.text();
    })
    .then(data => {
      const navbar = document.getElementById("navbar-wrapper");
      if (navbar) navbar.innerHTML = data;
    })
    .catch(error => console.error("載入導覽列失敗:", error));

  // 載入頁尾（請確認檔案路徑是否為 pages/footer.html）
  fetch("pages/footer.html")
    .then(response => {
      if (!response.ok) throw new Error("找不到 pages/footer.html");
      return response.text();
    })
    .then(data => {
      const footer = document.getElementById("footer-container");
      if (footer) footer.innerHTML = data;
    })
    .catch(error => console.error("載入頁尾失敗:", error));
});
