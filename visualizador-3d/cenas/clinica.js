// Projeto 15: recepção de clínica com balcão em L, parede terracota, sofá curvo e espelho.
export default {
  laca: '#9c4a2a', lacaRough: .92, rotuloCor: 'Cor da parede',
  cores: [['Verde oliva', '#6f7550'], ['Azul petróleo', '#36586a'], ['Areia', '#d9c8ad'], ['Off-white', '#ebe6de']],
  madeira: '#e9c394', madeiraSw: '#d6ad7b', madPSegue: true,
  granito: '#f6efe4', piso: 'porcelanato', pisoCor: '#ddd8d0', parede: '#e9e3d8',
  sala: {x0: -1.2, x1: 4.2, prof: 4.6, h: 2.7, rodape: ['frente', 'dir']},
  solInt: 1.4, luzTeto: 1.2,
  aberturas: [
    {parede: 'frente', tipo: 'janela', a: 2.2, b: 4.0, y0: 0, y1: 2.3, folhas: 2, caixilho: '#1f2022'},
    {parede: 'dir', tipo: 'janela', a: 2.4, b: 3.9, y0: 1.0, y1: 2.2, persiana: true, semSol: true},
  ],
  az: [-1.4, 1.4], distMax: 9,
  lim: [[-1, .3, 0], [4, 2.2, 4.4]],
  vistas: [
    ['Visão geral', [2.4, 1.7, 4.45], [.9, 1.0, 1.0]],
    ['Balcão', [1.9, 1.5, 4.3], [.4, 1.0, 2.2]],
    ['Sala de espera', [.6, 1.45, 3.7], [3.2, .8, .8]],
    ['De cima', [1.5, 8, 7.5], [1.5, 0, 2.2]],
  ],
  pontos: [
    [.4, 1.15, 2.6, 'Balcão em L com tampo de madeira e frente em revestimento texturizado, resistente ao uso diário.', 1],
    [2.8, 1.6, .03, 'Espelho do piso ao teto: duplica a sala de espera e aumenta a sensação de amplitude.', 2],
    [3.0, .6, 1.1, 'Sofá curvo que acompanha o canto e acomoda mais pessoas.', 2],
    [.4, 2.6, .05, 'Luz indireta no alto da parede terracota.', 0],
  ],
  montar(K) {
    const {M, bx, cil, mesh, std, THREE, quadro, artes, planta, sofaCurvo, led, contato, grupo, em, rnd, sombraRed, livrosDeitados} = K;
    // parede de fundo: terracota até x=1.6, espelho no restante
    bx(-1.2, 1.6, 0, 2.7, 0, .01, M.laca);
    bx(1.6, 4.2, 0, .9, 0, .25, std({color: '#d7cfc2', roughness: .8}), K.scene, .004);
    bx(1.6, 4.2, .9, .93, 0, .27, M.madP);
    bx(1.62, 4.18, .93, 2.6, 0, .01, std({color: '#a9b0ae', metalness: 1, roughness: .1, envMapIntensity: .55}));
    bx(1.6, 4.2, 2.6, 2.7, 0, .02, M.branco);
    led(-1.2, 1.6, 2.68, .04, 0);
    const l = new THREE.RectAreaLight('#ffcf98', 1.2, 2.8, .2); l.position.set(.2, 2.65, .12); l.rotation.x = -Math.PI / 2; K.scene.add(l);
    quadro(.2, 1.55, .01, .62, .86, artes.pessoa, {moldura: std({color: '#b48f60', roughness: .5})});
    // porta branca na parede esquerda
    const gp = grupo(-1.2, 0, 4.4, Math.PI / 2);
    em(gp, () => {
      bx(2.6, 3.6, 0, 2.15, 0, .05, M.branco); bx(2.66, 3.54, .005, 2.1, 0, .045, std({color: '#ebe7df', roughness: .5}), gp, .004);
      cil(.02, .02, std({color: '#9a2a22', roughness: .4}), 2.78, 1.05, .055, gp, 16).rotation.x = Math.PI / 2;
      bx(3.7, 3.78, 1.25, 1.33, 0, .015, M.branco);
    });
    // ---------- balcão em L ----------
    const pedra = std({color: '#e6ded1', roughness: .9, bumpMap: M.parede.bumpMap, bumpScale: 2.5});
    const H = 1.08;
    bx(-.4, 1.4, 0, H, 2.5, 2.78, pedra, K.scene, .004);
    bx(-.4, -.12, 0, H, 1.2, 2.5, pedra, K.scene, .004);
    bx(-.45, 1.45, H, H + .04, 2.45, 2.9, M.mad, K.scene, .004);
    bx(-.52, -.07, H, H + .04, 1.15, 2.45, M.mad, K.scene, .004);
    // mesa interna do atendimento
    bx(-.12, 1.4, .74, .77, 1.95, 2.5, M.mad, K.scene, .003);
    bx(1.36, 1.4, 0, .74, 1.95, 2.5, M.mad);
    contato(-.4, 1.4, 2.78, .3);
    // difusor de varetas
    const vid = K.phys({color: '#8a4a1c', transparent: true, opacity: .75, roughness: .05, clearcoat: 1});
    cil(.04, .14, vid, 1.1, H + .11, 2.7, K.scene, 24);
    for (let i = 0; i < 6; i++) { const v = cil(.002, .32, M.pretoFosco, 1.1 + rnd(-.02, .02), H + .32, 2.7 + rnd(-.02, .02), K.scene, 6); v.rotation.set(rnd(-.15, .15), 0, rnd(-.15, .15)); }
    // ---------- sala de espera ----------
    sofaCurvo(4.3, .25, 1.6, Math.PI * .52, Math.PI * .92, {cor: '#ebe5da', alm: '#e2d8c8'});
    planta(1.75, .55, 1.15);
    planta(-.9, .45, .9);
    // mesinha
    cil(.25, .02, M.madP, 2.6, .42, 1.7, K.scene, 32); cil(.03, .4, M.pretoFosco, 2.6, .21, 1.7, K.scene, 12); cil(.18, .02, M.pretoFosco, 2.6, .01, 1.7, K.scene, 24);
    livrosDeitados(2.6, .43, 1.7, 2);
    sombraRed(2.6, 1.7, .4);
    planta(3.9, 4.25, 1.0); K.poltrona(3.6, 3.0, -Math.PI / 2, '#d9cfc0');
    K.relogio(4.19, 1.9, 1.5, -Math.PI / 2);
    K.cadeiraEsc(.55, 1.7, 0, {cor: '#2a2a2c', couro: true});
    const mon = K.grupo(.55, .77, 2.3, Math.PI); bx(-.25, .25, .12, .42, -.01, .01, M.preto, mon, .004); bx(-.02, .02, 0, .12, -.03, -.01, M.pretoFosco, mon);
    // plafon do teto não existe; luminárias de embutir sugeridas pelo LED da parede
  },
};
