import { createRouter, createWebHistory } from "vue-router";
import TestPage from "../components/TestPage.vue";
import TheWelcome from "../components/TheWelcome.vue";
import ReactivitySample from "../views/reactivity/Sample.vue";
import TemplateSample from "../views/template/Sample.vue";

const routes = [
  { path: "/", component: TheWelcome },
  { path: "/test", component: TestPage },
  { path: "/template/sample", component: TemplateSample },
  { path: "/reactivity/sample", component: ReactivitySample },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
