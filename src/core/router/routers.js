import { initHome } from "../../features/home/index.js";
import { initSales } from "../../features/sales/index.js";
import { initTasks } from "../../features/tasks/index.js";
import { initUsers } from "../../features/users/index.js";

export const routers = {
  home: initHome,
  users: initUsers,
  tasks: initTasks,
  sales: initSales
};