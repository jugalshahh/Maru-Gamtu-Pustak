/* =========================================================
   Maru Gamtu Pustak — site behaviour
   ========================================================= */
(function () {
  const D = window.MGP, S = D.site;
  const GU = window.MGP_GU || {};
  const qs = (s, el = document) => el.querySelector(s);
  const qsa = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- Language ---------- */
  const urlLang = new URLSearchParams(location.search).get("lang");
  let lang = urlLang || safeGet("mgp-lang") || "en";
  function safeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  const t = (en, gu) => (lang === "gu" ? gu : en);
  const L = (obj) => (obj ? obj[lang] || obj.en : "");

  /* ---------- Header & footer (shared on every page) ---------- */
  const page = document.body.dataset.page || "home";
  const NAV = [
    ["home", "index.html", "Home", "હોમ"],
    ["about", "about.html", "About", "કાર્યક્રમ વિશે"],
    ["rules", "rules.html", "Rules & Logistics", "નિયમો અને વ્યવસ્થા"],
    ["experiences", "experiences.html", "Experiences", "અનુભવો"],
    ["contact", "contact.html", "Contact & FAQ", "સંપર્ક અને પ્રશ્નો"]
  ];

  function renderHeader() {
    const el = qs("#site-header"); if (!el) return;
    el.className = "site-header";
    el.innerHTML = `
      <div class="container nav">
        <a class="brand" href="index.html" aria-label="Maru Gamtu Pustak home">
          <img src="assets/img/logo.png" alt="Vidhyabharati Foundation logo">
          <span><b>${t("Maru Gamtu Pustak", "મારું ગમતું પુસ્તક")}</b><small>${t("Children's Book Talk · Vidhyabharati Foundation", "બાળ વાર્તાલાપ · વિદ્યાભારતી ફાઉન્ડેશન")}</small></span>
        </a>
        <ul class="nav-links" id="navlinks">
          ${NAV.map(n => `<li><a href="${n[1]}" ${page === n[0] ? 'aria-current="page"' : ""}>${t(n[2], n[3])}</a></li>`).join("")}
        </ul>
        <div class="lang-toggle" role="group" aria-label="Language">
          <button type="button" data-lang="en" aria-pressed="${lang === "en"}">EN</button>
          <button type="button" data-lang="gu" aria-pressed="${lang === "gu"}">ગુજ</button>
        </div>
        <a class="btn btn-primary btn-sm nav-cta" href="participate.html">${t("Participate", "ભાગ લો")} →</a>
        <button class="menu-btn" aria-label="Menu" aria-expanded="false" aria-controls="navlinks">☰</button>
      </div>`;
    qs(".menu-btn", el).onclick = (e) => {
      const ul = qs("#navlinks"); ul.classList.toggle("open");
      e.currentTarget.setAttribute("aria-expanded", ul.classList.contains("open"));
    };
    qsa(".lang-toggle button", el).forEach(b => b.onclick = () => setLang(b.dataset.lang));
  }

  function renderFooter() {
    const el = qs("#site-footer"); if (!el) return;
    el.className = "site-footer";
    el.innerHTML = `
      <div class="container">
        <div class="foot-grid">
          <div>
            <div class="foot-brand"><img src="assets/img/logo.png" alt=""><div><b style="color:#fff">${t("Maru Gamtu Pustak", "મારું ગમતું પુસ્તક")}</b><br><span class="small">${t("A Vanchan-Vimarsh Abhiyan initiative", "વાંચન-વિમર્શ અભિયાનની પહેલ")}</span></div></div>
            <p class="small">${t("A monthly stage where students of Grades 6–12 talk about the book they love. Organised by Vidhyabharati Foundation, Ahmedabad — working for children's education since 2005.", "ધો. 6 થી 12ના વિદ્યાર્થીઓ પોતાના ગમતા પુસ્તક વિશે વાત કરે તેવો માસિક મંચ. આયોજક: વિદ્યાભારતી ફાઉન્ડેશન, અમદાવાદ — 2005થી બાળકોના શિક્ષણ માટે કાર્યરત.")}</p>
          </div>
          <div><h4>${t("Explore", "જુઓ")}</h4><ul>${NAV.map(n => `<li><a href="${n[1]}">${t(n[2], n[3])}</a></li>`).join("")}<li><a href="participate.html">${t("Participate", "ભાગ લો")}</a></li></ul></div>
          <div><h4>${t("Foundation", "ફાઉન્ડેશન")}</h4><ul>
            <li><a href="${S.website}" target="_blank" rel="noopener">vidhyabharati.org ↗</a></li>
            <li><a href="${S.programPage}" target="_blank" rel="noopener">${t("Programme page", "કાર્યક્રમ પેજ")} ↗</a></li>
            <li><a href="${S.volunteer}" target="_blank" rel="noopener">${t("Volunteer", "સ્વયંસેવક બનો")} ↗</a></li>
            <li><a href="${S.donate}" target="_blank" rel="noopener">${t("Donate", "દાન કરો")} ↗</a></li></ul></div>
          <div><h4>${t("Get in touch", "સંપર્ક")}</h4><ul>
            <li>📞 <a href="tel:${S.phoneRaw}">${S.phone}</a></li>
            <li>✉️ <a href="mailto:${S.email}">${S.email}</a></li>
            <li class="small">📍 ${t(S.address, S.addressGu)}</li>
            <li class="socials" style="margin-top:12px">
              <a href="${S.youtube}" target="_blank" rel="noopener">YouTube</a> ·
              <a href="${S.instagram}" target="_blank" rel="noopener">Instagram</a> ·
              <a href="${S.facebook}" target="_blank" rel="noopener">Facebook</a> ·
              <a href="${S.linkedin}" target="_blank" rel="noopener">LinkedIn</a></li></ul></div>
        </div>
        <div class="foot-bottom"><span>© ${new Date().getFullYear()} Vidhyabharati Foundation, Ahmedabad</span><span>${t("Made with love for young readers", "નાના વાચકો માટે પ્રેમથી બનાવેલ")} 📚</span></div>
      </div>`;
    // floating buttons
    if (page !== "participate" && !qs(".fab")) {
      const a = document.createElement("a"); a.className = "btn btn-primary fab"; a.href = "participate.html";
      a.textContent = t("Participate →", "ભાગ લો →"); document.body.appendChild(a);
    }
    if (!qs(".wa")) {
      const w = document.createElement("a"); w.className = "wa"; w.target = "_blank"; w.rel = "noopener";
      w.href = `https://wa.me/${S.whatsapp}?text=${encodeURIComponent("Hello, I would like to know more about the Maru Gamtu Pustak programme.")}`;
      w.setAttribute("aria-label", "WhatsApp the foundation"); w.innerHTML = "💬"; document.body.appendChild(w);
    }
  }

  /* ---------- Static text translation ---------- */
  function applyI18n() {
    document.documentElement.lang = lang;
    qsa("[data-i18n]").forEach(el => {
      const k = el.dataset.i18n;
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      el.innerHTML = lang === "gu" && GU[k] ? GU[k] : el.dataset.en;
    });
    const tk = document.body.dataset.title;
    if (tk) document.title = lang === "gu" && GU[tk] ? GU[tk] : document.body.dataset.titleEn || document.title;
  }

  function setLang(l) {
    lang = l; safeSet("mgp-lang", l);
    renderAll();
  }

  /* ---------- Sessions: first Sunday of every month, 10:00 IST ---------- */
  function firstSunday(y, m) {
    const dow = new Date(Date.UTC(y, m, 1)).getUTCDay();
    const day = 1 + ((7 - dow) % 7);
    return new Date(Date.UTC(y, m, day, 4, 30)); // 10:00 IST = 04:30 UTC
  }
  function upcoming(n) {
    const now = new Date(), out = [];
    let y = now.getUTCFullYear(), m = now.getUTCMonth();
    while (out.length < n) {
      const d = firstSunday(y, m);
      if (d.getTime() + 2 * 3600e3 > now.getTime()) out.push(d);
      m++; if (m > 11) { m = 0; y++; }
    }
    return out;
  }
  const fmtDate = (d, opts) => d.toLocaleDateString(lang === "gu" ? "gu-IN" : "en-IN",
    Object.assign({ weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" }, opts || {}));

  let cdTimer;
  function renderCountdown() {
    const box = qs("[data-countdown]"); const dateEl = qs("[data-next-date]");
    const next = upcoming(1)[0];
    qsa("[data-next-date]").forEach(e => e.textContent = fmtDate(next) + t(", 10:00 a.m.", ", સવારે 10:00"));
    qsa("[data-upcoming]").forEach(ul => {
      ul.innerHTML = upcoming(+ul.dataset.upcoming || 3).map((d, i) =>
        `<li><b>${fmtDate(d)}</b> ${t("· 10:00 a.m. · Reporting 9:30 a.m.", "· સવારે 10:00 · હાજરી 9:30")}${i === 0 ? ` <span class="tag s">${t("Next", "આગામી")}</span>` : ""}</li>`).join("");
    });
    if (!box) return;
    clearInterval(cdTimer);
    const lab = [t("Days", "દિવસ"), t("Hours", "કલાક"), t("Mins", "મિનિટ"), t("Secs", "સેકન્ડ")];
    const tick = () => {
      let s = Math.max(0, Math.floor((next - new Date()) / 1000));
      const v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
      box.innerHTML = v.map((x, i) => `<div><b>${String(x).padStart(2, "0")}</b><small>${lab[i]}</small></div>`).join("");
    };
    tick(); cdTimer = setInterval(tick, 1000);
  }

  function downloadICS() {
    const d = upcoming(1)[0];
    const p = (x) => String(x).padStart(2, "0");
    const f = (dt) => `${dt.getUTCFullYear()}${p(dt.getUTCMonth() + 1)}${p(dt.getUTCDate())}T${p(dt.getUTCHours())}${p(dt.getUTCMinutes())}00Z`;
    const end = new Date(d.getTime() + 2 * 3600e3);
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Vidhyabharati Foundation//MGP//EN", "BEGIN:VEVENT",
      `UID:mgp-${f(d)}@vidhyabharati.org`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(d)}`, `DTEND:${f(end)}`,
      "SUMMARY:Maru Gamtu Pustak – Children's Book Talk", `LOCATION:${S.venue.replace(/,/g, "\\,")}`,
      "DESCRIPTION:Monthly book talk by students (Grades 6–12). Selected speakers report 30 minutes early. Venue is confirmed to selected students by phone.",
      "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "maru-gamtu-pustak-next-session.ics"; a.click();
  }

  /* ---------- Talks ---------- */
  const GENRES = {
    all: ["All", "બધાં"], stories: ["Stories & fables", "વાર્તાઓ"], novel: ["Novels", "નવલકથા"],
    mythology: ["Mythology", "પૌરાણિક"], philosophy: ["Spiritual & philosophy", "અધ્યાત્મ અને દર્શન"]
  };
  const sessionLabel = (d) => new Date(d + "T10:00:00+05:30").toLocaleDateString(lang === "gu" ? "gu-IN" : "en-IN", { day: "numeric", month: "short", year: "numeric" });

  function talkCard(x) {
    return `<article class="talk reveal" data-genre="${x.genre}">
      <button class="thumb" data-video="${x.id}" aria-label="${t("Play talk by", "વિડિયો જુઓ:")} ${L(x.name)}">
        <img src="assets/img/talks/${x.id}.jpg" alt="${L(x.name)} ${t("speaking about", "—")} ${L(x.book)}" loading="lazy">
        <span class="play"><span>▶</span></span><span class="dur">${x.dur}</span>
      </button>
      <div class="body">
        <div class="tags"><span class="tag">${t(GENRES[x.genre][0], GENRES[x.genre][1])}</span><span class="tag s">${sessionLabel(x.date)}</span>${x.featured ? `<span class="tag c">${t("Most watched", "સૌથી વધુ જોવાયેલ")}</span>` : ""}</div>
        <div class="who"><b>${L(x.name)}</b>${L(x.school) ? " · " + L(x.school) : ""}</div>
        <h3>${L(x.book)}</h3>
        <div class="author">${t("by", "લેખક:")} ${L(x.author)}</div>
        <p class="gist">${L(x.gist)}</p>
        <div class="lesson"><b>${t("Takeaway:", "શીખ:")}</b> ${L(x.lesson)}</div>
      </div></article>`;
  }

  function renderTalks() {
    qsa("[data-talks]").forEach(el => {
      const mode = el.dataset.talks;
      let list = D.talks.slice();
      if (mode === "home") list = list.filter(x => ["lek6yJwVV2k", "F7J5GW55faU", "bHTMbO0ytq4"].includes(x.id));
      el.innerHTML = list.map(talkCard).join("");
    });
    const f = qs("[data-filters]");
    if (f) {
      f.innerHTML = Object.keys(GENRES).map((g, i) => `<button type="button" data-g="${g}" aria-pressed="${i === 0}">${t(GENRES[g][0], GENRES[g][1])}</button>`).join("");
      qsa("button", f).forEach(b => b.onclick = () => {
        qsa("button", f).forEach(x => x.setAttribute("aria-pressed", x === b));
        qsa('[data-talks="all"] .talk').forEach(c => c.style.display = (b.dataset.g === "all" || c.dataset.genre === b.dataset.g) ? "" : "none");
      });
    }
    const shelf = qs("[data-shelf]");
    if (shelf) {
      const h = [230, 205, 245, 215, 190, 235, 200, 225];
      shelf.innerHTML = D.talks.map((x, i) => `<button class="spine" style="background:${x.color};height:${h[i % h.length]}px" data-video="${x.id}" title="${L(x.book)} — ${L(x.name)}">${L(x.book).split(" (")[0]}<small>${L(x.name)}</small></button>`).join("");
    }
    const g = qs("[data-guests]");
    if (g) g.innerHTML = D.guests.map(x => `<article class="card guest reveal"><div class="badge">${x.initials}</div><div>
        <h3>${L(x.title)}</h3><div class="author" style="color:var(--teal);margin-bottom:8px">${L(x.who)} · ${x.dur}</div>
        <p class="muted small">${L(x.gist)}</p>
        <button class="btn btn-ghost btn-sm" data-video="${x.id}">▶ ${t("Watch the talk", "વક્તવ્ય જુઓ")}</button></div></article>`).join("");
    const fl = qs("[data-films]");
    if (fl) fl.innerHTML = D.films.map(x => `<li style="margin-bottom:10px"><a href="https://www.youtube.com/watch?v=${x.id}" data-video="${x.id}">▶ ${L(x.title)}</a> <span class="muted small">(${x.dur})</span></li>`).join("");
    qsa("[data-talk-count]").forEach(e => e.textContent = D.talks.length);
  }

  /* ---------- Video modal ---------- */
  function setupModal() {
    let m = qs("#video-modal");
    if (!m) {
      m = document.createElement("div"); m.id = "video-modal"; m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true");
      m.innerHTML = `<div class="modal-box"><button class="modal-close">✕ ${t("Close", "બંધ કરો")}</button><iframe title="Video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`;
      document.body.appendChild(m);
      const close = () => { m.classList.remove("open"); qs("iframe", m).src = ""; };
      m.addEventListener("click", e => { if (e.target === m || e.target.classList.contains("modal-close")) close(); });
      document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
    }
    document.addEventListener("click", e => {
      const b = e.target.closest("[data-video]"); if (!b) return;
      e.preventDefault();
      qs("iframe", m).src = `https://www.youtube-nocookie.com/embed/${b.dataset.video}?autoplay=1&rel=0`;
      m.classList.add("open");
    });
  }

  /* ---------- Eligibility check ---------- */
  function setupEligibility() {
    const box = qs("[data-elig]"); if (!box) return;
    const res = qs(".elig-result", box);
    const upd = () => {
      const all = qsa("input", box), on = all.filter(i => i.checked).length;
      if (on === all.length) { res.className = "elig-result ok"; res.innerHTML = t("🎉 You're ready! Fill in the registration form below.", "🎉 તમે તૈયાર છો! નીચેનું રજીસ્ટ્રેશન ફોર્મ ભરો."); }
      else { res.className = "elig-result"; res.innerHTML = t(`${on} of ${all.length} ticked — keep going.`, `${all.length}માંથી ${on} પૂર્ણ — આગળ વધો.`); }
    };
    qsa("input", box).forEach(i => i.onchange = upd); upd();
  }

  /* ---------- Small helpers ---------- */
  function wireCommon() {
    qsa("[data-form-link]").forEach(a => { a.href = S.formUrl; a.target = "_blank"; a.rel = "noopener"; });
    qsa("[data-form-embed]").forEach(f => { if (!f.src) f.src = S.formEmbed; });
    qsa("[data-ics]").forEach(b => b.onclick = downloadICS);
    qsa("[data-share]").forEach(b => b.onclick = async () => {
      const data = { title: "Maru Gamtu Pustak", text: t("Students of Grades 6–12 can speak about their favourite book on stage — register here:", "ધો. 6–12ના વિદ્યાર્થીઓ પોતાના ગમતા પુસ્તક વિશે મંચ પર બોલી શકે છે — અહીં નોંધણી કરો:"), url: location.origin + location.pathname.replace(/[^/]*$/, "participate.html") };
      if (navigator.share) { try { await navigator.share(data); } catch (e) {} }
      else window.open(`https://wa.me/?text=${encodeURIComponent(data.text + " " + data.url)}`, "_blank");
    });
    qsa("[data-print]").forEach(b => b.onclick = () => window.print());
  }

  function setupReveal() {
    const els = qsa(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
    els.forEach(e => io.observe(e));
  }

  function renderAll() {
    renderHeader(); renderFooter(); applyI18n(); renderTalks(); renderCountdown(); setupEligibility(); wireCommon(); setupReveal();
    // refresh floating button text
    const fab = qs(".fab"); if (fab) fab.textContent = t("Participate →", "ભાગ લો →");
  }

  window.addEventListener("scroll", () => { const h = qs(".site-header"); if (h) h.classList.toggle("scrolled", scrollY > 8); }, { passive: true });
  document.addEventListener("DOMContentLoaded", () => { renderAll(); setupModal(); });
})();
