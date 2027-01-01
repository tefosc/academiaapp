// El borde de la barra dobla lo que pasa por detrás, como una lente (la idea viene de github.com/shuding/liquid-glass, MIT).
// Solo en computadora y en Chrome, Edge u Opera: Safari y Firefox no deforman el fondo con un filtro SVG, y Safari
// puede fallar si se le pide (bugs.webkit.org/show_bug.cgi?id=245510). Ahí queda el vidrio de global.css, que es el de todos.
const SVG = "http://www.w3.org/2000/svg";
const RADIO = 24;
const BISEL = 13; // hasta dónde entra la curva, desde el borde (px)
const DOBLA = 30; // cuánto corre la imagen en el mismo borde (px)

/** Un mapa del tamaño de la pieza. Rojo y verde: hacia dónde mirar, siempre hacia dentro porque fuera no hay imagen.
    Azul: cuánto se esmerila. El centro va esmerilado para que el menú se lea; el borde queda nítido y doblado */
function mapa(w: number, h: number) {
  const c = Object.assign(document.createElement("canvas"), { width: w, height: h });
  const x = c.getContext("2d")!;
  const im = x.createImageData(w, h);
  for (let j = 0, k = 0; j < h; j++) for (let i = 0; i < w; i++, k += 4) {
    const px = i + 0.5 - w / 2;
    const py = j + 0.5 - h / 2;
    const ex = Math.abs(px) - w / 2 + RADIO;
    const ey = Math.abs(py) - h / 2 + RADIO;
    const esquina = ex > 0 && ey > 0;
    const l = Math.hypot(ex, ey) || 1;
    const nx = esquina ? ex / l : ex > ey ? 1 : 0;
    const ny = esquina ? ey / l : ex > ey ? 0 : 1;
    const dentro = RADIO - (esquina ? l : Math.max(ex, ey));
    const t = Math.min(1, Math.max(0, 1 - dentro / BISEL));
    const m = 1 - Math.sqrt(1 - t * t);
    im.data[k] = 128 - 127 * Math.sign(px) * nx * m;
    im.data[k + 1] = 128 - 127 * Math.sign(py) * ny * m;
    im.data[k + 2] = 255 * Math.min(1, (1 - t) * 1.6);
    im.data[k + 3] = 255;
  }
  x.putImageData(im, 0, 0);
  return c.toDataURL();
}

export function lente(piezas: HTMLElement[]) {
  if (!("userAgentData" in navigator) || !matchMedia("(min-width: 900px)").matches) return;
  const svg = document.createElementNS(SVG, "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.style.cssText = "position:absolute;width:0;height:0";
  document.body.append(svg);
  const ajusta = new ResizeObserver((es) => es.forEach(({ target }) => {
    const n = piezas.indexOf(target as HTMLElement);
    const { offsetWidth: w, offsetHeight: h } = target as HTMLElement;
    svg.querySelector(`#lente-${n}`)?.remove();
    if (!w) return;
    svg.insertAdjacentHTML("beforeend", `<filter id="lente-${n}" filterUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}" color-interpolation-filters="sRGB"><feImage href="${mapa(w, h)}" width="${w}" height="${h}" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="${DOBLA * 2}" xChannelSelector="R" yChannelSelector="G" result="d"/><feGaussianBlur in="d" stdDeviation=".8" result="borde"/><feGaussianBlur in="SourceGraphic" stdDeviation="11"/><feComponentTransfer result="b"><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer><feColorMatrix in="m" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0 0" result="k"/><feComposite in="b" in2="k" operator="in" result="centro"/><feMerge><feMergeNode in="borde"/><feMergeNode in="centro"/></feMerge></filter>`);
    (target as HTMLElement).style.backdropFilter = `url(#lente-${n}) saturate(1.8)`;
  }));
  piezas.forEach((p) => ajusta.observe(p, { box: "border-box" }));
}
