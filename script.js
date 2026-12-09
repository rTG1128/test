const toast = document.querySelector("#toast");
const toastText = toast.querySelector("span");
const menuButton = document.querySelector("#menuButton");
const edgeMenu = document.querySelector("#edgeMenu");
let toastTimer;

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }

    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    textarea.remove();
    return copied;
  } catch {
    return false;
  }
}

function showToast(message) {
  toastText.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 1900);
}

async function copyCurrentLink() {
  const copied = await copyText(window.location.href);
  showToast(copied ? "包裹档案链接已复制" : "复制失败，请使用浏览器地址栏复制");
}

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const copied = await copyText(button.dataset.copy);
    showToast(copied ? "已复制到剪贴板" : "复制失败，请手动选择");
  });
});

document.querySelectorAll("[data-copy-page]").forEach((button) => {
  button.addEventListener("click", copyCurrentLink);
});

document.querySelectorAll("[data-scroll-top]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

document.querySelectorAll("[data-demo-action]").forEach((button) => {
  button.addEventListener("click", () => {
    showToast("这是包裹页面的界面演示");
  });
});

const receivedButton = document.querySelector("#receivedButton");
const receivedKey = "boxday-nfc-received-SF143867209056";

function setReceivedState(isReceived) {
  receivedButton.classList.toggle("is-confirmed", isReceived);
  receivedButton.querySelector("span").textContent = isReceived ? "已确认收到" : "确认已收到";
  receivedButton.setAttribute("aria-pressed", String(isReceived));
}

try {
  setReceivedState(localStorage.getItem(receivedKey) === "true");
} catch {
  setReceivedState(false);
}

receivedButton.addEventListener("click", () => {
  const isReceived = receivedButton.getAttribute("aria-pressed") !== "true";
  setReceivedState(isReceived);
  try {
    localStorage.setItem(receivedKey, String(isReceived));
  } catch {
    // The visual state still works when browser storage is unavailable.
  }
  showToast(isReceived ? "已确认收到这份包裹" : "已取消确认");
});

function setMenuOpen(isOpen) {
  edgeMenu.classList.toggle("is-open", isOpen);
  edgeMenu.setAttribute("aria-hidden", String(!isOpen));
  menuButton.setAttribute("aria-expanded", String(isOpen));
}

menuButton.addEventListener("click", (event) => {
  event.stopPropagation();
  setMenuOpen(!edgeMenu.classList.contains("is-open"));
});

edgeMenu.addEventListener("click", (event) => event.stopPropagation());
document.addEventListener("click", () => setMenuOpen(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenuOpen(false);
});

document.querySelector("#backButton").addEventListener("click", () => {
  if (history.length > 1) history.back();
  else showToast("已经是包裹档案的第一页");
});

document.querySelector("#forwardButton").addEventListener("click", () => {
  history.forward();
});

document.querySelector("#reloadButton").addEventListener("click", () => {
  window.location.reload();
});

document.querySelector("#favoriteButton").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const active = button.classList.toggle("is-favorite");
  const path = button.querySelector("path");
  path.style.fill = active ? "currentColor" : "none";
  button.style.color = active ? "#0f6cbd" : "";
  showToast(active ? "已收藏此包裹页面" : "已取消收藏");
});

document.querySelector("#printButton").addEventListener("click", () => {
  setMenuOpen(false);
  window.print();
});

document.querySelector("#copyMenuLink").addEventListener("click", () => {
  setMenuOpen(false);
  copyCurrentLink();
});

document.querySelector("#copyLinkButton").addEventListener("click", copyCurrentLink);
