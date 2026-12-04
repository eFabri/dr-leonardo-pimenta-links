/* ============================================================
   Dr. Leonardo Pimenta — Configuração & Interações
   ------------------------------------------------------------
   👉 Para editar os links, altere APENAS o bloco CONFIG abaixo.
   ============================================================ */
const CONFIG = {
  // CARD 1 — CONSULTAS E AGENDAMENTOS (WhatsApp)
  // Número com DDI + DDD, só dígitos. Ex.: "5511999998888"
  whatsapp: {
    numero: "5562991619225",
    mensagem: "Olá! Vim pela página do Dr. Leonardo Pimenta e gostaria de agendar uma consulta."
  },

  // CARD 2 — PROGRAMA DE ACOMPANHAMENTO PERSONALIZADO
  // Placeholder por enquanto. Cole aqui o link do fluxo quando estiver pronto.
  programaLink: "",

  // CARD 3 — IMERSÃO ONLINE (lista de espera)
  // Endpoint que recebe os leads (ex.: Formspree, Google Apps Script, webhook).
  // Deixe "" para rodar em modo demonstração (mostra sucesso sem enviar).
  waitlistEndpoint: ""
};

/* ------------------------------------------------------------ */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);

  // Debug: ?debug=1 destaca os hotspots dos botões
  if (new URLSearchParams(location.search).get("debug") === "1") {
    document.body.classList.add("debug");
  }

  /* ---------- Toast ---------- */
  let toastEl;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(() => toastEl.classList.remove("show"), 3200);
  }

  /* ---------- Botão 1 — WhatsApp ---------- */
  const btnConsultas = $("#btn-consultas");
  (function setupWhats() {
    const n = (CONFIG.whatsapp.numero || "").replace(/\D/g, "");
    if (n) {
      const url = "https://wa.me/" + n + "?text=" + encodeURIComponent(CONFIG.whatsapp.mensagem || "");
      btnConsultas.setAttribute("href", url);
    } else {
      btnConsultas.addEventListener("click", (e) => {
        e.preventDefault();
        toast("Atendimento em configuração. Volte em breve 🙂");
      });
    }
  })();

  /* ---------- Botão 2 — Programa (placeholder) ---------- */
  const btnPrograma = $("#btn-programa");
  (function setupPrograma() {
    const link = (CONFIG.programaLink || "").trim();
    if (link) {
      btnPrograma.setAttribute("href", link);
    } else {
      btnPrograma.addEventListener("click", (e) => {
        e.preventDefault();
        toast("Em breve! Estamos preparando este conteúdo ✨");
      });
    }
  })();

  /* ---------- Modal — Imersão Online ---------- */
  const modal = $("#modal");
  const btnImersao = $("#btn-imersao");
  const formView = $("#form-view");
  const successView = $("#success-view");
  const form = $("#waitlist-form");
  const submitBtn = $("#submit-btn");
  let lastFocus = null;

  function openModal() {
    lastFocus = document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setTimeout(() => $("#nome").focus(), 120);
    document.addEventListener("keydown", onKey);
  }
  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    document.removeEventListener("keydown", onKey);
    if (lastFocus) lastFocus.focus();
    // reset para próxima abertura
    setTimeout(() => {
      formView.hidden = false;
      successView.hidden = true;
      form.reset();
      form.querySelectorAll(".invalid").forEach((el) => el.classList.remove("invalid"));
    }, 300);
  }
  function onKey(e) { if (e.key === "Escape") closeModal(); }

  btnImersao.addEventListener("click", openModal);
  modal.querySelectorAll("[data-close]").forEach((el) => el.addEventListener("click", closeModal));

  /* ---------- Máscara de telefone (BR) ---------- */
  const tel = $("#telefone");
  tel.addEventListener("input", () => {
    let v = tel.value.replace(/\D/g, "").slice(0, 11);
    if (v.length > 6) v = "(" + v.slice(0, 2) + ") " + v.slice(2, 7) + "-" + v.slice(7);
    else if (v.length > 2) v = "(" + v.slice(0, 2) + ") " + v.slice(2);
    else if (v.length > 0) v = "(" + v;
    tel.value = v;
  });

  /* ---------- Validação + envio ---------- */
  const isEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const nome = $("#nome"), email = $("#email");
    let ok = true;
    [nome, tel, email].forEach((el) => el.classList.remove("invalid"));

    if (nome.value.trim().length < 2) { nome.classList.add("invalid"); ok = false; }
    if (tel.value.replace(/\D/g, "").length < 10) { tel.classList.add("invalid"); ok = false; }
    if (!isEmail(email.value.trim())) { email.classList.add("invalid"); ok = false; }
    if (!ok) { toast("Confira os campos destacados."); return; }

    const data = {
      nome: nome.value.trim(),
      telefone: tel.value.trim(),
      email: email.value.trim(),
      origem: "Imersão Online — Lista de espera",
      data: new Date().toISOString()
    };

    submitBtn.disabled = true;
    submitBtn.querySelector(".btn-gold__label").textContent = "Enviando...";

    try {
      const endpoint = (CONFIG.waitlistEndpoint || "").trim();
      if (endpoint) {
        await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data)
        });
      } else {
        // Modo demonstração: guarda localmente até configurar o endpoint
        const saved = JSON.parse(localStorage.getItem("leads_imersao") || "[]");
        saved.push(data);
        localStorage.setItem("leads_imersao", JSON.stringify(saved));
        await new Promise((r) => setTimeout(r, 700));
      }
      formView.hidden = true;
      successView.hidden = false;
    } catch (err) {
      toast("Ops, não foi possível enviar. Tente novamente.");
    } finally {
      submitBtn.disabled = false;
      submitBtn.querySelector(".btn-gold__label").textContent = "Entrar na lista de espera";
    }
  });
})();
