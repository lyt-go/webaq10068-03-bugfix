import { createRouter, createWebHistory } from 'vue-router'

import InvalidModuleView from '@/views/InvalidModuleView.vue'
import ModuleRoute from '@/views/ModuleRoute.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'overview',
      component: () => import('@/views/Overview.vue'),
    },
    {
      // 单段模块地址：已知模块进共享工作台；未知 key 由 ModuleRoute 渲染失效说明，
      // 不再让 WorkbenchView 在 setup 中抛错导致主工作区白屏。
      path: '/:moduleKey',
      name: 'module',
      component: ModuleRoute,
      props: true,
    },
    {
      // 多段旧地址（如 /form/old、/legacy/form）或任何未匹配路径：
      // 生产预览/静态托管的 SPA 回退返回 200，这里给出清楚的失效说明与有效入口。
      path: '/:pathMatch(.*)*',
      name: 'invalid-address',
      component: InvalidModuleView,
    },
  ],
})

export default router
