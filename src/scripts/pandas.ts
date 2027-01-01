// Da vida a los pandas de las páginas internas (PandaDice.astro). La portada tiene el suyo en portada.ts.
import type { Cara, Gesto } from "./panda";
// @ts-expect-error: "?interna" es una copia aparte de panda.ts. Si las dos páginas comparten el archivo, Vite lo saca del HTML
import { manada as todas } from "./panda?interna";
const manada: typeof import("./panda").manada = todas;

export function empieza() {
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nodos = [...document.querySelectorAll<HTMLElement>(".dice-panda")];
  const de = (n: HTMLElement) => n.querySelector<SVGSVGElement>(".panda")!;
  const saludo = new Map(nodos.map((n) => [de(n) as Element, n.dataset.gesto as Gesto | undefined]));
  const { pandas, aLaVista, despierta } = manada(nodos.map(de), quieto, (p) => {
    const g = saludo.get(p.svg);
    saludo.delete(p.svg);
    if (g) p.gesto(g);
  });

  nodos.forEach((n) => {
    const p = pandas.get(de(n))!;
    const globo = n.querySelector<HTMLElement>(".globo")!;
    const dice = (v?: string) => {
      if (v === undefined || globo.textContent === v) return;
      globo.textContent = v;
      if (!quieto) globo.animate([{ scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1 }], { duration: 380, easing: "cubic-bezier(.3,1.5,.5,1)" });
    };
    if (n.dataset.cara) p.cara(n.dataset.cara as Cara);
    dice(n.dataset.luego);
    n.addEventListener("dice", (e) => {
      const { frase, cara, gesto, ropa } = (e as CustomEvent<{ frase?: string; cara?: Cara; gesto?: Gesto; ropa?: string }>).detail;
      dice(frase);
      if (cara) p.cara(cara);
      if (gesto) p.gesto(gesto);
      if (ropa) p.vestir(ropa);
      despierta();
    });
  });

  // Con mouse, los que se ven siguen el puntero
  if (matchMedia("(hover: hover)").matches && !quieto) addEventListener("pointermove", (e) => {
    aLaVista.forEach((s) => pandas.get(s)!.sigue(e.clientX, e.clientY));
  }, { passive: true });
  despierta();
}
