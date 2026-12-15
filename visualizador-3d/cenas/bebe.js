// Projeto 13: quarto de bebê com cômoda em palhinha, trocador, painel em madeira e estante iluminada.
export default {
  laca: '#efe9de', madeira: '#e8c697', madeiraSw: '#d4ad7c', madPSegue: true,
  cores: [['Verde sálvia', '#9fb3a0'], ['Rosa antigo', '#d8b4a8'], ['Azul bebê', '#b5c6d6'], ['Areia', '#d9c8ad']],
  pisoCor: '#f1d9b8', parede: '#f1ede6',
  sala: {x0: -.9, x1: 2.6, prof: 4.2, h: 2.6},
  solInt: 1.2, exposicao: .95,
  aberturas: [
    {parede: 'esq', tipo: 'janela', a: .3, b: 1.6, y0: .9, y1: 2.3, cortina: '#f4f1ec'},
    {parede: 'dir', tipo: 'porta', a: .5, b: 1.32, mao: 'e'},
  ],
  lim: [[-.8, .3, 0], [2.5, 2.2, 4]],
  vistas: [
    ['Visão geral', [.9, 1.55, 4.05], [.9, 1.15, .4]],
    ['Cômoda', [.6, 1.35, 1.8], [.6, .9, .2]],
    ['Estante', [1.4, 1.5, 1.7], [1.65, 1.3, .2]],
    ['Lateral', [-.6, 1.6, 4.0], [1.3, 1.0, .6]],
    ['De cima', [.85, 7.5, 7.2], [.85, 0, 2.1]],
  ],
  pontos: [
    [.6, .65, .55, 'Gavetas com palhinha natural e puxador de latão: abra para ver por dentro.', 1],
    [.6, 1.1, .3, 'Trocador com proteção nas laterais, encaixado sobre a cômoda.', 1],
    [1.65, 1.6, .3, 'Estante em madeira com LED em cada nicho para brinquedos e livros.', 2],
    [.4, 1.7, .05, 'Painel em madeira com prateleira iluminada dá o tom aconchegante do quarto.', 0],
  ],
  montar(K) {
    const {M, bx, cil, mesh, std, THREE, caixa, gaveta, led, contato, livros, vaso, cesto, bicho, arco, tapete, cortina, rnd, grupo, em, caixaDeco} = K;
    // painel em madeira com prateleira iluminada
    bx(-.05, 1.36, 0, 2.6, 0, .02, M.mad);
    bx(-.05, 1.36, 1.6, 1.64, .02, .25, M.mad, K.scene, .003);
    led(-.03, 1.34, 1.6, .24, 1.3);
    // cômoda com palhinha
    const xa = 0, xb = 1.3, D = .5, lat = std({color: '#c9a45c', metalness: .9, roughness: .3});
    caixa(xa, xb, .08, .92, .02, D, [], {lado: M.laca, topoMat: M.laca});
    bx(xa + .02, xb - .02, 0, .08, .05, D - .04, M.laca);
    bx(xa - .01, xb + .01, .92, .95, .02, D + .01, M.laca, K.scene, .004);
    [[.08, .36], [.36, .64], [.64, .92]].forEach(([a, b]) => gaveta(xa, xb, a, b, D, {mat: M.laca, palhinha: true, bola: true, bolaMat: lat, bolaR: .013, prof: .42}));
    // trocador com proteções
    bx(.05, 1.25, .95, 1.0, .05, .48, M.laca);
    [[.05, .08], [1.22, 1.25]].forEach(([a, b]) => bx(a, b, .95, 1.06, .05, .48, M.laca, K.scene, .006));
    bx(.05, 1.25, .95, 1.06, .05, .08, M.laca, K.scene, .006);
    bx(.1, 1.2, 1.0, 1.08, .1, .46, M.tecido('#fbf9f5'), K.scene, .03);
    bx(.62, .68, 1.0, 1.085, .1, .46, std({color: '#b38657', roughness: .6}));
    cesto(1.05, 1.06, .32, .2, .09); cil(.02, .1, std({color: '#f3efe8', roughness: .3}), .98, 1.16, .32, K.scene, 12);
    bicho(1.18, 1.06, .3, '#d8b48a', .6);
    contato(xa, xb, D, .3);
    // objetos da prateleira do painel
    bicho(.25, 1.64, .14, '#e3c49a', 1.0);
    vaso(.72, 1.64, .14, {r: .06, h: .11, mat: std({color: '#c9a370', roughness: .9}), n: 12, esc: .8});
    for (let i = 0; i < 7; i++) { const f = mesh(new THREE.SphereGeometry(.022, 8, 6), i % 2 ? M.verde : M.verde2); f.scale.set(1, .5, 1); f.position.set(.72 + rnd(-.04, .04), 1.6 - i * .05, .2); }
    arco(1.05, 1.68, .14, '#d9c3a8'); caixaDeco(1.05, 1.64, .14, .22, .04, .14, '#efe9df');
    // estante iluminada
    const ea = 1.36, eb = 1.95, ed = .36, prat = [.38, .82, 1.24, 1.66, 2.08];
    caixa(ea, eb, 0, 2.5, 0, ed, prat, {lado: M.mad, base: M.mad, topoMat: M.mad, fundoMat: M.mad, pratMat: M.mad});
    bx(ea, eb, 0, .08, .02, ed - .02, M.mad);
    prat.concat([2.482]).forEach(y => led(ea + .03, eb - .03, y, ed - .04, .55));
    cesto(1.65, .398, .18, .3, .16); bicho(1.58, .56, .2, '#e8e0d3', .7); bicho(1.74, .56, .2, '#d8b48a', .7);
    livros(1.4, .838, .18, 6, {h: .2, cores: ['#efe9df', '#e4ddd0', '#c8b9a1', '#d9cfc0']});
    [[1.75, .838], [1.82, .838]].forEach(([x, y], i) => { const c = mesh(new THREE.TorusGeometry(.06, .004, 6, 24, Math.PI), std({color: '#b38b5b'})); c.position.set(x - .05, y + .02, .18); });
    bicho(1.6, 1.258, .18, '#b8875a', 1.1);
    [['#e8c7b6', .0], ['#c9d6c2', .045], ['#e8d9b8', .09]].forEach(([c, d]) => caixaDeco(1.78 + d * .5, 1.258, .18, .04, .04, .04, c));
    livros(1.4, 1.678, .18, 5, {h: .18, cores: ['#efe9df', '#c8b9a1', '#e4ddd0']});
    const nuvem = mesh(new THREE.SphereGeometry(.07, 16, 12), std({color: '#f3ece0', emissive: '#ffe9c4', emissiveIntensity: .4})); nuvem.scale.set(1.3, .8, .4); nuvem.position.set(1.72, 1.76, .2);
    bicho(1.65, 2.098, .18, '#c9c2bb', .9); cesto(1.8, 2.098, .18, .16, .1);
    // porta branca na parede direita e cortina na esquerda
    tapete(.8, 1.9, 1.0, '#e9e1d4');
    // berço, poltrona de amamentação e móbile
    K.berco(.75, 3.3, 0, M.laca);
    K.poltrona(2.05, 2.55, -Math.PI * .7, '#e7ddd0'); K.luminariaPe(2.35, 1.95);
    K.planta(-.6, 3.9, .9);
    const fio = cil(.002, .55, M.pretoFosco, .75, 2.33, 3.3, K.scene, 4);
    ['#e8c7b6', '#c9d6c2', '#e8d9b8', '#d6c3e0'].forEach((c, i) => { const a = i * Math.PI / 2; const b = mesh(new THREE.SphereGeometry(.035, 12, 10), std({color: c, roughness: .9})); b.position.set(.75 + Math.cos(a) * .15, 1.95, 3.3 + Math.sin(a) * .15); cil(.0015, .1, M.pretoFosco, .75 + Math.cos(a) * .15, 2.02, 3.3 + Math.sin(a) * .15, K.scene, 4); });
    cil(.16, .006, M.madP, .75, 2.07, 3.3, K.scene, 32);
    K.quadro(2.59, 1.6, 3.1, .4, .5, K.artes.folhas, {ry: -Math.PI / 2, moldura: M.madP});
  },
};
