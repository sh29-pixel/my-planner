// ====== LANGUAGE ======
let lang = localStorage.getItem("lang") || "en";

const translations = {
  en: {
    home: "Home",
    tasks: "Tasks",
    appointments: "Appointments",
    about: "About",
    welcome: "Welcome to My Planner",
    desc: "Organize your tasks and appointments easily"
  },
  ar: {
    home: "الرئيسية",
    tasks: "المهام",
    appointments: "المواعيد",
    about: "عنّا",
    welcome: "مرحبًا بك في My Planner",
    desc: "نظّم مهامك ومواعيدك بسهولة"
  }
};

function applyLang() {
  document.documentElement.lang = lang;
  document.body.style.direction = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-key]").forEach(el => {
    const key = el.dataset.key;
    if (translations[lang][key]) {
      el.innerText = translations[lang][key];
    }
  });
}

function toggleLang() {
  lang = lang === "en" ? "ar" : "en";
  localStorage.setItem("lang", lang);
  applyLang();
}

document.addEventListener("DOMContentLoaded", applyLang);

// ====== NOTIFICATIONS (مرة وحدة) ======
if ("Notification" in window && Notification.permission === "default") {
  Notification.requestPermission();
}
