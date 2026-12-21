/* Reinvenção 2027: proposta Granberry. Sem rede, sem dependências. */
const LIVE_AT = Date.UTC(2027, 0, 4, 13, 0, 0); // 04/01/2027 10h em Brasília (UTC-3)

const CAREERS = [
  ["Policial", 38617, "R$ 28,4 mil", ["PRF", "PCDF", "PC RJ", "PC MG", "PMMG", "PMDF", "PM SP", "PM BA", "PP PB"]],
  ["Saúde", 33572, "R$ 18,9 mil", ["Ministério da Saúde", "Unificado MA", "Ebserh", "SES DF Especialista", "SES PE"]],
  ["Educação", 31525, "R$ 26,8 mil", ["PND", "SEDF", "SEE SP", "Seduc MA", "Seduc AM", "SME SP", "Semed Manaus"]],
  ["Tribunais", 84, "R$ 61,2 mil", ["TRT MT", "TRT BA", "TRT MG", "TRT PR", "TRT PI", "TJ AL", "TJ GO", "TJ TO", "TJ PR"]],
  ["Jurídica", 571, "R$ 38,8 mil", ["AGU Unificado", "TJDFT", "MP SP", "PGE MA", "DPU", "PGM Palmas TO", "PGM BH"]],
  ["Bancárias", 7908, "R$ 20 mil", ["Bacen", "Banco do Brasil", "Banco do Nordeste", "Caixa"]],
  ["Legislativa", 915, "R$ 38,8 mil", ["AL PB", "Alema", "ALE MT", "Alepe", "Câmara de Florianópolis SC", "Câmara de Boa Vista RR"]],
  ["TI", 10074, "R$ 36,6 mil", ["Banco do Brasil", "CVM", "Bacen", "Sefaz BA", "TRT 3", "CNEN"]],
  ["Fiscal", 1056, "R$ 41,8 mil", ["Receita Federal", "Sefaz DF", "Sefaz BA", "Sefaz RS", "ISS BH"]],
  ["Controle e gestão", 527, "R$ 27,7 mil", ["TCU", "TCE RJ", "TCE AM", "TCE BA", "Seger ES", "SMPOG BH"]],
  ["Administrativa", 36366, "R$ 23,5 mil", ["INSS", "Abin", "Petrobras", "ANTT", "Cofen", "Metrô DF"]],
  ["Residências", 10804, "R$ 4,1 mil", ["Enare", "Residências SES DF", "SES GO", "SES PE", "USP", "Fiocruz", "HIAE", "Fundatec", "A.C. Camargo", "Hospital de Amor de Barretos"], "bolsa de"],
  ["Forças Armadas", 8068, "R$ 9 mil", ["ESA", "EsPCEx", "EsFCEx", "CFS 1 e 2", "AFA", "EPCAR", "ITA", "Fuzileiro Naval", "CPAEAM", "SMV Marinha"]],
  ["Delegado", 624, "R$ 28,4 mil", ["PC RJ", "PC TO", "PC MG", "PC MS", "PC AM", "PC SE"]],
  ["Contabilidade", 585, "R$ 20 mil", ["Concurso Unificado MA", "Ministério da Saúde", "Bacen"]],
  ["Diplomacia", 60, "R$ 22,5 mil", ["CACD"]],
  ["Funções essenciais à Justiça", 20, "R$ 27,5 mil", ["AGU Servidores", "MP MS", "MP PA", "MP SC", "PGE BA", "PGE RJ", "DPE BA"]],
].map(([name, vagas, salario, concursos, salarioLabel]) => ({ name, vagas, salario, concursos, salarioLabel: salarioLabel || "inicial de até" }))
 .sort((a, b) => b.vagas - a.vagas);

const PROFS = [
  ["Aline Menezes", "Serviço Social"], ["Anderson Ferreira", "Administração Financeira e Orçamentária"],
  ["Aragonê Fernandes", "Direito Constitucional"], ["Beto Fernandes", "Conhecimentos Bancários"],
  ["Carlinhos Costa", "Conhecimentos Pedagógicos"], ["Diego Fontes", "Mentorias e Coaching"],
  ["Eduardo Cambuy", "Orientação de Estudos"], ["Érico Palazzo", "Direito Penal"],
  ["Felipe Leal", "Direito Penal"], ["Flávia Bahia", "Direito Constitucional"],
  ["Letícia Bastos", "Língua Portuguesa"], ["Lorena Ocampos", "Processo Penal"],
  ["Maria Cristina", "Direito Tributário"], ["Natale Souza", "Legislação do SUS"],
  ["Renato Borelli", "Direito Administrativo"], ["Roberta Queiroz", "Direito Civil"],
  ["Vitor Kessler", "Inteligência Artificial"], ["William Dornela", "Legislação Educacional"],
];

const FAQ = [
  ["O que é a Reinvenção 2027 do Gran?", "Uma live gratuita no YouTube do Gran, em 04/01/2027, às 10h. Nela, o Gran revela as novidades de 2027, apresenta o Panorama dos concursos, conta histórias de quem já foi aprovado e libera o maior desconto do ano com um bônus, só para quem estiver ao vivo."],
  ["Quando e que horas começa?", "Segunda-feira, 4 de janeiro de 2027, às 10h, no horário de Brasília."],
  ["Onde vou assistir?", "Ao vivo, no canal do Gran no YouTube. Quem se inscreve recebe o link no WhatsApp."],
  ["A live é gratuita?", "Sim. A inscrição e a live são 100% gratuitas."],
  ["Como faço a inscrição?", "Preencha o formulário com nome, e-mail e WhatsApp. Leva menos de um minuto. Depois, entre no grupo da Reinvenção 2027 no WhatsApp para receber o link e os lembretes."],
  ["O que ganho ao me inscrever?", "O link e os lembretes da live no WhatsApp e acesso ao Mapa dos Concursos 2027."],
  ["Quais concursos e carreiras entram no Panorama?", "São mais de 181 mil vagas previstas em 17 carreiras. As maiores são Policial (38.617), Administrativa (36.366), Saúde (33.572) e Educação (31.525). O Panorama completo sai ao vivo."],
  ["Quais professores participam?", "Gabriel Granjeiro e Rodrigo Calado, sócios do Gran, e 18 professores de todas as áreas. A lista está na seção de professores desta página."],
  ["O desconto e o bônus valem depois da live?", "Não. Eles são exclusivos para quem estiver ao vivo em 04/01, a partir das 10h."],
  ["Preciso ser aluno ou aluna do Gran?", "Não. A live é aberta a qualquer pessoa que fizer a inscrição."],
];

const fmt = (n) => n.toLocaleString("pt-BR");
const pad = (n) => String(n).padStart(2, "0");
const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const ICON = (name) => document.querySelector(`template[data-icon="${name}"]`)?.innerHTML || "";

/* ---------- contagem ---------- */
function countdownParts(nowMs, targetMs = LIVE_AT) {
  const diff = Math.max(0, targetMs - nowMs);
  const s = Math.floor(diff / 1000);
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60, live: diff === 0 };
}

function tickCountdowns() {
  const p = countdownParts(Date.now());
  document.querySelectorAll("[data-countdown]").forEach((el) => {
    el.querySelectorAll("[data-unit]").forEach((u) => { u.textContent = pad(p[u.dataset.unit]); });
    el.classList.toggle("countdown--live", p.live);
  });
  const label = document.querySelector("[data-live-label]");
  if (label) label.hidden = !p.live;
  return p.live;
}

/* ---------- formulário ---------- */
function validateLead({ nome, email, whatsapp }) {
  const errors = {};
  if (!nome || nome.trim().length < 2) errors.nome = true;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((email || "").trim())) errors.email = true;
  const digits = (whatsapp || "").replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 11) errors.whatsapp = true;
  return errors;
}

function maskPhone(v) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function initForms() {
  document.querySelectorAll("[data-lead-form]").forEach((form) => {
    const tel = form.querySelector('[name="whatsapp"]');
    tel.addEventListener("input", () => { tel.value = maskPhone(tel.value); });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      const errors = validateLead(data);
      form.querySelectorAll(".field").forEach((f) => {
        const input = f.querySelector("input");
        const bad = !!errors[input.name];
        f.toggleAttribute("data-invalid", bad);
        input.setAttribute("aria-invalid", String(bad));
        const err = f.querySelector(".field__error");
        err.id = err.id || `${input.id}-err`;
        if (bad) input.setAttribute("aria-describedby", err.id); else input.removeAttribute("aria-describedby");
      });
      const first = form.querySelector("[data-invalid] input");
      if (first) { first.focus(); return; }
      const card = form.closest("[data-form-card]");
      card.setAttribute("data-done", "");
      card.querySelector(".form-success").setAttribute("tabindex", "-1");
      card.querySelector(".form-success").focus();
    });
  });
}

/* ---------- panorama ---------- */
function renderDetail(c) {
  const detail = document.querySelector("[data-detail]");
  detail.removeAttribute("data-anim"); void detail.offsetWidth; detail.setAttribute("data-anim", "");
  detail.setAttribute("aria-labelledby", `tab-${CAREERS.indexOf(c)}`);
  const share = ((c.vagas / 181376) * 100).toLocaleString("pt-BR", { maximumFractionDigits: 1 });
  detail.innerHTML = `
    <div><span class="eyebrow typography-theme_engine-heading-title_1">Carreira</span>
      <h3 class="title typography-theme_engine-hierarchy-headline_1" style="margin-top:var(--foundation-spacing-extraSmall)">${c.name}</h3></div>
    <div class="detail__stats">
      <div class="stat"><strong class="typography-theme_engine-heading-highlight_4">${fmt(c.vagas)}</strong><span class="typography-theme_engine-content-body_small">vagas previstas · ${share}% do total</span></div>
      <div class="stat"><strong class="typography-theme_engine-heading-highlight_4">${c.salario}</strong><span class="typography-theme_engine-content-body_small">${c.salarioLabel}</span></div>
    </div>
    <div><p class="typography-theme_engine-heading-title_3 title" style="margin-bottom:var(--foundation-spacing-small)">Principais concursos</p>
      <ul class="tags">${c.concursos.map((x) => `<li class="tag typography-theme_engine-content-body_small">${x}</li>`).join("")}</ul></div>`;
}

function initPanorama() {
  const list = document.querySelector("[data-careers]");
  const max = CAREERS[0].vagas;
  list.innerHTML = CAREERS.map((c, i) => `
    <button class="career" role="tab" id="tab-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-i="${i}">
      <span class="career__name typography-theme_engine-content-body">${c.name}</span>
      <span class="career__n typography-theme_engine-content-body_small">${fmt(c.vagas)}</span>
      <span class="career__bar" aria-hidden="true"><i style="--share:${Math.max(c.vagas / max, 0.01).toFixed(3)}"></i></span>
    </button>`).join("");
  const tabs = [...list.querySelectorAll(".career")];
  const select = (i, focus) => {
    tabs.forEach((t, j) => { t.setAttribute("aria-selected", String(i === j)); t.tabIndex = i === j ? 0 : -1; });
    if (focus) tabs[i].focus();
    renderDetail(CAREERS[i]);
  };
  list.addEventListener("click", (e) => { const b = e.target.closest(".career"); if (b) select(+b.dataset.i); });
  list.addEventListener("keydown", (e) => {
    const i = tabs.indexOf(document.activeElement); if (i < 0) return;
    const next = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault(); select((next + tabs.length) % tabs.length, true);
  });
  select(0);
}

function animateCount(el) {
  const to = +el.dataset.countTo;
  if (reduceMotion()) { el.textContent = fmt(to); return; }
  const t0 = performance.now(), dur = 1600;
  const step = (t) => {
    const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
    el.textContent = fmt(Math.round(to * e));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------- listas ---------- */
function initLists() {
  const slug = (n) => n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, "-");
  document.querySelector("[data-profs]").innerHTML = PROFS.map(([n, d], i) => `
    <li class="prof reveal"><span class="prof__photo av-${(i % 3) + 1}"><img src="img/prof/${slug(n)}.webp" alt="" width="360" height="450" loading="lazy"></span>
      <div><strong class="typography-theme_engine-heading-title_2">${n}</strong><span class="typography-theme_engine-content-body_small">${d}</span></div></li>`).join("");
  document.querySelector("[data-faq]").innerHTML = FAQ.map(([q, a], i) => `
    <details class="qa" ${i === 0 ? "open" : ""}><summary class="typography-theme_engine-hierarchy-headline_4">${q}${ICON("chevron-down")}</summary>
      <p class="qa__a typography-theme_engine-content-body">${a}</p></details>`).join("");
}

/* ---------- rolagem ---------- */
function initReveal() {
  const targets = document.querySelectorAll(".reveal, [data-pistas], [data-count-to]");
  const scrollDriven = document.documentElement.classList.contains("motion");
  if (scrollDriven) document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-in"));
  if (reduceMotion() || !("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-in"));
    document.querySelectorAll(".pista").forEach((p) => p.classList.add("is-open"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      io.unobserve(el);
      if (el.matches("[data-pistas]") && !scrollDriven) {
        el.querySelectorAll(".pista").forEach((p, i) => setTimeout(() => p.classList.add("is-open"), 350 + i * 260));
      } else if (el.matches("[data-count-to]")) {
        animateCount(el);
      }
      if (el.classList.contains("reveal")) el.classList.add("is-in");
    });
  }, { threshold: 0.2 });
  targets.forEach((t) => io.observe(t));
}

/* ---------- tema ---------- */
function initTheme() {
  const btn = document.querySelector("[data-theme-toggle]");
  const root = document.documentElement;
  const apply = (dark) => {
    root.classList.toggle("granberry-dark", dark);
    root.classList.toggle("granberry-light", !dark);
    btn.setAttribute("aria-label", dark ? "Ativar tema claro" : "Ativar tema escuro");
    btn.querySelector('[data-theme-icon="dark"]').hidden = dark;
    btn.querySelector('[data-theme-icon="light"]').hidden = !dark;
  };
  const wanted = new URLSearchParams(location.search).get("tema");
  const host = root.dataset.theme; // tema definido pelo visualizador, se houver
  const def = root.classList.contains("v-b") ? true : window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isB = root.classList.contains("v-b"); // a versão B é escura por desenho
  apply(wanted ? wanted === "escuro" : isB ? true : host ? host === "dark" : def);
  btn.addEventListener("click", () => apply(!root.classList.contains("granberry-dark")));
}

/* ---------- antes × depois ---------- */
function initNotes() {
  const sections = [...document.querySelectorAll("[data-note-antes]")];
  sections.forEach((s, i) => {
    const note = document.createElement("aside");
    note.className = "note typography-theme_engine-content-body_small";
    note.setAttribute("aria-label", `Nota ${i + 1} de ${sections.length}`);
    note.innerHTML = `<span class="note__n typography-theme_engine-heading-title_3">${i + 1}</span>
      <dl><dt>Antes</dt><dd>${s.dataset.noteAntes}</dd><dt>Agora</dt><dd>${s.dataset.noteAgora}</dd><dt>Por quê</dt><dd>${s.dataset.notePorque}</dd></dl>`;
    s.prepend(note);
  });
  const btn = document.querySelector("[data-notes-toggle]");
  const label = btn.querySelector("[data-notes-label]");
  const set = (on) => {
    document.body.classList.toggle("notes-on", on);
    btn.setAttribute("aria-pressed", String(on));
    label.textContent = on ? "Esconder notas" : "Ver o que mudou";
  };
  btn.addEventListener("click", () => set(btn.getAttribute("aria-pressed") !== "true"));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
  if (new URLSearchParams(location.search).has("notas")) set(true);
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    initTheme(); initLists(); initPanorama(); initForms(); initNotes(); initReveal();
    if (!tickCountdowns()) { const id = setInterval(() => { if (tickCountdowns()) clearInterval(id); }, 1000); }
  });
}
if (typeof module !== "undefined") module.exports = { countdownParts, validateLead, maskPhone, CAREERS, LIVE_AT };
