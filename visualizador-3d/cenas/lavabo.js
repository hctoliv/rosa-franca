// Projeto 17: lavabo verde com gabinete suspenso que imita couro, cuba oval de apoio e espelho orgânico.
export default {
  laca: '#2f5b43', lacaRough: .9, rotuloCor: 'Cor da parede', semMadeira: true,
  cores: [['Terracota', '#a24c2a'], ['Azul petróleo', '#2f4e5c'], ['Grafite', '#3e3e40'], ['Areia', '#d9c8ad']],
  couro: '#6f4129', piso: 'porcelanato', pisoCor: '#dcd8d2',
  sala: {x0: -.5, x1: 2.0, prof: 3.0, h: 2.6, rodapeMat: 'pretoFosco', fundoMat: 'laca', dirMat: 'laca', esqMat: 'laca', frenteMat: 'laca'},
  sol: [6, 6, 6], solInt: .6, exposicao: 1.0, luzTeto: 2.2, spots: false,
  aberturas: [{parede: 'frente', tipo: 'porta', a: .9, b: 1.65}],
  lim: [[-.4, .3, 0], [1.9, 2.0, 2.8]],
  vistas: [
    ['Visão geral', [.75, 1.55, 2.85], [.75, 1.2, .25]],
    ['Cuba', [.55, 1.45, 1.35], [.55, 1.0, .25]],
    ['Espelho', [.6, 1.65, 1.7], [.6, 1.65, 0]],
    ['Lateral', [1.85, 1.5, 2.8], [.2, 1.0, .6]],
    ['De cima', [.75, 6.5, 6], [.75, 0, 1.4]],
  ],
  pontos: [
    [1.0, .7, .56, 'Gabinete suspenso revestido em laminado que imita couro, com portas sem puxador.', 3],
    [.5, 1.02, .3, 'Cuba oval de apoio em pedra e misturador dourado de mesa.', 1],
    [.6, 1.7, .03, 'Espelho de formato orgânico, sem moldura, contrasta com o verde da parede.', 2],
  ],
  montar(K) {
    const {M, bx, cil, mesh, std, THREE, caixa, porta, contato, rnd} = K;
    const xa = -.15, xb = 1.95, D = .5, yb = .52, yt = .88;
    caixa(xa, xb, yb, yt - .03, 0, D, [], {lado: M.couro, base: M.couro, topo: false});
    const w = (xb - xa) / 4;
    for (let i = 0; i < 4; i++) porta(xa + i * w, xa + (i + 1) * w, yb, yt - .03, D, M.couro, {hinge: i % 2 ? 'r' : 'l'});
    bx(xa - .01, xb, yt - .03, yt, 0, D + .02, M.couro, K.scene, .004);
    contato(xa, xb, 0, .5);
    // cuba oval em pedra
    const pedra = std({color: '#e6dccb', roughness: .7, bumpMap: M.parede.bumpMap, bumpScale: 1.5});
    const cuba = mesh(new THREE.LatheGeometry([[0, 0], [.14, 0], [.19, .03], [.2, .12], [.19, .125], [.17, .06], [.12, .03], [0, .028]].map(p => new THREE.Vector2(p[0], p[1])), 48), pedra);
    cuba.scale.set(1.25, 1, .7); cuba.position.set(.55, yt, .28);
    // misturador dourado
    const our = std({color: '#c9a45c', metalness: 1, roughness: .25});
    cil(.022, .04, our, .55, yt + .02, .07, K.scene, 20);
    const cv = new THREE.CatmullRomCurve3([[.55, yt, .07], [.55, yt + .32, .07], [.55, yt + .36, .1], [.55, yt + .34, .16]].map(p => new THREE.Vector3(...p)));
    mesh(new THREE.TubeGeometry(cv, 24, .012, 12), our);
    bx(.6, .64, yt + .25, yt + .27, .06, .08, our);
    // saboneteira na bandeja e toalhas
    bx(.05, .3, yt, yt + .015, .2, .38, M.creme, K.scene, .004);
    cil(.03, .13, K.phys({color: '#4a1a10', transparent: true, opacity: .9, roughness: .05, clearcoat: 1}), .17, yt + .08, .29, K.scene, 20);
    cil(.008, .05, M.pretoFosco, .17, yt + .17, .29, K.scene, 8);
    bx(.85, 1.08, yt, yt + .012, .18, .4, M.creme, K.scene, .004);
    for (let i = 0; i < 4; i++) bx(.87, 1.06, yt + .012 + i * .012, yt + .024 + i * .012, .2, .38, M.tecido('#f6f4ef'), K.scene, .004);
    // vaso com flores secas
    const vaso = mesh(new THREE.LatheGeometry([[0, 0], [.07, 0], [.09, .08], [.085, .16], [.05, .22], [.045, .24]].map(p => new THREE.Vector2(p[0], p[1])), 32), std({color: '#f2efe8', roughness: .5}));
    vaso.position.set(1.65, yt, .28);
    const seco = [std({color: '#d6b98a', roughness: .9}), std({color: '#b88a52', roughness: .9}), std({color: '#e8dcc2', roughness: .9})];
    for (let i = 0; i < 22; i++) {
      const L = rnd(.35, .7), a = rnd(-.5, .5), b = rnd(-.4, .4);
      const g = new THREE.Group(); g.position.set(1.65, yt + .22, .28); g.rotation.set(b, 0, a); K.scene.add(g);
      const h = mesh(new THREE.CylinderGeometry(.003, .004, L, 5), seco[1], g); h.position.y = L / 2;
      const t = mesh(new THREE.SphereGeometry(1, 10, 8), seco[i % 3], g); t.position.y = L; t.scale.set(i % 3 ? .014 : .028, i % 3 ? .06 : .11, i % 3 ? .014 : .028);
    }
    // vaso sanitário, pendente e quadro
    K.vasoSanitario(-.49, 1.9, Math.PI / 2);
    K.pendenteLuz(1.6, .3, {L: 1.0, r: .1, cor: '#c9a45c'});
    K.pendenteLuz(-.15, .3, {L: 1.15, r: .1, cor: '#c9a45c'});
    K.quadro(1.99, 1.55, 1.6, .45, .6, K.artes.folhas, {ry: -Math.PI / 2, moldura: std({color: '#c9a45c', metalness: .8, roughness: .3})});
    // espelho orgânico
    const s = new THREE.Shape(); const pts = [];
    for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; const r = 1 + .08 * Math.sin(a * 3 + .6) + .05 * Math.cos(a * 2); pts.push(new THREE.Vector2(Math.cos(a) * .3 * r, Math.sin(a) * .42 * r)); }
    s.setFromPoints(pts);
    const geo = new THREE.ExtrudeGeometry(s, {depth: .008, bevelEnabled: true, bevelThickness: .003, bevelSize: .004, bevelSegments: 2, curveSegments: 6});
    const esp = mesh(geo, std({color: '#a9b4ad', metalness: 1, roughness: .05, envMapIntensity: .7}));
    esp.position.set(.6, 1.72, .02);
    const somb = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: .18}));
    somb.position.set(.62, 1.7, .006); somb.scale.set(1.04, 1.04, 1); K.scene.add(somb);
  },
};
