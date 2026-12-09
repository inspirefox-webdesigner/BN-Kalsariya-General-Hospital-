const $ = (s) => document.querySelector(s),
  hd = $("#hd"),
  lk = $("#lk"),
  burger = $("#burger"),
  menuClose = $("#menu-close"),
  menuBackdrop = $("#menu-backdrop"),
  backToTop = $("#back-to-top"),
  mobileMenu = matchMedia("(max-width:900px)"),
  root = document.documentElement;
document.querySelectorAll("[data-current-year]").forEach((year) => {
  year.textContent = new Date().getFullYear();
});
let menuOpen = false;
function setMenuOpen(open, restoreFocus) {
  menuOpen = open && mobileMenu.matches;
  lk.classList.toggle("open", menuOpen);
  lk.inert = mobileMenu.matches && !menuOpen;
  if (menuOpen) root.classList.add("menu-open");
  else if (
    !mobileMenu.matches ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    root.classList.remove("menu-open");
  burger.setAttribute("aria-expanded", String(menuOpen));
  burger.setAttribute("aria-label", menuOpen ? "Close menu" : "Open menu");
  menuBackdrop.classList.toggle("open", menuOpen);
  if (menuOpen && matchMedia("(prefers-reduced-motion: reduce)").matches) {
    requestAnimationFrame(() => {
      if (menuOpen) menuClose.focus({ preventScroll: true });
    });
  } else if (restoreFocus && mobileMenu.matches)
    burger.focus({ preventScroll: true });
}
lk.addEventListener("transitionend", (event) => {
  if (event.target !== lk || event.propertyName !== "transform") return;
  if (menuOpen) menuClose.focus({ preventScroll: true });
  else root.classList.remove("menu-open");
});
burger.addEventListener("click", () => setMenuOpen(!menuOpen));
menuClose.addEventListener("click", () => setMenuOpen(false, true));
menuBackdrop.addEventListener("click", () => setMenuOpen(false));
document.addEventListener("click", (event) => {
  if (menuOpen && !lk.contains(event.target) && !burger.contains(event.target))
    setMenuOpen(false);
});
addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuOpen) setMenuOpen(false, true);
});
mobileMenu.addEventListener("change", () => setMenuOpen(false));
lk.inert = mobileMenu.matches;
backToTop.addEventListener("click", () => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches)
    window.scrollTo(0, 0);
  else window.scrollTo({ top: 0, behavior: "smooth" });
});
document.querySelectorAll("#services img[data-fallback]").forEach((image) => {
  image.addEventListener("error", () => {
    const fallback = image.dataset.fallback;
    if (!fallback) return;
    delete image.dataset.fallback;
    image.src = fallback;
  });
});
const updateScrollProgress = () => {
  const h = document.documentElement,
    range = h.scrollHeight - innerHeight,
    progress =
      range > 0 ? Math.min(100, Math.max(0, (scrollY / range) * 100)) : 0;
  $("#bar").style.width = progress + "%";
  backToTop.style.setProperty("--scroll-progress", progress + "%");
  backToTop.classList.toggle("is-visible", scrollY > 300);
};
updateScrollProgress();
addEventListener("scroll", () => {
  if (menuOpen) setMenuOpen(false);
  updateScrollProgress();
  hd.classList.toggle("s", scrollY > 40);
  document
    .querySelectorAll(".blob")
    .forEach((b) => (b.style.translate = "0 " + scrollY * 0.08 + "px"));
});
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.15 },
);
document.querySelectorAll(".rv").forEach((el, i) => {
  el.style.transitionDelay = (i % 3) * 0.12 + "s";
  io.observe(el);
});
const co = new IntersectionObserver((es) =>
  es.forEach((e) => {
    if (!e.isIntersecting) return;
    co.unobserve(e.target);
    const n = +e.target.dataset.n;
    let t0;
    const f = (t) => {
      t0 = t0 || t;
      const p = Math.min((t - t0) / 1800, 1);
      e.target.textContent = Math.floor(
        n * (1 - Math.pow(1 - p, 3)),
      ).toLocaleString("en-IN");
      p < 1 && requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  }),
);
document.querySelectorAll("[data-n]").forEach((el) => co.observe(el));
const pl = $("#plus");
for (let i = 0; i < 14; i++) {
  const s = document.createElement("span");
  s.className = "plus";
  s.textContent = "✚";
  s.style.cssText = `left:${Math.random() * 100}%;font-size:${14 + Math.random() * 28}px;animation-duration:${12 + Math.random() * 16}s;animation-delay:${-Math.random() * 20}s`;
  pl.appendChild(s);
}
document
  .querySelectorAll("#lk a")
  .forEach((a) => a.addEventListener("click", () => setMenuOpen(false)));
$("#theme").onclick = () => {
  const r = document.documentElement,
    d = getComputedStyle(r).colorScheme.includes("dark");
  r.dataset.theme = d ? "light" : "dark";
  setMenuOpen(false, true);
};
$("#f").onsubmit = (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  const value = (name) => form.elements.namedItem(name).value.trim();
  const message = [
    "Hello BN Kalsariya General Hospital, I would like to request an appointment.",
    `Name: ${value("patientName")}`,
    `Phone: ${value("phone")}`,
    `Department: ${value("department")}`,
    `Preferred date: ${value("preferredDate") || "Not specified"}`,
    `Message: ${value("message") || "None"}`,
  ].join("\n");
  const whatsappUrl = `https://wa.me/919537846084?text=${encodeURIComponent(message)}`;
  const whatsappWindow = window.open(whatsappUrl, "_blank");
  if (whatsappWindow) {
    whatsappWindow.opener = null;
    $("#appointment-status").textContent =
      "WhatsApp opened with your details. Review the message and tap Send to submit your request.";
  } else {
    window.location.assign(whatsappUrl);
  }
};
const fine = matchMedia("(pointer:fine)").matches;
if (fine) {
  const d = $("#cd"),
    r = $("#cr");
  let x = 0,
    y = 0,
    rx = 0,
    ry = 0,
    lt = 0;
  addEventListener("mousemove", (e) => {
    x = e.clientX;
    y = e.clientY;
    d.style.opacity = r.style.opacity = 1;
    d.style.transform = `translate(${x}px,${y}px)`;
    const h = $("#home"),
      b = h.getBoundingClientRect();
    h.style.setProperty("--mx", x - b.left + "px");
    h.style.setProperty("--my", y - b.top + "px");
    if (e.timeStamp - lt > 70) {
      lt = e.timeStamp;
      const s = document.createElement("span");
      s.className = "tr";
      s.textContent = "✚";
      s.style.left = x + "px";
      s.style.top = y + "px";
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 900);
    }
    r.classList.toggle(
      "h",
      !!e.target.closest("a,button,summary,.card,.dr,.pn"),
    );
  });
  (function l() {
    rx += (x - rx) * 0.15;
    ry += (y - ry) * 0.15;
    r.style.transform = `translate(${rx}px,${ry}px)`;
    requestAnimationFrame(l);
  })();
  document.querySelectorAll(".btn.p").forEach((b) => {
    b.addEventListener("mousemove", (e) => {
      const q = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - q.left - q.width / 2) * 0.25}px,${(e.clientY - q.top - q.height / 2) * 0.35}px)`;
    });
    b.addEventListener("mouseleave", () => (b.style.transform = ""));
  });
  document.querySelectorAll(".card,.dr").forEach((c) => {
    c.addEventListener("mousemove", (e) => {
      const q = c.getBoundingClientRect(),
        px = (e.clientX - q.left) / q.width - 0.5,
        py = (e.clientY - q.top) / q.height - 0.5;
      c.style.transform = `perspective(700px) rotateY(${px * 12}deg) rotateX(${-py * 12}deg) translateY(-8px)`;
    });
    c.addEventListener("mouseleave", () => (c.style.transform = ""));
  });
}
const stm = $(".stm"),
  sh = $(".stm h2");
sh.innerHTML = sh.textContent
  .trim()
  .split(" ")
  .map(
    (w) =>
      `<span class="w${/^(kind|word,?|steady|hand|never|closes)$/.test(w) ? " hl" : ""}">${w}</span>`,
  )
  .join(" ");
const ws = document.querySelectorAll(".w"),
  hz = $(".hz"),
  ht = $(".ht"),
  dy = $(".day"),
  ds = $("#ds"),
  orb = $("#orb"),
  clk = $("#clk"),
  dc = $("#dc"),
  dct = $("#dct"),
  dcp = $("#dcp"),
  dots = document.querySelectorAll("#dd i");
let cur = -1;
// const HR = [6, 9, 13, 17, 20, 24, 30],
const HR = [6, 8, 10, 12, 14, 16, 18],
  C = [
    ["#d7e7f7", "#eaf0ff"],
    ["#b8d2ea", "#eaf0ff"],
    ["#9ab9d6", "#d7e7f7"],
    ["#eaf0ff", "#d7e7f7"],
    ["#003f84", "#164f89"],
    ["#071a2c", "#003f84"],
    ["#d7e7f7", "#eaf0ff"],
  ],
  T = [
    ["Morning rounds", "Doctors check every patient before the day begins."],
    ["Consultations begin", "Our doctors welcome you with a smile and a plan."],
    [
      "Surgeries and diagnostics",
      "Theatres, labs and imaging work in full swing.",
    ],
    [
      "Evening consultations",
      "Families get updates, patients get fresh care plans.",
    ],
    ["Wards stay lit", "Our care team stays on duty through the evening."],
    ["Emergency, always ready", "Our emergency service never sleeps."],
  ],
  hx = (c) => [1, 3, 5].map((k) => parseInt(c.substr(k, 2), 16)),
  mx = (a, b, t) => hx(a).map((v, k) => Math.round(v + (hx(b)[k] - v) * t));
const pr = (el) => {
  const r = el.getBoundingClientRect(),
    t = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
  el._v = el._v == null ? t : el._v + (t - el._v) * 0.1;
  return el._v;
};
function sc() {
  const p = pr(stm);
  stm.style.setProperty("--p", Math.min(1, p * 3));
  const wp = Math.max(0, (p - 0.08) / 0.8);
  ws.forEach((w, i) =>
    w.style.setProperty(
      "--k",
      Math.min(1, Math.max(0, (wp * (ws.length + 2) - i) / 2)),
    ),
  );
  stm.style.setProperty("--s", p);
  stm.style.setProperty("--d", 1 - Math.min(1, p * 1.1));
  const q = pr(hz);
  ht.style.transform = `translateX(${-q * (pns[pns.length - 1].offsetLeft - pns[0].offsetLeft)}px)`;
  $(".hp i").style.width = q * 100 + "%";
  fc(q);
  const s = Math.min(0.9999, pr(dy)) * 6,
    i = Math.floor(s),
    f = s - i,
    h = HR[i] + (HR[i + 1] - HR[i]) * f,
    A = mx(C[i][0], C[i + 1][0], f),
    B = mx(C[i][1], C[i + 1][1], f),
    night = h >= 18;
  ds.style.background = `linear-gradient(180deg,rgb(${A}),rgb(${B}))`;
  ds.classList.toggle("n", h >= 18.5);
  orb.classList.toggle("m", night);
  const tt = night ? (h - 18) / 12 : (h - 6) / 12;
  orb.style.left = 6 + 88 * tt + "%";
  orb.style.top = 62 - 46 * Math.sin(Math.PI * tt) + "%";
  ds.style.setProperty(
    "--st",
    Math.max(0, Math.min(1, (h - 17.5) / 3, (29 - h) / 2)),
  );
  const H = Math.floor(h) % 24,
    M = Math.floor((h % 1) * 60);
  clk.textContent = `${((H + 11) % 12) + 1}:${String(M).padStart(2, "0")} ${H < 12 ? "AM" : "PM"}`;
  if (i !== cur) {
    cur = i;
    dc.classList.remove("sw");
    void dc.offsetWidth;
    dct.textContent = T[i][0];
    dcp.textContent = T[i][1];
    dc.classList.add("sw");
    dots.forEach((d, k) => d.classList.toggle("on", k === i));
  }
}
const sv = [...document.querySelectorAll("#services .card")];
function ss() {
  sv.forEach((c, k) => {
    const n = sv[k + 1],
      r = c.getBoundingClientRect();
    let p = 0;
    if (n) {
      p = Math.min(
        1,
        Math.max(
          0,
          1 -
            (n.getBoundingClientRect().top -
              (parseFloat(getComputedStyle(n).top) || 0)) /
              (innerHeight * 0.55),
        ),
      );
    }
    c._p = (c._p || 0) + (p - (c._p || 0)) * 0.12;
    const e = Math.min(
      1,
      Math.max(0, (innerHeight * 0.92 - r.top) / (innerHeight * 0.5)),
    );
    c._e = (c._e || 0) + (e - (c._e || 0)) * 0.1;
    c.style.setProperty("--sc", 1 - 0.07 * c._p);
    c.style.setProperty("--dm", 1 - 0.4 * c._p);
    c.style.setProperty("--fl", c._e);
  });
}
const em = $(".em"),
  am = $("#amb"),
  ec = $("#ecall"),
  et = $("#et");
function ee() {
  const s = pr(em),
    t = Math.min(1, s / 0.6),
    e = 1 - Math.pow(1 - t, 3),
    c = Math.min(1, Math.max(0, (s - 0.55) / 0.2));
  em.style.setProperty("--t", e);
  em.style.setProperty("--v", 1 - e);
  em.style.setProperty("--c", c);
  em.style.setProperty(
    "--x",
    -am.offsetWidth -
      40 +
      e * ((innerWidth - am.offsetWidth) / 2 + am.offsetWidth + 40) +
      "px",
  );
  em.style.setProperty("--by", Math.sin(s * 160) * 2.5 * (1 - e) + "px");
  ec.style.pointerEvents = c > 0.6 ? "auto" : "none";
  const m = c > 0.5 ? "We are here. Call now." : "Help is on the way…";
  if (et.textContent !== m) et.textContent = m;
}
const pns = [...document.querySelectorAll(".pn")],
  CH = [
    ["24×7", "Always ready"],
    ["Safe", "Advanced Equipment", "Expert Care"],
    ["Clean", "Hygienic"],
    ["Caring team", "Always on duty"],
    ["Affordable", "For every family"],
  ];
pns.forEach((p, k) => {
  p.insertAdjacentHTML("afterbegin", `<b class="no">0${k + 1}</b>`);
  p.querySelector(".facility-body").insertAdjacentHTML(
    "beforeend",
    `<div class="ch">${CH[k].map((x) => `<u>${x}</u>`).join("")}</div>`,
  );
});
$(".hs .wrap").insertAdjacentHTML("beforeend", '<div class="cn">01 / 05</div>');
$(".hs").insertAdjacentHTML("beforeend", '<div class="hint">Scroll →</div>');
const cnt = $(".cn"),
  hint = $(".hint");
function fc(q) {
  const N = pns.length,
    f = q * (N - 1);
  pns.forEach((p, k) => {
    const d = Math.max(-1.5, Math.min(1.5, k - f));
    p.style.setProperty("--d", d);
    p.style.setProperty("--a", Math.min(1, Math.abs(d)));
  });
  cnt.textContent = `0${Math.round(f) + 1} / 0${N}`;
  hint.style.opacity = Math.max(0, 1 - q * 12);
}
const fa = $("#faq"),
  fr = $("#fr");
document.querySelectorAll(".fqb").forEach(
  (b) =>
    (b.onclick = () => {
      const it = b.parentElement,
        o = it.classList.contains("open");
      document.querySelectorAll(".fqi").forEach((i) => {
        i.classList.remove("open");
        i.firstChild.setAttribute("aria-expanded", "false");
      });
      if (!o) {
        it.classList.add("open");
        b.setAttribute("aria-expanded", "true");
      }
    }),
);
function ff() {
  const r = fr.getBoundingClientRect(),
    t = Math.min(
      1,
      Math.max(
        0,
        (innerHeight * 0.75 - r.top) / (r.height + innerHeight * 0.2),
      ),
    );
  fa._v = (fa._v || 0) + (t - (fa._v || 0)) * 0.1;
  fa.style.setProperty("--fs", fa._v.toFixed(4));
}
const pw = $("#pw"),
  pis = [...document.querySelectorAll(".pwi")],
  dgE = $(".dg"),
  drs = [...document.querySelectorAll(".dr")];
function pp() {
  const r = pw.getBoundingClientRect(),
    F = innerHeight * 0.62,
    t = Math.min(1, Math.max(0, (F - r.top) / r.height));
  pw._v = (pw._v || 0) + (t - (pw._v || 0)) * 0.12;
  pw.style.setProperty("--ps", pw._v.toFixed(4));
  const hy = r.top + pw._v * r.height;
  pis.forEach((it) => {
    const b = it.getBoundingClientRect(),
      c = (b.top + b.bottom) / 2,
      k = Math.min(
        1,
        Math.max(0, (innerHeight * 0.88 - c) / (innerHeight * 0.28)),
      );
    it._k = (it._k || 0) + (k - (it._k || 0)) * 0.15;
    it.style.setProperty("--k", it._k.toFixed(3));
    it.classList.toggle("on", hy >= c - 2);
  });
}
function dd() {
  const r = dgE.getBoundingClientRect(),
    t = Math.min(
      1,
      Math.max(0, (innerHeight * 0.92 - r.top) / (innerHeight * 0.55)),
    );
  dgE._v = (dgE._v || 0) + (t - (dgE._v || 0)) * 0.1;
  const k = dgE._v,
    n = drs.length,
    gx = dgE.offsetWidth / 2,
    gy = dgE.offsetHeight / 2;
  drs.forEach((c, i) => {
    const cx = c.offsetLeft - dgE.offsetLeft + c.offsetWidth / 2,
      cy = c.offsetTop - dgE.offsetTop + c.offsetHeight / 2;
    c.style.setProperty("--dx", ((gx - cx) * (1 - k)).toFixed(1) + "px");
    c.style.setProperty("--dy", ((gy - cy) * (1 - k)).toFixed(1) + "px");
    c.style.setProperty(
      "--rt",
      ((i - (n - 1) / 2) * 8 * (1 - k)).toFixed(2) + "deg",
    );
    c.style.setProperty("--dk", k.toFixed(3));
  });
}
const sg9 = $(".svg9"),
  svs = [...document.querySelectorAll(".svc,.otb")];
function sd() {
  svs.forEach((c, i) => {
    const n = svs[i + 1],
      r = c.getBoundingClientRect();
    let p = 0;
    if (n)
      p = Math.min(
        1,
        Math.max(
          0,
          1 -
            (n.getBoundingClientRect().top -
              (parseFloat(getComputedStyle(n).top) || 0)) /
              (innerHeight * 0.55),
        ),
      );
    c._p = (c._p || 0) + (p - (c._p || 0)) * 0.12;
    const e = Math.min(
      1,
      Math.max(0, (innerHeight * 0.92 - r.top) / (innerHeight * 0.5)),
    );
    c._e = (c._e || 0) + (e - (c._e || 0)) * 0.1;
    c.style.setProperty("--sc", (1 - 0.06 * c._p).toFixed(4));
    c.style.setProperty("--dm", (1 - 0.18 * c._p).toFixed(3));
    c.style.setProperty("--k", c._e.toFixed(3));
  });
}
if (window.lucide) lucide.createIcons();
(function loop() {
  [sc, ss, ee, ff, pp, dd, sd].forEach((fn) => {
    try {
      fn();
    } catch (e) {}
  });
  requestAnimationFrame(loop);
})();
