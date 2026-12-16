;(()=>{
const $=s=>document.querySelector(s)
const state={}
let notice,opener
const escapeText=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')
const img=(name,cls='')=>'<img class="'+cls+'" src="art/'+name+'.png" alt="">'
const btn=(act,cls,inside,extra='')=>'<button data-act="'+act+'" class="'+cls+'" '+extra+'>'+inside+'</button>'
const icon=(name,cls,act,label)=>btn(act,cls,img(name),'aria-label="'+label+'"')
const div=(cls,inside)=>'<div class="'+cls+'">'+inside+'</div>'
const heading=s=>div('heading',s)
const hint=s=>div('hint',s)
const key='fzz2'
const game=createGame({
  load:()=>JSON.parse(localStorage.getItem(key)||localStorage.getItem('fzz1')),save:db=>localStorage.setItem(key,JSON.stringify(db)),
  toast,view,duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:3250
})
function toast(text){
  const box=$('#toast')
  clearTimeout(notice)
  box.textContent=text
  box.hidden=false
  notice=setTimeout(()=>box.hidden=true,1700)
}
function view(patch){
  const before=state.page
  Object.assign(state,patch)
  const {meal,meals,options,angle,busy,duration,page,count}=state
  if(patch.options && busy){
    // Keep the rotating elements in place so the CSS rotation remains continuous.
    document.querySelectorAll('.slot').forEach((el,i)=>{
      const food=options[i]
      el.querySelector('img').src='art/'+food.art+'.png'
      const label=el.querySelector('.name')
      label.textContent=food.label
      label.classList.toggle('long',food.name.length>=4)
    })
  }
  if(patch.options && !busy){
    $('.tabs').innerHTML=meals.slice(0,4).map((m,i)=>btn('select','tab '+(i===meal?'picked':''),m,'aria-pressed="'+(i===meal)+'" data-val="'+i+'"')).join('')
    $('.tabs').insertAdjacentHTML('beforeend',btn('themes','tab more '+(meal>=4?'picked':''),(meal>=4?escapeText(meals[meal]):'更多')+div('caret',''),'aria-label="更多转盘"'))
    $('.rotor').innerHTML=img('inside'+count,'full')+options.map((o,i)=>
      '<div class="slot" style="transform:rotate('+i*360/count+'deg)">'+div('food',img(o.art)+div('name '+(o.name.length>=4?'long':''),escapeText(o.label)))+'</div>'
    ).join('')
  }
  if('all' in patch || 'total' in patch){
    const {all,total}=state
    $('.scope').innerHTML=btn('scope',all?'active':'','全菜单 '+total+' 项','data-val="1" aria-pressed="'+all+'"')+div('line','')+
      btn('scope',!all?'active':'','只转盘上 '+count+' 项','data-val="0" aria-pressed="'+(!all)+'"')
  }
  if('busy' in patch){
    const r=$('.rotor')
    r.style.transitionDuration=(angle?duration:0)+'ms'
    r.style.transform='rotate('+angle+'deg)'
    r.querySelectorAll('.food').forEach((el,i)=>{
      el.style.transitionDuration=r.style.transitionDuration
      el.style.transform='rotate('+(-angle-360*i/count)+'deg)'
    })
    $('.spin').innerHTML=img('die')+(busy?'转动中…':'转一下')
    $('.spin').classList.toggle('busy',busy)
    document.querySelectorAll('.app button').forEach(el=>el.disabled=busy)
  }
  if(before!==page){
    if(!before)opener=document.activeElement
    $('#layer').innerHTML=page?div('mask','<div class="scrim" data-act="close"></div><section role="dialog" aria-modal="true" class="modal '+page+'">'+icon('x','close','close','关闭')+modal()+'</section>'):''
    $('.app').inert=!!page
    if(page==='invite')buildPoster($('.poster'),state).catch(()=>{
      if($('.poster'))$('.poster').parentElement.replaceWith(document.createTextNode(state.text))
    })
    if(page){
      $('.heading').id='title'
      $('.modal').setAttribute('aria-labelledby','title')
      $('.close').focus({preventScroll:true})
    }else if(opener&&opener.isConnected)opener.focus({preventScroll:true})
  }
  if(page==='edit'){
    if(before!==page||patch.draft)renderRows()
    if(before!==page||patch.art){
      document.querySelectorAll('.choice').forEach((b,i)=>{
        b.classList.toggle('chosen',state.art===state.icons[i])
        b.setAttribute('aria-pressed',String(state.art===state.icons[i]))
      })
    }
    if('input' in patch){$('.add input').value=patch.input;$('.list').scrollTop=0}
    else if(before==='removeTheme')$('.add input').value=state.input
  }
}
function modal(){
  const {page,food,history,meal,meals,icons}=state
  if(page==='edit')return heading('编辑'+escapeText(meals[meal])+'菜单')+hint('')+
    div('add','<input maxlength="12" placeholder="添加菜名或店名" aria-label="添加菜名或店名" autocomplete="off">'+icon('plus','','add','添加'))+
    div('choices',icons.map((id,i)=>btn('art','choice',img(id),'aria-label="插画 '+(i+1)+'" data-val="'+i+'"')).join(''))+
    div('list','')+btn('save','major','保存菜单')+
    (meal>=state.builtins?btn('askRemove','simple removeThemeBtn',img('trash')+'删除这个转盘'):'')
  if(page==='themes'){
    const cards=meals.map((m,i)=>btn('select','theme '+(meal===i?'picked ':'')+(i>=state.builtins?'own':''),
      img(state.covers[i])+escapeText(m),'data-val="'+i+'" aria-pressed="'+(i===meal)+'"')).join('')
    return heading('选择转盘')+div('themeScroll',div('grids',cards))+
      btn('newTheme','minor createTheme',img('plus')+'新建转盘')
  }
  if(page==='newTheme')return heading('新建转盘')+
    '<label class="field">转盘名<input data-field="title" maxlength="4" placeholder="如 公司楼下，最多 4 个字" autocomplete="off"></label>'+
    '<label class="field">候选项<textarea data-field="entries" maxlength="1400" placeholder="如 牛肉面、煲仔饭、小笼包"></textarea></label>'+
    hint('至少填 2 项，用逗号、顿号或换行分隔')+
    div('actions',btn('themes','minor','返回')+btn('create','major','创建并使用'))
  if(page==='removeTheme')return heading('删除这个转盘？')+
    hint('将删除「'+escapeText(meals[meal])+'」和其中的所有选项。用餐记录会保留。')+
    div('actions',btn('cancelRemove','minor','取消')+btn('removeTheme','major','确认删除'))
  if(page==='history')return heading('用餐记录')+
    div('list',history.length?history.map(h=>div('row',img(h.art)+div('details',escapeText(h.name)+div('muted',escapeText(h.date)))+div('type',escapeText(h.meal)))).join(''):
    div('empty',img('rice')+'<div>还没有用餐记录</div>'+hint('转完点「就吃这个」，这顿就记好啦')))+
    (history.length?btn('askClear','simple',img('trash')+'清空记录'):'')
  if(page==='clear')return heading('清空用餐记录？')+hint('清空后无法恢复，菜单不受影响。')+
    div('actions',btn('history','minor','取消')+btn('clear','major','确定清空'))
  if(page==='invite')return heading(food?'约朋友一起吃':'让朋友选一选')+
    '<a download="饭转转.png" class="posterLink"><img alt="'+escapeText(state.text)+'" class="poster"></a>'+
    hint('长按或点击保存图片，发给饭搭子')+
    div('actions',btn('back','minor','返回')+btn('copy','major','复制文案'))+
    (navigator.share?btn('send','simple',img('share')+'系统分享'):'')
  return heading(page==='friend'?'朋友约你吃':'这顿就吃')+
    div('prize',img('confetti','stars')+img(food.art,'big'))+div('dish',escapeText(food.name))+
    div('actions',btn('spin','minor',page==='friend'?'自己转转':'再转一次')+btn('confirm','major','就吃这个'))+
    btn('invite','simple',img('share')+'约朋友一起吃')
}
function renderRows(){
  $('.hint').textContent='已选 '+state.enabled+' 项 · 至少选 2 项，盘面显示最多 8 项'
  const selected=document.activeElement
  $('.list').innerHTML=state.draft.map((o,i)=>div('row',
    btn('toggle','option '+(o.on?'':'off'),img(o.art)+div('details',escapeText(o.name))+div('check',o.on?img('tick'):''),
      'aria-pressed="'+o.on+'" data-val="'+i+'"')+
    (o.custom?btn('remove','delete',img('trash'),'aria-label="删除" data-val="'+i+'"'):'')
  )).join('')
  if(selected.dataset.act==='toggle')document.querySelectorAll('.option')[Number(selected.dataset.val)]?.focus({preventScroll:true})
}
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-act]')
  if(!b)return
  const {act,val}=b.dataset
  if(act==='copy'){
    try{await navigator.clipboard.writeText(state.text);toast('已复制，发给饭搭子吧')}
    catch(err){
      const range=document.createRange()
      const temp=document.createElement('span')
      temp.textContent=state.text
      $('.modal').appendChild(temp)
      range.selectNodeContents(temp)
      const sel=window.getSelection()
      sel.removeAllRanges();sel.addRange(range)
      if(document.execCommand('copy')){toast('已复制');temp.remove()}else toast('请长按文案复制')
    }
  }else if(act==='send'){
    try{
      const files=$('.poster')?.file ? [$('.poster').file] : []
      await navigator.share(files.length && navigator.canShare?.({files})?{files,text:state.text}:{text:state.text})
    }catch(err){if(err.name!=='AbortError')toast('请复制文案分享')}
  }else game.do(act,Number(val))
})
document.addEventListener('input',e=>{if(e.target.matches('.add input'))game.do('input',e.target.value)
  if(e.target.dataset.field)game.do(e.target.dataset.field,e.target.value)})
document.addEventListener('keydown',e=>{
  if(e.isComposing)return
  if(e.key==='Escape')game.do(state.page==='invite'?'back':'close')
  if(e.key==='Enter'&&e.target.matches('.add input'))game.do('add')
})
game.start()
if(location.pathname.endsWith('/menu.html'))game.do('themes')
if(typeof assets==='undefined' && 'serviceWorker' in navigator && location.protocol==='https:'){
  navigator.serviceWorker.register('./sw.js').catch(()=>{})
}
})()
