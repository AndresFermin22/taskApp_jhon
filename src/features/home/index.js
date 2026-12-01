export function initHome() {
  const title = document.querySelector(".app-header__title");
  if (title) title.textContent = "Inicio";

  console.log("Vista de Inicio cargada (ruta raíz)");
}