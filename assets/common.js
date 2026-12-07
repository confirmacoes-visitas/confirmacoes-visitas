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

  global.Avanco = { encode, decode, onlyDigits, waNumber, relativeDay, longDate, shortDate, fmtTime, firstName };
})(window);
