// XZERO 30D — boneco animado (rig 2D). Ângulos em graus, tela: 0 = direita, 90 = baixo, -90 = cima.
(function (root) {
  var L = { t: 36, ua: 19, fa: 18, th: 25, sh: 24, ft: 8, head: 8 };
  var NEUTRAL = { t: -90, b: 0, h: 0, ua1: 90, fa1: 90, ua2: 90, fa2: 90, th1: 90, sh1: 90, ft1: 0, th2: 90, sh2: 90, ft2: 0, hw: 0, sw: 0, ox: 0, oy: 0 };
  var rad = function (d) { return d * Math.PI / 180; };
  var pt = function (p, ang, len) { return [p[0] + Math.cos(rad(ang)) * len, p[1] + Math.sin(rad(ang)) * len]; };

  function full(p) { var o = {}; for (var k in NEUTRAL) o[k] = (p && p[k] != null) ? p[k] : NEUTRAL[k]; return o; }
  function lerp(a, b, k) { var o = {}; for (var key in NEUTRAL) o[key] = a[key] + (b[key] - a[key]) * k; return o; }

  // calcula juntas com quadril na origem
  function joints(p) {
    var hip = [0, 0];
    var neck = pt(hip, p.t, L.t);
    var perpT = p.t + 90; // perpendicular ao tronco (largura em vista frontal)
    var hip1 = pt(hip, perpT, p.hw), hip2 = pt(hip, perpT, -p.hw);
    var sh1 = pt(neck, perpT, p.sw), sh2 = pt(neck, perpT, -p.sw);
    var headC = pt(neck, p.t + p.h, L.head + 4);
    var el1 = pt(sh1, p.ua1, L.ua), ha1 = pt(el1, p.fa1, L.fa);
    var el2 = pt(sh2, p.ua2, L.ua), ha2 = pt(el2, p.fa2, L.fa);
    var kn1 = pt(hip1, p.th1, L.th), an1 = pt(kn1, p.sh1, L.sh), to1 = pt(an1, p.ft1, L.ft);
    var kn2 = pt(hip2, p.th2, L.th), an2 = pt(kn2, p.sh2, L.sh), to2 = pt(an2, p.ft2, L.ft);
    var mid = pt(pt(hip, p.t, L.t / 2), p.t - 90, p.b); // controle da curva da coluna
    return { hip: hip, neck: neck, mid: mid, headC: headC, sh1: sh1, sh2: sh2, el1: el1, ha1: ha1, el2: el2, ha2: ha2,
      hip1: hip1, hip2: hip2, kn1: kn1, an1: an1, to1: to1, kn2: kn2, an2: an2, to2: to2 };
  }

  function shift(J, dx, dy) { var o = {}; for (var k in J) o[k] = [J[k][0] + dx, J[k][1] + dy]; return o; }

  // anchor: { j: 'an1', x: 100, y: 118 }
  function place(p, anchor) {
    var J = joints(p);
    var a = J[anchor.j];
    return shift(J, anchor.x - a[0] + (p.ox || 0), anchor.y - a[1] + (p.oy || 0));
  }

  var C = { near: '#FF5A36', far: '#A9381F', skin: '#F6DCC8', hair: '#2B1B14', shorts: '#26262E', focus: '#C6F432', prop: '#8A8A96', floor: '#2E2E36' };

  function ln(a, b, w, c) { return '<line x1="' + a[0].toFixed(1) + '" y1="' + a[1].toFixed(1) + '" x2="' + b[0].toFixed(1) + '" y2="' + b[1].toFixed(1) + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"/>'; }

  function focusSpot(J, m, p) {
    if (!m) return '';
    var spot, r = 7;
    var back = p.t - 90 + 180; // lado de trás do tronco (personagem olha p/ direita)
    if (m === 'gluteo') spot = pt(pt(J.hip, back, 5), p.t, 2);
    else if (m === 'quad') spot = pt(pt(J.hip1, p.th1, L.th * 0.5), p.th1 - 90, 3);
    else if (m === 'posterior') spot = pt(pt(J.hip1, p.th1, L.th * 0.5), p.th1 + 90, 3);
    else if (m === 'core') { spot = pt(J.hip, p.t, L.t * 0.45); r = 8; }
    else if (m === 'costas') spot = pt(pt(J.hip, p.t, L.t * 0.72), back, 4);
    else if (m === 'peito') spot = pt(pt(J.hip, p.t, L.t * 0.78), back + 180, 4);
    else if (m === 'ombro') { spot = J.sh1; r = 6; }
    else if (m === 'triceps') { spot = [(J.sh1[0] + J.el1[0]) / 2, (J.sh1[1] + J.el1[1]) / 2]; r = 5; }
    else if (m === 'panturrilha') { spot = [(J.kn1[0] + J.an1[0]) / 2, (J.kn1[1] + J.an1[1]) / 2]; r = 5; }
    else if (m === 'mobilidade') { spot = pt(J.hip, p.t, L.t * 0.6); r = 9; }
    if (!spot) return '';
    return '<circle cx="' + spot[0].toFixed(1) + '" cy="' + spot[1].toFixed(1) + '" r="' + r + '" fill="' + C.focus + '" opacity="0.55"/>';
  }

  function props(list, J) {
    var s = '';
    (list || []).forEach(function (pr) {
      if (pr.t === 'wall') s += '<rect x="' + pr.x + '" y="-12" width="6" height="132" fill="#22222A"/>';
      if (pr.t === 'chair') s += '<rect x="' + pr.x + '" y="' + (120 - (pr.h || 26)) + '" width="' + (pr.w || 26) + '" height="' + (pr.h || 26) + '" rx="3" fill="#2A2A33" stroke="#3A3A45"/>';
      if (pr.t === 'db1' || pr.t === 'db') { s += db(J.ha1); }
      if (pr.t === 'db') { s += db(J.ha2); }
      if (pr.t === 'band') s += '<line x1="' + J.kn1[0].toFixed(1) + '" y1="' + J.kn1[1].toFixed(1) + '" x2="' + J.kn2[0].toFixed(1) + '" y2="' + J.kn2[1].toFixed(1) + '" stroke="' + C.focus + '" stroke-width="2.5"/>';
      if (pr.t === 'bandAnk') s += '<line x1="' + J.an1[0].toFixed(1) + '" y1="' + J.an1[1].toFixed(1) + '" x2="' + J.an2[0].toFixed(1) + '" y2="' + J.an2[1].toFixed(1) + '" stroke="' + C.focus + '" stroke-width="2.5"/>';
      if (pr.t === 'bandHands') s += '<line x1="' + J.ha1[0].toFixed(1) + '" y1="' + J.ha1[1].toFixed(1) + '" x2="' + J.ha2[0].toFixed(1) + '" y2="' + J.ha2[1].toFixed(1) + '" stroke="' + C.focus + '" stroke-width="2.5"/>';
      if (pr.t === 'mat') s += '<rect x="25" y="118" width="150" height="4" rx="2" fill="#3A2420"/>';
      if (pr.t === 'rect') s += '<rect x="' + pr.x + '" y="' + pr.y + '" width="' + pr.w + '" height="' + pr.h + '" rx="3" fill="#2A2A33" stroke="#3A3A45"/>';
      if (pr.t === 'line') s += '<line x1="' + pr.x1 + '" y1="' + pr.y1 + '" x2="' + pr.x2 + '" y2="' + pr.y2 + '" stroke="' + (pr.c || '#3A3A45') + '" stroke-width="' + (pr.w || 4) + '" stroke-linecap="round"/>';
      if (pr.t === 'bar') { var b = J[pr.j || 'ha1']; s += '<circle cx="' + (b[0] + (pr.dx || 0)).toFixed(1) + '" cy="' + (b[1] + (pr.dy || 0)).toFixed(1) + '" r="' + (pr.r || 9) + '" fill="#1E1E24" stroke="' + C.prop + '" stroke-width="2.5"/>'; }
      if (pr.t === 'roller') { var q = J[pr.j]; s += '<circle cx="' + (q[0] + (pr.dx || 0)).toFixed(1) + '" cy="' + (q[1] + (pr.dy || 0)).toFixed(1) + '" r="' + (pr.r || 6) + '" fill="#5B6CFF" opacity="0.9"/>'; }
      if (pr.t === 'cable') { var e = J[pr.j || 'ha1']; s += '<line x1="' + pr.x + '" y1="' + pr.y + '" x2="' + e[0].toFixed(1) + '" y2="' + e[1].toFixed(1) + '" stroke="' + (pr.band ? C.focus : '#C9C9D2') + '" stroke-width="' + (pr.band ? 2.5 : 1.5) + '"/><circle cx="' + pr.x + '" cy="' + pr.y + '" r="3.5" fill="#55555F"/>'; }
      if (pr.t === 'plat') { var a = J[pr.j || 'an1'], ang = (pr.ang || 0) * Math.PI / 180, dx = Math.cos(ang) * 14, dy = Math.sin(ang) * 14, o = pr.off || 0; s += '<line x1="' + (a[0] - dx + o).toFixed(1) + '" y1="' + (a[1] - dy).toFixed(1) + '" x2="' + (a[0] + dx + o).toFixed(1) + '" y2="' + (a[1] + dy).toFixed(1) + '" stroke="#55555F" stroke-width="5" stroke-linecap="round"/>'; }
      if (pr.t === 'banco') { var hp = J.hip, nk = J.neck, vx = nk[0] - hp[0], vy = nk[1] - hp[1], L0 = Math.sqrt(vx * vx + vy * vy) || 1, px = -vy / L0, py = vx / L0; if (py < 0) { px = -px; py = -py; } var off = 8, ext = pr.ext || 0.2;
        var x1 = hp[0] - vx * ext + px * off, y1 = hp[1] - vy * ext + py * off, x2 = nk[0] + vx * 0.05 + px * off, y2 = nk[1] + vy * 0.05 + py * off;
        s += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#3A3A45" stroke-width="6" stroke-linecap="round"/>';
        var lx = hp[0] + px * off; s += '<line x1="' + lx.toFixed(1) + '" y1="' + (hp[1] + py * off).toFixed(1) + '" x2="' + lx.toFixed(1) + '" y2="120" stroke="#3A3A45" stroke-width="4"/>'; }
    });
    return s;
  }
  function db(h) { return '<rect x="' + (h[0] - 6).toFixed(1) + '" y="' + (h[1] - 2.5).toFixed(1) + '" width="12" height="5" rx="2" fill="' + C.prop + '"/>'; }

  function figure(p, ex) {
    var J = place(p, ex.anchor || { j: 'an1', x: 100, y: 118 });
    var s = '';
    var BACK = { wall: 1, chair: 1, mat: 1, rect: 1, line: 1, banco: 1 };
    var behind = (ex.props || []).filter(function (x) { return BACK[x.t]; });
    var front = (ex.props || []).filter(function (x) { return !BACK[x.t]; });
    s += '<line x1="10" y1="120" x2="190" y2="120" stroke="' + C.floor + '" stroke-width="2"/>';
    s += props(behind, J);
    // membros de trás
    s += ln(J.sh2, J.el2, 6, C.far) + ln(J.el2, J.ha2, 5.5, C.far);
    s += ln(J.hip2, J.kn2, 8, C.far) + ln(J.kn2, J.an2, 7, C.far) + ln(J.an2, J.to2, 5, C.far);
    // tronco (curvo)
    s += '<path d="M' + J.hip[0].toFixed(1) + ' ' + J.hip[1].toFixed(1) + ' Q' + J.mid[0].toFixed(1) + ' ' + J.mid[1].toFixed(1) + ' ' + J.neck[0].toFixed(1) + ' ' + J.neck[1].toFixed(1) + '" stroke="' + C.near + '" stroke-width="' + (p.sw > 3 ? 16 : 12) + '" fill="none" stroke-linecap="round"/>';
    // short
    s += ln(J.hip1, pt(J.hip1, p.th1, 9), 9.5, C.shorts) + (p.hw > 2 ? ln(J.hip2, pt(J.hip2, p.th2, 9), 9.5, C.shorts) : '');
    s += focusSpot(J, ex.m, p);
    // cabeça
    var hc = J.headC;
    var hairBack = pt(hc, p.t + p.h + 180 - 60, 7);
    if (p.sw > 3) s += '<circle cx="' + hc[0].toFixed(1) + '" cy="' + pt(hc, p.t, 7)[1].toFixed(1) + '" r="4" fill="' + C.hair + '"/>';
    else s += '<ellipse cx="' + hairBack[0].toFixed(1) + '" cy="' + hairBack[1].toFixed(1) + '" rx="4" ry="6" fill="' + C.hair + '" transform="rotate(' + (p.t + p.h + 90).toFixed(0) + ' ' + hairBack[0].toFixed(1) + ' ' + hairBack[1].toFixed(1) + ')"/>';
    s += '<circle cx="' + hc[0].toFixed(1) + '" cy="' + hc[1].toFixed(1) + '" r="' + L.head + '" fill="' + C.skin + '"/>';
    s += '<path d="M' + pt(hc, p.t + p.h - 90 - 60, L.head)[0].toFixed(1) + ' ' + pt(hc, p.t + p.h - 90 - 60, L.head)[1].toFixed(1) + ' A8 8 0 0 0 ' + pt(hc, p.t + p.h + 90 + 60, L.head)[0].toFixed(1) + ' ' + pt(hc, p.t + p.h + 90 + 60, L.head)[1].toFixed(1) + '" fill="' + C.hair + '"/>';
    // membros da frente
    s += ln(J.hip1, J.kn1, 8, C.near) + ln(J.kn1, J.an1, 7, C.near) + ln(J.an1, J.to1, 5, C.near);
    s += ln(J.hip1, pt(J.hip1, p.th1, 9), 9.5, C.shorts);
    s += ln(J.sh1, J.el1, 6, C.near) + ln(J.el1, J.ha1, 5.5, C.near);
    s += props(front, J);
    return s;
  }

  function ease(k) { return 0.5 - 0.5 * Math.cos(Math.PI * k); }

  // fase 0..1 do ciclo → pose
  function poseAt(ex, phase) {
    var A = full(ex.A), B = full(ex.B || ex.A);
    var k;
    if (ex.hold) k = 0.08 * (0.5 - 0.5 * Math.cos(2 * Math.PI * phase)); // respiração
    else k = ease(phase < 0.5 ? phase * 2 : 2 - phase * 2);
    return lerp(A, B, k);
  }

  function svg(ex, phase) {
    return '<svg viewBox="0 -12 200 140" xmlns="http://www.w3.org/2000/svg">' + figure(poseAt(ex, phase || 0), ex) + '</svg>';
  }

  root.XZRig = { svg: svg, figure: figure, poseAt: poseAt };
  if (typeof module !== 'undefined') module.exports = root.XZRig;
})(typeof window !== 'undefined' ? window : globalThis);

/* Mapa do corpo com semáforo — usado no app e na página de vendas */
(function (root) {
  var COR = { verde: '#3DDC97', amarelo: '#FFC53D', vermelho: '#FF4D4D' };
  var ORD = { vermelho: 0, amarelo: 1, verde: 2 };
  var REG = [
    { k: 'ombros', n: 'Ombros', t: ['ombro', 'flexoes'], dor: 'ombro', p: [[63, 78], [137, 78]] },
    { k: 'coluna', n: 'Meio das costas', t: ['toracica'], p: [[100, 100]] },
    { k: 'core', n: 'Core e lombar', t: ['prancha', 'plateral'], dor: 'lombar', p: [[100, 140]] },
    { k: 'quadril', n: 'Quadril e glúteo', t: ['thomas', 'aslr', 'unipodal'], p: [[80, 172], [120, 172]] },
    { k: 'joelhos', n: 'Joelhos', t: ['agach', 'stepdown', 'sentar'], dor: 'joelho', p: [[84, 236], [116, 236]] },
    { k: 'tornozelos', n: 'Tornozelos', t: ['tornozelo'], p: [[86, 296], [114, 296]] }
  ];
  // cores: { idTeste: 'verde'|'amarelo'|'vermelho' }, dor: ['joelho', ...]
  function regioes(cores, dor) {
    cores = cores || {}; dor = dor || [];
    return REG.map(function (r) {
      var c = null;
      r.t.forEach(function (id) { var x = cores[id]; if (x && (c === null || ORD[x] < ORD[c])) c = x; });
      return { k: r.k, n: r.n, p: r.p, cor: c, dor: !!(r.dor && dor.indexOf(r.dor) >= 0) };
    });
  }
  var CORPO = '<g fill="#232329" stroke="#3a3a44" stroke-width="1.5" stroke-linejoin="round">' +
    '<circle cx="100" cy="30" r="17"/>' +
    '<path d="M92 46h16v10H92z"/>' +
    '<path d="M70 62c8-7 52-7 60 0l6 14c2 10-3 22-6 30l-2 46c2 8 6 14 6 22l-34 4-34-4c0-8 4-14 6-22l-2-46c-3-8-8-20-6-30z"/>' +
    '<path d="M64 66c-8 4-12 12-13 22l-6 44c-1 10-2 20-1 30l8 1c2-10 4-20 6-29l9-38z"/>' +
    '<path d="M136 66c8 4 12 12 13 22l6 44c1 10 2 20 1 30l-8 1c-2-10-4-20-6-29l-9-38z"/>' +
    '<path d="M66 176c-3 18-2 40 2 58 2 14 2 30 4 46l4 18h18l-2-18c0-18 2-36 3-52l5-46z"/>' +
    '<path d="M134 176c3 18 2 40-2 58-2 14-2 30-4 46l-4 18h-18l2-18c0-18-2-36-3-52l-5-46z"/>' +
    '</g>';
  function svg(regs, opt) {
    opt = opt || {};
    var dots = regs.map(function (r) {
      var c = r.cor ? COR[r.cor] : '#55555e';
      return r.p.map(function (pt) {
        return (r.cor === 'vermelho' ? '<circle class="xz-pulsa" cx="' + pt[0] + '" cy="' + pt[1] + '" r="13" fill="' + c + '" opacity=".35"/>' : '') +
          '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="' + (r.cor ? 8 : 6) + '" fill="' + c + '" stroke="#0B0B0D" stroke-width="2.5"/>' +
          (r.dor ? '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="12" fill="none" stroke="#FF4D4D" stroke-width="1.5" stroke-dasharray="3 3"/>' : '');
      }).join('');
    }).join('');
    return '<svg viewBox="30 4 140 312" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + (opt.label || 'Mapa do corpo com as cores dos testes') + '">' + CORPO + dots + '</svg>';
  }
  root.XZMapa = { regioes: regioes, svg: svg, COR: COR, ROT: { verde: 'Livre', amarelo: 'Atenção', vermelho: 'Travado' } };
})(typeof window !== 'undefined' ? window : globalThis);
