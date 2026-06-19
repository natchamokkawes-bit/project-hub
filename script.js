const questions = [
  {
    q: "เมื่อเจอปัญหาสำคัญ คุณมักจะ...",
    a: [
      { text: "รีบตัดสินใจและลงมือแก้ไขทันที", type: "lion" },
      { text: "วิเคราะห์สถานการณ์อย่างละเอียดก่อน", type: "dolphin" },
      { text: "ปรึกษาคนที่ไว้ใจและรับฟังความคิดเห็น", type: "bear" },
      { text: "มองหาวิธีใหม่ ๆ และปรับตัวตามสถานการณ์", type: "fox" }
    ]
  },

  {
    q: "เวลาทำงานเป็นทีม คุณมักจะเป็นคนแบบไหน?",
    a: [
      { text: "คอยนำทีมและผลักดันให้ทุกคนเดินหน้า", type: "lion" },
      { text: "ช่วยวางแผนและตรวจสอบรายละเอียด", type: "dolphin" },
      { text: "ดูแลบรรยากาศและความรู้สึกของทุกคน", type: "bear" },
      { text: "เสนอไอเดียใหม่ ๆ และแก้ปัญหาเฉพาะหน้า", type: "fox" }
    ]
  },

  {
    q: "หากต้องเรียนรู้สิ่งใหม่ คุณจะ...",
    a: [
      { text: "เริ่มลงมือทำทันทีเพื่อเรียนรู้จากประสบการณ์", type: "lion" },
      { text: "ศึกษาข้อมูลให้เข้าใจก่อนเสมอ", type: "dolphin" },
      { text: "สอบถามจากคนที่มีประสบการณ์", type: "bear" },
      { text: "ทดลองหลายวิธีและค้นหาทางของตัวเอง", type: "fox" }
    ]
  },

  {
    q: "สิ่งที่สำคัญที่สุดสำหรับคุณคือ...",
    a: [
      { text: "ความสำเร็จและความก้าวหน้า", type: "lion" },
      { text: "ความถูกต้องและเหตุผล", type: "dolphin" },
      { text: "ความสัมพันธ์ที่ดีต่อกัน", type: "bear" },
      { text: "อิสระและโอกาสใหม่ ๆ", type: "fox" }
    ]
  },

  {
    q: "เมื่อรู้สึกเครียด คุณมักจะ...",
    a: [
      { text: "โฟกัสกับการแก้ปัญหาให้จบ", type: "lion" },
      { text: "อยู่เงียบ ๆ เพื่อทบทวนความคิด", type: "dolphin" },
      { text: "พูดคุยกับคนที่ทำให้สบายใจ", type: "bear" },
      { text: "หากิจกรรมผ่อนคลายหรือเปลี่ยนบรรยากาศ", type: "fox" }
    ]
  },

  {
    q: "เพื่อนมักมองว่าคุณเป็นคน...",
    a: [
      { text: "มั่นใจ เด็ดขาด และน่าเชื่อถือ", type: "lion" },
      { text: "ฉลาด รอบคอบ และช่างสังเกต", type: "dolphin" },
      { text: "อบอุ่น ใจดี และรับฟังเก่ง", type: "bear" },
      { text: "สนุก ฉลาดแก้ปัญหา และมีไอเดียเยอะ", type: "fox" }
    ]
  },

  {
    q: "คุณชอบสภาพแวดล้อมการทำงานแบบไหน?",
    a: [
      { text: "มีเป้าหมายชัดเจนและท้าทาย", type: "lion" },
      { text: "เป็นระบบ มีข้อมูลพร้อม", type: "dolphin" },
      { text: "เป็นมิตรและช่วยเหลือกัน", type: "bear" },
      { text: "ยืดหยุ่น เปิดโอกาสให้สร้างสรรค์", type: "fox" }
    ]
  },

  {
    q: "หากมีเวลาว่าง คุณมักจะ...",
    a: [
      { text: "วางแผนเป้าหมายหรือพัฒนาตัวเอง", type: "lion" },
      { text: "อ่านหนังสือหรือหาความรู้เพิ่มเติม", type: "dolphin" },
      { text: "ใช้เวลากับครอบครัวหรือเพื่อน", type: "bear" },
      { text: "ลองทำสิ่งใหม่ ๆ ที่น่าสนใจ", type: "fox" }
    ]
  }
];
let index = 0;
let score = {};
let selectedAnswers = [];

function showQuestion() {
  let q = questions[index];
  document.getElementById("question").innerText = q.q;

  let html = "";
  q.a.forEach(item => {
    html += `<button onclick="selectAnswer('${item.type}', this)">${item.text}</button>`;
  });

  document.getElementById("answers").innerHTML = html;
}

function selectAnswer(type, btn) {
  selectedAnswers[index] = type;
  score[type] = (score[type] || 0) + 1;

  document.querySelectorAll("#answers button")
    .forEach(b => b.classList.remove("selected"));

  btn.classList.add("selected");
}

function nextQuestion() {
  if (!selectedAnswers[index]) {
    alert("กรุณาเลือกคำตอบก่อน 💖");
    return;
  }

  index++;

  if (index < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

/* =========================
   🔥 START GAME FIX
========================= */
function startQuiz() {
  const cover = document.getElementById("cover");
  if (cover) cover.style.display = "none";

  document.querySelector(".box").style.display = "block";

  index = 0;
  score = {};
  selectedAnswers = [];

  document.getElementById("result").innerText = "";
  document.getElementById("resultDetail").innerHTML = "";

  showQuestion();
}

/* =========================
   🔥 RESTART FIX
========================= */
function restartQuiz() {
  startQuiz();
}

/* =========================
   🔥 RESULT
========================= */
function showResult() {
  document.querySelector(".box").style.display = "none";

  let best = Object.keys(score).reduce((a, b) =>
    score[a] > score[b] ? a : b
  );

  const animals = {
  lion: {
    name: "🦁 สิงโต (Lion)",
    img: "https://i.postimg.cc/d3hL5H94/s-ngto.png",
    desc: "สิงโต (Lion - 15% ของประชากร): ตื่นเช้าตรู่และกระฉับกระเฉงมาก⚡💡 เหมาะกับ: งานที่ต้องใช้สมาธิและการตัดสินใจสูงก่อนมื้อเที่ยง"
  },

  dolphin: {
    name: "🐬 โลมา (Dolphin)",
    img: "https://i.postimg.cc/RCG0tBv4/loma.png",
    desc: "โลมา (Dolphin - 10% ของประชากร): นอนหลับไม่สนิทและมักมีอาการนอนไม่หลับ💡 เหมาะกับ: งานที่ต้องการความละเอียดรอบคอบและการแก้ไขปัญหาเฉพาะหน้าำ"
  },

  bear: {
    name: "🐻 หมี (Bear)",
    img: "https://i.postimg.cc/HL4mCwxg/hm.png",
    desc: "หมี (Bear - 50% ของประชากร): ตื่นและเข้านอนตามแสงอาทิตย์⚡💡 เหมาะกับ: งานออฟฟิศทั่วไป การประชุม และงานที่ต้องระดมความคิด"
  },

  fox: {
    name: "🐺 หมาป่า Wolf",
    img: "https://i.postimg.cc/PJD8tV8w/s-n-khc-ngcxk.png",
    desc: "หมาป่า (Wolf - 15-20% ของประชากร): ตื่นสายและพลังงานจะพุ่งสูงในยามค่ำคืน💡 เหมาะกับ: งานสร้างสรรค์ งานศิลปะ หรือการคิดวิเคราะห์เชิงลึกที่ต้องการความเงียบสงบ"
  }
};

  document.getElementById("result").innerText = animals[best].name;

  document.getElementById("resultDetail").innerHTML = `
    <div class="result-card">
      <img src="${animals[best].img}">
      <div class="result-title">${animals[best].name}</div>
      <div class="result-desc">${animals[best].desc}</div>

      <button class="btn-restart" onclick="restartQuiz()">
        เล่นอีกครั้ง
      </button>
    </div>
  `;
}

/* =========================
   🔥 INIT
========================= */
showQuestion();
function updateProgress() {
  let percent = ((index) / questions.length) * 100;
  document.getElementById("progress").style.width = percent + "%"; 
} updateProgress();
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("splash").style.display = "none";
  }, 2000);
});