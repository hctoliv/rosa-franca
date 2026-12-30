// Cena montada a partir da ficha do pedido (JSON). Usada pelos 3D gerados automaticamente.
// Formato: veja ../FORMATO-3D.md. Paredes: fundo (z=0), esquerda (x=0), direita (x=W), frente (z=P).
// Cada parede tem uma lista de módulos em sequência, a partir do canto de referência:
//   fundo e frente: a partir do canto esquerdo (x=0); esquerda e direita: a partir do fundo (z=0).
import {extras} from './comum.js';

const BASES = new Set(['base', 'gaveteiro', 'pia', 'lava-loucas', 'cooktop', 'canto', 'forno-sob', 'lava-seca']);
const ALTOS = new Set(['geladeira', 'torre-forno', 'torre-nichos', 'armario-alto']);
const TEXTO = {
  pia: 'Pia com cuba de embutir sob a janela.',
  'pia-dupla': 'Pia com cuba dupla de embutir.',
  'lava-loucas': 'Lava-louças embutida ao lado da pia.',
  cooktop: 'Cooktop sobre o gaveteiro de panelas.',
  'cooktop-forno': 'Cooktop com o forno embutido logo abaixo.',
  'forno-sob': 'Forno embutido sob a bancada.',
  coifa: 'Coifa sobre o cooktop.',
  geladeira: 'Vão da geladeira com armário em cima.',
  'torre-forno': 'Torre quente com forno e micro-ondas na altura dos olhos.',
  'torre-nichos': 'Torre com nichos em madeira e LED.',
  'torre-nichos-eletros': 'Torre com nichos em madeira e LED para o forno elétrico, o micro-ondas e a air fryer.',
  'armario-alto': 'Armário alto para despensa.',
  'lava-seca': 'Lava e seca encaixada sob a bancada.',
};

export function cena(S) {
  const W = S.sala.largura, P = S.sala.profundidade, H = S.sala.pe_direito || 2.6;
  const cor = S.cores || {};
  const paredes = S.paredes || {};
  const D = .6, yb = .1, yt = .87, TOP = H - .02, ay = 1.5, ay1 = Math.min(2.3, H - .2);
  const tem = k => (paredes[k] && paredes[k].modulos && paredes[k].modulos.length) ? paredes[k] : null;

  // posição no mundo de um ponto (s ao longo da parede, d = distância da parede, y)
  const mundo = (w, s, d, y) => w === 'fundo' ? [s, y, d] : w === 'frente' ? [s, y, P - d] : w === 'esquerda' ? [d, y, s] : [W - d, y, s];
  // módulos com início e fim calculados
  const runs = {};
  for (const w of ['fundo', 'esquerda', 'direita', 'frente']) {
    const p = tem(w); if (!p) continue;
    let s = p.inicio || 0; runs[w] = [];
    for (const m of p.modulos) { runs[w].push(Object.assign({}, m, {s0: s, s1: s + m.largura})); s += m.largura; }
  }

  // vistas e pontos automáticos
  const fo = [W / 2, 1.0, 0];
  const mx0 = tem('esquerda') ? D + .3 : .35, mx1 = W - (tem('direita') ? D + .3 : .35);
  const mz0 = tem('fundo') ? D + .32 : .35, mz1 = P - (tem('frente') ? D + .3 : .35);
  const vistas = [['Cozinha', [W / 2, 1.65, mz1], [W / 2, 1.05, 0]]];
  const cen = (w, a, b) => { const sm = (a + b) / 2; return w === 'fundo' ? [[sm, 1.6, mz0 + 1.1], [sm, 1.05, 0]] : w === 'esquerda' ? [[mx0 + 1.2, 1.6, sm], [0, 1.05, sm]] : w === 'direita' ? [[mx1 - 1.2, 1.6, sm], [W, 1.1, sm]] : [[sm, 1.6, mz1 - 1.1], [sm, 1.05, P]]; };
  const NOME = {fundo: 'Parede do fundo', esquerda: 'Lado esquerdo', direita: 'Lado direito', frente: 'Parede da frente'};
  const pontos = [];
  let vi = 1;
  for (const w of Object.keys(runs)) {
    const r = runs[w]; const a = r[0].s0, b = r[r.length - 1].s1;
    const [c, t] = cen(w, a, b);
    c[0] = Math.min(Math.max(c[0], mx0), mx1); c[2] = Math.min(Math.max(c[2], mz0), mz1);
    vistas.push([paredes[w].nome || NOME[w], c, t]);
    for (const m of r) {
      const k = m.tipo === 'pia' && m.dupla ? 'pia-dupla' : m.tipo === 'cooktop' && m.forno ? 'cooktop-forno' : m.tipo === 'torre-nichos' && m.nichos ? 'torre-nichos-eletros' : m.tipo;
      const txt = m.nota || TEXTO[k]; if (!txt) continue;
      const y = ALTOS.has(m.tipo) ? 1.35 : .5;
      pontos.push([...mundo(w, (m.s0 + m.s1) / 2, ALTOS.has(m.tipo) ? D + .05 : D + .03, y), txt, vi]);
      if (m.coifa) pontos.push([...mundo(w, (m.s0 + m.s1) / 2, .3, 1.75), TEXTO.coifa, vi]);
    }
    vi++;
  }
  if (S.mesa) vistas.push(['Mesa', [mx1 - .1, 1.6, mz1 - .05], [S.mesa.x ?? W / 2, .8, S.mesa.z ?? P / 2]]);

  return {
    laca: cor.armario || '#e4dccd', lacaRough: .5, madeira: cor.madeira || '#c49a69', madeiraSw: cor.madeira || '#c49a69', madPSegue: true,
    cores: [['Off-white', '#ece7de'], ['Fendi', '#b9ab98'], ['Cinza', '#8a8681'], ['Verde sálvia', '#7d9a7f'], ['Azul petróleo', '#36586a']],
    piso: 'porcelanato', pisoCor: cor.piso || '#d9d1c7', parede: cor.parede || '#eee9e2',
    sala: {x0: 0, x1: W, prof: P, h: H, esq: P, dir: P, rodape: false, fundo: false},
    sol: [W / 2, 9, P / 2], solAlvo: [W / 2, 0, P / 2], solInt: .45, exposicao: .9, hemi: .14, fill: .12, env: .5,
    camCaixas: [[[mx0, .3, mz0], [mx1, 2.4, mz1]]],
    fov: 62, fovV: 76, az: [-Infinity, Infinity], distMax: 3.6, distMin: .5,
    lim: [[.3, .3, .3], [W - .3, 2.0, P - .3]],
    vistas, pontos,
    montar(K) {
      const {M, bx, cil, std, phys, caixa, porta, portas, gaveta, bancada, cooktop, forno, microondas, geladeira, led, grupo, em, janela, cadeira, sombraRed, vaso, planta, mesh, THREE, torneira} = K;
      const X = extras(K);
      const pedra = M.quartzo2.clone(); pedra.color.set(cor.bancada || '#9a9b9c'); K.TILE.set(pedra, [.6, .6]);

      X.teto(-.1, W + .1, -.1, P + .1, H);
      K.parede(0, W, 0, H, 0);
      X.paredeF(0, W, 0, H, P);

      // grupo de cada parede: x local cresce com s (fundo/direita) ou ao contrário (esquerda/frente)
      const G = {
        fundo: [grupo(0, 0, 0, 0), s => s],
        esquerda: [grupo(0, 0, 0, Math.PI / 2), s => -s],
        direita: [grupo(W, 0, 0, -Math.PI / 2), s => s],
        frente: [grupo(W, 0, P, Math.PI), s => W - s],
      };
      const L = (w, a, b) => { const f = G[w][1]; const u = f(a), v = f(b); return [Math.min(u, v), Math.max(u, v)]; };

      // janelas e portas
      const ab = S.aberturas || [];
      for (const o of ab) {
        const [g] = G[o.parede];
        const [x0, x1] = L(o.parede, o.de, o.de + o.largura);
        em(g, () => {
          if (o.tipo === 'janela') {
            const y0 = o.peitoril ?? 1.1, y1 = y0 + (o.altura ?? 1.1);
            janela(x0, x1, y0, y1, 0, {folhas: 2, luz: 1.2, caixilho: std({color: '#8d8f92', metalness: .6, roughness: .4})});
            bx(x0 - .03, x1 + .03, y0 - .02, y0, 0, .06, pedra);
          } else {
            const h = o.altura ?? 2.1;
            bx(x0 - .06, x0, 0, h + .06, 0, .05, M.branco); bx(x1, x1 + .06, 0, h + .06, 0, .05, M.branco); bx(x0 - .06, x1 + .06, h, h + .06, 0, .05, M.branco);
            if (o.aberta) bx(x0, x1, 0, h, -.01, 0, std({color: '#ddd6cc', roughness: .8}));
            else { bx(x0, x1, .005, h, 0, .04, std({color: '#f4f2ee', roughness: .5}), g, .004); bx(x1 - .14, x1 - .02, 1.02, 1.05, .04, .1, M.inoxEsc, g, .006); }
          }
        });
      }
      const janelaEm = (w, a, b) => ab.some(o => o.tipo === 'janela' && o.parede === w && o.de < b && o.de + o.largura > a && (o.peitoril ?? 1.1) < ay1);

      for (const w of Object.keys(runs)) {
        const [g] = G[w]; const r = runs[w];
        em(g, () => {
          // bancada contínua nos trechos de módulos baixos
          let seg = [];
          const fecha = () => {
            if (!seg.length) return;
            const [a0] = L(w, seg[0].s0, seg[0].s0), [b0] = L(w, seg[seg.length - 1].s1, seg[seg.length - 1].s1);
            const x0 = Math.min(a0, b0), x1 = Math.max(a0, b0);
            const pia = seg.find(m => m.tipo === 'pia');
            let cuba;
            if (pia) { const [c0, c1] = L(w, pia.s0, pia.s1); const m = Math.min(.12, (c1 - c0) * .12); cuba = [c0 + m, c1 - m, .1, .48]; }
            bancada(x0, x1, 0, D + .02, yt + .03, pedra, cuba, .03, .004, pia && pia.dupla ? {mat: M.inox, dupla: .55} : {mat: M.inox});
            bx(x0, x1, yt + .03, yt + .13, 0, .015, pedra);
            if (pia) { const [c0, c1] = L(w, pia.s0, pia.s1); torneira((c0 + c1) / 2, yt + .03, .06, M.inox, true); }
            seg = [];
          };
          for (const m of r) {
            const [x0, x1] = L(w, m.s0, m.s1), wd = x1 - x0;
            if (BASES.has(m.tipo)) {
              seg.push(m);
              bx(x0, x1, 0, yb, .05, D - .04, M.pretoFosco);
              if (m.tipo === 'lava-loucas') { bx(x0 + .003, x1 - .003, yb + .003, yt - .003, D - .02, D, M.laca, undefined, .003); bx(x0, x1, yb, yt, .02, D - .02, M.inox); continue; }
              if (m.tipo === 'lava-seca') { X.lavaFrontal(x0 + .01, x1 - .01, D - .02, '#e6e6e8'); continue; }
              caixa(x0, x1, yb, yt, 0, D, [.45], {lado: M.laca, topo: false});
              if (m.tipo === 'cooktop' && m.forno) { forno(x0 + .03, x1 - .03, .25, .82, D, true); gaveta(x0, x1, yb, .25, D, {semPux: true, prof: .4}); }
              else if (m.tipo === 'gaveteiro' || m.tipo === 'cooktop') [[yb, .36], [.36, .62], [.62, yt]].forEach(([a, b]) => gaveta(x0, x1, a, b, D, {semPux: true, prof: .45}));
              else if (m.tipo === 'forno-sob') { forno(x0 + .03, x1 - .03, .25, .82, D, true); gaveta(x0, x1, yb, .25, D, {semPux: true, prof: .4}); }
              else if (m.tipo === 'canto') bx(x0, x1, yb, yt, D - .02, D, M.laca, undefined, .003);
              else portas(x0, x1, wd > .62 ? 2 : 1, yb, yt, D, M.laca, {alterna: true});
              if (m.tipo === 'cooktop' || m.cooktop) {
                const c = Math.min(.75, wd - .06); cooktop((x0 + x1) / 2 - c / 2, (x0 + x1) / 2 + c / 2, yt + .03, .08, .54, true);
              }
              // aéreos
              if (m.coifa) {
                const hw = Math.min(.9, wd);
                const cx = (x0 + x1) / 2;
                bx(cx - hw / 2, cx + hw / 2, 1.62, 1.68, .02, .5, M.inox, undefined, .006);
                bx(cx - .16, cx + .16, 1.68, H, .02, .3, M.inox, undefined, .004);
                bx(cx - hw / 2 + .03, cx + hw / 2 - .03, 1.615, 1.62, .06, .46, std({color: '#2a2b2e', roughness: .4, metalness: .4}));
                if (m.painel) { const pw = m.painel / 2; bx(cx - pw, cx + pw, TOP - .45, TOP, 0, .35, M.mad, undefined, .004); }
              } else if (janelaEm(w, m.s0, m.s1) && paredes[w].sobre_janela && m.aereo !== false) {
                const jt = Math.max(...ab.filter(o => o.tipo === 'janela' && o.parede === w && o.de < m.s1 && o.de + o.largura > m.s0).map(o => (o.peitoril ?? 1.1) + (o.altura ?? 1.1))) + .06;
                if (TOP - jt > .2) { caixa(x0, x1, jt, TOP, 0, .35, [], {lado: M.laca, base: M.laca}); porta(x0, x1, jt, TOP, .35, M.laca, {basc: true, cima: true}); led(x0 + .02, x1 - .02, jt, .33, 1.2 * wd); }
              } else if (paredes[w].aereos !== false && m.aereo !== false && !janelaEm(w, m.s0, m.s1)) {
                caixa(x0, x1, ay, ay1, 0, .35, [(ay + ay1) / 2], {lado: M.laca, base: M.laca});
                if (m.nicho) { bx(x0 + .018, x1 - .018, ay + .018, ay1 - .018, .01, .015, M.mad); led(x0 + .02, x1 - .02, ay1 - .02, .2, 1.2); }
                else portas(x0, x1, wd > .62 ? 2 : 1, ay, ay1, .35, M.laca, {alterna: true});
                bx(x0, x1, ay1, TOP, 0, .35, M.laca);
                led(x0 + .02, x1 - .02, ay, .33, 2.2 * wd);
              }
            } else {
              fecha();
              bx(x0, x1, 0, yb, .05, D - .04, M.pretoFosco);
              if (m.tipo === 'geladeira') {
                bx(x0, x0 + .02, 0, TOP, 0, D + .05, M.laca); bx(x1 - .02, x1, 0, TOP, 0, D + .05, M.laca);
                geladeira(x0 + .04, x1 - .04, .03, .73, 1.86);
                caixa(x0 + .02, x1 - .02, 1.95, TOP, 0, D, [], {lado: M.laca});
                porta(x0 + .02, x1 - .02, 1.95, TOP, D, M.laca, {basc: true, cima: true});
              } else if (m.tipo === 'torre-forno') {
                caixa(x0, x1, yb, TOP, 0, D, [.5, 1.5, 1.86], {lado: M.laca});
                portas(x0, x1, wd > .62 ? 2 : 1, yb, .9, D, M.laca, {alterna: true});
                forno(x0 + .04, x1 - .04, .92, 1.48, D, true); microondas(x0 + .05, x1 - .05, 1.52, 1.84, D);
                portas(x0, x1, wd > .62 ? 2 : 1, 1.88, TOP, D, M.laca, {alterna: true});
              } else if (m.tipo === 'torre-nichos') {
                caixa(x0, x1, yb, TOP, 0, D, [], {lado: m.madeira ? M.mad : M.laca});
                portas(x0, x1, wd > .62 ? 2 : 1, yb, .9, D, M.laca, {alterna: true});
                const ns = [[.92, 1.32], [1.34, 1.74], [1.76, 2.16]];
                ns.forEach(([a, b]) => { bx(x0 + .018, x1 - .018, a, a + .02, .01, D - .02, M.mad); bx(x0 + .018, x1 - .018, a, b, .01, .02, M.mad); led(x0 + .03, x1 - .03, b, D / 2, .9); });
                bx(x0 + .018, x1 - .018, 2.16, 2.18, .01, D - .02, M.mad);
                portas(x0, x1, wd > .62 ? 2 : 1, 2.18, TOP, D, M.laca, {alterna: true});
                const cx = (x0 + x1) / 2, preto = std({color: '#1c1d20', roughness: .35, metalness: .2});
                const itens = m.nichos || ['vaso', 'livros', 'copos'];
                itens.slice(0, 3).forEach((it, i) => {
                  const y = ns[i][0] + .02;
                  if (it === 'microondas') microondas(cx - .25, cx + .25, y, y + .3, D - .06);
                  else if (it === 'forno') { bx(cx - .24, cx + .24, y, y + .3, .12, D - .06, preto, undefined, .015); bx(cx - .2, cx + .1, y + .05, y + .25, D - .06, D - .055, phys({color: '#121316', roughness: .05, clearcoat: 1})); [-0.17, -0.13].forEach(dy => cil(.016, .02, M.inoxEsc, cx + .17, y + .3 + dy, D - .05, undefined, 16).rotation.x = Math.PI / 2); bx(cx - .2, cx + .1, y + .24, y + .25, D - .055, D - .03, M.inoxEsc); }
                  else if (it === 'airfryer') { const b = cil(.14, .3, preto, cx, y + .15, D / 2 + .02, undefined, 32); bx(cx - .1, cx + .1, y + .03, y + .17, D / 2 + .14, D / 2 + .17, preto, undefined, .02); bx(cx - .06, cx + .06, y + .2, y + .26, D / 2 + .14, D / 2 + .155, phys({color: '#0d0e10', roughness: .1, clearcoat: 1})); }
                  else if (it === 'livros') K.livros(x0 + .08, y, D / 2 - .1, 5);
                  else if (it === 'copos') K.copos(cx - .05, y, D / 2 - .05, 3);
                  else vaso(cx, y, D / 2, {r: .06, h: .14, mat: std({color: '#e9e2d6', roughness: .6}), n: 12, esc: .9});
                });
              } else {
                caixa(x0, x1, yb, TOP, 0, D, [.6, 1.2, 1.8], {lado: M.laca});
                portas(x0, x1, wd > .62 ? 2 : 1, yb, TOP, D, M.laca, {alterna: true});
              }
            }
          }
          fecha();
        });
      }

      // mesa
      if (S.mesa) {
        const tx = S.mesa.x ?? W / 2, tz = S.mesa.z ?? P / 2, mw = S.mesa.largura || 1.2, md = S.mesa.profundidade || .8;
        bx(tx - mw / 2, tx + mw / 2, .72, .75, tz - md / 2, tz + md / 2, M.madP, undefined, .01);
        [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => bx(tx + a * (mw / 2 - .08) - .025, tx + a * (mw / 2 - .08) + .025, 0, .72, tz + b * (md / 2 - .08) - .025, tz + b * (md / 2 - .08) + .025, M.pretoFosco));
        sombraRed(tx, tz, .8);
        const n = S.mesa.cadeiras || 4;
        cadeira(tx - mw / 4, tz - md / 2 - .2, 0); cadeira(tx + mw / 4, tz - md / 2 - .2, 0);
        if (n > 2) { cadeira(tx - mw / 4, tz + md / 2 + .2, Math.PI); cadeira(tx + mw / 4, tz + md / 2 + .2, Math.PI); }
        vaso(tx, .75, tz, {r: .07, h: .14, mat: std({color: '#d7cfc2', roughness: .6}), n: 12, esc: .9, flores: '#f3e6e0'});
        K.pendente(tx, H - .25, tz, 6);
      }

      // luz embutida no teto
      X.linear(.3, W - .3, D + .25, H, 2.6);
      if (P > 2.4) X.linear(.3, W - .3, P - .6, H, 2.0);
      [[.4, P / 2], [W - .4, P / 2]].forEach(([x, z]) => X.spot(x, z, H));
      X.preench(W / 2, P / 2, H, W * .7, P * .6, .9);
    },
  };
}
