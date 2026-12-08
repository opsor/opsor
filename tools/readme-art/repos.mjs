import fs from 'node:fs'
import path from 'node:path'

// Each repo comes from OPSOR_REPO_<NAME>, or from <OPSOR_REPOS>/<name>; it must be an existing git checkout.
export function repos(names) {
  const root = process.env.OPSOR_REPOS
  const out = {}
  for (const name of names) {
    const key = 'OPSOR_REPO_' + name.toUpperCase()
    const dir = process.env[key] || (root && path.join(root, name))
    if (!dir) throw new Error(`Set OPSOR_REPOS (the folder with one checkout per repo) or ${key}`)
    if (!fs.existsSync(path.join(dir, '.git'))) throw new Error(`${name}: ${dir} is not a git checkout (set ${key} to override)`)
    out[name] = dir
  }
  return out
}
