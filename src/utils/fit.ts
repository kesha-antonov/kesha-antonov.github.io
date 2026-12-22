// Font size that always fits: CSS divides the width of the container by --w,
// the estimated width of the text in em (display font, uppercase, a little generous).
const WIDE = /[MWЖШЩЮФЫМДQ@%]/
const NARROW = /[IİÍÌÎ1.,:;'!|()/ -]/
// These scripts break between any two characters, so a long phrase is not one word.
const NO_SPACES = /[\u3040-\u30ff\u3400-\u9fff]/

function widthInEm(text: string): number {
  let em = 0
  for (const ch of text.toUpperCase()) em += WIDE.test(ch) ? 0.92 : NARROW.test(ch) ? 0.42 : 0.72
  return em
}

// For a line that never wraps, such as a big number.
export function fitLine(text: string): string {
  return `--w: ${widthInEm(text).toFixed(2)}`
}

// For a heading: lines may break between words, but never inside one.
export function fitWords(text: string): string {
  const words = text.split(/\s+/).map((w) => (NO_SPACES.test(w) ? 3 : widthInEm(w)))
  return `--w: ${Math.max(1, ...words).toFixed(2)}`
}
