/* =========================================================
   PILI — fundo vivo, passeio pelos produtos e interações
   ========================================================= */
(() => {
  const { logo3D } = window.PILI;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const suave = (a, b, x) => { const t = lim((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const rgb = (hex) => { hex = hex.trim(); const n = parseInt(hex.slice(1), 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };
  const mistura = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const parado = false; // animações sempre ligadas
  const celular = () => innerWidth <= 900;

  let mx = innerWidth / 2, my = innerHeight / 2;
  addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });

  /* ---------- cor atual do site (segue a seção na tela) ---------- */
  const corAtual = { c1: rgb('#9B5CFF'), c2: rgb('#5C3DFF') };
  const alvo = { c1: corAtual.c1, c2: corAtual.c2 };
  const secoes = $$('section[data-cor], section.produto');
  const corDe = (el) => {
    const cs = getComputedStyle(el);
    const c1 = el.dataset.cor || cs.getPropertyValue('--c') || '#9B5CFF';
    const c2 = el.dataset.cor2 || cs.getPropertyValue('--c2') || c1;
    return { c1: rgb(c1), c2: rgb(c2) };
  };
  const coresSecao = new Map(secoes.map((s) => [s, corDe(s)]));

  /* ---------- fundo vivo (placa de vídeo) ---------- */
  const cv = $('#fundo-vivo');
  const ctx = cv.getContext('2d');
  let desenhaFundo = () => {};
  {
    // linhas finas que se abrem em volta do mouse (ou da inclinação do celular)
    let W = innerWidth, H = innerHeight, fx = W / 2, fy = H / 2;
    const medir = () => {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      W = innerWidth; H = innerHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    medir(); addEventListener('resize', medir);
    desenhaFundo = (t, dt) => {
      const k = 1 - Math.exp(-dt * 5);
      fx += (mx - fx) * k; fy += (my - fy) * k;
      ctx.clearRect(0, 0, W, H);
      const cel = celular();
      const linhas = cel ? 26 : 42, passo = cel ? 14 : 12, R = cel ? 130 : 210;
      const gap = (H + 40) / linhas;
      const desloc = (scrollY * .12) % gap;
      const c1 = corAtual.c1.map((v) => Math.round(v * 255)).join(',');
      const c2 = corAtual.c2.map((v) => Math.round(v * 255)).join(',');
      ctx.lineWidth = 1;
      for (let i = 0; i <= linhas; i++) {
        const y0 = i * gap - desloc - 20;
        const perto = Math.exp(-((y0 - fy) ** 2) / (R * R * 1.4));
        ctx.beginPath();
        for (let x = -passo; x <= W + passo; x += passo) {
          let y = y0 + Math.sin(x * .004 + t * .45 + i * .37) * 7 + Math.sin(x * .012 - t * .7 + i * 1.3) * 2.5;
          const dx = x - fx, dy = y0 - fy;
          y += Math.sign(dy || 1) * Math.exp(-(dx * dx + dy * dy) / (R * R)) * 34;
          if (x === -passo) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        const meio = 1 - Math.min(1, Math.abs(y0 / H - .45) * 1.6);
        ctx.strokeStyle = `rgba(${perto > .25 ? c2 : c1},${(.045 + .09 * meio + .32 * perto).toFixed(3)})`;
        ctx.stroke();
      }
    };
  }

  /* ---------- passeio pelos produtos ---------- */
  const passeio = $('#passeio');
  const cores = ['#9B5CFF', '#3D8BFF', '#25D366', '#FF3B5C', '#FFB020'];
  const cores2 = ['#5C3DFF', '#00D1FF', '#00B3A4', '#FF7A3D', '#FF5C3D'];
  const logosP = $$('.passeio-logo').map((el) => ({ el, ...logo3D(el, el.dataset.cor, el.dataset.cor2, 30, 90) }));
  const itens = $$('.passeio-item');
  const pontos = $$('#passeio-pontos button');
  const barraP = $('#passeio-barra');
  const gigante = $('.passeio-gigante');
  const dica = $('.passeio-dica');
  const ORB = [
    [['TikTok', '#ff2d6f'], ['YouTube', '#ff3030'], ['Twitch', '#9146ff'], ['Kick', '#53fc18'], ['Chat unificado', '#C9B0FF'], ['Alertas', '#9B5CFF']],
    [['16:9 horizontal', '#3D8BFF'], ['9:16 vertical', '#9CC4FF'], ['Várias plataformas', '#00D1FF'], ['Ligado ao ALERTS', '#9B5CFF'], ['Atualiza sozinho', '#25D366']],
    [['Responde em 1 s', '#25D366'], ['QR code', '#ffffff'], ['Pedidos', '#8BF0B5'], ['Conversas em blocos', '#00B3A4'], ['24 horas', '#25D366']],
    [['7.1 virtual', '#FF3B5C'], ['6.837 fones', '#FF9FB0'], ['Controle de tiro', '#FF7A3D'], ['~35 ms', '#ffffff'], ['Radar', '#FF3B5C']],
    [['10 faixas', '#FFB020'], ['2 PCs', '#FFD480'], ['Fontes no OBS', '#ffffff'], ['Rede de casa', '#FF5C3D'], ['Por programa', '#FFB020']],
  ];
  const orbita = $('#passeio-orbita');
  const chips = [];
  ORB.forEach((lista, k) => lista.forEach(([txt, cor], j) => {
    const e = document.createElement('div');
    e.className = 'orb';
    e.innerHTML = `<i style="background:${cor};box-shadow:0 0 10px ${cor}"></i>${txt}`;
    orbita.appendChild(e);
    chips.push({ e, k, j, n: lista.length });
  }));
  let fs = 0; // posição suavizada (0 a 4)
  let giro = 0; // volta extra quando chacoalha o celular
  const posicaoDe = () => {
    const r = passeio.getBoundingClientRect();
    const total = r.height - innerHeight;
    const prog = lim(-r.top / total);
    let f = lim(prog * 4.6 - .3, 0, 4);
    const k = Math.min(3, Math.floor(f));
    f = k + suave(.22, .78, f - k);
    return { r, prog, f, total };
  };
  pontos.forEach((b, k) => b.addEventListener('click', () => {
    const { total } = posicaoDe();
    const top = passeio.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + ((k + .3) / 4.6) * total + 2, behavior: 'smooth' });
  }));

  function atualizaPasseio(t) {
    const { r, prog, f } = posicaoDe();
    if (r.bottom < -50 || r.top > innerHeight + 50) { document.body.classList.remove('no-passeio'); return null; }
    fs += (f - fs) * (1 - Math.exp(-(window.__dtP || .016) * 6.5));
    const R = celular() ? 250 : 430;
    giro += ((window.PILI.voltas || 0) * 360 - giro) * (1 - Math.exp(-(window.__dtP || .016) * 3.2));
    logosP.forEach((l, k) => {
      const d = k - fs;
      const a = d * .95;
      const x = Math.sin(a) * R, z = (Math.cos(a) - 1) * R;
      const op = lim(1.1 - Math.abs(d) * .8);
      l.el.style.opacity = op;
      l.el.style.visibility = op <= 0 ? 'hidden' : 'visible';
      l.el.style.zIndex = String(100 - Math.round(Math.abs(d) * 10));
      l.el.style.transform = `translate3d(${x.toFixed(1)}px,${(Math.abs(d) * 20).toFixed(1)}px,${z.toFixed(1)}px)`;
      if (op > 0) {
        l.gira.style.transform = `rotateX(${(Math.sin(t * .7 + k) * 6 - (my / innerHeight - .5) * 14).toFixed(2)}deg) rotateY(${(-d * 32 + Math.sin(t * .6 + k) * 14 + (mx / innerWidth - .5) * 30 + giro).toFixed(2)}deg)`;
        const ciclo = ((t + k) % 4) / 4;
        l.faixa.setAttribute('transform', `translate(${(-400 + ciclo * 1700).toFixed(0)} 0) rotate(18 0 500)`);
      }
    });
    const RX = celular() ? 175 : 300, RY = celular() ? 48 : 80;
    chips.forEach((c) => {
      const w = lim(1 - Math.abs(c.k - fs) * 1.8);
      if (w <= 0) { c.e.style.opacity = 0; return; }
      const ang = t * .32 + (c.j / c.n) * Math.PI * 2 + (c.k - fs) * 1.6;
      const fr = Math.sin(ang);
      const x = Math.cos(ang) * RX;
      const y = fr * RY + (c.j % 2 ? 26 : -26) - 10;
      const esc = .78 + .3 * (fr + 1) / 2;
      c.e.style.opacity = (w * (.45 + .55 * (fr + 1) / 2)).toFixed(3);
      c.e.style.zIndex = fr > 0 ? '200' : '1';
      c.e.style.transform = `translate(-50%,-50%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${esc.toFixed(3)})`;
    });
    itens.forEach((it, k) => {
      const d = k - fs;
      const op = lim(1 - Math.abs(d) * 2.2);
      it.style.opacity = op;
      it.style.visibility = op <= 0 ? 'hidden' : 'visible';
      it.style.transform = `translateY(${(d * 80).toFixed(1)}px)`;
      it.style.filter = Math.abs(d) > .02 ? `blur(${(Math.abs(d) * 14).toFixed(1)}px)` : 'none';
      it.style.pointerEvents = op > .6 ? 'auto' : 'none';
    });
    gigante.style.transform = `translateX(${(-fs * innerWidth).toFixed(1)}px)`;
    const ativo = Math.round(fs);
    pontos.forEach((b, k) => b.classList.toggle('on', k === ativo));
    barraP.style.width = `${prog * 100}%`;
    dica.style.opacity = prog < .04 ? 1 : 0;
    const dentro = r.top <= 1 && r.bottom >= innerHeight - 1;
    document.body.classList.toggle('no-passeio', dentro);
    if (!dentro) return null;
    const k0 = Math.floor(fs), k1 = Math.min(4, k0 + 1), tt = fs - k0;
    return { c1: mistura(rgb(cores[k0]), rgb(cores[k1]), tt), c2: mistura(rgb(cores2[k0]), rgb(cores2[k1]), tt) };
  }

  /* ---------- abertura: logo vem para perto ao rolar ---------- */
  const abertura = $('#abertura');
  const aberturaConteudo = $('#abertura-conteudo');
  const logoAbertura = $('#logo-abertura');
  const desce = $('.abertura .desce');
  function atualizaAbertura() {
    const y = scrollY, hh = innerHeight;
    if (y > (abertura.offsetHeight || hh) * 1.2) return;
    const p = lim(y / hh);
    // o texto sobe um pouco mais devagar e some antes de chegar na borda de baixo
    const alt = abertura.offsetHeight || hh;
    aberturaConteudo.style.transform = `translateY(${(-y * .12).toFixed(1)}px)`;
    aberturaConteudo.style.opacity = lim(1.25 - (y / alt) * 1.6).toFixed(3);
    if (desce) desce.style.opacity = lim(1 - p * 5).toFixed(3);
    const l3 = logoAbertura.querySelector('.l3d');
    if (l3) l3.style.transform = `scale(${(1 + p * .9).toFixed(3)})`;
    void abertura;
  }

  /* ---------- luz do cursor ---------- */
  const luz = $('#luz-cursor');
  let lx = mx, ly = my;

  /* ---------- laço principal ---------- */
  let ultimo = 0;
  function quadro(agora) {
    // filme aberto: o fundo fica parado para o celular não engasgar
    if (document.body.classList.contains('em-filme')) { ultimo = 0; requestAnimationFrame(quadro); return; }
    const t = agora / 1000;
    const dt = Math.min(.5, ultimo ? t - ultimo : .016); ultimo = t;
    window.__dtP = dt;
    const cp = atualizaPasseio(t);
    if (cp) { alvo.c1 = cp.c1; alvo.c2 = cp.c2; }
    else {
      const meio = innerHeight / 2;
      for (const s of secoes) {
        const r = s.getBoundingClientRect();
        if (r.top <= meio && r.bottom >= meio) { const c = coresSecao.get(s); alvo.c1 = c.c1; alvo.c2 = c.c2; break; }
      }
    }
    const k = 1 - Math.exp(-dt * (cp ? 12 : 2.6));
    corAtual.c1 = mistura(corAtual.c1, alvo.c1, k);
    corAtual.c2 = mistura(corAtual.c2, alvo.c2, k);
    const css = `rgb(${corAtual.c1.map((v) => Math.round(v * 255)).join(',')})`;
    document.documentElement.style.setProperty('--cor-atual', css);
    atualizaAbertura();
    const kl = 1 - Math.exp(-dt * 8); lx += (mx - lx) * kl; ly += (my - ly) * kl;
    luz.style.transform = `translate(${lx.toFixed(1)}px,${ly.toFixed(1)}px)`;
    desenhaFundo(t, dt);
    requestAnimationFrame(quadro);
  }
  requestAnimationFrame(quadro);

  /* ---------- luz e inclinação nos cartões ---------- */
  document.addEventListener('pointermove', (e) => {
    const el = e.target.closest && e.target.closest('.numero,.recurso,.cartao,.google');
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    if (el.classList.contains('cartao')) {
      el.style.setProperty('--rx', `${((.5 - y / r.height) * 7).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${((x / r.width - .5) * 9).toFixed(2)}deg`);
    }
  }, { passive: true });

  /* ---------- números que contam ao aparecer ---------- */
  const conta = new IntersectionObserver((itens2) => itens2.forEach((it) => {
    if (!it.isIntersecting) return;
    conta.unobserve(it.target);
    const el = it.target, txt = el.textContent.trim();
    const m = txt.match(/^(~?)(\d{1,3}(?:\.\d{3})+|\d+)(.*)$/);
    if (!m || parado) return;
    const fim = +m[2].replace(/\./g, '');
    const t0 = performance.now(), dur = 1400;
    const passo = (agora) => {
      const p = lim((agora - t0) / dur);
      const v = Math.round(fim * (1 - Math.pow(1 - p, 3)));
      el.textContent = m[1] + v.toLocaleString('pt-BR') + m[3];
      if (p < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  }), { threshold: .6 });
  $$('.numero strong').forEach((s) => conta.observe(s));
})();
