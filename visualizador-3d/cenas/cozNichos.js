// Projeto 16: cozinha em madeira clara com sanca e nicho iluminados, geladeira inox e frontão em mármore bege.
export default {
  semLaca: true, madeira: '#e7c193', madeiraSw: '#d4aa78', madPSegue: true,
  piso: 'porcelanato', pisoCor: '#e8dfd2', parede: '#ece6dc',
  sala: {x0: 0, x1: 3.3, prof: 4.4, h: 2.6, rodape: ['frente', 'esq', 'dir']},
  solInt: 1.4, exposicao: .92,
  aberturas: [
    {parede: 'dir', tipo: 'janela', a: 1.5, b: 3.0, y0: 1.0, y1: 2.2, cortina: '#ebe5da'},
    {parede: 'esq', tipo: 'porta', a: 2.9, b: 3.7},
  ],
  lim: [[.1, .3, 0], [3.2, 2.2, 4.2]],
  vistas: [
    ['Visão geral', [1.55, 1.55, 4.25], [1.55, 1.25, .3]],
    ['Bancada', [1.7, 1.45, 1.55], [1.65, 1.05, .2]],
    ['Nicho', [1.1, 1.55, 1.75], [1.2, 1.5, .1]],
    ['Lateral', [3.1, 1.6, 4.2], [1.0, 1.0, .5]],
    ['De cima', [1.6, 7.5, 7.5], [1.6, 0, 2.2]],
  ],
  pontos: [
    [1.15, 1.72, .32, 'Nicho com LED embutido: ilumina a bancada e expõe o que é bonito.', 2],
    [1.6, 2.5, .2, 'Sanca com luz indireta sobre os aéreos: dá profundidade e esconde a fita de LED.', 0],
    [2.0, 1.2, .05, 'Frontão em mármore bege, que continua a bancada até os aéreos.', 1],
    [.4, 1.0, .75, 'Geladeira inox encaixada no vão, com os aéreos alinhados por cima.', 0],
  ],
  montar(K) {
    const {M, bx, cil, std, caixa, porta, portas, gaveta, bancada, cooktop, forno, geladeira, panela, contato, vaso, led, rnd, mesh, THREE, planta} = K;
    
    const q = K.phys({color: '#efe8dc', roughness: .25, clearcoat: .4});
    bx(0, 3.2, 0, .06, 0, .01, std({color: '#e2dbcf', roughness: .3}));
    // geladeira
    geladeira(.02, .78, 0, .72, 1.82);
    contato(0, .8, .6, .4);
    // ---------- base ----------
    const xa = .82, xb = 3.0, yb = .1, yt = .87, D = .6;
    caixa(xa, xb, yb, yt, 0, D, [], {lado: M.mad, topo: false, div: [1.42, 2.04, 2.62]});
    bx(xa, xb, 0, yb, .05, .55, M.pretoFosco);
    [[xa, 1.42], [1.42, 2.04]].forEach(([a, b]) => { gaveta(a, b, yb, .48, D, {cava: false, semPux: true, prof: .5}); gaveta(a, b, .48, yt, D, {cava: false, semPux: true, prof: .5, topoCx: .64}); });
    bx(2.04, 2.62, yb, .3, D - .02, D - .002, M.mad);
    forno(2.07, 2.59, .32, .86, D, true);
    bx(2.62, xb, yb, yt, D - .02, D - .002, M.mad);
    // tampo e frontão
    bancada(xa - .02, xb + .02, 0, .63, yt + .03, q, [1.18, 1.6, .12, .48]);
    bx(xa - .02, xb + .02, yt + .03, 1.6, 0, .015, M.marmBege);
    // torneira preta gourmet
    K.torneira(1.39, yt + .03, .06, std({color: '#1d1d1f', roughness: .35, metalness: .4}), false);
    cooktop(1.95, 2.6, yt + .03, .1, .52, true);
    // ---------- aéreos ----------
    caixa(0, xb, 1.92, 2.4, 0, .36, [2.16], {lado: M.mad, base: M.mad});
    portas(0, xb, 7, 1.92, 2.4, .36, M.mad, {alterna: true});
    // nicho iluminado
    caixa(xa, 1.5, 1.6, 1.92, 0, .34, [], {lado: M.mad, base: M.mad, topo: false, fundoMat: M.mad});
    led(xa + .03, 1.47, 1.9, .3, 1.0);
    caixa(1.5, xb, 1.6, 1.92, 0, .34, [], {lado: M.mad, base: M.mad, topo: false, div: [2.3]});
    porta(1.5, 2.3, 1.6, 1.92, .34, M.mad, {basc: true, cima: true});
    porta(2.3, xb, 1.66, 1.92, .34, M.mad, {basc: true, cima: true});
    // depurador slim
    bx(2.32, 2.98, 1.6, 1.66, .02, .36, M.inox, K.scene, .004);
    // fita de LED sob os aéreos e sanca no teto
    led(xa, xb, 1.6, .33, 1.6);
    bx(0, 3.2, 2.6, 2.62, 0, .4, M.parede);
    led(0, 3.2, 2.58, .38, 0);
    const l = new THREE.RectAreaLight('#ffd8a0', 1.4, 3.2, .3); l.position.set(1.6, 2.5, .2); l.rotation.x = -Math.PI / 2; K.scene.add(l);
    // decoração
    planta(1.0, .18, .35, 1.6);
    bx(1.15, 1.34, 1.6, 1.64, .08, .24, std({color: '#ece6da', roughness: .6}), K.scene, .004);
    const arco = mesh(new THREE.TorusGeometry(.04, .012, 10, 24, Math.PI), std({color: '#d9c7ad', roughness: .7})); arco.position.set(1.28, 1.64, .2);
    bx(.98, 1.16, yt + .03, yt + .4, .03, .05, M.madP, K.scene, .01);
    vaso(1.0, yt + .03, .25, {r: .05, h: .09, mat: M.creme, n: 9, esc: .7});
    [1.07, 1.1].forEach((x, i) => { cil(.022, .2, std({color: i ? '#3b4a26' : '#5b6a2a', roughness: .1, metalness: .2}), x + i * .05, yt + .13, .14, K.scene, 16); });
    cil(.045, .12, M.creme, 2.85, yt + .09, .2, K.scene, 20);
    for (let i = 0; i < 4; i++) cil(.008, .2, M.madP, 2.85 + rnd(-.02, .02), yt + .2, .2 + rnd(-.02, .02), K.scene, 8);
    panela(2.4, yt + .06, .38, '#d9d2c6', .1);
    // mesa redonda com cadeiras, pendente, plantas e quadro
    K.mesaRedonda(1.7, 2.9, .5, {tampo: q});
    [[1.15, 2.9, Math.PI / 2], [2.25, 2.9, -Math.PI / 2], [1.7, 3.45, Math.PI]].forEach(([x, z, r]) => K.cadeira(x, z, r, {mat: M.madP, assento: M.tecido('#e3d9c9')}));
    K.pendenteLuz(1.7, 2.9, {L: .6, r: .16, cor: '#d9cdb9'});
    vaso(1.7, .76, 2.9, {r: .05, h: .1, mat: M.creme, n: 9, esc: .7, flores: '#f2ede4'});
    planta(.35, 4.1, 1.1); planta(3.0, 4.1, .9);
    K.quadro(3.29, 1.55, 3.7, .5, .7, K.artes.folhas, {ry: -Math.PI / 2});
  },
};
