const themeToggle = document.getElementById("themeToggle");
const langToggle = document.getElementById("langToggle");

// الوضع الليلي
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// الترجمة
const translations = {
  en: {
    dashboard: "Dashboard",
    home: "Home",
    users: "Users",
    settings: "Settings",
    logout: "Logout",
    welcome: "Welcome, Mohamed",
    sales: "Sales",
    orders: "Orders",
    clients: "Clients",
    latestOrders: "Latest Orders",
    customer: "Customer",
    status: "Status",
    price: "Price",
    done: "Done",
    pending: "Pending",
  },
  ar: {
    dashboard: "لوحة التحكم",
    home: "الرئيسية",
    users: "المستخدمين",
    settings: "الإعدادات",
    logout: "تسجيل الخروج",
    welcome: "مرحبًا، محمد",
    sales: "المبيعات",
    orders: "الطلبات",
    clients: "العملاء",
    latestOrders: "أحدث الطلبات",
    customer: "العميل",
    status: "الحالة",
    price: "السعر",
    done: "تم",
    pending: "قيد التنفيذ",
  }
};

let currentLang = "ar";

langToggle.addEventListener("click", () => {
  currentLang = currentLang === "ar" ? "en" : "ar";
  langToggle.textContent = currentLang === "ar" ? "EN" : "AR";
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
  applyTranslations();
});

function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    el.textContent = translations[currentLang][key] || key;
  });
}
