// Mueve el panda de Panda.astro. Caras, gestos y tiempos: MiAppTesis, src/utils/pandaPose.js y src/utils/guide.js.

export const lim = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const TINTA = "#2b2f40";

const CARAS = { feliz: 0, duda: 1, sorpresa: 2, festeja: 3, curioso: 4, atento: 5 };
export type Cara = keyof typeof CARAS;

// Por cara: giro y altura de cada ceja, tamaño de la pupila, hasta dónde baja el párpado, rubor y ojos cerrados
const ROSTRO = [
  [-4, -4, 4, -4, 1, 100, 1, 0],
  [16, 4, 2, -14, 0.95, 150, 0.25, 0],
  [-6, -16, 6, -16, 0.78, 100, 0.4, 0],
  [-8, -12, 8, -12, 1, 222, 1, 1],
  [4, 2, 2, -16, 1.06, 100, 0.7, 0],
  [-3, -11, 3, -11, 1.18, 100, 1, 0],
];

interface Pose { cara: number; ojoX: number; ojoY: number; izq: number; der: number; x: number; sube: number; inclina: number; ladeo: number; oreja: number; parpadeo: boolean }

const durante = (t: number, a: number, b: number) => lim((t - a) / 0.2) * lim((b - t) / 0.25);
const salto = (t: number, a: number, s: number) => Math.sin(Math.PI * lim((t - a) / s));
const cambia = (p: Pose, t: number, a: number, cara: Cara) => {
  if (Math.abs(t - a) < 0.06) p.parpadeo = true;
  if (t >= a) p.cara = CARAS[cara];
};

const GESTOS = {
  saluda: (t: number, p: Pose) => {
    const w = durante(t, 0, 1.7);
    p.der = 100 - 104 * w - 9 * w * Math.sin(t * 12);
    p.ladeo = 3 - 7 * w;
  },
  salta: (t: number, p: Pose) => {
    const g = durante(t, 0, 1.25);
    p.sube = 30 * salto(t, 0.1, 0.45) + 20 * salto(t, 0.6, 0.4);
    p.der = p.izq = 100 - 98 * g;
    p.cara = CARAS.festeja;
    cambia(p, t, 1.2, "feliz");
  },
  idea: (t: number, p: Pose) => {
    const d = durante(t, -0.2, 1.1);
    const h = durante(t, 1.1, 2.1);
    p.cara = CARAS.duda;
    p.x = 2.5 * d;
    p.ladeo = 3 - 12 * d;
    p.ojoX = 5 - 11 * d;
    p.der = 100 - 98 * h;
    p.sube = 24 * salto(t, 1.1, 0.42);
    cambia(p, t, 1.1, "sorpresa");
    cambia(p, t, 1.9, "feliz");
  },
  baila: (t: number, p: Pose) => {
    const o = durante(t, 0, 2.3);
    const s = Math.sin(t * 5.2);
    p.inclina = 8 * o * s;
    p.ladeo = 3 - 9 * o * s;
    p.sube = 8 * o * Math.abs(s);
    p.der = 100 - 98 * o * Math.max(0, s);
    p.izq = 100 - 98 * o * Math.max(0, -s);
  },
};
export type Gesto = keyof typeof GESTOS;

export class Panda {
  private g;
  private base = { cara: CARAS.feliz, ojoX: 0, ojoY: 0, izq: 100, der: 100 };
  private gesto_: { f: (t: number, p: Pose) => void; t: number } | null = null;
  private mira = [0, 0];
  private boca = 0;
  private ropa: string | null = null;
  private ropaT = -9;

  constructor(readonly svg: SVGSVGElement, private quieto: boolean) {
    this.ropa = svg.dataset.ropa ?? null; // ya vestido desde el servidor
    const una = (s: string) => svg.querySelector<SVGElement>(s)!;
    const todas = (s: string) => [...svg.querySelectorAll<SVGElement>(s)];
    this.g = {
      todo: una(".todo"), cabezas: todas(".cabeza"), orejas: todas(".oreja"), izq: una(".brazo-i"), der: una(".brazo-d"),
      palmas: todas(".palma"), mangas: todas(".manga"), pupilas: todas(".pupila"), parpados: todas(".parpado"), cerrados: una(".cerrados"),
      rubor: una(".rubor"), cejaI: una(".ceja-i"), cejaD: una(".ceja-d"), cejas: una(".cejas"), bocas: todas(".boca"), mechon: una(".mechon"),
      gorros: todas(".gorro"), pechos: todas(".pecho"),
    };
  }

  cara(c: Cara) { this.base.cara = CARAS[c]; }
  gesto(n: Gesto) { this.gesto_ = { f: GESTOS[n], t: performance.now() / 1e3 }; }
  /** Los dos brazos en alto, hasta que se bajen */
  brazos(arriba: boolean) { this.base.izq = this.base.der = arriba ? 0 : 100; }
  mirar(x: number, y: number) { this.base.ojoX = x; this.base.ojoY = y; }
  /** Mira hacia un punto de la pantalla */
  sigue(x: number, y: number) {
    const r = this.svg.getBoundingClientRect();
    const dx = x - (r.left + r.width / 2);
    const dy = y - (r.top + r.height * 0.35);
    const d = Math.hypot(dx, dy) || 1;
    const f = Math.min(1, d / 260);
    this.mirar((6 * f * dx) / d, (7 * f * dy) / d);
  }

  vestir(ropa: string) {
    if (ropa === this.ropa) return;
    this.ropa = ropa;
    this.ropaT = performance.now() / 1e3;
    this.g.pechos.forEach((n) => n.setAttribute("visibility", n.dataset.a === ropa ? "visible" : "hidden"));
    const manga = JSON.parse(this.svg.dataset.mangas!)[ropa] ?? TINTA;
    this.g.mangas.forEach((n) => n.setAttribute("stroke", manga));
  }

  /** Dibuja el instante `t` (s). `vida` va de 0 (quieto) a 1. Devuelve si todavía está haciendo algo. */
  dibuja(t: number, vida: number): boolean {
    const g = this.g;
    const p: Pose = { ...this.base, x: 0, sube: 0, inclina: 0, ladeo: 0, oreja: 0, parpadeo: false };
    this.mira = this.quieto ? [p.ojoX, p.ojoY] : [this.mira[0] + (p.ojoX - this.mira[0]) * 0.18, this.mira[1] + (p.ojoY - this.mira[1]) * 0.18];
    [p.ojoX, p.ojoY] = this.mira;
    if (this.quieto) this.gesto_ = null;
    if (this.gesto_) {
      const pasado = t - this.gesto_.t;
      if (pasado > 2.4) this.gesto_ = null;
      else if (pasado >= 0) this.gesto_.f(pasado, p);
    }

    const r = Math.sin(t * 1.9) * vida; // respira
    const [giroI, altoI, giroD, altoD, pupila, bajo, rubor, cerrados] = ROSTRO[p.cara];
    const pon = (n: SVGElement, v: string) => n.setAttribute("transform", v);
    const n = (v: number) => v.toFixed(2);

    pon(g.todo, `translate(${n(p.x)} ${n(-p.sube)}) rotate(${n(p.inclina)} 200 473) translate(200 473) scale(${(1 + 0.004 * r).toFixed(4)} ${(1 - 0.006 * r).toFixed(4)}) translate(-200 -473)`);
    g.cabezas.forEach((c) => pon(c, `rotate(${n(p.ladeo + 0.8 * r)} 200 268)`));
    const oreja = p.oreja + 1.2 * Math.sin(t * 1.9 - 0.7) * vida;
    pon(g.orejas[0], `rotate(${n(-oreja)} 128 110)`);
    pon(g.orejas[1], `rotate(${n(oreja)} 272 110)`);

    const der = p.der + 2 * r;
    const izq = p.izq + 2 * r;
    const brazo = (a: number) => `rotate(${n(a)} 274 299) translate(274 299) scale(${(1 - 0.2 * lim(a / 100)).toFixed(3)}) translate(-274 -299)`;
    pon(g.der, brazo(der));
    pon(g.izq, `translate(400 0) scale(-1 1) ${brazo(izq)}`);
    g.palmas[0].setAttribute("opacity", n(lim((74 - izq) / 34)));
    g.palmas[1].setAttribute("opacity", n(lim((74 - der) / 34)));

    pon(g.cejaI, `translate(0 ${altoI}) rotate(${giroI} 149 105)`);
    pon(g.cejaD, `translate(102 ${altoD}) rotate(${giroD} 149 105)`);
    [152, 248].forEach((x, i) => pon(g.pupilas[i], `translate(${n(p.ojoX)} ${n(p.ojoY)}) translate(${x} 170) scale(${pupila}) translate(${-x} -170)`));
    const parpadea = cerrados || p.parpadeo || (vida > 0.9 && (t + 0.9) % 3.1 < 0.13);
    const parpado = lim(((parpadea ? 199 : Math.min(150, bajo)) - 144) / 55);
    g.parpados.forEach((e) => e.setAttribute("height", n(55 * parpado)));
    g.cerrados.setAttribute("opacity", String(cerrados));
    g.rubor.setAttribute("opacity", n(0.55 * rubor));
    if (this.boca !== p.cara) {
      g.bocas.forEach((b, i) => b.setAttribute("visibility", i === p.cara ? "visible" : "hidden"));
      this.boca = p.cara;
    }

    // El gorro cae y rebota; al llegar tapa el mechón y las cejas
    const cae = this.quieto ? 1 : lim((t - this.ropaT - 0.15) / 0.4);
    const llega = cae >= 1 ? 1 : 1 + 2.9 * (cae - 1) ** 3 + 1.9 * (cae - 1) ** 2;
    let gorro: SVGElement | undefined;
    g.gorros.forEach((e) => {
      const este = e.dataset.a === this.ropa;
      e.setAttribute("visibility", este && cae > 0 ? "visible" : "hidden");
      if (este) { gorro = e; pon(e, `translate(0 ${n(-120 * (1 - llega))})`); }
    });
    const tapado = gorro && cae >= 1;
    g.mechon.setAttribute("visibility", tapado ? "hidden" : "visible");
    g.cejas.setAttribute("visibility", tapado && !("cejas" in gorro!.dataset) ? "hidden" : "visible");

    return !!this.gesto_ || cae < 1 || Math.abs(this.base.ojoX - this.mira[0]) > 0.1 || Math.abs(this.base.ojoY - this.mira[1]) > 0.1;
  }
}

/** Todos los pandas de una página comparten un reloj, que se apaga cuando no se ve ninguno. `alVer` avisa cuando uno aparece. */
export function manada(svgs: SVGSVGElement[], quieto: boolean, alVer?: (p: Panda) => void) {
  const pandas = new Map(svgs.map((s) => [s as Element, new Panda(s, quieto)]));
  const aLaVista = new Set<Element>();
  let corriendo = false;
  let par = false;
  const corre = (t: number) => {
    par = !par; // les bastan la mitad de los cuadros
    if (par || quieto) (quieto ? [...pandas.keys()] : aLaVista).forEach((s) => pandas.get(s)!.dibuja(t / 1e3, quieto ? 0 : 1));
    if (aLaVista.size && !document.hidden && !quieto) requestAnimationFrame(corre);
    else corriendo = false;
  };
  const despierta = () => {
    if (corriendo) return;
    corriendo = true;
    requestAnimationFrame(corre);
  };
  const ve = new IntersectionObserver((es) => {
    es.forEach((e) => {
      aLaVista[e.isIntersecting ? "add" : "delete"](e.target);
      if (e.isIntersecting) alVer?.(pandas.get(e.target)!);
    });
    despierta();
  }, { rootMargin: "0px 0px -8% 0px" });
  svgs.forEach((s) => ve.observe(s));
  document.addEventListener("visibilitychange", despierta);
  return { pandas, aLaVista, despierta };
}
