// El color de lo que está arriba de la pantalla sigue hasta la barra de estado del celular.
// Safari (iOS 26 en adelante) toma el fondo de <body>; los demás navegadores, la etiqueta theme-color.
// Si algo fijo del ancho de la pantalla toca los primeros 4 px, Safari usa ese color y no el de <body>: la cabecera empieza más abajo.
// Cada sección dice su color con --barra (global.css y portada.css); si no lo dice, es el del papel.
const velo = [11, 18, 32]; // lo que oscurece el fondo cuando se abre un panel: rgb(11 18 32 / .55)
const secciones = [...document.querySelectorAll<HTMLElement>(".tapa, .paso, main > *, .pie")];
const arriba = new Set<Element>();

const pinta = (ms = 0) => {
  const esta = secciones.filter((s) => arriba.has(s)).pop();
  if (!esta) return;
  let color = getComputedStyle(esta).getPropertyValue("--barra").trim();
  if (document.querySelector("dialog[open]:not([data-closing])"))
    color = "#" + velo.map((v, i) => Math.round(parseInt(color.slice(1 + 2 * i, 3 + 2 * i), 16) * 0.45 + v * 0.55).toString(16).padStart(2, "0")).join("");
  document.body.style.transition = ms ? `background-color ${ms}ms cubic-bezier(.2,.8,.2,1)` : "";
  document.body.style.backgroundColor = color;
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!.content = color;
};

if ("IntersectionObserver" in window) {
  const ojo = new IntersectionObserver((es) => {
    es.forEach((e) => arriba[e.isIntersecting ? "add" : "delete"](e.target));
    pinta();
  }, { rootMargin: "0px 0px -99.9% 0px" });
  secciones.forEach((s) => ojo.observe(s));
}
// La portada avisa cuando cambia de color sin que nadie baje: otra carrera, otro paso o el panel abierto
addEventListener("barra", (e) => pinta((e as CustomEvent<number>).detail));
