// Projeto 14: copa com balcão suspenso em madeira clara num nicho terracota.
export default {
  laca: '#a24c2a', lacaRough: .92, rotuloCor: 'Cor da parede',
  cores: [['Verde oliva', '#6f7550'], ['Azul petróleo', '#36586a'], ['Areia', '#d9c8ad'], ['Off-white', '#ebe6de']],
  madeira: '#ecc99c', madeiraSw: '#d8b27f', madPSegue: true,
  piso: 'porcelanato', pisoCor: '#e4e1dc',
  sala: {x0: -1.4, x1: 3.0, prof: 4.4, h: 2.7, rodape: ['frente', 'esq', 'dir'], fundoMat: 'laca'},
  solInt: 1.4,
  aberturas: [
    {parede: 'dir', tipo: 'janela', a: 1.7, b: 3.7, y0: .9, y1: 2.3, cortina: '#e9e2d6'},
    {parede: 'frente', tipo: 'porta', a: -1.1, b: -.25},
  ],
  lim: [[-1.2, .3, 0], [2.8, 2.2, 4.2]],
  vistas: [
    ['Visão geral', [.9, 1.6, 4.15], [.8, 1.25, .4]],
    ['Balcão', [.75, 1.3, 1.55], [.8, 1.0, .2]],
    ['Lateral', [2.7, 1.55, 3.9], [.6, 1.1, .5]],
    ['Copa inteira', [-1.1, 1.65, 4.1], [1.6, .9, 1.4]],
    ['De cima', [.8, 7.5, 7.5], [.8, 0, 2.0]],
  ],
  pontos: [
    [.36, 1.02, .3, 'Cuba de apoio com bica dourada de parede: a copa vira um ponto de água sem obra de bancada.', 1],
    [1.2, .7, .55, 'Balcão suspenso em madeira clara, quatro portas sem puxador aparente. Fica solto do piso para facilitar a limpeza.', 1],
    [.7, 1.85, .05, 'Parede terracota dentro do nicho: a cor emoldura o móvel. Troque a cor ao lado.', 0],
  ],
  montar(K) {
    const {M, bx, cil, mesh, std, phys, THREE, porta, caixa, contato, quadro, artes, arCond, copos, purificador, rnd, grupo} = K;
    const X0 = 0, X1 = 1.6, D = .62;
    // pilares do nicho (mesma cor da parede)
    bx(-1.4, X0, 0, 2.7, 0, D, M.laca); bx(X1, 3.0, 0, 2.7, 0, D, M.laca);
    // rodapé metálico do nicho
    const rod = std({color: '#c9c7c2', metalness: .6, roughness: .35});
    bx(X0, X1, 0, .06, 0, .012, rod); bx(-1.4, X0, 0, .06, D, D + .012, rod); bx(X1, 3.0, 0, .06, D, D + .012, rod);
    // dobradiças das portas que fecham o nicho (detalhe da foto)
    [[-.02, .5], [-.02, 1.4], [-.02, 2.3], [X1 + .002, .5], [X1 + .002, 1.4], [X1 + .002, 2.3]].forEach(([x, y]) => bx(x, x + .018, y, y + .07, D - .03, D - .005, M.inoxEsc));

    // balcão suspenso
    const y0 = .45, y1 = .91, z0 = .02, z1 = .5, xa = .08, xb = 1.52;
    caixa(xa, xb, y0, y1 - .03, z0, z1 - .02, [y0 + .2], {lado: M.mad, base: M.mad, div: [(xa + xb) / 2]});
    bx(xa, xb, y1 - .03, y1, z0, z1, M.mad, K.scene, .003);
    const w = (xb - xa) / 4;
    for (let i = 0; i < 4; i++) porta(xa + i * w, xa + (i + 1) * w, y0, y1 - .03, z1 - .02, M.mad, {hinge: i % 2 ? 'r' : 'l'});
    // sombra suave sob o móvel na parede/piso
    contato(xa, xb, 0, .5);

    // cuba de apoio
    const louca = std({color: '#f7f6f3', roughness: .18});
    const cuba = mesh(new THREE.LatheGeometry([[0, 0], [.07, 0], [.13, .03], [.165, .1], [.17, .115], [.16, .115], [.12, .04], [0, .025]].map(p => new THREE.Vector2(p[0], p[1])), 48), louca);
    cuba.position.set(.36, y1, .27);
    // bica dourada de parede
    const our = std({color: '#c9a45c', metalness: 1, roughness: .25});
    cil(.022, .02, our, .36, 1.18, .01, K.scene, 24).rotation.x = Math.PI / 2;
    const cv = new THREE.CatmullRomCurve3([[.36, 1.18, .01], [.36, 1.18, .12], [.36, 1.15, .2], [.36, 1.08, .22]].map(p => new THREE.Vector3(...p)));
    mesh(new THREE.TubeGeometry(cv, 24, .011, 12), our);
    bx(.33, .39, 1.24, 1.26, .005, .05, our);

    // cafeteira de cápsula (corpo redondo)
    const g = grupo(.66, y1, .22);
    const branco = std({color: '#f2f2f0', roughness: .25}), pret = std({color: '#121214', roughness: .2});
    cil(.055, .02, pret, 0, .01, .02, g, 24);
    const corpo = mesh(new THREE.CylinderGeometry(.06, .065, .26, 32), branco, g); corpo.position.set(0, .15, -.02);
    const cab = mesh(new THREE.SphereGeometry(.065, 32, 16), branco, g); cab.position.set(0, .28, -.01); cab.scale.set(1, .8, 1.15);
    bx(-.045, .045, .22, .3, .02, .07, pret, g, .01);
    bx(-.03, .03, .07, .09, .02, .09, pret, g, .005);

    purificador(.92, y1, .22);
    // porta-cápsulas colorido
    const ar = std({color: '#b8955a', metalness: .8, roughness: .35});
    bx(1.08, 1.27, y1, y1 + .008, .12, .3, ar);
    [y1 + .09, y1 + .17].forEach(yy => bx(1.08, 1.27, yy, yy + .006, .12, .3, ar));
    [1.08, 1.265].forEach(x => bx(x, x + .006, y1, y1 + .2, .12, .3, ar));
    const cc = ['#d94a2a', '#e7a32b', '#7a2b6e', '#3c8a3a', '#c33', '#e86ba0'];
    for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) for (let k = 0; k < 2; k++) {
      const s = mesh(new THREE.SphereGeometry(.014, 12, 8), std({color: cc[(i + r + k) % 6], roughness: .3, metalness: .4}));
      s.position.set(1.1 + i * .03, y1 + .025 + r * .085, .15 + k * .1);
    }
    // pote de vidro com biscoitos
    const vid = phys({color: '#fff', transparent: true, opacity: .25, roughness: .05, clearcoat: 1});
    cil(.045, .12, vid, 1.17, y1 + .06, .4, K.scene, 24);
    for (let i = 0; i < 14; i++) { const b = mesh(new THREE.SphereGeometry(.014, 8, 6), std({color: '#efe6d2', roughness: .9})); b.position.set(1.17 + rnd(-.025, .025), y1 + .02 + rnd(0, .08), .4 + rnd(-.025, .025)); }
    cil(.047, .015, std({color: '#c9a45c', metalness: .9, roughness: .3}), 1.17, y1 + .127, .4, K.scene, 24);
    // bandeja dourada com taças e pratinhos
    bx(1.26, 1.5, y1, y1 + .012, .18, .44, ar, K.scene, .003);
    [[1.26, 1.5, .18, .186], [1.26, 1.5, .434, .44], [1.26, 1.266, .18, .44], [1.494, 1.5, .18, .44]].forEach(r => bx(r[0], r[1], y1, y1 + .03, r[2], r[3], ar));
    copos(1.3, y1 + .012, .24, 2);
    cil(.05, .008, std({color: '#e7c9c0', roughness: .3}), 1.43, y1 + .016, .36, K.scene, 24);
    cil(.04, .008, std({color: '#e7c9c0', roughness: .3}), 1.32, y1 + .016, .38, K.scene, 24);

    // quadro de viagem e ar-condicionado
    quadro(.55, 1.72, .005, .42, .6, artes.cartaz, {moldura: std({color: '#b8955a', roughness: .5})});
    arCond(.82, 2.3, .005);
    // mesa de apoio com cadeiras, planta, relógio e luminária
    K.mesaRedonda(1.75, 2.75, .42, {tampo: M.mad});
    K.cadeira(1.3, 2.85, Math.PI / 2 - .3, {mat: M.pretoFosco, assento: M.tecido('#d9cdbb')});
    K.cadeira(2.2, 2.6, -Math.PI / 2 + .2, {mat: M.pretoFosco, assento: M.tecido('#d9cdbb')});
    K.vaso(1.75, .76, 2.75, {r: .05, h: .1, mat: M.creme, n: 9, esc: .7});
    K.pendenteLuz(1.75, 2.75, {L: .75, cor: '#e7e1d6'});
    K.planta(-1.05, 1.05, 1.15);
    K.planta(2.7, 4.0, 1.0);
    K.relogio(-1.38, 1.9, 2.4, Math.PI / 2);
    K.quadro(-1.385, 1.55, 3.4, .5, .7, artes.folhas, {ry: Math.PI / 2, moldura: std({color: '#b8955a', roughness: .5})});
  },
};
