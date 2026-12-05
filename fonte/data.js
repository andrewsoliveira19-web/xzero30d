// XZERO 30D — biblioteca de exercícios (Sistema Mestre adaptado para casa) e plano de 30 dias
(function (root) {
  var QUAD = { t: 0, th1: 90, sh1: 180, ft1: 180, th2: 90, sh2: 180, ft2: 180, ua1: 92, fa1: 92, ua2: 92, fa2: 92 };
  var quad = function (o) { var r = {}; for (var k in QUAD) r[k] = QUAD[k]; r.t = -14; for (var j in o) r[j] = o[j]; return r; };
  var FRONT = { hw: 7, sw: 11 };
  var fr = function (o) { var r = { hw: 7, sw: 11 }; for (var j in o) r[j] = o[j]; return r; };
  var ANK = function (x) { return { j: 'an1', x: x || 100, y: 118 }; };

  // grupo: aquec | ativ | principal | core | along | cardio
  var EX = {
    // ---------- AQUECIMENTO / MOBILIDADE ----------
    gato_camelo: { nome: 'Gato-camelo', grupo: 'aquec', tipo: 'tempo', m: 'mobilidade', dur: 4200,
      dicas: ['Mãos embaixo dos ombros, joelhos embaixo do quadril', 'Arredonda a coluna soltando o ar, depois afunda devagar', 'Movimento lento, vértebra por vértebra'],
      anchor: { j: 'kn1', x: 82, y: 117 }, A: quad({ b: 7, h: 35 }), B: quad({ b: -6, h: -30 }) },
    rotacao_toracica: { nome: 'Rotação torácica em 4 apoios', grupo: 'aquec', tipo: 'tempo', m: 'mobilidade', lado: true, dur: 3600,
      dicas: ['Quadril parado, quem gira é o meio das costas', 'Olhe para a mão que sobe', 'Solte o ar no fim do giro'],
      anchor: { j: 'kn1', x: 82, y: 117 }, A: quad({ ua1: 150, fa1: 20 }), B: quad({ ua1: -95, fa1: -95, h: -25 }) },
    flexor_quadril: { nome: 'Mobilidade de flexor do quadril', grupo: 'aquec', tipo: 'tempo', m: 'mobilidade', lado: true, dur: 3600,
      dicas: ['Joelho de trás no chão (use uma toalha)', 'Contraia o glúteo de trás e leve o quadril à frente', 'Costas retas, sem arquear a lombar'],
      anchor: ANK(122), A: { th1: 15, sh1: 90, th2: 105, sh2: 180, ft2: 180, ua1: 90, ua2: 90 }, B: { th1: 0, sh1: 80, th2: 125, sh2: 182, ft2: 180, ua1: -82, fa1: -86, ua2: -84, fa2: -88 } },
    mob_tornozelo: { nome: 'Joelho à frente (tornozelo)', grupo: 'aquec', tipo: 'tempo', m: 'panturrilha', lado: true, dur: 3000,
      dicas: ['Calcanhar da frente colado no chão', 'Leve o joelho na direção do dedão', 'Vai e volta sem pressa'],
      anchor: ANK(118), props: [{ t: 'wall', x: 138 }],
      A: { th1: 10, sh1: 95, th2: 108, sh2: 180, ft2: 180, ua1: 60, fa1: 15, ua2: 60, fa2: 15 }, B: { th1: 0, sh1: 70, th2: 105, sh2: 182, ft2: 180, ua1: 40, fa1: 10, ua2: 40, fa2: 10 } },
    wall_slide: { nome: 'Deslizamento na parede', grupo: 'aquec', tipo: 'tempo', m: 'costas', dur: 3600,
      dicas: ['Costas, glúteo e cabeça encostados na parede', 'Suba os braços deslizando sem tirar a lombar', 'Desça puxando os cotovelos para o bolso de trás'],
      anchor: ANK(92), props: [{ t: 'wall', x: 74 }], A: { t: -90, th1: 92, sh1: 88, ua1: 120, fa1: -95, ua2: 120, fa2: -95 }, B: { t: -90, th1: 92, sh1: 88, ua1: -100, fa1: -96, ua2: -100, fa2: -96 } },

    // ---------- ATIVAÇÃO ----------
    ponte: { nome: 'Ponte de glúteo', grupo: 'ativ', tipo: 'reps', m: 'gluteo', facil: null, dificil: 'hip_thrust', chain: 'ponte',
      dicas: ['Pés na largura do quadril, perto do bumbum', 'Suba empurrando o chão com os calcanhares', 'Aperte o glúteo 1 s em cima, sem arquear a lombar'],
      anchor: ANK(124), props: [{ t: 'mat' }],
      A: { t: 180, th1: -45, sh1: 75, ua1: 2, fa1: 0 }, B: { t: 160, th1: -15, sh1: 95, ua1: 8, fa1: 0 } },
    ostra: { nome: 'Ostra com mini band', grupo: 'ativ', tipo: 'reps', m: 'gluteo', lado: true, dificil: 'abducao_deitada',
      dicas: ['Deitada de lado, pés juntos e joelhos dobrados', 'Abra o joelho de cima sem girar o quadril para trás', 'Sem band? Faça igual, mais devagar'],
      anchor: { j: 'hip', x: 96, y: 109 }, props: [{ t: 'mat' }, { t: 'band' }],
      A: { t: 180, th1: 8, sh1: 162, ft1: 180, th2: 12, sh2: 162, ft2: 180, ua1: 55, fa1: 5, ua2: 185, fa2: -60 },
      B: { t: 180, th1: -25, sh1: 132, ft1: 180, th2: 12, sh2: 162, ft2: 180, ua1: 55, fa1: 5, ua2: 185, fa2: -60 } },
    abducao_deitada: { nome: 'Abdução de quadril deitada', grupo: 'ativ', tipo: 'reps', m: 'gluteo', lado: true, facil: 'ostra', dificil: 'abducao_pe',
      dicas: ['Corpo em linha reta, quadril empilhado', 'Suba a perna levemente para trás, calcanhar na frente', 'Desce devagar, sem encostar'],
      anchor: { j: 'hip', x: 82, y: 110 }, props: [{ t: 'mat' }],
      A: { t: 180, th1: 1, sh1: 1, ft1: -80, th2: 3, sh2: 3, ft2: -80, ua1: 70, fa1: 10, ua2: 185, fa2: -60 },
      B: { t: 180, th1: -32, sh1: -32, ft1: -110, th2: 3, sh2: 3, ft2: -80, ua1: 70, fa1: 10, ua2: 185, fa2: -60 } },
    passada_lateral: { nome: 'Passada lateral com mini band', grupo: 'ativ', tipo: 'reps', m: 'gluteo', lado: true,
      dicas: ['Meio agachamento, joelhos levemente para fora', 'Passos curtos sem juntar os pés', 'Tronco firme, sem balançar'],
      anchor: { j: 'hip', x: 100, y: 71 }, props: [{ t: 'bandAnk' }],
      A: fr({ t: -90, th1: 82, sh1: 88, th2: 98, sh2: 92, ua1: 60, fa1: 150, ua2: 120, fa2: 30 }),
      B: fr({ t: -90, th1: 66, sh1: 80, th2: 104, sh2: 95, ua1: 60, fa1: 150, ua2: 120, fa2: 30 }) },
    ytw: { nome: 'Y de bruços', grupo: 'ativ', tipo: 'reps', m: 'costas',
      dicas: ['Deitada de bruços, testa perto do chão', 'Braços em Y com polegares para cima', 'Suba puxando as escápulas para baixo e para trás'],
      anchor: { j: 'hip', x: 72, y: 111 }, props: [{ t: 'mat' }],
      A: { t: 0, th1: 180, sh1: 180, ft1: 100, ua1: 3, fa1: 3, ua2: 5, fa2: 5, h: -8 }, B: { t: -6, th1: 180, sh1: 180, ft1: 100, ua1: -18, fa1: -18, ua2: -16, fa2: -16, h: -14 } },

    // ---------- PRINCIPAL: PERNAS / GLÚTEO ----------
    agach_cadeira: { nome: 'Sentar e levantar da cadeira', grupo: 'principal', tipo: 'reps', m: 'quad', dificil: 'agachamento', chain: 'agach',
      dicas: ['Pés na largura do quadril', 'Leve o quadril para trás e toque a cadeira de leve', 'Levante empurrando o chão, joelhos alinhados com os pés'],
      anchor: ANK(), props: [{ t: 'chair', x: 58, w: 28, h: 24 }],
      A: { t: -90, ua1: 90, fa1: 90 }, B: { t: -55, th1: 8, sh1: 112, ua1: 0, fa1: 0 } },
    agachamento: { nome: 'Agachamento livre', grupo: 'principal', tipo: 'reps', m: 'quad', facil: 'agach_cadeira', dificil: 'agach_goblet', chain: 'agach',
      dicas: ['Desça como se fosse sentar atrás', 'Peito aberto, calcanhar no chão', 'Joelhos apontando para os dedos (não deixe entrar)'],
      anchor: ANK(), A: { t: -88, ua1: 70, fa1: 70 }, B: { t: -55, th1: 8, sh1: 112, ua1: 0, fa1: 0 } },
    agach_goblet: { nome: 'Agachamento goblet (halter no peito)', grupo: 'principal', tipo: 'reps', m: 'quad', facil: 'agachamento', chain: 'agach', carga: true,
      dicas: ['Segure o peso colado no peito', 'Desça entre as pernas, tronco alto', 'Sem halter: galão de água ou mochila'],
      anchor: ANK(), props: [{ t: 'db1' }], A: { t: -88, ua1: 75, fa1: -80 }, B: { t: -58, th1: 8, sh1: 112, ua1: 75, fa1: -70 } },
    afundo_estatico: { nome: 'Afundo estático (base fixa)', grupo: 'principal', tipo: 'reps', m: 'gluteo', lado: true, dificil: 'afundo_reverso', chain: 'afundo',
      dicas: ['Pés afastados como um passo grande', 'Desce reto, como um elevador', 'Joelho da frente alinhado com o pé'],
      anchor: ANK(108), A: { t: -88, th1: 72, sh1: 100, th2: 115, sh2: 135, ft2: 70 }, B: { t: -86, th1: 15, sh1: 100, th2: 105, sh2: 175, ft2: 120 } },
    afundo_reverso: { nome: 'Afundo reverso', grupo: 'principal', tipo: 'reps', m: 'gluteo', lado: true, facil: 'afundo_estatico', dificil: 'bulgaro', chain: 'afundo',
      dicas: ['Dê um passo para trás e desça', 'Tronco levemente inclinado à frente = mais glúteo', 'Volte empurrando com o pé da frente'],
      anchor: ANK(108), A: { t: -88 }, B: { t: -80, th1: 15, sh1: 100, th2: 105, sh2: 175, ft2: 120, ua1: 95, ua2: 95 } },
    bulgaro: { nome: 'Agachamento búlgaro (pé na cadeira)', grupo: 'principal', tipo: 'reps', m: 'gluteo', lado: true, facil: 'afundo_reverso', chain: 'afundo',
      dicas: ['Peito do pé de trás apoiado na cadeira', 'Desça até o joelho de trás quase tocar o chão', 'Mais inclinação do tronco = mais glúteo'],
      anchor: ANK(104), props: [{ t: 'chair', x: 34, w: 26, h: 16 }],
      A: { t: -85, th1: 65, sh1: 105, th2: 138, sh2: 160, ft2: 180 }, B: { t: -75, th1: 15, sh1: 100, th2: 112, sh2: 198, ft2: 180 } },
    hip_hinge: { nome: 'Dobradiça de quadril (mãos no quadril)', grupo: 'principal', tipo: 'reps', m: 'posterior', dificil: 'stiff', chain: 'hinge',
      dicas: ['Joelhos levemente dobrados e parados', 'Empurre o quadril para trás até sentir a parte de trás da coxa', 'Coluna reta o tempo todo'],
      anchor: ANK(), A: { t: -88, ua1: 120, fa1: 30, ua2: 120, fa2: 30 }, B: { t: -18, th1: 100, sh1: 82, ua1: 175, fa1: 120, ua2: 175, fa2: 120 } },
    stiff: { nome: 'Stiff com halter', grupo: 'principal', tipo: 'reps', m: 'posterior', facil: 'hip_hinge', dificil: 'stiff_uni', chain: 'hinge', carga: true,
      dicas: ['Peso desliza rente às coxas', 'Quadril vai para trás, não para baixo', 'Suba apertando o glúteo'],
      anchor: ANK(), props: [{ t: 'db' }], A: { t: -88, ua1: 92, fa1: 92 }, B: { t: -18, th1: 100, sh1: 82, ua1: 92, fa1: 92 } },
    stiff_uni: { nome: 'Stiff unilateral', grupo: 'principal', tipo: 'reps', m: 'posterior', lado: true, facil: 'stiff', chain: 'hinge', carga: true,
      dicas: ['Perna de apoio com joelho levemente dobrado', 'Perna de trás sobe em linha com o tronco', 'Quadril nivelado, sem girar'],
      anchor: ANK(), props: [{ t: 'db1' }], A: { t: -88, th2: 96, sh2: 92, ft2: 30, ua1: 92, fa1: 92 }, B: { t: -12, th1: 98, sh1: 84, th2: 172, sh2: 172, ft2: 100, ua1: 92, fa1: 92, ua2: 92, fa2: 92 } },
    hip_thrust: { nome: 'Elevação pélvica no sofá', grupo: 'principal', tipo: 'reps', m: 'gluteo', facil: 'ponte', dificil: 'ponte_uni', chain: 'ponte', carga: true,
      dicas: ['Base das escápulas na beirada do sofá', 'Queixo para baixo, olhar para frente', 'Em cima: canela na vertical e glúteo apertado 1 s'],
      anchor: ANK(131), props: [{ t: 'chair', x: 40, w: 32, h: 24 }],
      A: { t: 200, th1: -30, sh1: 85, ua1: 170, fa1: 170, h: -10 }, B: { t: 180, th1: 0, sh1: 92, ua1: 175, fa1: 175, h: -25 } },
    ponte_uni: { nome: 'Ponte unilateral', grupo: 'principal', tipo: 'reps', m: 'gluteo', lado: true, facil: 'hip_thrust', chain: 'ponte',
      dicas: ['Uma perna estendida no alto', 'Suba pelo calcanhar do pé apoiado', 'Quadril reto, sem cair para o lado'],
      anchor: { j: 'an2', x: 124, y: 118 }, props: [{ t: 'mat' }],
      A: { t: 180, th2: -45, sh2: 75, th1: -28, sh1: -28, ua1: 2, fa1: 0, ua2: 2, fa2: 0 }, B: { t: 160, th2: -15, sh2: 95, th1: -20, sh1: -20, ua1: 8, fa1: 0, ua2: 8, fa2: 0 } },
    coice: { nome: 'Coice em 4 apoios', grupo: 'principal', tipo: 'reps', m: 'gluteo', lado: true,
      dicas: ['Joelho dobrado a 90°, sola do pé para o teto', 'Suba até a coxa ficar na linha do tronco', 'Abdômen firme, sem arquear a lombar'],
      anchor: { j: 'kn2', x: 82, y: 117 }, A: quad({ th1: 96, sh1: 175 }), B: quad({ th1: 188, sh1: -88, ft1: -175 }) },
    step_up: { nome: 'Subida no degrau / cadeira', grupo: 'principal', tipo: 'reps', m: 'gluteo', lado: true,
      dicas: ['Pé inteiro no degrau', 'Suba empurrando com a perna de cima (não dê impulso com a de baixo)', 'Desça devagar, controlando'],
      anchor: { j: 'an1', x: 120, y: 96 }, props: [{ t: 'chair', x: 104, w: 38, h: 22 }],
      A: { t: -80, th1: 10, sh1: 110, th2: 100, sh2: 92, ua1: 100, ua2: 80 }, B: { t: -88, th1: 94, sh1: 88, th2: 60, sh2: 120, ua1: 80, ua2: 100 } },
    agach_sumo: { nome: 'Agachamento sumô', grupo: 'principal', tipo: 'reps', m: 'gluteo', carga: true,
      dicas: ['Pés bem afastados, pontas para fora', 'Joelhos vão na direção dos pés', 'Tronco alto, desce reto'],
      anchor: ANK(124), props: [{ t: 'db1' }],
      A: fr({ t: -90, th1: 60, sh1: 75, th2: 120, sh2: 105, ua1: 100, fa1: 95, ua2: 80, fa2: 85 }),
      B: fr({ t: -90, th1: 30, sh1: 97, th2: 150, sh2: 83, ua1: 100, fa1: 95, ua2: 80, fa2: 85 }) },
    abducao_pe: { nome: 'Abdução em pé com mini band', grupo: 'principal', tipo: 'reps', m: 'gluteo', lado: true, facil: 'abducao_deitada',
      dicas: ['Apoie a mão na parede se precisar', 'Leve a perna para o lado e um pouco para trás', 'Tronco reto, sem inclinar'],
      anchor: { j: 'an2', x: 96, y: 118 }, props: [{ t: 'bandAnk' }],
      A: fr({ t: -90, th1: 88, sh1: 88, th2: 92, sh2: 92, ua1: 60, fa1: 155, ua2: 120, fa2: 25 }),
      B: fr({ t: -94, th1: 58, sh1: 58, th2: 92, sh2: 92, ua1: 60, fa1: 155, ua2: 120, fa2: 25 }) },
    wall_sit: { nome: 'Cadeirinha na parede', grupo: 'principal', tipo: 'tempo', m: 'quad', hold: true,
      dicas: ['Costas inteiras na parede', 'Joelhos a 90°, em cima dos tornozelos', 'Respire normal, não prenda o ar'],
      anchor: ANK(112), props: [{ t: 'wall', x: 74 }], A: { t: -90, th1: 0, sh1: 90, ua1: 55, fa1: 15, ua2: 55, fa2: 15 } },

    // ---------- PRINCIPAL: SUPERIORES / POSTURA ----------
    flexao_parede: { nome: 'Flexão na parede', grupo: 'principal', tipo: 'reps', m: 'peito', dificil: 'flexao_inclinada', chain: 'flexao',
      dicas: ['Mãos na altura do peito', 'Corpo em prancha, do calcanhar à cabeça', 'Cotovelos a 45° do corpo'],
      anchor: ANK(85), props: [{ t: 'wall', x: 151 }], A: { t: -70, th1: 110, sh1: 110, ua1: -2, fa1: -2 }, B: { t: -60, th1: 120, sh1: 120, ua1: 70, fa1: -54 } },
    flexao_inclinada: { nome: 'Flexão inclinada (mãos no sofá)', grupo: 'principal', tipo: 'reps', m: 'peito', facil: 'flexao_parede', dificil: 'flexao_joelhos', chain: 'flexao',
      dicas: ['Mãos na beirada firme do sofá ou cadeira', 'Desça o peito até perto da beirada', 'Abdômen e glúteo travados'],
      anchor: { j: 'to1', x: 55, y: 118 }, props: [{ t: 'chair', x: 140, w: 34, h: 30 }],
      A: { t: -35, th1: 145, sh1: 145, ft1: 80, ua1: 35, fa1: 35 }, B: { t: -25, th1: 152, sh1: 152, ft1: 80, ua1: 70, fa1: -24 } },
    flexao_joelhos: { nome: 'Flexão com joelhos no chão', grupo: 'principal', tipo: 'reps', m: 'peito', facil: 'flexao_inclinada', dificil: 'flexao', chain: 'flexao',
      dicas: ['Joelhos no chão, corpo reto do joelho à cabeça', 'Mãos um pouco mais largas que os ombros', 'Desça até o peito chegar perto do chão'],
      anchor: { j: 'kn1', x: 70, y: 117 }, props: [{ t: 'mat' }],
      A: { t: -40, th1: 145, sh1: 200, ft1: 180, ua1: 95, fa1: 95 }, B: { t: -22, th1: 158, sh1: 205, ft1: 180, ua1: 164, fa1: 71 } },
    flexao: { nome: 'Flexão de braço', grupo: 'principal', tipo: 'reps', m: 'peito', facil: 'flexao_joelhos', chain: 'flexao',
      dicas: ['Prancha firme, quadril alinhado', 'Desça o corpo inteiro junto', 'Cotovelos a 45°, não abertos em T'],
      anchor: { j: 'to1', x: 45, y: 118 }, A: { t: -22, th1: 158, sh1: 158, ft1: 95, ua1: 92, fa1: 92 }, B: { t: -10, th1: 170, sh1: 170, ft1: 95, ua1: 163, fa1: 52 } },
    remada_curvada: { nome: 'Remada curvada (halter ou mochila)', grupo: 'principal', tipo: 'reps', m: 'costas', carga: true,
      dicas: ['Tronco inclinado, coluna reta', 'Puxe os cotovelos para trás, rente ao corpo', 'Junte as escápulas 1 s em cima'],
      anchor: ANK(), props: [{ t: 'db' }], A: { t: -40, th1: 102, sh1: 80, ua1: 90, fa1: 90 }, B: { t: -40, th1: 102, sh1: 80, ua1: 160, fa1: 85 } },
    desenvolvimento: { nome: 'Desenvolvimento com halter', grupo: 'principal', tipo: 'reps', m: 'ombro', carga: true, ombro: true,
      dicas: ['Abdômen firme, sem arquear a lombar', 'Empurre para cima e levemente à frente', 'Desça até os cotovelos na altura dos ombros'],
      anchor: ANK(108), props: [{ t: 'db' }],
      A: fr({ t: -90, th1: 88, sh1: 88, th2: 92, sh2: 92, ua1: 15, fa1: -80, ua2: 165, fa2: -100 }),
      B: fr({ t: -90, th1: 88, sh1: 88, th2: 92, sh2: 92, ua1: -72, fa1: -84, ua2: -108, fa2: -96 }) },
    elevacao_lateral: { nome: 'Elevação lateral', grupo: 'principal', tipo: 'reps', m: 'ombro', carga: true, ombro: true,
      dicas: ['Cotovelos levemente dobrados', 'Suba até a altura dos ombros, não mais', 'Desça devagar (2 s)'],
      anchor: ANK(108), props: [{ t: 'db' }],
      A: fr({ t: -90, th1: 88, sh1: 88, th2: 92, sh2: 92, ua1: 80, fa1: 82, ua2: 100, fa2: 98 }),
      B: fr({ t: -90, th1: 88, sh1: 88, th2: 92, sh2: 92, ua1: -4, fa1: 4, ua2: 184, fa2: 176 }) },
    abre_elastico: { nome: 'Abertura com elástico (postura)', grupo: 'principal', tipo: 'reps', m: 'costas',
      dicas: ['Braços na altura do peito', 'Abra levando as escápulas para trás e para baixo', 'Ombros longe das orelhas'],
      anchor: ANK(108), props: [{ t: 'bandHands' }],
      A: fr({ t: -90, th1: 88, sh1: 88, th2: 92, sh2: 92, ua1: 105, fa1: 175, ua2: 75, fa2: 5 }),
      B: fr({ t: -90, th1: 88, sh1: 88, th2: 92, sh2: 92, ua1: -3, fa1: -3, ua2: 183, fa2: 183 }) },
    triceps_banco: { nome: 'Tríceps no banco / cadeira', grupo: 'principal', tipo: 'reps', m: 'triceps',
      dicas: ['Mãos na beirada, dedos para frente', 'Desça dobrando os cotovelos para trás', 'Quadril perto da cadeira'],
      anchor: ANK(140), props: [{ t: 'chair', x: 80, w: 26, h: 36 }],
      A: { t: -88, th1: 10, sh1: 95, ua1: 115, fa1: 115 }, B: { t: -88, th1: -15, sh1: 80, ua1: 156, fa1: 71 } },

    // ---------- CORE ----------
    prancha_joelhos: { nome: 'Prancha com joelhos', grupo: 'core', tipo: 'tempo', m: 'core', hold: true, dificil: 'prancha', chain: 'prancha',
      dicas: ['Cotovelos embaixo dos ombros', 'Joelhos no chão, quadril alinhado', 'Aperte o abdômen como se fosse levar um soco'],
      anchor: { j: 'el1', x: 132, y: 117 }, props: [{ t: 'mat' }], A: { t: -8, th1: 146, sh1: 200, ft1: 180, ua1: 90, fa1: 0, ua2: 90, fa2: 0 } },
    prancha: { nome: 'Prancha', grupo: 'core', tipo: 'tempo', m: 'core', hold: true, facil: 'prancha_joelhos', dificil: 'prancha_perna', chain: 'prancha',
      dicas: ['Cotovelos embaixo dos ombros', 'Glúteo contraído, quadril na linha', 'Respire curto sem soltar o abdômen'],
      anchor: { j: 'el1', x: 132, y: 117 }, props: [{ t: 'mat' }], A: { t: -8, th1: 172, sh1: 172, ft1: 100, ua1: 90, fa1: 0, ua2: 90, fa2: 0 } },
    prancha_perna: { nome: 'Prancha com elevação de perna', grupo: 'core', tipo: 'tempo', m: 'core', facil: 'prancha', chain: 'prancha', dur: 2600,
      dicas: ['Mesma prancha, alterne as pernas', 'Suba só um palmo, sem girar o quadril', 'Glúteo aperta quando a perna sobe'],
      anchor: { j: 'el1', x: 132, y: 117 }, props: [{ t: 'mat' }],
      A: { t: -8, th1: 172, sh1: 172, ft1: 100, ua1: 90, fa1: 0, ua2: 90, fa2: 0 }, B: { t: -8, th1: 162, sh1: 162, ft1: 100, th2: 172, sh2: 172, ft2: 100, ua1: 90, fa1: 0, ua2: 90, fa2: 0 } },
    prancha_lateral_j: { nome: 'Prancha lateral com joelhos', grupo: 'core', tipo: 'tempo', m: 'core', hold: true, lado: true, dificil: 'prancha_lateral', chain: 'plateral',
      dicas: ['Cotovelo embaixo do ombro', 'Joelhos dobrados, quadril alto', 'Corpo em linha do joelho à cabeça'],
      anchor: { j: 'el1', x: 136, y: 117 }, props: [{ t: 'mat' }],
      A: fr({ hw: 6, sw: 10, t: -20, th1: 150, sh1: 205, ft1: 180, th2: 150, sh2: 205, ft2: 180, ua1: 90, fa1: 5, ua2: -95, fa2: -92 }) },
    prancha_lateral: { nome: 'Prancha lateral', grupo: 'core', tipo: 'tempo', m: 'core', hold: true, lado: true, facil: 'prancha_lateral_j', chain: 'plateral',
      dicas: ['Pés um na frente do outro', 'Quadril alto, sem cair', 'Ombro de baixo longe da orelha'],
      anchor: { j: 'el1', x: 136, y: 117 }, props: [{ t: 'mat' }],
      A: fr({ hw: 6, sw: 10, t: -20, th1: 167, sh1: 167, ft1: 90, th2: 167, sh2: 167, ft2: 90, ua1: 90, fa1: 5, ua2: -95, fa2: -92 }) },
    dead_bug: { nome: 'Dead bug', grupo: 'core', tipo: 'reps', m: 'core', lado: true,
      dicas: ['Lombar colada no chão o tempo todo', 'Estenda braço e perna opostos devagar', 'Solte o ar enquanto estende'],
      anchor: { j: 'hip', x: 112, y: 111 }, props: [{ t: 'mat' }],
      A: { t: 180, th1: -90, sh1: 0, ft1: -80, th2: -90, sh2: 0, ft2: -80, ua1: -90, fa1: -90, ua2: -90, fa2: -90 },
      B: { t: 180, th1: -90, sh1: 0, ft1: -80, th2: -8, sh2: -8, ft2: -80, ua1: 186, fa1: 182, ua2: -90, fa2: -90 } },
    perdigueiro: { nome: 'Perdigueiro (bird dog)', grupo: 'core', tipo: 'reps', m: 'core', lado: true,
      dicas: ['Estenda braço e perna opostos', 'Imagine um copo d\'água nas costas', 'Segura 2 s esticado, volta devagar'],
      anchor: { j: 'kn1', x: 82, y: 117 }, A: quad({}), B: quad({ ua1: -8, fa1: -8, th2: 182, sh2: 182, ft2: 180 }) },

    // ---------- ALONGAMENTO ----------
    along_flexor: { nome: 'Alongamento de flexor do quadril', grupo: 'along', tipo: 'tempo', m: 'mobilidade', hold: true, lado: true,
      dicas: ['Joelho de trás no chão', 'Glúteo de trás contraído', 'Sinta na frente do quadril, sem dor'],
      anchor: ANK(122), A: { th1: 0, sh1: 80, th2: 125, sh2: 182, ft2: 180, ua1: 40, fa1: 20, ua2: 40, fa2: 20 } },
    along_posterior: { nome: 'Alongamento de posterior sentada', grupo: 'along', tipo: 'tempo', m: 'posterior', hold: true,
      dicas: ['Pernas esticadas, pontas dos pés para cima', 'Incline a partir do quadril, coluna longa', 'Vá até sentir, sem forçar'],
      anchor: { j: 'hip', x: 74, y: 112 }, props: [{ t: 'mat' }], A: { t: -32, th1: 0, sh1: 0, ft1: -85, ua1: 12, fa1: 12, ua2: 12, fa2: 12 } },
    along_peitoral: { nome: 'Alongamento de peitoral na parede', grupo: 'along', tipo: 'tempo', m: 'peito', hold: true, lado: true,
      dicas: ['Antebraço apoiado na parede, cotovelo na altura do ombro', 'Gire o corpo para o lado oposto devagar', 'Ombro para baixo e para trás'],
      anchor: ANK(108), props: [{ t: 'wall', x: 76 }], A: { t: -88, ua1: 180, fa1: -90, th1: 80, sh1: 95, th2: 100, sh2: 90 } },
    crianca: { nome: 'Postura da criança', grupo: 'along', tipo: 'tempo', m: 'costas', hold: true,
      dicas: ['Sente nos calcanhares', 'Braços longe, testa no chão', 'Respire fundo, soltando as costas'],
      anchor: { j: 'kn1', x: 108, y: 116 }, props: [{ t: 'mat' }], A: { t: 6, th1: 25, sh1: 180, ft1: 180, ua1: -2, fa1: -2, ua2: 2, fa2: 2, h: -12 } },
    figura4: { nome: 'Alongamento de glúteo (figura 4)', grupo: 'along', tipo: 'tempo', m: 'gluteo', hold: true, lado: true,
      dicas: ['Deitada, tornozelo cruzado sobre o joelho', 'Puxe a coxa de baixo em direção ao peito', 'Ombros relaxados no chão'],
      anchor: { j: 'an2', x: 122, y: 118 }, props: [{ t: 'mat' }],
      A: { t: 180, th2: -45, sh2: 75, ft2: 0, th1: -70, sh1: 30, ft1: -40, ua1: -30, fa1: 10, ua2: -30, fa2: 10 } },
    along_quadriceps: { nome: 'Alongamento de quadríceps em pé', grupo: 'along', tipo: 'tempo', m: 'quad', hold: true, lado: true,
      dicas: ['Apoie a mão na parede', 'Joelhos juntos, puxe o calcanhar para o bumbum', 'Quadril levemente à frente'],
      anchor: { j: 'an2', x: 100, y: 118 }, A: { t: -90, th1: 98, sh1: -100, ft1: -170, th2: 90, sh2: 90, ua1: 112, fa1: 70, ua2: 20, fa2: -20 } },



    // ---------- EDUCATIVOS / REGRESSÕES (Sistema Mestre) ----------
    agach_assistido: { nome: 'Agachamento segurando na porta', grupo: 'principal', tipo: 'reps', m: 'quad', dificil: 'agach_cadeira', chain: 'agach',
      dicas: ['Segure no batente da porta ou num móvel firme', 'Desça levando o quadril para trás', 'Use os braços só para equilibrar, não para puxar'],
      anchor: ANK(), props: [{ t: 'line', x1: 146, y1: 20, x2: 146, y2: 120, w: 5 }], A: { t: -88, ua1: -4, fa1: -2 }, B: { t: -60, th1: 8, sh1: 112, ua1: -14, fa1: -8 } },
    hinge_bastao: { nome: 'Dobradiça com cabo de vassoura', grupo: 'principal', tipo: 'reps', m: 'posterior', dificil: 'hip_hinge', chain: 'hinge',
      dicas: ['Cabo encostado na cabeça, meio das costas e bumbum', 'Leve o quadril para trás sem o cabo descolar', 'É o educativo do stiff: aprende o movimento sem peso'],
      anchor: ANK(), A: { t: -88, ua1: 150, fa1: -110, ua2: 120, fa2: -150 }, B: { t: -20, th1: 100, sh1: 82, ua1: 200, fa1: -40, ua2: 160, fa2: -80 } },
    flexao_pes_elevados: { nome: 'Flexão com pés elevados', grupo: 'principal', tipo: 'reps', m: 'peito', facil: 'flexao', chain: 'flexao',
      dicas: ['Pés na cadeira, mãos no chão', 'Mais carga na parte de cima do peito e ombros', 'Corpo reto do calcanhar à cabeça'],
      anchor: { j: 'to1', x: 55, y: 70 }, props: [{ t: 'chair', x: 38, w: 28, h: 46 }],
      A: { t: 12, th1: 192, sh1: 192, ft1: 100, ua1: 90, fa1: 90 }, B: { t: 20, th1: 200, sh1: 200, ft1: 100, ua1: 129, fa1: 37 } },
    prancha_elevada: { nome: 'Prancha com antebraços no sofá', grupo: 'core', tipo: 'tempo', m: 'core', hold: true, dificil: 'prancha_joelhos', chain: 'prancha',
      dicas: ['Antebraços na beirada firme do sofá', 'Corpo reto, glúteo contraído', 'Mais fácil que no chão: ótima para começar'],
      anchor: { j: 'el1', x: 132, y: 92 }, props: [{ t: 'chair', x: 124, w: 40, h: 28 }], A: { t: -25, th1: 155, sh1: 155, ft1: 95, ua1: 90, fa1: 0, ua2: 90, fa2: 0 } },

    // ---------- CORE ANTI-MOVIMENTO ----------
    pallof: { nome: 'Pallof press com elástico', grupo: 'core', tipo: 'reps', m: 'core', lado: true,
      dicas: ['Elástico preso na lateral, na altura do peito', 'Empurre as mãos para frente sem deixar o tronco girar', 'Anti-rotação: o core trabalha segurando, não mexendo'],
      anchor: ANK(108), props: [{ t: 'cable', x: 28, y: 62, j: 'ha1', band: true }],
      A: { t: -90, th1: 82, sh1: 96, th2: 98, sh2: 86, ua1: 100, fa1: -8, ua2: 100, fa2: -8 }, B: { t: -90, th1: 82, sh1: 96, th2: 98, sh2: 86, ua1: -2, fa1: -2, ua2: -2, fa2: -2 } },
    suitcase_carry: { nome: 'Caminhada com peso de um lado', grupo: 'core', tipo: 'tempo', m: 'core', lado: true, dur: 1100, carga: true,
      dicas: ['Galão, mochila ou halter em uma mão só', 'Ande alta, sem inclinar para o lado do peso', 'Anti-flexão lateral: o core segura o tronco reto'],
      anchor: { j: 'hip', x: 100, y: 71 }, props: [{ t: 'db1' }],
      A: { t: -88, th1: 60, sh1: 82, th2: 118, sh2: 112, ft2: 30, ua1: 92, fa1: 92, ua2: 60, fa2: 40 }, B: { t: -88, th1: 118, sh1: 112, ft1: 30, th2: 60, sh2: 82, ft2: 0, ua1: 92, fa1: 92, ua2: 120, fa2: 95 } },
    superman: { nome: 'Superman alternado', grupo: 'core', tipo: 'reps', m: 'costas', lado: true,
      dicas: ['De bruços, braços esticados à frente', 'Suba braço e perna opostos um palmo', 'Olhar para o chão, pescoço longo'],
      anchor: { j: 'hip', x: 82, y: 111 }, props: [{ t: 'mat' }],
      A: { t: 0, th1: 180, sh1: 180, ft1: 100, ua1: 3, fa1: 3, h: -8 }, B: { t: -4, th1: 180, sh1: 180, ft1: 100, th2: 170, sh2: 170, ft2: 100, ua1: -14, fa1: -14, ua2: 3, fa2: 3, h: -12 } },

    // ---------- ESTABILIZAÇÃO ----------
    nivelamento_pelvico: { nome: 'Nivelamento pélvico no degrau', grupo: 'ativ', tipo: 'reps', m: 'gluteo', lado: true,
      dicas: ['Em pé num degrau com uma perna só, a outra solta para fora', 'Deixe o quadril solto cair um pouco e suba com o glúteo da perna de apoio', 'Joelho de apoio esticado, sem travar'],
      anchor: { j: 'an1', x: 110, y: 100 }, props: [{ t: 'rect', x: 94, y: 101, w: 46, h: 19 }],
      A: fr({ t: -84, th1: 90, sh1: 90, th2: 96, sh2: 94, ua1: 60, fa1: 150, ua2: 120, fa2: 30 }), B: fr({ t: -97, th1: 90, sh1: 90, th2: 88, sh2: 88, ua1: 60, fa1: 150, ua2: 120, fa2: 30 }) },
    step_down: { nome: 'Descida controlada do degrau', grupo: 'ativ', tipo: 'reps', m: 'quad', lado: true,
      dicas: ['Em cima do degrau, desça a outra perna devagar até o calcanhar tocar o chão', 'Joelho de apoio alinhado com o 2º dedo', 'Quadril nivelado, tronco firme'],
      anchor: { j: 'an1', x: 92, y: 98 }, props: [{ t: 'rect', x: 66, y: 99, w: 46, h: 21 }],
      A: { t: -88, th1: 90, sh1: 90, th2: 80, sh2: 95, ua1: 70, ua2: 70 }, B: { t: -75, th1: 42, sh1: 118, th2: 62, sh2: 102, ua1: 40, fa1: 20, ua2: 40, fa2: 20 } },
    ext_toracica: { nome: 'Extensão torácica na cadeira', grupo: 'aquec', tipo: 'tempo', m: 'mobilidade', dur: 3800,
      dicas: ['Sentada, encosto na altura do meio das costas', 'Mãos atrás da cabeça, abra o peito sobre o encosto', 'Costela baixa: quem mexe é o meio das costas, não a lombar'],
      anchor: { j: 'hip', x: 95, y: 92 }, props: [{ t: 'chair', x: 70, w: 30, h: 28 }, { t: 'line', x1: 72, y1: 92, x2: 72, y2: 62, w: 5 }],
      A: { t: -92, th1: 0, sh1: 90, ua1: -130, fa1: 40, ua2: -130, fa2: 40 }, B: { t: -108, b: 4, th1: 0, sh1: 90, ua1: -150, fa1: 20, ua2: -150, fa2: 20, h: -20 } },

    // ---------- LIBERAÇÃO MIOFASCIAL (bolinha → rolo) ----------
    lib_plantar: { nome: 'Liberação da sola do pé (bolinha)', grupo: 'lib', tipo: 'tempo', m: 'panturrilha', lado: true, dur: 2200,
      dicas: ['Bolinha embaixo do pé, apoie na parede se precisar', 'Role do calcanhar até os dedos', 'Pressão de desconforto leve, nunca dor'],
      anchor: { j: 'an2', x: 92, y: 118 }, props: [{ t: 'roller', j: 'an1', dx: 3, dy: 5, r: 4 }],
      A: { t: -90, th1: 82, sh1: 96, ft1: 0, th2: 92, sh2: 92 }, B: { t: -90, th1: 72, sh1: 100, ft1: 0, th2: 92, sh2: 92 } },
    lib_panturrilha: { nome: 'Liberação de panturrilha (rolo)', grupo: 'lib', tipo: 'tempo', m: 'panturrilha', lado: true, dur: 2600,
      dicas: ['Sentada, rolo embaixo da panturrilha', 'Mãos no chão atrás, levante o quadril e role devagar', 'Cruze a outra perna por cima para mais pressão'],
      anchor: { j: 'ha1', x: 52, y: 118 }, props: [{ t: 'roller', j: 'kn1', dx: 12, dy: 8, r: 6 }],
      A: { t: -118, th1: 2, sh1: 2, ft1: -80, ua1: 125, fa1: 115, ua2: 125, fa2: 115 }, B: { t: -112, th1: 4, sh1: 4, ft1: -80, ua1: 135, fa1: 125, ua2: 135, fa2: 125 } },
    lib_toracica: { nome: 'Liberação torácica (rolo)', grupo: 'lib', tipo: 'tempo', m: 'costas', dur: 2800,
      dicas: ['Rolo no meio das costas, mãos cruzadas no peito', 'Quadril levemente elevado, role do meio das costas até a altura das escápulas', 'Não role na lombar'],
      anchor: ANK(128), props: [{ t: 'roller', j: 'neck', dx: 8, dy: 9, r: 7 }],
      A: { t: 172, th1: -22, sh1: 88, ua1: -50, fa1: 200, ua2: -50, fa2: 200 }, B: { t: 177, th1: -36, sh1: 78, ua1: -50, fa1: 200, ua2: -50, fa2: 200 } },
    lib_quadriceps: { nome: 'Liberação de quadríceps (rolo)', grupo: 'lib', tipo: 'tempo', m: 'quad', dur: 2800,
      dicas: ['De bruços, apoiada nos antebraços, rolo embaixo das coxas', 'Role do quadril até perto do joelho', 'Abdômen firme, como numa prancha'],
      anchor: { j: 'el1', x: 132, y: 117 }, props: [{ t: 'roller', j: 'kn1', dx: 10, dy: 8, r: 6 }],
      A: { t: -10, th1: 172, sh1: 172, ft1: 100, ua1: 90, fa1: 0, ua2: 90, fa2: 0 }, B: { t: -16, th1: 168, sh1: 168, ft1: 100, ua1: 110, fa1: 0, ua2: 110, fa2: 0 } },

    // ---------- ALONGAMENTOS EXTRAS ----------
    along_panturrilha: { nome: 'Alongamento de panturrilha na parede', grupo: 'along', tipo: 'tempo', m: 'panturrilha', hold: true, lado: true,
      dicas: ['Mãos na parede, perna de trás esticada', 'Calcanhar de trás no chão', 'Dobre o joelho de trás para alongar o sóleo também'],
      anchor: { j: 'an2', x: 70, y: 118 }, props: [{ t: 'wall', x: 146 }], A: { t: -70, th1: 70, sh1: 100, th2: 120, sh2: 120, ft2: 0, ua1: -15, fa1: -15, ua2: -15, fa2: -15 } },
    along_trapezio: { nome: 'Alongamento de pescoço e trapézio', grupo: 'along', tipo: 'tempo', m: 'ombro', hold: true, lado: true,
      dicas: ['Ombro do lado alongado bem para baixo', 'Incline a orelha em direção ao ombro oposto', 'Mão só apoia, sem puxar forte'],
      anchor: ANK(108), A: fr({ t: -90, h: 28, th1: 88, sh1: 88, th2: 92, sh2: 92, ua1: -80, fa1: -170, ua2: 100, fa2: 95 }) },
    along_adutor: { nome: 'Alongamento de adutores (lateral)', grupo: 'along', tipo: 'tempo', m: 'quad', hold: true, lado: true,
      dicas: ['Pés bem afastados, dobre um joelho e estique a outra perna', 'Pé da perna esticada todo no chão', 'Quadril para trás, coluna reta'],
      anchor: ANK(130), A: fr({ t: -85, th1: 35, sh1: 98, th2: 150, sh2: 150, ft2: 180, ua1: 70, fa1: 120, ua2: 110, fa2: 60 }) },
    // ---------- POSES DO TESTE ----------

    teste_aslr: { nome: 'Elevação da perna estendida', grupo: 'teste', tipo: 'reps', m: 'posterior', dicas: [],
      anchor: { j: 'hip', x: 96, y: 111 }, props: [{ t: 'mat' }], A: { t: 180, th1: 0, sh1: 0, ft1: -80, th2: 0, sh2: 0, ft2: -80, ua1: 2, fa1: 0 }, B: { t: 180, th1: -78, sh1: -78, ft1: 10, th2: 0, sh2: 0, ft2: -80, ua1: 2, fa1: 0 } },
    teste_thomas: { nome: 'Teste de Thomas', grupo: 'teste', tipo: 'tempo', m: 'mobilidade', hold: true, dicas: [],
      anchor: { j: 'hip', x: 112, y: 88 }, props: [{ t: 'rect', x: 30, y: 94, w: 86, h: 26 }],
      A: { t: 180, th1: 20, sh1: 100, th2: -115, sh2: -20, ft2: -100, ua2: -60, fa2: 20, ua1: -60, fa1: 20 } },
    teste_stepdown: { nome: 'Step-down lateral', grupo: 'teste', tipo: 'reps', m: 'gluteo', dicas: [],
      anchor: { j: 'an1', x: 112, y: 98 }, props: [{ t: 'rect', x: 92, y: 99, w: 50, h: 21 }],
      A: fr({ t: -90, th1: 90, sh1: 90, th2: 92, sh2: 90, ua1: 60, fa1: 150, ua2: 120, fa2: 30 }), B: fr({ t: -90, th1: 75, sh1: 105, th2: 104, sh2: 100, ua1: 60, fa1: 150, ua2: 120, fa2: 30, oy: 0 }) },
    teste_unipodal: { nome: 'Equilíbrio em 1 pé', grupo: 'teste', tipo: 'tempo', hold: true, m: 'gluteo', dicas: [],
      anchor: { j: 'an1', x: 100, y: 118 }, A: { t: -90, th1: 90, sh1: 90, th2: 20, sh2: 110, ua1: 60, fa1: 150, ua2: 60, fa2: 150 } },
    teste_agach: { nome: 'Agachamento com braços para cima', grupo: 'teste', tipo: 'reps', m: 'quad', dicas: [],
      anchor: ANK(), A: { t: -88, ua1: -95, fa1: -95 }, B: { t: -62, th1: 8, sh1: 112, ua1: -118, fa1: -118 } },
    teste_bracos: { nome: 'Braços na parede', grupo: 'teste', tipo: 'tempo', m: 'costas', hold: true, dicas: [],
      anchor: ANK(92), props: [{ t: 'wall', x: 74 }], A: { t: -90, th1: 92, sh1: 88, ua1: -100, fa1: -100 } },
    // ---------- CARDIO ----------
    caminhada: { nome: 'Caminhada leve', grupo: 'cardio', tipo: 'tempo', m: null, dur: 1100,
      dicas: ['Ritmo em que dá pra conversar', 'Pode ser na rua, esteira ou no lugar', 'Postura alta, braços soltos'],
      anchor: { j: 'hip', x: 100, y: 71 }, A: { t: -86, th1: 60, sh1: 82, th2: 118, sh2: 112, ft2: 30, ua1: 120, fa1: 95, ua2: 60, fa2: 40 }, B: { t: -86, th1: 118, sh1: 112, ft1: 30, th2: 60, sh2: 82, ft2: 0, ua1: 60, fa1: 40, ua2: 120, fa2: 95 } }
  };

  // ---------- CLONES: POTÊNCIA (nível 1–2) E ACADEMIA ----------
  function clone(id, over) {
    var b = EX[id], o = {};
    for (var k in b) o[k] = b[k];
    for (var j in over) if (j !== 'A' && j !== 'B') o[j] = over[j];
    o.A = Object.assign({}, b.A, over.A || {});
    if (b.B || over.B) o.B = Object.assign({}, b.B || b.A, over.B || {});
    return o;
  }
  var DB = [{ t: 'db' }], RAIL = { t: 'line', x1: 92, y1: -10, x2: 92, y2: 120, w: 3 };
  var BAR_OMBRO = { ua1: 168, fa1: -62, ua2: 168, fa2: -62 };
  var add = {
    // potência
    levantar_rapido: clone('agach_cadeira', { nome: 'Sentar devagar e levantar rápido', grupo: 'potencia', tipo: 'reps', chain: null, facil: null, dificil: null, dur: 1500,
      dicas: ['Desça em 2 segundos até tocar a cadeira', 'Levante o mais rápido que conseguir, com controle', 'Potência é velocidade: pare antes de ficar lenta'] }),
    step_up_rapido: clone('step_up', { nome: 'Subida rápida no degrau', grupo: 'potencia', tipo: 'reps', dur: 1400,
      dicas: ['Suba explodindo com a perna de cima', 'Desça devagar e controlada', 'Degrau baixo e firme'] }),
    flexao_explosiva: clone('flexao_parede', { nome: 'Flexão explosiva na parede', grupo: 'potencia', tipo: 'reps', chain: null, facil: null, dificil: null, dur: 1300,
      dicas: ['Desça controlada e empurre a parede rápido', 'As mãos podem sair da parede um instante', 'Corpo travado em prancha'] }),
    salto_aterrissagem: { nome: 'Salto com aterrissagem controlada', grupo: 'potencia', tipo: 'reps', m: 'quad', dur: 1500,
      dicas: ['Salte para cima com os braços ajudando', 'Aterrisse macio, joelhos alinhados com os pés', 'Pare 2 s embaixo antes do próximo salto'],
      anchor: ANK(), A: { t: -58, th1: 8, sh1: 112, ua1: 150, fa1: 150 }, B: { t: -88, th1: 92, sh1: 90, ft1: 60, ua1: -80, fa1: -80, oy: -16 } },
    // academia: pernas
    leg_press: { nome: 'Leg press 45°', grupo: 'principal', tipo: 'reps', m: 'quad', carga: true, academia: true,
      dicas: ['Lombar e bumbum colados no banco', 'Desça até onde a lombar não descola', 'Pés no meio da plataforma, joelhos alinhados com os pés'],
      anchor: { j: 'hip', x: 78, y: 98 }, props: [{ t: 'line', x1: 72, y1: 106, x2: 44, y2: 74, w: 7 }, { t: 'rect', x: 60, y: 102, w: 34, h: 18 }, { t: 'plat', j: 'an1', ang: 50 }],
      A: { t: -135, h: 15, th1: -72, sh1: 14, ft1: -76, ua1: 50, fa1: 10, ua2: 50, fa2: 10 }, B: { t: -135, h: 15, th1: -42, sh1: -40, ft1: -130, ua1: 50, fa1: 10, ua2: 50, fa2: 10 } },
    smith_agach: clone('agachamento', { nome: 'Agachamento no Smith', carga: true, academia: true, chain: null, facil: null, dificil: null,
      dicas: ['Barra apoiada no trapézio, pés um pouco à frente', 'Desça com o tronco firme até a coxa ficar paralela', 'Suba empurrando o chão'],
      props: [RAIL, { t: 'bar', j: 'neck', dx: -6, dy: 3, r: 8 }], A: BAR_OMBRO, B: Object.assign({ t: -62 }, BAR_OMBRO) }),
    agach_barra: clone('agachamento', { nome: 'Agachamento livre com barra', carga: true, academia: true, chain: null, facil: null, dificil: null,
      dicas: ['Barra no trapézio, cotovelos para baixo', 'Respire e trave o abdômen antes de descer', 'Joelhos seguem a direção dos pés'],
      props: [{ t: 'bar', j: 'neck', dx: -6, dy: 3, r: 9 }], A: BAR_OMBRO, B: Object.assign({ t: -55 }, BAR_OMBRO) }),
    afundo_smith: clone('afundo_estatico', { nome: 'Afundo no Smith', carga: true, academia: true, chain: null, facil: null, dificil: null, props: [RAIL, { t: 'bar', j: 'neck', dx: -6, dy: 3, r: 8 }], A: BAR_OMBRO, B: BAR_OMBRO }),
    passada_halter: clone('afundo_reverso', { nome: 'Passada reversa com halteres', carga: true, academia: true, chain: null, facil: null, dificil: null, props: DB, A: { ua1: 92, fa1: 92 }, B: { ua1: 95, fa1: 95 } }),
    bulgaro_halter: clone('bulgaro', { nome: 'Búlgaro com halteres', carga: true, academia: true, chain: null, facil: null, props: [{ t: 'chair', x: 34, w: 26, h: 16 }, { t: 'db' }], A: { ua1: 92, fa1: 92 }, B: { ua1: 95, fa1: 95 } }),
    rdl_barra: clone('stiff', { nome: 'Stiff com barra (terra romeno)', academia: true, chain: null, facil: null, dificil: null, props: [{ t: 'bar', j: 'ha1', r: 9 }],
      dicas: ['Barra desliza rente às coxas', 'Quadril para trás até sentir o posterior', 'Coluna neutra, suba apertando o glúteo'] }),
    hip_thrust_barra: clone('hip_thrust', { nome: 'Elevação pélvica com barra', academia: true, chain: null, facil: null, dificil: null,
      props: [{ t: 'chair', x: 40, w: 32, h: 24 }, { t: 'bar', j: 'hip', dy: -11, r: 9 }], A: { ua1: -30, fa1: 40 }, B: { ua1: -10, fa1: 60 },
      dicas: ['Escápulas no banco, barra com proteção no quadril', 'Suba até o tronco ficar reto, queixo para baixo', 'Segure 1 s em cima apertando o glúteo'] }),
    hip_thrust_uni: clone('hip_thrust', { nome: 'Elevação pélvica unilateral no banco', lado: true, chain: null, facil: null, dificil: null, carga: false, anchor: { j: 'an2', x: 131, y: 118 },
      A: { th2: -30, sh2: 85, th1: -12, sh1: -12, ft1: -100 }, B: { th2: 0, sh2: 92, th1: -4, sh1: -4, ft1: -100 },
      dicas: ['Uma perna estendida no ar', 'Suba pelo calcanhar da perna apoiada', 'Quadril nivelado, sem girar'] }),
    mesa_flexora: { nome: 'Mesa flexora', grupo: 'principal', tipo: 'reps', m: 'posterior', carga: true, academia: true,
      dicas: ['Quadril colado no banco', 'Puxe o calcanhar em direção ao bumbum', 'Volte em 2–3 s, sem soltar o peso'],
      anchor: { j: 'hip', x: 100, y: 98 }, props: [{ t: 'banco', ext: 0.9 }, { t: 'roller', j: 'an1', dx: 0, dy: -6, r: 5 }],
      A: { t: 0, th1: 180, sh1: 180, ft1: 100, ua1: 100, fa1: 0, ua2: 100, fa2: 0, h: -10 }, B: { t: 0, th1: 180, sh1: -55, ft1: 30, ua1: 100, fa1: 0, ua2: 100, fa2: 0, h: -10 } },
    cadeira_extensora: { nome: 'Cadeira extensora', grupo: 'principal', tipo: 'reps', m: 'quad', carga: true, academia: true,
      dicas: ['Joelho alinhado com o eixo da máquina', 'Estique sem dar tranco', 'Desça em 2–3 s'],
      anchor: { j: 'hip', x: 92, y: 90 }, props: [{ t: 'rect', x: 68, y: 94, w: 34, h: 26 }, { t: 'line', x1: 70, y1: 94, x2: 66, y2: 50, w: 6 }, { t: 'roller', j: 'an1', dx: 4, dy: -2, r: 5 }],
      A: { t: -100, th1: 0, sh1: 100, ft1: 10, ua1: 75, fa1: 20, ua2: 75, fa2: 20 }, B: { t: -100, th1: -4, sh1: -2, ft1: -80, ua1: 75, fa1: 20, ua2: 75, fa2: 20 } },
    coice_cabo: { nome: 'Coice no cabo', grupo: 'principal', tipo: 'reps', m: 'gluteo', lado: true, carga: true, academia: true,
      dicas: ['Tornozeleira no pé, mãos apoiadas na máquina', 'Leve a perna para trás pelo glúteo, sem arquear a lombar', 'Volte devagar'],
      anchor: { j: 'an2', x: 96, y: 118 }, props: [{ t: 'line', x1: 148, y1: 10, x2: 148, y2: 120, w: 5 }, { t: 'cable', x: 150, y: 112, j: 'an1' }],
      A: { t: -72, th1: 96, sh1: 98, th2: 92, sh2: 92, ua1: -8, fa1: -8, ua2: -8, fa2: -8 }, B: { t: -72, th1: 148, sh1: 154, th2: 92, sh2: 92, ua1: -8, fa1: -8, ua2: -8, fa2: -8 } },
    abducao_cabo: clone('abducao_pe', { nome: 'Abdução em pé no cabo', carga: true, academia: true, facil: null, props: [{ t: 'cable', x: 34, y: 114, j: 'an1' }],
      dicas: ['Quadril neutro (em pé), não sentada a 90°', 'Assim trabalha mais glúteo médio e menos o tensor da fáscia lata', 'Tronco reto, sem inclinar'] }),
    // academia: superiores
    supino_inc_maquina: { nome: 'Supino inclinado na máquina', grupo: 'principal', tipo: 'reps', m: 'peito', carga: true, academia: true,
      dicas: ['Escápulas encaixadas para trás e para baixo', 'Empurre sem tirar as costas do banco', 'Volte até sentir o peito alongar'],
      anchor: { j: 'hip', x: 104, y: 92 }, props: [{ t: 'banco', ext: 0.1 }, { t: 'rect', x: 92, y: 98, w: 28, h: 22 }],
      A: { t: -150, th1: 8, sh1: 95, ua1: 125, fa1: -55 }, B: { t: -150, th1: 8, sh1: 95, ua1: -58, fa1: -60 } },
    supino_inc_halter: null,
    supino_reto_barra: { nome: 'Supino reto com barra', grupo: 'principal', tipo: 'reps', m: 'peito', carga: true, academia: true,
      dicas: ['Pés firmes no chão, escápulas juntas', 'Desça a barra até a linha do peito', 'Cotovelos a 45°, não abertos'],
      anchor: { j: 'hip', x: 116, y: 92 }, props: [{ t: 'banco', ext: 0.15 }, { t: 'bar', j: 'ha1', r: 9 }],
      A: { t: 180, th1: 8, sh1: 95, ua1: 100, fa1: -88 }, B: { t: 180, th1: 8, sh1: 95, ua1: -88, fa1: -90 } },
    puxada_elastico: { nome: 'Puxada com elástico na porta', grupo: 'principal', tipo: 'reps', m: 'costas', chain: 'puxada',
      dicas: ['Elástico preso no alto da porta', 'Puxe os cotovelos para baixo e para trás, peito aberto', 'Ombros longe das orelhas'],
      anchor: ANK(), props: [{ t: 'cable', x: 132, y: -8, j: 'ha1', band: true }], A: { t: -86, ua1: -72, fa1: -72 }, B: { t: -86, ua1: 100, fa1: -70 } },
    puxador_vertical: { nome: 'Puxador vertical (pulley frente)', grupo: 'principal', tipo: 'reps', m: 'costas', carga: true, academia: true,
      dicas: ['Pegada um pouco mais larga que os ombros', 'Puxe a barra até a parte de cima do peito', 'Peito aberto, sem jogar o corpo para trás'],
      anchor: { j: 'hip', x: 92, y: 92 }, props: [{ t: 'rect', x: 72, y: 96, w: 34, h: 24 }, { t: 'cable', x: 104, y: -10, j: 'ha1' }, { t: 'roller', j: 'kn1', dx: 0, dy: -7, r: 5 }],
      A: { t: -86, th1: 0, sh1: 90, ua1: -78, fa1: -78 }, B: { t: -82, th1: 0, sh1: 90, ua1: 98, fa1: -72 } },
    remada_baixa: { nome: 'Remada baixa no cabo (triângulo)', grupo: 'principal', tipo: 'reps', m: 'costas', carga: true, academia: true,
      dicas: ['Coluna reta, joelhos levemente dobrados', 'Puxe o triângulo até o umbigo', 'Junte as escápulas 1 s'],
      anchor: { j: 'hip', x: 70, y: 104 }, props: [{ t: 'rect', x: 50, y: 108, w: 40, h: 12 }, { t: 'cable', x: 182, y: 86, j: 'ha1' }, { t: 'plat', j: 'an1', ang: 90, off: 4 }],
      A: { t: -84, th1: -8, sh1: 12, ft1: -80, ua1: -4, fa1: -2 }, B: { t: -90, th1: -8, sh1: 12, ft1: -80, ua1: 160, fa1: 2 } },
    remada_articulada: { nome: 'Remada articulada (peito apoiado)', grupo: 'principal', tipo: 'reps', m: 'costas', carga: true, academia: true,
      dicas: ['Peito colado no apoio', 'Puxe os cotovelos para trás, rente ao corpo', 'Volte devagar alongando as costas'],
      anchor: { j: 'hip', x: 88, y: 92 }, props: [{ t: 'rect', x: 66, y: 96, w: 34, h: 24 }, { t: 'line', x1: 112, y1: 46, x2: 112, y2: 92, w: 6 }],
      A: { t: -84, th1: 0, sh1: 90, ua1: 2, fa1: 2 }, B: { t: -84, th1: 0, sh1: 90, ua1: 158, fa1: 4 } },
    serrote: { nome: 'Serrote (remada unilateral no banco)', grupo: 'principal', tipo: 'reps', m: 'costas', lado: true, carga: true, academia: true,
      dicas: ['Mão e joelho do outro lado apoiados no banco', 'Puxe o halter em direção ao quadril', 'Tronco paralelo ao chão, sem girar'],
      anchor: { j: 'an1', x: 66, y: 118 }, props: [{ t: 'rect', x: 44, y: 95, w: 102, h: 25 }, { t: 'db1' }],
      A: { t: -14, th1: 90, sh1: 90, th2: 90, sh2: 180, ft2: 180, ua1: 92, fa1: 92, ua2: 110, fa2: 60 }, B: { t: -14, th1: 90, sh1: 90, th2: 90, sh2: 180, ft2: 180, ua1: 165, fa1: 95, ua2: 110, fa2: 60 } },
    triceps_pulley: { nome: 'Tríceps no pulley', grupo: 'principal', tipo: 'reps', m: 'triceps', carga: true, academia: true,
      dicas: ['Cotovelos colados no corpo', 'Estique até o fim, sem mexer o ombro', 'Volte até 90°'],
      anchor: ANK(), props: [{ t: 'cable', x: 126, y: -8, j: 'ha1' }], A: { t: -84, ua1: 95, fa1: -25 }, B: { t: -84, ua1: 95, fa1: 85 } },
    crucifixo_invertido: clone('abre_elastico', { nome: 'Crucifixo invertido na máquina', carga: true, academia: true, props: [],
      dicas: ['Braços na altura dos ombros', 'Abra levando as escápulas para trás', 'Postura: trabalha a parte de trás do ombro e o meio das costas'] })
  };
  EX.supino_inc_maquina = add.supino_inc_maquina;
  add.supino_inc_halter = clone('supino_inc_maquina', { nome: 'Supino inclinado com halteres', props: [{ t: 'banco', ext: 0.1 }, { t: 'rect', x: 92, y: 98, w: 28, h: 22 }, { t: 'db1' }] });
  Object.keys(add).forEach(function (k) { if (add[k]) EX[k] = add[k]; });
  // espelha membros: se faltar o lado 2, copia o lado 1
  ['A', 'B'].forEach(function (k) {
    Object.keys(EX).forEach(function (id) {
      var p = EX[id][k]; if (!p) return;
      ['ua', 'fa', 'th', 'sh', 'ft'].forEach(function (s) { if (p[s + '1'] != null && p[s + '2'] == null) p[s + '2'] = p[s + '1']; });
    });
  });
  Object.keys(EX).forEach(function (id) { EX[id].id = id; });

  // ---------- SEMANAS ----------
  var SEMANAS = [
    { n: 1, nome: 'BASE', cor: '#9FD4FF', frase: 'Aprende os movimentos direito e acorda o corpo inteiro.', series: 2, reps: '12–15', repsAc: '12–15', rir: '3–4', desc: 45, descAc: 60, fase: 'Introdução', nivel: 0, along: 30, aquec: 40, core: 20 },
    { n: 2, nome: 'RITMO', cor: '#FF8A5C', frase: 'Mais séries e bi-set. O glúteo começa a acordar de verdade.', series: 3, reps: '12–15', repsAc: '8–12', rir: '2–3', desc: 40, descAc: 75, fase: 'Hipertrofia', nivel: 0, along: 30, aquec: 40, core: 30 },
    { n: 3, nome: 'FORÇA', cor: '#FF5A36', frase: 'Variações mais difíceis, menos repetições, mais qualidade.', series: 3, reps: '8–12', repsAc: '6–10', rir: '1–2', desc: 60, descAc: 90, fase: 'Força', nivel: 1, along: 40, aquec: 40, core: 40 },
    { n: 4, nome: 'FECHAMENTO', cor: '#C6F432', frase: 'Potência, estabilidade e o reteste. Aqui você vira quem termina o que começa.', series: 3, reps: '10–12', repsAc: '8–12', rir: '1–2', desc: 45, descAc: 75, fase: 'Potência + Estabilização', nivel: 1, along: 40, aquec: 40, core: 45, fechamento: true }
  ];

  // ---------- TREINOS-TIPO (estrutura de sessão do Sistema Mestre) ----------
  var TREINOS = {
    A: { nome: 'Glúteo & Posterior', foco: 'gluteo', libPadrao: 'lib_quadriceps', blocos: [
      { b: 'aquec', ex: ['gato_camelo', 'flexor_quadril'] },
      { b: 'ativ', ex: ['ostra'] },
      { b: 'principal', ex: ['hip_hinge', 'ponte', 'afundo_estatico', 'coice', '+mesa_flexora'] },
      { b: 'core', ex: ['dead_bug'] },
      { b: 'along', ex: ['figura4', 'along_posterior'] }] },
    B: { nome: 'Postura & Parte de cima', foco: 'postura', libPadrao: 'lib_toracica', blocos: [
      { b: 'aquec', ex: ['wall_slide', 'rotacao_toracica'] },
      { b: 'ativ', ex: ['ytw', 'abre_elastico'] },
      { b: 'principal', ex: ['puxada_elastico', 'flexao_parede', 'remada_curvada', 'desenvolvimento', '+triceps_banco'] },
      { b: 'core', ex: ['pallof'] },
      { b: 'along', ex: ['along_peitoral', 'crianca'] }] },
    C: { nome: 'Glúteo lateral & Pernas', foco: 'gluteo', libPadrao: 'lib_panturrilha', blocos: [
      { b: 'aquec', ex: ['mob_tornozelo', 'flexor_quadril'] },
      { b: 'ativ', ex: ['abducao_deitada', 'passada_lateral'] },
      { b: 'principal', ex: ['agach_cadeira', 'step_up', 'agach_sumo', 'abducao_pe', '+cadeira_extensora'] },
      { b: 'core', ex: ['prancha_lateral_j'] },
      { b: 'along', ex: ['along_quadriceps', 'along_adutor'] }] },
    D: { nome: 'Corpo todo & Core', foco: 'total', libPadrao: 'lib_quadriceps', blocos: [
      { b: 'aquec', ex: ['gato_camelo', 'wall_slide'] },
      { b: 'ativ', ex: ['ponte'] },
      { b: 'principal', ex: ['afundo_estatico', 'remada_curvada', 'flexao_parede', 'hip_hinge', '+wall_sit'] },
      { b: 'core', ex: ['prancha_joelhos', 'suitcase_carry'] },
      { b: 'along', ex: ['crianca', 'along_posterior'] }] },
    P: { nome: 'Postura & Mobilidade', foco: 'mobilidade', ativo: true, blocos: [
      { b: 'aquec', ex: ['gato_camelo', 'rotacao_toracica', 'ext_toracica', 'flexor_quadril', 'mob_tornozelo', 'wall_slide'] },
      { b: 'ativ', ex: ['ytw', 'ostra', 'nivelamento_pelvico'] },
      { b: 'core', ex: ['perdigueiro', 'superman'] },
      { b: 'along', ex: ['crianca', 'along_peitoral', 'along_trapezio'] }] },
    L: { nome: 'Cardio & Alongamento', foco: 'leve', ativo: true, blocos: [
      { b: 'cardio', ex: ['caminhada'] },
      { b: 'along', ex: ['along_panturrilha', 'along_quadriceps', 'along_flexor', 'figura4'] }] },
    R: { nome: 'Descanso', foco: 'descanso', descanso: true, blocos: [] },
    T: { nome: 'Reteste + Troféu', foco: 'teste', teste: true, blocos: [] }
  };

  var SEQ = ['A', 'B', 'P', 'C', 'D', 'L', 'R'];
  var DIAS = [];
  for (var d = 1; d <= 30; d++) {
    var semana = Math.min(4, Math.ceil(d / 7));
    var tipo = d <= 28 ? SEQ[(d - 1) % 7] : (d === 29 ? 'D' : 'T');
    DIAS.push({ dia: d, semana: semana, tipo: tipo });
  }

  var BLOCO_NOME = { lib: 'Liberação (rolo ou bolinha)', aquec: 'Mobilidade', ativ: 'Estabilização & ativação', potencia: 'Potência', principal: 'Movimento principal', core: 'Core (anti-movimento)', cardio: 'Cardio', along: 'Finalização: alongamento' };

  var FRASES = ['Cada repetição bem feita conta mais que dez feitas de qualquer jeito.', 'Postura não é força de vontade. É músculo treinado.', 'Hoje é 1%. Em 30 dias é outra pessoa no espelho.', 'Glúteo forte, lombar agradece.', 'Feito é melhor que perfeito. Só não pula o dia.', 'Você não precisa de motivação. Precisa de 20 minutos.', 'Constância bate intensidade. Sempre.', 'O corpo responde ao que você repete.'];

  // ---------- TRILHAS (mesmo método, dose diferente) ----------
  // extraA_C / extraB_D: +1 série no movimento principal desses treinos a partir da semana 2
  var TRILHAS = [
    { id: 'postura', nome: 'Postura & Dor', curto: 'Postura', para: 'Para quem tem dor e má postura', cor: '#9FD4FF', ex: 'wall_slide', obj: 'postura',
      txt: 'A trilha original. Mobilidade, core e correção para destravar o corpo com segurança.',
      dose: ['2 → 3 séries no principal', 'Descanso de 75 s na academia', 'Correção em todo treino'] },
    { id: 'gluteo', nome: 'Glúteo & Hipertrofia', curto: 'Glúteo', para: 'Para ganhar forma e massa', cor: '#FF5A36', ex: 'hip_thrust', obj: 'gluteo', extraA_C: true,
      txt: 'Mais volume onde importa. A partir da semana 2, o principal dos dias de glúteo e pernas sobe para 4 séries.',
      dose: ['4 séries no principal (dias de glúteo)', 'Descanso de 75 s na academia', 'Bi-set, rest-pause e drop-set'],
      aviso: 'O app não inclui plano alimentar. Hipertrofia também depende de comer bem: alinhe com um nutricionista.' },
    { id: 'homens', nome: 'Homens — Força & Postura', curto: 'Homens', tag: 'NOVO', para: 'Para homem que quer força, peito e costas', cor: '#7FB2FF', ex: 'remada_curvada', obj: 'forca', extraB_D: true,
      txt: 'O equivalente da trilha de glúteo, para homens. +1 série no principal dos treinos de parte de cima e corpo todo, sem abrir mão da postura.',
      dose: ['4 séries nos treinos B e D', 'Dias de glúteo e pernas iguais', 'Descanso de 75 s na academia'] },
    { id: 'sessenta', nome: '60+ Mobilidade & Força', curto: '60+', para: 'Para 60+, ritmo mais leve', cor: '#3DDC97', ex: 'agach_cadeira', obj: 'funcional', leve60: true,
      txt: 'Progressão lenta, sem saltos e sem potência. Equilíbrio e força para o dia a dia, com mais descanso entre as séries.',
      dose: ['2 séries no principal', 'Descanso de 90 s na academia', 'Sem potência na semana 4'] },
    { id: 'hyrox', nome: 'Base Hyrox', curto: 'Hyrox', para: 'Para condicionamento e base de atleta', cor: '#FFC53D', ex: 'step_up', obj: 'condic', hyrox: true,
      txt: 'Força + intervalos. Bloco “Intervalos base Hyrox” nos dias de força e descanso mais curto a partir da semana 2.',
      dose: ['3 séries + intervalos', 'Descanso de 65 s na academia', 'Intervalos nos 4 treinos de força'],
      aviso: 'É base, não preparação completa de prova: o app não tem sled, wall ball nem corrida de prova.' }
  ];

  root.XZData = { EX: EX, SEMANAS: SEMANAS, TREINOS: TREINOS, DIAS: DIAS, BLOCO_NOME: BLOCO_NOME, FRASES: FRASES, TRILHAS: TRILHAS };
  if (typeof module !== 'undefined') module.exports = root.XZData;
})(typeof window !== 'undefined' ? window : globalThis);
