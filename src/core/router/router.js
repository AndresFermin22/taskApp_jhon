import { initTasks } from "../../features/tasks/index.js";
import { routers } from "./routers.js";

const findRouteAndParams = (currentPath) => {
  const arreglo = [];
  for (const rute of routers) {
    if (rute.path == currentPath)
      arreglo.push(rute)
  }  
  console.log(arreglo);
  
}

const handelNavigation = () => {
  const hash = window.location.hash || '#/';
  const currentPath = hash.split('?')[0]
  const ruta = findRouteAndParams(currentPath)  
  // console.log(ruta);
  
}

export function startRouter() {
 
  window.addEventListener("hashchange", (event) => {
    handelNavigation()    
  })

  window.addEventListener("DOMContentLoaded", (event) => {
    handelNavigation()
  })
  
}

