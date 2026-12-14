// Edit this list to add work. type: case (opens), shot or info (flips).
// img and video are optional: the picture covers the colour block, the muted loop plays on hover.
const WORK = [
  { type: "case", title: "Salt Road", img: "https://assets.mixkit.co/videos/41537/41537-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/41537/41537-360.mp4", meta: "Colour grade · 2026", color: "#ff4a1c", text: "Greens and haze on a winding hill road." },
  { type: "shot", title: "Nightbus", img: "https://assets.mixkit.co/videos/42571/42571-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/42571/42571-360.mp4", meta: "Portrait · 2025", color: "#1a12ff", text: "One passenger, red seats, green night." },
  { type: "case", title: "Orchard", img: "https://images.pexels.com/videos/35123994/pexels-photo-35123994.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=750", video: "https://videos.pexels.com/video-files/35123994/14879749_960_540_24fps.mp4", meta: "Colour · 2026", color: "#1f9d55", text: "Ripe reds and yellows against deep leaf green." },
  { type: "info", title: "Say hello", mail: "xvsankit@gmail.com", meta: "Contact", color: "#d0104a", text: "xvsankit@gmail.com" },
  { type: "shot", title: "Loop 14", img: "https://assets.mixkit.co/videos/44827/44827-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/44827/44827-360.mp4", meta: "Motion · 2024", color: "#c8169c", text: "Pink and blue paint moving in water." },
  { type: "case", title: "Low Tide", img: "https://images.pexels.com/videos/11176898/boat-clouds-colors-holiday-11176898.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=750", video: "https://videos.pexels.com/video-files/11176898/11176898-sd_960_540_30fps.mp4", meta: "Colour · 2025", color: "#0f6e8c", text: "A beached boat against a sunset sky." },
  { type: "shot", title: "Brick", img: "https://images.pexels.com/videos/34373735/18th-century-architecture-4k-4k-background-4k-footage-34373735.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=750", video: "https://videos.pexels.com/video-files/34373735/14561657_960_540_60fps.mp4", meta: "Architecture · 2023", color: "#8a3b1f", text: "Warm brick arches along a walkway." },
  { type: "info", title: "What we do", img: "https://assets.mixkit.co/videos/44069/44069-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/44069/44069-360.mp4", meta: "Services", color: "#ff8a00", text: "Colour, identity and motion." },
  { type: "case", title: "Field Notes", img: "https://assets.mixkit.co/videos/42655/42655-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/42655/42655-360.mp4", meta: "Editorial · 2024", color: "#7a5cff", text: "A hand writing in a spiral notebook." },
  { type: "shot", title: "Sunday", img: "https://assets.mixkit.co/videos/41611/41611-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/41611/41611-360.mp4", meta: "Paint · 2022", color: "#d98e04", text: "Thick paint on a palette." },
  { type: "info", title: "Colour Lab", img: "https://assets.mixkit.co/videos/41813/41813-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/41813/41813-360.mp4", meta: "Studio notes", color: "#00a6a6", text: "Where we try out new looks." },
  { type: "case", title: "Neon Diner", img: "https://images.pexels.com/videos/36032432/diner-miami-36032432.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=675", video: "https://videos.pexels.com/video-files/36032432/15280582_960_540_24fps.mp4", meta: "Night grade · 2026", color: "#d1185a", text: "Neon signs outside a diner after dark." },
  { type: "shot", title: "Dune", img: "https://assets.mixkit.co/videos/4149/4149-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/4149/4149-360.mp4", meta: "Landscape · 2025", color: "#c9761f", text: "Warm sand, long shadows." },
  { type: "case", title: "Paper Moon", img: "https://assets.mixkit.co/videos/4081/4081-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/4081/4081-360.mp4", meta: "Colour · 2025", color: "#2b3a8f", text: "A pale moon in a blue sky." },
  { type: "shot", title: "Rush Hour", img: "https://assets.mixkit.co/videos/11/11-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/11/11-360.mp4", meta: "City · 2024", color: "#8a6d1d", text: "City lights at night, seen from above." },
  { type: "case", title: "Bloom", img: "https://assets.mixkit.co/videos/40294/40294-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/40294/40294-360.mp4", meta: "Macro · 2026", color: "#b8327c", text: "Close-up of a pink and white flower." },
  { type: "shot", title: "Deep Blue", img: "https://assets.mixkit.co/videos/4133/4133-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/4133/4133-360.mp4", meta: "Underwater test · 2023", color: "#0a4f8a", text: "Dolphins in blue water." },
  { type: "case", title: "Night Sky", img: "https://assets.mixkit.co/videos/1610/1610-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/1610/1610-360.mp4", meta: "Sky · 2026", color: "#5b3cc4", text: "A sky full of stars." },
  { type: "shot", title: "Cascade", img: "https://assets.mixkit.co/videos/2213/2213-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/2213/2213-360.mp4", meta: "Nature · 2025", color: "#0f8a5f", text: "Falling water over mossy rock." },
  { type: "case", title: "Portrait", img: "https://assets.mixkit.co/videos/4883/4883-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/4883/4883-360.mp4", meta: "Portrait · 2026", color: "#c2562f", text: "A close-up with natural skin tones." },
  { type: "shot", title: "Meadow", img: "https://assets.mixkit.co/videos/4075/4075-thumb-720-0.jpg", video: "https://assets.mixkit.co/videos/4075/4075-360.mp4", meta: "Landscape · 2024", color: "#4f8f1a", text: "Trees over a field of yellow flowers." },
];

// If the animation library is blocked, stand in for it and show the plain grid.  (F10)
const noGsap = !window.gsap;
if (noGsap) {
  const chain = { to: () => chain, set: () => chain, from: () => chain };
  window.gsap = { registerPlugin() {}, ticker: { add() {} }, from() {}, fromTo() {}, set() {}, to: (_, o) => o.onComplete?.(), timeline: () => chain };
  window.Observer = { create: () => ({ enable() {}, disable() {} }) };
}

const $ = (s) => document.querySelector(s);
const stage = $(".stage");
const sheet = $(".sheet");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const time = (s) => (still ? 0 : s);

// The colour block shows through if the image is missing or fails to load.
const art = (w) =>
  (w.img ? `<img src="${w.img}" alt="" onerror="this.remove()">` : "") +
  (w.video && !still ? `<video src="${w.video}" muted loop playsinline preload="none" aria-hidden="true"></video>` : "") +
  `<b>${w.title}</b>`;

const cards = WORK.map((w) => {
  const el = document.createElement(w.mail ? "a" : "button");
  if (w.mail) el.href = `mailto:${w.mail}`;
  else el.type = "button";
  el.className = "card";
  el.style.setProperty("--c", w.color);
  el.setAttribute("aria-label", w.mail ? `${w.title}, email ${w.mail}` : `${w.title}, ${w.meta}. ${w.text}`);
  if (!w.mail && w.type !== "case") el.setAttribute("aria-pressed", "false");
  el.innerHTML = `<span class="inner">
    <span class="face front" data-cue="${w.mail ? "Email" : w.type === "case" ? "Open" : "Flip"}">${art(w)}<small>${w.mail || w.meta}</small></span>
    <span class="face back"><strong>${w.title}</strong><span>${w.text}</span></span>
  </span>`;
  if (w.img) el.querySelector(".back").style.backgroundImage =
    `linear-gradient(transparent 35%, color-mix(in srgb, ${w.color} 40%, #000e) 75%), url("${w.img}")`;
  el.work = w;
  stage.append(el);
  return el;
});
const note = document.createElement("div");
note.className = "gridnote";
note.innerHTML = '<h1>Independent studio for colour, identity and motion. Projects shown are concept work with stock footage.</h1><button type="button" class="motion">Pause motion</button>';
stage.prepend(note);

let mode = "reel";
let list = cards;
const state = { p: 0 };
let target = 0;
let snapTimer;
let dragged = false;
let hovered = null;
const canHover = matchMedia("(hover: hover)").matches;

const front = () => list[((Math.round(target) % list.length) + list.length) % list.length];

function play(v, on) {
  if (!v) return;
  // play() rejects when paused before it starts, or when autoplay is blocked
  if (on) return v.play().then(() => v.paused || v.classList.add("on"), () => {});
  v.classList.remove("on");
  if (!v.paused) (v.pause(), (v.currentTime = 0));
}

// Hover or keyboard focus plays a card's video; without hover only the front card does.
function sync() {
  cards.forEach((c) =>
    play(c.querySelector("video"),
      !sheet.open && !paused() && !c.hidden && !c.classList.contains("flipped") && c.style.visibility !== "hidden" &&
      (canHover ? c === hovered || c.matches(":focus-visible") : mode !== "grid" && c === front()))
  );
}

function render() {
  if (mode === "grid") return cards.forEach((el) => (el.style.cssText = `--c:${el.work.color}`));
  const h = list[0].offsetHeight;
  list.forEach((el, i) => {
    const s = pose(mode, i, state.p, list.length);
    el.style.transform = `perspective(1400px) translateY(${s.y * h}px) rotateX(${s.tilt}deg) scale(${s.scale})`;
    el.style.opacity = s.opacity;
    el.style.zIndex = s.z;
    el.style.visibility = s.opacity ? "visible" : "hidden";
  });
}

function flip(card, on) {
  card.classList.toggle("flipped", on);
  if (card.hasAttribute("aria-pressed")) card.setAttribute("aria-pressed", on);
}

function go(to) {
  target = to;
  cards.forEach((c) => {
    flip(c, false);
    c.tabIndex = mode === "grid" ? 0 : -1;
  });
  const hadFocus = stage.contains(document.activeElement);
  front().tabIndex = 0;
  now(front());
  cards.forEach((c) => c.classList.toggle("is-front", c === front()));
  if (still) ((state.p = to), settle());
  if (hadFocus) front().focus({ preventScroll: true });
  sync();
}

// Every frame, close part of the gap to the target; dt keeps the speed the same at any refresh rate.
gsap.ticker.add((_, dt) => {
  const gap = target - state.p;
  if (!gap) return;
  if (Math.abs(gap) < 0.001) return ((state.p = target), settle());
  state.p += gap * (1 - Math.exp(-dt / 120));
  render();
});

// After the cards stop: hover whatever is now under the mouse, and buffer the videos nearby.
let mouse;
addEventListener("pointermove", (e) => e.pointerType === "mouse" && (mouse = [e.clientX, e.clientY]), { passive: true });
function settle() {
  render();
  if (mouse) hovered = document.elementFromPoint(...mouse)?.closest(".card") ?? null;
  const n = list.length;
  const at = list.indexOf(front());
  [-1, 0, 1].forEach((d) => {
    const v = list[(at + d + n) % n].querySelector("video");
    if (v && v.preload === "none") v.preload = "metadata";
  });
  sync();
}

// "Now showing" panel
const two = (n) => String(n).padStart(2, "0");
function now(card) {
  $(".num").textContent = two(list.indexOf(card) + 1);
  $(".total").textContent = `/ ${two(list.length)}`;
  $(".pos").textContent = `${$(".num").textContent} / ${two(list.length)}`;
  if ($(".big").dataset.title === card.work.title) return;
  $(".big").dataset.title = card.work.title;
  $(".name").innerHTML = `<span class="sr-only">${card.work.title}, </span>${card.work.meta}`;
  // the glow and the giant title take the front card's colour
  [".aura", ".big"].forEach((s) => $(s).style.setProperty("--accent", card.work.color));
  let i = 0;
  $(".big").innerHTML = card.work.title.split(" ")
    .map((word) => `<span>${[...word].map((c) => `<i style="--i:${i++}">${c}</i>`).join("")}</span>`)
    .join("");
  fitBig();
}

// The giant title gets only the space nothing else uses: below the bars, above the text block, left of the reel.
function fitBig() {
  const about = $(".about"); // offsetTop ignores the entrance animation
  document.body.style.setProperty("--below", `${about.offsetTop + about.offsetHeight}px`);
  const big = $(".big");
  const bar = $(".filters");
  const top = Math.max($(".top").offsetHeight, bar.offsetTop + bar.offsetHeight) + 16;
  const height = $(".about").offsetTop - top - 16;
  const width = innerWidth - front().offsetWidth - 22; // 12px clear of the front card
  Object.assign(big.style, { top: `${top}px`, height: `${height}px`, width: `${width}px`, visibility: height < 80 ? "hidden" : "", fontSize: `${Math.max(0, height) / Math.max(2, big.children.length * 0.95)}px` });
  const widest = Math.max(...[...big.children].map((line) => line.offsetWidth));
  if (widest > width - 44) big.style.fontSize = `${(parseFloat(big.style.fontSize) * (width - 44)) / widest}px`;
}

// Free movement while the input runs, then settle on a whole card.
function drive(delta) {
  clearTimeout(snapTimer);
  document.body.classList.add("moved");
  go(target + delta);
  snapTimer = setTimeout(() => go(delta >= 0 ? Math.ceil(target - 0.001) : Math.floor(target + 0.001)), 160);
}

gsap.registerPlugin(Observer);
const input = Observer.create({
  target: window,
  type: "wheel,touch,pointer",
  dragMinimum: 6,
  onPress: () => (dragged = false),
  onDragStart: () => (dragged = true),
  onChangeY: (self) => {
    const wheel = self.event.type === "wheel";
    if (!wheel && !self.isDragging) return;
    // wheel down and drag up both move forward
    drive(wheel ? Math.max(-1, Math.min(1, self.deltaY * 0.01)) : -self.deltaY * 0.008);
  },
});

addEventListener("keydown", (e) => {
  if (sheet.open || mode === "grid" || e.altKey || e.ctrlKey || e.metaKey) return;
  const at = Math.round(target);
  const to = { ArrowDown: at + 1, ArrowRight: at + 1, ArrowUp: at - 1, ArrowLeft: at - 1, PageDown: at + 5, PageUp: at - 5,
    Home: at - list.indexOf(front()), End: at - list.indexOf(front()) + list.length - 1 }[e.key];
  if (to === undefined) return;
  e.preventDefault();
  document.body.classList.add("moved");
  go(to);
});

// Card -> full sheet: the panel grows out of the card's rectangle.
let from;
let shown;
const homeTitle = document.title;
const projects = cards.filter((c) => c.work.type === "case");
const beside = (card, d) => projects[(projects.indexOf(card) + d + projects.length) % projects.length];
function fill(card) {
  const w = card.work;
  shown = card;
  sheet.style.setProperty("--c", w.color);
  $(".sheet .hero").innerHTML = art(w);
  $("#sheet-title").textContent = w.title;
  document.title = `${w.title} — aknox.studio`;
  $(".sheet .meta").textContent = `${w.meta} · ${projects.indexOf(card) + 1} of ${projects.length}`;
  $(".sheet .credit").textContent = `Concept work. Stock footage from ${w.video?.includes("mixkit") ? "Mixkit" : "Pexels"}.`;
  $(".sheet .body").textContent = w.text;
  $(".prev").textContent = `Previous: ${beside(card, -1).work.title}`;
  $(".next").textContent = `Next: ${beside(card, 1).work.title}`;
}

function open(card) {
  const r = card.getBoundingClientRect();
  fill(card);
  const w = card.work;
  input.disable();
  if (location.hash.slice(1) !== slug(w.title)) history.pushState({ sheet: true }, "", `#${slug(w.title)}`);
  sheet.showModal();
  sheet.scrollTop = 0;
  sync();
  play($(".sheet .hero video"), !paused());
  const s = sheet.getBoundingClientRect();
  from = { x: r.left - s.left, y: r.top - s.top, scaleX: r.width / s.width, scaleY: r.height / s.height };
  gsap.fromTo(sheet, { ...from, transformOrigin: "0 0" }, { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: time(0.56), ease: "expo.out", clearProps: "transform" });
}

function step(d) {
  const card = beside(shown, d);
  fill(card);
  history.replaceState(history.state, "", `#${slug(card.work.title)}`);
  if (list.includes(card)) {
    go(list.indexOf(card)); // the reel behind follows, so closing lands on this project
    state.p = target;
    render();
  }
  sheet.scrollTop = 0;
  play($(".sheet .hero video"), !paused());
  $("#sheet-title").focus({ preventScroll: true }); // reads the new title out
}
$(".prev").addEventListener("click", () => step(-1));
$(".next").addEventListener("click", () => step(1));
const paused = () => document.body.classList.contains("paused");

const slug = (s) => s.toLowerCase().replaceAll(" ", "-");
// Close goes through history so the Back button and the Close button agree.
function leave() {
  if (history.state?.sheet) return history.back();
  history.replaceState(null, "", location.pathname + location.search);
  close();
}

function close() {
  gsap.to(sheet, { ...from, transformOrigin: "0 0", duration: time(0.4), ease: "power3.inOut", onComplete: () => {
    sheet.close();
    gsap.set(sheet, { clearProps: "transform" });
  } });
}

$(".close").addEventListener("click", (e) => (e.preventDefault(), leave()));
sheet.addEventListener("cancel", (e) => (e.preventDefault(), leave()));
sheet.addEventListener("close", () => (mode !== "grid" && input.enable(), play($(".sheet .hero video"), false), shown.focus({ preventScroll: true }), (document.title = homeTitle), sync()));
stage.addEventListener("pointerover", (e) => ((hovered = e.target.closest(".card")), sync()));
stage.addEventListener("pointerleave", () => ((hovered = null), sync()));
stage.addEventListener("focusin", sync);
stage.addEventListener("focusout", sync);

stage.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (!card) return;
  // detail is 0 for keyboard clicks, which must work even after a drag
  if (dragged && e.detail) return e.preventDefault();
  if (mode !== "grid" && card !== front()) {
    e.preventDefault();
    const n = list.length;
    let d = (((list.indexOf(card) - Math.round(target)) % n) + n) % n;
    if (mode === "reel" && d > n / 2) d -= n;
    go(Math.round(target) + d);
  } else if (card.work.mail) return; // a real link: let the mail app take it
  else if (card.work.type === "case") open(card);
  else {
    const on = !card.classList.contains("flipped");
    flip(card, on);
    $(".announce").textContent = on ? card.work.text : "";
    sync();
  }
});

// Filters and the sliding pill
const filters = [...document.querySelectorAll("[data-filter]")];
function movePill() {
  const b = $('[data-filter][aria-pressed="true"]');
  Object.assign($(".pill").style, { width: `${b.offsetWidth}px`, height: `${b.offsetHeight}px`, transform: `translate(${b.offsetLeft}px, ${b.offsetTop}px)` });
}

function applyFilter(b) {
  filters.forEach((x) => x.setAttribute("aria-pressed", x === b));
  movePill();
  clearTimeout(snapTimer);
  const f = b.dataset.filter;
  const current = front();
  list = cards.filter((c) => f === "all" || c.work.type === f);
  cards.forEach((c) => (c.hidden = !list.includes(c)));
  state.p = Math.max(0, list.indexOf(current));
  go(state.p);
  render();
  gsap.from(list.map((c) => c.firstElementChild), { y: 46, opacity: 0, duration: time(0.6), stagger: time(0.04), ease: "expo.out", clearProps: "all" });
}
filters.forEach((b) =>
  b.addEventListener("click", () => {
    const hash = b.dataset.filter === "all" ? "" : `#${b.textContent.trim().toLowerCase()}`;
    if (hash !== location.hash) history.pushState(null, "", hash || location.pathname + location.search);
    applyFilter(b);
  })
);

const views = [...document.querySelectorAll("[data-view]")];
function setView(next) {
  mode = next;
  document.body.dataset.mode = mode;
  views.forEach((b) => b.setAttribute("aria-pressed", b.dataset.view === mode));
  mode === "grid" ? input.disable() : input.enable();
  stage.scrollTop = 0;
  cards.forEach((c) => {
    c.classList.add("moving");
    flip(c, false);
    c.tabIndex = mode === "grid" || c === front() ? 0 : -1;
  });
  render();
  sync();
  setTimeout(() => cards.forEach((c) => c.classList.remove("moving")), 700);
  try { localStorage.setItem("view", mode); } catch {}
}
views.forEach((b) => b.addEventListener("click", () => setView(b.dataset.view)));
const motionButtons = [...document.querySelectorAll(".motion")];
motionButtons.forEach((b) =>
  b.addEventListener("click", () => {
    const on = document.body.classList.toggle("paused");
    motionButtons.forEach((x) => (x.textContent = on ? "Play motion" : "Pause motion"));
    if (sheet.open) play($(".sheet .hero video"), !on);
    sync();
  })
);
$(".cue").textContent = canHover ? "Scroll, drag or use arrow keys to browse" : "Swipe up or down to browse";

addEventListener("resize", () => (render(), movePill(), fitBig()));
document.fonts.ready.then(() => (movePill(), fitBig()));
document.body.dataset.mode = mode;
go(0);
settle();
movePill();

// Loader, then header, work and text in turn.
const ease = "expo.out";
let seen = location.hash;
try { seen ||= sessionStorage.getItem("seen"); sessionStorage.setItem("seen", "1"); } catch {}
if (seen) $(".loader").style.display = "none";
gsap
  .timeline()
  .to(".loader", { yPercent: -100, duration: seen ? 0 : time(0.8), delay: seen ? 0 : time(0.7), ease: "power4.inOut" })
  .set(".loader", { display: "none" })
  .from(".top", { opacity: 0, duration: time(0.6) }, "<")
  .from(".stage", { opacity: 0, y: 100, duration: time(1), ease }, "-=0.4")
  .from(".about, .filters", { opacity: 0, y: 60, duration: time(1), stagger: time(0.1), ease }, "-=0.8");

try {
  const saved = localStorage.getItem("view");
  if (saved && saved !== mode) setView(saved);
} catch {}

// Deep links: #studies picks a filter, #salt-road goes to that card and opens it if it is a project.
function route() {
  const want = location.hash.slice(1);
  const filter = want ? filters.find((b) => b.textContent.trim().toLowerCase() === want) : filters[0];
  const card = cards.find((c) => slug(c.work.title) === want);
  const project = card?.work.type === "case";
  if (sheet.open && !project) return close();
  if (filter && filter.getAttribute("aria-pressed") !== "true") applyFilter(filter);
  if (!card) return;
  if (!list.includes(card)) {
    applyFilter(filters[0]);
  }
  go(list.indexOf(card));
  state.p = target;
  render();
  if (mode === "grid") card.scrollIntoView({ block: "center" });
  if (project && !sheet.open) open(card);
  else if (project && card !== shown) fill(card); // the address moved to another project
}
addEventListener("popstate", route);
if (location.hash) route();
if (noGsap) setView("grid");
