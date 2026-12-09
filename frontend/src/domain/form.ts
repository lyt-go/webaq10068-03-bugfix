import type { ActionGuardContext, ActionGuardResult, EntryRow } from '@/data/types'

export const MODULE = 'form'
export const ENTITY = '表单提交'
export const NAME = '表单提交'
export const OPERATION_TERM = "确认提交"
export const FIELDS = ["表单编号", "提交目标", "字段加密", "稿件标识", "经手编辑", "登记日期", "备注"]
export const REQUIRED_FIELDS = ["表单编号", "提交目标", "字段加密"]
export const STATUS_ORDER = ["草稿", "待确认", "已确认", "已撤回"]
export const ACTION_RULES: Record<string, string> = {"确认提交": "已确认", "提交确认": "待确认", "撤回记录": "已撤回"}

export const NUMBER_FIELD = '表单编号'
export const TARGET_FIELD = '提交目标'
export const STATUS_DRAFT = '草稿'
export const STATUS_PENDING = '待确认'
export const STATUS_CONFIRMED = '已确认'
export const STATUS_WITHDRAWN = '已撤回'

export function validate(values: Record<string, string>): string[] {
  return REQUIRED_FIELDS.filter((field) => !values[field]?.trim())
}

export function actionTarget(action: string): string | undefined {
  return ACTION_RULES[action]
}

function numberOf(row: EntryRow): string {
  return String(row[NUMBER_FIELD] ?? '').trim()
}

function targetOf(row: EntryRow): string {
  return String(row[TARGET_FIELD] ?? '').trim()
}

/**
 * 表单提交的动作守卫（在 local-service 用最新 localStorage 快照落盘前执行）：
 * 1. 已撤回是终态：旧地址返回后即使页面还显示「待确认」，对原行的确认也必须按
 *    存储中的真实状态拒绝，不能把甲重新确认。
 * 2. 同一表单编号只允许有一条「已确认」目标：原行甲确认时，同号的乙若仍为草稿可以
 *    继续（并给出核对提醒）；之后再确认乙（目标不同）必须拦截，杜绝同号两份已确认。
 */
export function guardAction(ctx: ActionGuardContext): ActionGuardResult {
  const { action, id, row, rows } = ctx
  const currentStatus = String(row.status ?? '')
  const number = numberOf(row)
  const target = targetOf(row)

  if (currentStatus === STATUS_WITHDRAWN && action !== '撤回记录') {
    return {
      ok: false,
      message: `行号 #${id} 的表单编号「${number || '—'}」当前已是「${STATUS_WITHDRAWN}」状态，撤回后不能再执行「${action}」；请核对后重新登记或沿新的行号办理，原行不会被重新确认。`,
    }
  }

  if (action === OPERATION_TERM) {
    const otherConfirmed = rows.find((candidate) => {
      if (Number(candidate.id) === Number(id)) return false
      if (candidate.status !== STATUS_CONFIRMED) return false
      return number !== '' && numberOf(candidate) === number
    })
    if (otherConfirmed) {
      return {
        ok: false,
        message: `表单编号「${number}」已由原工作台行号 #${otherConfirmed.id} 确认提交（提交目标：${targetOf(otherConfirmed) || '—'}）。同一表单编号不能有两个已确认目标；请值班人核对两个提交目标，必要时先撤回原行，再办理本行 #${id}（目标：${target || '—'}）。`,
      }
    }

    // 本次确认的原行仍指向自己登记的目标；若同号还存在未确认的其他行，
    // 放行原行确认，同时提示刚出现的同号记录，便于值班人核对。
    const siblings = rows.filter((candidate) => {
      if (Number(candidate.id) === Number(id)) return false
      return number !== '' && numberOf(candidate) === number && candidate.status !== STATUS_CONFIRMED
    })
    if (siblings.length > 0) {
      const detail = siblings
        .map((item) => `行号 #${item.id}（提交目标：${targetOf(item) || '—'}，状态：${item.status}）`)
        .join('；')
      return {
        ok: true,
        notice: `已按原行号 #${id} 确认提交目标「${target || '—'}」。注意：同编号「${number}」还有另一条记录 ${detail}，请核对两个提交目标；该同号记录之后确认时会被系统拦截，不会产生第二个已确认目标。`,
      }
    }
  }

  return { ok: true }
}

export function domainSnapshot(rows: EntryRow[]) {
  return {
    module: MODULE,
    entity: ENTITY,
    artifact: `${ENTITY}状态记录`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER.map((status) => [status, rows.filter((row) => row.status === status).length]),
    ),
  }
}
