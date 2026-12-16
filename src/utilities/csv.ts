/**
 * Lecture CSV (RFC 4180) : guillemets, retours à la ligne dans les champs, BOM.
 * Séparateur détecté sur la ligne d'en-tête : « ; » (Excel français) ou « , ».
 * Renvoie les lignes sous forme d'objets indexés par l'en-tête, avec leur numéro de ligne tel qu'affiché
 * dans un tableur (une cellule sur plusieurs lignes compte pour une seule ligne).
 */
export function parseCsv(text: string): { headers: string[]; rows: { line: number; values: Record<string, string> }[] } {
  const src = text.replace(/^﻿/, '')
  const firstLine = src.slice(0, src.search(/\r?\n|$/))
  const sep = (firstLine.match(/;/g)?.length ?? 0) > (firstLine.match(/,/g)?.length ?? 0) ? ';' : ','

  const records: { line: number; cells: string[] }[] = []
  let cells: string[] = []
  let cell = ''
  let quoted = false
  for (let i = 0; i < src.length; i++) {
    const ch = src[i]
    if (quoted) {
      if (ch === '"' && src[i + 1] === '"') {
        cell += '"'
        i++
      } else if (ch === '"') quoted = false
      else cell += ch
    } else if (ch === '"') quoted = true
    else if (ch === sep) {
      cells.push(cell)
      cell = ''
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && src[i + 1] === '\n') i++
      cells.push(cell)
      records.push({ line: records.length + 1, cells })
      cells = []
      cell = ''
    } else cell += ch
  }
  if (cell || cells.length) {
    cells.push(cell)
    records.push({ line: records.length + 1, cells })
  }

  const nonEmpty = records.filter((r) => r.cells.some((c) => c.trim()))
  const headers = (nonEmpty.shift()?.cells ?? []).map((h) => h.trim().toLowerCase())
  return {
    headers,
    rows: nonEmpty.map((r) => ({ line: r.line, values: Object.fromEntries(headers.map((h, i) => [h, (r.cells[i] ?? '').trim()])) })),
  }
}
