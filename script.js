const LOGIN_USERNAME = "jessica vania theola";
const LOGIN_PASSWORD = "20tahun";

const $ = (id) => document.getElementById(id);
const loginScreen = $("loginScreen");
const welcomeScreen = $("welcomeScreen");
const boothScreen = $("boothScreen");
const memoryScreen = $("memoryScreen");

const usernameRiddles = [
  {
    title: "THE UNKNOWN GIRL",
    caseTitle: "CASE 01 — The Beginning",
    progress: "IDENTITY INVESTIGATION — 01 / 03",

    question: `Aku bukan nama yang lahir dari satu bahasa saja
    dalam kesan yang kamu dengar.

    Aku terdiri dari enam huruf.

    Jika huruf-hurufku diacak, susunlah kembali
    menjadi nama seseorang yang menjadi pusat
    dari kejutan ini.`,

    letters: "S • I • C • J • A • E • S",

    hint: "Petunjuk: namaku memiliki huruf yang sama dengan awal kata Journey.",

    answer: "jessica"
  },
  {
    title: "THE MIDDLE CONNECTION",
    caseTitle: "CASE 02 — The Missing Link",
    progress: "IDENTITY INVESTIGATION — 02 / 03",

    question: `Aku bukan yang pertama,
    bukan pula yang terakhir.

    Aku berdiri di antara dua identitas,
    menjadi jembatan yang menyatukan keduanya.

    Lima huruf adalah jumlah yang harus kamu temukan.
    Susun kembali huruf-huruf yang ditemukan.`,

    letters: "A • I • V • N • A",

    hint: "Petunjuk: perhatikan posisi setiap huruf. Ada dua huruf A.",

    answer: "vania"
  },
  {
    title: "THE FINAL SIGNATURE",
    caseTitle: "CASE 03 — The Final Piece",
    progress: "IDENTITY INVESTIGATION — 03 / 03",

    question: `Aku adalah penutup dari tiga bagian identitas.

    Enam huruf membentuk namaku.

    Aku dimulai dengan huruf setelah S
    dalam alfabet.

    Aku memiliki huruf O,
    dan huruf terakhirku adalah A.

    Siapakah aku?`,

    letters: "T • H • E • O • L • A",

    hint: "Petunjuk: susun keenam huruf menjadi sebuah nama.",

    answer: "theola"
  }
];

let currentRiddle = 0;

function renderUsernameRiddle() {
  const riddle = usernameRiddles[currentRiddle];

  $("riddleTitle").textContent = riddle.title;
  $("riddleCaseTitle").textContent = riddle.caseTitle;
  $("riddleProgress").textContent = riddle.progress;
  $("riddleQuestion").textContent = riddle.question;
  $("riddleLetters").textContent = riddle.letters;
  $("riddleHint").textContent = riddle.hint;

  $("riddleAnswer").value = "";
  $("riddleError").textContent = "";
  $("riddleAnswer").focus();
}

$("solveRiddleBtn").addEventListener("click", () => {
  const answer = $("riddleAnswer")
    .value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "");

  const correctAnswer = usernameRiddles[currentRiddle].answer;

  if (answer !== correctAnswer) {
    $("riddleError").textContent =
      "Incorrect answer. The mystery is not solved yet ♡";
    return;
  }

  currentRiddle++;

  if (currentRiddle < usernameRiddles.length) {
    $("riddleError").textContent = "Correct! Next clue unlocked ♡";

    setTimeout(() => {
      renderUsernameRiddle();
    }, 900);

  } else {
    $("riddleTitle").textContent = "IDENTITY VERIFIED";
    $("riddleCaseTitle").textContent = "CASE COMPLETED";
    $("riddleProgress").textContent = "3 / 3 — ALL CLUES SOLVED";
    $("riddleQuestion").textContent =
      "The identity has been revealed. Welcome, Jessica.";
    $("riddleLetters").textContent = "JESSICA VANIA THEOLA";
    $("riddleHint").textContent =
      "Well done, birthday girl. Your surprise is waiting ♡";

    $("riddleAnswer").classList.add("hidden");
    $("solveRiddleBtn").classList.add("hidden");

    setTimeout(() => {
      $("riddleScreen").classList.add("hidden");
      loginScreen.classList.remove("hidden");

      $("username").value = LOGIN_USERNAME;
    }, 8500);
  }
});

$("riddleAnswer").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    $("solveRiddleBtn").click();
  }
});

// Tampilkan teka-teki pertama saat website dibuka
renderUsernameRiddle();

const memoryPhotos = [
  "assets/foto1.jpeg",
  "assets/foto2.jpeg",
  "assets/foto3.jpeg",
  "assets/foto4.jpeg",
  "assets/foto5.jpeg",
  "assets/foto6.jpeg",
  "assets/foto7.jpeg",
  "assets/foto8.jpeg",
  "assets/foto9.jpeg",
  "assets/foto10.jpeg"
];


let memoryPairIndex = 0;
let memoryTimer = null;
const video = $("camera");
const canvas = $("workCanvas");
const ctx = canvas.getContext("2d");
let stream = null;
let shots = [];
let selectedFrame = 1;

const frameImages = {
  1: new Image(),
  2: new Image(),
  3: new Image()
};

frameImages[1].src = "assets/frame1.png";
frameImages[2].src = "assets/frame2.png";
frameImages[3].src = "assets/frame3.png";

$("loginForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const username = $("username").value.trim().toLowerCase();
  const password = $("password").value.trim().toLowerCase();

  if (username === LOGIN_USERNAME && password === LOGIN_PASSWORD) {
    $("loginError").textContent = "";

    loginScreen.classList.add("hidden");
    welcomeScreen.classList.remove("hidden");

    startFloatingHearts();
    playBackgroundMusic(); 
  } else {
    $("loginError").textContent =
      "Hmm, username atau password belum tepat. Coba lagi ya ♡";
  }
});
// Birthday Welcome -> Memories Gallery
$("welcomeNextBtn").addEventListener("click", () => {
  stopFloatingHearts();

  welcomeScreen.classList.add("hidden");
  $("cakeScreen").classList.remove("hidden");
});


// =================================
// BIRTHDAY CAKE INTERACTION
// =================================

const cakeScreen = $("cakeScreen");
const lightCandlesBtn = $("lightCandlesBtn");
const blowCandlesBtn = $("blowCandlesBtn");

lightCandlesBtn.addEventListener("click", () => {
  lightCandlesBtn.disabled = true;

  cakeScreen.classList.add("lighting");
  $("cakeInstruction").textContent =
    "Lighting up your birthday wishes... ♡";

  setTimeout(() => {
    cakeScreen.classList.remove("lighting");
    cakeScreen.classList.add("lit");

    $("cakeInstruction").textContent =
      "Three little flames, three wishes. Make them count!";

    lightCandlesBtn.classList.add("hidden");
    blowCandlesBtn.classList.remove("hidden");
  }, 1800);
});

blowCandlesBtn.addEventListener("click", () => {
  cakeScreen.classList.add("blown");

  blowCandlesBtn.disabled = true;

  $("cakeInstruction").textContent =
    "Your wishes are now on their way... ♡";

  setTimeout(() => {
  cakeScreen.classList.add("hidden");
  cakeScreen.classList.remove("lit", "blown");

  blowCandlesBtn.classList.add("hidden");
  blowCandlesBtn.disabled = false;

  lightCandlesBtn.classList.remove("hidden");
  lightCandlesBtn.disabled = false;

  memoryScreen.classList.remove("hidden");
  startMemorySlideshow();
}, 1500);
});


// ==========================================
// FLOATING HEARTS ANIMATION
// ==========================================

const heartsContainer = $("floatingHearts");

let heartInterval = null;

function createFloatingHeart() {
  if (!heartsContainer) return;

  const heart = document.createElement("span");

  const hearts = ["♡", "♥", "❤", "💕", "୨୧"];

  heart.className = "floating-heart";
  heart.textContent = hearts[
    Math.floor(Math.random() * hearts.length)
  ];

  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = (14 + Math.random() * 22) + "px";
  heart.style.animationDuration = (7 + Math.random() * 6) + "s";

  heartsContainer.appendChild(heart);

  heart.addEventListener("animationend", () => {
    heart.remove();
  });
}

function startFloatingHearts() {
  if (heartInterval) return;

  createFloatingHeart();

  heartInterval = setInterval(() => {
    createFloatingHeart();
  }, 550);
}

function stopFloatingHearts() {
  clearInterval(heartInterval);
  heartInterval = null;

  heartsContainer.innerHTML = "";
}

$("logoutBtn").addEventListener("click", () => {
  stopCamera();
  boothScreen.classList.add("hidden");
  loginScreen.classList.remove("hidden");
  $("password").value = "";
});

async function startCamera() {
  try {
    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error("Browser tidak mendukung akses kamera. Buka melalui localhost atau HTTPS.");
    }
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 960 } },
      audio: false
    });
    video.srcObject = stream;
    $("cameraPlaceholder").classList.add("hidden");
    $("cameraStatus").innerHTML = "<i></i> Camera is ready";
    $("cameraStatus").classList.add("live");
    $("captureBtn").disabled = false;
    $("startCameraBtn").textContent = "Camera on ✓";
  } catch (error) {
    $("cameraStatus").textContent = "Camera unavailable";
    alert(error.message || "Tidak bisa mengakses kamera. Pastikan izin kamera sudah diberikan.");
  }
}
function stopCamera() {
  if (stream) stream.getTracks().forEach(track => track.stop());
  stream = null;
  video.srcObject = null;
  $("cameraPlaceholder").classList.remove("hidden");
  $("cameraStatus").innerHTML = "<i></i> Camera not started";
  $("cameraStatus").classList.remove("live");
  $("captureBtn").disabled = true;
  $("startCameraBtn").textContent = "Turn on camera";
}
$("startCameraBtn").addEventListener("click", startCamera);


function renderMemoryPair() {
  const pair = $("memoryPair");
  pair.classList.add("changing");
  setTimeout(() => {
    const first = memoryPairIndex * 2;
    pair.innerHTML = "";
    for (let offset = 0; offset < 2; offset++) {
      const index = first + offset;
      const figure = document.createElement("figure");
      figure.className = "memory-photo";
      if (memoryPhotos[index]) {
        const img = document.createElement("img");
        img.src = memoryPhotos[index];
        img.alt = `Memory ${index + 1}`;
        figure.appendChild(img);
      } else {
        const placeholder = document.createElement("div");
        placeholder.className = "memory-placeholder";
        placeholder.innerHTML = `${offset === 0 ? "♡" : "✿"}<small>Memory ${String(index + 1).padStart(2,"0")}</small>`;
        figure.appendChild(placeholder);
      }
      const caption = document.createElement("figcaption");
      const captions = [
      "a girl worth celebrating ♡",
      "your little world of happiness",
      "a smile that brightens the day",
      "the prettiest kind of sunshine",
      "another reason to smile",
      "made of little wonders",
      "a heart full of dreams",
      "beautiful in your own way",
      "keep shining, birthday girl",
      "the world is lucky to have you ♡"
    ];

caption.textContent = captions[index];
      figure.appendChild(caption);
      pair.appendChild(figure);
    }
    $("memoryCounter").textContent = `${String(first + 1).padStart(2,"0")} — ${String(first + 2).padStart(2,"0")} / 10`;
    [...$("memoryDots").children].forEach((dot, i) => dot.classList.toggle("active", i === memoryPairIndex));
    pair.classList.remove("changing");
  }, 420);
}
function startMemorySlideshow() {
  clearInterval(memoryTimer);
  memoryPairIndex = 0;
  renderMemoryPair();
  memoryTimer = setInterval(() => {
    memoryPairIndex = (memoryPairIndex + 1) % 5;
    renderMemoryPair();
  }, 4000);
}

// Memories -> Birthday Letter
$("continueToBoothBtn").addEventListener("click", () => {
  clearInterval(memoryTimer);

  memoryScreen.classList.add("hidden");
  $("letterScreen").classList.remove("hidden");
});

// Open envelope
// Klik amplop untuk membuka dan menutup surat
let letterIsOpen = false;
let letterAnimating = false;

$("envelope").addEventListener("click", () => {
  if (letterAnimating) return;

  letterAnimating = true;

  const envelope = $("envelope");
  const letter = $("birthdayLetter");
  const nextButton = $("letterToBoothBtn");

  if (!letterIsOpen) {
    // OPEN LETTER
    envelope.classList.remove("closing");
    envelope.classList.add("open");

    setTimeout(() => {
      letter.classList.remove("hidden", "closing");
      nextButton.classList.remove("hidden");

      letterIsOpen = true;
      letterAnimating = false;
    }, 900);

  } else {
    // CLOSE LETTER
    letter.classList.add("closing");
    nextButton.classList.add("hidden");

    setTimeout(() => {
      letter.classList.add("hidden");
      letter.classList.remove("closing");

      envelope.classList.remove("open");
      envelope.classList.add("closing");

      setTimeout(() => {
        envelope.classList.remove("closing");

        letterIsOpen = false;
        letterAnimating = false;
      }, 750);

    }, 600);
  }
});

// Birthday Letter -> Photo Booth
$("letterToBoothBtn").addEventListener("click", () => {
  $("letterScreen").classList.add("hidden");
  boothScreen.classList.remove("hidden");
});
$("memoryLogoutBtn").addEventListener("click", () => {
  clearInterval(memoryTimer);
  memoryScreen.classList.add("hidden");
  loginScreen.classList.remove("hidden");
  $("password").value = "";
});

function updateUI() {
  $("shotCount").textContent = `${shots.length} of 4 photos taken`;
  $("progressBar").style.width = `${shots.length * 25}%`;
  $("retakeBtn").disabled = shots.length === 0;
  $("downloadBtn").disabled = shots.length !== 4;
  $("finishBtn").disabled = shots.length !== 4;
  $("captureBtn").disabled = !stream || shots.length >= 4;
  $("captureBtn").innerHTML = shots.length >= 4 ? "All photos taken ✓" : 'Take photo <span>◎</span>';
  const grid = $("shotGrid");
  grid.innerHTML = "";
  for (let i = 0; i < 4; i++) {
    const slot = document.createElement("div");
    slot.className = "shot-slot";
    const number = document.createElement("span");
    number.textContent = String(i + 1).padStart(2, "0");
    slot.appendChild(number);
    if (shots[i]) {
      const img = document.createElement("img");
      img.src = shots[i];
      img.alt = `Photo ${i + 1}`;
      slot.appendChild(img);
      // The selected overlay is previewed over each captured image.
      const frame = frameImages[selectedFrame];
      if (frame && frame.complete && frame.naturalWidth > 0) {
        const overlay = document.createElement("img");
        overlay.src = frame.src;
        overlay.alt = "";
        overlay.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:fill;pointer-events:none";
        slot.appendChild(overlay);
      }
    } else {
      const label = document.createElement("small");
      label.textContent = "Waiting for a smile";
      slot.appendChild(label);
    }
    grid.appendChild(slot);
  }
}
$("captureBtn").addEventListener("click", async () => {
  if (!stream || shots.length >= 4) return;
  const countdown = $("countdown");
  countdown.classList.remove("hidden");
  for (let n = 3; n > 0; n--) {
    countdown.textContent = n;
    await new Promise(resolve => setTimeout(resolve, 650));
  }
  countdown.textContent = "♡";
  await new Promise(resolve => setTimeout(resolve, 250));
  countdown.classList.add("hidden");
  const shotCanvas = document.createElement("canvas");
  shotCanvas.width = video.videoWidth || 1280;
  shotCanvas.height = video.videoHeight || 960;
  const shotCtx = shotCanvas.getContext("2d");
  shotCtx.translate(shotCanvas.width, 0);
  shotCtx.scale(-1, 1);
  shotCtx.drawImage(video, 0, 0, shotCanvas.width, shotCanvas.height);
  shots.push(shotCanvas.toDataURL("image/jpeg", 0.92));
  updateUI();
});
$("retakeBtn").addEventListener("click", () => {
  shots.pop();
  updateUI();
});
$("resetBtn").addEventListener("click", () => {
  if (!confirm("Hapus semua foto dan mulai dari awal?")) return;
  shots = [];
  updateUI();
});
document.querySelectorAll(".frame-option").forEach(button => {
  button.addEventListener("click", () => {
    selectedFrame = Number(button.dataset.frame);

    document.querySelectorAll(".frame-option").forEach(item => {
      item.classList.toggle("active", item === button);
    });

    updateUI();
  });
});

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}
$("downloadBtn").addEventListener("click", async () => {
  if (shots.length !== 4) return;
  // Four portrait-ish tiles in a 2x2 keepsake collage.
  const tileW = 900, tileH = 675, gap = 24, pad = 48, headerH = 170;
  canvas.width = pad * 2 + tileW * 2 + gap;
  canvas.height = pad * 2 + headerH + tileH * 2 + gap;
  ctx.fillStyle = "#fbf4f2";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#9b6878";
  ctx.textAlign = "center";
  ctx.font = "bold 25px Arial";
  ctx.fillText("LITTLE MOMENTS", canvas.width / 2, 82);
  ctx.fillStyle = "#49383e";
  ctx.font = "48px Georgia";
  ctx.fillText("a memory to keep ♡", canvas.width / 2, 137);
  for (let i = 0; i < 4; i++) {
    const x = pad + (i % 2) * (tileW + gap);
    const y = pad + headerH + Math.floor(i / 2) * (tileH + gap);
    const img = await loadImage(shots[i]);
    // Crop photo to fill each tile.
    const scale = Math.max(tileW / img.width, tileH / img.height);
    const sw = tileW / scale, sh = tileH / scale;
    const sx = (img.width - sw) / 2, sy = (img.height - sh) / 2;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y, tileW, tileH, 18);
    ctx.clip();
    ctx.drawImage(img, sx, sy, sw, sh, x, y, tileW, tileH);
    const frame = frameImages[selectedFrame];
    if (frame && frame.complete && frame.naturalWidth > 0) {
      ctx.drawImage(frame, x, y, tileW, tileH);
    }
    ctx.restore();
  }
  const link = document.createElement("a");
  link.download = "princess-jessica.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
});
$("finishBtn").addEventListener("click", () => {
  startFinale();
});
// ==========================================
// BACKGROUND MUSIC
// ==========================================

const backgroundMusic = $("backgroundMusic");
const musicToggle = $("musicToggle");

backgroundMusic.volume = 0.35;

function updateMusicButton() {
  const isPlaying = !backgroundMusic.paused;

  musicToggle.classList.toggle("playing", isPlaying);
  musicToggle.textContent = isPlaying ? "♫" : "♪";
}

async function playBackgroundMusic() {
  try {
    await backgroundMusic.play();
    updateMusicButton();
    console.log("Background music berhasil diputar!");
  } catch (error) {
    console.error("Musik gagal diputar:", error);
    updateMusicButton();
  }
}

musicToggle.addEventListener("click", async () => {
  if (backgroundMusic.paused) {
    await playBackgroundMusic();
  } else {
    backgroundMusic.pause();
    updateMusicButton();
  }
});

backgroundMusic.addEventListener("play", updateMusicButton);
backgroundMusic.addEventListener("pause", updateMusicButton);

backgroundMusic.addEventListener("error", () => {
  console.error("File musik tidak ditemukan atau format tidak didukung.");
});

const finaleHearts = $("finaleHearts");

function createFinaleHeart() {
  if (!finaleHearts) return;

  const heart = document.createElement("span");

  heart.textContent = ["♡", "♥", "❤", "✦"][
    Math.floor(Math.random() * 4)
  ];

  heart.style.position = "absolute";
  heart.style.left = Math.random() * 100 + "%";
  heart.style.bottom = "-30px";
  heart.style.color = "#d77fa2";
  heart.style.fontSize = (15 + Math.random() * 20) + "px";
  heart.style.animation = "floatHeart 8s linear forwards";

  finaleHearts.appendChild(heart);

  heart.addEventListener("animationend", () => heart.remove());
}

let finaleInterval = null;

function startFinale() {
  $("boothScreen").classList.add("hidden");
  $("finaleScreen").classList.remove("hidden");

  if (!finaleInterval) {
    createFinaleHeart();
    finaleInterval = setInterval(createFinaleHeart, 600);
  }
}

$("replayBoothBtn").addEventListener("click", () => {
  clearInterval(finaleInterval);
  finaleInterval = null;

  finaleHearts.innerHTML = "";

  $("finaleScreen").classList.add("hidden");
  $("boothScreen").classList.remove("hidden");

  resetBooth();
});

updateUI();