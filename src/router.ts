import { createRouter, createWebHistory } from "vue-router";
import BuildsPage from "./pages/BuildsPage.vue";
import FindPage from "./pages/FindPage.vue";
import GoodToKnowPage from "./pages/GoodToKnowPage.vue";

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", component: FindPage },
    { path: "/builds", component: BuildsPage, meta: { title: "Recommended builds" } },
    { path: "/good-to-know", component: GoodToKnowPage, meta: { title: "Good to know" } },
    { path: "/:rest(.*)*", redirect: "/" },
  ],
  scrollBehavior: (_to, _from, saved) => saved ?? { top: 0 },
});

const NAME = "What PC Do I Need?";

export function setTitle(title?: string) {
  document.title = title ? `${title} | ${NAME}` : NAME;
}

router.afterEach((to) => setTitle(to.meta.title as string | undefined));
