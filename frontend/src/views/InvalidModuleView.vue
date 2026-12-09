<template>
  <section class="invalid-page" data-testid="invalid-address" :data-path="route.path">
    <div class="invalid-card" role="alert">
      <div class="invalid-badge" aria-hidden="true">!</div>
      <h2 data-testid="invalid-title">这个工作台地址已失效或不存在</h2>
      <p class="invalid-lead" data-testid="invalid-reason">
        地址 <code data-testid="invalid-path">{{ route.path }}</code>
        不是有效的业务模块入口。它可能来自旧书签、过期通知或已经下线的旧模块地址；
        系统不会把未知地址当作业务模块打开，也不会在这个页面执行任何登记或状态操作。
      </p>
      <p class="invalid-hint">
        你此前在各工作台登记的数据仍保存在当前浏览器中，不受影响。请从下面的有效入口重新进入对应模块，
        表单值班可直接打开「表单提交」工作台，沿原来的行号继续核对办理。
      </p>
      <div class="invalid-actions">
        <RouterLink class="btn primary" data-testid="invalid-goto-form" to="/form">
          进入表单提交工作台
        </RouterLink>
        <RouterLink class="btn" data-testid="invalid-goto-overview" to="/">
          返回运营概览
        </RouterLink>
        <button class="btn ghost" type="button" data-testid="invalid-back" @click="goBack">
          返回上一页
        </button>
      </div>
    </div>

    <div class="invalid-modules">
      <h3>有效模块入口</h3>
      <p class="invalid-modules-desc">共 {{ businessModules.length }} 个业务模块，均为当前可用地址：</p>
      <ul class="invalid-module-grid">
        <li v-for="item in businessModules" :key="item.key">
          <RouterLink
            class="invalid-module-link"
            :data-testid="`invalid-module-link-${item.key}`"
            :to="item.path"
          >
            <span class="invalid-module-name">{{ item.label }}</span>
            <code class="invalid-module-path">{{ item.path }}</code>
          </RouterLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'

import { MODULE_NAV } from '@/data/module-catalog'

const route = useRoute()
const router = useRouter()
const businessModules = MODULE_NAV.filter((item) => item.key !== 'overview')

function goBack() {
  // 没有历史记录时（例如冷开直接落到失效地址）回到运营概览，避免停在空白页。
  if (window.history.length > 1) router.back()
  else void router.push('/')
}
</script>

<style scoped>
.invalid-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.invalid-card {
  background: #fff;
  border: 1px solid #e3c2a3;
  border-left: 6px solid #b54708;
  border-radius: 12px;
  padding: 24px 26px;
  box-shadow: 0 10px 30px rgb(31 41 55 / 8%);
}
.invalid-badge {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #b54708;
  color: #fff;
  font-size: 24px;
  font-weight: 700;
  display: grid;
  place-items: center;
  margin-bottom: 12px;
}
.invalid-card h2 {
  font-size: 22px;
  margin: 0 0 10px;
  color: #7a2e0e;
}
.invalid-lead {
  margin: 0 0 10px;
  line-height: 1.8;
  color: #3f2d20;
  font-size: 14px;
}
.invalid-hint {
  margin: 0 0 18px;
  line-height: 1.8;
  color: #6b5748;
  font-size: 13px;
}
.invalid-lead code,
.invalid-module-path {
  background: #f6ede4;
  border: 1px solid #ecd9c6;
  border-radius: 5px;
  padding: 1px 6px;
  font-size: 12px;
  word-break: break-all;
}
.invalid-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.invalid-modules {
  background: #fff;
  border: 1px solid var(--border, #d8dee6);
  border-radius: 12px;
  padding: 18px 22px;
}
.invalid-modules h3 {
  margin: 0 0 4px;
  font-size: 16px;
}
.invalid-modules-desc {
  margin: 0 0 14px;
  color: var(--muted, #64748b);
  font-size: 13px;
}
.invalid-module-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  gap: 10px;
}
.invalid-module-link {
  display: flex;
  flex-direction: column;
  gap: 4px;
  border: 1px solid var(--border, #d8dee6);
  border-radius: 8px;
  padding: 10px 12px;
  text-decoration: none;
  color: #1f2937;
  transition: border-color 0.15s, box-shadow 0.15s;
}
.invalid-module-link:hover {
  border-color: var(--brand, #1f6feb);
  box-shadow: 0 4px 14px rgb(31 111 235 / 12%);
}
.invalid-module-name {
  font-size: 14px;
  font-weight: 600;
}
.invalid-module-path {
  align-self: flex-start;
  background: #f1f5f9;
  border-color: #e2e8f0;
  color: #475569;
}
</style>
