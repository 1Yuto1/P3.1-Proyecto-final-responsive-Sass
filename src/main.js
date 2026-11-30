import "./styles/main.scss";

// Menú hamburguesa: abre y cierra el panel de navegación
const menuBtn = document.querySelector(".header__toggle");
const menu = document.getElementById("menu");

if (menuBtn && menu) {
  const isOpen = () => menu.classList.contains("is-open");

  const setMenu = (open) => {
    menu.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  };

  menuBtn.addEventListener("click", () => setMenu(!isOpen()));

  // Se cierra al elegir un enlace
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  // ...al pulsar Escape (devolviendo el foco al botón)
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) {
      setMenu(false);
      menuBtn.focus();
    }
  });

  // ...al hacer clic fuera de la cabecera
  document.addEventListener("click", (event) => {
    if (isOpen() && !event.target.closest(".header")) setMenu(false);
  });

  // ...y al pasar a escritorio, donde el menú ya es visible en línea
  window.matchMedia("(min-width: 1200px)").addEventListener("change", (event) => {
    if (event.matches) setMenu(false);
  });
}

const cartCounts = document.querySelectorAll("[data-cart-count]");
const addToCart = (units = 1) => {
  if (!cartCounts.length) return;
  const total = Number(cartCounts[0].textContent) + units;
  cartCounts.forEach((counter) => (counter.textContent = String(total)));
};

// Añadir al carrito (tarjetas y ficha de producto)
const qtyValue = document.querySelector("[data-qty-value]");
document.querySelectorAll("[data-add]").forEach((btn) => {
  btn.addEventListener("click", () => addToCart(qtyValue ? Number(qtyValue.textContent) : 1));
});

// Selector de cantidad
document.querySelectorAll("[data-qty]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const next = Number(qtyValue.textContent) + Number(btn.dataset.qty);
    qtyValue.textContent = String(Math.min(9, Math.max(1, next)));
  });
});

// Guardar producto (corazón)
document.querySelectorAll(".save-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.setAttribute("aria-pressed", String(btn.getAttribute("aria-pressed") !== "true"));
  });
});

// Pestañas de la ficha de producto
const tabs = document.querySelectorAll('[role="tab"]');
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => {
      const selected = t === tab;
      t.setAttribute("aria-selected", String(selected));
      document.getElementById(t.getAttribute("aria-controls")).hidden = !selected;
    });
  });
});

// Login: mostrar contraseña y validación
const toggle = document.querySelector("[data-toggle-password]");
if (toggle) {
  const input = document.getElementById("password");
  toggle.addEventListener("click", () => {
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    toggle.setAttribute("aria-label", show ? "Ocultar contraseña" : "Mostrar contraseña");
  });
}



