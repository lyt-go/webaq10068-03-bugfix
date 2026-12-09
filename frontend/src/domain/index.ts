import type { ActionGuardContext, ActionGuardResult } from '@/data/types'
import * as filtr from './filtr'
import * as domain from './domain'
import * as script from './script'
import * as csp from './csp'
import * as violation from './violation'
import * as inject from './inject'
import * as sandbox from './sandbox'
import * as iframe from './iframe'
import * as cookie from './cookie'
import * as redirect from './redirect'
import * as form from './form'
import * as storage from './storage'
import * as worker from './worker'
import * as evalDomain from './eval'
import * as nav from './nav'
import * as protoc from './protoc'
import * as hash from './hash'
import * as sink from './sink'

const DOMAINS = {
  filtr,
  domain,
  script,
  csp,
  violation,
  inject,
  sandbox,
  iframe,
  cookie,
  redirect,
  form,
  storage,
  worker,
  eval: evalDomain,
  nav,
  protoc,
  hash,
  sink,
}

/** 所有领域模块对外暴露的最小契约；guardAction 仅表单模块实现同号核对等规则。 */
export type DomainModule = {
  validate(values: Record<string, string>): string[]
  actionTarget(action: string): string | undefined
  guardAction?(context: ActionGuardContext): ActionGuardResult
}

export function domainFor(key: string): DomainModule {
  const domainModule = DOMAINS[key as keyof typeof DOMAINS] as unknown as DomainModule | undefined
  if (!domainModule) throw new Error(`没有登记名为 ${key} 的本地领域模块`)
  return domainModule
}
