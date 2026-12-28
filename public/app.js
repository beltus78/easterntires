/* GA4: count every WhatsApp click (wa.me / api.whatsapp.com links, and window.trackWhatsApp() for buttons that open WhatsApp from code). Never blocks the click. */
(function(){if(window.__waTrack)return;window.__waTrack=1;window.trackWhatsApp=function(u,t){try{if(typeof window.gtag==='function')window.gtag('event','whatsapp_click',{link_url:String(u||'').split('?')[0],link_text:String(t||'').trim().slice(0,60),page_path:location.pathname,transport_type:'beacon'})}catch(e){}};document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href')||'';if(/wa\.me\/|whatsapp\.com\/|^whatsapp:/i.test(h))window.trackWhatsApp(h,a.innerText||a.getAttribute('aria-label'))},true)})();
/* GA4 lead events: when a form POST to one of these endpoints succeeds, send generate_lead / sign_up. Never blocks or changes the request. */
(function () {
  var MAP = { "/api/quote": ["generate_lead", "quote"], "/api/contact": ["generate_lead", "contact"], "/api/wholesale": ["generate_lead", "wholesale"], "/api/order": ["generate_lead", "order"], "/api/signup": ["sign_up", "account"] };
  var f = window.fetch;
  if (!f || f.__leadEvents) return;
  var w = function (input, init) {
    var p = f.apply(this, arguments);
    try {
      var u = new URL(typeof input === "string" ? input : input.url, location.href);
      var e = MAP[u.pathname];
      var m = ((init && init.method) || (input && input.method) || "GET").toUpperCase();
      if (e && m === "POST" && u.origin === location.origin) {
        p.then(function (r) {
          if (r.ok && typeof window.gtag === "function") window.gtag("event", e[0], e[0] === "sign_up" ? { method: "email" } : { lead_type: e[1] });
        }, function () {});
      }
    } catch (_) {}
    return p;
  };
  w.__leadEvents = true;
  window.fetch = w;
})();
/* Eastern Tires — quote list, filters, quote and contact forms. No dependencies. */
(function () {
  var KEY = "et-quote";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var D = window.__D || {};
  var escH = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };

  function read() {
    try { var v = JSON.parse(localStorage.getItem(KEY) || "{}"); var o = {}; if (v && typeof v === "object" && !Array.isArray(v)) for (var k in v) { var q = Math.floor(+v[k]); if (q > 0) o[k] = Math.min(q, 20000); } return o; } catch (e) { return {}; }
  }
  function write(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} count(); }
  function count() { var n = Object.keys(read()).length; $$("[data-qcount]").forEach(function (b) { b.textContent = n || ""; }); }
  count();

  var toastEl;
  function toast(html) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast"; toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl); }
    toastEl.innerHTML = html; toastEl.classList.add("on");
    clearTimeout(toastEl._t); toastEl._t = setTimeout(function () { toastEl.classList.remove("on"); }, 3800);
  }

  document.addEventListener("click", function (e) {
    var t = e.target;
    var b = t.closest && t.closest("[data-add]");
    if (b) {
      var slug = b.getAttribute("data-add"), o = read(), q = 20;
      if (b.hasAttribute("data-withqty")) { var qi = $("[data-qty]"); q = Math.max(1, Math.min(20000, Math.floor(+(qi && qi.value) || 1))); }
      o[slug] = Math.min(20000, (o[slug] || 0) + q); write(o);
      b.classList.add("done"); var old = b.textContent; b.textContent = "Added ✓"; setTimeout(function () { b.classList.remove("done"); b.textContent = old; }, 1600);
      toast('Added to your quote list. <a href="/quote">Request quote →</a>');
      renderList();
      return;
    }
    var qb = t.closest && t.closest("button[data-q]");
    if (qb) {
      var inp = qb.parentNode.querySelector("input");
      var min = +inp.min || 0, max = +inp.max || 20000;
      inp.value = Math.max(min, Math.min(max, (Math.floor(+inp.value) || 0) + (+qb.getAttribute("data-q"))));
      inp.dispatchEvent(new Event("input", { bubbles: true }));
      return;
    }
    var rm = t.closest && t.closest("[data-rm]");
    if (rm) { var o2 = read(); delete o2[rm.getAttribute("data-rm")]; write(o2); renderList(); return; }
    var qc = t.closest && t.closest("[data-quote-cta][data-tire]");
    if (qc) { var qn = $("[data-qty]"); if (qn) { var n0 = Math.floor(+qn.value); if (n0 > 0) qc.setAttribute("href", "/quote?tire=" + encodeURIComponent(qc.getAttribute("data-tire")) + "&qty=" + Math.min(20000, n0)); } return; }
    var bur = t.closest && t.closest("[data-burger]");
    if (bur) { var open = document.body.classList.toggle("nav-open"); bur.setAttribute("aria-expanded", open ? "true" : "false"); }
  });

  // ---------- listing filters ----------
  var f = $("[data-filters]"), list = $("[data-list]");
  if (f && list) {
    var cards = $$("[data-p]", list), out = $("[data-count-out]", f), empty = $("[data-empty]");
    var norm = function (s) { return s.toLowerCase().replace(/[\s.\/-]/g, ""); };
    var apply = function () {
      var q = norm(f.elements.q.value || ""), cond = f.elements.cond.value;
      var n = 0;
      cards.forEach(function (c) { var ok = (!q || norm(c.dataset.q).indexOf(q) >= 0) && (!cond || c.dataset.cond === cond); c.hidden = !ok; if (ok) n++; });
      out.textContent = n + (n === 1 ? " tire" : " tires");
      if (empty) empty.hidden = n > 0;
    };
    f.addEventListener("input", apply); f.addEventListener("change", apply); apply();
  }

  // ---------- quote list ----------
  var ql = $("[data-qlist]");
  function renderList() {
    if (!ql) return;
    var o = read(), T = D.tires || {}, keys = Object.keys(o).filter(function (k) { return T[k]; });
    var emptyMsg = $("[data-qempty]", ql);
    $$(".qrow", ql).forEach(function (r) { r.remove(); });
    if (emptyMsg) emptyMsg.hidden = keys.length > 0;
    var star = $("[data-otherreq]"); if (star) star.hidden = keys.length > 0;
    keys.forEach(function (k) {
      var t = T[k], row = document.createElement("div"); row.className = "qrow";
      row.innerHTML = '<img src="' + t.i + '" alt="" width="64" height="48"><span><b>' + escH(t.n) + "</b><small>" + escH(t.s) + " · " + escH(t.c) + '</small></span><span class="qty"><button type="button" data-q="-10" aria-label="Less">−</button><input type="number" min="1" max="20000" value="' + o[k] + '" data-slug="' + k + '" aria-label="Tires"><button type="button" data-q="10" aria-label="More">+</button></span><button type="button" class="rm" data-rm="' + k + '" aria-label="Remove">×</button>';
      ql.appendChild(row);
    });
  }
  // ---------- quote form pre-fill from links like /quote?tire=<slug>&qty=40, ?need=Truck%20tires, ?state=TX&city=Chicago ----------
  var qform = $("[data-quote]");
  if (qform && location.search) {
    try {
      var sp = new URLSearchParams(location.search), T0 = D.tires || {};
      var pt = sp.get("tire"), pq = Math.floor(+sp.get("qty")) || 20;
      if (pt && T0[pt]) { var o0 = read(); if (!o0[pt]) { o0[pt] = Math.max(1, Math.min(20000, pq)); write(o0); } }
      var need = (sp.get("need") || "").replace(/[\u0000-\u001f<>]/g, "").slice(0, 120).trim();
      if (need && qform.elements.other && !qform.elements.other.value) qform.elements.other.value = need + ": ";
      var st = (sp.get("state") || "").toUpperCase(), sel = qform.elements.state;
      if (st && sel && $$("option", sel).some(function (op) { return op.value === st; })) sel.value = st;
      var city = (sp.get("city") || "").replace(/[\u0000-\u001f<>]/g, "").slice(0, 120).trim();
      if (city && qform.elements.city) qform.elements.city.value = city;
      if (history.replaceState) history.replaceState(null, "", location.pathname);
    } catch (e) {}
  }
  if (ql) {
    renderList();
    ql.addEventListener("input", function (e) {
      var i = e.target; if (!i.dataset || !i.dataset.slug) return;
      var o = read(), v = Math.floor(+i.value); if (v > 0) { o[i.dataset.slug] = Math.min(20000, v); write(o); }
    });
  }

  // ---------- forms ----------
  function post(form, url, data, onOk) {
    var err = $("[data-err]", form), btn = $("button[type=submit]", form), label = btn.textContent;
    err.hidden = true; btn.disabled = true; btn.textContent = "Sending…";
    fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
      .then(function (j) { if (j && j.ok) onOk(j); else throw new Error((j && j.error) || "Something went wrong. Please try again."); })
      .catch(function (e) { err.textContent = e.message; err.hidden = false; btn.disabled = false; btn.textContent = label; err.scrollIntoView({ block: "center", behavior: "smooth" }); });
  }
  function formData(form) { var o = {}; $$("input,select,textarea", form).forEach(function (el) { if (!el.name) return; o[el.name] = el.type === "checkbox" ? el.checked : el.value; }); return o; }
  function valid(form) {
    var bad = $$("[required]", form).filter(function (el) { return !el.value.trim() || (el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value)); });
    $$("[required]", form).forEach(function (el) { el.classList.toggle("bad", bad.indexOf(el) >= 0); });
    if (bad.length) { var err = $("[data-err]", form); err.textContent = "Please fill in the highlighted fields."; err.hidden = false; bad[0].focus(); return false; }
    return true;
  }

  var qf = $("[data-quote]");
  if (qf) qf.addEventListener("submit", function (e) {
    e.preventDefault(); if (!valid(qf)) return;
    var d = formData(qf); d.items = read();
    var oth = qf.elements.other;
    if (!Object.keys(d.items).length && !(d.other || "").replace(/^[^:]*:\s*$/, "").trim()) { var er = $("[data-err]", qf); er.textContent = "Please type the tire sizes and quantities you need (or add tires to your list)."; er.hidden = false; if (oth) { oth.classList.add("bad"); oth.focus(); } return; }
    if (oth) oth.classList.remove("bad");
    // short pause before leaving so the GA4 lead event (sent on the successful response above) can go out
    post(qf, "/api/quote", d, function (j) { write({}); setTimeout(function () { location.href = "/thanks?n=" + encodeURIComponent(j.requestNumber || ""); }, 400); });
  });

  var cf = $("[data-contact]");
  if (cf) cf.addEventListener("submit", function (e) {
    e.preventDefault(); if (!valid(cf)) return;
    post(cf, "/api/contact", formData(cf), function () { cf.reset(); $("[data-ok]", cf).hidden = false; var b = $("button[type=submit]", cf); b.disabled = false; b.textContent = "Send message"; });
  });
})();
