// ===== Datos de los proyectos =====
// Para agregar un proyecto nuevo, copia un objeto y cambia sus datos.
const proyectos = [
  {
    titulo: "Bot de Discord",
    categoria: "discord",
    icono: "🤖",
    descripcion: "Bot hecho con Python y discord.py que responde comandos, saluda a los nuevos miembros y tiene minijuegos.",
    funciones: [
      "Comandos como !hola, !dado y !moneda",
      "Mensaje de bienvenida automático",
      "Generador de contraseñas y chistes aleatorios",
    ],
    codigo:
`import discord
from discord.ext import commands

intents = discord.Intents.default()
intents.message_content = True
bot = commands.Bot(command_prefix="!", intents=intents)

@bot.command()
async def hola(ctx):
    await ctx.send(f"¡Hola, {ctx.author.name}!")

bot.run("TOKEN")`,
    tags: ["Python", "discord.py", "async"],
  },
  {
    titulo: "Página web con Flask",
    categoria: "flask",
    icono: "🌐",
    descripcion: "Sitio web con varias rutas construido con Flask, usando plantillas HTML y un formulario que procesa datos.",
    funciones: [
      "Varias páginas con rutas (@app.route)",
      "Plantillas con Jinja2",
      "Formulario que recibe y muestra datos",
    ],
    codigo:
`from flask import Flask, render_template, request

app = Flask(__name__)

@app.route("/")
def inicio():
    return render_template("index.html")

@app.route("/saludo", methods=["POST"])
def saludo():
    nombre = request.form["nombre"]
    return render_template("saludo.html", nombre=nombre)

if __name__ == "__main__":
    app.run(debug=True)`,
    tags: ["Python", "Flask", "Jinja2", "HTML"],
  },
  {
    titulo: "Páginas con HTML y CSS",
    categoria: "web",
    icono: "🎨",
    descripcion: "Páginas web estáticas con diseño propio: estructura con HTML y estilos, colores y diseño responsivo con CSS.",
    funciones: [
      "Estructura semántica con HTML",
      "Diseño con Flexbox y Grid",
      "Adaptación a celular (media queries)",
    ],
    codigo:
`<section class="tarjeta">
  <h2>Mi proyecto</h2>
  <p>Hecho con HTML y CSS</p>
</section>

.tarjeta {
  display: flex;
  flex-direction: column;
  padding: 20px;
  border-radius: 12px;
}`,
    tags: ["HTML", "CSS", "Responsive"],
  },
];

// ===== Mostrar tarjetas de proyectos =====
const grid = document.getElementById("projectsGrid");

function mostrarProyectos(filtro = "todos") {
  grid.innerHTML = "";
  proyectos
    .map((p, i) => ({ ...p, id: i }))
    .filter((p) => filtro === "todos" || p.categoria === filtro)
    .forEach((p) => {
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
        <span class="card__icon">${p.icono}</span>
        <h3>${p.titulo}</h3>
        <p>${p.descripcion}</p>
        <div class="tags">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
        <button class="card__btn" data-id="${p.id}">Ver detalles →</button>
      `;
      grid.appendChild(card);
    });
}

mostrarProyectos();

// ===== Filtros =====
document.querySelectorAll(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    btn.classList.add("active");
    mostrarProyectos(btn.dataset.filter);
  });
});

// ===== Modal de detalles =====
const modal = document.getElementById("modal");

grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".card__btn");
  if (!btn) return;
  const p = proyectos[btn.dataset.id];

  document.getElementById("modalIcon").textContent = p.icono;
  document.getElementById("modalTitle").textContent = p.titulo;
  document.getElementById("modalDesc").textContent = p.descripcion;
  document.getElementById("modalFeatures").innerHTML = p.funciones.map((f) => `<li>${f}</li>`).join("");
  document.getElementById("modalCode").textContent = p.codigo;
  document.getElementById("modalTags").innerHTML = p.tags.map((t) => `<span class="tag">${t}</span>`).join("");

  modal.classList.add("open");
});

function cerrarModal() { modal.classList.remove("open"); }
document.getElementById("modalClose").addEventListener("click", cerrarModal);
modal.addEventListener("click", (e) => { if (e.target === modal) cerrarModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrarModal(); });

// ===== Texto que se escribe solo =====
const palabras = ["bots de Discord", "webs con Flask", "páginas HTML y CSS", "con Python"];
const typed = document.getElementById("typed");
let palabra = 0, letra = 0, borrando = false;

function escribir() {
  const actual = palabras[palabra];
  typed.textContent = actual.slice(0, letra);

  if (!borrando && letra < actual.length) letra++;
  else if (borrando && letra > 0) letra--;
  else {
    borrando = !borrando;
    if (!borrando) palabra = (palabra + 1) % palabras.length;
    setTimeout(escribir, borrando ? 1400 : 300);
    return;
  }
  setTimeout(escribir, borrando ? 50 : 100);
}
escribir();

// ===== Menú en celular =====
const navLinks = document.getElementById("navLinks");
document.getElementById("navToggle").addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));

// ===== Sombra del menú y enlace activo al hacer scroll =====
const nav = document.querySelector(".nav");
const secciones = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 20);

  secciones.forEach((sec) => {
    const top = sec.offsetTop - 120;
    const link = document.querySelector(`.nav__links a[href="#${sec.id}"]`);
    if (window.scrollY >= top && window.scrollY < top + sec.offsetHeight) {
      document.querySelectorAll(".nav__links a").forEach((a) => a.classList.remove("active"));
      link?.classList.add("active");
    }
  });
});

// ===== Animaciones al aparecer en pantalla =====
document.querySelectorAll(".section").forEach((s) => s.classList.add("reveal"));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    el.classList.add("visible");

    // Barras de habilidades
    el.querySelectorAll(".skill__fill").forEach((bar) => {
      bar.style.width = bar.dataset.width + "%";
    });

    // Contadores
    el.querySelectorAll(".counter").forEach((c) => {
      const meta = +c.dataset.target;
      let n = 0;
      const paso = Math.max(1, Math.ceil(meta / 40));
      const timer = setInterval(() => {
        n = Math.min(n + paso, meta);
        c.textContent = n;
        if (n === meta) clearInterval(timer);
      }, 30);
    });

    observer.unobserve(el);
  });
}, { threshold: 0.2 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ===== Formulario de contacto =====
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = document.getElementById("nombre").value.trim();
  document.getElementById("formMsg").textContent = `¡Gracias, ${nombre}! Tu mensaje fue enviado.`;
  e.target.reset();
});

// ===== Año en el footer =====
document.getElementById("year").textContent = new Date().getFullYear();