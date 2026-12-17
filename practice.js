(() => {
 const root=document.getElementById('blind')
 const tasks=[
 ['easing','easing','右侧圆点','两边同时从起点出发','右边晚一拍出发','右侧先快后慢，半程已走约 88%','两边始终等速','两边同时抵达终点','右侧越过终点再回弹'],
 ['focus','rack-focus','左侧场景','从近处 A 清晰时开始','从全景模糊时开始','A 逐渐模糊，B 逐渐清晰','所有景物一起变清晰','远处 B 清晰，A 虚化','前后景同样清晰'],
 ['scroll','scroll','左侧进度','模拟滚动位置增加时','仅在越过阈值后','位置停留时左侧也停在 60%','停留时继续走满','回退后左侧降至 25%','回退后保持 100%'],
 ['hotspot','hotspot','左侧编号','带编号的面开始旋转时','当编号移出模型时','编号跟随表面透视变化','编号保持在屏幕正中央','编号仍贴在原来的面上','编号脱离模型'],
 ['truck-pan','truck-pan','左侧空间','机位开始水平移动时','原地改变焦距时','近景比远景移动得快','所有物体等量平移','前后物体相对位置改变','前后物体相对位置不变'],
 ['signaling','signaling','右侧图表','时间从起点向前推进','等到整条曲线绘完才开始','标记沿曲线移动，虚线同步更新','曲线整体向右移动','标记抵达曲线右端','标记始终停在原点']
 ]
 if(root){
  const $=s=>root.querySelector(s)
  let n=0
  const stages=['触发条件','变化过程','结束状态']
  for(const [kind]of tasks){
   const lab=document.querySelector('#term-cards [data-lab="'+kind+'"]').cloneNode(true)
   lab.querySelectorAll('.live-label').forEach((el,i)=>el.textContent=i?'对照 B':'对照 A')
   lab.dataset.start='0'
   $('.scope').append(lab)
  }
  function render(){
   const [kind,id,title,...pairs]=tasks[n]
   root.querySelectorAll('[data-lab]').forEach(el=>{
    el.hidden=el.dataset.lab!==kind
    el.dispatchEvent(new Event('atlas-pause'))
    el.querySelector('[data-live=reset]').click()
   })
   $('.counter').textContent='观察 '+(n+1)+' / '+tasks.length+'　·　'+title
   $('.parts').replaceChildren()
   $('.solution').hidden=true
   $('[role=status]').textContent=''
   stages.forEach((stage,i)=>{
    const group=document.createElement('fieldset')
    group.innerHTML='<legend>'+stage+'</legend>'
    const answers=[0,1]
    if(Math.random()<.5)answers.reverse()
    for(const a of answers){
     const opt=document.createElement('label')
     opt.innerHTML=`<input type="radio" required name="part${i}" value="${a}"> ${pairs[i*2+a]}`
     group.append(opt)
    }
    $('.parts').append(group)
   })
   $('form').onchange=()=>{$('.solution').hidden=true;$('[role=status]').textContent=''}
   $('form').onsubmit=e=>{
    e.preventDefault()
    const values=new FormData(e.target)
    const wrong=stages.filter((_,i)=>values.get('part'+i)!=='0')
    $('[role=status]').textContent=wrong.length?'再观察'+wrong.join('、')+'。拖动进度条，看看中间和最后一帧。':'三段都吻合。可复制为验收说明。'
    if(!wrong.length){
      $('.solution').hidden=false
      $('.solution p').textContent=title+'：'+[pairs[0],pairs[2],pairs[4]].join('，')+'。'
      $('.solution a').href='#term-'+id
    }
   }
  }
  $('.nextcase').onclick=()=>{n=(n+1)%tasks.length;render();$('.counter').focus()}
  $('.solution a').onclick=()=>document.getElementById('clear-filters').click()
  render()
 }
 document.querySelectorAll('[data-take]').forEach(button=>button.onclick=async()=>{
  const p=button.parentElement.querySelector('[data-brief]')
  try{await navigator.clipboard.writeText(p.innerText);button.textContent='已复制'}
  catch{const range=document.createRange();range.selectNodeContents(p);const s=getSelection();s.removeAllRanges();s.addRange(range);button.textContent='已选中，请手动复制'}
 })
})()
