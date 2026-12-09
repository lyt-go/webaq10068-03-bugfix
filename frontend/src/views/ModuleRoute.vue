<template>
  <InvalidModuleView v-if="!known" :module-key="moduleKey" />
  <WorkbenchView v-else :module-key="moduleKey" />
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent } from 'vue'

import { isKnownModuleKey } from '@/data/module-catalog'
import InvalidModuleView from '@/views/InvalidModuleView.vue'

// 工作台及其数据层（示例数据、18 个领域规则）只在访问真实模块时才加载，
// 失效地址页只保留轻量入口与说明，控制冷开脚本体积。
const WorkbenchView = defineAsyncComponent(() => import('@/views/WorkbenchView.vue'))

const props = defineProps<{ moduleKey: string }>()
const known = computed(() => isKnownModuleKey(props.moduleKey))
</script>
