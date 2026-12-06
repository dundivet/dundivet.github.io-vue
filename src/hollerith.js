// Hollerith code as punched by a keypunch on an 80-column card.
// A card has 12 rows, top to bottom: 12, 11, 0, 1 ... 9.
export const ROWS = ['12', '11', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9']
export const COLUMNS = 80

const SPECIAL = {
  '&': ['12'],
  '-': ['11'],
  '/': ['0', '1'],
  '.': ['12', '3', '8'],
  ',': ['0', '3', '8'],
}

function punchesFor(char) {
  if (char >= '0' && char <= '9') return [char]
  if (char >= 'A' && char <= 'I') return ['12', String(char.charCodeAt(0) - 64)]
  if (char >= 'J' && char <= 'R') return ['11', String(char.charCodeAt(0) - 73)]
  if (char >= 'S' && char <= 'Z') return ['0', String(char.charCodeAt(0) - 81)]
  return SPECIAL[char] || []
}

// Returns one entry per column: the printed character and the rows punched.
export function punchCard(text) {
  const plain = text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toUpperCase()
    .slice(0, COLUMNS)
    .padEnd(COLUMNS, ' ')
  return [...plain].map((char) => ({ char, rows: punchesFor(char) }))
}
