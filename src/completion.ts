import fsSync from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import * as yaml from 'yaml'
import type { Command } from './Command'
import type { Option } from './Option'

export type CompletionValue = string[] | (() => string[])

export type CarapaceSpec = {
  name: string
  aliases?: string[]
  description?: string
  flags?: Record<string, string>
  persistentflags?: Record<string, string>
  completion?: CarapaceCompletion
  commands?: CarapaceSpec[]
}

export type CarapaceCompletion = {
  positional?: string[][]
  positionalany?: string[]
  flag?: Record<string, string[]>
}

function resolveCompletion(completion: CompletionValue): string[] {
  if (typeof completion === 'function') {
    try {
      return completion()
    } catch {
      return []
    }
  }
  return completion
}

function buildSpec(command: Command): CarapaceSpec {
  const excludeAliases = new Set(command.shortcutAliases.keys())
  return buildSpecInner(command, excludeAliases)
}

function buildSpecInner(
  command: Command,
  excludeAliases: Set<string>,
): CarapaceSpec {
  const spec: CarapaceSpec = { name: command._name as string }

  if (command.description) {
    spec.description = command.description
  }
  if (command.aliases.length > 0) {
    const filtered = command.aliases.filter((a) => !excludeAliases.has(a))
    if (filtered.length > 0) {
      spec.aliases = filtered
    }
  }

  const completion: CarapaceCompletion = {}

  const sources = [command]
  if (command.defaultCommand) sources.push(command.defaultCommand)

  for (const source of sources) {
    for (const arg of source.arguments) {
      const values = resolveCompletion(arg.completion)
      if (arg.variadic) {
        if (values.length > 0) {
          completion.positionalany = values
        }
      } else {
        completion.positional = completion.positional || []
        completion.positional.push(values)
      }
    }

    for (const opt of source.options) {
      spec.flags = spec.flags || {}
      addFlag(spec.flags, completion, opt)
    }
  }

  // Carapace applies persistent flags to every subcommand, matching global()
  for (const opt of [
    ...command.globalOptions,
    ...(!command.parent ? command.frameworkOptions : []),
  ]) {
    spec.persistentflags = spec.persistentflags || {}
    addFlag(spec.persistentflags, completion, opt)
  }

  if (Object.keys(completion).length > 0) {
    spec.completion = completion
  }

  for (const sub of command.commands) {
    if (sub.hidden) continue
    spec.commands = spec.commands || []
    spec.commands.push(buildSpecInner(sub, excludeAliases))
  }

  for (const [alias, target] of command.shortcutAliases) {
    if (target.hidden) continue
    spec.commands = spec.commands || []
    const aliasSpec = buildSpecInner(target, excludeAliases)
    aliasSpec.name = alias
    delete aliasSpec.aliases
    spec.commands.push(aliasSpec)
  }

  return spec
}

function addFlag(
  flags: Record<string, string>,
  completion: CarapaceCompletion,
  opt: Option,
) {
  let flag = [opt.short, opt.long].filter(Boolean).join(', ')
  const values = resolveCompletion(opt.completion)
  if (values.length > 0) flag += '='
  else if (opt.required) flag += '='
  else if (opt.optional) flag += '=?'
  flags[flag] = opt.description

  if (values.length > 0) {
    completion.flag = completion.flag || {}
    const key = opt.long?.replace(/^--/, '') || opt.attributeName
    completion.flag[key] = values
  }
}

export function buildSpecText(
  command: Command,
): { spec: CarapaceSpec; text: string } | undefined {
  if (!command._name) return undefined

  if (
    !(
      command.commands.length ||
      command.action ||
      command.defaultCommand ||
      command.declaredOptions.length
    )
  )
    return undefined

  const spec = buildSpec(command)
  if (!(spec.commands || spec.flags || spec.persistentflags || spec.completion))
    return undefined

  const text = yaml.stringify(spec)
  return { spec, text }
}

// Carapace reads $XDG_CONFIG_HOME/carapace/specs whenever XDG_CONFIG_HOME is set, on macOS too, so specs go there first
export function getCarapaceSpecsDir({
  env = process.env,
  platform = os.platform(),
  homeDir = os.homedir(),
}: {
  env?: Record<string, string | undefined>
  platform?: NodeJS.Platform
  homeDir?: string
} = {}): string {
  if (env.CARAPACE_SPECS_DIR) return env.CARAPACE_SPECS_DIR
  if (env.XDG_CONFIG_HOME)
    return path.join(env.XDG_CONFIG_HOME, 'carapace/specs')
  switch (platform) {
    case 'darwin':
      return path.join(homeDir, 'Library/Application Support/carapace/specs')
    case 'win32':
      return path.join(
        env.LOCALAPPDATA || path.join(homeDir, 'AppData/Local'),
        'carapace/specs',
      )
    default:
      return path.join(homeDir, '.config/carapace/specs')
  }
}

export async function installCompletion(
  command: Command,
  options: InstallOptions = {},
) {
  try {
    const result = buildSpecText(command)
    if (!result) return

    const specsDir = options.specsDir || getCarapaceSpecsDir()
    const filePath = path.join(specsDir, `${result.spec.name}.yaml`)

    let existing: string | undefined
    try {
      existing = fsSync.readFileSync(filePath, 'utf8')
    } catch {}

    if (existing === result.text) return

    fsSync.mkdirSync(specsDir, { recursive: true })
    fsSync.writeFileSync(filePath, result.text)
    if (!options.quiet) console.error(`Updated completion spec: ${filePath}`)
  } catch {
    // completion is supplementary — silently ignore errors
  }
}
