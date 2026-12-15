// Projeto 12: home office com bancada suspensa em madeira e guarda-roupa off-white com portas shaker.
export default {
  laca: '#ebe6dc', madeira: '#e6c497', madeiraSw: '#d4ad7c', madPSegue: true,
  pisoCor: '#f0d6b4', parede: '#efebe4',
  sala: {x0: -1.6, x1: 1.5, prof: 4.0, h: 2.6},
  solInt: 1.3, exposicao: .95, solLado: -1.2,
  aberturas: [
    {parede: 'dir', tipo: 'janela', a: .35, b: 1.65, y0: .95, y1: 2.3, persiana: true, folhas: 1},
    {parede: 'frente', tipo: 'porta', a: -1.4, b: -.6, mao: 'e'},
  ],
  lim: [[-1.4, .3, 0], [1.4, 2.2, 3.8]],
  vistas: [
    ['Visão geral', [0, 1.55, 3.85], [0, 1.25, .3]],
    ['Bancada', [.7, 1.35, 1.7], [.7, 1.05, .2]],
    ['Guarda-roupa', [-.7, 1.4, 2.4], [-.8, 1.2, .2]],
    ['Lateral', [1.3, 1.6, 3.8], [-.6, 1.0, .6]],
    ['De cima', [0, 7.5, 7], [0, 0, 2]],
  ],
  pontos: [
    [.7, 1.68, .2, 'Prateleira com LED embutido por baixo: ilumina a bancada sem ofuscar a tela.', 1],
    [.4, .76, .5, 'Bancada suspensa em madeira, sem pés: mais espaço para as pernas e para a cadeira girar.', 1],
    [-.8, 1.2, .62, 'Guarda-roupa off-white com portas shaker e puxadores pequenos em latão.', 2],
  ],
  montar(K) {
    const {M, bx, cil, mesh, std, THREE, caixa, porta, led, contato, livros, livrosDeitados, vaso, quadro, cadeiraEsc, luminariaMesa, tapete, janelaLado, rnd, grupo, em} = K;
    // ---------- guarda-roupa ----------
    const xa = -1.35, xb = -.25, D = .6;
    caixa(xa, xb, .06, 2.5, 0, D, [2.05, .45], {lado: M.laca, topoMat: M.laca});
    bx(xa, xb, 0, .06, .02, D - .02, M.laca);
    bx(xa, xb, 2.5, 2.6, 0, D, M.laca);
    const lat = std({color: '#c9a45c', metalness: .9, roughness: .3});
    porta(xa, (xa + xb) / 2, .06, 2.5, D, M.laca, {shaker: true, moldura: .07, hinge: 'l', bola: true, bolaMat: lat, bolaR: .012, bolaY: 1.1});
    porta((xa + xb) / 2, xb, .06, 2.5, D, M.laca, {shaker: true, moldura: .07, hinge: 'r', bola: true, bolaMat: lat, bolaR: .012, bolaY: 1.1});
    bx(xa + .02, xb - .02, .06 + 1.05, .06 + 1.12, D + .02, D + .022, M.laca);
    cil(.012, xb - xa - .05, M.inox, (xa + xb) / 2, 1.95, .3, K.scene, 12).rotation.z = Math.PI / 2;
    const cores = ['#e9e4da', '#3a4a5c', '#b9a58f', '#d9d4ca', '#2f3135', '#a7836a'];
    for (let x = xa + .06, i = 0; x < xb - .05; x += rnd(.035, .05), i++) bx(x - .006, x + .006, 1.92 - rnd(.6, 1.0), 1.9, .1, .5, std({color: cores[i % 6], roughness: .95}));
    for (let x = xa + .05; x < xb - .25; x += .3) for (let k = 0; k < 3; k++) bx(x, x + .26, 2.068 + k * .05, 2.068 + k * .05 + .048, .12, .46, std({color: cores[Math.abs(k + (x * 9 | 0)) % 6], roughness: .95}), K.scene, .01);
    contato(xa, xb, D, .3);
    // ---------- nicho de trabalho ----------
    const na = -.25, nb = 1.5;
    bx(na, nb, 0, 2.5, 0, .02, M.mad);
    bx(na, nb, 2.5, 2.6, 0, .3, M.branco);
    led(na + .02, nb - .02, 2.5, .2, 1.0);
    // bancada suspensa
    bx(na, nb, .74, .78, .02, .58, M.mad, K.scene, .004);
    // prateleira com LED
    bx(na, nb, 1.62, 1.66, .02, .26, M.mad, K.scene, .003);
    led(na + .02, nb - .02, 1.62, .25, 1.4);
    // objetos da bancada
    const nbk = grupo(.6, .78, .32, 0); bx(-.17, .17, 0, .015, -.12, .12, M.pretoFosco, nbk, .004); const t = bx(-.17, .17, 0, .23, -.01, 0, M.preto, nbk); t.position.set(0, .12, -.13); t.rotation.x = -.12;
    livros(-.18, .78, .2, 7, {h: .26, cores: ['#efe9df', '#e4ddd0', '#2f3a3f', '#d9cfc0', '#efe9df', '#c8b9a1', '#3a3a3a']});
    livrosDeitados(.05, .78, .25, 3);
    cil(.03, .09, M.creme, .2, .87, .2, K.scene, 16);
    for (let i = 0; i < 5; i++) cil(.004, .16, std({color: '#b38b5b'}), .2 + rnd(-.015, .015), .94, .2 + rnd(-.015, .015), K.scene, 6);
    luminariaMesa(1.2, .78, .25, -.4);
    // prateleira: vaso pendente, livros, arco e quadro
    vaso(-.08, 1.66, .14, {r: .06, h: .11, mat: M.creme, n: 12, esc: .8});
    for (let i = 0; i < 9; i++) { const f = mesh(new THREE.SphereGeometry(.022, 8, 6), i % 2 ? M.verde : M.verde2); f.scale.set(1, .5, 1); f.position.set(-.1 + rnd(-.03, .03), 1.62 - i * .05, .2 + rnd(-.02, .02)); }
    livrosDeitados(.32, 1.66, .14, 3);
    const ar = mesh(new THREE.TorusGeometry(.05, .016, 10, 24, Math.PI), std({color: '#efe9df', roughness: .7})); ar.position.set(.68, 1.676, .14);
    quadro(1.08, 1.82, .1, .2, .26, (g, w, h) => { g.fillStyle = '#f6f2ea'; g.fillRect(0, 0, w, h); g.fillStyle = '#3a2f28'; g.font = `italic ${w * .11}px serif`; ['good', 'things', 'take', 'time'].forEach((s, i) => g.fillText(s, w * .2, h * (.3 + i * .15))); });
    // cadeira de escritório branca
    cadeiraEsc(.55, 1.05, Math.PI + .15, {cor: '#d9d6d1', base: std({color: '#f2f1ee', roughness: .4}), tela: true});
    tapete(.2, 1.6, 1.1, '#e4dccf');
    K.poltrona(-.9, 3.05, Math.PI * .85, '#c9bba6'); K.luminariaPe(-1.35, 3.6);
    K.planta(1.2, 3.65, 1.0);
    K.mesaRedonda(-.3, 3.3, .22, {h: .5});
    K.quadro(1.49, 1.6, 2.6, .6, .8, K.artes.abstrata, {ry: -Math.PI / 2});
  },
};
