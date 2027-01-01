// El último proceso con cuadro de vacantes publicado. Lo usan la guía (admision-unc.astro) y la portada (index.astro):
// se actualiza aquí una sola vez por ciclo, solo con documentos oficiales de la UNC.
export const PROCESO = "2026-II";

// Tabla 02, Distribución de vacantes 2026-II (16 de julio de 2026): [carrera, ordinario, CEPUNC, total]
export type Fila = [string, number, number, number];
export const vacantes: { sede: string; filas: Fila[] }[] = [
  {
    sede: "Cajamarca",
    filas: [
      ["Administración", 23, 15, 50],
      ["Agronomía", 17, 12, 40],
      ["Biología y Biotecnología", 15, 7, 23],
      ["Contabilidad", 22, 15, 50],
      ["Derecho", 21, 13, 45],
      ["Economía", 23, 15, 50],
      ["Educación: Ciencias Naturales, Química y Biología", 13, 8, 25],
      ["Educación: Primaria", 13, 8, 25],
      ["Educación: Inglés y Español", 13, 8, 25],
      ["Educación: Lenguaje y Literatura", 13, 8, 25],
      ["Educación: Matemática y Física", 13, 8, 25],
      ["Enfermería", 18, 11, 35],
      ["Ingeniería Civil", 30, 18, 60],
      ["Ingeniería de Minas", 17, 9, 30],
      ["Ingeniería de Sistemas", 24, 13, 44],
      ["Ingeniería en Industrias Alimentarias", 17, 10, 33],
      ["Ingeniería Forestal", 12, 9, 30],
      ["Ingeniería Geológica", 13, 8, 25],
      ["Ingeniería Hidráulica", 14, 7, 24],
      ["Ingeniería Zootecnista", 12, 8, 25],
      ["Medicina Humana", 26, 14, 45],
      ["Medicina Veterinaria", 13, 9, 30],
      ["Obstetricia", 14, 9, 30],
      ["Sociología", 13, 10, 33],
      ["Turismo y Hotelería", 14, 10, 32],
    ],
  },
  { sede: "Jaén", filas: [["Enfermería", 10, 6, 20], ["Ingeniería Civil", 11, 7, 23], ["Ingeniería Forestal", 15, 9, 30]] },
  { sede: "Chota", filas: [["Contabilidad", 13, 11, 35], ["Enfermería", 25, 0, 35]] },
  { sede: "Celendín", filas: [["Ingeniería Ambiental", 18, 9, 30], ["Ingeniería Sanitaria", 10, 5, 17]] },
  { sede: "Cajabamba", filas: [["Ingeniería en Industrias Alimentarias", 10, 0, 15]] },
  { sede: "Bambamarca", filas: [["Ingeniería en Agronegocios", 6, 4, 12]] },
];

/** Vacantes por sede de una carrera de carreras.json, contando todas las modalidades: [["Cajamarca", 60], ["Jaén", 23]] */
export const porSede = (carrera: string): [string, number][] => {
  const llano = (v: string) => v.replace(/[:-]/g, " ").replace(/ y /g, " ").replace(/\s+/g, " ").trim(); // los nombres de Educación se escriben distinto en cada lista
  const sedes = vacantes.flatMap((v) => v.filas.filter((f) => llano(f[0]) === llano(carrera)).map((f): [string, number] => [v.sede, f[3]]));
  if (!sedes.length) throw new Error(`Sin vacantes para ${carrera}: revisa src/data/proceso.ts`);
  return sedes;
};
