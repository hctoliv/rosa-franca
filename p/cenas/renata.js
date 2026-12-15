// Cozinha da Renata: L em off-white sem puxadores, parede da pia toda em porcelanato bege em placas,
// lavanderia sob a janela, e na parede da frente a torre quente, geladeira embutida e cantinho do café.
import {extras} from './comum.js';
const H = 2.65, W = 3.8, P1 = 3.4;
export default {
  laca: '#e3ddd3', lacaRough: .5, semMadeira: true,
  cores: [['Fendi', '#b9ab98'], ['Cinza', '#8a8681'], ['Verde sálvia', '#7d9a7f'], ['Azul petróleo', '#36586a'], ['Terracota', '#b56d4f']],
  piso: 'porcelanato', pisoCor: '#d8cbbd', parede: '#ece5db',
  sala: {x0: 0, x1: W, prof: P1, h: H, esq: P1, dir: P1, rodape: false, fundo: false},
  sol: [1.9, 9, 2.2], solAlvo: [1.9, 0, 1.2], solInt: .45, exposicao: .9, hemi: .14, fill: .12, env: .5,
  camCaixas: [[[.5, .3, .95], [2.9, 2.4, 2.5]]],
  fov: 58, fovV: 74, az: [-Infinity, Infinity], distMax: 3.4, distMin: .5,
  lim: [[.5, .3, .6], [3.3, 2.0, 2.8]],
  vistas: [
    ['Cozinha', [1.75, 1.6, 2.5], [2.0, 1.1, 0]],
    ['Pia e cooktop', [1.6, 1.55, 1.75], [1.5, 1.0, 0]],
    ['Lavanderia', [1.4, 1.55, 2.1], [3.8, 1.2, 1.1]],
    ['Torre e café', [2.0, 1.6, .95], [1.9, 1.2, 3.4]],
  ],
  pontos: [
    [1.9, 1.7, .03, 'Parede da pia inteira em porcelanato de placas grandes: sem aéreos, a cozinha fica mais leve.', 1],
    [3.5, .5, 1.75, 'Lava e seca encaixada sob a bancada, ao lado do tanque e embaixo da janela.', 2],
    [2.2, 2.6, .45, 'Perfil de LED linear embutido no teto, acompanhando a bancada.', 0],
    [3.25, 1.2, 2.82, 'Torre quente com micro-ondas e forno na altura dos olhos.', 3],
    [.9, 1.15, 2.85, 'Cantinho do café com aéreos e fita de LED, e a base suspensa para facilitar a limpeza.', 3],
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
    // ---------- bancada em L ----------
    const c1 = W - .62;
    bx(0, c1, 0, yb, .05, D - .04, M.pretoFosco);
    caixa(0, c1, yb, yt, 0, D, [.45], {lado: M.laca, topo: false, div: [.6, 1.5, 2.4]});
    [[yb, .29], [.29, .48], [.48, .67], [.67, yt]].forEach(([a, b]) => gaveta(.02, .6, a, b, D, {semPux: true, prof: .45}));
    portas(.6, 1.5, 2, yb, yt, D, M.laca, {alterna: true});
    portas(1.5, 2.4, 2, yb, yt, D, M.laca, {alterna: true});
    portas(2.4, c1, 2, yb, yt, D, M.laca, {alterna: true});
    bx(c1, W, yb, yt, D - .02, D, M.laca);
    bancada(0, W, 0, D + .02, yt + .03, q, [.82, 1.38, .1, .46]);
    K.torneira(1.1, yt + .03, .06, M.inox, false);
    cooktop(1.7, 2.45, yt + .03, .08, .54, true);
    // retorno na parede da janela (grupo virado para -x)
    const g = grupo(W, 0, 0, -Math.PI / 2);
    em(g, () => {
      // x local = profundidade ao longo da parede direita (z do mundo)
      bx(D, 2.2, 0, yb, .05, D - .04, M.pretoFosco);
      caixa(D, 1.5, yb, yt, 0, D, [.45], {lado: M.laca, topo: false, div: [1.05]});
      porta(D + .02, 1.05, yb, yt, D, M.laca, {hinge: 'l'});
      porta(1.05, 1.5, yb, yt, D, M.laca, {hinge: 'r'});
      X.lavaFrontal(1.53, 2.12, D - .02, '#6a6c70');
      bx(2.14, 2.17, 0, yt, 0, D, M.laca);
      bancada(D, 2.17, 0, D + .02, yt + .03, q, [.82, 1.25, .1, .42]);
      bx(D, 2.17, yt + .03, yt + .13, 0, .015, q);
      torneiraParede(1.03, yt + .3, .0, M.inox);
      X.frasco(.75, yt + .03, .12);
      planta(1.95, .15, .38, yt + .03);
    });
    janelaLado(W, .95, 2.05, 1.12, 2.15, 'dir', {folhas: 2, luz: 1.1, caixilho: std({color: '#8d8f92', metalness: .6, roughness: .4})});
    bx(W - .08, W, 1.1, 1.12, .93, 2.07, q);
    bx(W - .01, W, 1.25, 1.33, .55, .6, std({color: '#f6f4ef', roughness: .4}));

    // decoração da bancada
    X.frasco(.42, yt + .03, .1); X.frasco(.52, yt + .03, .12);
    bx(.35, .6, yt + .03, yt + .045, .04, .2, M.madP, undefined, .004);
    vaso(.25, yt + .03, .32, {r: .07, h: .12, mat: std({color: '#ebe6dd', roughness: .6}), n: 14, esc: .9});
    X.tabua(2.75, yt + .03, .06, .26, .34, 0, .1); X.tabua(2.92, yt + .03, .1, .2, .26, .15, .06);
    X.pote(3.05, yt + .03, .2, .045, .1, '#efe9df'); X.pote(3.16, yt + .03, .22, .04, .08, '#efe9df');
    K.panela(2.06, yt + .04, .21, '#d8d2c8', .09);

    // ---------- parede da frente: torre, geladeira e café (grupo virado para -z) ----------
    const f = grupo(W, 0, P1, Math.PI);
    em(f, () => {
      // x local 0 = canto direito (x mundo = W). Porta de entrada perto do canto.
      bx(.1, .16, 0, 2.15, 0, .06, M.branco); bx(.9, .96, 0, 2.15, 0, .06, M.branco); bx(.1, .96, 2.1, 2.16, 0, .06, M.branco);
      bx(.16, .9, .005, 2.1, 0, .04, std({color: '#f3f1ec', roughness: .5}), f, .004);
      cil(.008, .12, M.inox, .82, 1.05, .07, f, 12).rotation.z = Math.PI / 2;
      const t0 = 1.05, t1 = 1.67;
      caixa(t0, t1, yb, TOP, 0, D, [.5, 1.5, 1.86], {lado: M.laca});
      bx(t0, t1, 0, yb, .05, D - .04, M.pretoFosco);
      porta(t0, (t0 + t1) / 2, yb, .9, D, M.laca, {hinge: 'l'}); porta((t0 + t1) / 2, t1, yb, .9, D, M.laca, {hinge: 'r'});
      forno(t0 + .04, t1 - .04, .92, 1.48, D, true);
      microondas(t0 + .05, t1 - .05, 1.52, 1.84, D);
      porta(t0, (t0 + t1) / 2, 1.88, TOP, D, M.laca, {hinge: 'l'}); porta((t0 + t1) / 2, t1, 1.88, TOP, D, M.laca, {hinge: 'r'});
      // geladeira embutida
      bx(t1, t1 + .02, 0, TOP, 0, D, M.laca); bx(2.55, 2.57, 0, TOP, 0, D, M.laca);
      geladeira(t1 + .05, 2.52, .02, .72, 1.88);
      caixa(t1 + .02, 2.55, 1.96, TOP, 0, D, [], {lado: M.laca});
      porta(t1 + .02, 2.55, 1.96, TOP, D, M.laca, {basc: true, cima: true});
      // cantinho do café: base suspensa, aéreos, LED
      const k0 = 2.57, k1 = W - .02;
      caixa(k0, k1, .22, yt, 0, D, [.55], {lado: M.laca, topo: false});
      portas(k0, k1, 4, .22, yt, D, M.laca, {alterna: true});
      bancada(k0, k1 + .02, 0, D + .02, yt + .03, q);
      bx(k0, k1 + .02, yt + .03, 1.55, 0, .012, porc);
      caixa(k0, k1, 1.55, 2.28, 0, .35, [1.9], {lado: M.laca, base: M.laca});
      portas(k0, k1, 4, 1.55, 2.28, .35, M.laca, {alterna: true});
      bx(k0, k1, 2.28, TOP, 0, .35, M.laca);
      led(k0 + .02, k1 - .02, 1.55, .33, 3.5); X.brilho(k0 + .02, k1 - .02, 1.545, .014, .62, .55);
      cafeteira(3.48, yt + .03, .25);
      X.tabua(3.1, yt + .03, .06, .26, .3, 0, .1);
      bx(2.95, 3.35, yt + .03, yt + .045, .15, .35, M.madP, f, .004);
      X.pote(3.05, yt + .045, .25, .04, .11, '#d9b87c'); X.pote(3.16, yt + .045, .25, .035, .08, '#8b5e34');
      vaso(2.78, yt + .03, .25, {r: .07, h: .11, mat: std({color: '#d7cfc2', roughness: .6}), n: 12, esc: .9});
      pendente(2.78, yt + .2, .25, 6);
    });

    // parede esquerda: quadro
    quadro(.02, 1.55, 1.9, .55, .75, K.artes.abstrata, {ry: Math.PI / 2});

    // ---------- luz: dois perfis lineares no teto ----------
    X.linear(.05, W - .05, .5, H, 3.2);
    X.linear(.05, W - .05, P1 - .5, H, 2.6);
    X.preench(W / 2, P1 / 2, H, 2.6, 1.6, .9);
  },
};
