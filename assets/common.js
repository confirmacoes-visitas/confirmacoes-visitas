// Utilitários compartilhados entre a página de confirmação e o gerador de links.
(function (global) {
  "use strict";

  // Os dados da visita vão no próprio link, codificados em base64url (JSON).
  function encode(obj) {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    let bin = "";
    bytes.forEach((b) => (bin += String.fromCharCode(b)));
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function decode(str) {
    try {
      let b64 = str.replace(/-/g, "+").replace(/_/g, "/");
      while (b64.length % 4) b64 += "=";
      const bin = atob(b64);
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch (e) {
      return null;
    }
  }

  function onlyDigits(s) {
    return String(s || "").replace(/\D/g, "");
  }

  // Normaliza telefone brasileiro para o formato do WhatsApp (55 + DDD + número).
  function waNumber(s) {
    let d = onlyDigits(s);
    if (!d) return "";
    if (d.length <= 11) d = "55" + d;
    return d;
  }

  const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho",
    "agosto", "setembro", "outubro", "novembro", "dezembro"];
  const DIAS = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira",
    "sexta-feira", "sábado"];

  function parseDate(iso) {
    if (!iso) return null;
    const [y, m, d] = iso.split("-").map(Number);
    if (!y || !m || !d) return null;
    return new Date(y, m - 1, d);
  }

  // "hoje", "amanhã" ou o nome do dia da semana.
  function relativeDay(iso) {
    const dt = parseDate(iso);
    if (!dt) return "";
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diff = Math.round((dt - today) / 86400000);
    if (diff === 0) return "hoje";
    if (diff === 1) return "amanhã";
    return DIAS[dt.getDay()];
  }

  function longDate(iso) {
    const dt = parseDate(iso);
    if (!dt) return "";
    return `${DIAS[dt.getDay()]}, ${dt.getDate()} de ${MESES[dt.getMonth()]}`;
  }

  function shortDate(iso) {
    const dt = parseDate(iso);
    if (!dt) return "";
    return `${String(dt.getDate()).padStart(2, "0")}/${String(dt.getMonth() + 1).padStart(2, "0")}`;
  }

  function fmtTime(t) {
    if (!t) return "";
    const [h, m] = t.split(":");
    return m && m !== "00" ? `${Number(h)}h${m}` : `${Number(h)}h`;
  }

  function firstName(n) {
    return String(n || "").trim().split(/\s+/)[0] || "";
  }


  // ---- Marca da imobiliária (topo da página do cliente) ----
  function marca(v) {
    const C = global.CONFIG || {};
    const lista = C.IMOBILIARIAS || [];
    const m = lista.find((x) => x.id === v.b);
    if (m) return m;
    const aut = C.AUTONOMO || { cor: "#1a2632", sub: "Corretor de imóveis" };
    return { id: "autonomo", nome: v.bn || v.c || "Corretor", sub: aut.sub, cor: aut.cor };
  }

  function marcaHTML(m) {
    const esc = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    if (m.logo) return `<img class="imob-logo" src="${esc(m.logo)}" alt="${esc(m.nome + (m.sub ? " " + m.sub : ""))}" style="height:${Number(m.alturaLogo) || 48}px">`;
    return `<span class="imob"><span class="imob-n">${esc(m.nome)}</span>${m.sub ? `<span class="imob-s">${esc(m.sub)}</span>` : ""}</span>`;
  }

  function aplicarMarca(m) {
    const r = document.documentElement.style;
    r.setProperty("--brand", m.cor || "#1a2632");
    r.setProperty("--brand-bg", m.fundo || m.cor || "#1a2632");
    r.setProperty("--brand-btn", m.botao || m.cor || "#1a2632");
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", m.cor || "#1a2632");
  }

  // ---- Planilha (Google Apps Script) ----
  function enviarPlanilha(dados) {
    const url = (global.CONFIG || {}).SCRIPT_URL;
    if (!url) return Promise.resolve(false);
    return fetch(url, {
      method: "POST",
      mode: "no-cors",
      keepalive: true,
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(dados)
    }).then(() => true, () => false);
  }

  function novoId() {
    const a = "abcdefghjkmnpqrstuvwxyz23456789";
    let s = "";
    const r = (global.crypto && crypto.getRandomValues) ? crypto.getRandomValues(new Uint8Array(8)) : Array.from({ length: 8 }, () => Math.random() * 256);
    for (let i = 0; i < 8; i++) s += a[Math.floor(r[i]) % a.length];
    return s;
  }

  function mapsUrl(q) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  }

  global.Avanco = { encode, decode, onlyDigits, waNumber, relativeDay, longDate, shortDate, fmtTime, firstName,
    marca, marcaHTML, aplicarMarca, enviarPlanilha, novoId, mapsUrl };
})(window);
