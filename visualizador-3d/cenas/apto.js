// Projetos 03 a 07: o mesmo apartamento integrado (cozinha azul, living, rack, studio e home office retrátil).
export default {
  laca: '#4d6a99', madeira: '#dcae80', madeiraSw: '#c08d5f', madPSegue: true,
  pisoCor: '#e2b88f', parede: '#ebe6de',
  sala: {x0: 0, x1: 9.2, prof: 3.8, h: 2.6},
  solInt: 1.6, luzTeto: 1.2,
  aberturas: [
    {parede: 'frente', tipo: 'janela', a: 2.5, b: 5.8, y0: 0, y1: 2.35, folhas: 4, cortina: '#ddd3c4', luz: 2.5},
    {parede: 'dir', tipo: 'janela', a: 1.5, b: 2.9, y0: 1.05, y1: 2.25, folhas: 2, luz: 2},
  ],
  az: [-2.1, 2.1], distMax: 12,
  lim: [[0, .2, 0], [9.2, 2.3, 3.8]],
  vistas: [
    ['Living', [5.6, 1.7, 3.6], [1.6, 1.0, 1.3]],
    ['Cozinha', [3.5, 1.5, 2.1], [.3, 1.2, 1.9]],
    ['Estante e rack', [2.3, 1.55, 2.3], [7.0, 1.0, 1.7]],
    ['Studio', [8.5, 1.55, 3.1], [2.5, 1.1, 1.0]],
    ['Home office', [6.9, 1.55, 3.6], [6.9, 1.25, .3]],
    ['De cima', [4.6, 8.6, 8.2], [4.6, 0, 1.9]],
  ],
  pontos: [
    [1.6, .95, 1.9, 'Ilha com tampo de madeira: apoio para refeições rápidas e divisão entre cozinha e living.', 1],
    [.3, 1.3, .85, 'Adega vertical embutida entre a bancada e a geladeira.', 1],
    [3.2, 1.6, .62, 'Painel de armários do chão ao teto com portas lisas sem puxador: guarda-roupa e despensa escondidos.', 3],
    [6.9, 1.2, .64, 'Mesa retrátil: a porta abre sobre correntes e vira home office na frente da TV.', 4],
    [5.6, .65, 2.2, 'Rack com gavetas azuis e estante em madeira separam o living do quarto.', 2],
    [6.4, .2, 3.3, 'Tablado em madeira delimita o quarto sem levantar paredes.', 3],
  ],
  montar(K) {
    const {M, bx, cil, mesh, std, phys, THREE, porta, portas, gaveta, caixa, contato, sombraRed, bancada, torneira, geladeira, grupo, em, sofa, cama, tv, tapete, livros, vaso, planta, quadro, artes, janelaLado, copos, caixaDeco, rnd, led} = K;
    const H = 2.6, TOPO = 2.48;

    // ---------- cozinha na parede esquerda (grupo virado para +x) ----------
    const gk = grupo(0, 0, 3.8, Math.PI / 2);
    em(gk, () => {
      // porta de entrada branca com fechadura digital
      bx(.05, .1, 0, 2.15, 0, .05, M.branco); bx(.9, .95, 0, 2.15, 0, .05, M.branco); bx(.05, .95, 2.1, 2.15, 0, .05, M.branco);
      bx(.1, .9, .005, 2.1, 0, .04, std({color: '#f3f1ec', roughness: .5}), gk, .004);
      bx(.8, .84, 1.0, 1.2, .04, .055, M.pretoFosco, gk, .004); bx(.74, .84, 1.08, 1.1, .055, .07, M.pretoFosco);
      // rodapé entre porta e armários
      // torre alta
      caixa(.95, 1.45, .1, TOPO, 0, .6, [.6, 1.1, 1.7], {lado: M.laca});
      porta(.95, 1.45, .1, 1.76, .6, M.laca, {hinge: 'l'});
      porta(.95, 1.45, 1.76, TOPO, .6, M.laca, {hinge: 'l'});
      bx(.95, 1.45, 0, .1, .06, .56, M.laca);
      // bancada da pia
      const xa = 1.45, xb = 2.85, yb = .86;
      caixa(xa, xb, .1, yb, 0, .58, [.45], {lado: M.laca, div: [2.35]});
      bx(xa, xb, 0, .1, .06, .54, M.laca);
      portas(xa, 2.35, 2, .1, yb, .58, M.laca, {alterna: true});
      [[.1, .35], [.35, .6], [.6, yb]].forEach(([a, b]) => gaveta(2.35, xb, a, b, .58, {semPux: true, prof: .45}));
      bancada(xa, xb, 0, .6, yb + .03, M.granito, [1.98, 2.4, .12, .48]);
      torneira(2.19, yb + .03, .06, M.inox, false);
      bx(xa, xb, yb + .03, 1.36, 0, .018, M.granito);
      // forninho elétrico sobre a bancada
      bx(1.52, 1.86, yb + .03, yb + .26, .1, .44, M.preto, gk, .01);
      bx(1.55, 1.76, yb + .06, yb + .23, .44, .442, std({color: '#2a2c30', metalness: .5, roughness: .2}));
      // nicho em madeira com prateleira aberta e portas azuis pequenas
      bx(xa, xa + .018, yb + .03, 1.78, 0, .36, M.mad); bx(xb - .018, xb, yb + .03, 1.78, 0, .36, M.mad);
      bx(xa, xb, 1.36, 1.38, 0, .36, M.mad); bx(xa, xb, 1.52, 1.54, 0, .36, M.mad);
      [1.92, 2.38].forEach(x => bx(x - .009, x + .009, 1.38, 1.52, 0, .36, M.mad));
      bx(xa, xb, 1.38, 1.52, 0, .01, M.mad);
      caixa(xa, xb, 1.54, 1.78, 0, .36, [], {lado: M.mad, topo: false, fundo: true});
      portas(xa + .018, xb - .018, 3, 1.54, 1.78, .36, M.laca, {alterna: true});
      led(xa + .02, xb - .02, 1.36, .34, 1.2);
      // potes e xícaras no nicho
      [1.6, 1.7, 2.05, 2.55, 2.65].forEach((x, i) => cil(.035, .1 + (i % 2) * .03, std({color: i % 2 ? '#e8e2d6' : '#3b3734', roughness: .5}), x, 1.38 + .05 + (i % 2) * .015, .18, gk, 20));
      // aéreos até o teto
      caixa(.95, 3.75, 1.78, TOPO, 0, .36, [2.12], {lado: M.laca, div: [1.45, 2.85, 3.01]});
      portas(xa, xb, 3, 1.78, TOPO, .36, M.laca, {alterna: true});
      porta(2.85, 3.01, 1.78, TOPO, .36, M.laca, {hinge: 'r'});
      portas(3.03, 3.75, 2, 1.95, TOPO, .62, M.laca, {alterna: true});
      caixa(3.03, 3.75, 1.95, TOPO, 0, .62, [], {lado: M.laca});
      bx(.95, 3.75, TOPO, H, 0, .62, M.mad);
      // adega vertical
      bx(2.85, 2.868, .1, 1.78, 0, .6, M.mad); bx(2.992, 3.01, .1, 1.78, 0, .6, M.mad); bx(2.85, 3.01, .1, 1.78, 0, .01, M.mad);
      for (let y = .1; y < 1.75; y += .155) bx(2.868, 2.992, y, y + .012, .01, .58, M.mad);
      const garr = std({color: '#1f3326', roughness: .15, metalness: .2});
      [.18, .49, .8, 1.11, 1.42].forEach(y => { const g = cil(.034, .3, garr, 2.93, y + .05, .3, gk, 16); g.rotation.x = Math.PI / 2; cil(.012, .08, garr, 2.93, y + .05, .48, gk, 10).rotation.x = Math.PI / 2; });
      // geladeira inox
      geladeira(3.04, 3.74, 0, .7, 1.85);
    });

    // ---------- ilha com tampo de madeira ----------
    const gi = grupo(1.6, 0, 1.95, Math.PI / 2);
    em(gi, () => {
      bx(-.65, .65, .05, .87, -.25, .25, M.laca, gi, .003);
      bx(-.68, .68, .87, .91, -.33, .33, M.mad, gi, .004);
      bx(-.6, .6, 0, .05, -.2, .2, M.pretoFosco);
    });
    sombraRed(1.6, 1.95, .9);
    // micro-ondas sobre a ilha
    vaso(1.6, .91, 1.6, {r: .06, h: .12, mat: std({color: '#d9d2c5', roughness: .6})});

    // ---------- torre de madeira ao lado da geladeira ----------
    {
      const xa = .78, xb = 1.38;
      caixa(xa, xb, 0, 2.2, 0, .36, [.86, 1.22, 1.56, 1.9], {lado: M.mad, base: M.mad, topoMat: M.mad, fundoMat: M.mad, pratMat: M.mad});
      bx(xa, xb, 0, .08, .02, .34, M.mad);
      portas(xa, xb, 1, .08, .82, .36, M.laca, {hinge: 'r'});
      bx(xa - .02, xb + .3, .82, .86, 0, .52, M.mad, K.scene, .003);
      copos(xa + .1, 1.24, .18, 3); copos(xa + .1, 1.58, .2, 2);
      vaso(1.1, .86, .3, {r: .05, h: .1, mat: M.creme, flores: '#e9e3d8', n: 8, esc: .8});
      quadro(1.05, 1.32, .25, .16, .2, artes.foto, {});
      livros(xa + .03, 1.92, .2, 6, {h: .2});
      caixaDeco(1.2, 1.56, .18, .12, .1, .12, '#3b3734');
    }

    // ---------- painel de armários na parede do fundo ----------
    const roupa = ['#e9e4da', '#3a4a5c', '#b9a58f', '#7c6b5c', '#d9d4ca', '#2f3135', '#a7836a', '#ece3d3'];
    function modulo(xa, xb, tipo) {
      const pr = tipo === 'cabide' ? [2.08] : [.42, .82, 1.22, 1.62, 2.02];
      caixa(xa, xb, .08, TOPO, 0, .6, pr, {lado: M.laca});
      bx(xa, xb, 0, .08, .05, .55, M.laca);
      portas(xa, xb, 2, .08, TOPO, .6, M.laca, {alterna: true, ang: 1.45});
      if (tipo === 'cabide') {
        cil(.012, xb - xa - .04, M.inox, (xa + xb) / 2, 1.95, .3, K.scene, 12).rotation.z = Math.PI / 2;
        for (let x = xa + .07; x < xb - .06; x += rnd(.035, .055)) {
          const c = roupa[(x * 97 | 0) % roupa.length], h = rnd(.6, 1.0);
          bx(x - .006, x + .006, 1.92 - h, 1.9, .1, .5, std({color: c, roughness: .95}));
        }
        bx(xa + .05, xb - .05, .1, .32, .1, .5, std({color: '#d8cbb6', roughness: .9}), K.scene, .02);
      } else {
        pr.forEach((y, k) => { if (k === 4) return; for (let x = xa + .05; x < xb - .2; x += .28) { const n = 2 + (k + (x * 10 | 0)) % 3; for (let i = 0; i < n; i++) bx(x, x + .24, y + .018 + i * .05, y + .018 + i * .05 + .048, .12, .46, std({color: roupa[(k * 3 + i + (x * 7 | 0)) % roupa.length], roughness: .95}), K.scene, .01); } });
      }
    }
    const larg = (6.3 - 1.5) / 5;
    for (let i = 0; i < 5; i++) modulo(1.5 + i * larg, 1.5 + (i + 1) * larg, i % 2 ? 'prat' : 'cabide');
    modulo(7.5, 8.35, 'cabide'); modulo(8.35, 9.2, 'prat');
    bx(1.5, 9.2, TOPO, H, 0, .62, M.mad);

    // ---------- home office retrátil (módulo entre os armários) ----------
    {
      const xa = 6.3, xb = 7.5, yd = .92, yt = 1.55;
      caixa(xa, xb, yt, TOPO, 0, .6, [2.02], {lado: M.laca});
      [yt, 2.02].forEach((a, k) => portas(xa, xb, 3, a, k ? TOPO : 2.02, .6, M.laca, {alterna: true}));
      // nicho em madeira com a TV
      caixa(xa, xb, yd, yt, 0, .5, [], {lado: M.mad, base: M.mad, topoMat: M.mad, fundoMat: M.mad});
      tv((xa + xb) / 2, yd + .07, .08, .96);
      // mesa que desce (porta de queda)
      porta(xa + .01, xb - .01, yd - .02, yt - .01, .5, M.laca, {queda: true});
      // teclado e mouse ficam sobre a mesa aberta: aparecem com ela
      bx(xa, xb, 0, yd - .02, 0, .02, M.parede);
    }

    // ---------- living ----------
    tapete(3.4, 2.3, 0, '#b7aa98', [2.0, 2.6]);
    sofa(3.15, 2.3, 2.2, {ry: Math.PI / 2, cor: '#7c756e', alm: '#8f877d', lug: 3});
    // rack baixo com gavetas azuis e TV, virado para o sofá
    const gr = grupo(5.85, 0, 1.35, -Math.PI / 2);
    em(gr, () => {
      caixa(0, 1.5, .06, .55, 0, .45, [], {lado: M.mad, base: M.mad, topoMat: M.mad, fundoMat: M.mad});
      bx(0, 1.5, .55, .58, 0, .47, M.mad, gr, .003);
      bx(.018, 1.482, .27, .288, .01, .45, M.mad);
      [[.018, .75], [.75, 1.482]].forEach(([a, b]) => gaveta(a, b, .06, .27, .45, {semPux: true, prof: .38}));
      bx(.05, 1.45, 0, .06, .05, .4, M.pretoFosco);
      // caixa de som no nicho
      bx(.6, .9, .29, .4, .12, .32, M.pretoFosco, gr, .01);
      tv(.75, .58 + .02, .2, 1.1, {pe: false});
      bx(.6, .9, .58, .6, .14, .3, M.pretoFosco);
      cil(.015, .1, M.pretoFosco, .75, .65, .2, gr, 10);
      // torre-estante em madeira ao lado
      const ta = -.62, tb = -.02;
      caixa(ta, tb, 0, 2.25, 0, .36, [.45, .86, 1.24, 1.6, 1.94], {lado: M.mad, base: M.mad, topoMat: M.mad, fundoMat: M.mad, pratMat: M.mad});
      gaveta(ta + .018, tb - .018, .86, 1.0, .36, {semPux: true, prof: .3});
      bx(ta + .018, tb - .018, 1.0, 1.018, 0, .36, M.mad);
      vaso(-.32, 1.258, .18, {r: .04, h: .08, mat: M.creme, n: 8, esc: .7});
      quadro(-.22, 1.72, .12, .14, .18, artes.foto, {});
      copos(-.5, 1.958, .15, 3);
      caixaDeco(-.3, .468, .18, .2, .14, .2, '#2b2b2d');
      K.bicho(-.45, 1.618, .18, '#e9e1d3', .7);
    });
    sombraRed(5.6, 2.1, 1.0);

    // ---------- tablado, cama e janela ----------
    bx(6.0, 9.2, 0, .18, .62, 3.8, M.mad, K.scene, .004);
    const cm = cama(9.16, 2.2, 1.6, 2.0, {ry: -Math.PI / 2, base: '#cfc7bb', edredom: std({color: '#c9ccd3', roughness: .95, bumpMap: null}), trav: '#9aa1ad', xad: K.M.tecido('#dfe2e8')});
    cm.position.y = .18;
    planta(8.9, 3.45, .8, .18);
    // vida no entorno: mesa de centro, banquetas, ventiladores, luminárias, plantas
    K.mesaRedonda(4.35, 2.2, .38, {h: .4, tampo: M.madP});
    K.livrosDeitados(4.35, .4, 2.2, 2); vaso(4.45, .4, 2.05, {r: .04, h: .08, mat: M.creme, n: 7, esc: .6});
    K.banqueta(2.2, 1.6); K.banqueta(2.2, 2.3);
    K.pendenteLuz(1.6, 1.65, {L: .9, r: .13}); K.pendenteLuz(1.6, 2.25, {L: .9, r: .13});
    K.ventiladorTeto(3.6, 2.2, 2.6); K.ventiladorTeto(7.9, 2.2, 2.6);
    K.luminariaPe(2.45, 3.45);
    planta(5.95, 3.5, 1.1);

  },
};
