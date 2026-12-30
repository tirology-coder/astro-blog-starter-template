const mobileMenu = document.querySelector(".mobile-menu");
mobileMenu?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => { mobileMenu.open = false; }));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenu?.open) {
    mobileMenu.open = false;
    mobileMenu.querySelector("summary")?.focus();
  }
});

document.querySelectorAll("[data-share-button]").forEach((button) => {
  button.addEventListener("click", async () => {
    const status = button.parentElement?.querySelector("[data-share-status]") ??
      document.querySelector("[data-share-status]");
    const canonicalUrl = document.querySelector('link[rel="canonical"]')?.href || window.location.href;
    const shareData = { title: document.title, url: canonicalUrl };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        if (status) status.textContent = "Ссылка отправлена.";
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareData.url);
        if (status) status.textContent = "Ссылка скопирована.";
      } else {
        if (status) status.textContent = "Скопируйте адрес из строки браузера.";
      }
    } catch (error) {
      if (error?.name !== "AbortError" && status) status.textContent = "Не удалось поделиться. Скопируйте адрес страницы.";
    }
  });
});

if ("serviceWorker" in navigator && window.isSecureContext) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  });
}
