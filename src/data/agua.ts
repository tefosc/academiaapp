// El agua de la app (MiAppTesis, src/utils/homeLevel.js): hasta dónde llega y la forma de sus olas.
// Todo en puntos de una pantalla de 411 de ancho, contados desde debajo de la barra de estado del teléfono.

const FONDO = 880.7;
const LLENO = 133.7; // hasta aquí llega con 100 %
const FRASE = [506.1, 550.4]; // "de lo que pide tu carrera": el agua no la corta, queda entera dentro o fuera

/** Dónde queda la superficie con un nivel de 0 a 100. */
export const superficie = (nivel: number) => {
  const y = FONDO - ((FONDO - LLENO) * nivel) / 100;
  const [a, b] = FRASE;
  return +(y > a && y < b ? (y - a < b - y ? a : b) : y).toFixed(1);
};

/** Letra del nombre de la carrera: los largos van más chicos y en dos renglones. */
export const largoDe = (nombre: string) => (nombre.length <= 22 ? 1 : nombre.length <= 40 ? 2 : 3);

/** Dos olas hacia el mismo lado y a distinto paso: la de atrás asoma sobre la del agua. */
export const OLAS = {
  atras: { largo: 330, media: 11, alto: 6, giro: 0.8, s: 13 },
  delante: { largo: 236, media: 6, alto: 5, giro: 2.1, s: 7.2 },
};
export const ANCHO = 412;
export const CRESTA = 18;
const PASO = 6;

/** Se repite cada `largo`: correrla ese tanto y volver a empezar no se nota. */
export const ola = ({ largo, media, alto, giro }: (typeof OLAS)["atras"]) => {
  const puntos = [];
  for (let x = 0; x < ANCHO + largo + PASO; x += PASO) {
    const a = (2 * Math.PI * x) / largo;
    puntos.push(`${x} ${(CRESTA - media - (alto * (Math.sin(a) + 0.28 * Math.sin(2 * a + giro))) / 1.28).toFixed(1)}`);
  }
  return `M0 ${CRESTA}L${puntos.join("L")}V${CRESTA}Z`;
};
