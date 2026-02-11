// Buat menu saat ekstensi diinstal
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "fillFormMenu",
    title: "Isi Form Otomatis",
    contexts: ["page", "editable"], // Muncul di area kosong halaman atau di input
  });
});

// Jalankan fungsi saat menu diklik
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "fillFormMenu") {
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: fillFormLogic, // Fungsi ini kita definisikan ulang di sini
    });
  }
});

// Masukkan logika yang sama dengan content.js agar background.js mengenalnya
function fillFormLogic() {
  const getRandomString = (length) => {
    const chars = "abcdefghijklmnopqrstuvwxyz";
    let result = "";
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result.charAt(0).toUpperCase() + result.slice(1);
  };

  const today = new Date().toISOString().split("T")[0];
  const currentTime = new Date().toTimeString().split(" ")[0].slice(0, 5); // Format HH:mm

  const inputs = document.querySelectorAll("input, textarea, select");

  inputs.forEach((el) => {
    // Skip jika elemen tersembunyi, disabled, atau readonly
    if (el.disabled || el.readOnly || el.type === "hidden") return;

    const type = el.type ? el.type.toLowerCase() : "";
    const tagName = el.tagName.toLowerCase();

    // --- LOGIKA SKIP (Jangan timpa jika sudah ada isi) ---
    if (
      [
        "text",
        "email",
        "number",
        "password",
        "tel",
        "url",
        "date",
        "time",
        "datetime-local",
        "color",
        "range",
      ].includes(type) ||
      tagName === "textarea"
    ) {
      if (el.value && el.value.trim() !== "") return;
    }
    if (
      tagName === "select" &&
      el.value &&
      el.value.trim() !== "" &&
      el.selectedIndex !== 0
    )
      return;
    if (
      type === "radio" &&
      document.querySelector(`input[name="${el.name}"]:checked`)
    )
      return;
    if (type === "checkbox" && el.checked) return;

    // --- LOGIKA PENGISIAN BERDASARKAN TIPE ---
    if (tagName === "textarea") {
      el.value =
        "Lorem ipsum dolor sit amet, " +
        getRandomString(20) +
        " " +
        getRandomString(15) +
        ".";
    } else if (tagName === "select") {
      // Pilih opsi secara acak (mulai dari index 1 jika index 0 biasanya placeholder)
      if (el.options.length > 1) {
        el.selectedIndex =
          Math.floor(Math.random() * (el.options.length - 1)) + 1;
      } else if (el.options.length === 1) {
        el.selectedIndex = 0;
      }
    } else {
      switch (type) {
        case "text":
          el.value = getRandomString(10);
          break;
        case "email":
          el.value = getRandomString(7).toLowerCase() + "@mail.test";
          break;
        case "number":
          // Cek jika ada min/max attribute
          const min = el.min ? parseInt(el.min) : 1;
          const max = el.max ? parseInt(el.max) : 100;
          el.value = Math.floor(Math.random() * (max - min + 1)) + min;
          break;
        case "password":
          el.value = "P@ss" + Math.floor(1000 + Math.random() * 9000);
          break;
        case "date":
          el.value = today;
          break;
        case "time":
          el.value = currentTime;
          break;
        case "datetime-local":
          el.value = today + "T" + currentTime;
          break;
        case "tel":
          el.value = "0812" + Math.floor(10000000 + Math.random() * 90000000);
          break;
        case "url":
          el.value = "https://www." + getRandomString(8).toLowerCase() + ".id";
          break;
        case "range":
          el.value = el.max ? parseInt(el.max) / 2 : 50;
          break;
        case "color":
          el.value =
            "#" +
            Math.floor(Math.random() * 16777215)
              .toString(16)
              .padStart(6, "0");
          break;
        case "checkbox":
          el.checked = true; // Atau gunakan Math.random() > 0.5 jika ingin acak
          break;
        case "radio":
          el.checked = true;
          break;
      }
    }

    // Trigger event agar framework (React, Vue, Angular) sadar ada perubahan
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  });

  console.log("Auto-fill dummy data selesai.");
}
