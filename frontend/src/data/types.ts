/** 工作台的记录、分页结果与操作回执。 */

export type EntryRow = {
  id: number
  status: string
  pending: boolean
  abnormal: boolean
  [field: string]: string | number | boolean
}

export type ModuleMeta = {
  key: string
  name: string
  entity: string
  desc: string
  fields: string[]
  statuses: string[]
  actions: string[]
  actionTargets: Record<string, string>
  hold?: { action: string; source: string; match_field: string; source_status: string; message: string } | null
  metrics: string[]
}

export type PageResult = {
  items: EntryRow[]
  total: number
  page: number
  size: number
}

export type ActionResult = {
  ok: boolean
  message: string
  /** 成功时附带的非阻断提示（例如同号记录的核对提醒），由界面以通知形式展示。 */
  notice?: string
}

/**
 * 模块级动作守卫上下文：row/rows 是动作落盘前从 localStorage 重新读出的权威快照，
 * 不是页面上可能过期的列表数据。
 */
export type ActionGuardContext = {
  action: string
  id: number
  row: EntryRow
  rows: EntryRow[]
}

export type ActionGuardResult = { ok: true; notice?: string } | { ok: false; message: string }

export type OverviewResult = {
  cards: { label: string; value: number }[]
  modules: { name: string; created: number; pending: number; abnormal: number }[]
}
