const form = document.querySelector("form");
const toast = document.getElementById("toast");

function showToast(message, color = "#383848") {
  if (!toast) return;

  toast.textContent = message;
  toast.style.background = color;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");

    const name = nameInput ? nameInput.value.trim() : "";
    const email = emailInput ? emailInput.value.trim() : "";
    const subject = subjectInput ? subjectInput.value.trim() : "";
    const message = messageInput ? messageInput.value.trim() : "";

    if (!name || !email || !message) {
      showToast("❌ من فضلك املا البيانات المطلوبة", "red");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      showToast("❌ من فضلك أدخل بريدًا إلكترونيًا صحيحًا", "red");
      return;
    }

    const phone = "201012185204";
    const finalSubject = subject || "بدون عنوان";

    const text =
`🔥 طلب جديد من الموقع

👤 الاسم: ${name}
📧 الإيميل: ${email}
📌 الموضوع: ${finalSubject}
💬 الرسالة: ${message}`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

    showToast("📲 جاري فتح واتساب...", "#ffae00");

    setTimeout(() => {
      form.reset();
      window.location.href = url;
    }, 1000);
  });
}
