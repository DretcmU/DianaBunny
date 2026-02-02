const bunny = document.getElementById("bunny");
const bubble = document.getElementById("bubble");
let isTalking = false;
let soundCooldown = false;



// ===== VOZ KAWAII =====
let kawaiiVoice = null;
let voicesLoaded = false;

function loadVoices() {
  const voices = speechSynthesis.getVoices();
  if (!voices.length) return;

  kawaiiVoice = voices.find(v => 
    v.lang.startsWith("es") && (v.name.includes("Google") || v.name.includes("Helena"))
  ) || voices.find(v => v.lang.startsWith("es")) || voices[0];

  voicesLoaded = true;
}

speechSynthesis.onvoiceschanged = loadVoices;
loadVoices();


function speak(text) {
  if (!voicesLoaded) {
    console.log("Voces no cargadas aún");
    return;
  }

  speechSynthesis.cancel();

  const u = new SpeechSynthesisUtterance(text);
  u.voice = kawaiiVoice;
u.pitch = 2.2; // más aguda
u.rate = 1.05; // un poco más rápida
  u.volume = 1;

  speechSynthesis.speak(u);
}


let typingInterval = null;
// ===== TEXTO CON EFECTO =====
function typeText(text) {
  clearInterval(typingInterval);
  bubble.innerHTML = "";
  let i = 0;

  let t = setInterval(() => {
    bubble.innerHTML += text.charAt(i);
    i++;
    if (i >= text.length) clearInterval(t);
  }, 35);

  speak(text);
}

// ===== EMOCIONES =====
function setMood(mood) {
  bunny.className = "bunny " + mood;
}


// ===== MENSAJE ROMÁNTICO AL ENTRAR =====
const romantic = [
  "Hola Diana, pensé en ti hoy 💖",
  "Diana, me alegra que estés aquí conmigo 🐰",
  "Eres muy especial, Diana ✨",
  "Siempre puedes contar conmigo 💕",
  "Tu sonrisa hace mi día más bonito 🌸"
];
typeText(romantic[Math.floor(Math.random()*romantic.length)]);
setMood("happy");

// ===== CHATBOT EMOCIONAL =====
function sendMsg() {
  const msg = document.getElementById("userMsg").value.toLowerCase();
  if (!msg) return;

  let response = "Estoy contigo, Diana 💙";
  let mood = "neutral";

  if (msg.includes("triste") || msg.includes("llorar") || msg.includes("mal")) {
    response = "Diana, estoy contigo, respira conmigo, todo pasará 🫂";
    mood = "sad";
  }
  else if (msg.includes("feliz") || msg.includes("bien") || msg.includes("contenta")) {
    response = "Me encanta verte feliz, Diana 🌈";
    mood = "happy";
  }
  else if (msg.includes("te amo") || msg.includes("amor")) {
    response = "Yo también te quiero mucho, Diana 💖";
    mood = "love";
    for(let i=0;i<15;i++) spawnHeart();
  }
  else if (msg.includes("cansada") || msg.includes("estres")) {
    response = "Descansa, Diana, te lo mereces 🌙";
    mood = "neutral";
  }
  else if (msg.includes("sola")) {
    response = "Nunca estás sola, estoy aquí contigo 💕";
    mood = "sad";
  }

  setMood(mood);
  typeText(response);
}


// ===== ZANAHORIAS =====
function spawnHeart() {
  const container = document.querySelector(".bunny-container");
  const bunny = document.getElementById("bunny");
  const rect = bunny.getBoundingClientRect();
  const containerRect = container.getBoundingClientRect();

  const h = document.createElement("div");
  h.className = "heart";
  h.innerHTML = ["💖","💕","💘","💗"][Math.floor(Math.random()*4)];

  const x = Math.random() * rect.width;
  const y = Math.random() * rect.height;

  h.style.left = (x + rect.left - containerRect.left) + "px";
  h.style.bottom = (containerRect.bottom - rect.bottom + y) + "px";
  h.style.fontSize = (14 + Math.random()*18) + "px";

  container.appendChild(h);

  // animación random
  const dx = (Math.random() - 0.5) * 120;
  const dy = 120 + Math.random()*60;
  h.animate([
    { transform: "translate(0,0) scale(0.5)", opacity: 1 },
    { transform: `translate(${dx}px, -${dy}px) scale(1)`, opacity: 0 }
  ], { duration: 2500, easing: "ease-out" });

  setTimeout(() => h.remove(), 2500);
}



let carrotCount = 0;
let carrotTimeout = null;

function feed() {
  carrotCount++;

  // si deja de dar zanahorias, reinicia después de 10s
  if (carrotTimeout) clearTimeout(carrotTimeout);
  carrotTimeout = setTimeout(() => carrotCount = 0, 10000);

  // 1ra zanahoria
  if (carrotCount === 1) {
    setMood("happy");
    typeText("Gracias Diana, me hiciste muy feliz con la zanahoria 🥕");
  }

  // 2da zanahoria
  else if (carrotCount === 2) {
    setMood("happy");
    typeText("Mmm qué ricas son, las amo 😋🥕");
  }

  // 3ra zanahoria
  else if (carrotCount === 3) {
    setMood("happy");
    typeText("Voy a engordar jajaja 😆🐰");
  }

  // 4ta o más → modo amor anime
  else if (carrotCount >= 4) {
    setMood("love");
    typeText("Diana... te quiero mucho 💖 eres mi humana favorita 🌸");
    for(let i=0;i<15;i++) spawnHeart();

    carrotCount = 0;
  }
}

// ===== COSQUILLAS =====
let tickleLevel = 0;
let angryTimeout = null;
let lastTickleTime = 0;

function tickleBunny() {
  const now = Date.now();

  // anti spam click (0.4s)
  if (now - lastTickleTime < 400) return;
  lastTickleTime = now;

  tickleLevel++;

  // corta enojo si estaba calmándose
  if (angryTimeout) clearTimeout(angryTimeout);

  // ANIMACIÓN DE COSQUILLAS
  bunny.classList.add("tickle");
  setTimeout(()=>bunny.classList.remove("tickle"),200);

  // ETAPA 1
  if (tickleLevel === 1) {
    setMood("happy");
    typeText("Jajaja Diana 😆 no me hagas cosquillas!");
  }

  // ETAPA 2
  else if (tickleLevel === 2) {
    setMood("happy");
    typeText("Basta jajaja 😆");
    for(let i=0;i<15;i++) spawnHeart();
  }

  // ETAPA 3
  else if (tickleLevel === 3) {
    setMood("neutral");
    typeText("En serio Diana, basta 😐");
  }

  // ENOJO REAL
  else if (tickleLevel >= 4) {
    bunny.className = "bunny angry";
    typeText("Oye!!! 😡 Te voy a morder!!!");
    tickleLevel = 0;

    // vuelve normal después
    angryTimeout = setTimeout(() => {
      setMood("neutral");
      typeText("Ya me calmé Diana 🥺");
    }, 4000);
  }
}