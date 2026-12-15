// Projeto 08: cozinha suspensa em madeira com granito, cooktop a gás e forno embutido.
export default {
  semLaca: true, madeira: '#e3b886', madeiraSw: '#cfa06c', madPSegue: true,
  granito: '#efe6d6', piso: 'porcelanato', pisoCor: '#d9d0c4', parede: '#bfc2c4',
  sala: {x0: -1.4, x1: 2.75, prof: 3.6, h: 2.6, dir: 3.6, rodape: false},
  sol: [-2, 6, 6], solAlvo: [1.2, 1, .3], solInt: 1.15,
  lim: [[-1, .3, 0], [2.7, 2.2, 2.5]],
  vistas: [
    ['Visão geral', [1.1, 1.45, 4.4], [1.25, 1.3, .3]],
    ['Bancada', [1.45, 1.5, 1.55], [1.35, 1.0, .2]],
    ['Lateral', [-.9, 1.55, 2.5], [1.3, 1.1, .3]],
    ['De cima', [1.2, 3.6, 2.4], [1.2, .7, .4]],
  ],
  pontos: [
    [.62, 1.7, .3, 'Nicho aberto no aéreo para temperos e utensílios sempre à mão.', 1],
    [.55, .55, .64, 'Gavetões com puxador cava na própria madeira, sem ferragem aparente.', 1],
    [2.38, .6, .64, 'Forno embutido na coluna, ao lado do cooktop a gás.', 2],
    [1.6, .12, .4, 'Móvel suspenso: o porcelanato corre por baixo e a limpeza fica mais fácil.', 2],
  ],
  montar(K) {
    const {M, bx, cil, std, caixa, porta, portas, gaveta, bancada, torneira, cooktop, forno, panela, contato, vaso, rnd} = K;
    const pedra = std({color: '#e3d9c8', roughness: .28});
    // rodapé de porcelanato
    bx(-1.4, 2.75, 0, .07, 0, .01, std({color: '#d2c9bd', roughness: .35}));
    // ---------- base suspensa ----------
    const yb = .16, yt = .86, D = .6;
    caixa(0, 2.65, yb, yt, 0, D, [], {lado: M.mad, base: M.mad, topo: false, div: [1.05, 2.1]});
    [[0, 1.05], [1.05, 2.1]].forEach(([a, b]) => { gaveta(a, b, yb, .51, D, {prof: .5}); gaveta(a, b, .51, yt, D, {prof: .5, topoCx: .64}); });
    gaveta(2.1, 2.65, yb, .33, D, {prof: .5});
    bx(2.1, 2.65, .33, yt, D - .02, D - .018, M.mad);
    forno(2.13, 2.62, .34, .84, D);
    contato(0, 2.65, 0, .55);
    // bancada e frontão
    bancada(-.02, 2.7, 0, .63, yt + .03, M.granito, [.95, 1.4, .1, .5]);
    bx(-.02, 2.7, yt + .03, yt + .05, .63, .64, M.granito);
    torneira(1.17, yt + .03, .05, M.inox, false);
    cooktop(1.62, 2.28, yt + .03, .09, .53, true);
    [[-.02, .9], [.9, 1.8], [1.8, 2.7]].forEach(([a, b]) => bx(a + .001, b - .001, yt + .03, 1.56, 0, .014, pedra));
    bx(-.02, 2.7, yt + .03, yt + .1, .014, .03, M.granito);
    // tomadas
    [[.45, 1.22], [.75, 1.22], [2.05, 1.3]].forEach(([x, y]) => bx(x - .04, x + .04, y - .04, y + .04, .014, .024, M.branco, K.scene, .004));
    // ---------- aéreos ----------
    caixa(-.1, 2.7, 1.92, 2.42, 0, .36, [2.17], {lado: M.mad, base: M.mad});
    portas(-.1, 2.7, 6, 1.92, 2.42, .36, M.mad, {alterna: true});
    caixa(.3, 2.6, 1.56, 1.92, 0, .34, [], {lado: M.mad, base: M.mad, topo: false, div: [.95]});
    porta(.95, 1.78, 1.56, 1.92, .34, M.mad, {basc: true, cima: true});
    porta(1.78, 2.6, 1.56, 1.92, .34, M.mad, {basc: true, cima: true});
    // objetos no nicho e na bancada
    vaso(.5, 1.578, .18, {r: .045, h: .1, mat: M.creme, n: 8, esc: .7});
    [.7, .78, .86].forEach((x, i) => cil(.025, .1, std({color: ['#7a3b22', '#c7a24a', '#3d5a2f'][i], roughness: .5}), x, 1.628, .16, K.scene, 16));
    panela(2.1, yt + .06, .4, '#2f2f31', .1);
    bx(.15, .5, yt + .03, yt + .05, .05, .32, M.madP, K.scene, .005);
    cil(.05, .16, M.creme, .3, yt + .11, .45, K.scene, 20);
    for (let i = 0; i < 4; i++) cil(.008, .22, M.madP, .3 + rnd(-.02, .02), yt + .2, .45 + rnd(-.02, .02), K.scene, 8);
  },
};
