const gift = document.getElementById("gift");
const modal = document.getElementById("modal");
const reply = document.getElementById("reply");

gift.addEventListener("click", () => {
  gift.classList.add("open");
  setTimeout(() => modal.classList.add("show"), 450);
});

document.getElementById("yesButton").addEventListener("click", () => {
  reply.textContent = "เย้! สุขสันต์วันคริสต์มาส รักเธอนะคะ/ครับ 🎄❤️";
});

document.getElementById("thinkButton").addEventListener("click", () => {
  reply.textContent =
    "ไม่เป็นไรเลยน้า ขอแค่ได้ใช้เวลาดี ๆ ด้วยกันก็พอแล้ว 🐾❄️";
});

function closeLetter() {
  modal.classList.remove("show");
}

document.getElementById("closeButton").addEventListener("click", closeLetter);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeLetter();
  }
});