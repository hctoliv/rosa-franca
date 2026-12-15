// Cozinha da Eunice: linear em fendi sem puxadores, aéreos até o teto, nicho do micro-ondas,
// forno sob a bancada, lava e seca, frontão em porcelanato marmorizado e cristaleira com LED ao lado da geladeira.
import {extras} from './comum.js';
const H = 2.6, W = 4.55, P1 = 3.3, OX = .9;
export default {
  laca: '#cbbba8', lacaRough: .5, madeira: '#d4a978', madeiraSw: '#c49a69', madPSegue: true,
  cores: [['Off-white', '#e9e4d9'], ['Cinza', '#8a8681'], ['Verde sálvia', '#7d9a7f'], ['Azul petróleo', '#36586a'], ['Terracota', '#b56d4f']],
  piso: 'porcelanato', pisoCor: '#d9d0c6', parede: '#ede7df',
  sala: {x0: 0, x1: W, prof: P1, h: H, esq: P1, dir: P1, rodape: false, fundo: false},
  sol: [1.8, 9, 2.2], solAlvo: [1.8, 0, 1.2], solInt: .45, exposicao: .9, hemi: .14, fill: .12, env: .5,
  camCaixas: [[[.45, .3, .95], [4.15, 2.4, 3.05]]],
  fov: 58, fovV: 74, az: [-Infinity, Infinity], distMax: 3.4, distMin: .5,
  lim: [[.5, .3, .6], [4.1, 2.0, 2.8]],
  vistas: [
    ['Cozinha', [2.0, 1.6, 3.05], [2.1, 1.15, 0]],
    ['Bancada', [2.9, 1.55, 1.7], [2.9, 1.05, 0]],
    ['Cristaleira', [.85, 1.35, 3.0], [.45, 1.3, 0]],
    ['Mesa e janela', [1.3, 1.55, 1.3], [3.9, 1.0, 2.4]],
  ],
  pontos: [
    [.45, 2.0, .38, 'Cristaleira suspensa, na mesma altura dos aéreos, com portas de vidro em perfil fino, prateleiras de vidro e LED. 90 cm de largura e 36 de profundidade.', 2],
    [.45, 1.12, .38, 'Nicho livre de 35 cm em madeira, com LED, para o arranjo ou o que você quiser expor.', 2],
    [4.1, 1.75, .45, 'Nicho do micro-ondas embaixo do aéreo, ao lado do depurador.', 1],
    [3.45, .5, .64, 'Forno embutido sob a bancada e lava e seca encaixada no fim da linha.', 1],
    [2.4, 1.6, .3, 'Fita de LED quente sob os aéreos iluminando o frontão marmorizado.', 0],
  ],
  montar(K) {
    const {M, bx, cil, std, phys, caixa, porta, portas, gaveta, bancada, cooktop, forno, microondas, geladeira, contato, vaso, led, ledV, rnd, mesh, THREE, planta, pendente, quadro, grupo, em, janelaLado, copos, cadeira, sombraRed} = K;
    const X = extras(K);
    const D = .6, yb = .1, yt = .87, TOP = H - .02;
    const q = phys({color: '#eee9e1', roughness: .28, clearcoat: .45, clearcoatRoughness: .2});
    const porc = M.marmBege.clone(); porc.color.set('#e8d5bf'); porc.roughness = .16; K.TILE.set(porc, [1.2, 2.4]);

    X.teto(-.1, W + .1, -.1, P1 + .1, H);
    X.paredeF(0, W, 0, H, P1);
    K.parede(0, W, 0, H, 0);

    // ---------- linha da cozinha (deslocada para a cristaleira caber ao lado da geladeira) ----------
    const lin = grupo(OX, 0, 0, 0);
    em(lin, () => {
    // ---------- geladeira ----------
    geladeira(.05, .82, .02, .72, 1.86);
    contato(0, .9, .62, .5);
    caixa(0, .9, 1.95, TOP, 0, D, [], {lado: M.laca});
    portas(0, .9, 2, 1.95, TOP, D, M.laca, {alterna: true});
    bx(.88, .9, 0, TOP, 0, D, M.laca);

    // ---------- base ----------
    const b0 = .9, b1 = W - OX;
    bx(b0, 2.95, 0, yb, .05, D - .04, M.pretoFosco);
    caixa(b0, 2.95, yb, yt, 0, D, [.45], {lado: M.laca, topo: false, div: [1.58, 2.16]});
    portas(b0, 1.58, 2, yb, yt, D, M.laca, {alterna: true});
    [[yb, .29], [.29, .48], [.48, .67], [.67, yt]].forEach(([a, b]) => gaveta(1.58, 2.16, a, b, D, {semPux: true, prof: .45}));
    bx(2.16, 2.95, yb, .16, D - .02, D, M.laca);
    forno(2.2, 2.91, .17, .8, D, true);
    bx(2.16, 2.95, .8, yt, D - .02, D, M.laca);
    X.lavaFrontal(2.98, 3.56, D - .01, '#6a6c70');
    bancada(b0, b1, 0, D + .03, yt + .035, q, [1.15, 1.68, .1, .46], .035);
    K.torneira(1.42, yt + .035, .06, M.inox, true);
    cooktop(2.24, 2.86, yt + .035, .1, .52, false);
    bx(b0, b1, yt + .035, 1.55, 0, .012, porc);

    // ---------- aéreos ----------
    caixa(b0, 2.2, 1.55, TOP, 0, .36, [1.95], {lado: M.laca, base: M.laca});
    portas(b0, 2.2, 4, 1.55, TOP, .36, M.laca, {alterna: true});
    caixa(2.2, 2.88, 1.63, TOP, 0, .36, [2.05], {lado: M.laca, base: M.laca});
    portas(2.2, 2.88, 2, 1.63, TOP, .36, M.laca, {alterna: true});
    bx(2.2, 2.88, 1.56, 1.63, .02, .4, M.inox, undefined, .004);
    bx(2.24, 2.84, 1.555, 1.56, .05, .38, M.inoxEsc);
    caixa(2.88, b1, 1.55, 1.98, 0, .36, [], {lado: M.laca, base: M.laca, topo: true});
    microondas(2.95, 3.5, 1.58, 1.92, .34);
    caixa(2.88, b1, 1.98, TOP, 0, .36, [], {lado: M.laca, base: M.laca});
    portas(2.88, b1, 2, 1.98, TOP, .36, M.laca, {alterna: true});
    led(b0 + .02, 2.18, 1.55, .34, 4); led(2.9, b1 - .02, 1.55, .34, 2.4);
    X.brilho(b0 + .02, b1 - .02, 1.545, .014, .64, .55);

    // decoração
    X.frasco(1.0, yt + .035, .1);
    cil(.05, .18, phys({color: '#ffffff', transparent: true, opacity: .25, roughness: .05, clearcoat: 1, depthWrite: false}), 1.95, yt + .125, .2, undefined, 24, .06);
    for (let i = 0; i < 9; i++) cil(.003, .3, M.verde2, 1.95 + rnd(-.04, .04), yt + .3, .2 + rnd(-.03, .03), undefined, 6).rotation.z = rnd(-.4, .4);
    vaso(1.95, yt + .3, .2, {r: .05, h: .01, mat: M.vidro, n: 18, esc: .7});
    X.tabua(2.35, yt + .035, .06, .22, .34, 0, .1);
    X.pote(2.55, yt + .035, .14, .045, .14, '#efe6d6'); X.pote(2.68, yt + .035, .14, .045, .14, '#d9a54c');

    });

    // ---------- cristaleira na parede do fundo, ao lado da geladeira: do piso até a linha dos aéreos ----------
    const madLuz = M.madP.clone(); madLuz.emissive = new THREE.Color('#ffa64d'); madLuz.emissiveIntensity = .22;
    const cr = grupo(0, 0, 0, 0);
    const b0c = .18, n0 = .9, n1 = 1.25, cTop = TOP;
    em(cr, () => {
      const c0 = 0, c1 = .9, d = .36;
      // armário inferior com portas lisas bege
      // suspenso do chão
      caixa(c0, c1, b0c, n0, 0, d, [.52], {lado: M.madP, base: M.madP});
      portas(c0 + .018, c1 - .018, 2, b0c, n0, d, M.laca, {alterna: true});
      K.contato(c0, c1, d, .25);
      // nicho livre menor (35 cm) em madeira com LED
      caixa(c0, c1, n0, n1, 0, d, [], {lado: M.madP, base: M.madP, topo: true, topoMat: M.madP, fundoMat: madLuz});
      led(c0 + .03, c1 - .03, n1 - .02, d - .05, 0);
      ledV(c0 + .025, n0 + .02, n1 - .02, d - .04); ledV(c1 - .025, n0 + .02, n1 - .02, d - .04);
      const vs = mesh(new THREE.SphereGeometry(.08, 32, 20), std({color: '#cfd2d4', metalness: 1, roughness: .18}));
      vs.scale.y = .85; vs.position.set(.45, n0 + .085, .18);
      vaso(.45, n0 + .11, .18, {r: .03, h: .03, mat: M.verde2, n: 14, esc: .95, flores: '#f6f1e4'});
      // cristaleira com portas de vidro e prateleiras de vidro, até o topo dos aéreos
      caixa(c0, c1, n1, cTop, 0, d, [], {lado: M.madP, base: M.madP, topoMat: M.madP, fundoMat: madLuz});
      const vidro = phys({color: '#e9f1ef', transparent: true, opacity: .22, roughness: .03, clearcoat: 1, depthWrite: false});
      const pr = [1.51, 1.775, 2.04, 2.305];
      pr.forEach(y => { bx(c0 + .02, c1 - .02, y, y + .008, .02, d - .03, vidro); led(c0 + .03, c1 - .03, y, d - .06, 0); });
      led(c0 + .03, c1 - .03, cTop - .02, d - .06, 0);
      ledV(c0 + .025, n1 + .02, cTop - .02, d - .04); ledV(c1 - .025, n1 + .02, cTop - .02, d - .04);
      portas(c0, c1, 2, n1, cTop, d, M.inox, {alterna: true, vidro: true});
      // taças, bomboniere, copos e licoreira
      const cristal = phys({color: '#ffffff', transparent: true, opacity: .35, roughness: .02, clearcoat: 1, depthWrite: false});
      const taca = (x, y, z) => mesh(new THREE.LatheGeometry([[0, 0], [.035, 0], [.004, .006], [.004, .1], [.03, .12], [.038, .17], [.036, .19]].map(p => new THREE.Vector2(p[0], p[1])), 20), cristal).position.set(x, y, z);
      [.12, .22, .32].forEach(x => taca(x, n1 + .018, .17));
      [.12, .22, .32].forEach(x => taca(x, pr[2] + .008, .17));
      mesh(new THREE.LatheGeometry([[0, 0], [.04, 0], [.08, .04], [.085, .07], [.06, .1], [.02, .12], [.025, .15], [0, .16]].map(p => new THREE.Vector2(p[0], p[1])), 24), cristal).position.set(.22, pr[0] + .008, .17);
      copos(.56, pr[1] + .008, .17, 4);
      mesh(new THREE.LatheGeometry([[0, 0], [.06, 0], [.07, .06], [.06, .12], [.02, .15], [.02, .19], [.03, .2], [0, .22]].map(p => new THREE.Vector2(p[0], p[1])), 24), cristal).position.set(.68, n1 + .018, .17);
      copos(.12, pr[1] + .008, .17, 3);
      planta(.68, .17, .3, pr[2] + .008); pendente(.68, pr[2], .18, 7);
      K.livros(.2, pr[3] + .008, .17, 8, {h: .2});
    });
    // porta de passagem na parede esquerda
    const gp = grupo(0, 0, 1.75, Math.PI / 2);
    em(gp, () => {
      bx(-1.08, -1.02, 0, 2.12, 0, .05, M.branco); bx(-.24, -.18, 0, 2.12, 0, .05, M.branco); bx(-1.08, -.18, 2.1, 2.16, 0, .05, M.branco);
      bx(-1.02, -.24, .005, 2.1, 0, .04, std({color: '#f4f2ee', roughness: .5}), gp, .004);
      bx(-.38, -.26, 1.02, 1.05, .04, .1, M.inoxEsc, gp, .006);
    });
    // luzes da cristaleira e do nicho
    [[1.23, 2.0], [2.56, 2.6]].forEach(([y, i]) => { const l = new THREE.RectAreaLight('#ffc27a', i, .86, .3); l.position.set(.45, y, .2); l.rotation.x = -Math.PI / 2; K.scene.add(l); });

    // ---------- janela, mesa de apoio ----------
    janelaLado(W, 1.25, 2.35, 1.05, 2.2, 'dir', {folhas: 2, luz: 1.1, caixilho: std({color: '#8d8f92', metalness: .6, roughness: .4})});
    bx(W - .07, W, 1.03, 1.05, 1.23, 2.37, q);
    planta(W - .1, 1.45, .3, 1.05);
    const tx = 3.65, tz = 2.6;
    cil(.42, .03, M.madP, tx, .74, tz, undefined, 48);
    cil(.04, .7, M.pretoFosco, tx, .37, tz, undefined, 16);
    cil(.22, .02, M.pretoFosco, tx, .01, tz, undefined, 32);
    sombraRed(tx, tz, .55);
    cadeira(tx - .55, tz, Math.PI / 2); cadeira(tx, tz - .58, 0);
    vaso(tx, .755, tz, {r: .06, h: .1, mat: std({color: '#ebe6dd', roughness: .6}), n: 10, esc: .8, flores: '#f2e6d0'});
    // pendente sobre a mesa
    cil(.004, .6, M.pretoFosco, tx, H - .3, tz, undefined, 6);
    const cup = mesh(new THREE.SphereGeometry(.18, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), std({color: '#1f1f21', roughness: .45, side: THREE.DoubleSide}));
    cup.position.set(tx, H - .78, tz);
    cil(.05, .01, new THREE.MeshBasicMaterial({color: '#fff1d6'}), tx, H - .785, tz, undefined, 20);
    const pl = new THREE.PointLight('#ffd49a', .8, 2.2, 2); pl.position.set(tx, H - .85, tz); K.scene.add(pl);
    quadro(2.3, 1.5, P1 - .02, .7, .5, K.artes.abstrata, {ry: Math.PI});

    // ---------- teto ----------
    [[.6, 1.0], [1.9, 1.2], [2.8, 1.2], [3.7, 1.2], [1.3, 2.5], [3.9, 2.9]].forEach(([x, z]) => X.spot(x, z, H));
    X.preench(2.3, 1.4, H, 3.2, 1.4, 1.0);
  },
};
