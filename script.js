// Loading fade
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loading-overlay").style.opacity = "0";
    setTimeout(() => {
      document.getElementById("loading-overlay").style.display = "none";
    }, 800);
  }, 1500);
});

// HUD updates
const widthEl = document.getElementById("hud-width");
const heightEl = document.getElementById("hud-height");
const scrollEl = document.getElementById("hud-scroll");
const deviceEl = document.getElementById("hud-device");

function updateHUD() {
  widthEl.textContent = window.innerWidth;
  heightEl.textContent = window.innerHeight;

  let scrollPercent = Math.round(
    (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
  );
  scrollEl.textContent = scrollPercent + "%";

  document.getElementById("scroll-progress").style.width = scrollPercent + "%";
}

window.addEventListener("resize", updateHUD);
window.addEventListener("scroll", updateHUD);
updateHUD();

// Device detection
function detectDevice() {
  let w = window.innerWidth;
  if (w < 640) {
    deviceEl.textContent = "MOBILE";
    deviceEl.className = "device-badge device-mobile";
  } else if (w < 1024) {
    deviceEl.textContent = "TABLET";
    deviceEl.className = "device-badge device-tablet";
  } else {
    deviceEl.textContent = "DESKTOP";
    deviceEl.className = "device-badge device-desktop";
  }
}
detectDevice();
window.addEventListener("resize", detectDevice);

// Unlock sections
const sections = document.querySelectorAll(".level-section");
const boss = document.getElementById("boss-section");
const flash = document.getElementById("unlockFlash");
const bossBanner = document.getElementById("boss-banner");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("unlocked");
      flash.classList.add("show");
      setTimeout(() => flash.classList.remove("show"), 150);

      if (entry.target.id === "boss-section") {
        bossBanner.classList.add("show");
      }
    }
  });
}, { threshold: 0.4 });

sections.forEach((sec) => observer.observe(sec));
observer.observe(boss);

// Hero particles
const particlesContainer = document.getElementById("particles");
for (let i = 0; i < 40; i++) {
  const p = document.createElement("div");
  p.classList.add("particle");
  p.style.left = Math.random() * 100 + "%";
  p.style.animationDuration = 5 + Math.random() * 5 + "s";
  p.style.animationDelay = Math.random() * 5 + "s";
  particlesContainer.appendChild(p);
}