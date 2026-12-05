/* XZERO 30D — app (React 18 + htm, sem Babel) — Sistema Mestre de Prescrição XZERO CAOS */
(function () {
  'use strict';
  // ================== CONFIGURAÇÃO (Andrews edita aqui) ==================
  var CONFIG = {
    CODIGOS: ['XZERO30'],            // códigos de acesso aceitos (entregue ao comprador)
    WHATS: '5547992382829',          // suporte no WhatsApp
    INSTA: 'andrewsnotargiacomo',
    MARCA: 'XZERO CAOS'
  };
  // =======================================================================

  var h = React.createElement, html = htm.bind(h);
  var useState = React.useState, useEffect = React.useEffect, useRef = React.useRef, useMemo = React.useMemo;
  var D = window.XZData, EX = D.EX, SEMANAS = D.SEMANAS, TREINOS = D.TREINOS, DIAS = D.DIAS, TRILHAS = D.TRILHAS;
  function trilhaDe(st) { var id = st && st.trilha; for (var i = 0; i < TRILHAS.length; i++) if (TRILHAS[i].id === id) return TRILHAS[i]; return TRILHAS[0]; }
  function ele(st) { return st && st.trilha === 'homens'; }
  var KEY = 'xzero30d_v1';

  // ---------- utilidades ----------
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function hojeISO(off) { var d = new Date(); if (off) d.setDate(d.getDate() + off); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function addDias(iso, n) { var p = iso.split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2]); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function dataBR(iso) { return iso ? iso.split('-').reverse().join('/') : ''; }
  var MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  function saudacao() { var hr = new Date().getHours(); return hr < 12 ? 'Bom dia' : hr < 18 ? 'Boa tarde' : 'Boa noite'; }
  function dataLonga() { var d = new Date(); return d.getDate() + ' de ' + MESES[d.getMonth()]; }
  function fmtSeg(s) { s = Math.max(0, Math.round(s)); var m = Math.floor(s / 60); return m ? m + ':' + pad(s % 60) : s + ' s'; }
  function fmtDur(s) { return s >= 60 ? Math.round(s / 60) + ' min' : s + ' s'; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function r05(v) { return Math.round(v * 2) / 2; }
  function nomeEx(it) { return it.nome || (EX[it.id] && EX[it.id].nome) || ''; }

  var PADRAO = { v: 1, acesso: false, nome: '', idade: null, trilha: '', objetivo: '', emagrecer: false, local: '', equip: [], nivel: 0, niveis: {}, potencia: false, potNivel: 1, tipoTeste: 'completo',
    teste: { ini: null, fim: null }, dor: [], prio: [], dias: {}, log: {}, facil: {}, extra: {}, medidas: [], som: true, vib: true, conq: {}, criado: null };
  function novoEstado() { var s = JSON.parse(JSON.stringify(PADRAO)); s.criado = hojeISO(); return s; }
  function carregar() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) { var b = novoEstado(); for (var k in b) if (s[k] === undefined) s[k] = b[k]; return s; } } catch (e) {}
    return null;
  }

  // ---------- som e vibração ----------
  var actx = null, SOM = { on: true, vib: true };
  function destravarAudio() { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); beep(440, 0.02, 0.0001); } catch (e) {} }
  function beep(f, d, vol) {
    if (!SOM.on) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime;
      o.type = 'sine'; o.frequency.value = f || 880;
      g.gain.setValueAtTime(vol == null ? 0.25 : vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + (d || 0.12));
      o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + (d || 0.12) + 0.02);
    } catch (e) {}
  }
  function vibrar(p) { if (SOM.vib && navigator.vibrate) { try { navigator.vibrate(p); } catch (e) {} } }
  function fimTimer() { beep(988, 0.18); setTimeout(function () { beep(1319, 0.28); }, 190); vibrar([180, 80, 180]); }

  // ---------- zonas de frequência cardíaca (Módulo Aeróbico) ----------
  var ZONAS = { Z1: [0.5, 0.6, '2–3', 'conversa fácil'], Z2: [0.6, 0.7, '3–4', 'fala frases completas'], Z3: [0.7, 0.8, '5–6', 'só frases curtas'], Z4: [0.8, 0.9, '7–8', 'fala só palavras'] };
  function fcMax(st) { return st.idade ? 220 - st.idade : null; }
  function zonaTxt(st, z) { var f = fcMax(st), Z = ZONAS[z]; return z + ' · RPE ' + Z[2] + ' · ' + Z[3] + (f ? ' · FC ' + Math.round(f * Z[0]) + '–' + Math.round(f * Z[1]) + ' bpm' : ''); }

  // ---------- cadeias de progressão (Sistema Mestre: árvore de progressão/regressão) ----------
  var CADEIAS = {
    agach: ['agach_assistido', 'agach_cadeira', 'agachamento', 'agach_goblet'],
    afundo: ['afundo_estatico', 'afundo_reverso', 'bulgaro'],
    hinge: ['hinge_bastao', 'hip_hinge', 'stiff', 'stiff_uni'],
    ponte: ['ponte', 'hip_thrust', 'ponte_uni'],
    flexao: ['flexao_parede', 'flexao_inclinada', 'flexao_joelhos', 'flexao', 'flexao_pes_elevados'],
    prancha: ['prancha_elevada', 'prancha_joelhos', 'prancha', 'prancha_perna'],
    plateral: ['prancha_lateral_j', 'prancha_lateral'],
    remada: ['remada_curvada'], puxada: ['puxada_elastico']
  };
  var ACAD = { agach: ['leg_press', 'smith_agach', 'agach_barra'], afundo: ['afundo_smith', 'passada_halter', 'bulgaro_halter'], hinge: ['stiff', 'rdl_barra', 'stiff_uni'],
    ponte: ['hip_thrust_barra', 'hip_thrust_barra', 'hip_thrust_uni'], flexao: ['supino_inc_maquina', 'supino_inc_halter', 'supino_reto_barra'],
    remada: ['remada_articulada', 'remada_baixa', 'serrote'], puxada: ['puxador_vertical'] };
  var ACAD1 = { coice: 'coice_cabo', abducao_pe: 'abducao_cabo', abre_elastico: 'crucifixo_invertido', triceps_banco: 'triceps_pulley', wall_sit: 'cadeira_extensora' };
  var NOME_CADEIA = { agach: 'Agachamento', afundo: 'Afundo / unilateral', hinge: 'Dobradiça de quadril', ponte: 'Elevação pélvica', flexao: 'Empurrar', prancha: 'Core anti-extensão', plateral: 'Core anti-flexão lateral', remada: 'Puxar horizontal', puxada: 'Puxar vertical' };
  function cadeiaDe(id) { for (var k in CADEIAS) if (CADEIAS[k].indexOf(id) >= 0) return k; return null; }

  function deslocamento(base, sem, st) {
    var ch = cadeiaDe(base);
    var nv = (st.niveis && st.niveis[ch] != null) ? st.niveis[ch] : st.nivel || 0;
    var d = sem.nivel + nv + ((st.extra && st.extra[base]) || 0) - ((st.facil && st.facil[base]) ? 1 : 0);
    var dor = st.dor || [];
    if (dor.indexOf('joelho') >= 0 && (ch === 'agach' || ch === 'afundo')) d -= 1;
    if (dor.indexOf('lombar') >= 0 && ch === 'hinge') d -= 1;
    if (dor.indexOf('ombro') >= 0 && (ch === 'flexao' || ch === 'puxada')) d -= 1;
    return d;
  }
  function resolver(base, sem, st, bloco) {
    var acad = st.local === 'academia';
    if (bloco !== 'principal' && bloco !== 'core') return base;
    var ch = cadeiaDe(base);
    if (!ch) return (acad && ACAD1[base]) || base;
    var d = deslocamento(base, sem, st);
    if (acad && ACAD[ch]) { var a = ACAD[ch]; return a[clamp(d, 0, a.length - 1)]; }
    var arr = CADEIAS[ch], i0 = arr.indexOf(base);
    return arr[clamp(i0 + d, 0, arr.length - 1)];
  }
  function proximoNivel(base, id, st) {
    var ch = cadeiaDe(base); if (!ch) return null;
    var arr = st.local === 'academia' && ACAD[ch] ? ACAD[ch] : CADEIAS[ch], i = arr.indexOf(id);
    for (var k = i + 1; k < arr.length; k++) if (arr[k] !== id) return arr[k];
    return null;
  }
  function anteriorNivel(base, id, st) {
    var ch = cadeiaDe(base); if (!ch) return null;
    var arr = st.local === 'academia' && ACAD[ch] ? ACAD[ch] : CADEIAS[ch], i = arr.indexOf(id);
    for (var k = i - 1; k >= 0; k--) if (arr[k] !== id) return arr[k];
    return null;
  }

  // ---------- dose da trilha (mesmo método, dose diferente) ----------
  // retorna a semana ajustada para a trilha e o tipo de treino
  function semTrilha(sem, st, tipo) {
    var t = trilhaDe(st), s = Object.assign({}, sem);
    if (t.leve60) {
      s.series = Math.min(s.series, 2); s.desc = Math.max(s.desc + 15, 60); s.descAc = Math.max(s.descAc + 15, 90);
      if (s.n >= 3) { s.nivel = 0; s.reps = SEMANAS[1].reps; s.repsAc = SEMANAS[1].repsAc; s.rir = '2–3'; }
    }
    if (t.hyrox && s.n >= 2) { s.desc = Math.max(30, s.desc - 10); s.descAc = Math.max(45, s.descAc - 10); }
    if (s.n >= 2 && ((t.extraA_C && (tipo === 'A' || tipo === 'C')) || (t.extraB_D && (tipo === 'B' || tipo === 'D')))) { s.series = s.series + 1; s.extra = true; }
    return s;
  }

  // ---------- plano do dia ----------
  function planoDia(n, st, opts) {
    opts = opts || {};
    var dia = DIAS[n - 1], tr = opts.troca ? TREINOS.P : TREINOS[dia.tipo], trilha = trilhaDe(st);
    var sem = semTrilha(SEMANAS[dia.semana - 1], st, opts.troca ? 'P' : dia.tipo);
    var acad = st.local === 'academia', prio = st.prio || [], dor = st.dor || [], cardioRisco = dor.indexOf('cardio') >= 0;
    var forca = !tr.ativo && !tr.descanso && !tr.teste;
    var tipo = opts.troca ? 'P' : dia.tipo;
    var blocos = tr.blocos.map(function (b) {
      return { b: b.b, ex: b.ex.filter(function (id) { return id.charAt(0) !== '+' || acad; }).map(function (id) { return id.replace('+', ''); }) };
    });
    function bloco(nome, pos) { var b = blocos.filter(function (x) { return x.b === nome; })[0]; if (!b) { b = { b: nome, ex: [] }; blocos.splice(pos == null ? blocos.length : pos, 0, b); } return b; }
    function garantir(nome, id, max) { var b = bloco(nome); if (b.ex.indexOf(id) < 0) { if (b.ex.length >= (max || 3)) b.ex.pop(); b.ex.push(id); } }
    function idx(nome) { for (var i = 0; i < blocos.length; i++) if (blocos[i].b === nome) return i; return blocos.length; }

    // 1) liberação miofascial (se tem rolo/bolinha ou academia)
    var temRolo = acad || (st.equip || []).indexOf('rolo') >= 0;
    if (temRolo && (forca || tipo === 'P')) {
      var libs = [];
      if (tipo === 'P') libs = ['lib_toracica', 'lib_panturrilha', 'lib_quadriceps'];
      else {
        libs.push(tr.libPadrao);
        if (prio.indexOf('tornozelo') >= 0) libs.push('lib_panturrilha');
        if (prio.indexOf('toracica') >= 0 || prio.indexOf('ombro') >= 0) libs.push('lib_toracica');
        if (prio.indexOf('quadril') >= 0) libs.push('lib_quadriceps');
        libs = libs.filter(function (x, i) { return x && libs.indexOf(x) === i; }); if (prio.length) libs = libs.slice(-1); libs = libs.slice(0, 1);
      }
      blocos.unshift({ b: 'lib', ex: libs });
    }
    // 2) mobilidade e estabilização guiadas pela avaliação (matriz de necessidade funcional)
    if (forca) {
      if (prio.indexOf('tornozelo') >= 0 && tipo !== 'B') garantir('aquec', 'mob_tornozelo');
      if (prio.indexOf('ombro') >= 0) garantir('aquec', 'wall_slide');
      if (prio.indexOf('toracica') >= 0) garantir('aquec', tipo === 'B' ? 'ext_toracica' : 'rotacao_toracica');
      if (prio.indexOf('quadril') >= 0 && tipo !== 'B') garantir('aquec', 'flexor_quadril');
      if (prio.indexOf('gluteo_medio') >= 0 && tipo !== 'B') garantir('ativ', 'ostra', 2);
      if (prio.indexOf('posterior') >= 0 && (tipo === 'A' || tipo === 'D')) garantir('along', 'along_posterior');
      if ((prio.indexOf('pelve') >= 0 || sem.n === 4) && (tipo === 'A' || tipo === 'C')) garantir('ativ', 'nivelamento_pelvico', 2);
      if (sem.n === 4 && tipo === 'C' && prio.indexOf('gluteo_medio') >= 0) garantir('ativ', 'step_down', 2);
    }
    if (dor.indexOf('ombro') >= 0) blocos.forEach(function (b) { b.ex = b.ex.map(function (id) { return (id === 'desenvolvimento' || id === 'elevacao_lateral') ? 'ytw' : id; }); });
    // 3) potência na semana 4 (só com step-down/agachamento verde e sem dor)
    if (forca && sem.n === 4 && st.potencia && !trilha.leve60 && !opts.leve && (tipo === 'A' || tipo === 'C' || tipo === 'D')) {
      var pot = tipo === 'A' ? (st.potNivel === 2 ? 'salto_aterrissagem' : 'levantar_rapido') : tipo === 'C' ? 'step_up_rapido' : 'flexao_explosiva';
      blocos.splice(idx('principal'), 0, { b: 'potencia', ex: [pot] });
    }
    // 4) cardio (Módulo Aeróbico)
    var cardioItens = [];
    if (forca && trilha.hyrox) {
      var w = sem.n - 1;
      if (cardioRisco) cardioItens.push({ id: 'caminhada', nome: 'Cardio contínuo (base aeróbica)', seg: [10, 12, 15, 15][w] * 60, zona: 'Z2' });
      else cardioItens.push({ id: 'caminhada', nome: 'Intervalos base Hyrox', seg: [30, 40, 45, 45][w], series: [5, 6, 8, 8][w], desc: [90, 80, 75, 75][w], zona: 'Z4', restLbl: 'ritmo leve (Z2)',
        metodo: (acad ? 'Remo, bike, ski ou corrida na esteira' : 'Corrida no lugar, polichinelo ou burpee sem salto') + ': ' + [30, 40, 45, 45][w] + ' s forte (RPE 7–8) e ' + [90, 80, 75, 75][w] + ' s leve, ' + [5, 6, 8, 8][w] + ' vezes.' });
    } else if (forca && st.emagrecer) cardioItens.push({ id: 'caminhada', nome: (dor.indexOf('joelho') >= 0 ? 'Cardio baixo impacto (bike, elíptico ou caminhada inclinada)' : 'Cardio contínuo'), seg: [10, 12, 15, 15][sem.n - 1] * 60, zona: 'Z2' });
    if (tipo === 'L') {
      if (st.emagrecer && sem.n >= 3 && !cardioRisco) {
        cardioItens.push({ id: 'caminhada', nome: 'Intervalado leve', seg: 60, series: 6, desc: 120, zona: 'Z3', restLbl: 'ritmo leve (Z2)', metodo: '1 min mais forte (RPE 6–7) e 2 min leve, 6 vezes.' });
        cardioItens.push({ id: 'caminhada', nome: 'Caminhada contínua', seg: 10 * 60, zona: 'Z2' });
      } else cardioItens.push({ id: 'caminhada', nome: dor.indexOf('joelho') >= 0 ? 'Cardio baixo impacto (bike, elíptico ou caminhada inclinada)' : 'Caminhada', seg: [20, 25, 30, 30][sem.n - 1] * 60, zona: 'Z2' });
      blocos = blocos.filter(function (b) { return b.b !== 'cardio'; });
    }
    if (cardioItens.length) blocos.splice(idx('along'), 0, { b: 'cardio', ex: [], itens: cardioItens });

    // 5) dose por bloco e semana
    var itens = [];
    blocos.forEach(function (b) {
      if (b.itens) { b.itens.forEach(function (c) { itens.push({ bloco: 'cardio', id: c.id, base: c.id, nome: c.nome, lado: false, tipo: 'tempo', series: c.series || 1, desc: c.desc || 0, seg: c.seg, alvo: '', rir: '', zona: c.zona, restLbl: c.restLbl, metodo: c.metodo || '' }); }); return; }
      var principais = b.b === 'principal' ? b.ex.length : 0;
      b.ex.forEach(function (base, k) {
        var id = resolver(base, sem, st, b.b), e = EX[id]; if (!e) return;
        var it = { bloco: b.b, id: id, base: base, lado: !!e.lado, tipo: e.tipo, series: 1, desc: 0, alvo: '', seg: 0, rir: '', metodo: '' };
        if (b.b === 'lib') { it.seg = 45; it.desc = 6; }
        else if (b.b === 'aquec') { it.seg = tr.ativo ? 45 : sem.aquec; it.desc = 6; }
        else if (b.b === 'along') { it.seg = sem.along; it.desc = 6; }
        else if (b.b === 'cardio') { it.seg = [20, 25, 30, 30][sem.n - 1] * 60; it.zona = 'Z2'; }
        else if (b.b === 'ativ') { it.series = 2; it.alvo = '10–15'; it.desc = 30; }
        else if (b.b === 'potencia') { it.series = 3; it.alvo = '4–6'; it.desc = 60; it.rir = 'longe da falha'; it.metodo = 'Potência: o mais rápido possível na subida, com técnica perfeita. Parou de ser rápido, parou a série.'; }
        else if (b.b === 'core') {
          it.series = 2; it.desc = 30;
          if (e.tipo === 'tempo') it.seg = id === 'suitcase_carry' ? [20, 30, 30, 40][sem.n - 1] : sem.core; else it.alvo = sem.n >= 3 ? '10–12' : '8–10';
        } else if (b.b === 'principal') {
          var descBase = acad ? sem.descAc : sem.desc;
          it.series = sem.series; it.desc = e.lado && !acad ? Math.max(30, descBase - 20) : descBase; it.rir = sem.rir;
          if (e.tipo === 'tempo') it.seg = [30, 40, 45, 50][sem.n - 1]; else it.alvo = acad && e.carga ? sem.repsAc : sem.reps;
          var ultimo = k === principais - 1;
          if (sem.n === 2 && k === principais - 2 && !opts.leve && !trilha.leve60) it.biset = true;
          if (sem.extra && k === 0 && !it.metodo) it.metodo = 'Trilha ' + trilha.curto + ': 1 série a mais neste treino.';
          if (sem.n === 3 && ultimo && !opts.leve) it.metodo = acad && e.carga && !trilha.leve60 ? 'Rest-pause na última série: chegou perto da falha, descanse 15 s e faça mais 2–4 repetições.' : 'Última série com pausa de 2 s na posição mais difícil.';
          if (sem.n === 4 && ultimo && !opts.leve) it.metodo = acad && e.carga && !trilha.leve60 ? 'Drop-set na última série: ao terminar, tire ~25% do peso e faça mais repetições sem descanso.' : 'Última série: vá até sobrar 1 repetição e segure 15 s na posição mais difícil.';
          if (sem.n === 3 && id !== resolver(base, semTrilha(SEMANAS[1], st, tipo), st, 'principal') && !it.metodo) it.metodo = 'Variação mais difícil: qualidade antes de velocidade.';
        }
        if (opts.leve && (b.b === 'principal' || b.b === 'core' || b.b === 'ativ')) { it.series = Math.max(1, it.series - 1); it.leve = true; }
        if (it.lado && it.alvo && b.b !== 'potencia') it.alvo += ' cada lado';
        itens.push(it);
      });
    });
    // bi-set: o item marcado vai alternado com o seguinte
    itens.forEach(function (it, i) { if (it.biset && itens[i + 1] && itens[i + 1].bloco === 'principal') { it.metodo = 'Bi-set com ' + nomeEx(itens[i + 1]) + ': faça uma série de cada, sem descanso entre os dois. Descanse no fim do par.'; itens[i + 1].metodo = 'Bi-set com ' + nomeEx(it) + '.'; itens[i + 1].bisetB = true; } else it.biset = false; });

    // 6) passos da execução
    var passos = [];
    for (var i = 0; i < itens.length; i++) {
      var it = itens[i];
      if (it.biset) {
        var nx = itens[i + 1], ns = Math.max(it.series, nx.series);
        for (var s = 1; s <= ns; s++) {
          if (s <= it.series) passos.push({ i: i, s: s, lado: '', semDesc: true });
          if (s <= nx.series) passos.push({ i: i + 1, s: s, lado: '' });
        }
        i++; continue;
      }
      for (var s2 = 1; s2 <= it.series; s2++) {
        if (it.tipo === 'tempo' && it.lado) { passos.push({ i: i, s: s2, lado: 'D' }); passos.push({ i: i, s: s2, lado: 'E' }); }
        else passos.push({ i: i, s: s2, lado: '' });
      }
    }
    var est = 0;
    passos.forEach(function (p) { var x = itens[p.i]; est += x.tipo === 'tempo' ? x.seg + 8 : (x.lado ? 60 : 35) + (p.semDesc ? 5 : x.desc) + (p.s === 1 && x.bloco === 'principal' ? 25 : 0); });
    var nEx = itens.filter(function (x) { return ['principal', 'core', 'potencia', 'ativ'].indexOf(x.bloco) >= 0; }).length;
    return { n: n, dia: dia, sem: sem, tr: tr, tipo: tipo, itens: itens, passos: passos, min: Math.max(5, Math.round(est / 60)), nEx: nEx };
  }

  function diaAtual(st) { for (var d = 1; d <= 30; d++) if (!(st.dias[d] && st.dias[d].feito)) return d; return 31; }
  function datasFeitas(st) { var s = {}; Object.keys(st.dias).forEach(function (k) { var x = st.dias[k]; if (x && x.feito && x.data) s[x.data] = 1; }); return s; }
  function sequencia(st) { var s = datasFeitas(st), d = hojeISO(), c = 0; if (!s[d]) d = addDias(d, -1); while (s[d]) { c++; d = addDias(d, -1); } return c; }
  function maiorSequencia(st) { var ds = Object.keys(datasFeitas(st)).sort(), best = 0, cur = 0, prev = null; ds.forEach(function (d) { cur = (prev && addDias(prev, 1) === d) ? cur + 1 : 1; best = Math.max(best, cur); prev = d; }); return best; }
  function totais(st) { var min = 0, ser = 0, feitos = 0; Object.keys(st.dias).forEach(function (k) { var x = st.dias[k]; if (x && x.feito) { feitos++; min += x.min || 0; ser += x.series || 0; } }); return { min: min, series: ser, feitos: feitos }; }

  // ---------- bateria de testes (Sistema Mestre) ----------
  function normaUnipodal(idade) { var a = idade || 35; return a < 40 ? 43 : a < 50 ? 40 : a < 60 ? 37 : a < 70 ? 27 : 15; }
  function normaSentar(idade) { var a = idade || 60; return a < 65 ? 12 : a < 70 ? 11 : a < 80 ? 10 : a < 85 ? 9 : a < 90 ? 8 : 4; }
  var TESTES = [
    { id: 'tornozelo', titulo: 'Tornozelo (joelho na parede)', pose: 'mob_tornozelo', tipo: 'num', unid: 'cm',
      como: ['De frente para a parede, pé descalço.', 'Leve o joelho até encostar na parede sem tirar o calcanhar do chão.', 'Afaste o pé até o máximo em que ainda encosta. Meça do dedão até a parede.', 'Anote o pior lado (diferença de 1,5 cm ou mais entre lados também conta).'],
      corte: function (v) { return v >= 10 ? 'verde' : v >= 5 ? 'amarelo' : 'vermelho'; },
      ref: 'Joelho-parede: 10 cm ou mais é adequado; menos de 5 cm limita o agachamento.' },
    { id: 'ombro', titulo: 'Braços na parede', pose: 'teste_bracos', tipo: 'opcao',
      como: ['Costas, cabeça e glúteo encostados na parede, pés a um palmo dela.', 'Suba os braços esticados à frente até onde der.', 'Os polegares encostam na parede sem a lombar descolar?'],
      opcoes: [['verde', 'Encostam fácil, lombar no lugar'], ['amarelo', 'Encostam, mas a lombar arqueia'], ['vermelho', 'Não encostam']],
      ref: 'Flexão de ombro na parede: mobilidade de ombro e coluna torácica.' },
    { id: 'agach', titulo: 'Agachamento com braços para cima', pose: 'teste_agach', tipo: 'check',
      como: ['Braços esticados acima da cabeça, pés na largura do quadril.', 'Faça 5 agachamentos devagar (de preferência filmando de frente e de lado).', 'Marque o que aconteceu:'],
      checks: [['calcanhar', 'O calcanhar saiu do chão'], ['joelho', 'Os joelhos entraram (foram para dentro)'], ['tronco', 'O tronco caiu muito para frente'], ['bracos', 'Os braços caíram para frente']],
      corte: function (n) { return n === 0 ? 'verde' : n <= 2 ? 'amarelo' : 'vermelho'; },
      ref: 'Checklist de compensações do agachamento com braços acima da cabeça (NASM).' },
    { id: 'prancha', titulo: 'Prancha', pose: 'prancha', tipo: 'crono', unid: 's', max: 120,
      como: ['Apoie antebraços e pontas dos pés.', 'Corpo reto, glúteo contraído.', 'Pare quando o quadril cair ou a lombar doer.'],
      corte: function (v) { return v >= 60 ? 'verde' : v >= 30 ? 'amarelo' : 'vermelho'; },
      ref: 'Prancha ventral: 60 s ou mais indica boa resistência do core.' },
    { id: 'unipodal', titulo: 'Equilíbrio em 1 pé', pose: 'teste_unipodal', tipo: 'crono', unid: 's', max: 45,
      como: ['Braços cruzados no peito, olhos abertos.', 'Fique em 1 pé, o outro sem encostar na perna.', 'Pare quando apoiar o pé ou os braços saírem. Anote o pior lado (máximo 45 s).'],
      corte: function (v, st) { var n = normaUnipodal(st.idade); return v >= n * 0.85 ? 'verde' : v >= n * 0.5 ? 'amarelo' : 'vermelho'; },
      ref: 'Apoio unipodal com olhos abertos, comparado à média da sua idade (Springer et al., 2007).' },
    { id: 'toracica', completo: true, titulo: 'Rotação torácica sentada', pose: 'rotacao_toracica', tipo: 'opcao',
      como: ['Sente numa cadeira com uma almofada presa entre os joelhos.', 'Cabo de vassoura atrás dos ombros, braços por cima.', 'Gire o tronco para cada lado sem mexer o quadril. Considere o pior lado.'],
      opcoes: [['verde', 'Giro 45° ou mais (o cabo fica bem na diagonal)'], ['amarelo', 'Entre 30° e 45°'], ['vermelho', 'Menos de 30°']],
      ref: 'Rotação torácica sentada: 45° ou mais é o esperado.' },
    { id: 'aslr', completo: true, titulo: 'Elevação da perna estendida', pose: 'teste_aslr', tipo: 'opcao',
      como: ['Deitada de barriga para cima, pernas esticadas.', 'Suba uma perna esticada o máximo que der, sem dobrar o joelho e sem tirar a outra do chão.', 'Considere o pior lado.'],
      opcoes: [['verde', 'Passa de 80° (perna quase em pé)'], ['amarelo', 'Entre 60° e 80°'], ['vermelho', 'Menos de 60°']],
      ref: 'Elevação ativa da perna estendida: 80° ou mais indica boa mobilidade de posterior.' },
    { id: 'thomas', completo: true, titulo: 'Teste de Thomas (beira da cama)', pose: 'teste_thomas', tipo: 'check',
      como: ['Sente na beira da cama e deite abraçando um joelho no peito.', 'Deixe a outra perna pendurada, relaxada.', 'Peça para alguém olhar (ou filme de lado) e marque:'],
      checks: [['coxa', 'A coxa pendurada fica acima da linha da cama'], ['joelho', 'O joelho pendurado estica (não fica dobrado em 90°)']],
      corte: function (n) { return n === 0 ? 'verde' : n === 1 ? 'amarelo' : 'vermelho'; },
      ref: 'Thomas modificado: coxa alta = flexor do quadril encurtado; joelho esticado = reto femoral encurtado.' },
    { id: 'stepdown', completo: true, titulo: 'Step-down lateral', pose: 'teste_stepdown', tipo: 'check',
      como: ['Em cima de um degrau, mãos na cintura.', 'Desça devagar o calcanhar da outra perna até tocar o chão ao lado, 5 vezes.', 'Filme de frente e marque tudo que aconteceu:'],
      checks: [['bracos', 'Tirou as mãos da cintura para se equilibrar'], ['tronco', 'O tronco inclinou para um lado'], ['pelve', 'O quadril caiu ou subiu de um lado'], ['joelho', 'O joelho passou para dentro do 2º dedo'], ['joelho2', 'O joelho passou da borda de dentro do pé'], ['instavel', 'Precisou tocar o outro pé ou perdeu o equilíbrio']],
      corte: function (n) { return n <= 1 ? 'verde' : n <= 3 ? 'amarelo' : 'vermelho'; },
      ref: 'Step-down lateral de Piva (2006): 0–1 bom, 2–3 médio, 4 ou mais ruim.' },
    { id: 'plateral', completo: true, titulo: 'Prancha lateral', pose: 'prancha_lateral', tipo: 'crono', unid: 's', max: 120,
      como: ['Apoie o antebraço com o cotovelo embaixo do ombro, pés um na frente do outro.', 'Quadril alto, corpo em linha.', 'Faça dos dois lados e anote o pior.'],
      corte: function (v) { return v >= 45 ? 'verde' : v >= 20 ? 'amarelo' : 'vermelho'; },
      ref: 'Prancha lateral (McGill): diferença grande entre lados também é sinal de atenção.' },
    { id: 'flexoes', completo: true, titulo: 'Flexões com joelhos no chão', pose: 'flexao_joelhos', tipo: 'num', unid: 'reps',
      como: ['Joelhos no chão, corpo reto do joelho à cabeça.', 'Faça o máximo de flexões seguidas, peito chegando perto do chão.', 'Pare quando a técnica quebrar.'],
      corte: function (v) { return v >= 20 ? 'verde' : v >= 10 ? 'amarelo' : 'vermelho'; },
      ref: 'Resistência de membros superiores (adaptado de CSEP/ACSM).' },
    { id: 'sentar', completo: true, idadeMin: 60, titulo: 'Sentar e levantar em 30 s', pose: 'agach_cadeira', tipo: 'num', unid: 'reps', timer: 30,
      como: ['Cadeira encostada na parede, braços cruzados no peito.', 'Em 30 segundos, levante e sente o máximo de vezes.', 'Conte quantas vezes ficou em pé.'],
      corte: function (v, st) { var n = normaSentar(st.idade); return v < n ? 'vermelho' : v <= n + 2 ? 'amarelo' : 'verde'; },
      ref: 'Senior Fitness Test (Rikli & Jones), comparado à sua faixa de idade.' },
    { id: 'dor', titulo: 'Saúde e dor', pose: null, tipo: 'multi',
      como: ['Marque o que vale para você.', 'Dor forte, lesão recente ou gestação: fale com seu médico antes de começar.'],
      opcoes: [['joelho', 'Dor no joelho'], ['lombar', 'Dor na lombar'], ['ombro', 'Dor no ombro'], ['cardio', 'Pressão alta, problema no coração ou remédio para o coração'], ['nenhuma', 'Nada disso']] }
  ];
  function testesDo(st, modo) { return TESTES.filter(function (t) { if (t.completo && modo !== 'completo') return false; if (t.idadeMin && !(st.idade >= t.idadeMin)) return false; return true; }); }
  var COR = { verde: '#3DDC97', amarelo: '#FFC53D', vermelho: '#FF4D4D' };
  var ROTULO = { verde: 'Livre', amarelo: 'Atenção', vermelho: 'Travado' };
  var ORD = { vermelho: 0, amarelo: 1, verde: 2 };

  function corDe(t, v, st) {
    if (v == null || v === '' || t.tipo === 'multi') return null;
    if (t.tipo === 'opcao') return v;
    if (t.tipo === 'check') return t.corte((v || []).length);
    return t.corte(+v || 0, st);
  }
  function avaliar(res, st) {
    var cores = {}, prio = [];
    TESTES.forEach(function (t) { var c = corDe(t, res[t.id], st); if (c) cores[t.id] = c; });
    var ag = res.agach || [], sd = res.stepdown || [], th = res.thomas || [];
    function nv(k) { return cores[k] && cores[k] !== 'verde'; }
    if (nv('tornozelo') || ag.indexOf('calcanhar') >= 0) prio.push('tornozelo');
    if (nv('ombro') || ag.indexOf('bracos') >= 0) prio.push('ombro');
    if (nv('toracica')) prio.push('toracica');
    if (ag.indexOf('joelho') >= 0 || nv('unipodal') || sd.indexOf('joelho') >= 0) prio.push('gluteo_medio');
    if (sd.indexOf('pelve') >= 0 || sd.indexOf('tronco') >= 0) prio.push('pelve');
    if (ag.indexOf('tronco') >= 0 || th.length) prio.push('quadril');
    if (nv('aslr')) prio.push('posterior');
    if (nv('prancha')) prio.push('core');
    if (nv('plateral')) prio.push('core_lateral');
    if (cores.flexoes === 'vermelho') prio.push('superior');
    if (cores.sentar && cores.sentar !== 'verde') prio.push('funcional');
    var vermelhos = Object.keys(cores).filter(function (k) { return cores[k] === 'vermelho'; }).length;
    var nivel = (vermelhos >= 2 || cores.prancha === 'vermelho' || cores.sentar === 'vermelho') ? 0 : 1;
    var dor = (res.dor || []).filter(function (x) { return x !== 'nenhuma'; });
    // avaliação manda na seleção: nível por padrão de movimento
    var niveis = {};
    niveis.agach = (cores.agach === 'vermelho' || cores.stepdown === 'vermelho' || cores.sentar === 'vermelho') ? nivel - 1 : nivel;
    niveis.afundo = (cores.stepdown === 'vermelho' || cores.unipodal === 'vermelho') ? nivel - 1 : nivel;
    niveis.hinge = cores.aslr === 'vermelho' ? nivel - 1 : nivel;
    niveis.ponte = nivel;
    niveis.flexao = cores.flexoes === 'verde' ? Math.min(nivel + 1, 2) : cores.flexoes === 'vermelho' ? nivel - 1 : nivel;
    niveis.prancha = cores.prancha === 'verde' ? 1 : cores.prancha === 'vermelho' ? -1 : 0;
    niveis.plateral = cores.plateral === 'verde' ? 1 : 0;
    niveis.remada = nivel; niveis.puxada = nivel;
    var inferioresVerdes = ['agach', 'unipodal', 'stepdown'].every(function (k) { return !cores[k] || cores[k] === 'verde'; });
    var potencia = dor.indexOf('joelho') < 0 && dor.indexOf('cardio') < 0 && (cores.stepdown ? cores.stepdown === 'verde' : (cores.agach === 'verde' && cores.unipodal !== 'vermelho'));
    var potNivel = nivel === 1 && inferioresVerdes && !(st.idade >= 60) && dor.indexOf('lombar') < 0 ? 2 : 1;
    return { cores: cores, prio: prio, nivel: nivel, niveis: niveis, dor: dor, potencia: potencia, potNivel: potNivel };
  }
  var PRIO_TXT = {
    tornozelo: ['Tornozelo', 'Mobilidade de tornozelo (e liberação da panturrilha, se tiver rolo) no aquecimento: agachamento mais fundo e joelho protegido.'],
    ombro: ['Ombros e postura', 'Deslizamento na parede e Y de bruços para abrir o peito e tirar os ombros da frente.'],
    toracica: ['Meio das costas', 'Rotação e extensão torácica: a coluna do meio volta a se mexer e o ombro para de compensar.'],
    gluteo_medio: ['Glúteo lateral', 'Ostra, abdução e nivelamento pélvico para o joelho parar de entrar e o quadril ficar firme.'],
    pelve: ['Estabilidade do quadril', 'Nivelamento pélvico no degrau para o quadril não cair quando você apoia em uma perna.'],
    quadril: ['Flexor do quadril', 'Mobilidade e alongamento de flexor do quadril para o tronco não cair e a lombar não sofrer.'],
    posterior: ['Posterior de coxa', 'Começa pelo educativo da dobradiça de quadril e alonga o posterior no fim do treino.'],
    core: ['Core', 'Prancha começa na versão mais fácil e sobe a cada semana.'],
    core_lateral: ['Core lateral', 'Prancha lateral e caminhada com peso de um lado para o tronco não “dobrar”.'],
    superior: ['Força de braços', 'Flexão começa na parede e sobe de degrau conforme você evolui.'],
    funcional: ['Força para o dia a dia', 'Sentar e levantar com controle vira prioridade: começa pela versão com apoio.']
  };

  // ---------- conquistas ----------
  var CONQ = [
    ['primeiro', '🥇', 'Primeiro passo', 'Concluiu o 1º dia'], ['seq3', '🔥', 'Pegou ritmo', '3 dias seguidos'], ['seq7', '⚡', 'Semana sem falhar', '7 dias seguidos'],
    ['sem1', '🧱', 'Base feita', 'Concluiu a semana 1'], ['sem2', '🎵', 'No ritmo', 'Concluiu a semana 2'], ['metade', '🌗', 'Metade do caminho', '15 dias concluídos'],
    ['sem3', '💪', 'Força', 'Concluiu a semana 3'], ['subiu', '🔼', 'Subiu de nível', 'Passou para uma versão mais difícil'], ['series100', '💯', '100 séries', '100 séries registradas'],
    ['min300', '⏱️', '5 horas', '300 minutos treinados'], ['medidas', '📏', 'Antes e depois', 'Registrou medidas 2 vezes'], ['final', '🏆', '30/30', 'Desafio concluído'], ['destravou', '🔓', 'Corpo destravado', 'Melhorou no reteste']
  ];
  function checarConquistas(st) {
    var c = Object.assign({}, st.conq), novas = [], hoje = hojeISO(), t = totais(st), seq = Math.max(sequencia(st), maiorSequencia(st));
    function feitoAte(n) { for (var d = 1; d <= n; d++) if (!(st.dias[d] && st.dias[d].feito)) return false; return true; }
    var regras = { primeiro: t.feitos >= 1, seq3: seq >= 3, seq7: seq >= 7, sem1: feitoAte(7), sem2: feitoAte(14), metade: t.feitos >= 15, sem3: feitoAte(21),
      subiu: Object.keys(st.extra || {}).some(function (k) { return st.extra[k] > 0; }), series100: t.series >= 100, min300: t.min >= 300, medidas: (st.medidas || []).length >= 2,
      final: feitoAte(30), destravou: !!(st.teste.fim && st.teste.ini && melhorou(st)) };
    CONQ.forEach(function (q) { if (regras[q[0]] && !c[q[0]]) { c[q[0]] = hoje; novas.push(q); } });
    return { conq: c, novas: novas };
  }
  function melhorou(st) {
    var a = st.teste.ini && st.teste.ini.cores, b = st.teste.fim && st.teste.fim.cores, m = false;
    if (!a || !b) return false;
    Object.keys(b).forEach(function (k) { if (a[k] && ORD[b[k]] > ORD[a[k]]) m = true; });
    var ra = st.teste.ini.res || {}, rb = st.teste.fim.res || {};
    ['tornozelo', 'prancha', 'unipodal', 'plateral', 'flexoes', 'sentar'].forEach(function (k) { if (+rb[k] > +ra[k]) m = true; });
    return m;
  }

  // ---------- volume semanal por grupo (conferido contra a faixa do Sistema Mestre) ----------
  var GRUPO_NOME = { gluteo: 'Glúteo', quad: 'Quadríceps', posterior: 'Posterior de coxa', costas: 'Costas', peito: 'Peito', ombro: 'Ombros', triceps: 'Tríceps', core: 'Core', panturrilha: 'Panturrilha' };
  function volumeSemana(sem, st) {
    var v = {}, freq = {};
    DIAS.filter(function (d) { return d.semana === sem && d.dia <= 28; }).forEach(function (d) {
      var p = planoDia(d.dia, st), vistos = {};
      p.itens.forEach(function (it) {
        if (['principal', 'core', 'potencia', 'ativ'].indexOf(it.bloco) < 0) return;
        var m = EX[it.id].m; if (!GRUPO_NOME[m]) return;
        v[m] = (v[m] || 0) + it.series; if (!vistos[m]) { vistos[m] = 1; freq[m] = (freq[m] || 0) + 1; }
      });
    });
    return { v: v, freq: freq };
  }

  // ---------- lembrete na agenda (.ics) ----------
  function baixarICS(hora) {
    var p = (hora || '07:00').split(':'), d = new Date(); d.setDate(d.getDate() + 1);
    var dt = d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + 'T' + pad(+p[0]) + pad(+p[1]) + '00';
    var now = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//XZERO CAOS//XZERO 30D//PT', 'BEGIN:VEVENT', 'UID:xzero30d-' + Date.now() + '@xzerocaos', 'DTSTAMP:' + now, 'DTSTART:' + dt, 'DURATION:PT30M',
      'RRULE:FREQ=DAILY;COUNT=30', 'SUMMARY:Treino XZERO 30D', 'DESCRIPTION:Abra o app XZERO 30D e faça o treino do dia.', 'BEGIN:VALARM', 'TRIGGER:-PT0M', 'ACTION:DISPLAY', 'DESCRIPTION:Hora do treino XZERO 30D', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    try {
      var url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })), a = document.createElement('a');
      a.href = url; a.download = 'lembrete-xzero30d.ics'; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1500);
      return true;
    } catch (e) { return false; }
  }

  // ---------- componentes básicos ----------
  function Boneco(props) {
    var ref = useRef(null);
    useEffect(function () {
      var e = EX[props.ex], el = ref.current; if (!e || !el) return;
      if (props.parado) { el.innerHTML = XZRig.svg(e, props.fase == null ? 0.5 : props.fase); return; }
      var raf, t0 = performance.now(), last = 0, dur = e.dur || (e.hold ? 3000 : 2400);
      function loop(t) { if (t - last > 33) { last = t; el.innerHTML = XZRig.svg(e, ((t - t0) % dur) / dur); } raf = requestAnimationFrame(loop); }
      raf = requestAnimationFrame(loop);
      return function () { cancelAnimationFrame(raf); };
    }, [props.ex, props.parado]);
    return html`<div className=${'boneco ' + (props.cls || '') + (props.espelho ? ' espelho' : '')} ref=${ref}></div>`;
  }
  function Logo(props) { return html`<div className=${'logo ' + (props.cls || '')}><span className="logo-x">XZERO</span><span className="logo-30">30D</span></div>`; }
  function Semaforo(props) { var c = props.cor; if (!c) return html`<span className="mini">—</span>`; return html`<span className="sema" style=${{ background: COR[c] + '22', color: COR[c], borderColor: COR[c] + '66' }}><i style=${{ background: COR[c] }}></i>${ROTULO[c]}</span>`; }
  function Confirma(props) {
    var _a = useState(false), arm = _a[0], setArm = _a[1];
    useEffect(function () { if (!arm) return; var t = setTimeout(function () { setArm(false); }, 4000); return function () { clearTimeout(t); }; }, [arm]);
    return html`<button className=${props.cls || 'link'} onClick=${function () { if (arm) { setArm(false); props.ok(); } else setArm(true); }}>${arm ? 'Toque de novo para confirmar' : props.children}</button>`;
  }
  var AVATAR = html`<svg viewBox="0 0 52 52"><rect width="52" height="52" fill="#FF5A36"/><path d="M10 52c2-12 8-17 16-17s14 5 16 17z" fill="#140603"/><circle cx="26" cy="23" r="11" fill="#F6DCC8"/><path d="M15 22a11 11 0 0 1 22 0c-4-4-9-5-14-3-3 1-6 2-8 3z" fill="#2B1B14"/><circle cx="26" cy="9" r="5" fill="#2B1B14"/><circle cx="22" cy="25" r="1.3" fill="#2B1B14"/><circle cx="30" cy="25" r="1.3" fill="#2B1B14"/><path d="M22.5 29q3.5 2.5 7 0" stroke="#2B1B14" strokeWidth="1.4" fill="none" strokeLinecap="round"/><rect x="14" y="14.5" width="24" height="3" rx="1.5" fill="#C6F432" transform="rotate(-8 26 16)"/></svg>`;

  // ---------- TELA: acesso ----------
  function Acesso(props) {
    var _c = useState(''), cod = _c[0], setCod = _c[1];
    var _e = useState(''), err = _e[0], setErr = _e[1];
    function entrar() { if (CONFIG.CODIGOS.some(function (c) { return c.toUpperCase() === cod.trim().toUpperCase(); })) props.ok(); else setErr('Código não encontrado. Confira no e-mail da compra.'); }
    return html`<div className="tela centro">
      <${Logo} cls="grande"/>
      <p className="sub">Postura alinhada e glúteo forte em 30 dias.<br/>Em casa ou na academia.</p>
      <${Boneco} ex="ponte" cls="hero"/>
      <div className="card">
        <label className="lbl">Código de acesso</label>
        <input className="inp" value=${cod} placeholder="Ex.: XZERO30" autoCapitalize="characters" onInput=${function (e) { setCod(e.target.value); setErr(''); }} onKeyDown=${function (e) { if (e.key === 'Enter') entrar(); }}/>
        ${err && html`<p className="erro">${err}</p>`}
        <button className="btn" onClick=${entrar}>Entrar</button>
        <p className="mini">O código chega no seu e-mail logo depois da compra.<br/>Problema? <a href=${'https://wa.me/' + CONFIG.WHATS} target="_blank" rel="noopener">Fale no WhatsApp</a></p>
      </div>
    </div>`;
  }


  // ---------- TELA/ABA: trilhas (capas estilo Netflix) ----------
  function Trilhas(props) {
    var st = props.st, atual = st.trilha || '', inicio = !!props.inicio;
    var _s = useState(atual || (st.idade >= 60 ? 'sessenta' : TRILHAS[0].id)), sel = _s[0], setSel = _s[1];
    var _ok = useState(false), trocou = _ok[0], setTrocou = _ok[1];
    var t = TRILHAS.filter(function (x) { return x.id === sel; })[0] || TRILHAS[0];
    var feitos = Object.keys(st.dias || {}).filter(function (k) { return st.dias[k] && st.dias[k].feito; }).length;
    var rowRef = useRef(null);
    function escolher(id) {
      setSel(id); setTrocou(false);
      rolar(id, true);
    }
    function rolar(id, suave) {
      var row = rowRef.current, el = row && row.querySelector('[data-t="' + id + '"]'); if (!el) return;
      var alvo = el.getBoundingClientRect().left - row.getBoundingClientRect().left + row.scrollLeft - 18;
      try { row.scrollTo({ left: alvo, behavior: suave ? 'smooth' : 'auto' }); } catch (e) { row.scrollLeft = alvo; }
    }
    useEffect(function () { rolar(sel, false); }, []);
    return html`<div className=${inicio ? 'tela trilhas-tela' : 'aba'}>
      ${inicio ? html`<${Logo}/>` : null}
      <p className="eyebrow">${inicio ? 'PASSO 1 DE 3' : 'TRILHAS'}</p>
      <h1 className="h1">${inicio ? html`Escolha a <span className="laranja">sua trilha.</span>` : html`5 trilhas. <span className="laranja">Um método.</span>`}</h1>
      <p className="sub esq">Avaliação, correção e progressão são iguais para todas. O que muda é a dose. ${inicio ? 'Dá para trocar depois na aba Trilhas.' : 'Trocar muda só os próximos treinos: nenhum dia feito é apagado.'}</p>
      <div className="capas" ref=${rowRef} role="listbox" aria-label="Trilhas">
        ${TRILHAS.map(function (x) {
          var on = x.id === sel;
          return html`<button key=${x.id} data-t=${x.id} role="option" aria-selected=${on} className=${'capa' + (on ? ' on' : '')} style=${{ '--c': x.cor, background: 'linear-gradient(170deg,' + x.cor + '57 0%,#121215 62%)' }} onClick=${function () { escolher(x.id); }}>
            ${x.tag && html`<span className="capa-tag">${x.tag}</span>`}
            ${x.id === atual && html`<span className="capa-tag atual">ATUAL</span>`}
            ${!atual && x.id === 'sessenta' && st.idade >= 60 && html`<span className="capa-tag atual">PARA VOCÊ</span>`}
            <div className="capa-palco"><${Boneco} ex=${x.ex} parado=${!on}/></div>
            <div className="capa-txt"><small>${x.para}</small><b>${x.nome}</b></div>
          </button>`;
        })}
      </div>
      <div className="card capa-det" style=${{ borderColor: t.cor + '66' }}>
        <p className="eyebrow" style=${{ color: t.cor }}>${t.para.toUpperCase()}</p>
        <h2 className="h2">${t.nome}</h2>
        <p className="sub esq">${t.txt}</p>
        <div className="chips">${t.dose.map(function (d) { return html`<span className="chip" key=${d}>${d}</span>`; })}</div>
        ${t.aviso && html`<p className="aviso-trilha">⚠ ${t.aviso}</p>`}
        ${inicio ? html`<button className="btn" style=${{ marginTop: '16px' }} onClick=${function () { props.ok(t.id); }}>Começar com ${t.curto} →</button>`
          : t.id === atual ? html`<p className="aviso-ok" style=${{ marginTop: '14px' }}>✓ Esta é a sua trilha atual.</p>`
          : trocou ? html`<p className="aviso-ok" style=${{ marginTop: '14px' }}>✓ Trilha trocada. Os próximos treinos já seguem ${t.curto}.</p>`
          : html`<div style=${{ marginTop: '16px' }}><${Confirma} cls="btn" ok=${function () { props.ok(t.id); setTrocou(true); }}>Trocar para ${t.curto}</${Confirma}>
              <p className="mini">${feitos ? 'Seus ' + feitos + ' dia(s) feitos continuam salvos. ' : ''}A troca vale a partir do próximo treino.</p></div>`}
      </div>
      <div className="card"><p className="eyebrow">O QUE NÃO MUDA</p>
        <div className="linha-sema"><span>Avaliação primeiro, com semáforo</span><span className="mini">todas</span></div>
        <div className="linha-sema"><span>Check-in de dor e sono antes do treino</span><span className="mini">todas</span></div>
        <div className="linha-sema"><span>Base → Ritmo → Força → Fechamento</span><span className="mini">todas</span></div>
        <div className="linha-sema"><span>Reteste no dia 30</span><span className="mini">todas</span></div></div>
    </div>`;
  }

  // ---------- TELA: boas-vindas (triagem) ----------
  function BoasVindas(props) {
    var st = props.st;
    var _n = useState(st.nome || ''), nome = _n[0], setNome = _n[1];
    var _i = useState(st.idade || ''), idade = _i[0], setIdade = _i[1];
    var _o = useState(st.objetivo || trilhaDe(st).obj || ''), obj = _o[0], setObj = _o[1];
    var _em = useState(!!st.emagrecer), em = _em[0], setEm = _em[1];
    var _l = useState(st.local || ''), local = _l[0], setLocal = _l[1];
    var _q = useState(st.equip || []), eq = _q[0], setEq = _q[1];
    var OBJ = [['postura', '🧍', 'Melhorar a postura', 'ombros para trás, menos dor nas costas'], ['gluteo', '🍑', 'Glúteo e pernas', 'mais firmeza e forma'], ['os2', '⚡', 'Postura e glúteo', 'os dois juntos'], ['forca', '💪', 'Força para homens', 'peito, costas e postura'], ['funcional', '🧓', 'Força para o dia a dia', 'equilíbrio e independência'], ['condic', '🫀', 'Condicionamento', 'fôlego e base de atleta']];
    var EQ = [['band', 'Mini band (elástico)'], ['halter', 'Halteres ou peso (galão, mochila)'], ['rolo', 'Rolo ou bolinha de massagem'], ['elastico', 'Elástico longo (para prender na porta)']];
    function tog(k) { setEq(eq.indexOf(k) >= 0 ? eq.filter(function (x) { return x !== k; }) : eq.concat([k])); }
    var ok = nome.trim() && obj && local && +idade >= 14 && +idade <= 99;
    return html`<div className="tela">
      <${Logo}/>
      <h1 className="h1">${ele(st) ? 'Bem-vindo' : 'Bem-vinda'} ao<br/><span className="laranja">seu desafio.</span></h1>
      <p className="sub esq">Antes de treinar, vamos descobrir onde seu corpo trava. É isso que deixa o plano com a sua cara.</p>
      <label className="lbl">Como posso te chamar?</label>
      <input className="inp" value=${nome} placeholder="Seu nome" onInput=${function (e) { setNome(e.target.value); }}/>
      <label className="lbl">Sua idade</label>
      <input className="inp" type="number" inputMode="numeric" value=${idade} placeholder="Ex.: 34" onInput=${function (e) { setIdade(e.target.value); }}/>
      <p className="mini">Usamos para calcular suas zonas de frequência cardíaca e comparar seus testes com a sua faixa de idade.</p>
      <label className="lbl">Qual é o seu objetivo principal?</label>
      <div className="opcoes">${OBJ.map(function (o) { return html`<button key=${o[0]} className=${'opcao' + (obj === o[0] ? ' ativa' : '')} onClick=${function () { setObj(o[0]); }}><span className="emo">${o[1]}</span><span><b>${o[2]}</b><small>${o[3]}</small></span></button>`; })}</div>
      <button className=${'opcao' + (em ? ' ativa' : '')} onClick=${function () { setEm(!em); }}><span className="chk">${em ? '✓' : ''}</span><span><b>Também quero emagrecer</b><small>adiciona o cardio com zonas de frequência cardíaca</small></span></button>
      <label className="lbl">Onde você vai treinar?</label>
      <div className="duas">
        <button className=${'opcao col' + (local === 'casa' ? ' ativa' : '')} onClick=${function () { setLocal('casa'); }}><span className="emo">🏠</span><b>Em casa</b></button>
        <button className=${'opcao col' + (local === 'academia' ? ' ativa' : '')} onClick=${function () { setLocal('academia'); }}><span className="emo">🏋️</span><b>Na academia</b></button>
      </div>
      ${local === 'casa' && html`<div><label className="lbl">O que você tem em casa?</label><p className="mini">Cadeira firme, parede e degrau já contam. Marque o resto:</p>
        <div className="opcoes">${EQ.map(function (o) { var on = eq.indexOf(o[0]) >= 0; return html`<button key=${o[0]} className=${'opcao' + (on ? ' ativa' : '')} onClick=${function () { tog(o[0]); }}><span className="chk">${on ? '✓' : ''}</span><span><b>${o[1]}</b></span></button>`; })}</div></div>`}
      <button className="btn" disabled=${!ok} onClick=${function () { props.ok({ nome: nome.trim(), idade: +idade, objetivo: obj, emagrecer: em, local: local, equip: eq }); }}>Continuar</button>
    </div>`;
  }

  function EscolhaTeste(props) {
    var n1 = testesDo(props.st, 'rapido').length, n2 = testesDo(props.st, 'completo').length;
    return html`<div className="tela">
      <p className="eyebrow">${props.reteste ? 'RETESTE' : 'AVALIAÇÃO'}</p>
      <h1 className="h1">Onde seu<br/><span className="laranja">corpo trava?</span></h1>
      <p className="sub esq">No método XZERO CAOS o treino começa pela avaliação. Cada teste ganha uma cor e muda o seu plano.</p>
      <button className="opcao" onClick=${function () { props.ok('completo'); }}><span className="emo">🩺</span><span><b>Avaliação completa · ${n2} testes</b><small>~15 min · recomendada: ajusta o nível de cada movimento</small></span></button>
      <button className="opcao" onClick=${function () { props.ok('rapido'); }}><span className="emo">⚡</span><span><b>Teste rápido · ${n1} testes</b><small>~5 min · dá para fazer a completa depois</small></span></button>
      ${props.voltar && html`<button className="link" onClick=${props.voltar}>← Voltar</button>`}
    </div>`;
  }

  // ---------- TELA: teste ----------
  function Cronometro(props) {
    var _r = useState(false), rodando = _r[0], setRod = _r[1];
    var _t = useState(0), t = _t[0], setT = _t[1];
    var ini = useRef(0);
    var regressivo = !!props.regressivo;
    useEffect(function () {
      if (!rodando) return;
      var iv = setInterval(function () {
        var s = Math.floor((Date.now() - ini.current) / 1000);
        if (s >= props.max) { s = props.max; setRod(false); fimTimer(); if (!regressivo) props.set(s); }
        setT(s);
      }, 200);
      return function () { clearInterval(iv); };
    }, [rodando]);
    var mostra = regressivo ? props.max - t : t;
    return html`<div className="crono">
      <div className="crono-num">${mostra}<small> s</small></div>
      ${!rodando ? html`<button className="btn sec" onClick=${function () { destravarAudio(); ini.current = Date.now(); setT(0); setRod(true); beep(660, 0.1); }}>▶ ${regressivo ? 'Iniciar 30 s' : 'Iniciar cronômetro'}</button>`
        : regressivo ? html`<button className="btn sec" onClick=${function () { setRod(false); setT(0); }}>■ Cancelar</button>` : html`<button className="btn" onClick=${function () { setRod(false); props.set(t); beep(880, 0.12); }}>■ Parei aqui</button>`}
    </div>`;
  }

  function Teste(props) {
    var lista = useMemo(function () { return testesDo(props.st, props.modo); }, []);
    var _i = useState(0), i = _i[0], setI = _i[1];
    var _r = useState({}), res = _r[0], setRes = _r[1];
    var t = lista[i];
    function setV(v) { var n = Object.assign({}, res); n[t.id] = v; setRes(n); }
    var v = res[t.id];
    var pronto = t.tipo === 'check' ? true : t.tipo === 'multi' ? (v && v.length) : (v != null && v !== '');
    function prox() {
      var r = Object.assign({}, res); if (t.tipo === 'check' && !r[t.id]) r[t.id] = [];
      if (i < lista.length - 1) { setRes(r); setI(i + 1); window.scrollTo(0, 0); } else props.ok(r);
    }
    function toggle(id, unico) {
      var arr = (v || []).slice(), on = arr.indexOf(id) >= 0;
      if (unico && id === 'nenhuma') { setV(on ? [] : ['nenhuma']); return; }
      if (unico) arr = arr.filter(function (x) { return x !== 'nenhuma'; });
      var k = arr.indexOf(id); if (k >= 0) arr.splice(k, 1); else arr.push(id);
      setV(arr);
    }
    var cor = corDe(t, t.tipo === 'check' ? (v || []) : v, props.st);
    return html`<div className="tela">
      <div className="topo-teste">
        <button className="voltar" onClick=${function () { if (i > 0) setI(i - 1); else props.voltar(); }}>←</button>
        <div className="barras">${lista.map(function (_, k) { return html`<i key=${k} className=${k <= i ? 'on' : ''}></i>`; })}</div>
        <span className="mini">${i + 1}/${lista.length}</span>
      </div>
      <p className="eyebrow">${props.reteste ? 'RETESTE · ' : ''}ONDE SEU CORPO TRAVA?</p>
      <h2 className="h2">${t.titulo}</h2>
      ${t.pose && html`<div className="ilustra"><${Boneco} ex=${t.pose}/></div>`}
      <ol className="como">${t.como.map(function (c, k) { return html`<li key=${k}>${c}</li>`; })}</ol>
      ${t.timer && html`<${Cronometro} max=${t.timer} regressivo=${true} set=${function () {}}/>`}
      ${t.tipo === 'num' && html`<div className="linha-inp"><input className="inp grande" type="number" inputMode="decimal" value=${v == null ? '' : v} placeholder="0" onInput=${function (e) { setV(e.target.value); }}/><span>${t.unid}</span></div>`}
      ${t.tipo === 'crono' && html`<div><${Cronometro} max=${t.max} set=${setV}/>
        <div className="linha-inp peq"><span className="mini">ou digite:</span><input className="inp" type="number" inputMode="numeric" value=${v == null ? '' : v} placeholder="segundos" onInput=${function (e) { setV(e.target.value); }}/></div></div>`}
      ${t.tipo === 'opcao' && html`<div className="opcoes">${t.opcoes.map(function (o) { return html`<button key=${o[0]} className=${'opcao' + (v === o[0] ? ' ativa' : '')} onClick=${function () { setV(o[0]); }}><span className="dot" style=${{ background: COR[o[0]] }}></span><span><b>${o[1]}</b></span></button>`; })}</div>`}
      ${t.tipo === 'check' && html`<div className="opcoes">${t.checks.map(function (o) { var on = (v || []).indexOf(o[0]) >= 0; return html`<button key=${o[0]} className=${'opcao' + (on ? ' ativa' : '')} onClick=${function () { toggle(o[0]); }}><span className="chk">${on ? '✓' : ''}</span><span><b>${o[1]}</b></span></button>`; })}</div>`}
      ${t.tipo === 'multi' && html`<div className="opcoes">${t.opcoes.map(function (o) { var on = (v || []).indexOf(o[0]) >= 0; return html`<button key=${o[0]} className=${'opcao' + (on ? ' ativa' : '')} onClick=${function () { toggle(o[0], true); }}><span className="chk">${on ? '✓' : ''}</span><span><b>${o[1]}</b></span></button>`; })}</div>`}
      ${t.id === 'dor' && (v || []).indexOf('cardio') >= 0 && html`<div className="metodo alerta">⚠️ Com pressão alta, problema cardíaco ou remédio para o coração, você precisa de liberação médica antes. O app deixa o cardio só em ritmo leve (Z2) e tira o intervalado e a potência.</div>`}
      ${cor && html`<div className="resultado-teste"><${Semaforo} cor=${cor}/>${t.ref && html`<small>${t.ref}</small>`}</div>`}
      <button className="btn" disabled=${!pronto} onClick=${prox}>${i < lista.length - 1 ? 'Próximo teste' : 'Ver meu resultado'}</button>
    </div>`;
  }

  function fmtRes(t, x) { if (x == null) return ''; if (t.tipo === 'check') return (x || []).length ? (x || []).length + ' compensaç' + ((x || []).length > 1 ? 'ões' : 'ão') : 'sem compensação'; if (t.tipo === 'opcao') return ''; return x + ' ' + t.unid; }

  function Medidas(props) {
    var _p = useState(''), peso = _p[0], setPeso = _p[1];
    var _c = useState(''), cint = _c[0], setCint = _c[1];
    var _q = useState(''), quad = _q[0], setQuad = _q[1];
    var lista = props.st.medidas || [], prim = lista[0];
    function salvar() { if (!peso && !cint && !quad) return; props.add({ data: hojeISO(), peso: +peso || null, cintura: +cint || null, quadril: +quad || null }); setPeso(''); setCint(''); setQuad(''); }
    function dif(a, b) { if (a == null || b == null) return ''; var d = Math.round((a - b) * 10) / 10; return d === 0 ? '' : ' (' + (d > 0 ? '+' : '') + String(d).replace('.', ',') + ')'; }
    return html`<div className="card">
      <p className="eyebrow">MEDIDAS</p>
      <p className="mini">${props.dica || 'Meça no dia 1, no dia 15 e no dia 30, sempre de manhã, em jejum. Tire fotos de frente, lado e costas no mesmo lugar.'}</p>
      <div className="campos tres">
        <label><span>Peso (kg)</span><input className="inp" type="number" inputMode="decimal" value=${peso} onInput=${function (e) { setPeso(e.target.value); }}/></label>
        <label><span>Cintura (cm)</span><input className="inp" type="number" inputMode="decimal" value=${cint} onInput=${function (e) { setCint(e.target.value); }}/></label>
        <label><span>Quadril (cm)</span><input className="inp" type="number" inputMode="decimal" value=${quad} onInput=${function (e) { setQuad(e.target.value); }}/></label>
      </div>
      <button className="btn sec" onClick=${salvar}>Salvar medidas de hoje</button>
      ${lista.length > 0 && html`<div className="tabela-med">${lista.map(function (m, k) { return html`<div key=${k}><b>${dataBR(m.data)}</b><span>${m.peso ? m.peso + ' kg' + (k ? dif(m.peso, prim.peso) : '') : '—'}</span><span>${m.cintura ? m.cintura + ' cm' + (k ? dif(m.cintura, prim.cintura) : '') : '—'}</span><span>${m.quadril ? m.quadril + ' cm' + (k ? dif(m.quadril, prim.quadril) : '') : '—'}</span></div>`; })}</div>`}
    </div>`;
  }

  function Resultado(props) {
    var st = props.st, ini = st.teste.ini, fim = st.teste.fim;
    var lista = TESTES.filter(function (t) { return t.tipo !== 'multi' && ((ini && ini.cores[t.id]) || (fim && fim.cores[t.id])); });
    return html`<div className="tela">
      <p className="eyebrow">${props.final ? 'ANTES × DEPOIS' : 'SEU PONTO DE PARTIDA'}</p>
      <h1 className="h1">${props.final ? html`Olha o que<br/><span className="laranja">30 dias fizeram.</span>` : html`Pronto, ${st.nome}.<br/><span className="laranja">Seu plano está montado.</span>`}</h1>
      <div className="card lista-sema">
        ${lista.map(function (t) {
          var a = ini && ini.cores[t.id], b = fim && fim.cores[t.id];
          return html`<div className="linha-sema" key=${t.id}><span>${t.titulo}</span>
            ${props.final ? html`<span className="antes-depois"><${Semaforo} cor=${a}/><small>${fmtRes(t, ini.res[t.id])}</small> → <${Semaforo} cor=${b}/><small>${fmtRes(t, fim.res[t.id])}</small>${a && b && ORD[b] > ORD[a] ? ' ⬆️' : ''}</span>`
              : html`<span className="antes-depois"><${Semaforo} cor=${a}/><small>${fmtRes(t, ini.res[t.id])}</small></span>`}</div>`;
        })}
      </div>
      ${!props.final && html`<div className="pilha">
        <p className="eyebrow">SEU FOCO NESSES 30 DIAS</p>
        ${(ini.prio.length ? ini.prio : ['nada']).map(function (p) {
          var t = PRIO_TXT[p] || ['Evoluir com segurança', 'Seu corpo passou bem nos testes. Vamos direto ao treino com progressão.'];
          return html`<div className="card foco" key=${p}><b>${t[0]}</b><p>${t[1]}</p></div>`;
        })}
        <div className="card foco destaque"><b>Seu nível geral: ${ini.nivel ? (ele(st) ? 'Intermediário' : 'Intermediária') : 'Base'}</b>
          <p>${ini.nivel ? 'Você começa nas versões padrão e sobe para as mais difíceis na semana 3.' : 'Você começa nas versões mais fáceis. Na semana 3 o app sobe um degrau sozinho.'}${ini.dor.filter(function (x) { return x !== 'cardio'; }).length ? ' Ajustamos exercícios por causa de dor em: ' + ini.dor.filter(function (x) { return x !== 'cardio'; }).join(', ') + '.' : ''}</p>
          <p>${ini.potencia && !trilhaDe(st).leve60 ? (ele(st) ? '✓ Liberado' : '✓ Liberada') + ' para potência na semana 4 (nível ' + ini.potNivel + ').' : (trilhaDe(st).leve60 ? 'Na trilha 60+ a potência fica de fora: o foco é equilíbrio e força com segurança.' : 'Potência fica de fora por enquanto: primeiro estabilidade e controle.')}</p></div>
        <div className="card"><p className="eyebrow">NÍVEL POR MOVIMENTO</p>
          ${['agach', 'afundo', 'hinge', 'flexao', 'prancha'].map(function (ch) { var id = resolver(CADEIAS[ch][ch === 'agach' || ch === 'hinge' || ch === 'prancha' ? 1 : 0], SEMANAS[0], st, 'principal'); return html`<div className="linha-sema" key=${ch}><span>${NOME_CADEIA[ch]}</span><span className="mini">${EX[id].nome}</span></div>`; })}
        </div>
        <${Medidas} st=${st} add=${props.addMedida} dica="Opcional: anote suas medidas de hoje para comparar no dia 30."/>
      </div>`}
      ${props.final && html`<${Medidas} st=${st} add=${props.addMedida} dica="Meça de novo hoje e veja a diferença desde o dia 1."/>`}
      <button className="btn" onClick=${props.ok}>${props.final ? 'Pegar meu troféu 🏆' : 'Começar o Dia 1'}</button>
    </div>`;
  }

  // ---------- hook de contagem regressiva ----------
  function useContagem(onFim, onTick) {
    var _s = useState({ left: 0, total: 0, rodando: false }), s = _s[0], setS = _s[1];
    var r = useRef({ endAt: 0, left: 0, rodando: false, total: 0 });
    var cb = useRef({}); cb.current = { onFim: onFim, onTick: onTick };
    useEffect(function () {
      var iv = setInterval(function () {
        var x = r.current; if (!x.rodando) return;
        var left = Math.max(0, Math.ceil((x.endAt - Date.now()) / 1000));
        if (left !== x.left) {
          x.left = left; setS({ left: left, total: x.total, rodando: left > 0 });
          if (cb.current.onTick) cb.current.onTick(left);
          if (left === 0) { x.rodando = false; if (cb.current.onFim) cb.current.onFim(); }
        }
      }, 120);
      return function () { clearInterval(iv); };
    }, []);
    function iniciar(seg) { r.current = { endAt: Date.now() + seg * 1000, left: seg, rodando: true, total: seg }; setS({ left: seg, total: seg, rodando: true }); }
    function pausar() { var x = r.current; if (!x.rodando) return; x.left = Math.max(0, Math.ceil((x.endAt - Date.now()) / 1000)); x.rodando = false; setS({ left: x.left, total: x.total, rodando: false }); }
    function continuar() { var x = r.current; if (x.rodando || x.left <= 0) return; x.endAt = Date.now() + x.left * 1000; x.rodando = true; setS({ left: x.left, total: x.total, rodando: true }); }
    function somar(seg) { var x = r.current; x.endAt += seg * 1000; x.left += seg; x.total += seg; if (!x.rodando) x.endAt = Date.now() + x.left * 1000; setS({ left: x.left, total: x.total, rodando: x.rodando }); }
    function parar() { r.current.rodando = false; setS(function (p) { return { left: p.left, total: p.total, rodando: false }; }); }
    return { left: s.left, total: s.total, rodando: s.rodando, iniciar: iniciar, pausar: pausar, continuar: continuar, somar: somar, parar: parar };
  }
  function Anel(props) {
    var p = props.total ? props.left / props.total : 0, R = 54, C = 2 * Math.PI * R;
    return html`<div className="anel"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r=${R} stroke="#26262C" strokeWidth="8" fill="none"/>
      <circle cx="60" cy="60" r=${R} stroke=${props.cor || '#FF5A36'} strokeWidth="8" fill="none" strokeLinecap="round" strokeDasharray=${C} strokeDashoffset=${C * (1 - p)} transform="rotate(-90 60 60)" style=${{ transition: 'stroke-dashoffset .25s linear' }}/></svg>
      <div className="anel-txt"><b>${fmtSeg(props.left)}</b><small>${props.rotulo || ''}</small></div></div>`;
  }

  // ---------- check-in de autorregulação ----------
  function CheckIn(props) {
    var _r = useState({}), r = _r[0], setR = _r[1];
    var Q = [['sono', 'Como você dormiu?', ['Bem', 'Mais ou menos', 'Mal'], [0, 1, 2]], ['energia', 'Sua energia hoje', ['Alta', 'Normal', 'Baixa'], [0, 0, 2]], ['dor', 'Alguma dor ou incômodo?', ['Nenhum', 'Leve', 'Forte'], [0, 1, 2]]];
    var completo = Q.every(function (q) { return r[q[0]] != null; });
    function nv(q) { return r[q[0]] == null ? -1 : q[3][r[q[0]]]; }
    var amarelos = Q.filter(function (q) { return nv(q) === 1; }).length, vermelhos = Q.filter(function (q) { return nv(q) === 2; }).length;
    var sug = r.dor === 2 ? 'troca' : (vermelhos || amarelos >= 2) ? 'leve' : 'normal';
    var CORES = ['verde', 'amarelo', 'vermelho'];
    return html`<div className="modal-fundo" onClick=${props.fechar}><div className="modal folha" onClick=${function (e) { e.stopPropagation(); }}>
      <div className="linha-entre"><p className="eyebrow">CHECK-IN · 10 SEGUNDOS</p><button className="voltar" onClick=${props.fechar}>✕</button></div>
      <h2 className="h2">Como você está hoje?</h2>
      ${Q.map(function (q) { return html`<div key=${q[0]}><p className="lbl">${q[1]}</p><div className="tri">${q[2].map(function (o, k) {
        return html`<button key=${k} className=${'tri-b' + (r[q[0]] === k ? ' on' : '')} style=${r[q[0]] === k ? { borderColor: COR[CORES[q[3][k]]], background: COR[CORES[q[3][k]]] + '22' } : null} onClick=${function () { var n = Object.assign({}, r); n[q[0]] = k; setR(n); }}>${o}</button>`; })}</div></div>`; })}
      ${completo && html`<div className="pilha">
        ${sug === 'normal' && html`<p className="mini">Tudo certo. Bora treinar com tudo.</p>`}
        ${sug === 'leve' && html`<div className="metodo">Fadiga alta pede menos volume (regra do Sistema Mestre). Recomendo a versão leve: 1 série a menos e mais repetições sobrando.</div>`}
        ${sug === 'troca' && html`<div className="metodo alerta">Dor forte não se treina por cima. Hoje troque pela sessão de mobilidade, que conta como dia feito. Se a dor continuar, procure avaliação.</div>`}
        <button className=${'btn' + (sug === 'normal' ? ' lime' : ' sec')} onClick=${function () { props.ok({}); }}>Treino completo</button>
        <button className=${'btn' + (sug === 'leve' ? ' lime' : ' sec')} onClick=${function () { props.ok({ leve: true }); }}>Versão leve (−1 série)</button>
        <button className=${'btn' + (sug === 'troca' ? ' lime' : ' sec')} onClick=${function () { props.ok({ troca: true }); }}>Trocar por mobilidade</button>
      </div>`}
    </div></div>`;
  }

  // ---------- TELA: treino guiado ----------
  function ultimoLog(st, id, diaN) { var arr = st.log[id] || []; for (var k = arr.length - 1; k >= 0; k--) if (arr[k].dia !== diaN) return arr[k]; return null; }
  function faixa(alvo) { var m = String(alvo).match(/(\d+)\D+(\d+)/); return m ? [+m[1], +m[2]] : [parseInt(alvo, 10) || 10, parseInt(alvo, 10) || 12]; }
  function rirMedio(rir) { var m = String(rir).match(/(\d+)\D*(\d+)?/); return m ? (+m[1] + (+(m[2] || m[1]))) / 2 : 2; }

  function Treino(props) {
    var st = props.st, opts = props.opts || {};
    var plano = useMemo(function () { return planoDia(props.n, st, opts); }, [props.n, JSON.stringify(st.facil), JSON.stringify(st.extra)]);
    var passos = plano.passos;
    var _i = useState(0), idx = _i[0], setIdx = _i[1];
    var _f = useState('prep'), fase = _f[0], setFase = _f[1];
    var _v = useState({}), vals = _v[0], setVals = _v[1];
    var _sv = useState(''), toast = _sv[0], setToast = _sv[1];
    var _sai = useState(false), confSair = _sai[0], setConfSair = _sai[1];
    var t0 = useRef(Date.now());
    var faseRef = useRef(fase); faseRef.current = fase;
    var idxRef = useRef(idx); idxRef.current = idx;
    var passo = passos[Math.min(idx, passos.length - 1)], it = plano.itens[passo.i], e = EX[it.id];
    var prox = passos[idx + 1], itProx = prox && plano.itens[prox.i];

    function avisar(m) { setToast(m); setTimeout(function () { setToast(''); }, 2200); }
    var cont = useContagem(function () {
      fimTimer();
      var f = faseRef.current;
      if (f === 'prep') { setFase('work'); var p = passos[idxRef.current], x = plano.itens[p.i]; cont.iniciar(x.seg); }
      else if (f === 'work') { registrar({ seg: plano.itens[passos[idxRef.current].i].seg }); }
      else if (f === 'rest') { avancar(); }
    }, function (left) { if (left > 0 && left <= 3) { beep(660, 0.09); vibrar(40); } });

    useEffect(function () {
      var lock = null;
      try { if (navigator.wakeLock) navigator.wakeLock.request('screen').then(function (l) { lock = l; }).catch(function () {}); } catch (er) {}
      return function () { try { lock && lock.release(); } catch (er) {} };
    }, []);
    useEffect(function () {
      var p = passos[idx], x = plano.itens[p.i];
      if (x.tipo === 'tempo') { setFase('prep'); cont.iniciar(p.lado === 'E' ? 4 : 5); }
      else { setFase('work'); cont.parar(); }
    }, [idx]);

    function registrar(dado) {
      var n = Object.assign({}, vals); n[idxRef.current] = Object.assign({ id: plano.itens[passos[idxRef.current].i].id }, dado); setVals(n);
      avisar('✓ salvo automaticamente');
      var p = passos[idxRef.current], x = plano.itens[p.i];
      if (idxRef.current >= passos.length - 1) { concluir(n); return; }
      var desc = p.semDesc ? 0 : (x.desc || 0);
      if (desc > 0) { setFase('rest'); cont.iniciar(desc); } else avancar();
    }
    function avancar() { if (idxRef.current < passos.length - 1) { setIdx(idxRef.current + 1); window.scrollTo(0, 0); } }
    function pularItem() { var cur = passos[idxRef.current].i; for (var k = idxRef.current + 1; k < passos.length; k++) if (passos[k].i !== cur) { setIdx(k); return; } concluir(vals); }
    function concluir(v) {
      var porEx = {};
      Object.keys(v).forEach(function (k) { var d = v[k]; if (!d || !d.id) return; porEx[d.id] = porEx[d.id] || { dia: props.n, data: hojeISO(), sets: [] }; var c = Object.assign({}, d); delete c.id; porEx[d.id].sets.push(c); });
      var series = Object.keys(v).filter(function (k) { var x = plano.itens[passos[k].i]; return ['principal', 'core', 'potencia', 'ativ'].indexOf(x.bloco) >= 0; }).length;
      props.fim({ porEx: porEx, series: series, min: Math.max(1, Math.round((Date.now() - t0.current) / 60000)) });
    }

    // dupla progressão + carga sugerida (Epley)
    var ult = ultimoLog(st, it.id, props.n), setAnt = ult && ult.sets[passo.s - 1];
    var fx = faixa(it.alvo), alvoTop = fx[1];
    var bateuTopo = !!(ult && it.tipo === 'reps' && ult.sets.length >= it.series && ult.sets.every(function (s) { return (s.r || 0) >= alvoTop; }));
    var sugKg = null;
    if (e.carga && ult) {
      var e1 = 0; ult.sets.forEach(function (s) { if (s.kg) e1 = Math.max(e1, s.kg * (1 + (s.r || 0) / 30)); });
      if (e1) { var repsAlvo = (bateuTopo ? fx[0] : alvoTop) + rirMedio(it.rir); sugKg = r05(e1 / (1 + repsAlvo / 30)); }
    }
    var subir = bateuTopo && !e.carga ? proximoNivel(it.base, it.id, st) : null;
    var _rp = useState(''), reps = _rp[0], setReps = _rp[1];
    var _kg = useState(''), kg = _kg[0], setKg = _kg[1];
    useEffect(function () { setReps(bateuTopo ? String(fx[0]) : setAnt && setAnt.r ? String(setAnt.r) : String(alvoTop)); setKg(sugKg ? String(sugKg) : setAnt && setAnt.kg ? String(setAnt.kg) : ''); }, [idx, it.id]);

    var pct = Math.round(100 * idx / passos.length);
    var facilId = (it.bloco === 'principal' || it.bloco === 'core') ? anteriorNivel(it.base, it.id, st) : null;
    function sentiDor() {
      if (facilId || st.facil[it.base]) { props.facil(it.base, true); avisar('Trocamos pela versão mais fácil. Se doer de novo, pule.'); }
      else { avisar('Exercício pulado. Dor não é normal: se continuar, procure avaliação.'); pularItem(); }
    }
    var restLbl = it.restLbl || (passo.semDesc ? 'troca' : 'respira');

    return html`<div className="treino">
      <div className="treino-topo">
        <button className="voltar" onClick=${function () { setConfSair(true); }}>✕</button>
        <div className="prog"><i style=${{ width: pct + '%' }}></i></div>
        <span className="mini">${idx + 1}/${passos.length}</span>
      </div>
      ${opts.leve && html`<div className="aviso-ok leve">Versão leve hoje: 1 série a menos, sem métodos avançados.</div>`}
      ${confSair && html`<div className="modal-fundo" onClick=${function () { setConfSair(false); }}><div className="modal" onClick=${function (ev) { ev.stopPropagation(); }}>
        <h3>Sair do treino?</h3><p>O que você fez até aqui não conta como dia concluído.</p>
        <button className="btn" onClick=${function () { setConfSair(false); }}>Continuar treinando</button>
        <button className="btn sec" onClick=${props.sair}>Sair</button></div></div>`}
      ${fase === 'rest' ? html`<div className="descanso">
          <p className="eyebrow">${it.restLbl ? 'RECUPERAÇÃO ATIVA' : 'DESCANSO'}</p>
          <${Anel} left=${cont.left} total=${cont.total} cor="#C6F432" rotulo=${restLbl}/>
          <div className="linha-btn">
            <button className="btn sec peq" onClick=${function () { cont.somar(15); }}>+15 s</button>
            <button className="btn sec peq" onClick=${function () { cont.rodando ? cont.pausar() : cont.continuar(); }}>${cont.rodando ? 'Pausar' : 'Continuar'}</button>
            <button className="btn sec peq" onClick=${function () { cont.parar(); avancar(); }}>Pular</button>
          </div>
          ${itProx && html`<div className="card proximo"><small>PRÓXIMO</small><div className="prox-linha"><${Boneco} ex=${itProx.id} cls="mini-b" parado=${true} fase=${0.5}/><div><b>${nomeEx(itProx)}</b><span>Série ${prox.s} de ${itProx.series}${itProx.alvo ? ' · ' + itProx.alvo : ''}${itProx.seg ? ' · ' + fmtDur(itProx.seg) : ''}</span></div></div></div>`}
        </div>`
      : html`<div className="pilha">
          <p className="eyebrow">${D.BLOCO_NOME[it.bloco].toUpperCase()}${passo.lado ? ' · LADO ' + (passo.lado === 'D' ? 'DIREITO' : 'ESQUERDO') : ''}</p>
          <h2 className="h2">${nomeEx(it)}</h2>
          <div className="palco"><${Boneco} ex=${it.id} espelho=${passo.lado === 'E'}/></div>
          <div className="chips">
            <span className="chip">Série ${passo.s} de ${it.series}</span>
            ${it.alvo ? html`<span className="chip forte">${it.alvo} reps</span>` : null}
            ${it.seg ? html`<span className="chip forte">${fmtDur(it.seg)}${it.lado && it.tipo === 'tempo' ? ' por lado' : ''}</span>` : null}
            ${it.rir ? html`<span className="chip" title="RIR = quantas repetições ainda sobrariam no final">${it.rir === 'longe da falha' ? 'Longe da falha' : 'Sobrar ' + it.rir + ' reps'}</span>` : null}
          </div>
          ${it.zona && html`<div className="zona">❤️ ${zonaTxt(st, it.zona)}</div>`}
          ${it.metodo && html`<div className="metodo">⚡ ${it.metodo}</div>`}
          <ul className="dicas">${e.dicas.map(function (d, k) { return html`<li key=${k}>${d}</li>`; })}</ul>
          ${(bateuTopo || sugKg) && html`<div className="progressao">
            ${bateuTopo && html`<b>🔼 Dupla progressão</b>`}
            ${bateuTopo && html`<p>Na última vez você bateu o topo da faixa (${alvoTop} reps) em todas as séries.${e.carga ? ' Hora de subir a carga e voltar para ' + fx[0] + ' reps.' : ''}</p>`}
            ${sugKg && html`<p>Carga sugerida hoje: <b>${String(sugKg).replace('.', ',')} kg</b> <small>(estimativa pelo seu último treino, fórmula de Epley)</small></p>`}
            ${subir && html`<button className="btn sec peq" onClick=${function () { props.subir(it.base); avisar('Subiu de nível! 🔼'); }}>Subir para: ${EX[subir].nome}</button>`}
          </div>`}
          <div className="linha-links">
            ${(facilId || st.facil[it.base]) && html`<button className="link" onClick=${function () { props.facil(it.base); }}>${st.facil[it.base] ? '↺ Versão normal' : '↓ Versão mais fácil'}</button>`}
            ${(it.bloco === 'principal' || it.bloco === 'core' || it.bloco === 'potencia' || it.bloco === 'ativ') && html`<button className="link perigo" onClick=${sentiDor}>Senti dor</button>`}
          </div>
          ${it.tipo === 'tempo' ? html`<div className="bloco-timer">
              <${Anel} left=${cont.left} total=${cont.total} cor=${fase === 'prep' ? '#9A97A0' : '#FF5A36'} rotulo=${fase === 'prep' ? 'prepare-se' : 'vai!'}/>
              <div className="linha-btn">
                <button className="btn sec peq" onClick=${function () { cont.rodando ? cont.pausar() : cont.continuar(); }}>${cont.rodando ? 'Pausar' : 'Continuar'}</button>
                <button className="btn sec peq" onClick=${function () { cont.parar(); registrar({ seg: it.seg - (fase === 'work' ? cont.left : it.seg) }); }}>${fase === 'work' ? 'Terminei' : 'Pular'}</button>
              </div>
            </div>`
          : html`<div className="registro">
              <div className="campos">
                <label><span>Repetições${it.lado ? ' (cada lado)' : ''}</span>
                  <div className="stepper"><button onClick=${function () { setReps(String(Math.max(0, (+reps || 0) - 1))); }}>−</button><input type="number" inputMode="numeric" value=${reps} onInput=${function (ev) { setReps(ev.target.value); }}/><button onClick=${function () { setReps(String((+reps || 0) + 1)); }}>+</button></div></label>
                ${e.carga && html`<label><span>Carga (kg)</span>
                  <div className="stepper"><button onClick=${function () { setKg(String(Math.max(0, r05((+kg || 0) - (st.local === 'academia' ? 2.5 : 1))))); }}>−</button><input type="number" inputMode="decimal" value=${kg} placeholder="0" onInput=${function (ev) { setKg(ev.target.value); }}/><button onClick=${function () { setKg(String(r05((+kg || 0) + (st.local === 'academia' ? 2.5 : 1)))); }}>+</button></div></label>`}
              </div>
              ${setAnt && html`<p className="anterior">Última vez: ${setAnt.r || 0} reps${setAnt.kg ? ' · ' + String(setAnt.kg).replace('.', ',') + ' kg' : ''}</p>`}
              <button className="btn" onClick=${function () { registrar({ r: +reps || 0, kg: +kg || 0 }); }}>✓ Série feita</button>
            </div>`}
        </div>`}
      ${toast ? html`<div className="salvo on">${toast}</div>` : null}
    </div>`;
  }

  // ---------- TELA: fim do treino ----------
  function Fim(props) {
    return html`<div className="tela centro">
      <div className="confete">🎉</div>
      <p className="eyebrow">DIA ${props.n} CONCLUÍDO</p>
      <h1 className="h1">Feito, ${props.st.nome}.<br/><span className="laranja">Mais um degrau.</span></h1>
      <div className="stats"><div><b>${props.r.min}</b><small>minutos</small></div><div><b>${props.r.series}</b><small>séries</small></div><div><b>🔥 ${sequencia(props.st)}</b><small>sequência</small></div></div>
      ${props.novas.length > 0 && html`<div className="card"><p className="eyebrow">CONQUISTA DESBLOQUEADA</p>
        ${props.novas.map(function (q) { return html`<div className="conq-linha" key=${q[0]}><span className="emo">${q[1]}</span><div><b>${q[2]}</b><small>${q[3]}</small></div></div>`; })}</div>`}
      ${props.n === 15 && html`<p className="sub">Metade do caminho: bom dia para anotar suas medidas na aba Progresso.</p>`}
      <p className="sub">${D.FRASES[props.n % D.FRASES.length]}</p>
      <button className="btn" onClick=${props.ok}>Voltar ao início</button>
    </div>`;
  }

  // ---------- ABA: Hoje ----------
  function Cabecalho(props) {
    var st = props.st;
    return html`<div className="cabecalho"><div className="avatar">${AVATAR}</div>
      <div className="saud"><small>${saudacao()} · ${dataLonga()}</small><b>Vamos treinar, ${st.nome}?</b></div>
      <div className="fogo" title="dias seguidos">🔥 ${sequencia(st)}</div></div>`;
  }
  function Hoje(props) {
    var st = props.st, n = diaAtual(st);
    var _ip = useState(null), ip = _ip[0], setIp = _ip[1];
    useEffect(function () {
      function f(ev) { ev.preventDefault(); setIp(ev); }
      window.addEventListener('beforeinstallprompt', f);
      if (window.__xzInstall) setIp(window.__xzInstall);
      return function () { window.removeEventListener('beforeinstallprompt', f); };
    }, []);
    var instalado = window.matchMedia && window.matchMedia('(display-mode: standalone)').matches;
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    if (n > 30) return html`<div className="aba"><${Cabecalho} st=${st}/>
      <div className="card hero-card centro"><div className="trofeu">🏆</div><h2 className="h2">30/30. Desafio concluído.</h2><p className="sub">Você terminou o que começou. Quer continuar evoluindo com um plano feito só para você?</p>
      <a className="btn" href=${'https://wa.me/' + CONFIG.WHATS + '?text=' + encodeURIComponent('Oi Andrews! Terminei o XZERO 30D e quero continuar.')} target="_blank" rel="noopener">Falar com o Andrews</a>
      <${Confirma} cls="btn sec" ok=${props.recomecar}>Refazer os 30 dias (com cargas maiores)</${Confirma}></div></div>`;
    var p = planoDia(n, st), sem = p.sem, dia = p.dia;
    var principal = p.itens.filter(function (x) { return x.bloco === 'principal'; })[0] || p.itens[0];
    var semDias = DIAS.filter(function (d) { return d.semana === dia.semana && d.dia <= 28 && 'ABCD'.indexOf(d.tipo) >= 0; });
    var feitosSem = semDias.filter(function (d) { return st.dias[d.dia] && st.dias[d.dia].feito; }).length;
    var feitoHoje = !!datasFeitas(st)[hojeISO()];
    return html`<div className="aba">
      <${Cabecalho} st=${st}/>
      <blockquote className="frase">“${D.FRASES[n % D.FRASES.length]}”</blockquote>
      ${feitoHoje && html`<div className="aviso-ok">✓ Você já treinou hoje. Pode adiantar o próximo dia ou voltar amanhã.</div>`}
      <div className="card hero-card" style=${{ borderColor: sem.cor + '55' }}>
        <p className="eyebrow" style=${{ color: sem.cor }}>${p.tr.descanso ? 'HOJE' : p.tr.teste ? 'ÚLTIMO DIA' : 'TREINO DE HOJE'}</p>
        <h2 className="titulo-treino">${p.tr.nome}</h2>
        <p className="mini">Dia ${n} de 30 · Semana ${sem.n} <b style=${{ color: sem.cor }}>${sem.nome}</b> · fase ${sem.fase}</p>
        ${p.tr.descanso ? html`<div><p className="sub esq">Dia de descanso. É aqui que o músculo se recupera e cresce. Caminhe um pouco se quiser e durma bem.</p>
            <button className="btn" onClick=${function () { props.marcar(n); }}>✓ Marcar descanso como feito</button></div>`
        : p.tr.teste ? html`<div><${Boneco} ex="teste_agach" cls="hero"/><p className="sub esq">Refaça a avaliação do primeiro dia e veja quanto seu corpo destravou.</p>
            <button className="btn" onClick=${props.reteste}>Fazer o reteste</button></div>`
        : html`<div>
            <div className="chips"><span className="chip">⏱ ~${p.min} min</span><span className="chip">◈ ${p.nEx} exercícios</span><span className="chip">${st.local === 'academia' ? '🏋️ Academia' : '🏠 Casa'}</span><span className="chip" style=${{ color: trilhaDe(st).cor }}>◧ ${trilhaDe(st).curto}</span></div>
            <div className="palco hero"><${Boneco} ex=${principal.id}/></div>
            <button className="btn lime" onClick=${function () { destravarAudio(); props.treinar(n); }}>▶ COMEÇAR TREINO</button>
            <button className="link" onClick=${function () { props.ver(n); }}>Ver os exercícios de hoje</button>
          </div>`}
      </div>
      <div className="card">
        <div className="linha-entre"><b>${feitosSem} de ${semDias.length} treinos da semana</b><span className="mini">${semDias.length - feitosSem > 0 ? 'Faltam ' + (semDias.length - feitosSem) : 'Semana fechada ✓'}</span></div>
        <div className="prog lime"><i style=${{ width: (100 * feitosSem / semDias.length) + '%' }}></i></div>
      </div>
      ${st.prio && st.prio.length > 0 && html`<div className="card"><p className="eyebrow">SEU FOCO</p><div className="chips">${st.prio.map(function (x) { return PRIO_TXT[x] ? html`<span className="chip" key=${x}>${PRIO_TXT[x][0]}</span>` : null; })}</div></div>`}
      ${!instalado && html`<div className="card instalar"><span className="ico">⬇</span><div><b>Instale o app</b><small>${ip ? 'Abra direto da tela inicial, como um app.' : ios ? 'No Safari: toque em Compartilhar e depois em “Adicionar à Tela de Início”.' : 'No menu do navegador, toque em “Instalar app” ou “Adicionar à tela inicial”.'}</small></div>
        ${ip && html`<button className="btn lime peq" onClick=${function () { ip.prompt(); setIp(null); }}>Instalar</button>`}</div>`}
    </div>`;
  }

  // ---------- ABA: Plano ----------
  var CORT = { A: '#FF5A36', B: '#7FB2FF', C: '#FF8A5C', D: '#C6F432', P: '#B48CFF', L: '#3DDC97', R: '#5A5A66', T: '#FFC53D' };
  function Plano(props) {
    var st = props.st, atual = diaAtual(st);
    return html`<div className="aba">
      <p className="eyebrow">A JORNADA</p>
      <h1 className="h1">4 semanas.<br/><span className="laranja">Cada uma sobe um degrau.</span></h1>
      <p className="mini">Doses da sua trilha: <b style=${{ color: trilhaDe(st).cor }}>${trilhaDe(st).nome}</b></p>
      ${SEMANAS.map(function (s) {
        var ds = DIAS.filter(function (d) { return d.semana === s.n; }), f = ds.filter(function (d) { return st.dias[d.dia] && st.dias[d.dia].feito; }).length;
        return html`<div className="card semana" key=${s.n}>
          <small>SEMANA ${s.n} · FASE ${s.fase.toUpperCase()}</small><h3 style=${{ color: s.cor }}>${s.nome}</h3><p>${s.frase}</p>
          ${(function () { var a = semTrilha(s, st, 'A'), b = semTrilha(s, st, 'B'), t = trilhaDe(st), ser = a.series === b.series ? a.series : Math.min(a.series, b.series) + '–' + Math.max(a.series, b.series);
            return html`<p className="mini">${ser} séries · ${st.local === 'academia' ? a.repsAc : a.reps} reps · sobrar ${a.rir} · descanso ${st.local === 'academia' ? a.descAc : a.desc} s${t.hyrox ? ' · + intervalos' : ''}${t.leve60 && s.n === 4 ? ' · sem potência' : ''}</p>`; })()}
          <div className="prog"><i style=${{ width: (100 * f / ds.length) + '%', background: s.cor }}></i></div>
        </div>`;
      })}
      <div className="card">
        <div className="linha-entre"><b>Seu calendário</b><b className="laranja num">${Math.min(30, atual - 1)}/30</b></div>
        <div className="cal">${DIAS.map(function (d) {
          var feito = st.dias[d.dia] && st.dias[d.dia].feito, ehAtual = d.dia === atual;
          return html`<button key=${d.dia} className=${'cal-d' + (feito ? ' feito' : '') + (ehAtual ? ' atual' : '') + (d.dia > atual ? ' futuro' : '')} style=${feito ? { background: CORT[d.tipo] } : { borderColor: CORT[d.tipo] + '88' }} onClick=${function () { props.ver(d.dia); }}>${d.dia === 30 ? '🏆' : feito ? '✓' : d.dia}<i style=${{ background: CORT[d.tipo] }}></i></button>`;
        })}</div>
        <div className="legenda">${[['A', 'Glúteo & Posterior'], ['B', 'Postura & Cima'], ['C', 'Glúteo lateral'], ['D', 'Corpo todo'], ['P', 'Mobilidade'], ['L', 'Cardio'], ['R', 'Descanso']].map(function (l) { return html`<span key=${l[0]}><i style=${{ background: CORT[l[0]] }}></i>${l[1]}</span>`; })}</div>
      </div>
    </div>`;
  }

  function VerDia(props) {
    var st = props.st, p = planoDia(props.n, st), atual = diaAtual(st), feito = st.dias[props.n] && st.dias[props.n].feito;
    var ordem = [], grupos = {};
    p.itens.forEach(function (it) { if (!grupos[it.bloco]) { grupos[it.bloco] = []; ordem.push(it.bloco); } grupos[it.bloco].push(it); });
    return html`<div className="modal-fundo" onClick=${props.fechar}><div className="modal folha" onClick=${function (e) { e.stopPropagation(); }}>
      <div className="linha-entre"><p className="eyebrow">DIA ${props.n} · SEMANA ${p.sem.n} ${p.sem.nome}</p><button className="voltar" onClick=${props.fechar}>✕</button></div>
      <h2 className="h2">${p.tr.nome}</h2>
      ${p.tr.descanso && html`<p className="sub esq">Descanso total. Recupere, hidrate e durma bem.</p>`}
      ${p.tr.teste && html`<p className="sub esq">Reteste da avaliação + comparação antes × depois.</p>`}
      ${!p.tr.descanso && !p.tr.teste && html`<p className="mini">~${p.min} min · ${p.nEx} exercícios</p>`}
      ${ordem.map(function (b) {
        return html`<div key=${b}><p className="bloco-tit">${D.BLOCO_NOME[b]}</p>
          ${grupos[b].map(function (it, k) { return html`<button className="ex-linha" key=${k} onClick=${function () { props.abrirEx(it.id); }}>
            <${Boneco} ex=${it.id} cls="mini-b" parado=${true} fase=${0.5}/>
            <div><b>${nomeEx(it)}</b><span>${it.series > 1 ? it.series + ' × ' : ''}${it.alvo || fmtDur(it.seg) + (it.lado ? ' cada lado' : '')}${it.rir ? ' · ' + (it.rir === 'longe da falha' ? it.rir : 'sobrar ' + it.rir) : ''}${it.desc && ['principal', 'core', 'ativ', 'potencia'].indexOf(it.bloco) >= 0 ? ' · desc. ' + it.desc + ' s' : ''}${it.biset ? ' · bi-set ↓' : ''}${it.zona ? ' · ' + it.zona : ''}</span></div></button>`; })}
        </div>`;
      })}
      ${props.n === atual && !p.tr.descanso && !p.tr.teste && html`<button className="btn lime" onClick=${function () { destravarAudio(); props.treinar(props.n); }}>▶ Começar este treino</button>`}
      ${props.n > atual && html`<p className="mini centro">🔒 Libera quando você concluir o dia ${atual}.</p>`}
      ${feito && html`<p className="mini centro">✓ Concluído em ${dataBR(st.dias[props.n].data)}</p>`}
    </div></div>`;
  }

  // ---------- ABA: Exercícios ----------
  function Exercicios(props) {
    var _f = useState(props.st.local === 'academia' ? 'todos' : 'casa'), filtro = _f[0], setFiltro = _f[1];
    var GR = [['lib', 'Liberação miofascial'], ['aquec', 'Mobilidade'], ['ativ', 'Estabilização & ativação'], ['potencia', 'Potência'], ['principal', 'Movimento principal'], ['core', 'Core anti-movimento'], ['along', 'Alongamento'], ['cardio', 'Cardio']];
    var todos = Object.keys(EX).filter(function (k) { return EX[k].grupo !== 'teste'; });
    function passa(id) { var a = !!EX[id].academia; return filtro === 'todos' || (filtro === 'casa' ? !a : a); }
    return html`<div className="aba">
      <p className="eyebrow">BIBLIOTECA</p>
      <h1 className="h1">${todos.length} exercícios<br/><span className="laranja">com progressão.</span></h1>
      <div className="tri">${[['casa', '🏠 Casa'], ['academia', '🏋️ Academia'], ['todos', 'Todos']].map(function (f) { return html`<button key=${f[0]} className=${'tri-b' + (filtro === f[0] ? ' on' : '')} onClick=${function () { setFiltro(f[0]); }}>${f[1]}</button>`; })}</div>
      ${GR.map(function (g) {
        var ids = todos.filter(function (k) { return EX[k].grupo === g[0] && passa(k); });
        if (!ids.length) return null;
        return html`<div key=${g[0]}><p className="bloco-tit">${g[1]} · ${ids.length}</p>
          <div className="grade-ex">${ids.map(function (id) { return html`<button className="ex-card" key=${id} onClick=${function () { props.abrirEx(id); }}>
            <${Boneco} ex=${id} parado=${true} fase=${0.5}/><span>${EX[id].nome}</span></button>`; })}</div></div>`;
      })}
    </div>`;
  }
  function DetalheEx(props) {
    var e = EX[props.id]; if (!e) return null;
    var ch = cadeiaDe(props.id), cadeia = ch ? CADEIAS[ch] : null;
    if (!cadeia) for (var k in ACAD) if (ACAD[k].indexOf(props.id) >= 0) { ch = k; cadeia = ACAD[k].filter(function (x, i, a) { return a.indexOf(x) === i; }); }
    return html`<div className="modal-fundo" onClick=${props.fechar}><div className="modal folha" onClick=${function (ev) { ev.stopPropagation(); }}>
      <div className="linha-entre"><p className="eyebrow">${(D.BLOCO_NOME[e.grupo] || '').toUpperCase()}${e.academia ? ' · ACADEMIA' : ''}</p><button className="voltar" onClick=${props.fechar}>✕</button></div>
      <h2 className="h2">${e.nome}</h2>
      <div className="palco"><${Boneco} ex=${props.id}/></div>
      ${e.m && GRUPO_NOME[e.m] && html`<p className="mini">Foco: <b>${GRUPO_NOME[e.m]}</b>${e.lado ? ' · cada lado' : ''}${e.carga ? ' · com carga' : ''}</p>`}
      <ul className="dicas">${e.dicas.map(function (x, i) { return html`<li key=${i}>${x}</li>`; })}</ul>
      ${cadeia && cadeia.length > 1 && html`<div><p className="bloco-tit">Escada de progressão · ${NOME_CADEIA[ch]}</p>
        ${cadeia.map(function (id, i) { return html`<button className=${'ex-linha' + (id === props.id ? ' atual' : '')} key=${id} onClick=${function () { props.abrir(id); }}><${Boneco} ex=${id} cls="mini-b" parado=${true} fase=${0.5}/><div><b>${i + 1}. ${EX[id].nome}</b><span>${id === props.id ? 'você está vendo este' : i < cadeia.indexOf(props.id) ? 'mais fácil' : 'mais difícil'}</span></div></button>`; })}</div>`}
    </div></div>`;
  }

  // ---------- ABA: Método ----------
  function Metodo(props) {
    var st = props.st, n = Math.min(30, diaAtual(st)), semN = DIAS[n - 1].semana;
    var vol = volumeSemana(semN, st), faixaV = st.nivel ? [10, 14] : [6, 10];
    var f = fcMax(st);
    var BLOCOS = [['1', 'Liberação e mobilidade', 'Solta o que está preso (rolo, bolinha) e devolve movimento à articulação que o teste apontou.'], ['2', 'Estabilização', 'Prepara o centro do corpo e as articulações antes da carga.'], ['3', 'Pré-ativação', 'Acorda o músculo que estava “desligado”, sem cansar.'], ['4', 'Potência', 'Só na semana 4 e só para quem passou no teste: rápido e longe da falha.'], ['5', 'Movimento principal', 'Onde está o estímulo de força e forma: séries, repetições e progressão.'], ['6', 'Core anti-movimento', 'O core que segura: anti-extensão, anti-rotação e anti-flexão lateral.'], ['7', 'Finalização', 'Cardio (se o objetivo pedir) e alongamento focado na sua postura.']];
    return html`<div className="aba">
      <p className="eyebrow">O MÉTODO XZERO CAOS</p>
      <h1 className="h1">Sem achismo.<br/><span className="laranja">Cada escolha tem motivo.</span></h1>
      <div className="card"><p className="eyebrow">A REGRA DE OURO</p>
        <div className="fluxo">${['Avaliação', 'Objetivo', 'Exercício', 'Volume', 'Esforço (RIR)', 'Progressão', 'Reavaliação'].map(function (x, i) { return html`<span key=${i}>${x}</span>`; })}</div>
        <p className="mini">A avaliação manda na escolha dos exercícios. O objetivo manda na prioridade. A fase manda na ênfase. A progressão manda na adaptação. A reavaliação manda no próximo passo.</p></div>
      <div className="card"><p className="eyebrow">AS 7 PARTES DO SEU TREINO</p>
        ${BLOCOS.map(function (b) { return html`<div className="passo" key=${b[0]}><span>${b[0]}</span><div><b>${b[1]}</b><p>${b[2]}</p></div></div>`; })}</div>
      <div className="card"><p className="eyebrow">AS 4 SEMANAS = A PERIODIZAÇÃO</p>
        ${SEMANAS.map(function (s) { return html`<div className="linha-sema" key=${s.n}><span><b style=${{ color: s.cor }}>${s.nome}</b> · ${s.fase}</span><span className="mini">${semTrilha(s, st, 'A').series}× ${st.local === 'academia' ? semTrilha(s, st, 'A').repsAc : semTrilha(s, st, 'A').reps} · RIR ${semTrilha(s, st, 'A').rir}</span></div>`; })}
        <p className="mini">Introdução → Hipertrofia → Força → Potência e Estabilização, com reavaliação no fim. É a mesma sequência usada nas consultorias, comprimida em 30 dias.</p></div>
      <div className="card"><p className="eyebrow">VOLUME DA SEMANA ${semN} · SÉRIES POR GRUPO</p>
        <p className="mini">Faixa do seu nível: ${faixaV[0]}–${faixaV[1]} séries por grupo prioritário, cada grupo 2× ou mais na semana.</p>
        ${Object.keys(GRUPO_NOME).filter(function (g) { return vol.v[g]; }).map(function (g) {
          var s = vol.v[g], ok = s >= faixaV[0] && s <= faixaV[1] + 4;
          return html`<div className="vol" key=${g}><span>${GRUPO_NOME[g]}</span><div className="vol-bar"><i style=${{ width: Math.min(100, 100 * s / 24) + '%', background: s > faixaV[1] + 4 ? '#FFC53D' : ok ? '#3DDC97' : '#7FB2FF' }}></i><em style=${{ left: (100 * faixaV[0] / 24) + '%', width: (100 * (faixaV[1] - faixaV[0]) / 24) + '%' }}></em></div><b>${s}</b><small>${vol.freq[g]}×</small></div>`;
        })}
        <p className="mini">Faixa verde clara = alvo. Glúteo e posterior ficam acima de propósito: são a especialização do desafio.</p></div>
      <div className="card"><p className="eyebrow">COMO LER O TREINO</p>
        <div className="passo"><span>RIR</span><div><b>“Sobrar 2 reps”</b><p>Pare a série quando sentir que ainda conseguiria fazer mais 2. Treinar perto da falha, sem ir até ela, dá resultado com segurança.</p></div></div>
        <div className="passo"><span>↑</span><div><b>Dupla progressão</b><p>Faixa de 8–12: comece com 8. Quando fizer 12 em todas as séries, suba a carga (ou a versão do exercício) e volte para 8. O app avisa e sugere a carga.</p></div></div>
        <div className="passo"><span>↓</span><div><b>Quando regredir</b><p>Dor, técnica ruim, sono ruim ou cansaço alto: diminua a complexidade, depois a carga, depois a amplitude. Use “Senti dor” ou o check-in antes do treino.</p></div></div>
        <div className="passo"><span>⚡</span><div><b>Métodos</b><p>Bi-set (semana 2), pausa ou rest-pause (semana 3), isometria ou drop-set (semana 4). Sempre no último exercício e nunca no lugar da técnica.</p></div></div></div>
      <div className="card"><p className="eyebrow">SUAS ZONAS DE CARDIO ${f ? '· FC MÁX ' + f + ' BPM' : ''}</p>
        ${['Z1', 'Z2', 'Z3', 'Z4'].map(function (z) { var Z = ZONAS[z]; return html`<div className="linha-sema" key=${z}><span><b>${z}</b> · ${Math.round(Z[0] * 100)}–${Math.round(Z[1] * 100)}%${f ? ' · ' + Math.round(f * Z[0]) + '–' + Math.round(f * Z[1]) + ' bpm' : ''}</span><span className="mini">RPE ${Z[2]} · ${Z[3]}</span></div>`; })}
        <p className="mini">FC máxima estimada por 220 − idade. Progressão do cardio: primeiro duração, depois frequência, por último intensidade. Intervalado nunca antes de dia de perna.</p></div>
      <div className="card"><p className="eyebrow">REFERÊNCIAS DOS TESTES E CÁLCULOS</p>
        <ul className="refs"><li>Joelho-parede: teste de dorsiflexão com carga.</li><li>Agachamento com braços acima da cabeça: checklist NASM.</li><li>Springer et al. (2007): apoio unipodal por idade.</li><li>Piva et al. (2006): step-down lateral.</li><li>Thomas modificado e elevação ativa da perna estendida.</li><li>McGill: resistência do core e prancha lateral.</li><li>Rikli & Jones: sentar e levantar 30 s (60+).</li><li>CSEP/ACSM: flexões.</li><li>Epley (1985): estimativa de 1RM para a carga sugerida.</li><li>ACSM: zonas por % da FC máxima e escala RPE.</li></ul></div>
      <p className="assinatura">Sistema Mestre de Prescrição · ${CONFIG.MARCA}</p>
    </div>`;
  }

  // ---------- ABA: Progresso ----------
  function Sparkline(props) {
    var v = props.v; if (v.length < 2) return html`<div className="mini">Faça mais um treino deste exercício para ver a curva.</div>`;
    var max = Math.max.apply(null, v), min = Math.min.apply(null, v), W = 260, H = 60;
    var pts = v.map(function (x, k) { return [k * W / (v.length - 1), H - 6 - (max === min ? 0.5 : (x - min) / (max - min)) * (H - 12)]; });
    return html`<svg viewBox=${'0 0 ' + W + ' ' + H} className="spark"><polyline points=${pts.map(function (p) { return p.join(','); }).join(' ')} fill="none" stroke="#FF5A36" strokeWidth="2.5" strokeLinejoin="round"/>
      ${pts.map(function (p, k) { return html`<circle key=${k} cx=${p[0]} cy=${p[1]} r="3" fill=${k === pts.length - 1 ? '#C6F432' : '#FF5A36'}/>`; })}</svg>`;
  }
  function Progresso(props) {
    var st = props.st, t = totais(st);
    var comLog = Object.keys(st.log).filter(function (id) { var e = EX[id]; return e && ['principal', 'core', 'potencia'].indexOf(e.grupo) >= 0 && st.log[id].length; });
    var _s = useState(comLog[0] || ''), sel = _s[0], setSel = _s[1];
    var _h = useState('07:00'), hora = _h[0], setHora = _h[1];
    var _m = useState(''), msg = _m[0], setMsg = _m[1];
    var e = EX[sel];
    var serie = (st.log[sel] || []).map(function (l) { var best = 0; l.sets.forEach(function (s) { var v = e && e.carga && s.kg ? s.kg * (1 + (s.r || 0) / 30) : (s.r || s.seg || 0); best = Math.max(best, v); }); return Math.round(best * 10) / 10; });
    return html`<div className="aba">
      <p className="eyebrow">SEU PROGRESSO</p>
      <h1 className="h1">Evolução<br/><span className="laranja">que dá pra ver.</span></h1>
      <div className="stats grade">
        <div><b>${t.feitos}/30</b><small>dias</small></div><div><b>🔥 ${sequencia(st)}</b><small>sequência (máx. ${maiorSequencia(st)})</small></div>
        <div><b>${t.min}</b><small>minutos</small></div><div><b>${t.series}</b><small>séries</small></div>
      </div>
      <div className="card"><p className="eyebrow">EVOLUÇÃO POR EXERCÍCIO</p>
        ${comLog.length ? html`<div className="pilha">
          <select className="inp" value=${sel} onChange=${function (ev) { setSel(ev.target.value); }}>${comLog.map(function (id) { return html`<option key=${id} value=${id}>${EX[id].nome}</option>`; })}</select>
          <${Sparkline} v=${serie}/>
          <p className="mini">${e && e.carga ? 'Força estimada (1RM pela fórmula de Epley) em cada treino.' : 'Melhor série em cada treino.'}</p></div>`
        : html`<p className="mini">Conclua seu primeiro treino para ver a evolução das cargas e repetições.</p>`}
      </div>
      <${Medidas} st=${st} add=${props.addMedida}/>
      <div className="card"><p className="eyebrow">CONQUISTAS · ${Object.keys(st.conq).length}/${CONQ.length}</p>
        <div className="conqs">${CONQ.map(function (q) { var on = !!st.conq[q[0]]; return html`<div key=${q[0]} className=${'conq' + (on ? ' on' : '')}><span>${on ? q[1] : '🔒'}</span><b>${q[2]}</b><small>${q[3]}</small></div>`; })}</div></div>
      ${st.teste.ini && html`<div className="card"><p className="eyebrow">ONDE SEU CORPO TRAVA</p>
        ${TESTES.filter(function (x) { return st.teste.ini.cores[x.id]; }).map(function (x) { return html`<div className="linha-sema" key=${x.id}><span>${x.titulo}</span><span className="antes-depois"><${Semaforo} cor=${st.teste.ini.cores[x.id]}/>${st.teste.fim && html`<span>→</span>`}${st.teste.fim && html`<${Semaforo} cor=${st.teste.fim.cores[x.id]}/>`}</span></div>`; })}
        <p className="mini">O reteste é liberado no dia 30.</p></div>`}
      <div className="card ajustes"><p className="eyebrow">AJUSTES</p>
        <label className="linha-entre"><span>Som do cronômetro</span><input type="checkbox" checked=${st.som} onChange=${function (ev) { props.set({ som: ev.target.checked }); }}/></label>
        <label className="linha-entre"><span>Vibração</span><input type="checkbox" checked=${st.vib} onChange=${function (ev) { props.set({ vib: ev.target.checked }); }}/></label>
        <div className="linha-entre"><span>Local de treino</span><div className="tri mini-tri">${[['casa', 'Casa'], ['academia', 'Academia']].map(function (l) { return html`<button key=${l[0]} className=${'tri-b' + (st.local === l[0] ? ' on' : '')} onClick=${function () { props.set({ local: l[0] }); }}>${l[1]}</button>`; })}</div></div>
        <div className="linha-entre"><span>Lembrete diário na agenda</span><input className="inp hora" type="time" value=${hora} onInput=${function (ev) { setHora(ev.target.value); }}/></div>
        <button className="btn sec" onClick=${function () { var emFrame = false; try { emFrame = window.self !== window.top; } catch (er) { emFrame = true; } setMsg(emFrame ? 'Aqui na pré-visualização o download fica bloqueado. No app instalado (Netlify) este botão baixa o lembrete.' : baixarICS(hora) ? 'Abra o arquivo baixado para adicionar o lembrete à sua agenda (30 dias).' : 'Seu navegador bloqueou o download. Tente pelo app instalado.'); }}>📅 Adicionar lembrete de 30 dias</button>
        ${msg && html`<p className="mini">${msg}</p>`}
        <button className="link" onClick=${props.refazerTeste}>Refazer a avaliação inicial</button>
        <button className="link" onClick=${props.editarPerfil}>Editar nome, idade, objetivo e equipamento</button>
        <a className="link" href=${'https://wa.me/' + CONFIG.WHATS} target="_blank" rel="noopener">Suporte no WhatsApp</a>
        <${Confirma} cls="link perigo" ok=${props.apagar}>Apagar meus dados e recomeçar</${Confirma}>
      </div>
      <p className="assinatura">Método ${CONFIG.MARCA} · Andrews Notargiacomo · @${CONFIG.INSTA}</p>
    </div>`;
  }

  // ---------- APP ----------
  function App() {
    var _s = useState(function () {
      var s = carregar() || novoEstado();
      try { var q = new URLSearchParams(location.search).get('c'); if (q && CONFIG.CODIGOS.some(function (c) { return c.toUpperCase() === q.toUpperCase(); })) s.acesso = true; } catch (e) {}
      return s;
    }), st = _s[0], setSt = _s[1];
    var _t = useState('hoje'), aba = _t[0], setAba = _t[1];
    var _m = useState(null), modo = _m[0], setModo = _m[1];
    var _vd = useState(null), verDia = _vd[0], setVerDia = _vd[1];
    var _ve = useState(null), verEx = _ve[0], setVerEx = _ve[1];
    var _ck = useState(null), checkin = _ck[0], setCheckin = _ck[1];
    var _ed = useState(false), editar = _ed[0], setEditar = _ed[1];

    useEffect(function () { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} SOM.on = st.som; SOM.vib = st.vib; }, [st]);
    useEffect(function () { var c = checarConquistas(st); if (c.novas.length) setSt(function (p) { return Object.assign({}, p, { conq: c.conq }); }); }, []);
    function set(patch) { setSt(function (p) { return Object.assign({}, p, patch); }); }
    function addMedida(m) { setSt(function (p) { var n = Object.assign({}, p, { medidas: (p.medidas || []).concat([m]) }); n.conq = checarConquistas(n).conq; return n; }); }
    function topo() { window.scrollTo(0, 0); }

    if (!st.acesso) return html`<${Acesso} ok=${function () { set({ acesso: true }); }}/>`;
    if (!st.trilha) return html`<${Trilhas} st=${st} inicio=${true} ok=${function (id) { set({ trilha: id }); topo(); }}/>`;
    if (!st.nome || !st.objetivo || !st.local || !st.idade || editar) return html`<${BoasVindas} st=${st} ok=${function (d) { set(d); setEditar(false); topo(); }}/>`;
    function salvarTeste(res, final) {
      var a = avaliar(res, st), reg = { res: res, cores: a.cores, prio: a.prio, nivel: a.nivel, niveis: a.niveis, dor: a.dor, potencia: a.potencia, potNivel: a.potNivel, modo: modo && modo.modoTeste, data: hojeISO() };
      if (!final) { setSt(function (p) { return Object.assign({}, p, { teste: Object.assign({}, p.teste, { ini: reg }), prio: a.prio, nivel: a.nivel, niveis: a.niveis, dor: a.dor, potencia: a.potencia, potNivel: a.potNivel, tipoTeste: reg.modo }); }); setModo({ tipo: 'resultado' }); }
      else { setSt(function (p) { var n = Object.assign({}, p, { teste: Object.assign({}, p.teste, { fim: reg }) }); n.dias = Object.assign({}, n.dias); n.dias[30] = { feito: true, data: hojeISO(), min: 15, series: 0 }; n.conq = checarConquistas(n).conq; return n; }); setModo({ tipo: 'resultadoFinal' }); }
      topo();
    }
    if (!st.teste.ini || (modo && (modo.tipo === 'escolha' || modo.tipo === 'teste'))) {
      if (modo && modo.tipo === 'resultado') return html`<${Resultado} st=${st} addMedida=${addMedida} ok=${function () { setModo(null); setAba('hoje'); topo(); }}/>`;
      if (!modo || modo.tipo === 'escolha') return html`<${EscolhaTeste} st=${st} voltar=${st.teste.ini ? function () { setModo(null); } : function () { set({ objetivo: '' }); }} ok=${function (m) { setModo({ tipo: 'teste', modoTeste: m }); topo(); }}/>`;
      return html`<${Teste} key=${modo.modoTeste} st=${st} modo=${modo.modoTeste} voltar=${function () { setModo({ tipo: 'escolha' }); }} ok=${function (res) { salvarTeste(res, false); }}/>`;
    }
    if (modo && modo.tipo === 'resultado') return html`<${Resultado} st=${st} addMedida=${addMedida} ok=${function () { setModo(null); setAba('hoje'); topo(); }}/>`;
    if (modo && modo.tipo === 'reteste') return html`<${Teste} reteste=${true} st=${st} modo=${st.tipoTeste || 'completo'} voltar=${function () { setModo(null); }} ok=${function (res) { salvarTeste(res, true); }}/>`;
    if (modo && modo.tipo === 'resultadoFinal') return html`<${Resultado} st=${st} final=${true} addMedida=${addMedida} ok=${function () { setModo(null); setAba('progresso'); topo(); }}/>`;
    if (modo && modo.tipo === 'treino') return html`<${Treino} key=${modo.n + JSON.stringify(modo.opts)} n=${modo.n} st=${st} opts=${modo.opts}
      sair=${function () { setModo(null); }}
      facil=${function (base, forcar) { var f = Object.assign({}, st.facil), x = Object.assign({}, st.extra); if (forcar) f[base] = true; else f[base] = !f[base]; if (f[base] && x[base] > 0) x[base] = 0; set({ facil: f, extra: x }); }}
      subir=${function (base) { var x = Object.assign({}, st.extra), f = Object.assign({}, st.facil); if (f[base]) f[base] = false; else x[base] = (x[base] || 0) + 1; var n = Object.assign({}, st, { extra: x, facil: f }); n.conq = checarConquistas(n).conq; setSt(n); }}
      fim=${function (r) {
        var n = Object.assign({}, st); n.dias = Object.assign({}, st.dias); n.log = Object.assign({}, st.log);
        n.dias[modo.n] = { feito: true, data: hojeISO(), min: r.min, series: r.series, leve: !!(modo.opts && modo.opts.leve), troca: !!(modo.opts && modo.opts.troca) };
        Object.keys(r.porEx).forEach(function (id) { n.log[id] = (n.log[id] || []).concat([r.porEx[id]]); });
        var c = checarConquistas(n); n.conq = c.conq;
        setSt(n); setModo({ tipo: 'fim', n: modo.n, r: r, novas: c.novas }); topo();
      }}/>`;
    if (modo && modo.tipo === 'fim') return html`<${Fim} st=${st} n=${modo.n} r=${modo.r} novas=${modo.novas} ok=${function () { setModo(null); setAba('hoje'); topo(); }}/>`;

    function treinar(n) { setVerDia(null); setVerEx(null); setCheckin(n); }
    function marcar(n) { setSt(function (p) { var x = Object.assign({}, p); x.dias = Object.assign({}, p.dias); x.dias[n] = { feito: true, data: hojeISO(), min: 0, series: 0 }; x.conq = checarConquistas(x).conq; return x; }); }

    var ABAS = [['hoje', 'Hoje', '◉'], ['plano', 'Plano', '▦'], ['trilhas', 'Trilhas', '◧'], ['exercicios', 'Exercícios', '◆'], ['metodo', 'Método', '✦'], ['progresso', 'Progresso', '▲']];
    return html`<div className="app">
      ${aba === 'hoje' && html`<${Hoje} st=${st} treinar=${treinar} ver=${setVerDia} marcar=${marcar} reteste=${function () { setModo({ tipo: 'reteste' }); topo(); }} recomecar=${function () { set({ dias: {}, facil: {}, teste: { ini: st.teste.ini, fim: null } }); }}/>`}
      ${aba === 'plano' && html`<${Plano} st=${st} ver=${setVerDia}/>`}
      ${aba === 'trilhas' && html`<${Trilhas} st=${st} ok=${function (id) { set({ trilha: id }); }}/>`}
      ${aba === 'exercicios' && html`<${Exercicios} st=${st} abrirEx=${setVerEx}/>`}
      ${aba === 'metodo' && html`<${Metodo} st=${st}/>`}
      ${aba === 'progresso' && html`<${Progresso} st=${st} set=${set} addMedida=${addMedida} editarPerfil=${function () { setEditar(true); topo(); }} refazerTeste=${function () { setModo({ tipo: 'escolha' }); topo(); }} apagar=${function () { var n = novoEstado(); n.acesso = true; setSt(n); setAba('hoje'); }}/>`}
      ${verDia && html`<${VerDia} n=${verDia} st=${st} fechar=${function () { setVerDia(null); }} treinar=${treinar} abrirEx=${function (id) { setVerEx(id); }}/>`}
      ${verEx && html`<${DetalheEx} id=${verEx} fechar=${function () { setVerEx(null); }} abrir=${setVerEx}/>`}
      ${checkin && html`<${CheckIn} fechar=${function () { setCheckin(null); }} ok=${function (o) { var n = checkin; setCheckin(null); setModo({ tipo: 'treino', n: n, opts: o }); topo(); }}/>`}
      <nav className="tabbar">${ABAS.map(function (a) { return html`<button key=${a[0]} className=${aba === a[0] ? 'on' : ''} onClick=${function () { setAba(a[0]); topo(); }}><i>${a[2]}</i><span>${a[1]}</span></button>`; })}</nav>
    </div>`;
  }

  window.__xz = { planoDia: planoDia, avaliar: avaliar };
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); window.__xzInstall = e; });
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost') && !/claude|claudeusercontent/.test(location.hostname)) {
    try { navigator.serviceWorker.register('sw.js').catch(function () {}); } catch (e) {}
  }
  ReactDOM.createRoot(document.getElementById('root')).render(h(App));
})();
