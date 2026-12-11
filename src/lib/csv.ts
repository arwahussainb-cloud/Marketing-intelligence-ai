/** Builds a CSV file safely: quotes every cell and neutralises spreadsheet formulas. */
export function toCsv(rows: (string | number | null | undefined)[][]): string {
  const cell = (v: string | number | null | undefined) => {
    let s = v == null ? "" : String(v);
    // Stop spreadsheet apps from running a cell as a formula (CSV injection).
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return `"${s.replace(/"/g, '""')}"`;
  };
  // BOM so Excel reads Indian-language and other non-English characters correctly.
  return "﻿" + rows.map((r) => r.map(cell).join(",")).join("\r\n") + "\r\n";
}
