const API_BASE = "http://localhost:5000";

// ── Navbar scroll effect ──────────────────────────────────────────
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

// ── Mobile menu ───────────────────────────────────────────────────
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("open");
}

// ── Live hero stats from API ──────────────────────────────────────
async function loadHeroStats() {
  try {
    const res = await fetch(`${API_BASE}/api/dashboard/stats`);
    if (!res.ok) throw new Error("API unavailable");
    const data = await res.json();
    animateCount("livePatients", data.totalPatients);
    animateCount("liveDoctors", data.totalDoctors);
    animateCount("liveAppts", data.appointmentsToday);
    animateCount("liveICU", data.icuOccupancy);
  } catch {
    ["livePatients", "liveDoctors", "liveAppts", "liveICU"].forEach((id) => {
      document.getElementById(id).textContent = "—";
    });
  }
}

function animateCount(elId, target) {
  const el = document.getElementById(elId);
  let count = 0;
  const step = Math.max(1, Math.floor(target / 30));
  const timer = setInterval(() => {
    count += step;
    if (count >= target) { count = target; clearInterval(timer); }
    el.textContent = count;
  }, 30);
}

// ── API Tester ─────────────────────────────────────────────────────
async function testEndpoint(path, btn) {
  // Update active button
  document.querySelectorAll(".endpoint-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");

  const label = document.getElementById("apiEndpointLabel");
  const badge = document.getElementById("apiStatusBadge");
  const output = document.getElementById("apiOutput");

  label.textContent = `GET ${path}`;
  badge.textContent = "Loading...";
  badge.className = "status-badge";
  output.textContent = "Fetching...";

  try {
    const start = Date.now();
    const res = await fetch(`${API_BASE}${path}`);
    const ms = Date.now() - start;
    const data = await res.json();

    badge.textContent = `${res.status} OK  •  ${ms}ms`;
    badge.className = `status-badge ${res.ok ? "ok" : "err"}`;
    output.textContent = JSON.stringify(data, null, 2);
  } catch (err) {
    badge.textContent = "Connection Error";
    badge.className = "status-badge err";
    output.textContent = `[Error] Could not connect to ${API_BASE}${path}\n\nMake sure your backend server is running:\n  cd backend\n  npm install\n  npm run dev`;
  }
}

// ── Animate progress bars on scroll ──────────────────────────────
function observeProgressBars() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.width || entry.target.style.width;
        }
      });
    },
    { threshold: 0.3 }
  );
  document.querySelectorAll(".progress-bar").forEach((bar) => {
    const w = bar.style.width;
    bar.style.width = "0%";
    bar.dataset.width = w;
    observer.observe(bar);
  });
}

// ── Init ──────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  loadHeroStats();
  observeProgressBars();
  // Test health check by default
  const firstBtn = document.querySelector(".endpoint-btn.active");
  if (firstBtn) testEndpoint("/api/health", firstBtn);
});
