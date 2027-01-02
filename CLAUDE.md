# CLAUDE.md — AcademIA Landing

## Language

Always respond in Spanish.

## Project

Landing page de AcademIA en Astro. Deploy a GitHub Pages con dominio `academiaquest.app`
(antes `academiaapp.online`, migrado en sept. 2026; ese dominio ahora solo redirige al nuevo).
Repo: https://github.com/tefosc/academiaapp

## Brand

- App: AcademIA (preparación examen admisión UNC, Cajamarca, Perú)
- Colores (los de la app, `MiAppTesis/src/theme/colors.js`; en la web están en `src/styles/global.css`): azul #1e3a8a, fondo claro #fafaf7, ámbar #f59e0b (acción principal; presionado #dc8c06, texto encima #3a2a05), agua #b9caf3 y #8fa9ea, celeste #dbe5f9, menta #d5f0ea, crema #fdecc8, acierto #2dd4bf, fallo #f87171
- Colores planos, sin degradados ni sombras (la única excepción es la cabecera, que es de vidrio). Formas llenas y grandes, donde el tamaño o el relleno es el dato
- Texto blanco sobre ámbar no se lee: usar #3a2a05
- Tipografía: Gabarito (títulos y botones) y Public Sans (textos), variables, en `public/fonts`
- Colores de módulo: A #b9caf3, B #fbc9c4, C #ffdc94, D #b7e6c4, E #a9eae0. El ámbar se guarda para la app; en la web el botón principal es azul
- Tono: directo, académico, cálido. Sin emojis
- Comillas normales ("así") en todos los textos, nunca las angulares

## Lo que la web no puede decir

- Que es oficial de la UNC o tiene su aval. El aviso de proyecto independiente va siempre visible
- Que asegura o aumenta las probabilidades de ingresar. Se dice "afinidad", nunca "probabilidad de ingreso": es una guía para estudiar
- Que funciona sin internet, o que usa un "banco oficial"
- Cifras de usuarios, calificaciones, resultados o testimonios que el dueño no haya dado. Toda cifra de muestra se presenta como ejemplo
- Fechas o vacantes que no salgan de https://admisionpregrado.unc.edu.pe o de la página de Facebook que enlaza la web de la UNC (facebook.com/unc.edu.pe; aceptada por el dueño el 31-dic-2026 para el cronograma 2027-I), siempre citando la fuente

## Stack

- Astro (output: static)
- Sin frameworks UI ni librerías: HTML, CSS y JS propios en componentes Astro
- CSS y JS van dentro del HTML (`astro.config.mjs`); nada externo en el `<head>`
- Deploy: cada cambio en `main` se publica solo (GitHub Actions → rama gh-pages → dominio custom)

## Páginas

Las direcciones `/docs/...` las abren la app y las tiendas: no cambiarlas.

- `/` → portada
- `/404` → página de error, con forma de pregunta del examen. Va con `oculta` en `Layout` para que no salga en buscadores
- `/admision-unc/` → guía del examen de admisión UNC (los datos de cada ciclo están al inicio del archivo y en `src/data/proceso.ts`; solo de fuentes oficiales)
- `/puntajes-ingreso-unc/` → puntaje mínimo de ingreso por carrera y sede, de 2023 en adelante. Los datos están en `src/data/puntajes.ts` y `puntajes.json`
- `/docs/privacy-policy/`, `/docs/terms-of-use/`, `/docs/delete-account/` → legales, con la plantilla `src/layouts/Documento.astro`
- `/docs/reset-password/` → restablecer contraseña (lógica JS con el hash de Supabase). Es un `.html` suelto a propósito: no depende de la plantilla. No está en el sitemap. El mínimo de caracteres (`MINIMO`) es el mismo de la app (`MIN_PASSWORD_LENGTH`, 8): si cambia allá, cambia aquí. La librería de Supabase viene de jsDelivr y, si no responde, de unpkg

## La portada

"Quiero estudiar ___ en la UNC." El visitante elige su carrera y el panda postula con él. El recorrido completo y las reglas de diseño están en `maquetas/PROMPT-REDISENO-2.md`.

- `src/pages/index.astro` → el contenido. Las cifras de ejemplo están al inicio del archivo
- `src/scripts/portada.ts` → lo que se toca y los pasos. Nunca detiene ni dirige el scroll
- Cinco pasos (`.paso`), cada uno con su texto y su teléfono. En celular van uno debajo de otro, con el teléfono entero; en computadora los cinco teléfonos comparten lugar (sticky) y parece uno solo que cambia de pantalla. El panda se muda al que toca. En computadora el primer paso llena la pantalla y los demás ocupan la mitad (`--alto`): una pantalla entera por paso dejaba demasiado vacío
- `src/components/pantallas/` → las pantallas de la app, dibujadas en HTML y SVG. Sin videos ni capturas: se veían borrosos. Mandan el código de MiAppTesis (versión 1.0.6, 31-dic-2026) y no las capturas de `promo/web`, que son anteriores al Home con cerros y nubes. Cada archivo dice de qué componentes de la app sale; si una pantalla cambia allá, se actualiza aquí
- `src/styles/telefono.css` → sus estilos, en `--d`: un punto de la app en un celular de 411 de ancho. Los números son los mismos que en los estilos de la app. Los colores también se copian de su código: en las capturas salen un poco corridos. La sombra de la barra y de la tarjeta del repaso son de la app; el resto de la web sigue sin sombras. Son estilos de toda la página: una clase nueva en la portada no puede llamarse igual que una de las pantallas
- Su letra es la de la app: la del sistema en iPhone y Roboto (`public/fonts/roboto-app-var.woff2`, solo con las letras del español) en lo demás. Sus íconos son los de la app (`src/data/iconos.ts`) y el agua se calcula igual (`src/data/agua.ts`)
- Lo único que cambia frente a la app, a propósito: no se dibuja la barra de estado del teléfono, la pregunta tiene la letra algo más grande y se corrige al tocar (en la app, al terminar la práctica). Son tres preguntas de ejemplo, en `Pregunta.astro`
- `src/components/Selector.astro` y `src/styles/selector.css` → el panel para elegir carrera: un área a la vez y un buscador. En la portada solo se ven cinco carreras con su nombre; nunca las 28 juntas
- `src/components/Panda.astro` y `src/scripts/panda.ts` → el panda de la app, copiado de `PandaMascot.js` y `pandaPose.js`. No redibujarlo: si cambia en la app, se vuelve a copiar. Siempre está sentado, apoyado o asomado en algo; nunca suelto. En las páginas internas se pone con `PandaDice.astro`
- `src/components/Tiendas.astro` → los sellos oficiales de App Store y Google Play (`public/tiendas`), sin cambios: no se redibujan, no se recolorean ni se animan; los dos del mismo alto y con un cuarto de ese alto libre alrededor. Los créditos de las marcas van en el pie
- `#voces` en `index.astro` → los testimonios, textuales y con permiso (confirmado por el dueño el 31-dic-2026). No se editan ni se añaden otros sin que él los dé. Van sin tarjetas: texto grande y un lápiz que va a cada `<mark>` cuando aparece y lo subraya. Si su sitio ya no está a la vista, aparece junto a la frase y se va: no cruza la pantalla de ida y vuelta
- `#puntajes` (`.ultima`) → con cuánto se alcanzó la última vacante de la carrera elegida. El título es una frase que termina en el número, el número es lo más grande y los decimales son el escalón donde está el panda, sin tocar las cifras grandes. La coma lleva su propio espacio, aquí y en `.corte` de la otra página: pegada no se lee. Sale de `ultimo()` en `puntajes.ts` (se actualiza solo con `puntajes.json`). No es una cifra de ejemplo: por eso dice de qué examen y sede es. Al tocar el botón, el número viaja a su lugar en la otra página (`view-transition-name: puntaje`), que se abre ya con esa carrera puesta (`de-golpe`)
- Los pandas de la portada se toman por su orden en el HTML (`portada.ts`, línea de `manada`): si se añade uno, se añade ahí
- Nada de tarjetas genéricas (título, texto y flecha): cada bloque muestra algo propio. "Gratis" es una cuenta que se imprime; la guía enseña las vacantes de la carrera elegida en bloques donde el ancho es el número, con el panda sentado encima
- `src/data/proceso.ts` → las vacantes del último proceso, con fuente oficial. Las usan la portada y la guía: se actualizan ahí una sola vez
- El panel de carreras se cierra con `cierra()`, nunca con `panel.close()` directo: primero sale y después se cierra, porque Safari lo quita de golpe
- `src/data/` → carreras (dibujo, módulo y atuendo), frases del panda, atuendos, módulos y enlaces de las tiendas
- Movimiento, cada uno con un motivo: el dibujo de la carrera vuela a su lugar, el panda pasa de un teléfono a otro, cada pantalla se arma al llegar, las 90 preguntas viajan de una materia a otra al cambiar de módulo y los textos cortos se cruzan con un difuminado breve. El difuminado solo va en textos cortos: en áreas grandes traba los celulares modestos

Tiene que seguir cumpliendo: menos de 500 KB en la primera carga, todo legible sin JavaScript y con movimiento reducido, y "Descargar" abre la tienda de cada celular (`data-tienda`, en `Layout.astro`).

## Los puntajes de ingreso

`src/pages/puntajes-ingreso-unc.astro`. Se elige una carrera y toda la página la sigue: las columnas (una por examen, la altura es el puntaje), la lista, los cambios y la tabla.

- Salen de las listas de resultados de la UNC que guarda el dueño (`../Resultados de examenes UNC`, solo lectura). Aquí entran solo totales por carrera: nunca nombres, códigos ni DNI
- Al salir un examen: una línea en `examenes`, un valor al final de cada lista de `puntajes.json`, la fecha en `actualizado.js`, y en la página los textos que nombran meses (los números se calculan solos). Las columnas, los años y las notas de `.anios` suponen dos exámenes por año
- 2021 y 2022 no entran: esas listas cuentan los puntos de otra forma y no se pueden comparar
- El corte es el de la "lista ordinaria", no el de la "modalidad ordinaria": en esa lista también entran, por puntaje, personas que postularon por otra modalidad. "Postularon" cuenta personas (`postulantes_unicos`), no filas
- Se dice "alcanzó vacante" o "quedó apto" y siempre en pasado. Nunca "necesitas", "te alcanza" ni "probabilidad": el corte cambia en cada examen
- Se enlaza una carrera con `/puntajes-ingreso-unc/#carrera=derecho` (`llave()` en `puntajes.ts`); la portada lleva a la elegida
- La barra de "mi puntaje" es la regla de la lista de abajo: las dos usan `--p` y `LARGO`. Se mueve con la bolita o arrastrando al panda. El panda va dentro de la columna en la que se sienta (`lleva()` lo pasa a otra)
- La recopilación va firmada por AcademIA, sin nombres de personas: a la vista en el `<tfoot>` de la tabla (con la dirección completa, para que viaje si la copian) y como `Dataset` en los datos para buscadores. Las dos dicen lo mismo. Nada de texto escondido: Google lo castiga
- El selector de carrera lleva `data-nosnippet`: sin eso, Google resume la página con la lista de carreras en vez de con el dato. No ponerlo en la tabla ni en el texto: de ahí saca las cifras y la cita
- Su imagen para compartir es propia, `public/og-puntajes-v1.png`, y muestra los puntajes de Medicina: al salir un examen se hace otra con nombre nuevo
- No está en el menú de arriba: un quinto enlace choca con el panda de la portada y no cabe a 900 px. Se llega desde la portada, la guía y el pie

## Página interna nueva

- Ancho: la página llega a 1440 px contando los márgenes (1280 de contenido). Lo da `padding-inline: var(--margen)`; el color de fondo sí sigue hasta los bordes
- El color de arriba llega hasta la barra de estado del celular (`src/scripts/barra.ts`). Safari la pinta con el fondo de `<body>`, así que ese fondo cambia con la sección; el de la página lo pone `<main>`. Una sección con color propio dice cuál es con `--barra` (siempre un `#rrggbb`), y si la página no empieza en celeste se pasa `color` a `Layout`. Nada fijo o pegajoso del ancho de la pantalla puede tocar los primeros 4 px: Safari le copia el color una vez y la barra de estado deja de cambiar (pasó con la cabecera)
- La cabecera está siempre a la vista en todas las páginas, para que "Descargar" quede a mano: no se esconde al bajar. Al llegar por un enlace, el título cae debajo de ella (`--libre` en `global.css`): una sección nueva con `id` lleva su `scroll-margin-top`. Nada importante se queda quieto detrás, tampoco el panda
- La cabecera es de vidrio, como en iOS, para que se distinga también sobre fondo blanco (`.cab > *` en `global.css`): deja pasar el color de atrás y se separa con un filo claro y una sombra suave. Es el mismo vidrio en todos los navegadores. En computadora con Chrome o Edge, `src/scripts/lente.ts` además dobla la imagen en el borde; Safari y Firefox no pueden, y en Safari ni se intenta porque puede fallar. El vidrio no se usa en otras partes
- Nada de la cabecera lleva `view-transition-name`: se copiaría sin lo que tiene detrás y el vidrio sale gris un instante. Tocar el logo en la portada sube al inicio sin recargar, así no se pierde la carrera elegida
- El menú señala dónde estás con una pastilla del color de la carrera que se desliza de un enlace a otro (`.menu::before` en `global.css`, con anclas de CSS; donde no las hay, se pinta el enlace). En la portada cada sección dice cuál es su enlace con `data-menu="/#carreras"`, o vacío si no está en el menú: una sección nueva lo lleva. En las demás páginas se señala sola
- Su dirección se añade en `src/data/actualizado.js` con la fecha del último cambio de contenido: sale en el sitemap y en la guía ("Revisado el…")
- `<Cabecera />` y `<Pie />` son de todas las páginas: se añade una línea en su lista
- Para leer: `Documento.astro` con `title`, `description`, `h1` y `color` (A a E)
- Con diseño propio: `Layout` + `Cabecera` + `<main>` que empieza con `.tapa` (el bloque de color del título) + `Pie`, como `admision-unc.astro`
- El panda va en todas las páginas internas con diseño propio, donde ayude a entender algo (resume, avisa o responde a lo que se toca), y al final, sentado en el pie. No va en tablas ni en listas de datos. Se pone con `<PandaDice frase="…" gesto="saluda" clase="…" />` (con `viste`, también cambia de ropa) dentro de algo con `position: relative`, y la página le da ancho y lugar. Lo que dice sale de la propia página: no añade datos. Ejemplo completo: `admision-unc.astro` (tarjeta, calendario, puntajes, preguntas y cierre)
- Las preguntas frecuentes van de una en una (`.faq` en `admision-unc.astro`): al abrir una se cierra la otra, y la abierta se cierra al tocarla. Sin JavaScript lo hace `name="pregunta"`
- Entre secciones, 96 px como máximo
- Un color por módulo en toda la web: `data-modulo="A"` a `"E"` pone `--m` (fondo) y `--f` (forma)

## Imagen para compartir

`public/og-v4.png`. Las redes guardan la imagen por su dirección: un diseño nuevo lleva nombre nuevo. `og-v2.png` y `og-v3.png` se quedan porque las usan enlaces ya compartidos.
