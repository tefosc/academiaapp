// Puntajes de ingreso por carrera y sede, para /puntajes-ingreso-unc/ y el enlace de la portada.
// Salen de las listas de resultados por orden de mérito de la UNC, examen por examen. Solo totales: nunca nombres, códigos ni DNI.
// Al salir un examen nuevo: una línea más en `examenes` y un valor más al final de cada lista de puntajes.json.
//   min, max: puntaje más bajo y más alto que alcanzó vacante en la lista ordinaria · post: cuántos postularon · aptos: cuántos
//   alcanzaron vacante, contando todas las modalidades del examen general · null: no tenemos esa lista.
// Empieza en 2023 porque en 2021 y 2022 los puntos se contaban de otra forma (la mitad de esos puntajes no sale con +8, +6 y −0,51).
import filas from "./puntajes.json";
import carreras from "./carreras.json";

// Nombre del proceso según el encabezado de cada lista. En 2023-I hubo dos exámenes y los dos se llaman así
export const examenes = [
  { id: "2023-I", nota: "primer examen", dia: "2023-01-22" },
  { id: "2023-I", nota: "segundo examen", dia: "2023-04-30" },
  { id: "2024-I", nota: "", dia: "2024-04-14" },
  { id: "2024-II", nota: "", dia: "2024-09-08" },
  { id: "2025-I", nota: "", dia: "2025-03-30" },
  { id: "2025-II", nota: "", dia: "2025-08-10" },
  { id: "2026-I", nota: "", dia: "2026-04-05" },
  { id: "2026-II", nota: "", dia: "2026-09-06" },
];
export const ULTIMO = examenes.length - 1;

const llano = (v: string) => v.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z]+/g, "-");
const primera = (carrera: string) => filas.find((f) => f.carrera === carrera)!.sede;
/** Con qué se enlaza una carrera: /puntajes-ingreso-unc/#carrera=derecho. La sede va solo si no es la primera: enfermeria-jaen */
export const llave = (carrera: string, sede = primera(carrera)) => llano(carrera) + (sede === primera(carrera) ? "" : "-" + llano(sede));

export const puntajes = filas.map((f) => {
  const c = carreras.find((x) => x.nombre === f.carrera);
  if (!c) throw new Error(`"${f.carrera}" no está en carreras.json: revisa puntajes.json`);
  if ([f.min, f.max, f.post, f.aptos].some((l) => l.length !== examenes.length)) throw new Error(`Faltan exámenes en ${f.carrera}, ${f.sede}`);
  return { ...f, llave: llave(f.carrera, f.sede), modulo: c.modulo, atuendo: c.atuendo };
});

/** 434.31 → "434,31" */
export const num = (v: number) => v.toFixed(2).replace(".", ",");

/** Para la portada: el último corte de una carrera en su primera sede, de qué examen es y cuánto cambió */
export const ultimo = (carrera: string): [corte: number, donde: string, cambio: string] => {
  const { min, sede } = filas.find((f) => f.carrera === carrera)!;
  const i = min.findLastIndex((v) => v !== null);
  const antes = min.slice(0, i).findLast((v) => v !== null);
  const d = antes == null ? 0 : min[i]! - antes;
  const n = Math.round(Math.abs(d));
  return [min[i]!, `${examenes[i].id} de ${sede}`, n ? `${d > 0 ? "Subió" : "Bajó"} ${n} ${n === 1 ? "punto" : "puntos"}.` : "Casi igual."];
};
/** Nombre corto para el celular */
export const breve = (v: string) => v.replace(/^Ingeniería/, "Ing.").replace(/^Educación:?/, "Educ.").replace("Ciencias Naturales", "CC. NN.");
