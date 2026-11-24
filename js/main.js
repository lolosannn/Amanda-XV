// Invitación general (un solo link para todos los invitados).
(function () {
  const C = EVENT_CONFIG;

  function bindTexts() {
    const values = Object.assign({}, C, { initial: C.celebrantName.charAt(0) });
    document.querySelectorAll("[data-bind]").forEach(function (el) {
      const v = values[el.dataset.bind];
      if (v !== undefined) el.textContent = v;
    });
    document.title = C.eventTitle + " · " + C.celebrantName;
  }

  function setupPhoto() {
    if (!C.photoSrc) return;
    const img = document.getElementById("photo");
    img.onload = function () {
      img.hidden = false;
      document.getElementById("photo-fallback").hidden = true;
    };
    img.src = C.photoSrc;
  }

  function setupLinks() {
    const place = C.venueName + ", " + C.venueAddress;
    const q = encodeURIComponent(place);
    document.getElementById("map-link").href = "https://www.google.com/maps/search/?api=1&query=" + q;
    document.getElementById("map-frame").src = "https://maps.google.com/maps?q=" + q + "&z=15&output=embed";

    const rsvp = document.getElementById("rsvp-btn");
    if (C.rsvpFormUrl) rsvp.href = C.rsvpFormUrl;
    else rsvp.addEventListener("click", function (e) { e.preventDefault(); toast("El formulario estará disponible pronto"); });

    // Google Calendar
    const fmt = function (iso) {
      return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    };
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: C.eventTitle + " de " + C.celebrantName,
      dates: fmt(C.eventStart) + "/" + fmt(C.eventEnd),
      location: place,
    });
    document.getElementById("calendar-link").href = "https://calendar.google.com/calendar/render?" + params.toString();
  }

  function setupDressCode() {
    if (!C.forbiddenColors || !C.forbiddenColors.length) return;
    const list = document.getElementById("forbidden-list");
    C.forbiddenColors.forEach(function (c) {
      const li = document.createElement("li");
      const sw = document.createElement("span");
      sw.className = "swatch";
      sw.style.background = c.hex;
      li.appendChild(sw);
      li.appendChild(document.createTextNode(c.name));
      list.appendChild(li);
    });
    document.getElementById("forbidden").hidden = false;
  }

  function setupGift() {
    if (!C.giftAlias) {
      document.getElementById("gift").hidden = true;
      return;
    }
    document.getElementById("gift-alias").textContent = "ALIAS: " + C.giftAlias;
    document.getElementById("gift-holder").textContent = C.giftHolder ? "A nombre de " + C.giftHolder : "";
    document.getElementById("copy-alias").addEventListener("click", function () {
      const done = function () { toast("Alias copiado"); };
      if (navigator.clipboard) navigator.clipboard.writeText(C.giftAlias).then(done, done);
      else done();
    });
  }

  function pad(n) { return String(n).padStart(2, "0"); }
  function updateCountdown() {
    const diff = Math.max(0, new Date(C.eventStart).getTime() - Date.now());
    document.getElementById("cd-days").textContent = pad(Math.floor(diff / 864e5));
    document.getElementById("cd-hours").textContent = pad(Math.floor((diff % 864e5) / 36e5));
    document.getElementById("cd-minutes").textContent = pad(Math.floor((diff % 36e5) / 6e4));
    document.getElementById("cd-seconds").textContent = pad(Math.floor((diff % 6e4) / 1e3));
  }

  function makeStars(id, count) {
    const box = document.getElementById(id);
    if (!box) return;
    for (let i = 0; i < count; i++) {
      const s = document.createElement("span");
      const size = 1 + Math.random() * 2.5;
      s.className = "star";
      s.style.width = s.style.height = size + "px";
      s.style.left = Math.random() * 100 + "%";
      s.style.top = Math.random() * 100 + "%";
      s.style.setProperty("--d", 2 + Math.random() * 3 + "s");
      s.style.setProperty("--delay", Math.random() * 3 + "s");
      box.appendChild(s);
    }
  }

  function sparkles(count) {
    const layer = document.getElementById("sparkle-layer");
    for (let i = 0; i < count; i++) {
      const s = document.createElement("span");
      const dur = 2.5 + Math.random() * 2;
      const delay = Math.random() * 0.6;
      const size = 5 + Math.random() * 6;
      s.className = "sparkle";
      s.style.left = Math.random() * 100 + "vw";
      s.style.width = s.style.height = size + "px";
      s.style.setProperty("--dur", dur + "s");
      s.style.setProperty("--delay", delay + "s");
      s.style.setProperty("--drift", (Math.random() - 0.5) * 160 + "px");
      if (Math.random() > 0.6) s.style.background = "#e8d3a2";
      layer.appendChild(s);
      setTimeout(function () { s.remove(); }, (dur + delay) * 1000 + 200);
    }
  }

  function setupCover() {
    const cover = document.getElementById("cover");
    const btn = document.getElementById("open-btn");
    let opened = false;
    btn.addEventListener("click", function () {
      if (opened) return;
      opened = true;
      cover.classList.add("opening");
      document.body.classList.remove("is-locked");
      window.scrollTo(0, 0);
      sparkles(28);
      setTimeout(function () { cover.classList.add("gone"); }, 1400);
    });
  }

  function setupReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("visible"); });
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    els.forEach(function (el) { io.observe(el); });
  }

  let toastTimer;
  function toast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2200);
  }

  document.addEventListener("DOMContentLoaded", function () {
    bindTexts();
    setupPhoto();
    setupLinks();
    setupDressCode();
    setupGift();
    updateCountdown();
    setInterval(updateCountdown, 1000);
    ["cover-stars", "hero-stars", "rsvp-stars", "footer-stars"].forEach(function (id) { makeStars(id, 45); });
    setupCover();
    setupReveal();
  });
})();
