// La portada: elegir carrera, los pasos con su teléfono, el panda y lo que se toca.
// Los teléfonos se quedan con position: sticky; aquí nunca se detiene ni se dirige el scroll.
import { lim, manada } from "./panda";
import { frases } from "../data/frases";
import { largoDe, superficie } from "../data/agua";

// Se llama cuando la página ya se pintó: así el primer dibujo no espera a este código
export function empieza() {
  const uno = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!;
  const todos = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ancha = matchMedia("(min-width: 900px)");
  const muestra: { nivel: Record<string, number>; areas: Record<string, number[]>; vacantes: Record<string, [string, number][]>; cortes: Record<string, [number, string, string]> } = JSON.parse(uno("#muestra").textContent!);
  const raiz = document.documentElement;
  const FRENA = "cubic-bezier(.2,.8,.2,1)";

  /* ── Cambiar un texto corto con fundido: el viejo se va difuminado mientras llega el nuevo ── */
  const funde = (n: HTMLElement, v: string) => {
    if (n.textContent === v) return;
    n.textContent = v;
    if (!quieto) n.animate([{ opacity: 0, filter: "blur(8px)" }, { opacity: 1, filter: "blur(0)" }], { duration: 380, easing: FRENA });
  };

  /* La barra de estado del celular toma el color de lo que está arriba (barra.ts): aquí se le avisa que cambió */
  const barra = (ms: number) => dispatchEvent(new CustomEvent("barra", { detail: ms }));

  const viaje = uno(".viaje");
  const globo = uno(".sienta .globo");
  const { pandas, aLaVista, despierta } = manada(todos<SVGSVGElement>(".panda"), quieto, (p) => p === ultimo && p.gesto("baila"));
  const [panda, enEscalon, atento, , ultimo] = [...pandas.values()];
  const dice = (v: string) => {
    if (globo.textContent === v) return;
    globo.textContent = v;
    if (v && !quieto) globo.animate([{ scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1 }], { duration: 380, easing: "cubic-bezier(.3,1.5,.5,1)" });
  };

  /* ── Los pasos: el panda se muda al teléfono que toca y la pantalla se arma al llegar ── */
  let paso = 0;
  let frase = globo.textContent!;
  const DICE = ["", "Esa primero.", "¿La sabes?", "Ya la sabes", "¡49 más que antes!"];
  const lados = todos(".lado");
  const pasos = todos(".paso");
  const sienta = uno(".sienta");
  const muda = (n: number) => {
    const de = sienta.getBoundingClientRect();
    uno(".hueco", lados[n]).append(sienta);
    if (quieto) return;
    const a = sienta.getBoundingClientRect();
    const dx = de.left + de.width / 2 - a.left - a.width / 2;
    const dy = de.bottom - a.bottom;
    if (!ancha.matches) sienta.animate([{ transform: "translateY(30%) scale(.5)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 480, easing: "cubic-bezier(.3,1.4,.5,1)" });
    else if (Math.abs(dy) > 4) {
      sienta.style.transformOrigin = "50% 100%";
      sienta.animate([{ transform: `translate(${dx}px,${dy}px) scale(${de.width / a.width})` }, { transform: "none" }], { duration: 620, easing: "cubic-bezier(.3,1.2,.4,1)" });
    }
  };
  const arma = (n: number) => {
    if (lados[n].classList.contains("va")) return;
    lados[n].classList.add("va");
    if (n === 4 && !quieto) sube(uno(".s-num"), 324);
  };
  const llega = (n: number) => {
    if (n === paso) return;
    const antes = paso;
    paso = n;
    viaje.dataset.paso = String(n);
    lados.forEach((l, i) => l.classList.toggle("actual", i === n));
    barra(ancha.matches ? 700 : 0); // en celular cada paso ya trae su color
    muda(n);
    arma(n);
    if (ancha.matches) setTimeout(() => paso !== antes && lados[antes].classList.remove("va"), 450); // al volver, se arma otra vez
    dice(n ? DICE[n] : frase);
    panda.cara(n === 2 ? "curioso" : n === 3 ? "festeja" : "feliz");
    panda.brazos(n === 3);
    if (n === 2) reinicia();
    panda.mirar(n === 1 ? -5 : 0, n === 1 || n === 2 ? 8 : 0);
    if (n === 4) panda.gesto("salta");
    despierta();
  };
  const sube = (nodo: HTMLElement, hasta: number) => {
    const t0 = performance.now();
    const da = (t: number) => {
      const p = lim((t - t0) / 1100);
      nodo.textContent = String(Math.round(hasta * (1 - (1 - p) ** 3)));
      if (p < 1) requestAnimationFrame(da);
    };
    requestAnimationFrame(da);
  };
  const mira = new Map<Element, number>(); // qué se observa y a qué paso lleva: el texto en computadora, el teléfono en celular
  let ojo: IntersectionObserver | undefined;
  let salto: IntersectionObserver | undefined;
  const observa = () => {
    ojo?.disconnect();
    salto?.disconnect();
    mira.clear();
    const linea = ancha.matches ? 50 : 72;
    ojo = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && llega(mira.get(e.target)!)), { rootMargin: `-${linea}% 0px -${100 - linea}% 0px` });
    (ancha.matches ? todos(".dice") : lados).forEach((e, i) => { mira.set(e, i); ojo!.observe(e); });
    if (ancha.matches) return;
    // En celular, si se salta desde el menú, manda la sección en la que se cae
    salto = new IntersectionObserver((es) => es.forEach((e) => {
      const n = pasos.indexOf(e.target as HTMLElement);
      if (e.isIntersecting && paso !== n + 1) llega(n);
      if (e.isIntersecting) arma(n);
    }), { rootMargin: "-30% 0px -70% 0px" });
    pasos.forEach((p) => salto!.observe(p));
  };
  arma(0);
  observa();
  ancha.addEventListener("change", observa);

  /* ── Elegir carrera: cambia el titular, el dibujo, el panda, el teléfono y el color de la página ── */
  const panel = uno<HTMLDialogElement>(".elegir");
  const lista = uno(".lista", panel);
  const carreras = todos<HTMLButtonElement>(".car", lista);
  const cinco = todos<HTMLButtonElement>(".cinco [data-de]");
  const nombre = (c: HTMLElement) => uno("span", c).textContent!;
  const campo = uno<HTMLButtonElement>(".campo");
  const titular = uno("h1");
  const enTitular = uno(".cnom", campo);
  const enTelefono = uno(".nombre .cnom");
  const inicio = uno(".pant.inicio");
  const grande = uno(".d0");
  const arte = uno(".arte");

  const cabe = () => { // la letra se ajusta para que la carrera quepa; si es muy larga, va en dos líneas
    campo.getAnimations().forEach((x) => x.cancel()); // si aún se movía por la elección anterior, la medida saldría mal
    campo.classList.remove("dos");
    campo.style.setProperty("--k", "1");
    campo.style.maxWidth = "none";
    campo.style.width = "max-content";
    const resto = campo.offsetWidth - enTitular.offsetWidth;
    const k = Math.min(1, (titular.clientWidth - resto) / enTitular.offsetWidth);
    campo.style.maxWidth = campo.style.width = "";
    campo.classList.toggle("dos", k < 0.56);
    campo.style.setProperty("--k", k.toFixed(3));
    if (k < 0.56) for (const menor of [0.5, 0.43, 0.36]) {
      campo.style.setProperty("--k", String(menor));
      if (enTitular.offsetHeight <= campo.clientHeight) break;
    }
  };

  let turno = 0;
  const cuenta = (hasta: number) => {
    const cifras = todos(".cn");
    const desde = +cifras[0].textContent!;
    inicio.style.setProperty("--y", String(superficie(hasta)));
    const t0 = performance.now();
    const yo = ++turno;
    const da = (t: number) => {
      if (yo !== turno) return;
      const p = quieto ? 1 : lim((t - t0) / 800);
      const v = String(Math.round(desde + (hasta - desde) * (1 - (1 - p) ** 3)));
      cifras.forEach((c) => (c.textContent = v));
      if (p < 1) requestAnimationFrame(da);
    };
    requestAnimationFrame(da);
  };

  const vuela = (car: HTMLElement) => {
    const dibujo = uno("svg", car);
    const viejo = grande.firstElementChild!;
    const nuevo = dibujo.cloneNode(true) as SVGElement;
    grande.append(nuevo);
    arte.replaceChildren(dibujo.cloneNode(true));
    if (quieto) return void viejo.remove();
    const de = dibujo.getBoundingClientRect();
    if (!de.width || !lados[0].classList.contains("actual")) return void viejo.remove();
    const a = grande.getBoundingClientRect();
    const s = Math.max(0.06, de.width / a.width);
    nuevo.animate(
      [{ transform: `translate(${de.left + de.width / 2 - a.left - a.width / 2}px,${de.top + de.height / 2 - a.top - a.height / 2}px) scale(${s})` }, { transform: "none" }],
      { duration: 720, easing: "cubic-bezier(.25,1.15,.35,1)" },
    );
    viejo.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(.8)" }], { duration: 240, fill: "forwards" }).onfinish = () => viejo.remove();
    arte.animate([{ scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1 }], { duration: 420, delay: 120, easing: "cubic-bezier(.3,1.5,.5,1)", fill: "backwards" });
  };

  let elegida = uno<HTMLButtonElement>('.car[aria-checked="true"]', lista);
  /** `desde` es lo que se tocó: de ahí sale volando el dibujo */
  const elige = (car: HTMLButtonElement, desde: HTMLElement = car) => {
    if (car === elegida) return;
    elegida = car;
    const v = nombre(car);
    const m = car.dataset.modulo!;
    carreras.forEach((c) => {
      c.setAttribute("aria-checked", String(c === car));
      c.tabIndex = c === car ? 0 : -1;
    });
    raiz.dataset.modulo = m;
    barra(700);
    const antes = campo.offsetWidth;
    funde(enTitular, v);
    cabe();
    if (!quieto) campo.animate([{ width: antes + "px" }, { width: campo.offsetWidth + "px" }], { duration: 420, easing: FRENA });
    funde(enTelefono, v);
    enTelefono.parentElement!.dataset.largo = String(largoDe(v));
    vuela(desde);
    // Entre las cinco siempre está la elegida: toma el lugar de la de su módulo
    cinco.forEach((b) => {
      const suya = b.dataset.de === m;
      b.setAttribute("aria-pressed", String(suya));
      if (!suya || nombre(b) === v) return;
      uno("span", b).textContent = v;
      uno("i", b).replaceChildren(uno("svg", car).cloneNode(true));
    });
    cuenta(muestra.nivel[m]);
    pandas.forEach((p) => p.vestir(car.dataset.atuendo!));
    panda.gesto("salta");
    frase = frases[v];
    if (paso === 0) dice(frase);
    despierta();
    reparte(m);
    corta(v);
    asienta(v);
  };
  const porNombre = (v: string) => carreras.find((c) => nombre(c) === v)!;
  let tocado = false; // la muestra automática se cancela si el visitante ya hizo algo
  cinco.forEach((b) => b.addEventListener("click", () => { tocado = true; elige(porNombre(nombre(b)), b); }));

  /* ── El panel: un área a la vez, o lo que se escriba ── */
  const grupos = todos<HTMLButtonElement>(".grupos button", panel);
  const busca = uno<HTMLInputElement>("input", panel);
  const nada = uno(".nada", panel);
  const llano = (v: string) => v.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const muestraSolo = (si: (c: HTMLElement) => boolean, area = "") => {
    let hay = 0;
    carreras.forEach((c) => { c.hidden = !si(c); hay += +!c.hidden; });
    nada.hidden = hay > 0;
    grupos.forEach((g) => g.setAttribute("aria-pressed", String(g.dataset.g === area)));
    // Con Tab se entra a la elegida o, si no está a la vista, a la primera
    const entra = carreras.find((c) => c === elegida && !c.hidden) ?? carreras.find((c) => !c.hidden);
    carreras.forEach((c) => (c.tabIndex = c === entra ? 0 : -1));
    lista.scrollTop = 0;
  };
  const abreArea = (g: string) => { busca.value = ""; muestraSolo((c) => c.dataset.g === g, g); };
  const abre = () => {
    tocado = true;
    abreArea(elegida.dataset.g!);
    panel.showModal();
    barra(300);
    // En celular no se enfoca el buscador: subiría el teclado y taparía la lista
    (matchMedia("(hover: hover)").matches ? busca : uno("h2", panel)).focus({ preventScroll: true });
  };
  // Primero sale y después se cierra: así se ve bajar también en Safari
  const cierra = async () => {
    if (!panel.open || "closing" in panel.dataset) return;
    panel.dataset.closing = "";
    barra(300);
    await Promise.race([Promise.allSettled(panel.getAnimations().map((a) => a.finished)), new Promise((r) => setTimeout(r, 600))]);
    panel.close();
  };
  panel.addEventListener("cancel", (e) => { // Esc, el gesto de volver o tocar fuera
    if (!e.cancelable) return;
    e.preventDefault();
    cierra();
  });
  panel.addEventListener("close", () => { delete panel.dataset.closing; barra(0); });
  [campo, uno(".todas"), ...todos(".otra-car")].forEach((b) => b.addEventListener("click", abre));
  uno(".cerrar", panel).addEventListener("click", cierra);
  if (!("closedBy" in HTMLDialogElement.prototype)) panel.addEventListener("click", (e) => { // Safari: cerrar al tocar fuera
    const r = panel.getBoundingClientRect();
    if (e.target === panel && (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right)) cierra();
  });
  grupos.forEach((g) => g.addEventListener("click", () => abreArea(g.dataset.g!)));
  busca.addEventListener("input", () => {
    const v = llano(busca.value.trim());
    v ? muestraSolo((c) => llano(nombre(c)).includes(v)) : abreArea(elegida.dataset.g!);
  });
  // La hoja empieza a salir y enseguida cambia la página: al revés, el cambio la hacía esperar
  const toma = (car: HTMLButtonElement) => { cierra(); setTimeout(() => elige(car), quieto ? 0 : 60); };
  busca.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== "ArrowDown") return;
    e.preventDefault();
    const primera = carreras.find((c) => !c.hidden);
    if (e.key === "ArrowDown") primera?.focus();
    else if (primera && busca.value.trim()) toma(primera);
  });
  lista.addEventListener("click", (e) => {
    const car = (e.target as Element).closest<HTMLButtonElement>(".car");
    if (car) toma(car);
  });
  lista.addEventListener("keydown", (e) => { // las flechas recorren; Enter o espacio eligen
    const d = ({ ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 } as Record<string, number>)[e.key];
    if (!d) return;
    e.preventDefault();
    const vistas = carreras.filter((c) => !c.hidden);
    const car = vistas[(vistas.indexOf(document.activeElement as HTMLButtonElement) + d + vistas.length) % vistas.length];
    vistas.forEach((c) => (c.tabIndex = c === car ? 0 : -1));
    car.focus();
  });

  /* Con mouse, el panda sigue el puntero */
  if (matchMedia("(hover: hover)").matches && !quieto) {
    addEventListener("pointermove", (e) => {
      if (!aLaVista.has(panda.svg) || paso === 1 || paso === 2) return;
      panda.sigue(e.clientX, e.clientY);
    }, { passive: true });
  }

  /* ── La pregunta dentro del teléfono: se marca como en la app y enseguida se corrige ── */
  const preguntada = uno(".pregunta");
  const preguntas: [string, string, string[], number][] = JSON.parse(preguntada.dataset.preguntas!);
  const opciones = todos<HTMLButtonElement>(".op", preguntada);
  const antes = uno<HTMLButtonElement>(".antes", preguntada);
  const marcadas: number[] = []; // qué se marcó en cada una
  let va = 0;
  const pinta = (corrige = true) => {
    const [tema, texto, alternativas, buena] = preguntas[va];
    const mia = marcadas[va];
    const hechas = marcadas.filter((m) => m !== undefined).length;
    todos(".q-va", preguntada).forEach((e) => (e.textContent = `Pregunta ${va + 1} de 10`));
    todos(".q-n", preguntada).forEach((e) => (e.textContent = `${hechas}/10`));
    uno(".q-barra", preguntada).style.setProperty("--va", String(hechas / 10));
    uno(".q-tema", preguntada).textContent = tema;
    const q = uno(".q", preguntada);
    if (q.textContent !== texto) q.textContent = texto;
    antes.hidden = va === 0;
    opciones.forEach((o, i) => {
      const lista = mia !== undefined;
      uno(".o", o).textContent = alternativas[i];
      o.disabled = lista;
      o.classList.toggle("mia", i === mia && !corrige);
      o.classList.toggle("si", lista && corrige && i === buena);
      o.classList.toggle("no", lista && corrige && i === mia && i !== buena);
    });
  };
  let corrige = 0;
  const pasa = (n: number, v = DICE[2]) => {
    clearTimeout(corrige);
    va = n;
    pinta();
    panda.cara("curioso");
    dice(v);
    despierta();
  };
  function reinicia() {
    marcadas.length = 0;
    pasa(0);
  }
  opciones.forEach((o, i) => o.addEventListener("click", () => {
    marcadas[va] = i;
    pinta(false);
    corrige = window.setTimeout(() => {
      const buena = preguntas[va][3];
      const bien = i === buena;
      pinta();
      panda.cara(bien ? "feliz" : "atento");
      panda.gesto(bien ? "salta" : "idea");
      dice(bien ? "¡Esa era!" : `Era la ${"ABCDE"[buena]}. Mañana te la repito.`);
      despierta();
    }, quieto ? 0 : 420);
  }));
  antes.addEventListener("click", () => {
    pasa(va - 1);
    if (!va) uno<HTMLButtonElement>(".sigue", preguntada).focus({ preventScroll: true }); // "Anterior" ya no está
  });
  uno(".sigue", preguntada).addEventListener("click", () => {
    if (va < preguntas.length - 1) return pasa(va + 1);
    marcadas.length = 0;
    pasa(0, "En la app hay más.");
  });

  /* ── Las 90 preguntas: cada bolita viaja a la materia que le toca en el módulo nuevo ── */
  const pestanas = todos<HTMLButtonElement>(".pestanas button");
  const filas = todos(".reparto li");
  const cajas = filas.map((f) => uno(".bolas", f));
  const examen = uno("#examen");
  let actual = elegida.dataset.modulo!;
  function reparte(m: string) {
    if (m === actual) return;
    actual = m;
    pestanas.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.modulo === m)));
    funde(uno(".cual"), `Módulo ${m}: ${area(m)}`);
    const n = muestra.areas[m];
    const { top, bottom } = examen.getBoundingClientRect();
    const cerca = !quieto && top < innerHeight && bottom > 0;
    const bolas = todos(".bolas i");
    const antes = cerca ? bolas.map((b) => b.getBoundingClientRect()) : [];
    // Primero salen las que sobran; luego entran donde faltan
    const libres: Element[] = [];
    cajas.forEach((c, i) => { while (c.childElementCount > n[i]) { libres.push(c.lastElementChild!); c.lastElementChild!.remove(); } });
    cajas.forEach((c, i) => { while (c.childElementCount < n[i]) c.append(libres.pop()!); });
    filas.forEach((f, i) => funde(uno("b", f), String(n[i])));
    if (cerca) bolas.forEach((b, i) => {
      const r = b.getBoundingClientRect();
      const dx = antes[i].left - r.left;
      const dy = (antes[i].top - r.top) * (ancha.matches ? -1 : 1); // en pantalla ancha las columnas están volteadas
      if (dx || dy) b.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: "none" }], { duration: 650, delay: (i % 12) * 14, easing: "cubic-bezier(.4,1.1,.4,1)", fill: "backwards" });
    });
  }
  const area = (m: string) => uno("span", pestanas.find((b) => b.dataset.modulo === m)!).textContent!;
  pestanas.forEach((b) => b.addEventListener("click", () => reparte(b.dataset.modulo!)));

  /* ── Afinidad: las barras se llenan al llegar ── */
  atento.cara("atento");
  atento.mirar(-6, -2);
  if (!quieto) {
    const tablas = uno(".tablas");
    tablas.classList.add("vacias");
    new IntersectionObserver((es, o) => {
      if (!es.some((e) => e.isIntersecting)) return;
      tablas.classList.remove("vacias");
      o.disconnect();
    }, { threshold: 0.3 }).observe(tablas);
  }

  /* ── La última vacante: el número va del corte de una carrera al de la otra ── */
  const ultima = uno(".ultima");
  const [entero, decimos] = [uno(".cifra b"), uno(".cifra small")];
  const ucar = uno(".ucar");
  const alCorte = uno<HTMLAnchorElement>(".al-corte");
  let vez = 0;
  alCorte.addEventListener("click", () => (uno(".cifra > p").style.viewTransitionName = "puntaje")); // el número viaja a su lugar en la otra página
  function corta(v: string) {
    const [corte, donde, cambio] = muestra.cortes[v];
    alCorte.hash = "carrera=" + llano(v).replace(/[^a-z]+/g, "-"); // igual que llave() en data/puntajes.ts
    funde(ucar, v);
    ultima.classList.toggle("larga", v.length > 26);
    funde(uno(".udonde"), donde);
    funde(uno(".globo", ultima), cambio);
    const escribe = (n: number) => { [entero.textContent, decimos.textContent] = n.toFixed(2).replace(".", " ,").split(" "); };
    uno(".sr", ultima).textContent = corte.toFixed(2).replace(".", ",");
    const yo = ++vez;
    const { top, bottom } = ultima.getBoundingClientRect();
    if (quieto || top > innerHeight || bottom < 0) return escribe(corte);
    enEscalon.gesto("salta");
    const desde = +(entero.textContent! + decimos.textContent!.replace(",", "."));
    const t0 = performance.now();
    const da = (t: number) => {
      if (yo !== vez) return;
      const p = lim((t - t0) / 800);
      escribe(desde + (corte - desde) * (1 - (1 - p) ** 3));
      if (p < 1) requestAnimationFrame(da);
    };
    requestAnimationFrame(da);
  }

  /* ── La guía: los bloques cambian de ancho con las vacantes de la carrera ── */
  const sedes = todos<HTMLElement>(".sedes li");
  const vcar = uno(".vcar");
  const bloques = uno(".bloques");
  function asienta(v: string) {
    const suyas = muestra.vacantes[v];
    const { top, bottom } = bloques.getBoundingClientRect();
    const cerca = !quieto && top < innerHeight && bottom > 0; // lejos no se mide: obligaría a calcular todo el bloque
    const antes = cerca ? sedes.map((li) => li.getBoundingClientRect()) : [];
    funde(vcar, v);
    vcar.classList.toggle("larga", v.length > 26);
    funde(uno(".vtot"), String(suyas.reduce((t, x) => t + x[1], 0)));
    sedes.forEach((li, i) => {
      li.hidden = !suyas[i];
      if (!suyas[i]) return;
      li.style.flexGrow = String(suyas[i][1]);
      funde(uno("b", li), String(suyas[i][1]));
      funde(uno("span", li), suyas[i][0]);
    });
    if (!cerca) return;
    sedes.forEach((li, i) => { // cada bloque se estira desde donde estaba
      if (li.hidden) return;
      const a = li.getBoundingClientRect();
      const de = antes[i].width ? antes[i] : { left: a.right, width: 0 };
      if (Math.abs(de.width - a.width) < 1) return;
      li.animate([{ clipPath: `inset(0 ${Math.max(0, a.width - de.width)}px 0 0 round 34px)`, transform: `translateX(${de.left - a.left}px)` }, { clipPath: "inset(0 0 0 0 round 34px)", transform: "none" }], { duration: 560, easing: FRENA });
    });
  }

  /* ── La cuenta se imprime al llegar ── */
  if (!quieto) {
    const papel = uno(".papel");
    papel.classList.add("por-imprimir");
    new IntersectionObserver((es, o) => {
      if (!es.some((e) => e.isIntersecting)) return;
      papel.classList.remove("por-imprimir");
      o.disconnect();
    }, { rootMargin: "0px 0px -15% 0px" }).observe(uno(".ranura"));
  }

  /* ── Los testimonios: el lápiz subraya cada frase cuando aparece ──
     Si su sitio está a la vista, sale de ahí y vuelve. Si quedó arriba, aparece junto a la frase y se va: en celular
     no cruza la pantalla de ida y vuelta, y no se queda atrás cuando se baja rápido */
  if (!quieto) {
    const sitio = uno(".lapiz");
    const lapiz = uno<SVGElement>("svg", sitio);
    const espera: HTMLElement[] = [];
    type Lugar = { x: number; y: number; g: number; e: number };
    const CASA: Lugar = { x: 0, y: 0, g: -7, e: 1 };
    const como = ({ x, y, g, e }: Lugar) => `translate(${x}px,${y}px) rotate(${g}deg) scale(${e})`;
    const alza = (l: Lugar) => como({ ...l, x: l.x + 30, y: l.y - 34 });
    const va = (pasos: Keyframe[], duration: number, easing = "linear") => lapiz.animate(pasos, { duration, easing, fill: "forwards" }).finished;
    let escribe = false;
    const subraya = async () => {
      if (escribe) return;
      escribe = true;
      let en = CASA;
      const pasa = async (a: Lugar) => {
        const y = sitio.getBoundingClientRect().top;
        const seVe = (l: Lugar) => y + l.y > -20 && y + l.y < innerHeight;
        const lejos = Math.hypot(a.x - en.x, a.y - en.y);
        if (seVe(en) && seVe(a) && lejos < 900) await va([{ transform: como(en), opacity: 1 }, { transform: como(a), opacity: 1 }], 200 + lejos * 0.35, FRENA);
        else {
          if (seVe(en)) await va([{ transform: como(en), opacity: 1 }, { transform: alza(en), opacity: 0 }], 160);
          if (seVe(a)) await va([{ transform: alza(a), opacity: 0 }, { transform: como(a), opacity: 1 }], 200, FRENA);
        }
        en = a;
      };
      while (espera.length) {
        const frase = espera.shift()!;
        const caja = frase.getBoundingClientRect();
        frase.classList.add("ya");
        if (caja.bottom < 0 || caja.top > innerHeight) continue; // ya pasó: queda subrayada sin el lápiz
        frase.style.backgroundSize = "0 76%";
        const s = sitio.getBoundingClientRect();
        const renglones = [...frase.getClientRects()];
        const largo = renglones.reduce((t, r) => t + r.width, 0);
        const punta = (x: number, r: DOMRect): Lugar => ({ x: x - s.left - s.width * 0.03, y: r.top + r.height * 0.7 - s.top - s.height * 0.5, g: -48, e: 0.74 }); // más chico al escribir: tapa menos texto
        // Entre renglón y renglón el lápiz se levanta y vuelve al inicio; mientras, el subrayado espera
        const VUELTA = 190;
        const escribir = lim(largo * 1.15, 280, 850);
        const ms = escribir + VUELTA * (renglones.length - 1);
        const pasos: Keyframe[] = [];
        const tinta: Keyframe[] = [];
        let hecho = 0;
        let t = 0;
        const marca = (l: Lugar, easing = "linear") => {
          const offset = Math.min(1, t / ms);
          pasos.push({ offset, transform: como(l), easing });
          tinta.push({ offset, backgroundSize: `${(hecho / largo) * 100}% 76%` });
        };
        renglones.forEach((r, i) => {
          marca(punta(r.left, r));
          hecho += r.width;
          t += escribir * (r.width / largo);
          marca(punta(r.right, r), "ease-in-out");
          if (i < renglones.length - 1) t += VUELTA;
        });
        await pasa(punta(renglones[0].left, renglones[0]));
        frase.style.backgroundSize = "";
        frase.animate(tinta, ms);
        await va(pasos, ms);
        const r = renglones.at(-1)!;
        en = punta(r.right, r);
        // Un momento ahí mismo, por si al bajar aparece otra frase: así no va y viene entre una y otra
        for (let i = 0; i < 6 && !espera.length; i++) await new Promise((ok) => setTimeout(ok, 90));
      }
      await pasa(CASA);
      lapiz.getAnimations().forEach((a) => a.cancel());
      escribe = false;
      if (espera.length) subraya();
    };
    uno(".dichos").classList.add("por-subrayar");
    const ve = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      ve.unobserve(e.target);
      espera.push(e.target as HTMLElement);
      subraya();
    }), { rootMargin: "0px 0px -20% 0px" });
    todos("mark").forEach((m) => ve.observe(m));
  }

  /* ── Una pregunta del test: la respuesta trae carreras, y tocar una la elige en toda la página ── */
  const respuestas = todos<HTMLButtonElement>(".resp button");
  const sale = uno(".sale");
  respuestas.forEach((r) => r.addEventListener("click", () => {
    respuestas.forEach((x) => x.setAttribute("aria-pressed", String(x === r)));
    const m = r.dataset.m!;
    sale.innerHTML = `<strong>Eso suena a ${area(m)}.</strong><ul></ul><p>Es solo la primera pregunta: la app tiene el test completo.</p>`;
    carreras.filter((c) => c.dataset.modulo === m).slice(0, 3).forEach((c) => {
      const b = document.createElement("button");
      b.type = "button";
      b.append(uno("svg", c).cloneNode(true), nombre(c));
      b.addEventListener("click", () => { tocado = true; elige(c, b); });
      const li = document.createElement("li");
      li.append(b);
      uno("ul", sale).append(li);
    });
    if (!quieto) sale.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 380, easing: FRENA });
  }));

  /* ── Arranque ── */
  cabe();
  document.fonts.ready.then(cabe);
  addEventListener("resize", cabe);
  despierta();
  if (!quieto) {
    setTimeout(() => panda.gesto("saluda"), 500);
    // Una sola muestra de lo que pasa al elegir, si nadie ha tocado nada
    setTimeout(() => { if (!tocado && paso === 0 && scrollY < 40 && !document.hidden) elige(porNombre("Medicina Humana"), cinco[1]); }, 3200);
  }
}
