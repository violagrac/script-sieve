function audit(text, lang) {
  const expected = lang === 'hi' ? /\p{Script=Devanagari}/u : /\p{Script=Telugu}/u
  const seen = new Set()
  return text.split(/\r?\n/).map((raw, i) => {
    const key = raw.normalize('NFC').trim().replace(/\s+/g, ' ')
    const flags = []
    if (!key) flags.push('Blank')
    if (key && !expected.test(key)) flags.push('Expected script missing')
    if ([...key].some(c => /\p{L}/u.test(c) && !expected.test(c))) flags.push('Other script')
    if (key && seen.has(key)) flags.push('Duplicate')
    if (raw.trim() !== raw || /\s{2}/.test(raw)) flags.push('Spacing')
    if (/[\u200b\ufffd]/.test(raw)) flags.push('Hidden or replacement character')
    seen.add(key)
    return {line:i+1, raw, flags}
  })
}
if (typeof module !== 'undefined') module.exports = audit

function preserves(source, display) {
  const tokens = s => s.normalize('NFC').toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) || []
  return JSON.stringify(tokens(source)) === JSON.stringify(tokens(display))
}
if (typeof module !== 'undefined') module.exports.preserves = preserves
