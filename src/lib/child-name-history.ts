const MAX_NAMES = 8

function comparable(value: string) {
  return value.normalize('NFKC').trim().replace(/ي/g, 'ی').replace(/ك/g, 'ک').toLowerCase()
}

export function readChildNames(key: string): string[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(key) ?? '[]')
    if (!Array.isArray(data)) return []
    return data.filter((name): name is string => typeof name === 'string' && !!name.trim() && name.length <= 48).slice(0, MAX_NAMES)
  } catch {
    return []
  }
}

export function rememberChildName(key: string, value: string): string[] {
  const name = value.trim()
  const previous = readChildNames(key)
  if (!name || name.length > 48) return previous
  const next = [name, ...previous.filter(item => comparable(item) !== comparable(name))].slice(0, MAX_NAMES)
  try { localStorage.setItem(key, JSON.stringify(next)) } catch { /* form still works */ }
  return next
}

export function suggestChildNames(names: string[], value: string) {
  const query = comparable(value)
  return names.filter(name => !query || (comparable(name).startsWith(query) && comparable(name) !== query))
}
