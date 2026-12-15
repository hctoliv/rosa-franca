// Projetos 02, 10 e 11: showroom da Rosa França (ripado, lambri, estante de amostras, mesas).
export default {
  laca: '#e4e0d8', madeira: '#cf9f6e', madeiraSw: '#b88a5c', madPSegue: true,
  cores: [['Fendi', '#b9ab98'], ['Verde sálvia', '#7d9a7f'], ['Azul petróleo', '#36586a'], ['Grafite', '#4b4b4e']],
  pisoCor: '#d3ccc4', parede: '#e9e5de',
  sala: {x0: -2.2, x1: 4.2, prof: 5.0, h: 2.6, rodape: ['frente', 'dir']},
  solInt: 1.5, luzTeto: 1.3,
  aberturas: [
    {parede: 'frente', tipo: 'janela', a: -1.9, b: 1.6, y0: 0, y1: 2.35, folhas: 3, caixilho: '#1f2022', luz: 2.5},
    {parede: 'dir', tipo: 'janela', a: 2.6, b: 4.4, y0: .9, y1: 2.3, cortina: '#e8e2d8'},
  ],
  az: [-1.5, 1.5], distMax: 10,
  lim: [[-2, .3, 0], [4, 2.2, 4.8]],
  vistas: [
    ['Showroom', [3.9, 1.7, 4.75], [.6, 1.0, 1.0]],
    ['Escritório', [.4, 1.45, 3.4], [2.7, 1.15, .4]],
    ['Mostruário', [2.3, 1.4, 2.7], [2.3, 1.3, .2]],
    ['De cima', [1, 8.5, 8.0], [1, 0, 2.0]],
  ],
  pontos: [
    [2.3, 1.95, .3, 'Estante com prateleiras iluminadas por fita de LED embutida: as amostras de acabamento ficam à vista.', 2],
    [2.3, 1.05, .3, 'Cantinho do café com fundo escuro, que esconde as marcas do dia a dia.', 2],
    [2.0, .45, .48, 'Portas com palhinha natural e puxador concha: abra para ver por dentro.', 2],
    [-.4, 1.8, .05, 'Parede ripada acima do lambri em madeira: textura sem pesar o ambiente.', 0],
    [3.2, .78, 1.6, 'Mesa em madeira com tampo e lateral contínuos (estilo cascata).', 1],
  ],
  montar(K) {
    const {M, bx, cil, mesh, std, THREE, caixa, porta, portas, ripado, led, contato, sombraRed, cadeiraEsc, cadeira, tv, arCond, livros, livrosDeitados, vaso, planta, cafeteira, copos, rnd, grupo, em, quadro, artes} = K;
    // ---------- parede: lambri de madeira + ripado cinza ----------
    for (let x = -2.2; x < 4.19; x += .6) bx(x + .002, Math.min(x + .6, 4.2) - .002, 0, 1.05, 0, .02, M.mad);
    bx(-2.2, 4.2, 1.05, 1.07, 0, .03, std({color: '#d8d3cb', roughness: .6}));
    ripado(-2.2, 4.2, 1.07, 2.52, 0, std({color: '#d4cfc7', roughness: .7}), .035, .018, .02);
    // moldura de gesso no alto
    bx(-2.2, 4.2, 2.52, 2.6, 0, .08, M.branco);
    // parede esquerda em madeira
    {const g = grupo(-2.2, 0, 4.6, Math.PI / 2); em(g, () => { for (let x = 0; x < 4.6; x += .6) bx(x + .002, Math.min(x + .6, 4.6) - .002, 0, 2.52, 0, .02, M.mad); });}

    // ---------- estante de amostras ----------
    const xa = 1.6, xb = 3.0, D = .45, L = M.laca;
    caixa(xa, xb, 0, 2.5, .03, D, [1.72, 2.1], {lado: L, base: L, topoMat: L, fundoMat: std({color: '#ece7de', roughness: .8}), pratMat: L});
    bx(xa, xb, 0, .08, .05, D - .03, L);
    // balcão inferior com palhinha
    caixa(xa + .018, xb - .018, .08, .86, .04, D, [.46], {lado: L, topo: false});
    porta(xa + .02, (xa + xb) / 2, .08, .86, D, L, {palhinha: true, hinge: 'l', concha: true, conchaMat: std({color: '#8d8a85', metalness: .8, roughness: .35})});
    porta((xa + xb) / 2, xb - .02, .08, .86, D, L, {palhinha: true, hinge: 'r', concha: true, conchaMat: std({color: '#8d8a85', metalness: .8, roughness: .35})});
    // nicho do café com fundo escuro
    const esc = std({color: '#3b2a20', roughness: .55});
    bx(xa + .018, xb - .018, .86, .9, .03, D, esc);
    bx(xa + .018, xb - .018, .9, 1.34, .03, .05, esc);
    bx(xa + .018, xa + .03, .9, 1.34, .05, D, esc); bx(xb - .03, xb - .018, .9, 1.34, .05, D, esc);
    bx(xa + .018, xb - .018, 1.34, 1.37, .03, D, L);
    cafeteira(2.45, .9, .24);
    copos(1.85, .9, .3, 2);
    const vid = K.phys({color: '#fff', transparent: true, opacity: .3, roughness: .05});
    [[2.02, .3], [2.12, .32]].forEach(([x, z]) => { cil(.04, .1, vid, x, .95, z, K.scene, 20); cil(.042, .02, M.inox, x, 1.01, z, K.scene, 20); });
    bx(2.72, 2.86, .9, .93, .2, .36, M.pretoFosco); K.bica(2.8, .93, .22, M.inoxEsc);
    // prateleiras iluminadas com amostras
    [1.37, 1.72, 2.1].forEach(y => led(xa + .03, xb - .03, y + (y > 1.4 ? 0 : 0), D - .04, y === 2.1 ? 0 : .9));
    led(xa + .03, xb - .03, 2.482, D - .04, .9);
    const am = ['#d7c3a5', '#4a5a3e', '#9a6a4a', '#c9c3b9', '#6d4b38', '#e4dccd', '#8c8f8a', '#b48f60'];
    for (let i = 0; i < 7; i++) { const w = rnd(.12, .2), h = rnd(.18, .26); const p = bx(xa + .06 + i * .185, xa + .06 + i * .185 + w, 1.73, 1.73 + h, .1, .118, std({color: am[i % 8], roughness: .6})); p.rotation.x = -.1; p.position.z += .03; }
    for (let i = 0; i < 10; i++) { const w = rnd(.06, .1); bx(xa + .06 + i * .125, xa + .06 + i * .125 + w, 1.388, 1.388 + rnd(.06, .14), .2, .3, std({color: am[(i * 3) % 8], roughness: .6})); }
    livrosDeitados(1.85, 2.118, .25, 3); livrosDeitados(2.75, 2.118, .25, 2);
    bx(2.15, 2.4, 2.118, 2.36, .06, .07, std({color: '#a88e74', roughness: .7}));
    contato(xa, xb, .45, .4);

    // ---------- estação de trabalho à esquerda ----------
    const tamp = std({color: '#efebe4', roughness: .5});
    bx(-2.0, .8, .72, .75, .05, .7, M.mad, K.scene, .004);
    [-1.95, .75].forEach(x => { bx(x - .02, x + .02, 0, .72, .1, .14, M.pretoFosco); bx(x - .02, x + .02, 0, .72, .6, .64, M.pretoFosco); bx(x - .02, x + .02, .02, .05, .1, .64, M.pretoFosco); });
    // notebook e monitor
    const nb = grupo(-1.5, .75, .4, .2); bx(-.17, .17, 0, .015, -.12, .12, M.inoxEsc, nb, .004); const tela = bx(-.17, .17, 0, .23, -.01, 0, M.pretoFosco, nb); tela.position.set(0, .12, -.12); tela.rotation.x = -.25;
    bx(-.6, -.04, 1.0, 1.32, .18, .2, M.preto, K.scene, .004); bx(-.34, -.3, .75, 1.0, .2, .24, M.pretoFosco); bx(-.42, -.22, .75, .76, .14, .3, M.pretoFosco);
    vaso(.4, .75, .3, {r: .05, h: .09, mat: M.creme, flores: '#f4f2ee', n: 7, esc: .7});
    cadeiraEsc(-1.4, 1.2, Math.PI, {couro: true, alto: true});
    cadeiraEsc(-.2, 1.25, Math.PI + .3, {couro: true, alto: true});
    tv(-1.2, 1.55, .07, 1.0);
    arCond(-1.4, 2.2, .03 + .03);

    // ---------- mesa cascata em madeira ----------
    const gm = grupo(3.3, 0, 1.65, 0);
    em(gm, () => {
      bx(-.38, .38, .73, .77, -.75, .75, M.mad, gm, .004);
      bx(-.38, .38, 0, .73, .71, .75, M.mad); bx(-.38, .38, 0, .73, -.75, -.71, M.mad);
      bx(-.3, .3, .35, .73, -.02, .02, M.mad);
      const n2 = grupo(0, .77, -.2, -Math.PI / 2); bx(-.16, .16, 0, .015, -.11, .11, M.inoxEsc, n2, .004); const t2 = bx(-.16, .16, 0, .22, -.01, 0, M.pretoFosco, n2); t2.position.set(0, .11, -.11); t2.rotation.x = -.25;
    });
    cadeiraEsc(3.95, 1.7, -Math.PI / 2, {couro: true, alto: true});
    sombraRed(3.3, 1.65, 1.0);

    // ---------- mesa de reunião com tampo de mármore ----------
    bx(-.9, .9, .05, .74, 2.95, 3.65, M.pretoFosco, K.scene, .004);
    bx(-1.0, 1.0, .74, .78, 2.85, 3.75, M.marm, K.scene, .004);
    cadeira(-.45, 2.45, 0, {mat: M.pretoFosco, assento: M.tecido('#cbbfae')});
    cadeira(.45, 2.45, 0, {mat: M.pretoFosco, assento: M.tecido('#cbbfae')});
    sombraRed(0, 3.3, 1.2);
    livrosDeitados(.5, .78, 3.3, 2);
    planta(-1.85, 4.6, 1.1);
    K.pendenteLuz(-.45, 3.3, {L: .8, r: .15}); K.pendenteLuz(.45, 3.3, {L: .8, r: .15});
    K.poltrona(-1.55, 3.0, Math.PI * .7, '#cbbfae'); K.luminariaPe(-1.95, 2.45);
    planta(4.0, .5, 1.0);
    K.relogio(4.19, 1.9, 1.6, -Math.PI / 2);
  },
};
