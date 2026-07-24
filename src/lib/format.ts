/**
 * Helpers for working with Postgres `text[]` columns (technologies,
 * key_features) that come back from Supabase as real JS arrays, while
 * some of our forms edit them as comma-separated strings.
 */

// Accepts either a real array (from Supabase) or a comma-separated
// string (from a text input) and normalizes it to a clean string[].
export function toList(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value
      .filter((v): v is string => typeof v === 'string')
      .map((v) => v.trim())
      .filter((v) => v !== '')
  }

  if (typeof value === 'string') {
    return value
      .split(',')
      .map((v) => v.trim())
      .filter((v) => v !== '')
  }

  return []
}

// Joins a list (or passes through an existing string) into a
// comma-separated string for display inside a text input.
export function toCSV(value: unknown): string {
  if (Array.isArray(value)) return value.join(', ')
  if (typeof value === 'string') return value
  return ''
}
