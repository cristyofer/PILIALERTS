/* =========================================================
   PILI — telas reais dos programas, redesenhadas em código e animadas
   (mesmo layout e mesmos botões dos programas; dados de exemplo)
   ========================================================= */
(() => {
  const { icone } = window.PILI;
  const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const el = (pai, css, html, cls) => {
    const e = document.createElement('div');
    if (cls) e.className = cls;
    if (css) e.style.cssText = css;
    if (html != null) e.innerHTML = html;
    pai.appendChild(e);
    return e;
  };
  const P_SVG = '<svg class="p" viewBox="0 0 24 24"><use href="#i-p" width="24" height="24"/></svg>';
  const PLAT = { tt: ['TikTok', '#ff2d6f'], yt: ['YouTube', '#ff3b3b'], tw: ['Twitch', '#a970ff'], kk: ['Kick', '#53fc18'] };
  const fmt = (n) => Math.round(n).toLocaleString('pt-BR');
  const onda = (t, i, v = 1) => lim(.35 + Math.sin(t * 7.3 + i * 1.7) * .22 * v + Math.sin(t * 13.1 + i * 3.1) * .16 * v + Math.sin(t * 2.1 + i) * .14);

  function janela(app, titulo, cor) {
    el(app, '', `<span style="color:${cor};display:flex">${P_SVG}</span>${titulo}<span class="ctl"><span>—</span><span>▢</span><span>✕</span></span>`, 'app-barra');
    return el(app, '', '', 'app-corpo');
  }
  // fila de mensagens que vão chegando
  function fila(pai, max) {
    const f = el(pai, '', '', 'feed');
    return (html, css, cls) => {
      const m = el(f, css || '', html, cls);
      m.classList.add('novo');
      requestAnimationFrame(() => requestAnimationFrame(() => m.classList.remove('novo')));
      while (f.children.length > max) f.firstChild.remove();
      return m;
    };
  }
  const CHAT = [
    ['tt', 'mari.lives', 'chegueiii, boa noite chat'], ['yt', 'GuiFPS', 'que jogada!!'], ['tw', 'nightowl', 'clip isso'],
    ['kk', 'raven_br', 'bora 1k hoje'], ['tt', 'jojo', 'kkkkkkkk'], ['yt', 'Tuba', 'qual a sensi?'], ['tw', 'lia_gg', 'salve do Paraná'],
    ['tt', 'duda', 'mandei rosa'], ['kk', 'ze_gamer', 'primeira vez aqui'], ['yt', 'Kaio', 'que mira'], ['tw', 'bruno', 'GG'], ['tt', 'ana.live', 'te amo pili'],
  ];
  const linhaChat = ([p, n, txt]) => `<span class="dot" style="background:${PLAT[p][1]}"></span><span class="n" style="color:${PLAT[p][1]}">${n}</span><span>${txt}</span>`;

  /* ================= PILI ALERTS ================= */
  function alerts(app) {
    const ac = '#2fe0a0';
    const c = janela(app, 'PILI ALERTS', '#9B5CFF');
    el(c, 'position:absolute;left:14px;top:12px;right:14px;height:30px;display:flex;align-items:center;gap:8px',
      `<b style="font-size:14px;display:flex;align-items:center;gap:8px"><span style="color:#9B5CFF;display:flex">${P_SVG.replace('class="p"', 'width="18" height="18"')}</span>PILI ALERTS · CHAT</b>
       <span style="margin-left:auto"></span><span class="bt">${icone('globo', 14)} Traduzir</span><span class="bt">${icone('olho', 14)} Ocultar espectadores</span><span class="bt">${icone('volume', 14)} Pular fala</span><span class="bt">${icone('ajuste', 14)} Ajustes</span>`);
    const plats = ['tt', 'yt', 'tw', 'kk'].map((p, i) => {
      const b = el(c, `position:absolute;left:${14 + i * 178}px;top:52px;width:168px;height:44px;border-radius:10px;background:#15141b;border:1px solid rgba(255,255,255,.07);border-left:3px solid ${PLAT[p][1]};display:flex;align-items:center;gap:10px;padding:0 12px`,
        `<div style="font-size:10px;font-weight:700;letter-spacing:.1em;color:#8b8a94">${PLAT[p][0].toUpperCase()}<div class="v" style="font-size:13px;color:#fff;letter-spacing:0;display:flex;gap:10px;margin-top:2px"></div></div>`);
      return b.querySelector('.v');
    });
    const base = [[160, 412], [42, 88], [31, 0], [12, 0]];
    // alertas
    const pa = el(c, 'left:14px;top:108px;width:340px;bottom:12px', '', 'pn');
    el(pa, '', `${icone('sino', 13)} Alertas <span class="dir"><span class="bt" style="height:22px">Limpar</span></span>`, 'pn-t');
    const dia = el(pa, 'position:absolute;left:12px;top:44px;width:152px;height:62px;border-radius:9px;background:#1c1b23;padding:10px 12px', '<div style="font-size:9.5px;font-weight:700;letter-spacing:.1em;color:#8b8a94">DIAMANTES DA LIVE</div><div class="v" style="font-size:22px;font-weight:700;margin-top:4px;color:#7cc8ff">0</div>').querySelector('.v');
    const seg = el(pa, 'position:absolute;left:174px;top:44px;width:152px;height:62px;border-radius:9px;background:#1c1b23;padding:10px 12px', '<div style="font-size:9.5px;font-weight:700;letter-spacing:.1em;color:#8b8a94">NOVOS SEGUIDORES</div><div class="v" style="font-size:22px;font-weight:700;margin-top:4px">0</div>').querySelector('.v');
    const caixaA = el(pa, 'position:absolute;left:0;right:0;top:116px;bottom:8px');
    const novoA = fila(caixaA, 9);
    const ALERTAS = [
      ['coracao', '#9B5CFF', 'mari.lives', 'começou a seguir', 'tt'], ['presente', '#ff2d6f', 'ana.live', 'enviou 5 Rosas', 'tt'],
      ['equipe', '#ff3b3b', 'GuiFPS', 'virou membro', 'yt'], ['link', '#a970ff', 'nightowl', 'compartilhou a live', 'tw'],
      ['coracao', '#9B5CFF', 'duda', 'começou a seguir', 'tt'], ['presente', '#ff2d6f', 'jojo', 'enviou 1 Leão', 'tt'], ['coracao', '#53fc18', 'raven_br', 'começou a seguir', 'kk'],
    ];
    // chat
    const pc = el(c, 'left:366px;top:108px;width:470px;bottom:12px', '', 'pn');
    el(pc, '', `${icone('chat', 13)} Chat <span class="dir"><span class="bt" style="height:22px">Limpar</span></span>`, 'pn-t');
    const caixaC = el(pc, 'position:absolute;left:0;right:0;top:40px;bottom:46px');
    const novoC = fila(caixaC, 17);
    const fala = el(pc, 'position:absolute;left:10px;right:10px;bottom:8px;height:32px;border-radius:8px;background:#1c1b23;display:flex;align-items:center;gap:8px;padding:0 10px;font-size:11.5px;color:#a9a8b2', `${icone('volume', 14, ac)}<span class="t">Lendo em voz alta</span><span class="b" style="margin-left:auto;display:flex;gap:2px;align-items:center;height:18px"></span>`);
    const barrasFala = Array.from({ length: 22 }, () => el(fala.querySelector('.b'), `width:3px;border-radius:2px;background:${ac}`));
    const falaT = fala.querySelector('.t');
    // resumo da última live (janela real do programa)
    const pr = el(c, `left:848px;top:52px;right:14px;bottom:12px;background:#0c1512;border-color:${ac}33`, '', 'pn');
    let g = `<div style="text-align:center;padding:16px 14px 6px"><div style="font-size:10px;font-weight:700;letter-spacing:.16em;color:${ac}">RESUMO DA SUA ÚLTIMA LIVE</div><div style="font-size:19px;font-weight:700;margin-top:6px;line-height:1.2">Você ganhou 9 seguidores<br>na sua última live!</div></div>`;
    const grupos = [['SEGUIDORES GANHOS', ['+9', '+0', '+0', '+0']], ['PICO DE ESPECTADORES', ['160', '2', '1', '0']], ['MENSAGENS NO CHAT', ['98', '5', '0', '0']]];
    grupos.forEach(([rot, v]) => {
      g += `<div style="padding:8px 16px 0;font-size:9.5px;font-weight:700;letter-spacing:.1em;color:#7d8c86">${rot}</div><div style="display:flex;gap:8px;padding:6px 16px 4px">`;
      ['tt', 'yt', 'tw', 'kk'].forEach((p, i) => { g += `<div style="flex:1;height:50px;border-radius:8px;border:1px solid ${ac}22;background:#0f1d18;display:grid;place-items:center;font:700 15px ui-monospace,Consolas,monospace;color:${ac}"><span class="dot" style="background:${PLAT[p][1]};margin-bottom:-4px"></span>${v[i]}</div>`; });
      g += '</div>';
    });
    g += `<div style="margin:12px 16px 0;padding:10px 12px;border-radius:8px;background:#0f1d18;font-size:12px;display:flex;gap:8px;align-items:center">${icone('presente', 15, ac)} 164 diamantes recebidos</div>
      <div style="text-align:center;margin-top:12px;font-size:9.5px;font-weight:700;letter-spacing:.1em;color:#7d8c86">DURAÇÃO DA LIVE</div><div style="text-align:center;font:700 20px ui-monospace,Consolas,monospace;color:${ac}">46min</div>
      <div style="margin:10px 16px 0;font-size:11.5px;color:#a9b6b0;display:flex;gap:8px;align-items:center">${icone('tesoura', 14, ac)} 3 clipes salvos · 1 momento marcado</div>`;
    pr.innerHTML = g;

    let proxC = 0, proxA = .6, ic = 0, ia = 0, nSeg = 0, nDia = 0;
    return (t) => {
      plats.forEach((v, i) => { v.innerHTML = `<span>${icone('olho', 12)} ${fmt(base[i][0] + Math.sin(t * .3 + i) * 6 + t * (i ? .2 : 1.1))}</span><span>${icone('coracao', 12)} ${fmt(base[i][1] + t * (i ? .3 : 2.4))}</span>`; });
      if (t > proxC) { proxC = t + .85 + Math.sin(ic) * .3; novoC(linhaChat(CHAT[ic % CHAT.length]), '', 'msg'); if (ic % 3 === 0) falaT.textContent = `Lendo: ${CHAT[ic % CHAT.length][1]} — ${CHAT[ic % CHAT.length][2]}`; ic++; }
      if (t > proxA) {
        proxA = t + 2.1;
        const [ico, cor, nome, acao, p] = ALERTAS[ia % ALERTAS.length];
        if (acao.includes('seguir')) nSeg++; if (acao.includes('enviou')) nDia += acao.includes('Leão') ? 29 : 5;
        novoA(`<div style="margin:0 12px 6px;padding:9px 10px;border-radius:9px;background:#1c1b23;border-left:3px solid ${cor};display:flex;gap:10px;align-items:center"><span style="width:30px;height:30px;border-radius:8px;display:grid;place-items:center;background:${cor}22;color:${cor}">${icone(ico, 16)}</span><div style="font-size:12.5px"><b>${nome}</b> ${acao}<div style="font-size:10.5px;color:#8b8a94">${PLAT[p][0]} · agora</div></div></div>`);
        ia++;
      }
      seg.textContent = nSeg; dia.textContent = nDia;
      barrasFala.forEach((b, i) => { b.style.height = `${4 + onda(t, i) * 14}px`; });
    };
  }

  /* ================= PILI STREAM ================= */
  function cenaJogo(pai, vertical) {
    const box = el(pai, 'position:absolute;inset:0;overflow:hidden;background:linear-gradient(#0d1730,#1b2d55 45%,#3a2a4a 62%,#120f1c 62.2%)');
    const sol = el(box, 'position:absolute;left:60%;top:34%;width:110px;height:110px;margin:-55px;border-radius:50%;background:radial-gradient(circle,#ffd9a8,#ff8a5c 45%,transparent 70%);opacity:.8');
    const m1 = el(box, 'position:absolute;left:-10%;right:-10%;top:38%;height:25%;background:#2a2442;clip-path:polygon(0 100%,8% 40%,16% 70%,27% 20%,38% 65%,50% 30%,61% 72%,72% 25%,84% 60%,93% 35%,100% 100%)');
    const m2 = el(box, 'position:absolute;left:-10%;right:-10%;top:48%;height:15%;background:#1a1630;clip-path:polygon(0 100%,10% 30%,22% 75%,35% 40%,48% 80%,60% 35%,74% 70%,88% 30%,100% 100%)');
    const chao = el(box, 'position:absolute;left:-50%;right:-50%;top:62%;height:60%;transform:perspective(220px) rotateX(58deg);transform-origin:50% 0;background-image:linear-gradient(rgba(120,160,255,.35) 1px,transparent 1px),linear-gradient(90deg,rgba(120,160,255,.35) 1px,transparent 1px);background-size:40px 40px');
    el(box, 'position:absolute;left:50%;top:50%;width:22px;height:22px;margin:-11px;border:1.5px solid rgba(255,255,255,.85);border-radius:50%;box-shadow:0 0 0 1px rgba(0,0,0,.3)');
    el(box, 'position:absolute;left:50%;top:50%;width:3px;height:3px;margin:-1.5px;border-radius:50%;background:#fff');
    const alvo = el(box, 'position:absolute;top:57%;width:14px;height:30px;margin:-15px -7px;border-radius:7px 7px 3px 3px;background:#ff5c6c;box-shadow:0 0 12px #ff5c6c');
    if (!vertical) {
      el(box, 'position:absolute;left:12px;top:12px;width:70px;height:70px;border-radius:50%;background:rgba(10,14,30,.7);border:1px solid rgba(255,255,255,.25)', '<div style="position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;background:#3D8BFF;border-radius:50%"></div>');
      el(box, 'position:absolute;right:14px;bottom:12px;font:700 20px ui-monospace,Consolas,monospace;color:#fff;text-shadow:0 1px 3px #000', '30 <span style="font-size:13px;opacity:.7">/ 120</span>');
      el(box, 'position:absolute;right:12px;top:12px;font-size:10.5px;line-height:1.7;text-align:right;color:#fff;text-shadow:0 1px 2px #000', '<b style="color:#9CC4FF">PILI</b> ⌖ Raven<br>Duda ⌖ Kaio');
    } else {
      el(box, 'position:absolute;left:10px;right:10px;bottom:10px;height:90px;border-radius:10px;background:linear-gradient(160deg,#2b2140,#151022);border:1.5px solid rgba(255,255,255,.3);overflow:hidden', '<div style="position:absolute;left:50%;top:22px;width:34px;height:34px;margin-left:-17px;border-radius:50%;background:#c79b86"></div><div style="position:absolute;left:50%;top:58px;width:70px;height:50px;margin-left:-35px;border-radius:35px 35px 0 0;background:#3D8BFF"></div>');
      el(box, 'position:absolute;left:10px;right:10px;top:12px;font-size:10.5px;line-height:1.5;color:#fff;text-shadow:0 1px 3px #000', '<b style="color:#ff2d6f">mari.lives</b> boa noite!<br><b style="color:#a970ff">nightowl</b> clip isso');
    }
    return (t) => {
      const x = Math.sin(t * .35) * 18;
      m1.style.transform = `translateX(${x * .5}px)`; m2.style.transform = `translateX(${x}px)`;
      sol.style.transform = `translateX(${x * .2}px)`;
      chao.style.backgroundPosition = `${x * 2}px ${(t * 30) % 40}px`;
      alvo.style.left = `${50 + Math.sin(t * .9) * (vertical ? 14 : 22)}%`;
    };
  }
  function stream(app) {
    const c = janela(app, 'PILI STREAM', '#9B5CFF');
    const nav = [['pc', 'Estúdio'], ['antena', 'Transmissão'], ['grava', 'Gravação'], ['volume', 'Áudio'], ['teclado', 'Atalhos'], ['celular', 'Chat remoto'], ['sino', 'Pili Alerts'], ['grafico', 'Desempenho'], ['filme', 'Setup Clips'], ['tesoura', 'Editor Fast']];
    el(c, '', nav.map(([i, n], k) => `<div class="${k ? '' : 'on'}">${icone(i, 17)}${n}</div>`).join(''), 'lat');
    const topo = el(c, 'position:absolute;left:76px;right:336px;top:8px;height:28px;display:flex;gap:8px;align-items:center',
      `<span class="bt">Painéis</span><span class="bt">Layouts</span><span style="margin-left:auto"></span><span class="bt">Esconder horizontal</span><span class="bt">Esconder vertical</span><span class="bt">Projetor</span>`);
    const aoVivo = el(topo, 'order:-1;margin-left:8px;display:flex;align-items:center;gap:7px;height:28px;padding:0 11px;border-radius:8px;background:#ff3b4e;color:#fff;font-size:11.5px;font-weight:800;letter-spacing:.06em');
    el(c, 'position:absolute;left:78px;top:46px;font-size:10.5px;font-weight:700;letter-spacing:.12em;color:#8b8a94', 'HORIZONTAL <span style="font-weight:400;letter-spacing:0;color:#5d5c66">1920×1080 · 60 fps</span>');
    el(c, 'position:absolute;left:730px;top:46px;font-size:10.5px;font-weight:700;letter-spacing:.12em;color:#8b8a94', 'VERTICAL');
    const ph = el(c, 'position:absolute;left:76px;top:64px;width:640px;height:360px;border-radius:6px;overflow:hidden;border:1px solid rgba(255,255,255,.1)');
    const pv = el(c, 'position:absolute;left:728px;top:64px;width:203px;height:360px;border-radius:6px;overflow:hidden;border:1px solid rgba(255,255,255,.1)');
    const jh = cenaJogo(ph, false), jv = cenaJogo(pv, true);
    const vh = el(ph, 'position:absolute;left:92px;top:12px;font-size:11px;font-weight:700;background:rgba(0,0,0,.55);padding:3px 8px;border-radius:6px;display:flex;gap:6px;align-items:center');
    // painéis de baixo
    const cen = el(c, 'left:76px;top:436px;width:146px;bottom:12px', '', 'pn');
    el(cen, '', 'Cenas', 'pn-t');
    el(cen, 'padding:0 6px', ['Intro', 'Chat', 'Jogo', 'Gravação'].map((n) => `<div style="padding:8px 8px;border-radius:7px;font-size:12.5px;display:flex;align-items:center;${n === 'Jogo' ? 'background:#23222b' : ''}">${n}${n === 'Jogo' ? '<span style="margin-left:auto;font-size:9px;font-weight:800;background:#ff3b4e;padding:2px 6px;border-radius:5px">NO AR</span>' : ''}</div>`).join(''));
    const fon = el(c, 'left:230px;top:436px;width:236px;bottom:12px', '', 'pn');
    el(fon, '', 'Fontes <span class="dir" style="font-size:10px"><span style="color:#fff">Todas</span><span>Horiz.</span><span>Vert.</span></span>', 'pn-t');
    el(fon, 'padding:0 8px', [['pc', 'Captura do jogo'], ['camera', 'Câmera'], ['chat', 'PILI ALERTS · chat'], ['volume', 'Música']].map(([i, n]) => `<div style="padding:8px;display:flex;align-items:center;gap:8px;font-size:12.5px;color:#cfcfd6">${icone(i, 14, '#8b8a94')}${n}<span style="margin-left:auto;font-size:9px;color:#6f6e78;display:flex;gap:4px"><span style="border:1px solid #3a3946;border-radius:4px;padding:0 4px">H</span><span style="border:1px solid #3a3946;border-radius:4px;padding:0 4px">V</span></span></div>`).join(''));
    const mix = el(c, 'left:474px;top:436px;width:160px;bottom:12px', '', 'pn');
    el(mix, '', 'Mixer de áudio', 'pn-t');
    const meters = ['Jogo', 'Mic', 'Música'].map((n, i) => {
      const col = el(mix, `position:absolute;left:${14 + i * 48}px;top:40px;bottom:12px;width:40px;text-align:center;font-size:10px;color:#a9a8b2`, `${n}`);
      const m = el(col, 'position:absolute;left:8px;top:20px;bottom:6px;width:8px', '<i></i>', 'medidor v');
      el(col, 'position:absolute;left:24px;top:20px;bottom:6px;width:3px;border-radius:2px;background:#2c2b35', `<div style="position:absolute;left:-5px;top:${30 + i * 18}%;width:13px;height:13px;border-radius:50%;background:#fff"></div>`);
      return m.querySelector('i');
    });
    const ctr = el(c, 'left:642px;top:436px;width:289px;bottom:12px', '', 'pn');
    el(ctr, '', 'Controles', 'pn-t');
    el(ctr, 'position:absolute;left:10px;right:10px;top:38px;height:40px;border-radius:9px;background:#ff3b4e;display:grid;place-items:center;font-weight:800;font-size:13px;letter-spacing:.04em', '■ ENCERRAR LIVE');
    const grav = el(ctr, 'position:absolute;left:10px;top:86px;width:131px', '', 'bt');
    el(ctr, 'position:absolute;right:10px;top:86px;width:131px', `${icone('raio', 13, '#ffb020')} Replay`, 'bt');
    el(ctr, 'position:absolute;left:10px;top:120px;width:131px', `${icone('blocos', 13, '#9b8cff')} Modo estúdio`, 'bt');
    el(ctr, 'position:absolute;right:10px;top:120px;width:131px', `${icone('camera', 13, '#9b8cff')} Câmera virtual`, 'bt');
    el(ctr, 'position:absolute;left:10px;right:10px;top:160px;font-size:10px;font-weight:700;letter-spacing:.1em;color:#8b8a94', 'TRANSMITINDO PARA');
    const st = ['tt', 'yt', 'tw', 'kk'].map((p, i) => el(ctr, `position:absolute;left:${10 + (i % 2) * 140}px;top:${178 + Math.floor(i / 2) * 30}px;width:130px;height:24px;border-radius:7px;background:#1c1b23;display:flex;align-items:center;gap:7px;padding:0 8px;font-size:11px`, `<span class="dot" style="background:#2fd27a"></span>${PLAT[p][0]}<span class="k" style="margin-left:auto;color:#6f6e78;font-size:10px"></span>`).querySelector('.k'));
    // chat ao lado
    const ch = el(c, 'left:944px;top:8px;right:12px;bottom:12px', '', 'pn');
    el(ch, '', 'Chat (PILI ALERTS)', 'pn-t');
    const caixa = el(ch, 'position:absolute;left:0;right:0;top:40px;bottom:8px');
    const novo = fila(caixa, 26);
    let prox = 0, i = 0;
    return (t) => {
      jh(t); jv(t);
      const s = 754 + Math.floor(t);
      aoVivo.innerHTML = `<span class="dot" style="background:#fff;opacity:${.5 + Math.sin(t * 5) * .5}"></span>AO VIVO ${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
      vh.innerHTML = `${icone('olho', 12)} ${fmt(1240 + t * 3.2)}`;
      grav.innerHTML = `<span class="dot" style="background:#ff3b4e;opacity:${.4 + Math.sin(t * 4) * .6}"></span> Gravando`;
      meters.forEach((m, k) => { m.style.height = `${(1 - onda(t, k, 1.3)) * 100}%`; });
      st.forEach((k, j) => { k.textContent = `${fmt(5800 + Math.sin(t * 2 + j) * 260)} kbps`; });
      if (t > prox) { prox = t + .7; novo(linhaChat(CHAT[i % CHAT.length]), '', 'msg'); i++; }
    };
  }

  /* ================= PILI BOT ================= */
  function bot(app) {
    const V = '#25D366';
    const c = janela(app, 'PILI BOT', '#9B5CFF');
    const lat = el(c, 'position:absolute;left:0;top:0;bottom:0;width:206px;background:#0b0a0f;border-right:1px solid rgba(255,255,255,.06);padding:14px 10px');
    el(lat, 'display:flex;align-items:center;gap:10px;font-weight:800;font-size:15px;letter-spacing:.04em;padding:2px 6px 14px', `<span style="width:30px;height:30px;border-radius:9px;background:linear-gradient(135deg,#a77bff,#7c3aed);display:grid;place-items:center;color:#fff">${P_SVG.replace('class="p"', 'width="16" height="16"')}</span>PILI BOT`);
    el(lat, '', [['qr', 'Conexão'], ['blocos', 'Fluxos'], ['recibo', 'Leads e pedidos'], ['raio', 'Regras rápidas'], ['ajuste', 'Ajustes'], ['teste', 'Simulador'], ['lista', 'Registro']].map(([i, n], k) => `<div style="display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:8px;font-size:13px;${k === 1 ? 'background:rgba(155,92,255,.16);color:#fff' : 'color:#a9a8b2'}">${icone(i, 16)}${n}</div>`).join(''));
    el(lat, `position:absolute;left:10px;right:10px;bottom:14px;padding:12px;border-radius:10px;background:#12201a;border:1px solid ${V}33;font-size:12px`, `<div style="display:flex;align-items:center;gap:8px;font-weight:700;color:${V}"><span class="dot" style="background:${V}"></span>Conectado</div><div style="color:#8fa89b;margin-top:4px">Sempre ativo · 24 h</div>`);
    // editor de fluxo
    const ed = el(c, 'left:218px;top:12px;width:640px;height:440px;background:#121118;background-image:radial-gradient(rgba(255,255,255,.07) 1px,transparent 1px);background-size:18px 18px', '', 'pn');
    el(ed, 'position:absolute;left:0;right:0;top:0;height:44px;display:flex;align-items:center;gap:8px;padding:0 12px;background:#15141b;border-bottom:1px solid rgba(255,255,255,.06)', `<b style="font-size:13px">Fluxo · Atendimento da loja</b><span style="margin-left:auto"></span><span class="bt">${icone('teste', 13)} Testar</span><span class="bt" style="background:#7c3aed;border-color:#7c3aed">${icone('mais', 13)} Novo fluxo</span>`);
    const NOS = [
      ['inicio', 'Início', 'Olá! Sou o atendente da loja.', 24, 70], ['lista', 'Menu', '1 Ver produtos · 2 Pedido · 3 Atendente', 236, 70],
      ['carrinho', 'Pedido', 'Pergunta nome e endereço', 236, 250], ['assumir', 'Atendente', 'Passa para você no WhatsApp', 448, 70], ['check', 'Fim', 'Manda o resumo do pedido', 448, 250],
    ];
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', '640'); svg.setAttribute('height', '440'); svg.style.cssText = 'position:absolute;left:0;top:0';
    ed.appendChild(svg);
    const LIG = [[0, 1], [1, 2], [1, 3], [2, 4]];
    const fios = LIG.map(([a, b]) => {
      const A = NOS[a], B = NOS[b];
      const x0 = A[3] + 168, y0 = A[4] + 40, x1 = B[3], y1 = B[4] + 40;
      const d = (b === 2) ? `M${A[3] + 84} ${A[4] + 82} C ${A[3] + 84} ${A[4] + 130}, ${B[3] + 84} ${B[4] - 50}, ${B[3] + 84} ${B[4]}` : `M${x0} ${y0} C ${x0 + 30} ${y0}, ${x1 - 30} ${y1}, ${x1} ${y1}`;
      const p = document.createElementNS(ns, 'path');
      p.setAttribute('d', d); p.setAttribute('fill', 'none'); p.setAttribute('stroke', 'rgba(167,123,255,.55)'); p.setAttribute('stroke-width', '2');
      svg.appendChild(p);
      return p;
    });
    const bola = document.createElementNS(ns, 'circle');
    bola.setAttribute('r', '5'); bola.setAttribute('fill', V); bola.style.filter = `drop-shadow(0 0 6px ${V})`;
    svg.appendChild(bola);
    const nos = NOS.map(([i, n, d, x, y]) => el(ed, `position:absolute;left:${x}px;top:${y}px;width:168px;height:82px;border-radius:11px;background:#1b1a23;border:1px solid rgba(255,255,255,.1);padding:10px 12px;transition:border-color .3s,box-shadow .3s`,
      `<div style="display:flex;align-items:center;gap:7px;font-weight:700;font-size:13px"><span style="color:#b794ff;display:flex">${icone(i, 15)}</span>${n}</div><div style="font-size:11px;color:#9897a2;margin-top:5px;line-height:1.35">${d}</div>`));
    // leads e pedidos
    const ld = el(c, 'left:218px;top:464px;width:640px;bottom:12px', '', 'pn');
    el(ld, '', `${icone('recibo', 13)} Leads e pedidos <span class="dir"><span class="bt" style="height:22px">Exportar</span></span>`, 'pn-t');
    el(ld, 'display:grid;grid-template-columns:1.2fr 1.6fr 1fr .9fr;padding:4px 14px;font-size:10px;font-weight:700;letter-spacing:.08em;color:#6f6e78', '<span>CLIENTE</span><span>PEDIDO</span><span>ENTREGA</span><span>STATUS</span>');
    const caixaL = el(ld, 'position:absolute;left:0;right:0;top:62px;bottom:6px');
    const novoL = fila(caixaL, 5);
    const LEADS = [['Maria', '2 marmitas + refri', 'Entrega'], ['João', '1 combo família', 'Retirada'], ['Bia', '3 pastéis', 'Entrega'], ['Carlos', '1 pizza grande', 'Entrega'], ['Lu', '2 açaís 500 ml', 'Retirada']];
    // simulador (celular)
    const sim = el(c, 'left:870px;top:12px;right:12px;bottom:12px;background:#0b141a', '', 'pn');
    el(sim, 'height:52px;background:#1f2c34;display:flex;align-items:center;gap:10px;padding:0 14px;font-size:13px;font-weight:600', `<span style="width:32px;height:32px;border-radius:50%;background:${V};display:grid;place-items:center;color:#05210f">${icone('carrinho', 16)}</span><div>Sua loja<div class="st" style="font-size:10.5px;font-weight:400;color:#8fa89b">online</div></div><span style="margin-left:auto;font-size:10px;color:#8fa89b;border:1px solid #2c3b44;border-radius:6px;padding:3px 7px">SIMULADOR</span>`);
    const stt = sim.querySelector('.st');
    const caixaS = el(sim, 'position:absolute;left:0;right:0;top:52px;bottom:52px');
    const novoS = fila(caixaS, 12);
    el(sim, 'position:absolute;left:10px;right:10px;bottom:10px;height:34px;border-radius:17px;background:#1f2c34;color:#6f8691;font-size:12px;display:flex;align-items:center;padding:0 14px', 'Digite uma mensagem');
    const CONV = [
      [.3, 'c', 'Oi! Vocês fazem entrega?', -1], [1.4, 'b', 'Olá! Sou o atendente da loja.<br><b>1</b> Ver produtos<br><b>2</b> Fazer pedido<br><b>3</b> Falar com atendente', 0],
      [3.2, 'c', '2', -1], [4.1, 'b', 'Perfeito! Me diga o seu nome e o que deseja.', 1], [5.8, 'c', 'Maria, 2 marmitas e um refri', -1],
      [6.9, 'b', 'Anotado, Maria! Qual o endereço de entrega?', 2], [8.6, 'c', 'Rua das Flores, 120', -1], [9.6, 'b', 'Pedido confirmado. Chega em 40 min.', 4],
    ];
    const CICLO = 13;
    let volta = -1, k = 0, ativo = -1, lead = 0;
    const caminho = { 0: [0], 1: [0, 1], 2: [1, 2], 4: [2, 4] };
    let fioAtual = null, fioT0 = 0;
    return (t) => {
      const v = Math.floor(t / CICLO), tl = t % CICLO;
      if (v !== volta) { volta = v; k = 0; caixaS.querySelector('.feed').innerHTML = ''; }
      while (k < CONV.length && tl >= CONV[k][0]) {
        const [, quem, txt, no] = CONV[k];
        novoS(`<div style="max-width:78%;margin:4px 10px;padding:7px 10px;border-radius:9px;font-size:12px;line-height:1.4;${quem === 'c' ? 'margin-left:auto;background:#005c4b' : 'background:#202c33'}">${txt}<div style="font-size:9px;color:#8fa89b;text-align:right;margin-top:2px">${quem === 'c' ? '21:4' + k + ' ✓✓' : '21:4' + k}</div></div>`, 'display:flex');
        if (no >= 0) { ativo = no; const L = LIG.findIndex(([a, b]) => b === no); fioAtual = L >= 0 ? fios[L] : null; fioT0 = t; }
        if (k === CONV.length - 1) { const [n, p, e] = LEADS[lead % LEADS.length]; novoL(`<div style="display:grid;grid-template-columns:1.2fr 1.6fr 1fr .9fr;padding:7px 14px;font-size:12px;border-top:1px solid rgba(255,255,255,.05)"><b>${n}</b><span style="color:#cfcfd6">${p}</span><span style="color:#9897a2">${e}</span><span style="color:${V};font-weight:700">Novo</span></div>`); lead++; }
        k++;
      }
      const digitando = k < CONV.length && CONV[k][1] === 'b' && tl > CONV[k][0] - .7;
      stt.textContent = digitando ? 'digitando…' : 'online';
      nos.forEach((n, i) => { const on = i === ativo; n.style.borderColor = on ? V : 'rgba(255,255,255,.1)'; n.style.boxShadow = on ? `0 0 0 3px ${V}22` : 'none'; });
      if (fioAtual) {
        const L = fioAtual.getTotalLength(), p = lim((t - fioT0) / .7);
        const pt = fioAtual.getPointAtLength(L * p);
        bola.setAttribute('cx', pt.x); bola.setAttribute('cy', pt.y); bola.style.opacity = p < 1 ? 1 : 0;
      } else bola.style.opacity = 0;
      void caminho;
    };
  }

  /* ================= PILI UPGRADE SOUND ================= */
  function upgrade(app) {
    const R = '#8b5cf6', R2 = '#b794ff', CI = '#3ee0e0';
    app.style.background = 'radial-gradient(70% 60% at 60% 30%,#1c1030,#0c0a14 70%)';
    const c = janela(app, 'PILI UPGRADE SOUND <span style="font-weight:400;color:#2fd27a;margin-left:8px;letter-spacing:0">● LIGADO</span>', R);
    const lat = el(c, 'left:12px;top:12px;width:236px;bottom:12px;background:rgba(14,11,22,.8)', '', 'pn');
    el(lat, 'padding:18px 18px 22px;display:flex;align-items:center;gap:10px', `<span style="color:${R};display:flex">${P_SVG.replace('class="p"', 'width="40" height="40"')}</span><div style="font-weight:800;font-size:15px;line-height:1.05;letter-spacing:.02em"><span style="font-size:9px;color:#8b8a94;letter-spacing:.2em">PILI</span><br>UPGRADE<br>SOUND</div>`);
    el(lat, 'padding:0 10px', [['grafico', 'Painel'], ['fone', 'Fone de ouvido'], ['mira', 'Perfil do jogo'], ['globo', 'Som 7.1'], ['trilhas', 'Equalizador'], ['ajuste', 'Configuração'], ['lista', 'Créditos']].map(([i, n], k) => `<div style="display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:9px;font-size:13px;${k ? 'color:#a9a8b2' : `background:${R}26;color:#fff;box-shadow:inset 3px 0 ${R}`}">${icone(i, 16)}${n}</div>`).join(''));
    el(lat, 'position:absolute;left:12px;right:12px;bottom:12px;padding:12px;border-radius:10px;background:#15121f;font-size:12px;line-height:1.4', '<div style="font-size:9.5px;font-weight:700;letter-spacing:.12em;color:#7a7887">PERFIL</div>FPS competitivo · Ultra<div style="font-size:9.5px;font-weight:700;letter-spacing:.12em;color:#7a7887;margin-top:8px">FONE</div>Seu headset');
    // liga/desliga
    const pw = el(c, 'left:260px;top:12px;width:360px;height:268px;background:rgba(18,13,28,.85)', '', 'pn');
    const anel = el(pw, `position:absolute;left:50%;top:24px;width:112px;height:112px;margin-left:-56px;border-radius:50%;border:3px solid ${R};display:grid;place-items:center;color:#fff;background:radial-gradient(circle,${R}55,transparent 70%)`, `<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v8M7 6a8 8 0 1 0 10 0"/></svg>`);
    el(pw, 'position:absolute;left:0;right:0;top:150px;text-align:center', '<div style="font-size:22px;font-weight:800;letter-spacing:.04em">LIGADO</div><div style="font-size:12px;color:#a9a8b2;margin-top:2px">Tratamento do som ativo</div>');
    el(pw, 'position:absolute;left:0;right:0;bottom:18px;display:flex;justify-content:center;gap:8px', '<span class="bt">Segure: original</span><span class="bt">Teste de som 3D</span>');
    // radar
    const rd = el(c, 'left:632px;top:12px;width:330px;height:268px;background:rgba(18,13,28,.85)', '', 'pn');
    el(rd, '', 'Radar de som', 'pn-t');
    const cx = 165, cy = 136, rr = 92;
    el(rd, `position:absolute;left:${cx - rr}px;top:${cy - rr}px;width:${rr * 2}px;height:${rr * 2}px;border-radius:50%;border:1px solid ${R}55;background:radial-gradient(circle,transparent 48%,${R}10 49%,transparent 50%),radial-gradient(circle,${R}18,transparent 70%)`);
    const varre = el(rd, `position:absolute;left:${cx - rr}px;top:${cy - rr}px;width:${rr * 2}px;height:${rr * 2}px;border-radius:50%;background:conic-gradient(from 0deg,${R}55,transparent 18%)`);
    [['C', 0], ['E', -60], ['D', 60], ['SE', -130], ['SD', 130]].forEach(([n, a]) => {
      const r = a * Math.PI / 180;
      el(rd, `position:absolute;left:${cx + Math.sin(r) * (rr + 14) - 13}px;top:${cy - Math.cos(r) * (rr + 14) - 13}px;width:26px;height:26px;border-radius:50%;background:#1d1828;border:1px solid ${R}66;display:grid;place-items:center;font-size:9px;font-weight:700`, n);
    });
    el(rd, `position:absolute;left:${cx - 13}px;top:${cy - 13}px;width:26px;height:26px;border-radius:50%;background:#fff;color:#111;display:grid;place-items:center`, icone('fone', 15));
    const ini = el(rd, `position:absolute;width:14px;height:14px;margin:-7px;border-radius:50%;background:#ff5c6c;box-shadow:0 0 14px #ff5c6c`);
    const rotR = el(rd, 'position:absolute;left:12px;right:12px;bottom:10px;text-align:center;font-size:11.5px;color:#d8d8de', '');
    // números
    const nm = el(c, 'left:974px;top:12px;right:12px;height:268px;background:rgba(18,13,28,.85);padding:16px', '', 'pn');
    const barra = (rot, y) => {
      el(nm, `position:absolute;left:16px;right:16px;top:${y}px;font-size:10px;font-weight:700;letter-spacing:.1em;color:#8b8a94`, rot);
      const v = el(nm, `position:absolute;right:16px;top:${y + 16}px;font-size:15px;font-weight:700`);
      const b = el(nm, `position:absolute;left:16px;right:80px;top:${y + 22}px;height:6px;border-radius:3px;background:#262233`, `<i style="position:absolute;left:0;top:0;bottom:0;border-radius:3px;background:linear-gradient(90deg,${R},${R2})"></i>`).firstChild;
      return [v, b];
    };
    const bPassos = barra('PASSOS REALÇADOS', 14), bTiro = barra('TIRO ABAIXADO', 70), bEst = barra('CONTROLE DE ESTOURO', 126);
    el(nm, 'position:absolute;left:16px;right:16px;top:190px;display:flex;justify-content:space-between;font-size:10px;font-weight:700;letter-spacing:.1em;color:#8b8a94', '<div>ATRASO<div style="font-size:15px;color:#fff;letter-spacing:0;margin-top:4px">~35 ms</div></div><div>SOM 7.1 VIRTUAL<div style="font-size:15px;color:#2fd27a;letter-spacing:0;margin-top:4px">Ligado</div></div>');
    // som ao vivo
    const sv = el(c, 'left:260px;top:292px;right:12px;height:278px;background:rgba(18,13,28,.85)', '', 'pn');
    el(sv, '', `Som ao vivo <span class="dir" style="font-size:10.5px;letter-spacing:0;color:#a9a8b2;gap:16px"><span><i class="dot" style="background:#77767f"></i> Original</span><span><i class="dot" style="background:${R2}"></i> Tratado</span><span><i class="dot" style="background:${CI}"></i> Equalização</span></span>`, 'pn-t');
    const W = 960, H = 210;
    const s2 = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s2.setAttribute('width', W); s2.setAttribute('height', H); s2.style.cssText = 'position:absolute;left:24px;top:42px';
    let grade = '';
    for (let i = 0; i < 5; i++) grade += `<line x1="30" x2="${W - 40}" y1="${12 + i * 40}" y2="${12 + i * 40}" stroke="rgba(255,255,255,.06)"/><text x="0" y="${16 + i * 40}" fill="#6f6e78" font-size="10">${-12 - i * 12}</text>`;
    ['20', '50', '100', '200', '500', '1k', '2k', '5k', '10k', '20k'].forEach((f, i) => { grade += `<text x="${30 + i * ((W - 70) / 9)}" y="${H - 2}" fill="#6f6e78" font-size="10" text-anchor="middle">${f}</text>`; });
    s2.innerHTML = grade + `<path class="o" fill="none" stroke="#77767f" stroke-width="1.5"/><path class="a" fill="${R}22" stroke="none"/><path class="t" fill="none" stroke="${R2}" stroke-width="2"/><path class="e" fill="none" stroke="${CI}" stroke-width="2" stroke-dasharray="5 4"/>`;
    sv.appendChild(s2);
    const [po, pa2, pt, pe] = ['.o', '.a', '.t', '.e'].map((q) => s2.querySelector(q));
    // botões giratórios
    const kn = el(c, 'left:260px;top:582px;right:12px;bottom:12px;background:rgba(18,13,28,.85);display:flex;align-items:center;justify-content:space-around', '', 'pn');
    const BOT = [['CONTROLE DE TIRO', .27, '27%'], ['GRAVES', .5, '0.0 dB'], ['PASSOS', .82, '+8.0 dB'], ['AGUDOS', .5, '0.0 dB'], ['VOLUME', .62, '+3.0 dB']];
    const knobs = BOT.map(([n, v, txt]) => {
      const k = el(kn, 'display:flex;align-items:center;gap:12px', `<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="#16121f" stroke="#2a2438" stroke-width="5"/><circle class="arc" cx="32" cy="32" r="24" fill="none" stroke="${R}" stroke-width="5" stroke-linecap="round" transform="rotate(135 32 32)" stroke-dasharray="0 999"/><circle class="pt" r="4" fill="#fff"/></svg><div style="font-size:10px;font-weight:700;letter-spacing:.1em;color:#8b8a94">${n}<div class="v" style="font-size:15px;color:#fff;letter-spacing:0;margin-top:3px">${txt}</div></div>`);
      return { arc: k.querySelector('.arc'), pt: k.querySelector('.pt'), v };
    });
    const curva = (fn) => { let d = ''; for (let i = 0; i <= 60; i++) { const x = 30 + i * ((W - 70) / 60); d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${fn(i / 60, x).toFixed(1)}`; } return d; };
    const DIR = ['atrás à esquerda', 'à esquerda', 'na frente', 'à direita', 'atrás à direita'];
    return (t) => {
      anel.style.boxShadow = `0 0 ${24 + Math.sin(t * 2) * 10}px ${R}88`;
      varre.style.transform = `rotate(${(t * 90) % 360}deg)`;
      const a = Math.sin(t * .5) * 2.4 + Math.PI;
      ini.style.left = `${cx + Math.sin(a) * rr * .68}px`; ini.style.top = `${cy - Math.cos(a) * rr * .68}px`;
      const deg = ((a * 180 / Math.PI) % 360 + 360) % 360;
      rotR.innerHTML = `${icone('passos', 14, '#ff8a96')} Passos ${DIR[Math.min(4, Math.max(0, Math.round(((deg + 180) % 360 - 30) / 75)))]}`;
      const pv = .62 + Math.sin(t * 1.3) * .08;
      bPassos[0].textContent = `${Math.round(pv * 100)}%`; bPassos[1].style.width = `${pv * 100}%`;
      bTiro[0].textContent = `−${(7.5 + Math.sin(t * 2.1) * 1.2).toFixed(1)} dB`; bTiro[1].style.width = `${55 + Math.sin(t * 2.1) * 8}%`;
      bEst[0].textContent = `−${(2.8 + Math.sin(t * 1.7) * .6).toFixed(1)} dB`; bEst[1].style.width = `${30 + Math.sin(t * 1.7) * 6}%`;
      const ruido = (u, x) => Math.sin(x * .05 + t * 3) * 6 + Math.sin(x * .13 - t * 5) * 4 + Math.sin(x * .021 + t) * 8;
      po.setAttribute('d', curva((u, x) => 70 + Math.sin(u * 7 + 1) * 18 + ruido(u, x) + u * 40));
      const tr = (u, x) => 56 + Math.sin(u * 7 + 1) * 10 + ruido(u, x) * .7 - Math.exp(-((u - .62) ** 2) / .012) * 34 + u * 26;
      pt.setAttribute('d', curva(tr));
      pa2.setAttribute('d', curva(tr) + `L${W - 40} ${H - 20}L30 ${H - 20}Z`);
      pe.setAttribute('d', curva((u) => 100 - Math.exp(-((u - .62) ** 2) / .012) * 40 + Math.exp(-((u - .12) ** 2) / .004) * 14));
      knobs.forEach((k, i) => {
        const v = lim(BOT[i][1] + (i === 2 ? Math.sin(t * 1.3) * .04 : 0));
        const L = 2 * Math.PI * 24 * .75;
        k.arc.setAttribute('stroke-dasharray', `${L * v} 999`);
        const ang = (135 + 270 * v) * Math.PI / 180;
        k.pt.setAttribute('cx', 32 + Math.cos(ang) * 24); k.pt.setAttribute('cy', 32 + Math.sin(ang) * 24);
      });
    };
  }

  /* ================= PILI AUDIO (PILI Sound) ================= */
  function audio(app) {
    const R = '#a77bff', A = '#FFB020';
    app.style.background = '#0d0b13';
    const c = janela(app, 'PILI SOUND <span style="font-weight:400;color:#2fd27a;margin-left:10px;letter-spacing:0">● MOTOR</span><span style="font-weight:400;color:#2fd27a;margin-left:10px;letter-spacing:0">● 2 PCs conectados</span>', R);
    const trilha = (pai, y, [nome, origem, cor, rota], i) => {
      const l = el(pai, `position:absolute;left:12px;right:12px;top:${y}px;height:50px;border-radius:9px;background:#1a1822;display:flex;align-items:center;gap:12px;padding:0 12px`,
        `<span style="width:30px;height:30px;border-radius:8px;background:${cor}22;color:${cor};display:grid;place-items:center">${icone(origem, 16)}</span><div style="width:120px;font-size:12.5px;font-weight:600">${nome}<div style="font-size:10.5px;color:#8b8a94;font-weight:400">faixa ${i + 1}</div></div>`);
      const m = el(l, 'flex:1;height:8px', '<i style="top:0"></i>', 'medidor');
      el(l, 'width:90px;height:3px;border-radius:2px;background:#2c2b35;position:relative', `<span style="position:absolute;top:-5px;left:${55 + i * 7}%;width:13px;height:13px;border-radius:50%;background:#fff"></span>`);
      el(l, `font-size:10.5px;color:${R};border:1px solid ${R}55;border-radius:6px;padding:3px 8px;white-space:nowrap`, rota);
      return m.querySelector('i');
    };
    const env = el(c, 'left:12px;top:12px;width:850px;height:400px', '', 'pn');
    el(env, '', 'Enviar <span style="font-weight:400;letter-spacing:0;text-transform:none;color:#6f6e78">fontes deste PC — escolha o que vai para o outro PC</span>', 'pn-t');
    const ENV = [['Jogo', 'pc', '#3D8BFF', '→ PC-LIVE'], ['Discord', 'chat', '#5865F2', '→ PC-LIVE'], ['Música', 'volume', A, '→ PC-LIVE'], ['Navegador', 'globo', '#2fd27a', '→ PC-LIVE'], ['Microfone', 'mic', '#ff5c6c', '→ PC-LIVE · OBS'], ['Alertas', 'sino', R, '→ PC-LIVE']];
    const mEnv = ENV.map((d, i) => trilha(env, 40 + i * 58, d, i));
    const rec = el(c, 'left:12px;top:424px;width:850px;bottom:12px', '', 'pn');
    el(rec, '', 'Receber <span style="font-weight:400;letter-spacing:0;text-transform:none;color:#6f6e78">faixas que chegam do outro PC — todas aparecem no OBS</span>', 'pn-t');
    const REC = [['Chat de voz', 'equipe', '#5865F2', 'OBS · faixa 7'], ['Jogo do PC-JOGO', 'pc', '#3D8BFF', 'OBS · faixa 8'], ['Retorno', 'fone', A, 'Fone']];
    const mRec = REC.map((d, i) => trilha(rec, 40 + i * 58, d, i + 6));
    // rede
    const rede = el(c, 'left:874px;top:12px;right:12px;height:330px', '', 'pn');
    el(rede, '', 'Rede', 'pn-t');
    el(rede, 'padding:0 14px;font-size:10px;font-weight:700;letter-spacing:.1em;color:#7a7887', `NOME DESTE PC<div style="margin:6px 0 12px;height:32px;border-radius:7px;background:#0f0e15;border:1px solid rgba(255,255,255,.08);display:flex;align-items:center;padding:0 10px;font-size:12.5px;color:#fff;letter-spacing:0;font-weight:500">PC-JOGO</div>PAPEL DESTE PC<div style="margin:6px 0 12px;display:flex;border-radius:7px;overflow:hidden;border:1px solid rgba(255,255,255,.08);letter-spacing:.08em"><span style="flex:1;text-align:center;padding:8px;background:${R};color:#fff">MASTER</span><span style="flex:1;text-align:center;padding:8px;color:#8b8a94">SLAVE</span></div>PCs ENCONTRADOS NA REDE`);
    const achado = el(rede, 'margin:6px 14px 12px;height:40px;border-radius:7px;background:#12201a;border:1px solid #2fd27a44;display:flex;align-items:center;gap:10px;padding:0 10px;font-size:12.5px', `${icone('pc', 16, '#2fd27a')}<b>PC-LIVE</b><span class="ms" style="margin-left:auto;font-size:11px;color:#8fa89b"></span>`).querySelector('.ms');
    el(rede, 'padding:0 14px;display:flex;align-items:center;gap:10px;font-size:12px', `<div style="flex:1"><b>Conectar sozinho</b><div style="font-size:10.5px;color:#8b8a94">o MASTER liga no SLAVE sozinho</div></div><span class="chave on" style="--ac:${R}"></span>`);
    const atr = el(rede, 'margin:14px 14px 0;font-size:10px;font-weight:700;letter-spacing:.1em;color:#7a7887', `ATRASO DA REDE · <span class="v">30 ms</span><div style="margin-top:10px;height:4px;border-radius:2px;background:linear-gradient(90deg,${R} 30%,#2c2b35 30%);position:relative"><span style="position:absolute;left:30%;top:-5px;width:14px;height:14px;margin-left:-7px;border-radius:50%;background:#fff"></span></div>`);
    void atr;
    const sis = el(c, 'left:874px;top:354px;right:12px;bottom:12px', '', 'pn');
    el(sis, '', 'Sistema', 'pn-t');
    el(sis, 'padding:0 14px', [['VB-CABLE', 'instalado'], ['Complemento do OBS', 'instalado'], ['Abrir junto com o Windows', '']].map(([n, s], i) => `<div style="display:flex;align-items:center;gap:10px;padding:11px 0;border-top:${i ? '1px solid rgba(255,255,255,.06)' : '0'};font-size:12.5px"><div style="flex:1"><b>${n}</b>${s ? `<div style="font-size:10.5px;color:#2fd27a">${s}</div>` : '<div style="font-size:10.5px;color:#8b8a94">fica rodando perto do relógio</div>'}</div>${s ? icone('check', 16, '#2fd27a') : `<span class="chave on" style="--ac:${R}"></span>`}</div>`).join(''));
    return (t) => {
      mEnv.forEach((m, i) => { m.style.width = `${(1 - onda(t, i, i === 2 ? .6 : 1.2)) * 100}%`; });
      mRec.forEach((m, i) => { m.style.width = `${(1 - onda(t, i + 9) * .92) * 100}%`; });
      achado.textContent = `conectado · ${Math.round(29 + Math.sin(t * 1.7) * 2)} ms`;
    };
  }

  /* ---------- peças que saem da tela em 3D ---------- */
  const SAI = {
    alerts: [['NOVO SEGUIDOR', '<b>mari.lives</b> começou a seguir', 'coracao', '#9B5CFF', 'left:-2%;top:58%']],
    stream: [['AO VIVO EM 4 PLATAFORMAS', '<b>TikTok · YouTube · Twitch · Kick</b>', 'antena', '#3D8BFF', 'right:-2%;top:8%']],
    bot: [['NOVO PEDIDO', '<b>Maria</b> · 2 marmitas · entrega', 'carrinho', '#25D366', 'right:-2%;top:58%']],
    upgrade: [['PASSOS DO INIMIGO', '<b>+8 dB</b> · atrás à esquerda', 'passos', '#FF3B5C', 'right:-2%;top:40%']],
    audio: [['DOIS PCs, UM SÓ SOM', '<b>PC-LIVE</b> conectado · 30 ms', 'wifi', '#FFB020', 'left:36%;top:-5%']],
  };
  const MONTA = { alerts, stream, bot, upgrade, audio };

  /* ---------- liga cada tela na página ---------- */
  const telas = [];
  document.querySelectorAll('.app-tela').forEach((box) => {
    const id = box.dataset.tela;
    if (!MONTA[id]) return;
    const app = el(box, '', '', 'app');
    const atualiza = MONTA[id](app);
    const jan = box.closest('.janela-3d');
    const sai = (SAI[id] || []).map(([rot, txt, ic, cor, pos]) => el(jan, pos, `<span class="ic" style="background:${cor}">${icone(ic, 20)}</span><div><small>${rot}</small>${txt}</div>`, 'sai-3d'));
    const T = { box, app, atualiza, jan, sai, vis: false, t: 0, sec: box.closest('section') };
    // no celular a tela fica maior que o espaço e vai passeando de um lado ao outro
    const mede = () => {
      const w = box.clientWidth;
      T.cel = w < 620;
      T.esc = T.cel ? Math.min(.52, 620 / 1280) : w / 1280;
      box.style.aspectRatio = T.cel ? 'auto' : '';
      box.style.height = T.cel ? `${Math.round(760 * T.esc)}px` : '';
      T.sobra = Math.max(0, 1280 * T.esc - w);
      app.style.transform = `translateX(${-(T.pan || 0) * T.sobra}px) scale(${T.esc})`;
    };
    new ResizeObserver(mede).observe(box);
    new IntersectionObserver(([e]) => { T.vis = e.isIntersecting; }, { rootMargin: '120px' }).observe(box);
    jan.addEventListener('pointermove', (e) => {
      const r = jan.getBoundingClientRect();
      jan.style.setProperty('--mx', `${e.clientX - r.left}px`);
      jan.style.setProperty('--my', `${e.clientY - r.top}px`);
      T.mx = (e.clientX - r.left) / r.width - .5; T.my = (e.clientY - r.top) / r.height - .5;
    }, { passive: true });
    jan.addEventListener('pointerleave', () => { T.mx = 0; T.my = 0; });
    T.mx = 0; T.my = 0; T.rx = 24; T.ry = 0; T.s = .9;
    telas.push(T);
    atualiza(0);
  });

  let antes = 0;
  function quadro(agora) {
    const dt = Math.min(.1, antes ? (agora - antes) / 1000 : .016); antes = agora;
    if (!document.body.classList.contains('em-filme')) {
      const k = 1 - Math.exp(-dt * 6);
      const incl = parseFloat(document.documentElement.style.getPropertyValue('--incl-x')) || 0;
      for (const T of telas) {
        if (!T.vis) continue;
        T.t += dt;
        T.atualiza(T.t);
        if (T.cel) {
          T.pan = (1 - Math.cos(T.t * .32)) / 2;
          T.app.style.transform = `translateX(${(-T.pan * T.sobra).toFixed(1)}px) scale(${T.esc})`;
        }
        // a tela "levanta" conforme entra na tela do navegador
        const r = T.box.getBoundingClientRect();
        const p = lim((innerHeight - r.top) / (innerHeight * .75));
        const rx = (1 - p) * 26 - T.my * 4, ry = T.mx * 6 + incl * 8, s = .88 + p * .12;
        T.rx += (rx - T.rx) * k; T.ry += (ry - T.ry) * k; T.s += (s - T.s) * k;
        T.jan.style.setProperty('--rx', `${T.rx.toFixed(2)}deg`);
        T.jan.style.setProperty('--ry', `${T.ry.toFixed(2)}deg`);
        T.jan.style.setProperty('--s', T.s.toFixed(4));
        T.sai.forEach((s2, i) => {
          const q = lim((p - .55) / .35);
          s2.style.opacity = q;
          s2.style.transform = `translateZ(${(40 + q * 60).toFixed(1)}px) translateY(${((1 - q) * 30 + Math.sin(T.t * 1.4 + i) * 5).toFixed(1)}px)`;
        });
      }
    }
    requestAnimationFrame(quadro);
  }
  requestAnimationFrame(quadro);
})();
