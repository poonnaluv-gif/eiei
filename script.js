const gift = document.getElementById("gift");
const modal = document.getElementById("modal");
const reply = document.getElementById("reply");
const yesButton = document.getElementById("yesButton");
const thinkButton = document.getElementById("thinkButton");

let thinkClickCount = 0;

gift.addEventListener("click", () => {
  gift.classList.add("open");
  setTimeout(() => modal.classList.add("show"), 450);
});

// พอกดปุ่มตกลง จะมียืนยัน + พลุฉลองแตกออกมา! 🎆
yesButton.addEventListener("click", () => {
  const confirmYes = confirm("แน่ใจแล้วนะว่าจะมาเป็นแฟนกันจริงๆ 💖");
  if (confirmYes) {
    reply.textContent = "เย้! สุขสันต์วันคริสต์มาส รักบีมที่สุดเลยนะค้าบ 🎄❤️";
    thinkButton.style.display = "none";

    // เอฟเฟกต์พลุฉลอง (Confetti)
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 }
    });
  }
});

// พอกดปุ่มขอคิดดูก่อน ปุ่มจะหด และปุ่มตกลงจะใหญ่ขึ้นเรื่อย ๆ
thinkButton.addEventListener("click", () => {
  thinkClickCount++;
  
  let currentThinkSize = Math.max(0.3, 0.95 - (thinkClickCount * 0.15));
  let currentYesSize = 0.95 + (thinkClickCount * 0.25);

  thinkButton.style.fontSize = `${currentThinkSize}rem`;
  thinkButton.style.padding = `${12 * currentThinkSize}px ${18 * currentThinkSize}px`;

  yesButton.style.fontSize = `${currentYesSize}rem`;
  yesButton.style.padding = `${12 * currentYesSize}px ${18 * currentYesSize}px`;

  if (thinkClickCount === 1) {
    reply.textContent = "แน่ใจน้าว่าจะคิดดูก่อน ลองคิดใหม่อีกทีสิ 🥺";
  } else if (thinkClickCount === 2) {
    reply.textContent = "ปุ่ม 'ตกลง' เริ่มใหญ่ขึ้นแล้วนะ เลือกปุ่มนั้นเถอะน้า 💗";
  } else {
    reply.textContent = "ปฏิเสธไม่ได้แล้วน้า กดตกลงเถอะนะคนดี! 🥰🎄";
    thinkButton.style.display = "none";
  }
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
