// 轻量模块目录：只保留导航所需的 key / 名称 / 路径，
// 不引入模块元数据、示例数据或本地数据层，保证失效地址页的脚本体积最小。
export type ModuleNavItem = {
  key: string
  label: string
  path: string
}

export const MODULE_NAV: ModuleNavItem[] = [
  { key: 'overview', label: '运营概览', path: '/' },
  { key: 'filtr', label: '拦截规则', path: '/filtr' },
  { key: 'domain', label: '跨域白名单', path: '/domain' },
  { key: 'script', label: '脚本标签', path: '/script' },
  { key: 'csp', label: 'CSP策略', path: '/csp' },
  { key: 'violation', label: '违规事件', path: '/violation' },
  { key: 'inject', label: '注入检测', path: '/inject' },
  { key: 'sandbox', label: '沙箱隔离', path: '/sandbox' },
  { key: 'iframe', label: '内嵌框架', path: '/iframe' },
  { key: 'cookie', label: 'Cookie策略', path: '/cookie' },
  { key: 'redirect', label: '重定向链', path: '/redirect' },
  { key: 'form', label: '表单提交', path: '/form' },
  { key: 'storage', label: '存储审计', path: '/storage' },
  { key: 'worker', label: 'Worker审查', path: '/worker' },
  { key: 'eval', label: 'eval追踪', path: '/eval' },
  { key: 'nav', label: '导航策略', path: '/nav' },
  { key: 'protoc', label: '协议检查', path: '/protoc' },
  { key: 'hash', label: '资源哈希', path: '/hash' },
  { key: 'sink', label: '污点汇集', path: '/sink' },
]

// 业务模块 key（不含运营概览），与 src/data/modules.ts 的 MODULES 保持一致。
export const BUSINESS_MODULE_KEYS: string[] = MODULE_NAV.filter((item) => item.key !== 'overview').map(
  (item) => item.key,
)

export function isKnownModuleKey(key: string): boolean {
  return BUSINESS_MODULE_KEYS.includes(key)
}

export function moduleLabel(key: string): string {
  return MODULE_NAV.find((item) => item.key === key)?.label ?? key
}
