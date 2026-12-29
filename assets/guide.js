(() => {
  "use strict";

  const toast = document.getElementById("toast");
  let toastTimer = 0;

  function showToast(message) {
    if (!toast) return;
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("show");
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("show");
    }, 1900);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // 继续使用本地回退方案
      }
    }

    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);

    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (_) {
      copied = false;
    }
    textarea.remove();
    return copied;
  }

  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const text = button.getAttribute("data-copy") || "";
      const label = button.getAttribute("data-copy-label") || "地址";
      const copied = await copyText(text);
      showToast(copied ? `已复制${label}` : "复制失败，请长按或手动选择地址复制");
    });
  });

  document.querySelectorAll("[data-open-url]").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("[data-copy], a[href]")) return;
      const url = card.getAttribute("data-open-url");
      if (url) window.open(url, "_blank", "noopener,noreferrer");
    });
  });
})();
