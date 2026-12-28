// Half rows: one wide item, or two narrow ones side by side. Every row then ends flush on
// four columns (desktop) and on two (phone). An odd narrow item goes last.
export function pack(items, isWide) {
  const list = []
  const waiting = items.filter((it) => !isWide(it))
  items.forEach((it) => {
    if (isWide(it)) list.push(it)
    else if (waiting.includes(it) && waiting.length > 1) list.push(...waiting.splice(0, 2))
  })
  return [...list, ...waiting]
}

// how many columns are left over on the last row, for the "next" tile
export const spare = (cells) => ({ n4: (4 - (cells % 4)) % 4, n2: cells % 2 })
