function sendMessage() {
  const input = document.getElementById("userInput");
  const message = input.value.trim();
  if (!message) return;

  addMessage(message, "user");

  // Javob olish
  const response = getBotResponse(message);
  setTimeout(() => {
    addMessage(response, "bot");
  }, 500);

  input.value = "";
}

function addMessage(text, sender) {
  const chatBox = document.getElementById("chatBox");
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotResponse(input) {
  const text = input.toLowerCase();

  if (text.includes("1")) return "Salom! Qanday yordam bera olaman?";
  if (text.includes("2")) return "Bu website orqali o'zingiz uchun kereli mahsulotni harid qilishingiz mumkin, va fast food va cinema sayt da kinolar ko'rish imkoniyatiga ham egasiz... yana savolingiz bormi ?";
  if (text.includes("3")) return "Operatirizmiz bilan aloqaga chiqish uchun (94) 623-74-43 raqamiga qo'ng'iroq qiling... yana savolingiz bormi ?";
  if (text.includes("4")) return "Bizning yetqazib berish xizmatimiz 6:00 dan 22:00 gacha xizmat ko'rsatadi... yana savolingiz bormi ?";

  return "Kechirasiz, bu savolni tushunmadim, man faqat chegaralangan savollarga javob beraman.";
}

