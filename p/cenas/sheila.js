// Cozinha e área de serviço da Sheila (corredor de 1,60 x 3,80 m da planta, final 06):
// base em laca rosé com portas e gavetas almofadadas e puxadores pretos, aéreos em madeira clara
// com portas de vidro canelado, revestimento geométrico, lava-louças, tanque e porta de vidro para a varanda.
// Do outro lado do vão, o jantar.
import {extras} from './comum.js';
const H = 2.6, W = 3.8, C = 1.6, P2 = 5.85;
export default {
  laca: '#c49a94', lacaRough: .55, madeira: '#e9ddcc', madeiraSw: '#d9cbb8', madPSegue: true,
  cores: [['Off-white', '#e9e4d9'], ['Verde sálvia', '#7d9a7f'], ['Azul petróleo', '#36586a'], ['Grafite', '#4b4b4e'], ['Terracota', '#b56d4f']],
  rotuloCor: 'Cor das portas de baixo', rotuloMad: 'Madeira dos aéreos',
  piso: 'porcelanato', pisoCor: '#e3ddd5', parede: '#eee9e2',
  sala: {x0: 0, x1: W, prof: P2, h: H, esq: P2, dir: P2, rodape: false, fundo: false},
  sol: [1.9, 9, 2.0], solAlvo: [1.9, 0, 1.5], solInt: .45, exposicao: .9, hemi: .14, fill: .12, env: .5,
  camCaixas: [[[.3, .3, .92], [3.5, 2.4, 5.55]]],
  fov: 62, fovV: 76, az: [-Infinity, Infinity], distMax: 3.6, distMin: .5,
  lim: [[.4, .3, .3], [3.6, 2.0, 4.5]],
  vistas: [
    ['Cozinha', [3.1, 1.7, 2.9], [1.5, 1.0, .2]],
    ['Bancada', [1.7, 1.6, 1.4], [1.7, 1.0, 0]],
    ['Da entrada', [.5, 1.6, 1.5], [2.7, 1.0, .3]],
    ['Lavanderia', [1.3, 1.55, 1.35], [3.8, 1.0, .6]],
    ['Jantar', [3.2, 1.6, 2.2], [.8, 1.0, 4.4]],
  ],
  pontos: [
    [1.2, .55, .64, 'Gavetões e portas almofadadas em laca rosé, com puxadores pretos longos.', 1],
    [1.5, 2.0, .38, 'Aéreos em madeira clara com portas de vidro canelado: mostram a louça sem expor tudo. Sobre a coifa, módulo fechado almofadado.', 1],
    [2.0, .45, .64, 'Lava-louças embutida sob a bancada, ao lado da cuba.', 1],
    [1.6, 1.2, .02, 'Revestimento geométrico preto e branco com fita de LED quente embaixo dos aéreos.', 1],
    [3.55, 1.0, .3, 'Área de serviço no fim do corredor, com tanque e lavadora junto da porta da varanda.', 3],
  ],
  montar(K) {
    const {M, bx, cil, std, phys, caixa, porta, portas, gaveta, bancada, cooktop, geladeira, contato, vaso, led, rnd, mesh, THREE, planta, pendente, quadro, grupo, em, janelaLado, cadeira, tapete, sombraRed, torneiraParede, tela} = K;
    const X = extras(K);
    const D = .6, yb = .1, yt = .87, TOP = H - .02;
    const q = phys({color: '#f1eee8', roughness: .28, clearcoat: .45, clearcoatRoughness: .2});

    // ---------- fechamento ----------
    X.teto(-.1, W + .1, -.1, P2 + .1, H);
    K.parede(0, W, 0, H, 0);
    X.paredeF(0, W, 0, H, P2);

    // revestimento geométrico (branco com losangos pretos)
    const tAz = new THREE.CanvasTexture(tela(256, 256, (g, w, h) => {
      g.fillStyle = '#f3f1ec'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(0,0,0,${rnd(.005, .03)})`; g.fillRect(rnd(0, w), rnd(0, h), 2, 2); }
      g.fillStyle = '#1f1f22';
      const s = w / 2, r = s * .2;
      for (let a = 0; a <= 2; a++) for (let b = 0; b <= 2; b++) { const cx = a * s, cy = b * s; g.beginPath(); g.moveTo(cx, cy - r); g.lineTo(cx + r, cy); g.lineTo(cx, cy + r); g.lineTo(cx - r, cy); g.closePath(); g.fill(); }
      g.strokeStyle = '#d2cec6'; g.lineWidth = 2; for (let k = 0; k <= 2; k++) { g.beginPath(); g.moveTo(k * s, 0); g.lineTo(k * s, h); g.stroke(); g.beginPath(); g.moveTo(0, k * s); g.lineTo(w, k * s); g.stroke(); }
    }));
    tAz.colorSpace = THREE.SRGBColorSpace; tAz.wrapS = tAz.wrapT = THREE.RepeatWrapping;
    const azulejo = phys({map: tAz, roughness: .25, clearcoat: .5, clearcoatRoughness: .15});
    K.TILE.set(azulejo, [.4, .4]);

    // ---------- geladeira na entrada do corredor ----------
    geladeira(.06, .78, .02, .72, 1.86);
    contato(0, .82, .62, .4);
    caixa(0, .82, 1.95, TOP, 0, D, [], {lado: M.mad});
    portas(0, .82, 2, 1.95, TOP, D, M.mad, {alterna: true, shaker: true, moldura: .07});
    bx(.8, .82, 0, TOP, 0, D, M.mad);

    // ---------- base rosé almofadada ----------
    const b0 = .82, b1 = 3.25;
    const pux = (g, x0, x1, y) => { bx(x0, x1, y - .008, y + .008, .045, .056, M.pretoFosco, g, .004); [x0 + .01, x1 - .01].forEach(x => bx(x - .006, x + .006, y - .006, y + .006, .02, .046, M.pretoFosco, g)); };
    const almofada = (g, x0, x1, y0, y1) => { const f = .055; [[x0, x0 + f, y0, y1], [x1 - f, x1, y0, y1], [x0 + f, x1 - f, y0, y0 + f], [x0 + f, x1 - f, y1 - f, y1]].forEach(r => bx(r[0], r[1], r[2], r[3], .018, .03, M.laca, g, .003)); bx(x0 + f + .012, x1 - f - .012, y0 + f + .012, y1 - f - .012, .018, .022, M.laca, g, .006); };
    const gav = (x0, x1, y0, y1) => { const g = gaveta(x0, x1, y0, y1, D, {semPux: true, prof: .45}); almofada(g, x0 + .004, x1 - .004, y0 + .004, y1 - .004); pux(g, x0 + (x1 - x0) * .25, x1 - (x1 - x0) * .25, y1 - .07); return g; };
    bx(b0, b1, 0, yb, .05, D - .04, M.laca);
    caixa(b0, b1, yb, yt, 0, D, [.45], {lado: M.laca, topo: false, div: [1.62, 2.22, 2.68]});
    // cuba: dois gavetões
    gav(b0 + .002, 1.62, yb, .46); gav(b0 + .002, 1.62, .46, yt);
    // lava-louças preta
    bx(1.63, 2.21, yb + .02, yt - .01, D - .02, D + .01, M.preto, undefined, .004);
    bx(1.66, 2.18, yt - .09, yt - .03, D + .01, D + .013, std({color: '#2c2d30', roughness: .3}));
    bx(1.75, 2.09, yt - .14, yt - .125, D + .01, D + .03, M.pretoFosco, undefined, .004);
    // gaveteiro do cooktop
    gav(2.22, 2.68, yb, .36); gav(2.22, 2.68, .36, .62); gav(2.22, 2.68, .62, yt);
    // lavadora sob a bancada, ao lado do tanque
    X.lavaFrontal(2.7, 3.24, D - .01, '#d9d9db');
    const q2 = q;
    bancada(b0, b1, 0, D + .03, yt + .035, q2, [.9, 1.6, .1, .5], .035, .004, {mat: M.inox, dupla: .55});
    bx(b0, b1, yt + .035, yt + .075, 0, .015, q2);
    K.torneira(1.25, yt + .035, .06, std({color: '#1d1d1f', roughness: .35, metalness: .4}), false);
    cooktop(2.12, 2.7, yt + .035, .08, .54, true);
    // revestimento até os aéreos
    bx(b0, W, yt + .075, 1.72, 0, .008, azulejo);

    // ---------- tanque no fim do corredor ----------
    const tq = std({color: '#f4f3ef', roughness: .35});
    bx(3.28, 3.78, 0, .1, .05, .55, M.pretoFosco);
    caixa(3.28, 3.78, .1, .78, 0, .58, [], {lado: M.laca, topo: false});
    porta(3.29, 3.77, .1, .78, .58, M.laca, {hinge: 'r', shaker: true, moldura: .055});
    bx(3.28, 3.78, .78, .98, 0, .6, tq, undefined, .02);
    bx(3.33, 3.73, .86, .985, .1, .52, std({color: '#d9d8d3', roughness: .4}));
    for (let i = 0; i < 6; i++) bx(3.36 + i * .025, 3.37 + i * .025, .95, .985, .32, .5, tq);
    torneiraParede(3.53, 1.15, 0, M.inox);

    // ---------- aéreos em madeira clara, no formato da referência ----------
    // vidro canelado em moldura nos dois lados, módulo fechado almofadado sobre a coifa
    const a0 = b0, a1 = 3.78, ay = 1.5, cx0 = 2.12, cx1 = 2.72, cy = ay + .2;
    caixa(a0, cx0, ay, TOP, 0, .37, [1.9, 2.25], {lado: M.mad, base: M.mad});
    caixa(cx1, a1, ay, TOP, 0, .37, [1.9, 2.25], {lado: M.mad, base: M.mad});
    caixa(cx0, cx1, cy, TOP, 0, .37, [], {lado: M.mad, base: M.mad});
    const tCan = new THREE.CanvasTexture(tela(64, 8, (g, w, h) => { for (let x = 0; x < w; x++) { const v = 200 + Math.round(45 * Math.sin(x / w * Math.PI * 8)); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x, 0, 1, h); } }));
    tCan.wrapS = THREE.RepeatWrapping; tCan.repeat.set(10, 1);
    const canelado = phys({color: '#f2efe8', map: tCan, transparent: true, opacity: .5, roughness: .15, clearcoat: 1, depthWrite: false});
    const vidroCan = (x0, x1, hinge) => { const p = porta(x0, x1, ay, TOP, .37, M.mad, {hinge, vidro: true}); p.traverse(o => { if (o.material === M.vidro) o.material = canelado; }); };
    const pa = (cx0 - a0) / 3;
    vidroCan(a0, a0 + pa, 'l'); vidroCan(a0 + pa, a0 + 2 * pa, 'r'); vidroCan(a0 + 2 * pa, cx0, 'r');
    porta(cx0, (cx0 + cx1) / 2, cy, TOP, .37, M.mad, {hinge: 'l', shaker: true, moldura: .07, bola: true, bolaY: .06, bolaR: .012});
    porta((cx0 + cx1) / 2, cx1, cy, TOP, .37, M.mad, {hinge: 'r', shaker: true, moldura: .07, bola: true, bolaY: .06, bolaR: .012});
    vidroCan(cx1, (cx1 + a1) / 2, 'l'); vidroCan((cx1 + a1) / 2, a1, 'r');
    // coifa depuradora preta embaixo do módulo fechado
    bx(cx0 + .01, cx1 - .01, cy - .09, cy, .02, .36, M.preto, undefined, .004);
    bx(cx0 + .03, cx1 - .03, cy - .1, cy - .09, .1, .43, std({color: '#2a2b2e', roughness: .25, metalness: .3}), undefined, .003);
    bx(cx1 - .14, cx1 - .05, cy - .07, cy - .05, .36, .362, M.inox);
    // pratos e copos dentro dos aéreos de vidro
    for (let i = 0; i < 9; i++) { const pr = cil(.11, .012, std({color: i % 3 ? '#efe9de' : '#d7b75e', roughness: .4}), a0 + .2 + (i % 3) * .2, ay + .03 + Math.floor(i / 3) * .016, .18, undefined, 28); }
    K.copos(2.85, 1.91, .17, 4); for (let i = 0; i < 6; i++) cil(.1, .012, std({color: '#d7b75e', roughness: .4}), a0 + .25 + (i % 3) * .43, 1.91 + Math.floor(i / 3) * .016, .18, undefined, 28);
    led(a0 + .02, cx0 - .01, ay, .34, 4); led(cx1 + .01, a1 - .02, ay, .34, 3);
    X.brilho(a0 + .02, a1 - .02, ay - .005, .012, .64, .55);

    // decoração da bancada
    cil(.06, .14, M.pretoFosco, .95, yt + .105, .14, undefined, 24);
    X.frasco(1.45, yt + .035, .1);
    bx(2.75, 3.1, yt + .035, yt + .3, .1, .4, M.preto, undefined, .02);
    bx(2.78, 3.0, yt + .07, yt + .25, .4, .402, std({color: '#2a2b2e', roughness: .2}));
    cil(.045, .12, M.pretoFosco, 2.0, yt + .095, .12, undefined, 20);
    for (let i = 0; i < 5; i++) cil(.006, .22, i % 2 ? M.pretoFosco : M.madP, 2.0 + rnd(-.02, .02), yt + .2, .12 + rnd(-.02, .02), undefined, 8);
    vaso(1.85, yt + .035, .3, {r: .06, h: .1, mat: std({color: '#e9e2d6', roughness: .6}), n: 12, esc: .8});

    // ---------- porta de vidro para a varanda ----------
    janelaLado(W, .65, 1.55, .02, 2.15, 'dir', {folhas: 2, luz: 1.4, caixilho: std({color: '#2b2b2d', roughness: .5})});

    // ---------- jantar ----------
    const tx = 1.9, tz = 3.6;
    bx(tx - .7, tx + .7, .72, .75, tz - .42, tz + .42, M.madP, undefined, .01);
    [[-.62, -.36], [.62, -.36], [-.62, .36], [.62, .36]].forEach(([a, b]) => bx(tx + a - .025, tx + a + .025, 0, .72, tz + b - .025, tz + b + .025, M.pretoFosco));
    sombraRed(tx, tz, .9);
    cadeira(tx - .35, tz - .62, 0); cadeira(tx + .35, tz - .62, 0); cadeira(tx - .35, tz + .62, Math.PI); cadeira(tx + .35, tz + .62, Math.PI);
    vaso(tx, .75, tz, {r: .07, h: .14, mat: std({color: '#c49a94', roughness: .6}), n: 12, esc: .9, flores: '#f3e6e0'});
    tapete(tx, tz, 0, '#cfc4b6', [2.2, 1.7]);
    cil(.004, .7, M.pretoFosco, tx, H - .35, tz, undefined, 6);
    const cup = mesh(new THREE.SphereGeometry(.22, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), std({color: '#d8c7b0', roughness: .6, side: THREE.DoubleSide}));
    cup.position.set(tx, H - .92, tz);
    cil(.06, .01, new THREE.MeshBasicMaterial({color: '#fff1d6'}), tx, H - .925, tz, undefined, 20);
    const pl = new THREE.PointLight('#ffd49a', .9, 2.6, 2); pl.position.set(tx, H - 1.0, tz); K.scene.add(pl);
    // aparador em madeira clara e quadro
    bx(.6, 2.4, .1, .8, P2 - .42, P2, M.mad, undefined, .006);
    bx(.6, 2.4, 0, .1, P2 - .38, P2 - .04, M.pretoFosco);
    quadro(1.5, 1.6, P2 - .02, 1.0, .7, K.artes.abstrata, {ry: Math.PI});
    planta(3.2, P2 - .35, .95);
    janelaLado(W, 3.0, 5.2, .02, 2.15, 'dir', {folhas: 3, luz: 1.2, caixilho: std({color: '#2b2b2d', roughness: .5})});

    // ---------- teto ----------
    [[.6, .8], [1.6, .8], [2.6, .8], [3.4, .8]].forEach(([x, z]) => X.spot(x, z, H));
    [[.8, 3.0], [3.0, 3.0], [.8, 5.0], [3.0, 5.0]].forEach(([x, z]) => X.spot(x, z, H));
    X.preench(2.0, .8, H, 3.2, .9, 1.0);
    X.preench(1.9, 3.8, H, 2.8, 2.6, .8);
  },
};
