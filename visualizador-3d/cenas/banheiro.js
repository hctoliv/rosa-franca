// Projeto 09: gabinete suspenso em madeira clara com cuba esculpida branca e parede em porcelanato marmorizado.
export default {
  semLaca: true, madeira: '#e8c49a', madeiraSw: '#d4ad7c', madPSegue: true,
  piso: 'porcelanato', pisoCor: '#e6e1d9', parede: '#ece7df',
  sala: {x0: -.6, x1: 1.9, prof: 2.8, h: 2.6, esq: 2.8, rodape: false, fundoMat: 'marmBege', esqMat: 'marmBege'},
  sol: [2, 6, 5], solAlvo: [.6, 1, .3], solInt: .9,
  lim: [[-.5, .3, 0], [1.8, 2.0, 2]],
  vistas: [
    ['Visão geral', [.75, 1.45, 3.0], [.65, 1.05, .25]],
    ['Cuba', [.75, 1.5, 1.3], [.62, .85, .25]],
    ['Gavetas', [1.6, 1.0, 1.4], [.6, .6, .3]],
    ['Lateral', [-.4, 1.4, 2.1], [.7, .9, .3]],
  ],
  pontos: [
    [.62, .92, .3, 'Cuba esculpida no próprio tampo, sem emendas: a água escoa por uma fenda escondida.', 1],
    [.6, .55, .56, 'Gavetas com puxador cava em madeira contínua: abra para ver por dentro.', 2],
    [-.15, .2, .3, 'Gabinete suspenso: o piso fica livre e a limpeza é mais fácil.', 3],
  ],
  montar(K) {
    const {M, bx, cil, mesh, std, THREE, caixa, gaveta, contato, rnd} = K;
    const xa = -.05, xb = 1.25, D = .5, yb = .3, yt = .78;
    caixa(xa, xb, yb, yt, 0, D, [], {lado: M.mad, base: M.mad, topo: false});
    [[yb, .54], [.54, yt]].forEach(([a, b], k) => gaveta(xa, xb, a, b, D, {prof: .42, topoCx: k ? .66 : undefined}));
    contato(xa, xb, 0, .45);
    // tampo grosso em quartzo branco com cuba esculpida
    const q = K.phys({color: '#f4f3ef', roughness: .22, clearcoat: .5, clearcoatRoughness: .15});
    const y0 = yt, y1 = .92, ca = .15, cb = 1.05, cz0 = .14, cz1 = .44;
    bx(xa - .01, ca, y0, y1, 0, D + .02, q); bx(cb, xb + .01, y0, y1, 0, D + .02, q);
    bx(ca, cb, y0, y1, 0, cz0, q); bx(ca, cb, y0, y1, cz1, D + .02, q);
    bx(xa - .01, xb + .01, y1, y1 + .14, 0, .02, q);
    // fundo inclinado da cuba e paredes internas
    const fundo = mesh(new THREE.BoxGeometry(cb - ca, .02, cz1 - cz0), q); fundo.position.set((ca + cb) / 2, y0 + .05, (cz0 + cz1) / 2); fundo.rotation.z = .045;
    bx(ca + .005, cb - .005, y0 + .02, y0 + .03, cz0, cz0 + .02, std({color: '#e6e4df', roughness: .4}));
    bx(ca - .01, ca, y0, y1, cz0, cz1, q); bx(cb, cb + .01, y0, y1, cz0, cz1, q);
    bx(ca, ca + .01, y0 + .03, y0 + .05, cz0 + .03, cz1 - .03, std({color: '#3a3a3c', roughness: .5}));
    // bica cromada alta
    const cr = std({color: '#d9dcdf', metalness: 1, roughness: .12});
    cil(.018, .03, cr, .62, y1 + .015, .07, K.scene, 20);
    const cv = new THREE.CatmullRomCurve3([[.62, y1, .07], [.62, y1 + .28, .07], [.62, y1 + .34, .1], [.62, y1 + .32, .15], [.62, y1 + .28, .16]].map(p => new THREE.Vector3(...p)));
    mesh(new THREE.TubeGeometry(cv, 30, .011, 12), cr);
    cil(.016, .06, cr, .62, y1 + .27, .16, K.scene, 16);
    // ralo linear no piso e porta de vidro do box sugerida
    bx(1.4, 1.9, 0, .003, 1.6, 1.66, std({color: '#a6a8aa', metalness: .8, roughness: .3}));
    const vidro = std({color: '#e4eeeb', transparent: true, opacity: .15, roughness: .03, depthWrite: false});
    bx(1.5, 1.51, 0, 2.0, .02, 1.1, vidro);
    bx(1.5, 1.51, 2.0, 2.02, .02, 1.1, cr);
    // toalha e frasco
    bx(-.02, .1, y1, y1 + .05, .25, .45, M.tecido('#ebe5da'), K.scene, .015);
    cil(.028, .14, std({color: '#e9e2d6', roughness: .3}), 1.12, y1 + .07, .3, K.scene, 20);
  },
};
