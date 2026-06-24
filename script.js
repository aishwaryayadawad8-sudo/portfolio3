// ===== TYPING EFFECT =====
const titles = [
  "Aspiring AI/ML Engineer",
  "Data Science Enthusiast",
  "Deep Learning Explorer",
  "End-to-End AI Pipeline Builder",
  "Open to Opportunities"
];

let titleIndex = 0, charIndex = 0, isDeleting = false;
const typingEl = document.getElementById("typingText");

function type() {
  const current = titles[titleIndex];
  if (isDeleting) {
    typingEl.textContent = current.substring(0, charIndex--);
    if (charIndex < 0) { isDeleting = false; titleIndex = (titleIndex + 1) % titles.length; setTimeout(type, 500); return; }
  } else {
    typingEl.textContent = current.substring(0, charIndex++);
    if (charIndex > current.length) { isDeleting = true; setTimeout(type, 1800); return; }
  }
  setTimeout(type, isDeleting ? 50 : 80);
}
type();

// ===== PARTICLE CANVAS =====
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let particles = [];

function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resize();
window.addEventListener("resize", resize);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 1.5 + 0.5;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.alpha = Math.random() * 0.5 + 0.1;
  }
  update() {
    this.x += this.vx; this.y += this.vy;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(108, 99, 255, ${this.alpha})`;
    ctx.fill();
  }
}

for (let i = 0; i < 120; i++) particles.push(new Particle());

function connectParticles() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(108, 99, 255, ${0.08 * (1 - dist / 100)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  connectParticles();
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ===== VOICE INTRO (Web Speech API) =====
const introText = `Hi there! I'm Aishwarya Yadawad, an Aspiring AI and Machine Learning Engineer with a strong foundation in machine learning, data science, and intelligent systems development. I'm a proud graduate of Acharya Institute of Technology in Bengaluru, where I thrive at the intersection of data and real-world problem-solving, from building predictive models to designing end-to-end AI pipelines. I'm passionate about leveraging cutting-edge technologies to create impactful solutions, and I'm actively seeking opportunities to contribute to innovative teams in the AI and ML space. Let's build something amazing together!`;

const speakBtn   = document.getElementById("speakBtn");
const speakIcon  = document.getElementById("speakIcon");
const soundWave  = document.getElementById("soundWave");
const bubbleText = document.getElementById("bubbleText");
const ladyAvatar = document.getElementById("ladyAvatar");
const mouth      = document.getElementById("mouth");

let utterance = null;
let isSpeaking = false;

// Bubble phrases shown word-by-word while speaking
const bubblePhrases = [
  "Hi there! 👋",
  "I'm Aishwarya Yadawad...",
  "Aspiring AI/ML Engineer 🤖",
  "Studying at Acharya Institute of Technology...",
  "Passionate about Machine Learning ✨",
  "Building intelligent systems 🧠",
  "End-to-end AI pipelines are my thing!",
  "Open to amazing opportunities 🚀",
  "Let's build something great together! 💜"
];

function setAvatarSpeaking(speaking) {
  isSpeaking = speaking;
  soundWave.classList.toggle("active", speaking);
  speakBtn.classList.toggle("speaking", speaking);
  ladyAvatar.classList.toggle("talking", speaking);
  speakIcon.className = speaking ? "fas fa-stop" : "fas fa-volume-up";
  speakBtn.querySelector("span").textContent = speaking ? "Stop" : "Hear My Intro";
}

function cycleBubble() {
  if (!isSpeaking) return;
  let i = 0;
  function next() {
    if (!isSpeaking || i >= bubblePhrases.length) return;
    bubbleText.style.opacity = "0";
    setTimeout(() => {
      bubbleText.textContent = bubblePhrases[i++];
      bubbleText.style.transition = "opacity 0.4s";
      bubbleText.style.opacity = "1";
    }, 200);
    setTimeout(next, 2600);
  }
  next();
}

// Ranked list of known female voices across Chrome/Edge/Safari/Windows/Mac
const FEMALE_VOICE_PRIORITY = [
  "google uk english female",
  "microsoft aria online (natural)",
  "microsoft aria",
  "microsoft zira",
  "samantha",
  "karen",
  "moira",
  "tessa",
  "veena",
  "fiona",
  "susan",
  "victoria",
  "google us english",       // usually female on Chrome
  "female",
];

// Pre-load and cache voices immediately on page load
let cachedVoice = null;
let speechUnlocked = false;

function loadVoices() {
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return;
  for (const target of FEMALE_VOICE_PRIORITY) {
    const match = voices.find(v => v.name.toLowerCase().includes(target));
    if (match) { cachedVoice = match; return; }
  }
  cachedVoice = voices.find(v => /female/i.test(v.name))
    || voices.find(v => /en-GB|en-AU|en-IN/i.test(v.lang))
    || voices.find(v => v.lang.startsWith("en"))
    || voices[0];
}

// Load voices as early as possible
window.speechSynthesis.getVoices();
if (window.speechSynthesis.onvoiceschanged !== undefined) {
  window.speechSynthesis.onvoiceschanged = loadVoices;
}
setTimeout(loadVoices, 50);
setTimeout(loadVoices, 300);

// Unlock speech engine on ANY first user interaction (before button click)
function unlockSpeech() {
  if (speechUnlocked) return;
  speechUnlocked = true;
  const silent = new SpeechSynthesisUtterance('');
  silent.volume = 0;
  window.speechSynthesis.speak(silent);
  window.speechSynthesis.cancel();
  document.removeEventListener('mousemove', unlockSpeech);
  document.removeEventListener('touchstart', unlockSpeech);
  document.removeEventListener('keydown', unlockSpeech);
}
document.addEventListener('mousemove', unlockSpeech, { once: true });
document.addEventListener('touchstart', unlockSpeech, { once: true });
document.addEventListener('keydown', unlockSpeech, { once: true });

function speakIntro() {
  if (!("speechSynthesis" in window)) {
    alert("Speech synthesis not supported. Please use Chrome or Edge.");
    return;
  }

  // Stop if already speaking
  if (isSpeaking) {
    window.speechSynthesis.cancel();
    setAvatarSpeaking(false);
    bubbleText.textContent = "Click me to hear my intro!";
    return;
  }

  if (!cachedVoice) loadVoices();

  function startSpeaking() {
    utterance = new SpeechSynthesisUtterance(introText);
    utterance.rate   = 0.90;
    utterance.pitch  = 1.25;
    utterance.volume = 1;
    if (cachedVoice) utterance.voice = cachedVoice;

    utterance.onstart = () => { setAvatarSpeaking(true); cycleBubble(); };
    utterance.onend   = () => {
      setAvatarSpeaking(false);
      bubbleText.textContent = "Thanks for listening! 💜";
      setTimeout(() => { bubbleText.textContent = "Click me to hear my intro!"; }, 3000);
    };
    utterance.onerror = () => {
      setAvatarSpeaking(false);
      bubbleText.textContent = "Click me to hear my intro!";
    };

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }

  // If voices not cached yet, wait briefly then speak
  if (cachedVoice) {
    startSpeaking();
  } else {
    window.speechSynthesis.onvoiceschanged = () => { loadVoices(); startSpeaking(); };
    setTimeout(() => { loadVoices(); startSpeaking(); }, 200);
  }
}

speakBtn.addEventListener("click", speakIntro);
ladyAvatar.addEventListener("click", speakIntro);
ladyAvatar.style.cursor = "pointer";

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      // trigger skill bars
      entry.target.querySelectorAll(".bar-fill").forEach(bar => {
        bar.style.width = bar.dataset.width + "%";
      });
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".section, .project-card, .timeline-item, .skill-category, .cert-card").forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(20px)";
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(el);
});

// add visible class style
const style = document.createElement("style");
style.textContent = `.visible { opacity: 1 !important; transform: translateY(0) !important; }`;
document.head.appendChild(style);

// ===== NAV TOGGLE =====
document.getElementById("navToggle").addEventListener("click", () => {
  document.querySelector(".nav-links").classList.toggle("open");
});

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll("section[id]");
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY + 80;
  sections.forEach(sec => {
    const top = sec.offsetTop, height = sec.offsetHeight;
    const id = sec.getAttribute("id");
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < top + height) link.style.color = "#6c63ff";
      else link.style.color = "";
    }
  });
});

// ===== CONTACT FORM =====
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const btn = e.target.querySelector("button");
  btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
  btn.style.background = "linear-gradient(135deg, #00ff88, #00d4ff)";
  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    btn.style.background = "";
    e.target.reset();
  }, 3000);
});


