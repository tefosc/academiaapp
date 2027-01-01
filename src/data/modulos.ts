// Reglamento General del Proceso de Admisión (Res. C.U. 572-2025-UNC): carreras art. 32, preguntas por área arts. 34 y 35.
// La distribución coincide con los exámenes tomados de 2025-I a 2026-II.
// La usan la portada y la guía /admision-unc/. No cambia en cada ciclo, solo si cambia el reglamento.

export const areas = [
  { id: "raz", nombre: "Razonamiento", corto: "Razonamiento" },
  { id: "mat", nombre: "Matemática", corto: "Matemática" },
  { id: "cie", nombre: "Ciencias", corto: "Ciencias" },
  { id: "len", nombre: "Lenguaje y Literatura", corto: "Lenguaje" },
  { id: "soc", nombre: "Sociales", corto: "Sociales" },
];

// `n` son las preguntas de cada área, en el orden de `areas`; suman 90
export const modulos = [
  { letra: "A", nombre: "Ingenierías y Ciencias Económicas", carreras: "Administración, Contabilidad, Economía e Ingenierías Civil, de Minas, de Sistemas, Geológica, Hidráulica y Sanitaria", n: [30, 30, 12, 10, 8] },
  { letra: "B", nombre: "Ciencias de la Salud", carreras: "Medicina Humana y Medicina Veterinaria", n: [30, 10, 28, 12, 10] },
  { letra: "C", nombre: "Ciencias Sociales y Educación", carreras: "Derecho, Sociología, Turismo y Hotelería, y todas las especialidades de Educación", n: [30, 12, 12, 20, 16] },
  { letra: "D", nombre: "Ciencias Agrarias", carreras: "Agronomía e Ingenierías Ambiental, Forestal, Zootecnista, en Agronegocios y en Industrias Alimentarias", n: [30, 16, 24, 12, 8] },
  { letra: "E", nombre: "Ciencias Biológicas", carreras: "Biología y Biotecnología, Enfermería y Obstetricia", n: [30, 10, 28, 12, 10] },
];
