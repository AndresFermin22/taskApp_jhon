import { mountAppLayout } from "./template/app-layout.js";
import { navigationItems } from "./core/items.js"
import { startRouter } from "./core/router/router.js";

const rootElement = document.querySelector('#app-root');

export function startApp() {
  mountAppLayout(rootElement, { sectionTitle: "Tareitas", navigationItems }) 
  startRouter()
}
