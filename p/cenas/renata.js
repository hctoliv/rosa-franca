// Cozinha da Renata em corredor, como ela descreveu olhando da porta:
// à esquerda a pia maior, o cooktop de 4 bocas e o balcão; no fundo, em frente à janela, a lavanderia com tanque (parede em porcelanato bege em placas);
// à direita a geladeira duas portas, a torre quente, o armário, o balcão e o armário baixo da lavanderia.
import {extras} from './comum.js';
const H = 2.65, W = 3.8, P1 = 2.7;
export default {
  laca: '#e3ddd3', lacaRough: .5, semMadeira: true,
  cores: [['Fendi', '#b9ab98'], ['Cinza', '#8a8681'], ['Verde sálvia', '#7d9a7f'], ['Azul petróleo', '#36586a'], ['Terracota', '#b56d4f']],
  piso: 'porcelanato', pisoCor: '#d8cbbd', parede: '#ece5db',
  sala: {x0: 0, x1: W, prof: P1, h: H, esq: P1, dir: P1, rodape: false, fundo: false},
  sol: [1.9, 9, 1.4], solAlvo: [1.9, 0, 1.2], solInt: .45, exposicao: .9, hemi: .14, fill: .12, env: .5,
  camCaixas: [[[.35, .3, .95], [2.95, 2.4, 1.65]]],
  fov: 62, fovV: 76, az: [-Infinity, Infinity], distMax: 3.4, distMin: .5,
  lim: [[.3, .3, .3], [3.7, 2.0, 2.4]],
  vistas: [
    ['Da porta', [.4, 1.75, 1.3], [3.2, .9, 1.25]],
    ['Da janela', [2.95, 1.7, 1.3], [0, 1.0, 1.35]],
    ['Pia e cooktop', [1.2, 1.55, 1.65], [1.2, 1.0, 0]],
    ['Geladeira e torre', [1.1, 1.6, .95], [1.1, 1.2, P1]],
    ['Lavanderia', [1.9, 1.65, 1.3], [3.8, 1.0, 1.35]],
  ],
  pontos: [
    [1.6, 1.7, .03, 'Parede da pia inteira em porcelanato de placas grandes: sem aéreos, a cozinha fica mais leve.', 2],
    [.65, .5, .62, 'Pia maior logo na entrada, com gaveteiro e portas sem puxador.', 2],
    [W - .62, .5, 1.1, 'Lavanderia em frente à janela: tanque embutido no balcão, lava e seca ao lado e varal de teto.', 4],
    [1.15, 1.2, P1 - .62, 'Torre quente com forno e micro-ondas na altura dos olhos, ao lado da geladeira.', 3],
    [2.4, 1.6, P1 - .38, 'Balcão com aéreos e fita de LED, e o armário baixo da lavanderia no fim.', 4],
  ],
  montar(K) {
    const {M, bx, cil, std, phys, caixa, porta, portas, gaveta, bancada, cooktop, forno, microondas, geladeira, contato, vaso, led, rnd, mesh, THREE, planta, pendente, quadro, grupo, em, janelaLado, torneiraParede, cafeteira} = K;
    const X = extras(K);
    const D = .6, yb = .1, yt = .87, TOP = H - .02;
    const q = phys({color: '#efebe4', roughness: .28, clearcoat: .45, clearcoatRoughness: .2});

    // ---------- teto, parede do fundo em porcelanato ----------
    X.teto(-.1, W + .1, -.1, P1 + .1, H);
    X.paredeF(0, W, 0, H, P1);
    const porc = M.marmBege.clone(); porc.color.set('#ead6bf'); porc.roughness = .16; K.TILE.set(porc, [1.2, 2.4]);
    bx(0, W, 0, H, -.012, 0, porc);
    const junta = std({color: '#bdae9c', roughness: .6});
    [1.2, 2.4, 3.6].forEach(x => bx(x - .0015, x + .0015, yt + .03, H, 0, .001, junta));
    bx(0, W, 1.5 - .0015, 1.5 + .0015, 0, .001, junta);

    X.brilho(0, W, H - .005, .004, 1.3, .28);
    // ---------- lado esquerdo: pia, cooktop e balcão ----------
    bx(0, W, 0, yb, .05, D - .04, M.pretoFosco);
    caixa(0, W - D, yb, yt, 0, D, [.45], {lado: M.laca, topo: false, div: [1.3, 2.1, 2.55]});
    portas(.02, 1.3, 2, yb, yt, D, M.laca, {alterna: true});
    [[yb, .29], [.29, .48], [.48, .67], [.67, yt]].forEach(([a, b]) => gaveta(1.3, 2.1, a, b, D, {semPux: true, prof: .45}));
    porta(2.1, 2.55, yb, yt, D, M.laca, {hinge: 'r'});
    portas(2.55, W - D, 2, yb, yt, D, M.laca, {alterna: true});
    bx(W - D, W, yb, yt, D - .02, D, M.laca);
    bancada(0, W, 0, D + .02, yt + .03, q, [.25, 1.05, .1, .47]);
    K.torneira(.65, yt + .03, .06, M.inox, false);
    cooktop(1.4, 2.0, yt + .03, .08, .54, true);
    X.frasco(1.15, yt + .03, .1); X.frasco(1.22, yt + .03, .14);
    K.panela(1.56, yt + .04, .21, '#d8d2c8', .09);
    X.tabua(2.2, yt + .03, .06, .26, .34, 0, .1);
    X.pote(2.75, yt + .03, .2, .045, .1, '#efe9df'); X.pote(2.86, yt + .03, .22, .04, .08, '#efe9df');
    vaso(3.45, yt + .03, .3, {r: .07, h: .12, mat: std({color: '#ebe6dd', roughness: .6}), n: 14, esc: .9});

    // ---------- lavanderia em frente à janela (grupo virado para -x; x local = z do mundo) ----------
    const g = grupo(W, 0, 0, -Math.PI / 2);
    em(g, () => {
      bx(D, 2.06, 0, yb, .05, D - .04, M.pretoFosco);
      caixa(D, 1.43, yb, yt, 0, D, [.45], {lado: M.laca, topo: false});
      portas(D + .02, 1.43, 2, yb, yt, D, M.laca, {alterna: true});
      X.lavaFrontal(1.45, 2.04, D - .02, '#e6e6e8');
      bancada(D, 2.06, 0, D + .02, yt + .03, q, [.86, 1.3, .1, .42]);
      bx(D, 2.06, yt + .03, yt + .13, 0, .015, q);
      torneiraParede(1.08, yt + .3, 0, M.inox);
      X.frasco(1.6, yt + .03, .12); K.cesto(1.85, yt + .03, .2, .22, .13);
    });
    // varal de teto sobre a lavanderia
    for (let i = 0; i < 6; i++) bx(2.85 + i * .15 - .006, 2.85 + i * .15 + .006, H - .36, H - .348, .7, 2.0, M.inox, undefined, .004);
    [.7, 2.0].forEach(z => { bx(2.8, 3.65, H - .37, H - .34, z - .015, z + .015, M.inox); bx(3.2, 3.22, H - .34, H, z - .01, z + .01, M.inox); });

    // ---------- fundo: janela ----------
    janelaLado(W, .9, 1.8, 1.12, 2.15, 'dir', {folhas: 2, luz: 1.1, caixilho: std({color: '#8d8f92', metalness: .6, roughness: .4})});
    bx(W - .08, W, 1.1, 1.12, .88, 1.82, q);

    // ---------- porta de entrada (parede esquerda) ----------
    const gp = grupo(0, 0, .72, Math.PI / 2);
    em(gp, () => {
      bx(-1.08, -1.02, 0, 2.12, 0, .05, M.branco); bx(-.24, -.18, 0, 2.12, 0, .05, M.branco); bx(-1.08, -.18, 2.1, 2.16, 0, .05, M.branco);
      bx(-1.02, -.24, .005, 2.1, 0, .04, std({color: '#f4f2ee', roughness: .5}), gp, .004);
      bx(-.38, -.26, 1.02, 1.05, .04, .1, M.inoxEsc, gp, .006);
    });

    // ---------- lado direito (grupo virado para -z; x local = W - x do mundo) ----------
    const f = grupo(W, 0, P1, Math.PI);
    em(f, () => {
      // armário baixo da lavanderia, no fim
      bx(.02, .8, 0, yb, .05, D - .04, M.pretoFosco);
      caixa(.02, .8, yb, yt, 0, D, [.45], {lado: M.laca, topo: false});
      portas(.02, .8, 2, yb, yt, D, M.laca, {alterna: true});
      bx(.05, .78, 1.6, 1.63, 0, .28, M.madP, f, .004);
      K.cesto(.25, 1.63, .14, .22, .13); X.frasco(.55, 1.63, .12);
      // balcão com aéreos e LED
      bx(.8, 1.74, 0, yb, .05, D - .04, M.pretoFosco);
      caixa(.8, 1.74, yb, yt, 0, D, [.45], {lado: M.laca, topo: false, div: [1.27]});
      [[yb, .36], [.36, .62], [.62, yt]].forEach(([a, b]) => gaveta(.8, 1.27, a, b, D, {semPux: true, prof: .45}));
      porta(1.27, 1.74, yb, yt, D, M.laca, {hinge: 'r'});
      bancada(.02, 1.74, 0, D + .02, yt + .03, q);
      bx(.02, 1.74, yt + .03, 1.55, 0, .012, porc);
      caixa(.8, 1.74, 1.55, 2.28, 0, .35, [1.9], {lado: M.laca, base: M.laca});
      portas(.8, 1.74, 2, 1.55, 2.28, .35, M.laca, {alterna: true});
      bx(.8, 1.74, 2.28, TOP, 0, .35, M.laca);
      led(.82, 1.72, 1.55, .33, 3.5); X.brilho(.82, 1.72, 1.545, .014, .62, .55);
      cafeteira(1.5, yt + .03, .25);
      X.pote(1.05, yt + .03, .2, .04, .11, '#d9b87c'); X.pote(1.15, yt + .03, .2, .035, .08, '#8b5e34');
      // armário alto
      bx(1.74, 2.34, 0, yb, .05, D - .04, M.pretoFosco);
      caixa(1.74, 2.34, yb, TOP, 0, D, [.6, 1.2, 1.8], {lado: M.laca});
      porta(1.74, 2.04, yb, TOP, D, M.laca, {hinge: 'l'}); porta(2.04, 2.34, yb, TOP, D, M.laca, {hinge: 'r'});
      // torre quente
      const t0 = 2.34, t1 = 2.96;
      caixa(t0, t1, yb, TOP, 0, D, [.5, 1.5, 1.86], {lado: M.laca});
      bx(t0, t1, 0, yb, .05, D - .04, M.pretoFosco);
      porta(t0, (t0 + t1) / 2, yb, .9, D, M.laca, {hinge: 'l'}); porta((t0 + t1) / 2, t1, yb, .9, D, M.laca, {hinge: 'r'});
      forno(t0 + .04, t1 - .04, .92, 1.48, D, true);
      microondas(t0 + .05, t1 - .05, 1.52, 1.84, D);
      porta(t0, (t0 + t1) / 2, 1.88, TOP, D, M.laca, {hinge: 'l'}); porta((t0 + t1) / 2, t1, 1.88, TOP, D, M.laca, {hinge: 'r'});
      // geladeira duas portas, logo na entrada
      bx(t1, t1 + .02, 0, TOP, 0, D, M.laca); bx(3.78, 3.8, 0, TOP, 0, D, M.laca);
      geladeira(t1 + .05, 3.75, .02, .72, 1.88);
      caixa(t1 + .02, 3.78, 1.96, TOP, 0, D, [], {lado: M.laca});
      porta(t1 + .02, 3.78, 1.96, TOP, D, M.laca, {basc: true, cima: true});
    });

    // ---------- luz: dois perfis lineares no teto ----------
    X.linear(.05, W - .05, .5, H, 3.2);
    X.linear(.05, W - .05, P1 - .5, H, 2.6);
    X.preench(W / 2, P1 / 2, H, 2.6, 1.6, .9);
  },
};
