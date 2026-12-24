const $ = query => document.querySelector(query)
const root = document.documentElement
const theme = $('#theme')
const language = $('#lang')
const media = matchMedia('(prefers-color-scheme: dark)')
const os = $('#os')
const platforms = [...document.querySelectorAll('#platforms button')]
const copy = $('#copy')
const repo = 'https://github.com/JobsKits/JobsConfigOS/tree/main/🆕新系统配置/'
const managers = {
  MacOS:'Homebrew', WindowsOS:'WinGet', Ubuntu:'apt-get', Debian:'apt-get',
  RockyLinux:'dnf', Alpine:'apk', AlibabaCloudLinux:'dnf', FreeBSD:'pkg'
}
let labels, resetCopy
function applyTheme() {
  root.dataset.theme=theme.value
  root.toggleAttribute('data-dark',theme.value==='dark' || (theme.value==='auto' && media.matches))
}
function translate() {
  const locale = language.value === 'auto' ? navigator.languages : [language.value]
  const lang = locale.map(s=>/^zh-(tw|hk|mo|hant)/i.test(s)?'tw':s.split('-')[0]).find(code=>Object.hasOwn(words,code)) || 'en'
  const values=words[lang].split('|')
  labels=Object.fromEntries(keys.map((name,index)=>[name,values[index]]))
  root.lang = lang==='zh' ? 'zh-Hans' : lang==='tw' ? 'zh-Hant' : lang
  document.title = labels.title+' · JobsConfigOS'
  document.querySelectorAll('[data-word]').forEach(el=>el.textContent=labels[el.dataset.word])
  document.querySelectorAll('[data-label]').forEach(el=>{
    el.title=labels[el.dataset.label]
    el.setAttribute('aria-label',el.title)
    if (el.closest('.settings')) el.parentNode.title=el.title+' · '+el.selectedOptions[0].text
  })
  render()
}

// Use only known component IDs. Never emit an empty selection, which can mean "all" in the CLI.
function planFor(system,ids) {
  if (!ids.length) return ''
  const path = '【'+system+'】🆕新系统配置'
  if (system==='MacOS') {
    const backend = '【MacOS】环境管理后端.command'
    return "zsh './"+path+".command/"+backend+"/"+backend+"' --install "+ids.map(id=>'brew.'+id).join(' ')+' --dry-run'
  }
  if (system==='WindowsOS') return "& './"+path+".ps1/"+path+".ps1' -Mode Plan -Operation Install -Components "+ids.join(',')
  return "sh './"+path+".sh/"+path+".sh' --plan --components "+ids.join(',')
}
function render() {
  const system = os.value
  const mac = system==='MacOS', win = system==='WindowsOS'
  const shell = mac?'zsh':win?'PowerShell':'sh'
  const extension = mac?'command':win?'ps1':'sh'
  const manager = managers[system]
  const directory = repo+system+'/'
  const checked = [...document.querySelectorAll('#components input:checked')]
  const ids = checked.map(input=>input.value)
  platforms.forEach(button=>button.setAttribute('aria-pressed',String(button.textContent===system)))
  $('#manager').textContent=manager
  $('#shell').textContent=shell
  $('#cwd').textContent='🆕新系统配置/'+system+'/'
  $('#command').textContent=planFor(system,ids) || labels.empty
  copy.disabled=!ids.length
  copy.textContent=labels.copy
  $('#source').href=directory
  $('#gui').href=directory+(mac?'安装面板':'【'+system+'】🧰新系统配置管理.'+extension)
  $('#undo').href=directory+'【'+system+'】↩️卸载新系统配置.'+extension
  $('#requirements').textContent = mac ? 'MacOS 13+ · AppKit · .app' :
    win ? 'WindowsOS · WinForms · PowerShell 5.1 · .exe / .cmd' : system+' · Tcl/Tk 8.6+ · X11 / XWayland · .sh'
  window.setupPlan={os:system,manager,shell,list:checked.map(el=>el.parentNode.textContent)}
  document.dispatchEvent(new CustomEvent('setup-plan',{detail:window.setupPlan}))
}
const header = $('header')
const stops = $('aside')
const [up, down] = stops.querySelectorAll('a')
function jump() {
  const end = root.scrollHeight - root.clientHeight
  const focused = document.activeElement
  stops.hidden = end <= 1
  up.hidden = root.scrollTop <= 1
  down.hidden = root.scrollTop >= end - 1
  if (!stops.hidden && focused === up && up.hidden) down.focus({preventScroll:true})
  if (!stops.hidden && focused === down && down.hidden) up.focus({preventScroll:true})
}
stops.addEventListener('click', event => {
  const link = event.target.closest('a')
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  window.scrollTo({top:link === up ? 0 : root.scrollHeight, behavior:'instant'})
  jump()
})
// 导航换行或切换语言后，分组吸顶和页内跳转共用实际高度。
new ResizeObserver(() => {
  root.style.setProperty('--nav-height', header.offsetHeight+'px')
}).observe(header)

platforms.forEach(button=>{
  os.add(new Option(button.textContent))
  button.onclick=()=>{ os.value=button.textContent; render() }
})
for (const menu of [theme,language]) {
  const key = 'JobsConfigOS.'+menu.id
  try { menu.value=localStorage.getItem(key)||'auto' } catch {}
  if (!menu.value) {
    menu.value='auto'
    if (menu===theme) {
      try { localStorage.setItem(key,menu.value) } catch {}
    }
  }
  menu.onchange=()=>{
    try { localStorage.setItem(key,menu.value) } catch {}
    applyTheme()
    translate()
  }
}
os.onchange=render
$('#components').onchange=render
copy.onclick=async()=>{
  const command=$('#command')
  clearTimeout(resetCopy)
  try {
    await navigator.clipboard.writeText(command.textContent)
    copy.textContent=labels.copied
  } catch {
    const range=document.createRange()
    range.selectNodeContents(command)
    const selection=window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    copy.textContent=labels.manual
  }
  resetCopy=setTimeout(()=>{copy.textContent=labels.copy},2500)
}
media.addEventListener('change',applyTheme)
window.addEventListener('languagechange',translate)
window.addEventListener('resize',jump)
window.addEventListener('scroll',jump,{passive:true})
window.addEventListener('pageshow',event=>{
  if (!event.persisted && location.hash && performance.getEntriesByType('navigation')[0]?.type!=='back_forward')
    requestAnimationFrame(()=>document.querySelector(':target')?.scrollIntoView({behavior:'instant'}))
})
new ResizeObserver(jump).observe(document.body)
applyTheme()
translate()
jump()
