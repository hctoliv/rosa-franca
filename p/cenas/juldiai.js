// Cozinha da Juldiai: armários cinza sem puxador, torre quente, lava e seca sob a bancada,
// frontão em mármore claro, nichos em madeira, lavanderia, despensa e balcão de bar para o living.
import {extras} from './comum.js';
const H = 2.6, W = 4.25, P1 = 3.0, P2 = 6.2;
export default {
  laca: '#77736e', lacaRough: .55, madeira: '#b98455', madeiraSw: '#a8774c', madPSegue: true,
  cores: [['Cinza grafite', '#4b4b4e'], ['Fendi', '#b9ab98'], ['Off-white', '#e9e4d9'], ['Verde sálvia', '#7d9a7f'], ['Azul petróleo', '#36586a']],
  piso: 'porcelanato', pisoCor: '#d3cbc1', parede: '#ebe5dd',
  sala: {x0: 0, x1: W, prof: P2, h: H, esq: P2, dir: P2, rodape: false},
  sol: [2.4, 9, 2.6], solAlvo: [2.1, 0, 1.2], solInt: .45, exposicao: .9, hemi: .14, fill: .12, env: .5,
  camCaixas: [[[.5, .3, .95], [3.8, 2.35, 2.25]], [[.4, .3, 2.25], [2.4, 2.0, 3.4]], [[.4, .3, 3.4], [3.85, 2.35, 5.9]]],
  fov: 58, fovV: 74, az: [-Infinity, Infinity], distMax: 3.6, distMin: .5,
  lim: [[.4, .3, .6], [3.9, 2.0, 5.4]],
  vistas: [
    ['Cozinha', [2.25, 1.55, 2.85], [2.15, 1.2, 0]],
    ['Torre e geladeira', [2.1, 1.5, 2.5], [.6, 1.15, .3]],
    ['Bancada', [2.9, 1.6, 1.75], [2.7, 1.0, 0]],
    ['Bar e lavanderia', [1.8, 1.55, .95], [2.5, 1.15, 3.0]],
    ['Do living', [1.0, 1.5, 5.7], [1.9, 1.2, 1.0]],
  ],
  pontos: [
    [1.25, 1.15, .62, 'Torre quente: micro-ondas e forno embutidos na altura dos olhos, gavetões embaixo.', 1],
    [3.15, .5, .62, 'Lava e seca encaixada sob a bancada, com o tampo contínuo por cima.', 2],
    [3.85, 1.72, .2, 'Nichos em madeira com LED: lugar das plantas, potes e livros de receita.', 2],
    [2.6, 1.47, .3, 'Depurador slim embutido entre os aéreos, com fita de LED quente em toda a bancada.', 2],
    [1.6, 1.08, 2.85, 'Balcão de bar em madeira aberto para o living, com duas banquetas.', 3],
    [3.85, 1.3, 2.75, 'Cantinho da lavanderia com prateleiras iluminadas, ao lado da despensa alta.', 3],
  ],
  montar(K) {
    const {M, bx, cil, std, phys, caixa, porta, portas, gaveta, bancada, cooktop, forno, microondas, geladeira, contato, vaso, led, rnd, mesh, THREE, planta, pendente, livrosDeitados, quadro, sofa, tv, tapete, ripado, janelaLado, cortina, grupo, em, paredeLado} = K;
    const X = extras(K);
    const D = .6, yb = .1, yt = .87, TOP = H - .02;

    // ---------- fechamento: teto, parede do bar, living ----------
    X.teto(-.1, W + .1, -.1, P2 + .1, H);
    // parede entre cozinha e living (vista da cozinha) com vão do bar
    const xa0 = 0, xa1 = 2.55;
    X.paredeF(xa1, W, 0, H, P1); X.paredeF(xa0, xa1, 2.1, H, P1);
    K.parede(xa1, W, 0, H, P1 + .12); K.parede(xa0, xa1, 2.1, H, P1 + .12);
    bx(xa0, xa1, 2.1, 2.12, P1, P1 + .12, M.parede); bx(xa1, xa1 + .01, 0, 2.1, P1, P1 + .12, M.parede);
    // tampo de madeira do bar, de parede a parede, sem mureta
    bx(xa0, xa1 + .02, .98, 1.03, P1 - .38, P1 + .16, M.madP, undefined, .006);
    led(xa0 + .02, xa1, .975, P1 - .1, .7);
    X.banqueta(1.15, P1 - .35); X.banqueta(1.95, P1 - .35);
    // vaso de vidro com folhagem no bar
    cil(.055, .2, phys({color: '#ffffff', transparent: true, opacity: .25, roughness: .05, clearcoat: 1, depthWrite: false}), .85, 1.13, P1 - .05, undefined, 24, .07);
    vaso(.85, 1.2, P1 - .05, {r: .04, h: .01, mat: M.vidro, n: 14, esc: 1.3});

    // ---------- porta na parede esquerda, ao lado da geladeira ----------
    const gp = grupo(0, 0, 1.9, Math.PI / 2);
    em(gp, () => {
      bx(0, .06, 0, 2.16, 0, .05, M.branco); bx(.86, .92, 0, 2.16, 0, .05, M.branco); bx(0, .92, 2.1, 2.16, 0, .05, M.branco);
      bx(.06, .86, .005, 2.1, 0, .04, std({color: '#f4f2ee', roughness: .5}), gp, .004);
      bx(.72, .84, 1.02, 1.045, .04, .1, M.inoxEsc, gp, .006); bx(.77, .8, 1.0, 1.07, .04, .05, M.inoxEsc);
      bx(.06, .86, 0, .07, .04, .045, M.branco);
    });
    // ---------- geladeira + torre ----------
    geladeira(.04, .84, .02, .72, 1.86);
    contato(0, .9, .62, .5);
    caixa(0, .9, 1.94, TOP, 0, .62, [], {lado: M.laca});
    porta(0, .9, 1.94, TOP, .62, M.laca, {basc: true, cima: true});
    bx(.88, .9, 0, TOP, 0, .62, M.laca);
    const t0 = .9, t1 = 1.6;
    caixa(t0, t1, yb, TOP, 0, D, [1.4, 1.74], {lado: M.laca});
    bx(t0, t1, 0, yb, .05, D - .04, M.laca);
    gaveta(t0, t1, yb, .48, D, {semPux: true, prof: .5});
    gaveta(t0, t1, .48, .84, D, {semPux: true, prof: .5});
    bx(t0 + .02, t1 - .02, .84, .86, .02, D, M.laca);
    forno(t0 + .04, t1 - .04, .87, 1.39, D, false);
    microondas(t0 + .05, t1 - .05, 1.42, 1.72, D);
    porta(t0, (t0 + t1) / 2, 1.76, TOP, D, M.laca, {hinge: 'l'}); porta((t0 + t1) / 2, t1, 1.76, TOP, D, M.laca, {hinge: 'r'});

    // ---------- bancada ----------
    const b0 = 1.6, b1 = W;
    bx(b0, 2.88, 0, yb, .05, D - .04, M.pretoFosco); bx(3.46, b1, 0, yb, .05, D - .04, M.pretoFosco);
    caixa(b0, 2.88, yb, yt, 0, D, [.45], {lado: M.laca, topo: false, div: [2.43]});
    portas(b0, 2.43, 2, yb, yt, D, M.laca, {alterna: true});
    [[yb, .29], [.29, .48], [.48, .67], [.67, yt]].forEach(([a, b]) => gaveta(2.43, 2.88, a, b, D, {semPux: true, prof: .45}));
    X.lavaFrontal(2.9, 3.44, D - .01);
    bx(3.44, 3.46, yb, yt, 0, D, M.laca);
    caixa(3.46, b1, yb, yt, 0, D, [.45], {lado: M.laca, topo: false});
    portas(3.46, b1 - .03, 2, yb, yt, D, M.laca, {alterna: true});
    const q = phys({color: '#eeebe5', roughness: .28, clearcoat: .45, clearcoatRoughness: .2});
    bancada(b0, b1, 0, D + .03, yt + .035, q, [1.93, 2.3, .1, .46], .035);
    K.torneira(2.11, yt + .035, .05, std({color: '#1d1d1f', roughness: .35, metalness: .4}), true);
    cooktop(2.42, 2.95, yt + .035, .1, .52, true);
    // frontão em mármore claro
    bx(b0, 3.5, yt + .035, 1.52, 0, .012, M.marmBege);
    bx(3.5, b1, yt + .035, 2.3, 0, .012, M.marmBege);

    // ---------- aéreos, depurador, nichos ----------
    const a0 = b0, a1 = 3.5, ay = 1.52;
    caixa(a0, a1, ay, 2.42, 0, .36, [1.98], {lado: M.laca, base: M.laca});
    portas(a0, a1, 6, ay, 2.42, .36, M.laca, {alterna: true});
    bx(a0, W, 2.42, TOP, 0, .36, M.laca);
    bx(2.27, 2.93, ay - .055, ay, .02, .4, M.preto, undefined, .004);
    bx(2.3, 2.9, ay - .05, ay - .045, .4, .402, std({color: '#2a2c33', emissive: '#3a5cff', emissiveIntensity: .15}));
    led(a0 + .02, 2.25, ay, .34, 4); led(2.95, a1 - .02, ay, .34, 3);
    X.brilho(a0 + .02, a1 - .02, ay - .005, .014, .62, .55);
    X.brilho(a1 + .02, W - .02, 1.655, .014, .5, .4); X.brilho(a1 + .02, W - .02, 1.975, .014, .3, .35);
    // prateleiras de madeira
    [1.66, 1.98].forEach(y => { bx(a1, W, y, y + .035, 0, .3, M.madP, undefined, .004); led(a1 + .03, W - .03, y, .26, 2.2); });
    livrosDeitados(3.72, 2.015, .15, 3);
    X.pote(3.6, 1.695, .14, .04, .15, '#c9a46a'); X.pote(3.72, 1.695, .14, .04, .12, '#8b5e34');
    planta(4.0, .14, .45, 2.015); pendente(4.02, 1.63, .1, 9);
    // decoração da bancada
    X.tabua(3.95, yt + .035, .06, .22, .36, 0, .1); X.tabua(4.1, yt + .035, .1, .18, .28, .2, .06);
    vaso(3.7, yt + .035, .25, {r: .06, h: .1, mat: std({color: '#c9b49a', roughness: .8}), n: 12, esc: .8});
    cil(.04, .1, std({color: '#ece6dc', roughness: .5}), 3.3, yt + .085, .12, undefined, 20);
    for (let i = 0; i < 4; i++) cil(.007, .22, M.madP, 3.3 + rnd(-.02, .02), yt + .17, .12 + rnd(-.02, .02), undefined, 8);
    X.frasco(1.78, yt + .035, .1);
    K.panela(2.55, yt + .04, .21, '#2b2b2d', .09);

    // ---------- parede do bar: despensa alta + lavanderia ----------
    const g = grupo(W, 0, P1, Math.PI);
    em(g, () => {
      // lavanderia (x local 0..0.8)
      X.lavaTopo(.06, .7, 0, .62);
      [1.35, 1.72].forEach(y => { bx(0, .8, y, y + .03, 0, .28, M.madP, g, .004); led(.03, .77, y, .24, .4); });
      X.frasco(.25, 1.75, .12); X.frasco(.36, 1.75, .12);
      K.cesto(.6, 1.38, .14, .26, .14);
      planta(.15, .14, .42, 1.38); pendente(.15, 1.35, .1, 7);
      X.brilho(.02, .78, 1.345, .002, .42, .35); X.brilho(.02, .78, 1.715, .002, .35, .3);
      // despensa alta
      caixa(.8, 1.66, 0, TOP, 0, .6, [.5, 1.0, 1.5, 2.0], {lado: M.laca});
      portas(.8, 1.66, 2, .02, TOP, .6, M.laca, {alterna: true});
    });

    // ---------- living ----------
    // painel ripado com TV na parede do fundo do living
    const gl = grupo(W, 0, P2, Math.PI);
    em(gl, () => {
      ripado(.6, 3.4, 0, H, 0, M.madP, .03, .015, .025);
      K.tv(2.0, 1.15, .07, 1.3);
      bx(.9, 3.1, .3, .62, .03, .45, M.laca, gl, .006);
      led(.6, 3.4, H - .02, .1, 1.2); X.brilho(.6, 3.4, H - .01, .03, 1.1, .35);
    });
    sofa(2.25, 4.15, 2.1, {cor: '#cfc6ba', alm: '#9a8a77', d: .92});
    tapete(2.25, 4.9, 0, '#bdb3a6', [2.4, 1.7]);
    janelaLado(0, 3.7, 5.4, .9, 2.25, 'esq', {folhas: 2, luz: 1.6, caixilho: std({color: '#2b2b2d', roughness: .5})});
    const gc = grupo(.02, 0, 4.55, Math.PI / 2); em(gc, () => { cortina(-1.25, -.82, .1, 2.5, '#e6ddd0'); cortina(.82, 1.25, .1, 2.5, '#e6ddd0'); });
    quadro(W - .02, 1.5, 4.6, .8, .55, K.artes.abstrata, {ry: -Math.PI / 2});
    planta(3.9, 5.85, .9);

    // ---------- luz ----------
    [[1.2, 1.6], [2.1, 1.6], [3.0, 1.6], [1.2, 2.4], [3.0, 2.4], [1.2, 4.2], [2.6, 4.2], [1.2, 5.4], [2.6, 5.4]].forEach(([x, z]) => X.spot(x, z, H));
    X.preench(2.1, 1.6, H, 2.6, 1.6, 1.1);
    X.preench(2.1, 4.6, H, 2.6, 2.0, .8);
  },
};
