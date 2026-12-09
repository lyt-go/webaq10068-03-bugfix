import { SEED_ROWS } from './seed'
import type { EntryRow } from './types'

// 本地持久化：数据放在 localStorage 里，刷新、关掉再打开都还在。
const STORAGE_KEY = 'script-guard-desk:entries'

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

function seedRecord(): Record<string, EntryRow[]> {
  return clone(SEED_ROWS)
}

function hasLocalStorage(): boolean {
  return typeof window !== 'undefined' && !!window.localStorage
}

/**
 * 每次都从 localStorage 读取权威数据。
 * 旧实现把首读结果缓存在模块变量里：从失效旧地址后退（或另一个标签页刚写入）后，
 * 本标签页的缓存会过期，动作落盘时整表覆盖，可能冲掉别的标签页新增的同号记录。
 */
export function readStorage(): Record<string, EntryRow[]> {
  const fallback = seedRecord()
  if (!hasLocalStorage()) {
    return fallback
  }
  const raw = window.localStorage.getItem(STORAGE_KEY)
  if (raw === null) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback))
    return fallback
  }
  try {
    const parsed = JSON.parse(raw) as Record<string, EntryRow[]>
    // 以种子为底再叠加用户数据：旧版本缺少的模块仍有示例行。
    return { ...fallback, ...parsed }
  } catch {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback))
    return fallback
  }
}

export function allRows(): Record<string, EntryRow[]> {
  return readStorage()
}

export function listRows(key: string): EntryRow[] {
  return readStorage()[key] ?? []
}

/**
 * 读-改-写整份记录：先取最新存储再替换当前模块，
 * 避免用本标签页的旧快照覆盖其他模块或其他标签页的写入。
 * 调用方（runAction/createEntry）在同一个同步任务内完成读取与落盘。
 */
export function saveRows(key: string, rows: EntryRow[]): void {
  if (!hasLocalStorage()) {
    return
  }
  const current = readStorage()
  const next = { ...current, [key]: rows }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
}

export function resetRows(key: string): EntryRow[] {
  const rows = clone(SEED_ROWS[key] ?? [])
  saveRows(key, rows)
  return rows
}

export function storageKey(): string {
  return STORAGE_KEY
}
