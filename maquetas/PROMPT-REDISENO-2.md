# Prompt de diseño: portada de AcademIA, segunda versión

## Rol

Eres director de diseño de producto. Has lanzado apps de estudio que usan millones de adolescentes. Sabes que una portada se decide en cinco segundos: si no se entiende qué es, o si aburre, cierran la pestaña. Diseñas interfaces alegres que se sienten bien hechas, y no aceptas un elemento que no tenga una razón para estar ahí.

## Por qué falló la versión anterior

1. **El panda no tenía papel.** Flotaba en agua celeste sin relación con el texto ni con la app.
2. **La app no aparecía.** La primera pantalla vendía una app sin mostrarla.
3. **Era seria y vacía.** Azul oscuro de lado a lado, texto blanco y mitad de pantalla sin nada.
4. **Cada sección era una lámina suelta.** Nada llevaba a la siguiente.

## Para quién y para qué

- **Quién:** postulantes de 16 a 20 años de Cajamarca, en un celular modesto y con mala señal. A veces, sus padres.
- **Trabajo de la página:** que en cinco segundos digan "es una app para practicar para la UNC", sonrían y la descarguen.

## La idea

**"Quiero estudiar ___ en la UNC." El panda postula contigo.**

El titular lo completa el visitante. Al elegir su carrera, la página entera se vuelve suya:

- el panda se viste de esa carrera y responde "Yo también";
- detrás aparece el dibujo gigante de esa carrera;
- el teléfono muestra la app con esa carrera;
- el color de la página cambia al de su módulo.

El panda ya no decora: es el compañero de estudio. Está **sentado sobre el teléfono**, mira la pantalla y reacciona a lo que haces. Nunca flota y nunca aparece sin algo que decir o hacer.

## Un solo recorrido

El teléfono se queda en su sitio mientras bajas y su pantalla va cambiando: inicio, práctica, pregunta, repaso, simulacro. Bajar por la página es recorrer la app. Lo hace `position: sticky`; el scroll nunca se detiene ni se dirige.

| Tramo | Qué pasa | Qué hace el visitante |
|---|---|---|
| Inicio | Titular, teléfono, panda, descarga | Elige su carrera |
| Práctica | Las burbujas: la más grande es lo que más te falta | Mira |
| Pregunta | La pregunta está dentro del teléfono | Responde ahí mismo |
| Repaso | Lo que fallas vuelve a los 3, 7 y 16 días | Mira |
| Simulacro | El resultado de un simulacro | Mira |
| Tu examen | Las 90 preguntas reales, agrupadas por materia | Cambia de módulo y las bolitas se reordenan |
| Bloques | Afinidad, test vocacional y guía del examen | Contesta una pregunta del test |
| Cierre | El panda celebra | Descarga |

## Sistema visual

- **Un color por módulo.** A celeste, B coral, C ámbar claro, D verde, E turquesa. Son colores de la app. Sirven aquí y servirán en cada página interna: la de una carrera llevará el color de su módulo.
- **Azul marino para leer, claro para respirar.** El azul #1e3a8a pasa a ser tinta y bloque puntual, no el fondo de todo.
- **Letra:** Gabarito para títulos y botones. Es redonda, firme y alegre; la crearon para una plataforma brasileña de exámenes de ingreso. Public Sans se queda en los textos largos.
- **Forma:** bloques grandes de color plano, esquinas amplias, ilustraciones macizas a gran escala. Sin degradados, sin sombras, sin líneas finas.
- **Tamaño como dato:** lo que más pesa en el examen se ve más grande.

## Movimiento

Cada efecto tiene un motivo:

- **Shared element:** el dibujo sale de la fila y crece hasta quedar detrás del teléfono; las 90 bolitas viajan de una materia a otra.
- **Magnification:** la fila de 28 carreras crece bajo el cursor o al pasar por el centro.
- **Crossfade:** pantallas del teléfono, nombre de la carrera y cifras.
- **Blur:** solo al cruzar textos cortos.

Con movimiento reducido, todo aparece ya en su sitio.

## Textos

Se habla de tú, en frases cortas, con algo de humor. El panda usa globos de pocas palabras. Sin emojis, sin frases de folleto.

Prohibido decir o insinuar: que es oficial de la UNC, que asegura el ingreso, "probabilidad de ingreso", que funciona sin internet, "banco oficial", cifras de usuarios o testimonios. Las cifras de muestra se señalan como ejemplo. El aviso de proyecto independiente siempre está a la vista.

## Pensada para crecer

La cabecera lleva menú y el pie, columnas. Colores, botones, bloques y teléfono son piezas reutilizables, para que cada página interna nueva se arme con ellas.

## Criterios de aceptación

1. **Cinco segundos:** la primera pantalla, sola, dice qué es, para quién y cómo descargarla, y muestra la app.
2. **Todo tiene razón de ser:** si un elemento se quita y nada se pierde, se quita.
3. **Se quiere tocar:** hay algo que hacer en la primera pantalla y su efecto se nota en toda la página.
4. **Aguanta sin efectos:** una foto quieta de cada sección se ve terminada.
5. Primera carga de menos de 500 KB. Lighthouse celular: 90 o más en rendimiento y 95 o más en lo demás.
6. Bien a 375, 768 y 1280 px, sin desplazamiento horizontal. Se lee y se descarga sin JavaScript y con movimiento reducido.

## Correcciones del dueño (31-dic-2026)

- El contenido no pasa de 1440 px de ancho contando los márgenes; el color de fondo sí llega a los bordes.
- Las 28 carreras no se muestran juntas: cinco con su nombre y un panel con áreas y buscador.
- El teléfono se ve entero en celular, y ningún texto pasa por debajo.
- Las pantallas de la app se dibujan en la web; no van videos ni capturas.
- Las tiendas van con sus sellos oficiales, sin cambios.
- En computadora, los pasos van cerca uno de otro: media pantalla cada uno, no una entera.
- El panda acompaña también en las páginas internas, donde explique algo.
