import { createRouter, createWebHistory } from "vue-router";
import MainLayout from "@/layout/MainLayout.vue";

const routes = [
  { path: "/login", component: () => import("@/views/Login.vue") },
  {
    path: "/",
    component: MainLayout,
    redirect: "/home",
    children: [
      { path: "home", component: () => import("@/views/Home.vue") },
      { path: "videos", component: () => import("@/views/VideoList.vue") },
      { path: "video/:id", component: () => import("@/views/VideoDetail.vue") },
      { path: "play/:id", component: () => import("@/views/VideoPlayer.vue") },
      { path: "favorites", component: () => import("@/views/Favorites.vue") },
      { path: "history", component: () => import("@/views/PlayHistory.vue") },
      { path: "user", component: () => import("@/views/User.vue") },
      { path: "admin", component: () => import("@/views/Admin.vue"), meta: { requiresAdmin: true } },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// 路由守卫
router.beforeEach((to, from, next) => {
  const userStr = localStorage.getItem("user");
  if (to.path !== "/login" && !userStr) {
    next("/login");
    return;
  }
  // 管理员页面权限检查
  if (to.meta.requiresAdmin) {
    const user = JSON.parse(userStr || "null");
    if (!user || user.role !== "ADMIN") {
      next("/home");
      return;
    }
  }
  next();
});

export default router;
