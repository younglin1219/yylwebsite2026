document.addEventListener("DOMContentLoaded", () => {
  // 判斷目前頁面是否位在 pages 資料夾內
  const isInPagesFolder = window.location.pathname.includes("/pages/");
  const basePath = isInPagesFolder ? "" : "pages/";

  // 載入導覽列
  fetch(`${basePath}header.html`)
    .then(response => {
      if (!response.ok) throw new Error(`找不到 ${basePath}header.html`);
      return response.text();
    })
    .then(data => {
      const navbar = document.getElementById("navbar-wrapper");
      if (navbar) navbar.innerHTML = data;
    })
    .catch(error => console.error("載入導覽列失敗:", error));

  // 載入頁尾
  fetch(`${basePath}footer.html`)
    .then(response => {
      if (!response.ok) throw new Error(`找不到 ${basePath}footer.html`);
      return response.text();
    })
    .then(data => {
      const footer = document.getElementById("footer-container");
      if (footer) footer.innerHTML = data;
    })
    .catch(error => console.error("載入頁尾失敗:", error));
});
