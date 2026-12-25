const el = id => document.getElementById(id)
const input = el('input'), lang = el('lang'), report = el('report')
let rows
function render(){
  rows = audit(input.value, lang.value)
  report.replaceChildren()
  const title = document.createElement('strong')
  title.textContent = rows.filter(r=>r.flags.length).length + ' of ' + rows.length + ' rows flagged'
  report.append(title)
  for (const row of rows) {
    const p = document.createElement('p')
    p.textContent = row.line + ' · ' + row.raw
    for (const flag of row.flags) {
      const tag = document.createElement('span')
      tag.className = 'error'
      tag.textContent = flag
      p.append(tag)
    }
    report.append(p)
  }
}
input.value = 'आज बारिश हुई।\nआज  बारिश हुई।\nकल meeting है।\nकल छुट्टी है।'
input.oninput = lang.onchange = render
render()
el('live').onclick = async () => {
  const code = lang.value, before = input.value
  const url = 'https://' + code + '.wikipedia.org/w/api.php?action=query&list=random&rnnamespace=0&rnlimit=10&format=json&origin=*'
  const status = el('status')
  status.textContent = 'Loading…'
  try {
    const data = await (await fetch(url,{signal:AbortSignal.timeout(10000)})).json()
    const titles = data.query.random.map(item=>item.title)
    if (before !== input.value || code !== lang.value || !titles.length) throw Error()
    if (!confirm('Replace the current lines with Wikipedia titles?')) {
      status.textContent = 'Import cancelled'
      return
    }
    input.value = titles.join('\n')
    status.textContent = code + '.wikipedia.org · random article titles'
    render()
  } catch { status.textContent = 'Import skipped. Your lines are unchanged.' }
}
el('save').onclick = () => {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([JSON.stringify({language:lang.value,rows},null,2)],{type:'application/json'}))
  a.download = 'review.json'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}

function compare(){
  el('check').textContent = !el('raw').value.trim() ? 'Enter a transcript' :
    preserves(el('raw').value, el('edited').value) ? 'Word sequence preserved' : 'Review changed words or numbers'
}
el('raw').oninput = el('edited').oninput = compare
compare()
