// تسجيل حساب
function register() {
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;

  if (!email || !password) {
    alert("كملي البيانات");
    return;
  }

  localStorage.setItem("user", JSON.stringify({ email, password }));
  alert("تم إنشاء الحساب");
  window.location.href = "login.html";
}

// تسجيل دخول
function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const user = JSON.parse(localStorage.getItem("user"));

  if (!user || user.email !== email || user.password !== password) {
    alert("البيانات غير صحيحة");
    return;
  }

  localStorage.setItem("loggedIn", "true");
  window.location.href = "index.html";
}

// حماية الصفحات
function checkAuth() {
  if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
  }
}
function autoLogin() {
  const loggedIn = localStorage.getItem("loggedIn");
  const remember = localStorage.getItem("rememberDevice");

  if (loggedIn === "true" && remember === "true") {
    console.log("تم تسجيل الدخول تلقائيًا");
  }
}

document.addEventListener("DOMContentLoaded", autoLogin);

// تسجيل خروج
function logout() {
  localStorage.removeItem("user");
  window.location.href = "login.html";
}
 function checkAuth() {
  const loggedIn = localStorage.getItem("loggedIn");

  const loginBtn = document.getElementById("loginBtn");
  const logoutBtn = document.getElementById("logoutBtn");

  if (loggedIn === "true") {
    loginBtn.style.display = "none";
    logoutBtn.style.display = "inline-block";
  } else {
    loginBtn.style.display = "inline-block";
    logoutBtn.style.display = "none";
  }
}

function logout() {
  localStorage.removeItem("loggedIn");
  window.location.reload();
}
