import { routers } from "./routers.js";

export function startRouter() {
  const handleRoute = () => {
    // Si el hash está vacío o es "#/", asigna "home" como ruta raíz
    const route = window.location.hash.replace(/^#\/?/, "") || "home";
    const renderView = routers[route];

    if (renderView) {
      renderView();
    } else {
      routers.home();
    }
  };

  // Ejecuta la ruta actual apenas carga la página
  handleRoute();

  // Ejecuta cada vez que cambia el hash en la barra de direcciones
  window.addEventListener("hashchange", handleRoute);
}