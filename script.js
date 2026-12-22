const PRODOTTI = [
  { id: 1, nome: "Pane a lievitazione naturale", cat: "pane", prezzoCenti: 650, peso: "1 kg", grammi: 1000, tono: "#a9713d", allergeni: "glutine", badge: "Classico", cottura: "Su pietra", desc: "Crosta scura e profumata, mollica alveolata e umida grazie a 36 ore di maturazione con lievito madre vivo." },
  { id: 2, nome: "Focaccia al rosmarino", cat: "pane", prezzoCenti: 700, peso: "500 g", grammi: 500, tono: "#d9a95b", allergeni: "glutine", badge: "Calda", cottura: "In teglia", desc: "Alta e soffice, cotta in teglia con olio extravergine d'oliva, sale marino integrale e rosmarino fresco." },
  { id: 7, nome: "Pane integrale ai semi", cat: "pane", prezzoCenti: 750, peso: "800 g", grammi: 800, tono: "#8b5e34", allergeni: "glutine, sesamo", cottura: "Su pietra", desc: "Farina integrale macinata a pietra arricchita da semi di lino, girasole, zucca e sesamo." },
  { id: 8, nome: "Taralli al finocchietto", cat: "pane", prezzoCenti: 500, peso: "400 g", grammi: 400, tono: "#c99a4e", allergeni: "glutine, solfiti", cottura: "Doppia cottura", desc: "Impastati con vino bianco e olio extravergine, bolliti e cotti in forno per una friabilità unica." },
  { id: 13, nome: "Filone di semola", cat: "pane", prezzoCenti: 550, peso: "700 g", grammi: 700, tono: "#c8974f", allergeni: "glutine", cottura: "Su pietra", desc: "Semola rimacinata di grano duro, dal colore dorato e dall'aroma inconfondibile di grano." },
  { id: 14, nome: "Pane di segale", cat: "pane", prezzoCenti: 700, peso: "750 g", grammi: 750, tono: "#6e4a30", allergeni: "glutine", badge: "Integrale", cottura: "Su pietra", desc: "Mollica compatta e aromatica, perfetto per accompagnare formaggi, salumi o confetture." },
  { id: 16, nome: "Focaccia alle cipolle", cat: "pane", prezzoCenti: 800, peso: "500 g", grammi: 500, tono: "#c9a063", allergeni: "glutine", cottura: "In teglia", desc: "Cipolle rosse stufate lentamente con un filo d'olio buono su impasto ad alta digeribilità." },

  { id: 15, nome: "Pizza margherita in teglia", cat: "pizze", prezzoCenti: 1100, peso: "600 g", grammi: 600, tono: "#c0553a", allergeni: "glutine, latte", badge: "Amato", cottura: "In teglia", desc: "Alta idratazione per una base croccante sotto e nuvola sopra, con pomodoro e fior di latte." },
  { id: 17, nome: "Pizza di scarola", cat: "pizze", prezzoCenti: 1200, peso: "700 g", grammi: 700, tono: "#7d7a3c", allergeni: "glutine, pesce, frutta a guscio", cottura: "In teglia", desc: "Ripieno classico con scarola riccia, olive nere, capperi, pinoli e uvetta." },
  { id: 18, nome: "Calzone ripieno al forno", cat: "pizze", prezzoCenti: 900, peso: "2 pezzi", grammi: 440, tono: "#d3a056", allergeni: "glutine, latte", cottura: "Forno caldo", desc: "Pasta da pizza morbida ripiena di ricotta fresca, fior di latte, pomodoro e pepe." },
  { id: 25, nome: "Pizza marinara con origano", cat: "pizze", prezzoCenti: 900, peso: "550 g", grammi: 550, tono: "#b5422d", allergeni: "glutine", cottura: "In teglia", desc: "Pomodoro San Marzano, aglio profumato, origano di montagna e olio extravergine." },
  { id: 26, nome: "Pizza patate e rosmarino", cat: "pizze", prezzoCenti: 1150, peso: "600 g", grammi: 600, tono: "#d2ab67", allergeni: "glutine, latte", badge: "Nuova", cottura: "In teglia", desc: "Patate a fette sottili, provola affumicata, pepe nero e aghi di rosmarino fresco." },
  { id: 27, nome: "Pizza salsiccia e friarielli", cat: "pizze", prezzoCenti: 1350, peso: "650 g", grammi: 650, tono: "#4f6237", allergeni: "glutine, latte", badge: "Amato", cottura: "In teglia", desc: "Un grande classico della tradizione: friarielli saltati con aglio e peperoncino, salsiccia e provola." },

  { id: 3, nome: "Arancini al ragù", cat: "fritti", prezzoCenti: 1200, peso: "4 pezzi", grammi: 440, tono: "#c47a2c", allergeni: "glutine, latte, uova, sedano", badge: "Amato", cottura: "Frittura espressa", desc: "Riso allo zafferano con cuore filante di ragù lento e piselli, panatura dorata e leggera." },
  { id: 9, nome: "Crocchè di patate", cat: "fritti", prezzoCenti: 1000, peso: "6 pezzi", grammi: 420, tono: "#d69a3c", allergeni: "glutine, latte, uova", cottura: "Frittura espressa", desc: "Patate schiacciate a mano, pepe nero, prezzemolo fresco e cuore morbido di provola." },
  { id: 19, nome: "Frittatine di pasta", cat: "fritti", prezzoCenti: 1100, peso: "4 pezzi", grammi: 480, tono: "#cf9238", allergeni: "glutine, latte, uova", badge: "Calda", cottura: "Frittura espressa", desc: "Bucatini avvolti in besciamella densa con piselli e prosciutto cotto, panati e fritti dorati." },
  { id: 28, nome: "Supplì al telefono", cat: "fritti", prezzoCenti: 950, peso: "4 pezzi", grammi: 400, tono: "#b85c2b", allergeni: "glutine, latte, uova", cottura: "Frittura espressa", desc: "Riso al pomodoro saporito con un generoso cuore filante di mozzarella." },
  { id: 29, nome: "Montanare classiche", cat: "fritti", prezzoCenti: 900, peso: "4 pezzi", grammi: 360, tono: "#c76138", allergeni: "glutine, latte", badge: "Classico", cottura: "Frittura espressa", desc: "Dischetti di pasta lievitata fritti, conditi con sugo di pomodoro, parmigiano e basilico." },
  { id: 30, nome: "Panzerotti pomodoro e mozzarella", cat: "fritti", prezzoCenti: 1050, peso: "3 pezzi", grammi: 450, tono: "#d49844", allergeni: "glutine, latte", cottura: "Frittura espressa", desc: "Mezzelune dorate dal ripieno caldo e cremoso di mozzarella e salsa di pomodoro." },

  { id: 4, nome: "Parmigiana di melanzane", cat: "rosticceria", prezzoCenti: 1400, peso: "600 g", grammi: 600, tono: "#8e3b2b", allergeni: "latte, uova, glutine", cottura: "Gratinata", desc: "Strati di melanzane fritte, passata di pomodoro fresco, basilico e fior di latte filante." },
  { id: 10, nome: "Lasagna al forno", cat: "rosticceria", prezzoCenti: 1500, peso: "700 g", grammi: 700, tono: "#a8462c", allergeni: "glutine, latte, uova, sedano", badge: "Amato", cottura: "Forno", desc: "Sfoglia all'uovo fatta in laboratorio con ragù della tradizione, ricotta e besciamella vellutata." },
  { id: 20, nome: "Pollo arrosto alle erbe", cat: "rosticceria", prezzoCenti: 1300, peso: "1 kg", grammi: 1000, tono: "#9c5a28", allergeni: "nessuno dichiarato", cottura: "Forno a pietra", desc: "Cotto lentamente nel forno a pietra con salvia, rosmarino, aglio in camicia e limone." },
  { id: 21, nome: "Peperoni ripieni", cat: "rosticceria", prezzoCenti: 1200, peso: "500 g", grammi: 500, tono: "#a53f2a", allergeni: "glutine, latte, uova", cottura: "Forno", desc: "Peperoni dolci al forno farciti con pane raffermo saporito, capperi, olive ed erbe." },
  { id: 31, nome: "Gateau di patate", cat: "rosticceria", prezzoCenti: 1300, peso: "650 g", grammi: 650, tono: "#d1a75c", allergeni: "latte, uova, glutine", cottura: "Gratinata", desc: "Purea di patate arricchita con provola, prosciutto cotto e crosticina croccante di pangrattato." },

  { id: 5, nome: "Biscotti al burro", cat: "dolci", prezzoCenti: 800, peso: "300 g", grammi: 300, tono: "#dcc08a", allergeni: "glutine, latte, uova", cottura: "Frolla", desc: "Frolla friabile preparata con burro di panna fresca e un pizzico di vaniglia naturale." },
  { id: 6, nome: "Crostata di albicocche", cat: "dolci", prezzoCenti: 1600, peso: "700 g", grammi: 700, tono: "#d98a3d", allergeni: "glutine, latte, uova", cottura: "Forno", desc: "Base di pasta frolla rustica farcita con confettura extra di albicocche maturate al sole." },
  { id: 11, nome: "Babà al rum", cat: "dolci", prezzoCenti: 1300, peso: "4 pezzi", grammi: 360, tono: "#b5732f", allergeni: "glutine, latte, uova", cottura: "Inzuppato", desc: "Soffice impasto lievitato a lungo, inzuppato in bagna aromatica agli agrumi e rum scuro." },
  { id: 12, nome: "Torta caprese", cat: "dolci", prezzoCenti: 1800, peso: "700 g", grammi: 700, tono: "#5b3a29", allergeni: "frutta a guscio (mandorle), latte, uova", cottura: "Senza farina", desc: "Cioccolato fondente 70% e mandorle pelate tostate, senza farina di frumento." },
  { id: 22, nome: "Sfogliatelle", cat: "dolci", prezzoCenti: 1200, peso: "4 pezzi", grammi: 340, tono: "#c4843c", allergeni: "glutine, latte, uova", badge: "Calda", cottura: "Sfoglia", desc: "Sfoglia croccantissima a guscio ripiena di semolino, ricotta, arancia candita e cannella." },
  { id: 23, nome: "Pastiera", cat: "dolci", prezzoCenti: 2200, peso: "1 kg", grammi: 1000, tono: "#d6a047", allergeni: "glutine, latte, uova", badge: "Classico", cottura: "Forno", desc: "Grano cotto, ricotta di pecora, fiori d'arancio e cedro candito in un guscio di frolla." },
  { id: 24, nome: "Cantucci alle mandorle", cat: "dolci", prezzoCenti: 900, peso: "300 g", grammi: 300, tono: "#b98a52", allergeni: "glutine, uova, frutta a guscio", cottura: "Doppia cottura", desc: "Doppia cottura in forno con mandorle intere tostate, perfetti da intingere nel vino dolce." },

  { id: 32, nome: "Chinotto artigianale", cat: "bibite", prezzoCenti: 350, peso: "275 ml", grammi: 275, tono: "#4a2c1d", allergeni: "nessuno dichiarato", badge: "Artigianale", cottura: "Vetro fresco", desc: "Preparato con estratti naturali di chinotto siciliano, note agrumate e retrogusto piacevolmente amaro." },
  { id: 33, nome: "Gazzosa al limone", cat: "bibite", prezzoCenti: 300, peso: "275 ml", grammi: 275, tono: "#dfd389", allergeni: "nessuno dichiarato", cottura: "Vetro fresco", desc: "Fresca e vivace, con succo di limoni della costa e bollicina fine." },
  { id: 34, nome: "Cedrata della costa", cat: "bibite", prezzoCenti: 350, peso: "275 ml", grammi: 275, tono: "#c9c452", allergeni: "nessuno dichiarato", cottura: "Vetro fresco", desc: "Profumo intenso di cedro maturo, dissetante e ideale per accompagnare fritti e pizze." },
  { id: 35, nome: "Aranciata rossa", cat: "bibite", prezzoCenti: 350, peso: "275 ml", grammi: 275, tono: "#b8432e", allergeni: "nessuno dichiarato", badge: "Amato", cottura: "Vetro fresco", desc: "Con succo di arance rosse spremute e senza coloranti artificiali." },
  { id: 36, nome: "Birra agricola chiara", cat: "bibite", prezzoCenti: 550, peso: "330 ml", grammi: 330, tono: "#d19c42", allergeni: "glutine (malto d'orzo)", badge: "Locale", cottura: "Vetro fresco", desc: "Non filtrata e non pastorizzata, dalle note erbacee e maltate, perfetta con la pizza in teglia." },
  { id: 37, nome: "Acqua frizzante in vetro", cat: "bibite", prezzoCenti: 200, peso: "750 ml", grammi: 750, tono: "#7d9aa6", allergeni: "nessuno dichiarato", cottura: "Vetro a rendere", desc: "Bottiglia in vetro a rendere per ridurre la plastica." },
  { id: 38, nome: "Acqua naturale in vetro", cat: "bibite", prezzoCenti: 200, peso: "750 ml", grammi: 750, tono: "#89a8b2", allergeni: "nessuno dichiarato", cottura: "Vetro a rendere", desc: "Acqua oligominerale in bottiglia di vetro elegante per la tavola." }
];

const ICONE_CATEGORIA = {
  pane: `<svg class="forma-illu" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 48c0-17 11-26 26-26s26 9 26 26c0 5-4 8-9 8H23c-5 0-9-3-9-8Z" fill="currentColor" fill-opacity=".14"/><path d="M27 33l6 10M40 29l4 13M52 33l2 10"/></svg>`,
  pizze: `<svg class="forma-illu" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="14" y="20" width="52" height="40" rx="8" fill="currentColor" fill-opacity=".14"/><circle cx="30" cy="36" r="4.5" fill="currentColor" fill-opacity=".28"/><circle cx="50" cy="34" r="3.5" fill="currentColor" fill-opacity=".28"/><circle cx="42" cy="48" r="4.5" fill="currentColor" fill-opacity=".28"/><path d="M14 40h52M40 20v40" stroke-dasharray="3 4" opacity=".65"/></svg>`,
  fritti: `<svg class="forma-illu" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 52c-2-10 8-30 18-30s20 20 18 30c-1 6-8 10-18 10s-17-4-18-10Z" fill="currentColor" fill-opacity=".16"/><circle cx="34" cy="44" r="1.5" fill="currentColor"/><circle cx="45" cy="40" r="1.5" fill="currentColor"/><circle cx="40" cy="52" r="1.5" fill="currentColor"/></svg>`,
  rosticceria: `<svg class="forma-illu" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 36h52v18a10 10 0 0 1-10 10H24a10 10 0 0 1-10-10V36Z" fill="currentColor" fill-opacity=".15"/><path d="M9 36h62M29 26c0-4 3-5 3-9M41 26c0-4 3-5 3-9M53 26c0-4 3-5 3-9"/></svg>`,
  dolci: `<svg class="forma-illu" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 44l24-20 24 20v16a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4V44Z" fill="currentColor" fill-opacity=".14"/><path d="M16 46c8 4 16-4 24 0s16-4 24 0M16 55h48"/></svg>`,
  bibite: `<svg class="forma-illu" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M33 14h14v10l9 14v22a6 6 0 0 1-6 6H30a6 6 0 0 1-6-6V38l9-14V14Z" fill="currentColor" fill-opacity=".14"/><path d="M31 14h18M24 44h32"/></svg>`
};

const CATEGORIE = { pane: "Pane e focacce", pizze: "Pizze", fritti: "Fritti", rosticceria: "Rosticceria", dolci: "Dolci", bibite: "Bibite" };
const SEDI = [
  { id: 0, nome: "Forno Centro", quartiere: "Centro Storico", indirizzo: "Via Roma 12, Città", orari: "Lun–sab 7:00–20:30 · Dom 8:00–13:30", telefono: "081 0000001", servizi: ["Laboratorio principale", "Ritiro rapido", "Caffè & colazione"] },
  { id: 1, nome: "Forno Piazza", quartiere: "Piazza Mercato", indirizzo: "Piazza Garibaldi 8, Città", orari: "Lun–sab 7:00–20:30 · Dom 8:00–13:30", telefono: "081 0000002", servizi: ["Banco fritti caldi", "Ritiro rapido", "Bibite fresche"] },
  { id: 2, nome: "Forno Parco", quartiere: "Zona Verde", indirizzo: "Viale dei Pini 44, Città", orari: "Lun–sab 7:00–20:30 · Dom 8:00–13:30", telefono: "081 0000003", servizi: ["Parcheggio comodo", "Tavoli esterni", "Ritiro rapido"] },
  { id: 3, nome: "Forno Stazione", quartiere: "Corso Stazione", indirizzo: "Corso Vittoria 91, Città", orari: "Lun–sab 7:00–20:30 · Dom 8:00–13:30", telefono: "081 0000004", servizi: ["Asporto veloce", "Pizza al taglio", "Caffè & colazione"] },
  { id: 4, nome: "Forno Collina", quartiere: "Rione Alto", indirizzo: "Via Belvedere 19, Città", orari: "Lun–sab 7:00–20:30 · Dom 8:00–13:30", telefono: "081 0000005", servizi: ["Torte su ordinazione", "Ritiro rapido", "Parcheggio comodo"] }
];

const SOGLIA_CENTI = 4000;
const SPEDIZIONE_CENTI = 790;
const ridottoMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s) => document.querySelector(s);
const euroCenti = (c) => (c / 100).toLocaleString("it-IT", { style: "currency", currency: "EUR" });
const pesoFormat = (g) => (g >= 1000 ? `${(g / 1000).toFixed(2).replace(".", ",")} kg` : `${g} g`);
const prezzoUnitario = (p) => {
  if (!p.grammi) return "";
  if (p.cat === "bibite") return `${euroCenti(Math.round((p.prezzoCenti / p.grammi) * 1000))} / L`;
  return `${euroCenti(Math.round((p.prezzoCenti / p.grammi) * 1000))} / kg`;
};
const escapeHtml = (str) => String(str).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
const prodottoById = new Map(PRODOTTI.map((p) => [p.id, p]));

const stato = { filtro: "tutti", allergene: "tutti", ordinamento: "consigliati", sedeAttiva: 0, prodottoApertoId: null, carrello: caricaCarrello(), notificaTimer: null, cercaTimer: null, ultimoTrigger: null };

function caricaCarrello() {
  try {
    const raw = JSON.parse(localStorage.getItem("carrello")) || {};
    return Object.fromEntries(Object.entries(raw).map(([k, v]) => [Number(k), Number(v)]).filter(([id, q]) => prodottoById.has(id) && Number.isInteger(q) && q > 0 && q <= 99));
  } catch { return {}; }
}
function salvaCarrello() { try { localStorage.setItem("carrello", JSON.stringify(stato.carrello)); } catch {} }

function animaVoloCarrello(sorgenteEl) {
  if (ridottoMovimento || !sorgenteEl) return;
  const target = $("#apri-carrello");
  if (!target) return;
  const r1 = sorgenteEl.getBoundingClientRect(), r2 = target.getBoundingClientRect();
  const dot = document.createElement("span");
  dot.className = "particella-carrello";
  const carta = sorgenteEl.closest("li, dialog");
  dot.style.background = carta?.querySelector(".forma")?.style.getPropertyValue("--tono") || "#7a4a24";
  dot.style.left = `${r1.left + r1.width / 2}px`; dot.style.top = `${r1.top + r1.height / 2}px`;
  document.body.appendChild(dot);
  const dx = r2.left + r2.width / 2 - (r1.left + r1.width / 2), dy = r2.top + r2.height / 2 - (r1.top + r1.height / 2);
  dot.animate(
    [{ transform: "translate(0,0) scale(1)", opacity: 1 }, { transform: `translate(${dx * .5}px,${dy * .5 - 42}px) scale(1.25)`, opacity: .92 }, { transform: `translate(${dx}px,${dy}px) scale(.32)`, opacity: 0 }],
    { duration: 680, easing: "cubic-bezier(.22,1,.36,1)" }
  ).onfinish = () => dot.remove();
}

function flashBottone(btn) {
  if (!btn || ridottoMovimento) return;
  btn.classList.add("aggiunto-flash");
  clearTimeout(btn._flashTimer);
  btn._flashTimer = setTimeout(() => btn.classList.remove("aggiunto-flash"), 480);
}

function animaBadge() {
  const badge = $("#conta");
  if (!badge || ridottoMovimento) return;
  badge.classList.remove("pop"); void badge.offsetWidth; badge.classList.add("pop");
}

function notifica(msg) {
  const el = $("#notifica");
  if (!el) return;
  el.textContent = msg;
  if (el.showPopover) { if (el.matches(":popover-open")) el.hidePopover(); el.showPopover(); }
  el.style.animation = "none"; void el.offsetWidth; el.style.animation = "";
  clearTimeout(stato.notificaTimer);
  stato.notificaTimer = setTimeout(() => { el.textContent = ""; if (el.matches("[popover]:popover-open")) el.hidePopover(); }, 2600);
}

function rispettaAllergene(allergeni) {
  const t = allergeni.toLowerCase();
  if (stato.allergene === "no-latte") return !t.includes("latte");
  if (stato.allergene === "no-uova") return !t.includes("uova");
  return true;
}

function ordinaGruppo(lista) {
  const copia = [...lista];
  if (stato.ordinamento === "prezzo-asc") return copia.sort((a, b) => a.prezzoCenti - b.prezzoCenti);
  if (stato.ordinamento === "prezzo-desc") return copia.sort((a, b) => b.prezzoCenti - a.prezzoCenti);
  if (stato.ordinamento === "nome") return copia.sort((a, b) => a.nome.localeCompare(b.nome, "it"));
  return copia;
}

function aggiornaContatoriFiltri() {
  document.querySelectorAll("#filtri-categoria button[data-filtro]").forEach((btn) => {
    const f = btn.dataset.filtro;
    const count = f === "tutti" ? PRODOTTI.length : PRODOTTI.filter((p) => p.cat === f).length;
    const span = btn.querySelector(".cnt");
    if (span) span.textContent = `(${count})`;
  });
}

function tagsAllergeniHtml(allergeni) {
  if (allergeni.toLowerCase().includes("nessuno")) return `<span class="tag-allergene libero">Senza allergeni dichiarati</span>`;
  return allergeni.split(",").map((a) => a.trim()).slice(0, 3).map((a) => `<span class="tag-allergene">${escapeHtml(a)}</span>`).join("");
}

const schede = new Map(), gruppi = new Map();
const normalizza = (t) => t.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");

function costruisciCatalogo() {
  for (const [chiave, titolo] of Object.entries(CATEGORIE)) {
    const h3 = document.createElement("h3"); h3.className = "categoria"; h3.textContent = titolo;
    const ul = document.createElement("ul"); ul.className = "prodotti";
    for (const p of PRODOTTI.filter((x) => x.cat === chiave)) {
      const li = document.createElement("li");
      const nome = escapeHtml(p.nome);
      li.innerHTML = `
        <span class="badge-qta num" hidden></span>
        ${p.badge ? `<span class="badge-prodotto">${escapeHtml(p.badge)}</span>` : ""}
        <button class="scheda-link" type="button" data-apri-prodotto="${p.id}" aria-label="Dettagli per ${nome}">
          <div class="forma" style="--tono:${p.tono}" aria-hidden="true">
            ${ICONE_CATEGORIA[p.cat] || ""}
            <span class="forma-peso-pill num">${escapeHtml(p.peso)}</span>
            ${p.cottura ? `<span class="forma-cottura-pill">${escapeHtml(p.cottura)}</span>` : ""}
          </div>
          <h4>${nome}</h4>
          <p class="desc-breve">${escapeHtml(p.desc)}</p>
          <div class="tags-allergeni">${tagsAllergeniHtml(p.allergeni)}</div>
          <span class="link-dettagli">Ingredienti e allergeni</span>
        </button>
        <div class="riga">
          <div class="prezzo-box">
            <strong class="num">${euroCenti(p.prezzoCenti)}</strong>
            <span class="prezzo-unit num">${escapeHtml(prezzoUnitario(p))}</span>
          </div>
          <button class="btn chiaro" type="button" data-aggiungi="${p.id}" aria-label="Aggiungi ${nome}">Aggiungi</button>
        </div>`;
      schede.set(p.id, { li, testo: normalizza(`${p.nome} ${p.desc} ${p.cottura || ""} ${p.allergeni} ${titolo}`) });
    }
    gruppi.set(chiave, { h3, ul });
    $("#prodotti").append(h3, ul);
  }
}

function aggiornaSchede() {
  for (const [id, { li }] of schede) {
    const q = stato.carrello[id] || 0;
    const badge = li.querySelector(".badge-qta");
    badge.hidden = !q; badge.textContent = `${q} nel carrello`;
    li.querySelector("[data-aggiungi]").textContent = q ? "+1" : "Aggiungi";
  }
}

function mostraProdotti() {
  if (!schede.size) costruisciCatalogo();
  const testo = normalizza($("#cerca").value.trim());
  let totale = 0;
  for (const [chiave, { h3, ul }] of gruppi) {
    let visibili = 0;
    for (const p of ordinaGruppo(PRODOTTI.filter((x) => x.cat === chiave))) {
      const { li, testo: indice } = schede.get(p.id);
      const ok = (stato.filtro === "tutti" || stato.filtro === chiave) && rispettaAllergene(p.allergeni) && indice.includes(testo);
      li.hidden = !ok; ul.append(li);
      if (ok && !ridottoMovimento) {
        li.animate([{ opacity: 0, translate: "0 18px", scale: .97 }, { opacity: 1, translate: "0 0", scale: 1 }],
          { duration: 460, delay: Math.min(visibili, 8) * 35, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" });
      }
      if (ok) visibili++;
    }
    h3.hidden = ul.hidden = !visibili;
    totale += visibili;
  }
  $("#conteggio-risultati").textContent = totale === 1 ? "1 prodotto" : `${totale} prodotti`;
  $("#vuoto-box").hidden = totale > 0;
  $("#vuoto").textContent = totale ? "" : "Nessun prodotto corrisponde ai filtri attivi. Prova a reimpostarli.";
}

function aggiornaCarrello() {
  const voci = Object.entries(stato.carrello).map(([id, q]) => ({ prodotto: prodottoById.get(Number(id)), q })).filter((x) => x.prodotto);
  const pezzi = voci.reduce((acc, { q }) => acc + q, 0);
  const subtotale = voci.reduce((acc, { prodotto, q }) => acc + prodotto.prezzoCenti * q, 0);
  const pesoTotale = voci.reduce((acc, { prodotto, q }) => acc + prodotto.grammi * q, 0);
  const ritiro = $("#modo").value === "ritiro";
  const spedizione = ritiro || subtotale === 0 || subtotale >= SOGLIA_CENTI ? 0 : SPEDIZIONE_CENTI;

  $("#conta").textContent = String(pezzi);
  $("#sottotitolo-carrello").textContent = pezzi === 0 ? "Nessun articolo selezionato" : pezzi === 1 ? "1 articolo pronto" : `${pezzi} articoli pronti`;
  const attivo = $("#righe").contains(document.activeElement) ? { ...document.activeElement.dataset } : null;

  $("#righe").innerHTML = voci.map(({ prodotto, q }) => `
    <li>
      <div class="riga-info"><span>${q} × ${escapeHtml(prodotto.nome)}</span><span class="riga-sub">${euroCenti(prodotto.prezzoCenti * q)}</span></div>
      <span class="controlli-riga">
        <button type="button" data-togli="${prodotto.id}" aria-label="Togli ${escapeHtml(prodotto.nome)}">−</button>
        <button type="button" data-aggiungi="${prodotto.id}" aria-label="Aggiungi ${escapeHtml(prodotto.nome)}">+</button>
        <button type="button" class="rimuovi" data-rimuovi="${prodotto.id}" aria-label="Rimuovi ${escapeHtml(prodotto.nome)}">×</button>
      </span>
    </li>`).join("");

  $("#riepilogo").innerHTML = voci.length ? `
    <div class="riga-meta"><span>Peso / volume indicativo</span><span>${pesoFormat(pesoTotale)}</span></div>
    <div class="riga-meta"><span>${ritiro ? "Ritiro in sede" : "Spedizione"}</span><span>${euroCenti(spedizione)}</span></div>
    <div class="riga-totale"><span>Totale</span><span>${euroCenti(subtotale + spedizione)}</span></div>` : `<div class="riga-meta"><span>Il carrello è vuoto. Scegli qualcosa dalla bottega.</span></div>`;

  $("#ordina").disabled = !voci.length; $("#svuota").hidden = !voci.length; $("#soglia").hidden = !voci.length || ritiro;
  const residuo = Math.max(0, SOGLIA_CENTI - subtotale);
  $("#soglia span").textContent = subtotale >= SOGLIA_CENTI ? "Spedizione gratuita raggiunta!" : `Mancano ${euroCenti(residuo)} alla spedizione gratuita`;
  $("#soglia progress").value = Math.min(subtotale, SOGLIA_CENTI);
  if (attivo) { const [k, v] = Object.entries(attivo)[0]; ($(`#righe [data-${k}="${v}"]`) || $("#chiudi")).focus(); }
  aggiornaSchede(); salvaCarrello();
}

function statoApertura() {
  const parti = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Rome", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
  const get = (type) => parti.find((p) => p.type === type)?.value ?? "";
  const minuti = Number(get("hour")) * 60 + Number(get("minute"));
  const domenica = get("weekday") === "Sun";
  const [apre, chiude] = domenica ? [480, 810] : [420, 1230];
  return minuti >= apre && minuti < chiude;
}

function renderElencoSedi() {
  const aperto = statoApertura();
  $("#elenco-sedi").innerHTML = SEDI.map((s, i) => `
    <button class="sede-item" type="button" role="tab" data-sede="${i}" aria-selected="${String(i === stato.sedeAttiva)}">
      <div class="sede-item-info"><strong>${escapeHtml(s.nome)}</strong><span>${escapeHtml(s.quartiere)}</span></div>
      <span class="dot-stato ${aperto ? "" : "chiuso"}" title="${aperto ? "Aperto ora" : "Chiuso ora"}" aria-hidden="true"></span>
    </button>`).join("");
}

function mostraSede(indice) {
  const s = SEDI[indice]; if (!s) return;
  stato.sedeAttiva = indice;
  const aperto = statoApertura();
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.indirizzo)}`;
  const telHref = `tel:${s.telefono.replace(/\s+/g, "")}`;
  $("#scheda-sede").innerHTML = `
    <div class="sede-banner">
      <div><p class="occhiello">${escapeHtml(s.quartiere)}</p><h3>${escapeHtml(s.nome)}</h3></div>
      <span class="stato-apertura ${aperto ? "" : "chiuso"}"><span class="pallino-stato" aria-hidden="true"></span>${aperto ? "Aperto ora" : "Chiuso ora"}</span>
    </div>
    <div class="sede-corpo">
      <div class="sede-dettagli-grid">
        <div class="sede-box"><small>Indirizzo</small><p>${escapeHtml(s.indirizzo)}</p></div>
        <div class="sede-box"><small>Orari di apertura</small><p>${escapeHtml(s.orari)}</p></div>
        <div class="sede-box"><small>Telefono</small><p class="num">${escapeHtml(s.telefono)}</p></div>
      </div>
      <div class="sede-servizi" aria-label="Servizi disponibili">${s.servizi.map((sv) => `<span>✓ ${escapeHtml(sv)}</span>`).join("")}</div>
      <div class="azioni-sede">
        <a class="btn" target="_blank" rel="noopener noreferrer" href="${mapsUrl}">Apri in Maps</a>
        <a class="btn chiaro" href="${telHref}">Chiama</a>
        <button class="btn chiaro" type="button" data-copia="${escapeHtml(s.telefono)}">Copia numero</button>
      </div>
    </div>`;
  document.querySelectorAll("#elenco-sedi button").forEach((btn, i) => btn.setAttribute("aria-selected", String(i === indice)));
}

const modaleProdotto = $("#modale-prodotto");
const apriProdotto = (id, trigger) => {
  const p = prodottoById.get(id); if (!p) return;
  stato.prodottoApertoId = id; stato.ultimoTrigger = trigger || document.activeElement;
  $("#mp-categoria").textContent = CATEGORIE[p.cat] || p.cat;
  $("#mp-titolo").textContent = p.nome;
  $("#mp-descrizione").textContent = p.desc || "Prodotto artigianale preparato ogni giorno nel nostro laboratorio.";
  $("#mp-peso").textContent = `${p.peso} (${prezzoUnitario(p)})`;
  $("#mp-cottura").textContent = p.cottura || "Artigianale";
  $("#mp-allergeni").textContent = `${p.allergeni} (dati di esempio)`;
  $("#mp-prezzo").textContent = euroCenti(p.prezzoCenti);
  const mpForma = $("#mp-forma"); mpForma.style.setProperty("--tono", p.tono); mpForma.innerHTML = ICONE_CATEGORIA[p.cat] || "";
  if (typeof modaleProdotto.showModal === "function") modaleProdotto.showModal(); else modaleProdotto.setAttribute("open", "");
};
const chiudiProdotto = () => { if (typeof modaleProdotto.close === "function") modaleProdotto.close(); else modaleProdotto.removeAttribute("open"); stato.ultimoTrigger?.focus?.(); };

$("#mp-chiudi").addEventListener("click", chiudiProdotto);
modaleProdotto.addEventListener("cancel", (e) => { e.preventDefault(); chiudiProdotto(); });
modaleProdotto.addEventListener("click", (e) => { if (e.target === modaleProdotto) chiudiProdotto(); });
$("#mp-aggiungi").addEventListener("click", (e) => {
  if (!stato.prodottoApertoId) return;
  const p = prodottoById.get(stato.prodottoApertoId); if (!p) return;
  stato.carrello[p.id] = Math.min(99, (stato.carrello[p.id] || 0) + 1);
  aggiornaCarrello(); animaVoloCarrello(e.currentTarget); animaBadge(); notifica(`${p.nome} aggiunto al carrello`); chiudiProdotto();
});

$("#ritiro").innerHTML = SEDI.map((s) => `<option value="${escapeHtml(s.nome)}">${escapeHtml(s.nome)}</option>`).join("");

document.addEventListener("click", (e) => {
  const btn = e.target.closest("button"); if (!btn) return;
  const { filtro, allergene, aggiungi, togli, rimuovi, sede, copia, apriProdotto: idProdotto } = btn.dataset;
  if (idProdotto) { apriProdotto(Number(idProdotto), btn); return; }
  if (filtro) { stato.filtro = filtro; document.querySelectorAll("[data-filtro]").forEach((x) => x.setAttribute("aria-pressed", String(x === btn))); mostraProdotti(); return; }
  if (allergene) { stato.allergene = allergene; document.querySelectorAll("[data-allergene]").forEach((x) => x.setAttribute("aria-pressed", String(x === btn))); mostraProdotti(); return; }
  if (aggiungi) {
    const id = Number(aggiungi), p = prodottoById.get(id); if (!p) return;
    stato.carrello[id] = Math.min(99, (stato.carrello[id] || 0) + 1);
    aggiornaCarrello(); flashBottone(btn); animaVoloCarrello(btn); animaBadge(); notifica(`${p.nome} aggiunto al carrello`); return;
  }
  if (togli) { const id = Number(togli), prossima = (stato.carrello[id] || 0) - 1; if (prossima <= 0) delete stato.carrello[id]; else stato.carrello[id] = prossima; aggiornaCarrello(); return; }
  if (rimuovi) { delete stato.carrello[Number(rimuovi)]; aggiornaCarrello(); return; }
  if (sede !== undefined) { mostraSede(Number(sede)); return; }
  if (copia) navigator.clipboard?.writeText(copia).then(() => notifica(`Numero ${copia} copiato`), () => notifica(`Telefono: ${copia}`));
});

$("#reset-filtri").addEventListener("click", () => {
  stato.filtro = "tutti"; stato.allergene = "tutti"; stato.ordinamento = "consigliati";
  $("#cerca").value = ""; $("#ordina-prodotti").value = "consigliati";
  document.querySelectorAll("[data-filtro]").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.filtro === "tutti")));
  document.querySelectorAll("[data-allergene]").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.allergene === "tutti")));
  mostraProdotti();
});

const dialog = $("#carrello");
const apriCarrello = (trigger) => { stato.ultimoTrigger = trigger || document.activeElement; $("#avviso").textContent = ""; if (typeof dialog.showModal === "function") dialog.showModal(); else dialog.setAttribute("open", ""); };
const chiudiCarrello = () => { if (typeof dialog.close === "function") dialog.close(); else dialog.removeAttribute("open"); stato.ultimoTrigger?.focus?.(); };

$("#apri-carrello").addEventListener("click", (e) => apriCarrello(e.currentTarget));
$("#chiudi").addEventListener("click", chiudiCarrello); $("#chiudi-x").addEventListener("click", chiudiCarrello);
dialog.addEventListener("cancel", (e) => { e.preventDefault(); chiudiCarrello(); });
dialog.addEventListener("click", (e) => { if (e.target === dialog) chiudiCarrello(); });

$("#svuota").addEventListener("click", () => { stato.carrello = {}; $("#avviso").textContent = ""; aggiornaCarrello(); notifica("Carrello svuotato"); });

$("#ordina").addEventListener("click", () => {
  const nome = $("#cliente-nome").value.trim(), contatto = $("#cliente-contatto").value.trim(), note = $("#cliente-note").value.trim();
  const modo = $("#modo").value, fascia = $("#fascia-oraria").value, sedeRitiro = $("#ritiro").value;
  if (!nome || !contatto) { $("#avviso").textContent = "Inserisci nome e un recapito per la richiesta demo."; return; }
  if (modo === "ritiro" && !sedeRitiro) { $("#avviso").textContent = "Seleziona una sede per il ritiro."; return; }
  const codice = `FM-${Math.floor(1000 + Math.random() * 9000)}`, extraNote = note ? ` (Note: “${note}”)` : "";
  $("#avviso").textContent = modo === "ritiro"
    ? `Richiesta demo ${codice} registrata per ${nome}: ritiro presso ${sedeRitiro} · ${fascia}${extraNote}.`
    : `Richiesta demo ${codice} registrata per ${nome} · ${fascia}${extraNote}: collega qui Stripe/SumUp o il backend ordini.`;
});

$("#form-newsletter").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = $("#email-newsletter"), esito = $("#esito-newsletter"), val = input.value.trim();
  if (!val || !input.checkValidity()) { esito.textContent = "Inserisci un indirizzo email valido."; return; }
  esito.textContent = `Grazie! Ti avviseremo su ${val} per le prossime sfornate.`; input.value = "";
});

$("#cerca").addEventListener("input", () => { clearTimeout(stato.cercaTimer); stato.cercaTimer = setTimeout(mostraProdotti, 110); });
$("#ordina-prodotti").addEventListener("change", (e) => { stato.ordinamento = e.target.value; mostraProdotti(); });

const sincronizzaConsegna = () => { $("#campo-ritiro").hidden = $("#modo").value !== "ritiro"; $("#avviso").textContent = ""; aggiornaCarrello(); };
$("#modo").addEventListener("change", sincronizzaConsegna);

const header = $(".barra"), tornaSu = $("#torna-su");
const aggiornaOffsetHeader = () => {
  if (!header) return;
  const sticky = getComputedStyle(header).position === "sticky";
  document.documentElement.style.setProperty("--header-offset", sticky ? `${Math.ceil(header.getBoundingClientRect().height + 16)}px` : "0px");
};
const aggiornaUiScroll = () => { const y = window.scrollY; header?.classList.toggle("scorsa", y > 24); if (tornaSu) tornaSu.hidden = y < 520; aggiornaOffsetHeader(); };
let scrollUiRaf = 0;
window.addEventListener("scroll", () => { if (!scrollUiRaf) scrollUiRaf = requestAnimationFrame(() => { scrollUiRaf = 0; aggiornaUiScroll(); }); }, { passive: true });
window.addEventListener("resize", aggiornaOffsetHeader, { passive: true });
tornaSu?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: ridottoMovimento ? "auto" : "smooth" }));
aggiornaUiScroll();

if ("IntersectionObserver" in window && !ridottoMovimento) {
  const obsRivela = new IntersectionObserver((entries, observer) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("visibile"); observer.unobserve(entry.target); } }), { threshold: .08, rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll(".rivela").forEach((el) => obsRivela.observe(el));
} else document.querySelectorAll(".rivela").forEach((el) => el.classList.add("visibile"));

const linkNav = [...document.querySelectorAll("nav a[href^='#']")];
if ("IntersectionObserver" in window && linkNav.length) {
  const sezioni = linkNav.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  const obs = new IntersectionObserver((entries) => {
    const visibile = entries.find((entry) => entry.isIntersecting); if (!visibile) return;
    linkNav.forEach((a) => {
      const attivo = a.getAttribute("href") === `#${visibile.target.id}`;
      a.setAttribute("aria-current", String(attivo));
      const menu = a.parentElement;
      if (attivo && menu.scrollWidth > menu.clientWidth) menu.scrollTo({ left: a.offsetLeft - menu.offsetLeft - (menu.clientWidth - a.offsetWidth) / 2, behavior: "smooth" });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sezioni.forEach((sec) => obs.observe(sec));
}

aggiornaContatoriFiltri(); mostraProdotti(); sincronizzaConsegna(); renderElencoSedi(); mostraSede(0);
let eraAperto = statoApertura();
setInterval(() => { if (statoApertura() === eraAperto) return; eraAperto = !eraAperto; renderElencoSedi(); mostraSede(stato.sedeAttiva); }, 60_000);

$("#elenco-sedi").addEventListener("keydown", (e) => {
  const passo = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!passo) return;
  e.preventDefault(); const i = (stato.sedeAttiva + passo + SEDI.length) % SEDI.length; mostraSede(i); $(`[data-sede="${i}"]`).focus();
});

// Luce calda + tilt 3D discreto sulle schede prodotto (solo mouse)
$("#prodotti").addEventListener("pointermove", (e) => {
  if (ridottoMovimento || e.pointerType !== "mouse") return;
  const li = e.target.closest("li"); if (!li) return;
  const r = li.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
  li.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
  li.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
  li.style.setProperty("--ry", `${((px - .5) * 4.5).toFixed(2)}deg`);
  li.style.setProperty("--rx", `${((.5 - py) * 4.5).toFixed(2)}deg`);
}, { passive: true });
$("#prodotti").addEventListener("pointerleave", (e) => {
  const li = e.target.closest("li");
  if (li) li.style.removeProperty("--rx"), li.style.removeProperty("--ry");
}, true);

(function magiaForno() {
  const scena = $(".hero-visual"); if (!scena || ridottoMovimento) return;
  const pane = scena.querySelector(".pane"); if (!pane) return;
  for (let i = 0; i < 3; i++) { const v = document.createElement("span"); v.className = "vapore"; v.style.cssText = `left:${32 + i * 16}%;animation-delay:${i * 1.4}s`; scena.append(v); }
  const tela = document.createElement("canvas"); tela.className = "farina"; scena.append(tela);
  const ctx = tela.getContext("2d"); let W = 0, H = 0, raf = 0, visibile = false; const granelli = [];
  const nuovo = (x, y, vx, vy, vita = Infinity) => ({ x, y, vx, vy, vita, r: 1 + Math.random() * 2.2 });
  new ResizeObserver(() => {
    const d = Math.min(devicePixelRatio, 2); W = tela.clientWidth; H = tela.clientHeight; tela.width = W * d; tela.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    if (!granelli.length) for (let i = 0; i < 40; i++) granelli.push(nuovo(Math.random() * W, Math.random() * H, (Math.random() - .5) * .2, -.1 - Math.random() * .3));
  }).observe(tela);
  const disegna = () => {
    ctx.clearRect(0, 0, W, H); ctx.fillStyle = "#d9a95b";
    for (let i = granelli.length - 1; i >= 0; i--) {
      const g = granelli[i]; g.x += g.vx; g.y += g.vy;
      if (g.vita !== Infinity) { g.vx *= .95; g.vy = g.vy * .95 + .06; if (--g.vita <= 0) { granelli.splice(i, 1); continue; } }
      else if (g.y < 0) { g.y = H; g.x = Math.random() * W; }
      ctx.globalAlpha = Math.min(.75, g.vita / 40); ctx.beginPath(); ctx.arc(g.x, g.y, g.r, 0, 7); ctx.fill();
    }
    raf = visibile ? requestAnimationFrame(disegna) : 0;
  };
  new IntersectionObserver(([v]) => { visibile = v.isIntersecting; if (visibile && !raf) disegna(); }).observe(scena);
  scena.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse") return; const r = scena.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; pane.style.rotate = `${x * 10}deg`; pane.style.translate = `${x * 18}px ${y * 18}px`; });
  scena.addEventListener("pointerleave", () => { pane.style.rotate = pane.style.translate = ""; });
  scena.addEventListener("pointerdown", (e) => { const r = tela.getBoundingClientRect(); for (let i = 0; i < 60 && granelli.length < 250; i++) { const a = Math.random() * 7, f = 2 + Math.random() * 7; granelli.push(nuovo(e.clientX - r.left, e.clientY - r.top, Math.cos(a) * f, Math.sin(a) * f, 45 + Math.random() * 35)); } });
})();

if (!ridottoMovimento && "IntersectionObserver" in window) {
  const conta = new IntersectionObserver((voci) => voci.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return; conta.unobserve(target);
    const fine = parseInt(target.textContent, 10), suffisso = target.textContent.replace(/\d+/, ""); let inizio;
    requestAnimationFrame(function passo(t) { inizio ??= t; const k = Math.min(1, (t - inizio) / 1200); target.textContent = Math.round(fine * (1 - (1 - k) ** 3)) + suffisso; if (k < 1) requestAnimationFrame(passo); });
  }), { threshold: .6 });
  document.querySelectorAll(".metrica strong").forEach((el) => conta.observe(el));
}

if (!CSS.supports("animation-timeline: scroll()")) {
  const sfondo = $("#sfondo"); let scrollRaf = 0;
  const aggiornaScroll = () => {
    scrollRaf = 0; const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    document.documentElement.style.setProperty("--progresso-scroll", String(window.scrollY / maxScroll));
    if (sfondo) sfondo.style.opacity = String(Math.max(0, Math.min(1, 1 - window.scrollY / (window.innerHeight * .8))));
  };
  window.addEventListener("scroll", () => { if (!scrollRaf) scrollRaf = requestAnimationFrame(aggiornaScroll); }, { passive: true });
  aggiornaScroll();
}
