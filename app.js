const $=q=>document.querySelector(q)
const patterns=[[15,16,16,14,1,1,30],[14,17,17,31,17,17,17],[17,25,25,21,19,19,17],[15,16,16,23,17,17,15],[30,17,17,30,20,18,17],[31,16,16,30,16,16,31],[0,0,0,0,0,0,31],[30,17,17,30,17,17,30],[17,18,20,24,20,18,17]]
let pixels=''
patterns.forEach((rows,i)=>rows.forEach((r,y)=>{for(let j=0;j<5;j++)if(r&(16>>j))pixels+='<rect x="'+(i*6+j)+'" y="'+y+'" width="1" height="1" fill="'+(i===6?'#63efcc':'#f6fafb')+'"/>'}))
$('h1').innerHTML='<svg viewBox="0 0 53 7" shape-rendering="crispEdges" aria-hidden="true">'+pixels+'</svg>'
const c=$('canvas'),ctx=c.getContext('2d')
function sky(){c.width=Math.floor(c.offsetWidth/4);c.height=Math.floor(c.offsetHeight/4);let seed=777;const rand=()=>((seed=seed*16807%2147483647)/2147483647)
for(let i=0;i<c.width*.55;i++){let x=rand()*c.width|0,y=rand()*c.height|0;ctx.fillStyle=i%9?'#9de4ed48':'#86fce5aa';ctx.fillRect(x,y,1,1);if(i%15===0){ctx.fillRect(x-1,y,3,1);ctx.fillRect(x,y-1,1,3)}}
for(let k=0;k<3;k++){ctx.fillStyle=['#12323e','#0e2331','#0a1724'][k];for(let x=0;x<c.width;x+=2){let h=4+(2-k)*5+Math.sin(x*.046+k*2)*4+Math.cos(x*.12+k)*3+rand()*2;ctx.fillRect(x,c.height-Math.floor(h),2,40);if(rand()<.12){for(let a=0;a<4;a++)ctx.fillRect(x-a,c.height-Math.floor(h)-9+a*2,1+a*2,3)}}}}
sky();window.onresize=sky
const list=[
["Avatar Form",2,{"Idle":"avatar"},"#513165"],
["Fade Hound",1,{"Walk":"hound","Idle":"houndidle"},"#50374a"],
["Goatman",2,{"Walk":"goat","Idle":"goatidle"},"#454347"],
["Metal Gear RAY",3,{"Idle":"mech","Walk":"mechwalk"},"#503044"],
["Unseen Grasp",1,{"Idle":"wraith"},"#483461"],
["Servant",1,{"Worker idle":"worker","Worker 1":"worker1","Worker 2":"worker2","Fighter walk":"fighter"},"#542636"],
["Chicken REX",3,{"Walk":"rex","Stun":"stun","Idle":"rexidle"},"#304864"],
["Blade Knight",2,{"Idle":"knight"},"#1e4948"],
["Rotting Abomination",1,{"Move":"abom","Idle":"abomidle"},"#53342d"],
["Ice Ogre",2,{"Idle":"ogre"},"#305175"],
["Arquebus",3,{"Fire":"rifle"},"#49382a"],
["Dragon",1,{"Flight · Front":"dragon","Flight · Back":"back"},"#473562"],
["Nerubian",1,{"Idle":"nerubian","Walk":"neruwalk"},"#314875"],
["Conscript",2,{"Idle":"conscript"},"#404364"],
["Cragshaper",3,{"Hit":"crag"},"#594334"],
["Shade",1,{"Idle":"shade"},"#413662"],
["Vampire Cape",3,{"Spin":"cape"},"#345374"],
["Vampiller",2,{"Idle":"vamp"},"#5b333e"],
["Serum Briefcase",3,{"Preview":"serum"},"#354554"],
["Vile Sword",3,{"Preview":"sword"},"#553733"],
["Arbalest",3,{"Reload":"arbalest"},"#494136"],
["Draugr",2,{"Attack 1":"attack","Attack 2":"attack2","Walk 1":"walk","Walk 2":"walk2"},"#274558"],
["Jellyfish",1,{"Idle":"jelly","Spin":"spin"},"#373973"],
["Research Station",3,{"Activate":"station"},"#53412e"]]
const d=$('dialog'),grid=$('.grid'),types=['All','Creatures','Characters','Gear & tech']
function button(parent,label,fn){let b=document.createElement('button');b.textContent=label;b.onclick=fn;parent.append(b);return b}
function show(item){let [name,,clips]=item;d.querySelector('h3').textContent=name;let v=$('.variants');v.replaceChildren();let selected=Object.values(clips)[0]
for(let [label,file] of Object.entries({...clips,Still:Object.values(clips)[0]})){let b=button(v,label,()=>{for(let x of v.children)x.setAttribute('aria-pressed',x===b);if(label!=='Still')selected=file;let img=new Image;img.alt=name+' · '+label;img.src='art/'+selected+(label==='Still'?'.png':'.webp');if(label==='Still')img.className='still';$('.stage').replaceChildren(img)})}
v.firstChild.click();d.showModal()}
$('.hero').onclick=()=>show(list[0]);$('.close').onclick=()=>d.close();d.onclose=()=>$('.stage').replaceChildren();d.onclick=e=>{if(e.target===d&&!d.getBoundingClientRect().toJSON)return;if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}
types.forEach((label,i)=>{let b=button($('.tabs'),label,()=>{for(let x of $('.tabs').children)x.setAttribute('aria-pressed',x===b);grid.replaceChildren();for(let item of list.filter(x=>!i||x[1]===i)){let [name,,clips,color]=item,btn=button(grid,'',()=>show(item));btn.className='tile';btn.setAttribute('aria-label','Play '+name+' animation');btn.innerHTML='<div class="pic" style="--bg:'+color+'"><img loading="lazy" alt="" src="art/'+Object.values(clips)[0]+'.png"><span class="play">▶</span></div><div class="desc"><b>'+name+'</b><small>'+(Object.keys(clips).length>2?Object.keys(clips).length+' animations':Object.keys(clips).join(' · '))+'</small></div>'}})})
$('.tabs button').click()
