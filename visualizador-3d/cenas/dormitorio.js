// Projeto 18: dormitório de casal com armários brancos até o teto, painel em madeira e nichos criados-mudos.
export default {
  laca: '#f1eee8', madeira: '#d9a571', madeiraSw: '#c08d5f', madPSegue: true,
  piso: 'porcelanato', pisoCor: '#e9e4dc', parede: '#efebe5',
  sala: {x0: -1.5, x1: 3.4, prof: 5.0, h: 2.6},
  solInt: 1.4,
  aberturas: [
    {parede: 'esq', tipo: 'janela', a: .6, b: 3.2, y0: .25, y1: 2.35, folhas: 2, cortina: '#cfc5b8'},
    {parede: 'frente', tipo: 'porta', a: 2.35, b: 3.17},
  ],
  lim: [[-1.3, .3, 0], [3.2, 2.2, 4.8]],
  vistas: [
    ['Visão geral', [1.0, 1.65, 4.85], [1.0, 1.15, .5]],
    ['Cabeceira', [1.0, 1.4, 2.6], [1.0, 1.1, .1]],
    ['Armário', [2.0, 1.5, 2.6], [2.4, 1.2, .2]],
    ['Lateral', [3.2, 1.6, 4.8], [-.3, 1.0, 1.4]],
    ['De cima', [.95, 8, 8.2], [.95, 0, 2.4]],
  ],
  pontos: [
    [.22, .6, .3, 'Nichos em madeira viram criados-mudos, com gaveta e espaço para livros.', 1],
    [1.0, 2.0, .62, 'Aéreos brancos sobre a cama aproveitam até o teto sem pesar.', 0],
    [2.4, 1.2, .62, 'Torres de armário até o teto dos dois lados: abra para ver o guarda-roupa.', 2],
    [1.0, 1.25, .1, 'Painel em madeira com prateleira para decoração e arandelas articuladas.', 1],
  ],
  montar(K) {
    const {M, bx, cil, mesh, std, THREE, caixa, porta, portas, gaveta, contato, livros, livrosDeitados, vaso, quadro, artes, cama, xadrez, tapete, cortina, arandela, caixaDeco, rnd, grupo, em} = K;
    const D = .6, TOP = 2.55;
    // painel em madeira atrás da cama
    bx(0, 2.0, 0, 1.55, 0, .02, M.mad);
    bx(0, 2.0, 1.22, 1.26, .02, .24, M.mad, K.scene, .003);
    // aéreos brancos sobre a cama
    caixa(0, 2.0, 1.55, TOP, 0, D, [2.05], {lado: M.laca});
    portas(0, 2.0, 4, 1.55, TOP, D, M.laca, {alterna: true});
    bx(-.02, 2.02, 1.53, 1.55, 0, D, M.mad);
    // torres laterais com moldura em madeira
    [[-.78, 0], [2.0, 2.78]].forEach(([a, b], k) => {
      caixa(a, b, .08, TOP, 0, D, [.5, 2.05], {lado: M.laca});
      bx(a, b, 0, .08, .02, D - .02, M.mad);
      porta(a, b, .08, TOP, D, M.laca, {hinge: k ? 'r' : 'l', cavaV: true});
      bx(k ? b : a - .02, k ? b + .02 : a, 0, TOP + .02, 0, D + .02, M.mad);
      cil(.012, b - a - .05, M.inox, (a + b) / 2, 1.9, .3, K.scene, 12).rotation.z = Math.PI / 2;
      const cores = ['#e9e4da', '#3a4a5c', '#b9a58f', '#d9d4ca', '#2f3135', '#a7836a'];
      for (let x = a + .06, i = 0; x < b - .05; x += rnd(.035, .05), i++) bx(x - .006, x + .006, 1.88 - rnd(.6, 1.0), 1.86, .1, .5, std({color: cores[(i + k) % 6], roughness: .95}));
    });
    bx(-.8, 2.8, TOP, 2.6, 0, D, M.mad);
    // nichos criados-mudos
    [[0, .45], [1.55, 2.0]].forEach(([a, b]) => {
      caixa(a, b, .42, .66, 0, .42, [], {lado: M.mad, base: M.mad, topoMat: M.mad, fundoMat: M.mad});
      gaveta(a + .018, b - .018, .42, .52, .42, {mat: M.mad, semPux: true, cava: false, prof: .35});
      livrosDeitados((a + b) / 2, .538, .25, 2);
    });
    // arandelas articuladas
    [.3, 1.7].forEach(x => { cil(.03, .015, M.pretoFosco, x, 1.05, .03, K.scene, 16).rotation.x = Math.PI / 2; const h = cil(.006, .32, M.pretoFosco, x, .9, .06, K.scene, 8); h.rotation.x = .3; const c = mesh(new THREE.CylinderGeometry(.035, .045, .12, 20, 1, true), std({color: '#151517', roughness: .5, side: THREE.DoubleSide})); c.position.set(x, 1.08, .14); c.rotation.x = .5; });
    // prateleira: livros, quadro, pedra e difusor
    livros(.2, 1.26, .13, 6, {h: .2, cores: ['#2f3a3f', '#e4ddd0', '#3a3a3a', '#8a7a68', '#efe9df']});
    quadro(.85, 1.37, .06, .3, .22, artes.foto, {moldura: M.pretoFosco});
    const pd = mesh(new THREE.IcosahedronGeometry(.06, 1), std({color: '#3b3b3d', roughness: .8})); pd.scale.set(1.3, .8, 1); pd.position.set(1.35, 1.31, .13);
    cil(.025, .08, K.phys({color: '#6b4a2a', transparent: true, opacity: .8, roughness: .05}), 1.58, 1.3, .12, K.scene, 16);
    for (let i = 0; i < 5; i++) cil(.002, .22, M.pretoFosco, 1.58 + rnd(-.01, .01), 1.43, .12 + rnd(-.01, .01), K.scene, 6);
    // cama de casal
    cama(1.0, .03, 1.6, 2.05, {base: '#cfc7bb', edredom: xadrez('#e9e1d3', '#2b2724'), peseira: '#4a4440', trav: '#3c3936'});
    tapete(1.0, 2.0, 1.75, '#8f8a84');
    // janela com cortina na parede esquerda
    contato(-.8, 2.8, D, .3);
    K.poltrona(-.8, 3.9, Math.PI * .75, '#b9ada0'); K.luminariaPe(-1.25, 4.5);
    K.mesaRedonda(-.25, 4.4, .22, {h: .5}); K.livrosDeitados(-.25, .5, 4.4, 2);
    K.planta(3.1, 3.9, 1.1);
    K.quadro(3.39, 1.6, 2.8, .7, .5, K.artes.abstrata, {ry: -Math.PI / 2});
  },
};
