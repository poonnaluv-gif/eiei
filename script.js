const gift = document.getElementById("gift");
const modal = document.getElementById("modal");
const reply = document.getElementById("reply");
const yesButton = document.getElementById("yesButton");
const thinkButton = document.getElementById("thinkButton");

let thinkClickCount = 0;
let player;

// โหลด YouTube API
let tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
let firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

// สร้าง Player เมื่อ API โหลดเสร็จ
window.onYouTubeIframeAPIReady = function() {
  player = new YT.Player('youtube-player', {
    height: '0',
    width: '0',
    videoId: 'pk4q4-U891E', // รหัสเพลงจากลิงก์ของคุณ
    playerVars: {
      'autoplay': 0,
      'loop': 1,
      'playlist': 'pk4q4-U891E'
    }
  });
};

gift.addEventListener("click", () => {
  gift.classList.add("open");
  
  // สั่งเล่นเพลงเมื่อกดเปิดกล่อง
  if (player && typeof player.playVideo === 'function') {
    player.playVideo();
  }

  setTimeout(() => modal.classList.add("show"), 450);
});

// พอกดปุ่มตกลง จะมียืนยัน + พลุอลังการงานสร้าง! 🎆
yesButton.addEventListener("click", () => {
  const confirmYes = confirm("แน่ใจแล้วนะว่าจะมาเป็นแฟนกันจริงๆ 💖");
  if (confirmYes) {
    reply.textContent = "เย้! สุขสันต์วันคริสต์มาส รักบีมที่สุดเลยนะค้าบ 🎄❤️";
    thinkButton.style.display = "none";

    var duration = 3 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    confetti({
      particleCount: 150,
      spread: 120,
      origin: { y: 0.6 }
    });

    var interval = setInterval(function() {
      var timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) {
        return clearInterval(interval);
      }
      var particleCount = 50 * (timeLeft / duration);
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
  }
});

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
