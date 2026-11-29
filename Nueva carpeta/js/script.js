/* ===== Uyuni Blanco: interactividad ===== */

// Configuración: pega aquí el ID de tu video de YouTube (la parte final de la URL, después de "v=").
const VIDEO_ID = "";

// --- 1. Tema claro / oscuro ---
const raiz = document.documentElement;
const botonTema = document.getElementById("tema");
function aplicarTema(tema) {
  raiz.setAttribute("data-bs-theme", tema);
  if (botonTema) botonTema.innerHTML = tema === "dark" ? '<i class="bi bi-sun"></i>' : '<i class="bi bi-moon-stars"></i>';
}
let temaGuardado = "light";
try { temaGuardado = localStorage.getItem("tema") || "light"; } catch (e) {}
aplicarTema(temaGuardado);
if (botonTema) {
  botonTema.addEventListener("click", () => {
    const nuevo = raiz.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
    aplicarTema(nuevo);
    try { localStorage.setItem("tema", nuevo); } catch (e) {}
  });
}

// --- 2. Filtro de tarjetas por categoría (catalogo.html) ---
const botonesFiltro = document.querySelectorAll("[data-filtro]");
if (botonesFiltro.length) {
  const tarjetas = document.querySelectorAll(".tarjeta");
  const vacio = document.getElementById("vacio");
  botonesFiltro.forEach((btn) => {
    btn.addEventListener("click", () => {
      botonesFiltro.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      let visibles = 0;
      tarjetas.forEach((t) => {
        const mostrar = btn.dataset.filtro === "todos" || t.dataset.cat === btn.dataset.filtro;
        t.classList.toggle("d-none", !mostrar);
        if (mostrar) visibles++;
      });
      vacio.classList.toggle("d-none", visibles > 0);
    });
  });
}

// --- 3. Modal con contenido dinámico (manipulación del DOM) ---
const modal = document.getElementById("detalle");
if (modal) {
  modal.addEventListener("show.bs.modal", (e) => {
    const d = e.relatedTarget.dataset;
    document.getElementById("detalleTitulo").textContent = d.titulo;
    document.getElementById("detalleTexto").textContent = d.texto;
    document.getElementById("detalleConsejo").textContent = "Consejo: " + d.consejo;
    const img = document.getElementById("detalleImg");
    img.src = d.img;
    img.alt = "Ilustración de " + d.titulo;
  });
}

// --- 4. Formulario con validación y alertas (contacto.html) ---
const form = document.getElementById("formulario");
if (form) {
  const alertas = document.getElementById("alertas");
  const mostrarAlerta = (tipo, texto) => {
    alertas.innerHTML = `<div class="alert alert-${tipo} alert-dismissible fade show" role="alert">${texto}<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button></div>`;
  };
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valido = true;
    form.querySelectorAll("input, select, textarea").forEach((campo) => {
      const ok = campo.checkValidity() && campo.value.trim() !== "";
      campo.classList.toggle("is-invalid", !ok);
      campo.classList.toggle("is-valid", ok);
      if (!ok) valido = false;
    });
    if (!valido) {
      mostrarAlerta("danger", "<strong>Revisa el formulario.</strong> Corrige los campos marcados en rojo.");
      return;
    }
    const nombre = document.getElementById("nombre").value.trim().split(" ")[0];
    // Para recibir los mensajes de verdad, conecta el formulario con Formspree o Google Forms.
    mostrarAlerta("success", `<strong>¡Gracias, ${nombre}!</strong> Recibimos tu mensaje y te responderemos pronto.`);
    form.reset();
    form.querySelectorAll(".is-valid").forEach((c) => c.classList.remove("is-valid"));
  });
}

// --- 5. Video de YouTube (recursos.html) ---
const contVideo = document.getElementById("video");
if (contVideo) {
  if (VIDEO_ID) {
    contVideo.innerHTML = `<iframe src="https://www.youtube.com/embed/${VIDEO_ID}" title="Video sobre el Salar de Uyuni" allowfullscreen loading="lazy"></iframe>`;
  } else {
    contVideo.classList.remove("ratio", "ratio-16x9");
    contVideo.innerHTML = '<a class="btn btn-sol" href="https://www.youtube.com/results?search_query=salar+de+uyuni" target="_blank" rel="noopener"><i class="bi bi-youtube me-2"></i>Ver videos del Salar de Uyuni en YouTube</a>';
  }
}

// --- Año en el pie de página ---
const anio = document.getElementById("anio");
if (anio) anio.textContent = new Date().getFullYear();
