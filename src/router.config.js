import { createRouter, createWebHistory } from "vue-router";
import DashBoard from "./views/DashBoard.vue";
import graphVue from "./views/graphVue.vue";
import findPath from "./views/findPath.vue";
import arraySort from "./views/arraySort.vue";

const routes = [
  { path: "/", component: DashBoard },
  { path: "/graph", name: "graph", component: graphVue },
  { path: "/findpath", component: findPath },
  { path: "/arraysort", component: arraySort },
];

export const router = createRouter({
  history: createWebHistory(),
  routes: routes,
});