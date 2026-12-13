const form = document.querySelector("form");
const toast = document.getElementById("toast");

function showToast(message, color = "#383848") {
  toast.textContent = message;
  toast.style.background = color;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    showToast("❌ من فضلك املا البيانات المطلوبة", "red");
    return;
  }

  const phone = "201012185204";

  const text = 
`🔥 طلب جديد من الموقع

👤 الاسم: ${name}
📧 الإيميل: ${email}
📌 الموضوع: ${subject}
💬 الرسالة: ${message}`;

  const url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(text);

  showToast("📲 جاري فتح واتساب...", "#ffae00");

setTimeout(() => {
  window.location.href = url;
  form.reset();
}, 1000);
});