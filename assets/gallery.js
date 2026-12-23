// Screenshot gallery and language menu for all languages. Each page sets
// window.GALLERY before loading this file: its image folder (base), its screenshot sets, and the gallery's own texts.
// Icons, device frames, and layout are original to this site; it loads no external fonts, scripts, or styles.
(() => {
  const { base, sets: SHOTS, text: T } = window.GALLERY;

  const viewer = document.getElementById("viewer");
  const device = document.getElementById("device");
  const shot = document.getElementById("shot");
  const thumbs = document.getElementById("thumbs");
  const prev = document.getElementById("prev");
  const next = document.getElementById("next");
  const tabs = [...document.querySelectorAll('.switch [role="tab"]')];
  let key = "iphone", index = 0;
  const src = (set, file, dir = "") => `${base}${dir}/${set.dir}-${file}.jpg`;
  // Disable a step button at either end; if it had focus, hand focus to its partner so it isn't lost.
  function setEnds(back, forward, i, count) {
    for (const [b, off, other] of [[back, i === 0, forward], [forward, i === count - 1, back]]) {
      if (off && document.activeElement === b) other.focus();
      b.disabled = off;
    }
  }

  // Shareable links: #duo or #ipad opens that set, #ipad-3 a given shot (#iphone works too).
  // The number is the one in the image name (03-week is 3), so links keep working when shots are added or reordered.
  // Without such a hash the page opens as usual; browsing the gallery keeps the hash current.
  const HASH = /^#(iphone|duo|ipad)(?:-(\d+))?$/;
  let linking = false;
  const shotNumber = shot => parseInt(shot[0], 10);
  const shotHash = () => index ? `#${key}-${shotNumber(SHOTS[key].shots[index])}` : `#${key}`;
  function syncHash() {
    if (!linking) return;
    const h = shotHash();
    if (location.hash !== h) history.replaceState(null, "", h);
  }
  // The language links keep the visitor's place: a section link (#faq) they followed, else the
  // gallery shot they browsed to or opened from a link. The other page has the same IDs.
  const SECTION = /^#[a-z][\w-]*$/;
  function languageHash() {
    const h = location.hash;
    if (h && !HASH.test(h) && SECTION.test(h) && document.getElementById(h.slice(1))) return h;
    if (linking) return shotHash();
    return HASH.test(h) ? h : "";
  }
  function syncLanguageLinks() {
    for (const a of document.querySelectorAll('.lang a:not([aria-current])')) a.hash = languageHash();
  }

  const shotChanged = []; // callbacks run whenever the shown shot changes
  function show(i) {
    for (const f of shotChanged) f();
    const set = SHOTS[key];
    index = Math.max(0, Math.min(set.shots.length - 1, i));
    syncHash();
    syncLanguageLinks();
    const [file, frame, title, sub, desc] = set.shots[index];
    device.className = "device " + frame;
    shot.src = src(set, file);
    shot.alt = T.alt(set.label, title, sub, desc);
    document.getElementById("zoom").setAttribute("aria-label", T.zoom(shot.alt));
    document.getElementById("cap-title").textContent = title;
    document.getElementById("cap-sub").textContent = sub;
    document.getElementById("cap-count").textContent = T.count(index + 1, set.shots.length);
    [...thumbs.children].forEach((t, j) => t.setAttribute("aria-current", j === index));
    setEnds(prev, next, index, set.shots.length);
    // Warm the neighbors so stepping feels instant.
    for (const j of [index - 1, index + 1]) if (set.shots[j]) new Image().src = src(set, set.shots[j][0]);
  }
  function selectSet(tab, focus) {
    key = tab.id.slice(4);
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
    }
    if (focus) tab.focus();
    const set = SHOTS[key];
    viewer.dataset.set = key;
    viewer.setAttribute("aria-labelledby", tab.id);
    thumbs.innerHTML = "";
    set.shots.forEach(([file, frame, title], j) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "thumb";
      b.setAttribute("aria-label", T.thumb(j + 1, title));
      b.innerHTML = `<img class="${frame}" src="${src(set, file, "/thumbs")}" alt="" loading="lazy" decoding="async">`;
      b.addEventListener("click", () => show(j));
      thumbs.append(b);
    });
    show(0);
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => selectSet(tab));
    tab.addEventListener("keydown", e => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (d) { e.preventDefault(); selectSet(tabs[(i + d + tabs.length) % tabs.length], true); }
    });
  });
  // Zoom: the full-size screenshot in a modal dialog (Esc, the close button, or a click outside closes it).
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  let lightboxRequest = 0;
  function syncLightbox() {
    const request = ++lightboxRequest;
    const set = SHOTS[key];
    const [file, frame, title] = set.shots[index];
    document.getElementById("lb-device").className = "device " + frame;
    // Show the gallery image at once, then swap in the full-resolution copy when it arrives.
    lbImg.src = src(set, file);
    const full = src(set, file, "/full");
    const hi = new Image();
    hi.onload = () => { if (lightbox.open && request === lightboxRequest) lbImg.src = full; };
    hi.src = full;
    lbImg.alt = shot.alt;
    document.getElementById("lb-caption").textContent = `${title} (${T.count(index + 1, set.shots.length)})`;
    setEnds(document.getElementById("lb-prev"), document.getElementById("lb-next"), index, set.shots.length);
  }
  document.getElementById("zoom").addEventListener("click", () => { syncLightbox(); lightbox.showModal(); });
  document.getElementById("lb-close").addEventListener("click", () => lightbox.close());
  document.getElementById("lb-prev").addEventListener("click", () => { show(index - 1); syncLightbox(); });
  document.getElementById("lb-next").addEventListener("click", () => { show(index + 1); syncLightbox(); });
  document.getElementById("lb-device").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", e => { if (e.target === lightbox) lightbox.close(); });
  lightbox.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") { show(index - 1); syncLightbox(); }
    if (e.key === "ArrowRight") { show(index + 1); syncLightbox(); }
  });

  // Swipe (touch and pen): a sideways drag on `area` moves `target` with the finger, and a long
  // enough one steps to the neighbor. Vertical drags stay page scrolls (touch-action: pan-y in CSS).
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  function swipe(area, target, step) {
    // If anything else (keys, buttons, a link) changes the shot mid-drag, the drag is dropped
    // rather than applied to the new one, even if the visitor comes back to the same shot.
    let id = null, x0 = 0, y0 = 0, dx = 0, sideways = null, dropped = false, swallowUntil = -1;
    let stepping = false; // true while the swipe's own step runs
    const ghosts = new Set(); // copies of old frames still sliding out
    const can = d => index + d >= 0 && index + d < SHOTS[key].shots.length;
    // At either end the shot resists, so the visitor sees there is nothing further.
    const offset = mx => can(mx < 0 ? 1 : -1) ? mx : mx / 4;
    const stop = () => { for (const a of target.getAnimations()) a.cancel(); };
    const settle = from => {
      stop();
      target.style.transform = "";
      if (!still.matches && from) target.animate(
        [{ transform: `translateX(${from}px)`, opacity: Math.abs(from) > 30 ? .4 : 1 }, { transform: "none", opacity: 1 }],
        { duration: 220, easing: "ease-out" });
    };
    // A swipe past the threshold steps at once, so the caption, link, and full-screen view are
    // never behind. A copy of the old frame carries on the way the finger moved and fades out,
    // while the new shot slides in from the other side.
    function turn(d) {
      linking = true;
      // Place the copy within the frame's parent (positioned in CSS), so it scrolls and zooms with it.
      const from = dx, parent = target.parentNode, r = target.getBoundingClientRect(), p = parent.getBoundingClientRect();
      const ghost = still.matches ? null : target.cloneNode(true);
      stop();
      target.style.transform = "";
      stepping = true;
      try { step(d); } finally { stepping = false; }
      if (!ghost) return;
      for (const el of [ghost, ...ghost.querySelectorAll("[id]")]) el.removeAttribute("id");
      ghost.setAttribute("aria-hidden", "true");
      ghost.style.cssText = `position: absolute; left: ${r.left - p.left - parent.clientLeft - from}px; ` +
        `top: ${r.top - p.top - parent.clientTop}px; margin: 0; pointer-events: none;`;
      parent.append(ghost);
      ghosts.add(ghost);
      const w = Math.min(target.offsetWidth * .6, 220);
      ghost.animate(
        [{ transform: `translateX(${from}px)`, opacity: 1 }, { transform: `translateX(${from - d * w}px)`, opacity: 0 }],
        { duration: 200, easing: "ease-in", fill: "forwards" }
      ).finished.finally(() => { ghost.remove(); ghosts.delete(ghost); }).catch(() => {});
      target.animate(
        [{ transform: `translateX(${d * w}px)`, opacity: 0 }, { transform: "none", opacity: 1 }],
        { duration: 280, delay: 90, easing: "cubic-bezier(.2, .8, .2, 1)", fill: "backwards" });
    }
    area.addEventListener("pointerdown", e => {
      swallowUntil = -1; // a new press is a new gesture, whatever the input
      if (e.pointerType === "mouse" || id !== null) return;
      stop();
      id = e.pointerId; x0 = e.clientX; y0 = e.clientY; dx = 0; sideways = null; dropped = false;
    });
    area.addEventListener("pointermove", e => {
      if (e.pointerId !== id || sideways === false) return;
      const mx = e.clientX - x0, my = e.clientY - y0;
      if (sideways === null) {
        if (Math.hypot(mx, my) <= 8) return;
        sideways = Math.abs(mx) > Math.abs(my);
        if (!sideways) return;
        // Keep the release coming here even if a pen leaves the area.
        try { area.setPointerCapture(id); } catch {}
      }
      if (dropped) return;
      dx = offset(mx);
      target.style.transform = `translateX(${dx}px)`;
    });
    const end = e => {
      if (e.pointerId !== id) return;
      id = null;
      if (!sideways) return;
      if (e.type === "pointercancel") return settle(dx);
      // The browser may follow a swipe with a click; swallow that one click only.
      swallowUntil = e.timeStamp + 500;
      // Judge by where the finger lifted, not the last move.
      dx = offset(e.clientX - x0);
      const d = dx < 0 ? 1 : -1;
      if (!dropped && Math.abs(dx) > 50 && can(d)) turn(d);
      else settle(dropped ? 0 : dx);
    };
    // Any other change of shot (keys, buttons, a link) drops a drag in progress and ends a
    // swipe's slide at once, so the new shot shows plainly. The swipe's own step is exempt.
    shotChanged.push(() => {
      if (stepping) return;
      if (id !== null && !dropped) dropped = true;
      for (const g of ghosts) g.remove();
      ghosts.clear();
      settle(0);
    });
    area.addEventListener("pointerup", end);
    area.addEventListener("pointercancel", end);
    // A swipe is not a tap: don't let it open (or close) the full-screen view. Keyboard clicks
    // (detail 0) always go through.
    area.addEventListener("click", e => {
      if (e.detail === 0 || e.timeStamp > swallowUntil) return;
      swallowUntil = -1;
      e.stopPropagation(); e.preventDefault();
    }, true);
  }
  swipe(document.querySelector(".stage"), device, d => show(index + d));
  swipe(lightbox, document.getElementById("lb-device"), d => { show(index + d); syncLightbox(); });

  prev.addEventListener("click", () => show(index - 1));
  next.addEventListener("click", () => show(index + 1));
  viewer.addEventListener("keydown", e => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    // From a focused thumbnail, step from that thumbnail rather than from the shown shot.
    const from = [...thumbs.children].indexOf(document.activeElement);
    show((from >= 0 ? from : index) + d);
    if (from >= 0) thumbs.children[index].focus();
  });
  // Open the set (and shot) a shared link names; the page itself stays where it is.
  function openFromHash() {
    const m = HASH.exec(location.hash);
    syncLanguageLinks();
    if (!m) return false;
    linking = false;
    selectSet(document.getElementById("tab-" + m[1]));
    if (m[2]) {
      const i = SHOTS[key].shots.findIndex(s => shotNumber(s) === Number(m[2]));
      show(i >= 0 ? i : Number(m[2]) - 1);
    }
    if (lightbox.open) syncLightbox();
    return true;
  }
  if (!openFromHash()) selectSet(tabs[0]);
  window.addEventListener("hashchange", openFromHash);

  // A link to a question (#export) opens its answer, also in browsers that don't expand <details> themselves.
  function openQuestion(hash) {
    const question = document.getElementById(hash.slice(1))?.closest("details");
    if (question) question.open = true;
  }
  openQuestion(location.hash);
  window.addEventListener("hashchange", () => openQuestion(location.hash));
  // Following a link to the question already in the address bar fires no hashchange, so open it here too.
  document.addEventListener("click", e => {
    // A modified click opens the link in a new tab or window, so this page stays as it is.
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest?.('a[href^="#"]');
    if (a) openQuestion(a.hash);
  });

  // Language menu: close it on a click outside or on Escape (focus returns to its button).
  const menu = document.querySelector(".lang");
  if (menu) {
    document.addEventListener("click", e => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
    // On the whole page, so Escape still closes it after Tab has moved focus out of the menu.
    document.addEventListener("keydown", e => {
      if (e.key !== "Escape" || !menu.open) return;
      const inside = menu.contains(document.activeElement);
      menu.open = false;
      if (inside) menu.querySelector("summary").focus();
    });
  }
  // Only a visitor's own gallery choices write the hash, never the initial load.
  for (const el of [...tabs, viewer, lightbox])
    for (const type of ["click", "keydown"]) el.addEventListener(type, () => { linking = true; }, true);
})();
