// Everything is drawn locally. Never include the private preview URL or the user's history.
async function buildPoster(target,{food,options,meals,meal}) {
  const art={}
  await Promise.all(['rice','title','confetti','star',...(food?[food]:options).map(o=>o.art)].map(async name=>{
    const pic=new Image()
    pic.src='art/'+name+'.png'
    await pic.decode()
    art[name]=pic
  }))
  const c=document.createElement('canvas')
  c.width=960;c.height=1200
  const ctx=c.getContext('2d'),brown='#422313'
  ctx.scale(2,2)
  function rect(x,y,w,h,r,color,stroke=0){
    ctx.fillStyle=color
    ctx.beginPath()
    ctx.roundRect(x,y,w,h,r)
    ctx.fill()
    if(stroke){ctx.strokeStyle=brown;ctx.lineWidth=stroke;ctx.stroke()}
  }
  function text(s,x,y,size,width,color=brown){
    ctx.font='900 '+size+'px "PingFang SC","Microsoft Yahei",sans-serif'
    ctx.fillStyle=color;ctx.textAlign='center'
    ctx.fillText(s,x,y,width)
  }
  const image=(id,x,y,w,h=w)=>ctx.drawImage(art[id],x-w/2,y-h/2,w,h)
  rect(0,0,480,600,0,'#ffd040')
  for(let i=0;i<600;i+=24){
    rect(0,i,480,1,0,'#ffdf7d');rect(i,0,1,600,0,'#ffdf7d')
  }
  rect(23,27,434,510,36,brown)
  rect(23,21,434,510,36,'#fff8e9',4)
  image('title',240,88,358,66)
  if(food){
    image('confetti',240,241,388,204)
    image(food.art,240,239,204)
    text(food.name,240,410,50,372)
  }else{
    const rows=Math.ceil(options.length/4)
    options.forEach(({name,art},i)=>{
      const count=Math.min(4,options.length-4*Math.floor(i/4))
      const x=240+(i%4-(count-1)/2)*100,y=(rows===1?252:190)+Math.floor(i/4)*143
      image(art,x,y,80)
      text(name,x,y+64,20,92)
    })
  }
  rect(73,446,334,58,29,'#ff5c31',3)
  text(food?'这顿一起吃吧！':meals[meal]+'你来选，想吃哪道？',240,484,25,288,'white')
  image('rice',191,568,38)
  text('饭转转',258,577,25,85)
  const url=c.toDataURL()
  target.src=url;target.parentElement.href=url
  c.toBlob(blob=>{if(blob)target.file=new File([blob],'饭转转.png',{type:'image/png'})})
}
