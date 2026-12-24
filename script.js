
const gift = document.getElementById("gift");
const modal = document.getElementById("modal");
const reply = document.getElementById("reply");
const yesButton = document.getElementById("yesButton");
const thinkButton = document.getElementById("thinkButton");
const closeButton = document.getElementById("closeButton");
const bgMusic = document.getElementById("bgMusic");

let thinkClickCount = 0;

// เปิดกล่องของขวัญ
gift.addEventListener("click", () => {
  gift.classList.add("open");

  // เล่นเพลงเมื่อเปิดกล่อง
  if (bgMusic) {
    bgMusic.volume = 0.5;

    bgMusic.play().catch(error => {
      console.log("Autoplay blocked:", error);
    });
  }

  setTimeout(() => {
    modal.classList.add("show");
  }, 700);
});

// กดตกลง
yesButton.addEventListener("click", () => {
  const confirmYes = confirm(
    "แน่ใจแล้วนะว่าจะมาเป็นแฟนกันจริงๆ 💖"
  );

  if (!confirmYes) return;

  reply.textContent =
    "เย้! สุขสันต์วันคริสต์มาส รักบีมที่สุดเลยนะค้าบ 🎄❤️";

  thinkButton.style.display = "none";

  // พลุฉลอง
  if (typeof confetti === "function") {
    const duration = 3000;
    const animationEnd = Date.now() + duration;

    const defaults = {
      startVelocity: 30,
      spread: 360,
      ticks: 60,
      zIndex: 9999
    };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    confetti({
      particleCount: 150,
      spread: 120,
      origin: { y: 0.6 }
    });

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        clearInterval(interval);
        return;
      }

      const particleCount = 50 * (timeLeft / duration);

      confetti({
        ...defaults,
        particleCount,
        origin: {
          x: randomInRange(0.1, 0.3),
          y: Math.random() - 0.2
        }
      });

      confetti({
        ...defaults,
        particleCount,
        origin: {
          x: randomInRange(0.7, 0.9),
          y: Math.random() - 0.2
        }
      });

    }, 250);
  }
});

// กดขอคิดดูก่อน
thinkButton.addEventListener("click", () => {
  thinkClickCount++;

  const currentThinkSize = Math.max(
    0.3,
    0.95 - thinkClickCount * 0.15
  );

  const currentYesSize =
    0.95 + thinkClickCount * 0.25;

  thinkButton.style.fontSize =
    `${currentThinkSize}rem`;

  thinkButton.style.padding =
    `${12 * currentThinkSize}px ${18 * currentThinkSize}px`;

  yesButton.style.fontSize =
    `${currentYesSize}rem`;

  yesButton.style.padding =
    `${12 * currentYesSize}px ${18 * currentYesSize}px`;

  if (thinkClickCount === 1) {
    reply.textContent =
      "แน่ใจน้าว่าจะคิดดูก่อน ลองคิดใหม่อีกทีสิ 🥺";
  } else if (thinkClickCount === 2) {
    reply.textContent =
      "ปุ่มตกลงเริ่มใหญ่ขึ้นแล้วนะ เลือกปุ่มนั้นเถอะน้า 💗";
  } else {
    reply.textContent =
      "ปฏิเสธไม่ได้แล้วน้า กดตกลงเถอะนะคนดี! 🥰🎄";

    thinkButton.style.display = "none";
  }
});

// ปิดจดหมาย
function closeLetter() {
  modal.classList.remove("show");
}

closeButton.addEventListener("click", closeLetter);

modal.addEventListener("click", event => {
  if (event.target === modal) {
    closeLetter();
  }
});

// กด ESC เพื่อปิดจดหมาย
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeLetter();
  }
});
