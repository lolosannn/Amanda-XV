// Invitación general (un solo link para todos los invitados).
(function () {
  const C = EVENT_CONFIG;
  const clamp = function (v) { return Math.min(1, Math.max(0, v)); };
  const ease = function (t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };

  function bindTexts() {
    const values = Object.assign({}, C, { initial: C.celebrantName.charAt(0) });
    document.querySelectorAll("[data-bind]").forEach(function (el) {
      const v = values[el.dataset.bind];
      if (v !== undefined) el.textContent = v;
    });
    document.title = C.eventTitle + " · " + C.celebrantName;
  }

  // Carga cada foto/GIF desde images/. Si el archivo todavía no existe,
  // muestra un recuadro con el nombre del archivo que hay que subir.
  function setupImages() {
    document.querySelectorAll("img.photo[data-src]").forEach(function (img) {
      img.addEventListener("error", function () {
        const ph = document.createElement("div");
        ph.className = "ph";
        ph.innerHTML = "<strong></strong><span></span>";
        ph.firstChild.textContent = img.dataset.label || "Foto";
        ph.lastChild.textContent = img.dataset.src;
        // Los marcos de GIF 2 y 3 se ocultan mientras no haya archivo
        // (si no, dejan un hueco vacío en la página).
        const gifFrame = img.closest(".gif-frame");
        if (gifFrame) {
          const pair = gifFrame.parentNode;
          gifFrame.remove();
          if (!pair.querySelector(".gif-frame")) pair.hidden = true;
          return;
        }
        img.replaceWith(ph);
      }, { once: true });
      if (!img.closest(".intro")) img.loading = "lazy";
      img.decoding = "async";
      img.src = img.dataset.src;
    });
  }

  // Ilustraciones del dress code: si existe la imagen (por ej. generada
  // con Gemini) en images/, reemplaza al dibujo SVG.
  function setupDressArt() {
    document.querySelectorAll(".dress-img").forEach(function (img) {
      img.onload = function () {
        img.hidden = false;
        const svg = img.parentNode.querySelector(".dress-svg");
        if (svg) svg.remove();
      };
      img.src = img.dataset.src;
    });
  }

  function setupLinks() {
    const place = C.venueName + ", " + C.venueAddress;
    const q = encodeURIComponent(place);
    document.getElementById("map-link").href = "https://www.google.com/maps/search/?api=1&query=" + q;
    document.getElementById("map-frame").src = "https://maps.google.com/maps?q=" + q + "&z=15&output=embed";

    const rsvp = document.getElementById("rsvp-btn");
    if (C.rsvpFormUrl) rsvp.href = C.rsvpFormUrl;
    else rsvp.addEventListener("click", function (e) { e.preventDefault(); toast("El formulario estará disponible pronto"); });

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

  function makeStars(box, count) {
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
      if (Math.random() > 0.6) s.style.background = Math.random() > 0.5 ? "#e7b3b8" : "#fff";
      layer.appendChild(s);
      setTimeout(function () { s.remove(); }, (dur + delay) * 1000 + 200);
    }
  }

  // ===== Intro con scroll =====
  // 0.00–0.30: la foto pasa de pantalla completa a un recuadro y aparece
  //            el texto que corre por detrás.
  // 0.30–0.60: se dibuja "Mis XV" en cursiva sobre la foto.
  // 0.50–0.62: se rellena la letra y caen destellos.
  function setupIntro() {
    const intro = document.getElementById("intro");
    const photo = document.getElementById("intro-photo");
    const caption = document.getElementById("intro-caption");
    const marquee = document.getElementById("intro-marquee");
    const mq1 = document.getElementById("mq-1");
    const mq2 = document.getElementById("mq-2");
    const path = document.getElementById("sign-path");
    const len = path.getTotalLength();
    path.style.strokeDasharray = len + " " + len;
    let sparkled = false;
    let ticking = false;

    function update() {
      ticking = false;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const total = intro.offsetHeight - vh;
      const p = clamp(-intro.getBoundingClientRect().top / total);
      if (p >= 1 && update.done) return;
      update.done = p >= 1;

      const a = ease(clamp(p / 0.3));
      const cw = Math.min(vw * 0.74, 440);
      const ch = Math.min(cw * 1.3, vh * 0.6);
      const t = ((vh - ch) / 2) * a;
      const l = ((vw - cw) / 2) * a;
      const clip = "inset(" + t + "px " + l + "px " + t + "px " + l + "px round " + 18 * a + "px)";
      photo.style.clipPath = clip;
      photo.style.webkitClipPath = clip;
      photo.style.filter = "brightness(" + (1 - 0.3 * a) + ") saturate(" + (1 - 0.35 * a) + ")";
      photo.style.setProperty("--shade", 1 - a);

      const c = clamp(p / 0.12);
      caption.style.opacity = 1 - c;
      caption.style.transform = "translateY(" + -40 * c + "px)";

      marquee.style.opacity = clamp((p - 0.08) / 0.2);
      mq1.style.transform = "translateX(" + -p * vw * 0.5 + "px)";
      mq2.style.transform = "translateX(" + p * vw * 0.5 + "px)";

      const draw = clamp((p - 0.3) / 0.3);
      path.style.strokeDashoffset = len * (1 - draw);
      path.style.opacity = draw > 0 ? 1 : 0;
      const fill = clamp((p - 0.5) / 0.12);
      path.style.fillOpacity = fill;

      if (fill >= 1 && !sparkled) {
        sparkled = true;
        sparkles(30);
      }
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", function () { update.done = false; onScroll(); });
    update();
  }

  function momentos() {
    // Acepta la lista nueva ({src, w, h}) y la vieja (solo rutas).
    const list = (typeof MOMENTOS !== "undefined" && MOMENTOS) || [];
    return list.map(function (m) { return typeof m === "string" ? { src: m } : m; });
  }

  function setupStrip() {
    // Reparte las fotos de MOMENTOS en tres filas y las duplica para que
    // el loop no tenga cortes. Cada foto ya ocupa su lugar antes de cargar
    // (ancho según su forma) y se cargan todas juntas, sin "lazy", cuando la
    // sección se acerca: con lazy, el navegador a veces no cargaba las que
    // estaban corridas fuera de la pantalla y quedaban filas vacías.
    const list = momentos();
    const section = document.querySelector(".strip-section");
    const rows = [1, 2, 3].map(function (n) { return document.getElementById("strip-" + n); });
    const groups = [[], [], []];
    list.forEach(function (m, i) { groups[list.length < 9 ? 0 : i % 3].push(m); });
    if (!groups[1].length) groups[1] = groups[0].slice().reverse();
    if (!groups[2].length) groups[2] = groups[0].slice(1).concat(groups[0].slice(0, 1));
    const imgs = [];
    rows.forEach(function (track, r) {
      let items = groups[r];
      if (!track || !items.length) return;
      while (items.length < 5) items = items.concat(groups[r]);
      [false, true].forEach(function (copy) {
        items.forEach(function (m) {
          const img = document.createElement("img");
          img.className = "photo strip-img";
          img.alt = "";
          img.decoding = "async";
          if (m.w && m.h) img.style.aspectRatio = m.w + " / " + m.h;
          if (copy) img.setAttribute("aria-hidden", "true");
          img.dataset.full = m.src;
          img.addEventListener("error", function () { img.remove(); }, { once: true });
          track.appendChild(img);
          imgs.push(img);
        });
      });
      track.style.animationDuration = items.length * 4.5 + "s";
    });
    const load = function () { imgs.forEach(function (img) { if (!img.src) img.src = img.dataset.full; }); };
    if (!section || !("IntersectionObserver" in window)) return load();
    const io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { io.disconnect(); load(); }
    }, { rootMargin: "1500px 0px" });
    io.observe(section);
    // Igual se precargan cuando la página terminó de cargar lo principal.
    window.addEventListener("load", function () { setTimeout(load, 1500); });
  }

  // Fondo de "¿Me acompañás?": fotos al azar de la sección Momentos
  // (cambian cada vez que se abre la invitación).
  function setupRsvpPhotos() {
    const box = document.getElementById("slideshow");
    const list = momentos().map(function (m) { return m.src; });
    for (let i = list.length - 1; i > 0; i--) {
      const k = Math.floor(Math.random() * (i + 1));
      const t = list[i]; list[i] = list[k]; list[k] = t;
    }
    list.slice(0, 6).forEach(function (src) {
      const img = document.createElement("img");
      img.className = "photo";
      img.dataset.src = src;
      img.alt = "";
      box.appendChild(img);
    });
  }

  function setupSlideshow() {
    const box = document.getElementById("slideshow");
    let i = 0;
    const show = function () {
      const items = box.children;
      Array.from(items).forEach(function (el, k) { el.classList.toggle("active", k === i); });
      i = (i + 1) % items.length;
    };
    show();
    setInterval(show, 4500);
  }

  function setupReveal() {
    const els = document.querySelectorAll(".reveal, .slide-in");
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
    setupStrip();
    setupRsvpPhotos();
    setupImages();
    setupLinks();
    setupDressArt();
    setupDressCode();
    setupGift();
    updateCountdown();
    setInterval(updateCountdown, 1000);
    document.querySelectorAll(".stars").forEach(function (box) { makeStars(box, 45); });
    setupIntro();
    setupSlideshow();
    setupReveal();
  });
})();
