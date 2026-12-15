// Peças extras usadas nos projetos de clientes: teto, spots, paredes viradas, máquinas de lavar, banqueta, tábuas.
export function extras(K) {
  const {THREE, M, bx, cil, mesh, std, phys, plano, parede, raizAdd} = K;
  const add = o => { K.scene.add(o); return o; };
  const X = {};
  // parede virada para -z (fecha o cômodo do lado da câmera)
  X.paredeF = (x0, x1, y0, y1, z, mat = M.parede) => { const m = parede(x0, x1, y0, y1, z, mat); m.rotation.y = Math.PI; m.updateMatrix(); return m; };
  // teto virado para baixo
  X.teto = (x0, x1, z0, z1, y, cor = '#f3f0ea') => plano(x1 - x0, z1 - z0, std({color: cor, roughness: .95, emissive: cor, emissiveIntensity: .22}), (x0 + x1) / 2, y, (z0 + z1) / 2, Math.PI / 2);
  const luzMat = new THREE.MeshBasicMaterial({color: '#fff3dd'});
  // spot embutido (só visual; a luz vem das áreas e do sol)
  X.spot = (x, z, y) => { cil(.05, .012, std({color: '#d9d5ce', roughness: .4, metalness: .3}), x, y - .006, z, undefined, 24); cil(.036, .004, luzMat, x, y - .013, z, undefined, 24); };
  // perfil de LED linear no gesso
  X.linear = (x0, x1, z, y, int = 1.6) => {
    bx(x0, x1, y - .012, y, z - .022, z + .022, std({color: '#cfcac2', roughness: .5}));
    bx(x0, x1, y - .016, y - .012, z - .014, z + .014, luzMat);
    const l = new THREE.RectAreaLight('#ffe2bd', int, x1 - x0, .05); l.position.set((x0 + x1) / 2, y - .02, z); l.rotation.x = -Math.PI / 2; add(l);
  };
  // luz de preenchimento do teto (painel invisível)
  X.preench = (x, z, y, w, d, int = .8, cor = '#ffe9cc') => { const l = new THREE.RectAreaLight(cor, int, w, d); l.position.set(x, y - .03, z); l.rotation.x = -Math.PI / 2; add(l); };
  // lava e seca de abertura frontal
  X.lavaFrontal = (x0, x1, z1, cor = '#5f6164') => {
    const corpo = std({color: cor, metalness: .75, roughness: .35});
    bx(x0, x1, .02, .85, z1 - .58, z1, corpo, undefined, .012);
    bx(x0 + .01, x1 - .01, .72, .84, z1, z1 + .004, std({color: '#3a3b3e', metalness: .5, roughness: .3}));
    bx(x1 - .2, x1 - .05, .75, .81, z1 + .004, z1 + .006, M.preto);
    const cx = (x0 + x1) / 2, cy = .4;
    const anel = mesh(new THREE.TorusGeometry(.2, .03, 16, 48), std({color: '#2a2b2e', metalness: .6, roughness: .3}));
    anel.position.set(cx, cy, z1 + .02);
    const vid = mesh(new THREE.CircleGeometry(.175, 40), phys({color: '#1b1d22', roughness: .05, metalness: .2, clearcoat: 1}));
    vid.position.set(cx, cy, z1 + .025);
    const bot = cil(.022, .02, M.inoxEsc, x0 + .12, .785, z1 + .01, undefined, 20); bot.rotation.x = Math.PI / 2;
  };
  // lavadora de abertura superior (tanquinho)
  X.lavaTopo = (x0, x1, z0, z1) => {
    const corpo = std({color: '#a7a9ac', metalness: .8, roughness: .32});
    bx(x0, x1, .02, .92, z0, z1, corpo, undefined, .02);
    bx(x0 + .03, x1 - .03, .92, .94, z0 + .14, z1 - .03, phys({color: '#2c2f33', roughness: .1, clearcoat: 1, metalness: .3}), undefined, .01);
    bx(x0 + .01, x1 - .01, .92, 1.0, z0, z0 + .12, std({color: '#8f9195', metalness: .7, roughness: .35}), undefined, .01);
    bx(x0 + .12, x1 - .12, .95, .99, z0 + .12, z0 + .123, M.preto);
  };
  // banqueta alta com assento em concha
  X.banqueta = (x, z, cor = '#cbbfb0') => {
    cil(.2, .012, M.pretoFosco, x, .006, z, undefined, 32);
    cil(.022, .7, M.pretoFosco, x, .36, z, undefined, 16);
    const a = mesh(new THREE.TorusGeometry(.17, .009, 10, 40), M.pretoFosco); a.rotation.x = Math.PI / 2; a.position.set(x, .3, z);
    const s = mesh(new THREE.SphereGeometry(.2, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M.tecido(cor)); s.scale.set(1, .55, 1); s.rotation.x = Math.PI; s.position.set(x, .7, z);
    const t = mesh(new THREE.CircleGeometry(.2, 32), M.tecido(cor)); t.rotation.x = -Math.PI / 2; t.position.set(x, .7, z);
    K.sombraRed(x, z, .3);
  };
  // tábua de corte encostada na parede
  X.tabua = (x, y, z, w, h, ry = 0, inc = .08) => {
    const g = K.grupo(x, y, z, ry); g.rotation.x = -inc;
    const m = K.M.madP;
    const c = mesh(new THREE.CylinderGeometry(w / 2, w / 2, .018, 40), m, g); c.rotation.x = Math.PI / 2; c.position.set(0, h - w / 2, 0);
    bx(-w / 2, w / 2, 0, h - w / 2, -.009, .009, m, g, .004);
    const cabo = bx(-.025, .025, h - .02, h + .09, -.009, .009, m, g, .004);
    const fur = mesh(new THREE.CylinderGeometry(.008, .008, .02, 12), M.pretoFosco, g); fur.rotation.x = Math.PI / 2; fur.position.set(0, h + .06, 0);
    return g;
  };
  // pote de vidro com mantimento
  X.pote = (x, y, z, r = .045, h = .14, cor = '#d9b87c') => {
    cil(r * .92, h * .7, std({color: cor, roughness: .9}), x, y + h * .35, z, undefined, 20);
    cil(r, h, phys({color: '#ffffff', transparent: true, opacity: .25, roughness: .05, clearcoat: 1, depthWrite: false}), x, y + h / 2, z, undefined, 24);
    cil(r * 1.02, .025, M.madP, x, y + h + .012, z, undefined, 24);
  };
  // frasco âmbar de sabonete
  X.frasco = (x, y, z) => {
    cil(.032, .15, phys({color: '#6b3a12', roughness: .1, clearcoat: 1, transparent: true, opacity: .85}), x, y + .075, z, undefined, 20);
    cil(.01, .04, M.pretoFosco, x, y + .17, z, undefined, 10);
    bx(x - .01, x + .025, y + .18, y + .195, z - .006, z + .006, M.pretoFosco);
    bx(x - .022, x + .022, y + .05, y + .1, z + .03, z + .033, std({color: '#efe8dc', roughness: .8}));
  };
  // lavado de luz do LED na parede (gradiente aditivo, não custa luz)
  const tBr = new THREE.CanvasTexture(K.tela(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,190,120,1)'); gr.addColorStop(.18, 'rgba(255,186,115,.55)'); gr.addColorStop(.55, 'rgba(255,180,110,.14)'); gr.addColorStop(1, 'rgba(255,180,110,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const sd = g.createLinearGradient(0, 0, w, 0); sd.addColorStop(0, 'rgba(0,0,0,1)'); sd.addColorStop(.12, 'rgba(0,0,0,0)'); sd.addColorStop(.88, 'rgba(0,0,0,0)'); sd.addColorStop(1, 'rgba(0,0,0,1)'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = sd; g.fillRect(0, 0, w, h); }));
  tBr.colorSpace = THREE.SRGBColorSpace;
  X.brilho = (x0, x1, y, z, h = .55, int = .5, desce = true) => {
    const m = plano(x1 - x0, h, new THREE.MeshBasicMaterial({map: tBr, transparent: true, opacity: int, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false}), (x0 + x1) / 2, desce ? y - h / 2 : y + h / 2, z, 0, 0);
    if (!desce) { m.rotation.z = Math.PI; m.updateMatrix(); } m.renderOrder = 2; return m;
  };
  return X;
}
