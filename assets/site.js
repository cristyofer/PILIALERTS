/* =========================================================
   PILI — vitrine. Troque o número abaixo pelo seu WhatsApp
   (só números: 55 + DDD + número, ex.: 5531999998888)
   ========================================================= */
const WHATSAPP = '5549991726420';

const linkWhats = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
document.querySelectorAll('[data-whats]').forEach((a) => {
  a.href = linkWhats(a.dataset.whats);
  a.target = '_blank';
  a.rel = 'noopener';
});

const reduzMovimento = false; // animações sempre ligadas (pedido do dono do site)

/* ---------- logo P em 3D (camadas empilhadas) ---------- */
const P_D = 'M280 218 L700 218 L782 298 L782 450 L703 527 L493 527 L493 758 L437 758 L390 712 L390 435 L678 435 L678 313 L427 313 Z M305 338 L493 338 L493 410 L420 410 Z';
let idSvg = 0;
function mistura(hex, alvo, t) {
  const n = parseInt(hex.slice(1), 16), m = parseInt(alvo.slice(1), 16);
  const c = (a, b) => Math.round(a + (b - a) * t);
  const r = c(n >> 16, m >> 16), g = c((n >> 8) & 255, (m >> 8) & 255), b = c(n & 255, m & 255);
  return `rgb(${r},${g},${b})`;
}
function logo3D(alvo, cor, cor2, camadas = 22, fundo = 70) {
  alvo.innerHTML = '';
  const base = document.createElement('div');
  base.className = 'l3d';
  const gira = document.createElement('div');
  gira.className = 'l3d-gira';
  base.appendChild(gira);
  const tam = alvo.clientWidth || 300;
  const passo = (fundo / camadas) * (tam / 380);
  for (let i = 0; i < camadas; i++) {
    const frente = i === camadas - 1;
    const z = (i - (camadas - 1) / 2) * passo;
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '250 190 560 600');
    svg.style.transform = `translateZ(${z.toFixed(2)}px)`;
    const p = document.createElementNS(ns, 'path');
    p.setAttribute('d', P_D);
    if (frente) {
      const id = 'g' + ++idSvg;
      svg.innerHTML = `<defs>
        <linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${cor2}"/><stop offset=".45" stop-color="${cor}"/><stop offset="1" stop-color="${mistura(cor, '#000000', .35)}"/>
        </linearGradient>
        <linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
        </linearGradient>
        <clipPath id="${id}c"><path d="${P_D}"/></clipPath>
      </defs>`;
      p.setAttribute('fill', `url(#${id})`);
      svg.appendChild(p);
      const borda = document.createElementNS(ns, 'path');
      borda.setAttribute('d', P_D);
      borda.setAttribute('fill', 'none');
      borda.setAttribute('stroke', 'rgba(255,255,255,.55)');
      borda.setAttribute('stroke-width', '3');
      svg.appendChild(borda);
      const g = document.createElementNS(ns, 'g');
      g.setAttribute('clip-path', `url(#${id}c)`);
      const faixa = document.createElementNS(ns, 'rect');
      faixa.setAttribute('class', 'faixa-brilho');
      faixa.setAttribute('x', '0'); faixa.setAttribute('y', '100');
      faixa.setAttribute('width', '160'); faixa.setAttribute('height', '800');
      faixa.setAttribute('fill', `url(#${id}b)`);
      faixa.setAttribute('transform', 'translate(-400 0) rotate(18 0 500)');
      g.appendChild(faixa);
      svg.appendChild(g);
    } else {
      // lateral: escurece para o fundo, com um fio de luz na borda
      const t = i / (camadas - 1);
      p.setAttribute('fill', mistura(cor, '#000000', .78 - t * .38));
      if (i === 0) p.setAttribute('fill', mistura(cor, '#000000', .85));
      svg.appendChild(p);
    }
    gira.appendChild(svg);
  }
  alvo.appendChild(base);
  return { gira, faixa: gira.querySelector('.faixa-brilho') };
}

/* ---------- monta todos os logos ---------- */
const logos = []; // {el, gira, faixa, modo, fase}
function registra(el, modo, camadas, fundo) {
  const r = logo3D(el, el.dataset.cor, el.dataset.cor2, camadas, fundo);
  logos.push({ el, ...r, modo, fase: Math.random() * 6, visivel: false, rx: 0, ry: 0 });
}
const abertura = document.getElementById('logo-abertura');
registra(abertura, 'mouse', +abertura.dataset.camadas, +abertura.dataset.fundo);
document.querySelectorAll('.logo-produto').forEach((el) => { el.style.cssText = 'position:absolute;inset:14%'; registra(el, 'rolagem', 28, 80); });
document.querySelectorAll('.trilho .mini').forEach((el) => registra(el, 'balanco', 10, 60));
document.querySelectorAll('.cartao .mini').forEach((el) => registra(el, 'balanco', 14, 70));

const veLogo = new IntersectionObserver((itens) => {
  itens.forEach((it) => { const l = logos.find((x) => x.el === it.target); if (l) l.visivel = it.isIntersecting; });
}, { rootMargin: '100px' });
logos.forEach((l) => veLogo.observe(l.el));

let mx = 0, my = 0;
addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });

function anima(agora) {
  if (document.body.classList.contains('em-filme')) { requestAnimationFrame(anima); return; }
  const t = agora / 1000;
  for (const l of logos) {
    if (!l.visivel) continue;
    let ry, rx;
    if (l.modo === 'mouse') {
      ry = Math.sin(t * .55) * 22 + mx * 50;
      rx = Math.sin(t * .4) * 6 - my * 26;
    } else if (l.modo === 'rolagem') {
      const r = l.el.getBoundingClientRect();
      const meio = (r.top + r.height / 2) / innerHeight - .5; // -0.5 .. 0.5
      ry = meio * -90 + Math.sin(t * .7 + l.fase) * 10 + mx * 18;
      rx = Math.sin(t * .5 + l.fase) * 5 - my * 10 + meio * 12;
    } else {
      ry = Math.sin(t * .8 + l.fase) * 28;
      rx = Math.sin(t * .6 + l.fase) * 6;
    }
    if (reduzMovimento) { ry = -18; rx = 4; }
    ry += (window.PILI.voltas || 0) * 360; // chacoalhou o celular: uma volta inteira
    l.ry += (ry - l.ry) * .08; l.rx += (rx - l.rx) * .08;
    l.gira.style.transform = `rotateX(${l.rx.toFixed(2)}deg) rotateY(${l.ry.toFixed(2)}deg)`;
    if (l.faixa) {
      const ciclo = ((t + l.fase) % 4.5) / 4.5;
      const x = -400 + ciclo * 1700;
      l.faixa.setAttribute('transform', `translate(${x.toFixed(0)} 0) rotate(18 0 500)`);
    }
  }
  requestAnimationFrame(anima);
}
requestAnimationFrame(anima);

/* ---------- surgir ao rolar ---------- */
const veSurge = new IntersectionObserver((itens) => {
  itens.forEach((it) => { if (it.isIntersecting) { it.target.classList.add('in'); veSurge.unobserve(it.target); } });
}, { threshold: .15, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.surge').forEach((el) => veSurge.observe(el));

/* ---------- barra e botão flutuante ---------- */
const barra = document.getElementById('barra');
const flutua = document.getElementById('flutua');
const frase = document.getElementById('frase');
// quebra a frase em palavras para acender conforme rola
const destaque = new Set(['explodir.', 'vertical', 'WhatsApp.', 'inimigo.', 'só.']);
frase.innerHTML = frase.textContent.trim().split(/\s+/).map((w) => `<span${destaque.has(w) ? ' class="cor"' : ''}>${w}</span> `).join('');
const palavras = [...frase.querySelectorAll('span')];
function rolou() {
  const y = scrollY;
  barra.classList.toggle('rolou', y > 20);
  flutua.classList.toggle('ver', y > innerHeight * .8);
  const r = frase.getBoundingClientRect();
  const prog = Math.min(1, Math.max(0, (innerHeight * .85 - r.top) / (r.height + innerHeight * .35)));
  const n = Math.round(prog * palavras.length);
  palavras.forEach((s, i) => s.classList.toggle('on', i < n));
}
addEventListener('scroll', rolou, { passive: true });
rolou();

/* ---------- poeira de luz na abertura ---------- */
(function poeira() {
  const cv = document.getElementById('poeira');
  if (!cv || reduzMovimento) return;
  const ctx = cv.getContext('2d');
  let w, h, pts;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  function medir() {
    w = cv.clientWidth; h = cv.clientHeight;
    cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pts = Array.from({ length: Math.round(w * h / 9000) }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.4 + .3, v: Math.random() * .25 + .05, a: Math.random() }));
  }
  medir(); addEventListener('resize', medir);
  (function quadro() {
    if (document.body.classList.contains('em-filme')) { requestAnimationFrame(quadro); return; }
    ctx.clearRect(0, 0, w, h);
    for (const p of pts) {
      p.y -= p.v; p.a += .01;
      if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w; }
      ctx.globalAlpha = .25 + Math.sin(p.a) * .25 + .25;
      ctx.fillStyle = '#d9c6ff';
      ctx.beginPath(); ctx.arc(p.x + mx * 20 * p.r, p.y, p.r, 0, 6.283); ctx.fill();
    }
    requestAnimationFrame(quadro);
  })();
})();

/* ---------- ícones de linha (os mesmos do site, para filmes e telas) ---------- */
const ICONES = {"chat": "<path d=\"M4 5h16v11H9l-5 4z\"/>", "sino": "<path d=\"M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z\"/><path d=\"M10 20a2 2 0 0 0 4 0\"/>", "tesoura": "<circle cx=\"6\" cy=\"7\" r=\"3\"/><circle cx=\"6\" cy=\"17\" r=\"3\"/><path d=\"M8.5 8.5 20 19M8.5 15.5 20 5\"/>", "mic": "<path d=\"M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0z\"/><path d=\"M5 11a7 7 0 0 0 14 0M12 18v3\"/>", "antena": "<circle cx=\"12\" cy=\"12\" r=\"1.6\"/><path d=\"M12 14v7M8.5 8.5a5 5 0 0 1 7 0M5.5 5.5a9.2 9.2 0 0 1 13 0\"/>", "link": "<path d=\"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1\"/><path d=\"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1\"/>", "trilhas": "<path d=\"M6 4v16M12 4v16M18 4v16\"/><path d=\"M4 8h4M10 14h4M16 10h4\"/>", "ajuste": "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1\"/>", "blocos": "<path d=\"M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z\"/>", "recibo": "<path d=\"M6 3h12v18l-3-2-3 2-3-2-3 2z\"/><path d=\"M9 8h6M9 12h6M9 16h3\"/>", "assumir": "<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M3 20a6 6 0 0 1 12 0M16 11l2 2 4-4\"/>", "equipe": "<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M3 20a6 6 0 0 1 12 0\"/><circle cx=\"17\" cy=\"9\" r=\"2.5\"/><path d=\"M16.5 14a5 5 0 0 1 4.5 5\"/>", "fone": "<path d=\"M4 15v-3a8 8 0 0 1 16 0v3\"/><path d=\"M4 15h3v5H4zM17 15h3v5h-3z\"/>", "mira": "<circle cx=\"12\" cy=\"12\" r=\"7\"/><path d=\"M12 2v6M12 16v6M2 12h6M16 12h6\"/>", "radar": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"4.5\"/><path d=\"M12 12l6-6\"/>", "globo": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18\"/>", "janela": "<path d=\"M3 5h18v14H3zM3 9h18\"/>", "plug": "<path d=\"M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4\"/>", "wifi": "<path d=\"M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0\"/><circle cx=\"12\" cy=\"19.5\" r=\"0.8\"/>", "olho": "<path d=\"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "volume": "<path d=\"M4 9h4l5-4v14l-5-4H4z\"/><path d=\"M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12\"/>", "lua": "<path d=\"M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z\"/>", "check": "<path d=\"M5 12.5 10 17 19 7\"/>", "coracao": "<path d=\"M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z\"/>", "presente": "<path d=\"M4 10h16v10H4zM3 7h18v3H3zM12 7v13\"/><path d=\"M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0\"/>", "passos": "<path d=\"M8 3c2 0 2.5 3 2.5 5S9 11 8 11 5.5 10 5.5 8 6 3 8 3z\"/><path d=\"M16 10c2 0 2.5 3 2.5 5s-1.5 3-2.5 3-2.5-1-2.5-3 .5-5 2.5-5z\"/><path d=\"M6.5 13.5h3M14.5 20.5h3\"/>", "carrinho": "<path d=\"M3 4h2l2.5 11h11L21 7H7\"/><circle cx=\"9\" cy=\"19\" r=\"1.5\"/><circle cx=\"17\" cy=\"19\" r=\"1.5\"/>", "lista": "<path d=\"M9 6h11M9 12h11M9 18h11\"/><circle cx=\"4.5\" cy=\"6\" r=\"0.8\"/><circle cx=\"4.5\" cy=\"12\" r=\"0.8\"/><circle cx=\"4.5\" cy=\"18\" r=\"0.8\"/>", "inicio": "<path d=\"M7 4l12 8-12 8z\"/>", "raio": "<path d=\"M13 2 4 14h7l-1 8 9-12h-7z\"/>", "camera": "<path d=\"M3 7h12v10H3zM15 10l6-3v10l-6-3z\"/>", "grava": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"12\" cy=\"12\" r=\"3.5\"/>", "qr": "<path d=\"M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z\"/>", "casa": "<path d=\"M3 11 12 4l9 7M5 10v10h14V10\"/>", "pc": "<path d=\"M3 4h18v12H3zM8 20h8M12 16v4\"/>", "teclado": "<path d=\"M2 6h20v12H2zM6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10\"/>", "grafico": "<path d=\"M4 20V10M10 20V4M16 20v-7M22 20H2\"/>", "celular": "<path d=\"M7 2h10v20H7zM11 18h2\"/>", "filme": "<path d=\"M3 5h18v14H3zM3 9h18M3 15h18M8 5v4M16 5v4M8 15v4M16 15v4\"/>", "sair": "<path d=\"M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10\"/>", "teste": "<path d=\"M9 3h6M10 3v6L4 19a1.5 1.5 0 0 0 1.3 2h13.4a1.5 1.5 0 0 0 1.3-2L14 9V3\"/>", "mais": "<path d=\"M12 5v14M5 12h14\"/>"};
const ATR_IC = 'fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"';
const icone = (n, t = 20, cor = 'currentColor') => `<svg width="${t}" height="${t}" viewBox="0 0 24 24" ${ATR_IC} style="display:inline-block;vertical-align:middle;color:${cor};flex:none">${ICONES[n] || ''}</svg>`;
window.PILI = { logo3D, linkWhats, icone };
