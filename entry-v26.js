/* The unlit entrance is a tactile scene; navigation begins after pulling the light. */
const ENTRY_SHAPES26 = {
  'round-table':{name:'圆边几',color:'#89CAEA',path:'M43 53H157Q174 53 174 66Q174 79 157 79H108V127H132Q141 127 141 137V141H59V137Q59 127 68 127H92V79H43Q26 79 26 66Q26 53 43 53Z'},
  'writing-desk':{name:'书桌',color:'#00BEFF',path:'M20 50H180Q187 50 187 57Q187 64 180 64H175V143H163V101H124V64H37V143H25V64H20Q13 64 13 57Q13 50 20 50ZM136 74V89H163V74ZM142 79V84H157V79Z'},
  'arch-cabinet':{name:'拱顶柜',color:'#89CAEA',path:'M100 13Q158 13 158 62V132H148L151 143Q152 149 145 149Q141 149 139 143L136 132H64L61 143Q59 149 55 149Q48 149 49 143L52 132H42V62Q42 13 100 13ZM100 25Q54 25 54 62V68H146V62Q146 25 100 25ZM54 79V120H95V79ZM105 79V120H146V79Z'},
  'spindle-chair':{name:'弧背椅',color:'#F1F0ED',path:'M100 14Q145 14 145 55V91H152Q159 91 159 99V111H147V146H134V111H66V146H53V111H41V99Q41 91 48 91H55V55Q55 14 100 14ZM100 27Q68 27 68 55V91H81V52H91V91H109V52H119V91H132V55Q132 27 100 27Z'},
  ottoman:{name:'软墩',color:'#00BEFF',path:'M56 61H144Q171 61 171 84V110Q171 126 153 129L156 141Q157 147 151 147H146Q142 147 140 141L137 131H63L60 141Q58 147 54 147H49Q43 147 44 141L47 129Q29 126 29 110V84Q29 61 56 61Z'},
  pendant:{name:'吊灯',color:'#FFFF00',path:'M95 9H105V58H118Q128 58 134 70L157 109Q162 119 149 119H51Q38 119 43 109L66 70Q72 58 82 58H95ZM87 127H113Q110 142 100 142Q90 142 87 127Z'},
  chaise:{name:'躺椅',color:'#89CAEA',path:'M28 40Q44 40 50 56L73 100H157Q176 100 176 114V126H160L165 143H151L146 126H53L48 143H34L39 126Q25 121 25 108L12 61Q7 40 28 40ZM82 79H145Q156 79 156 89V92H89Z'},
  'low-bookcase':{name:'矮书柜',color:'#F1F0ED',path:'M23 44H177V130H165V145H151V130H49V145H35V130H23ZM36 56V82H47V56ZM55 56V82H65V56ZM73 56V82H84V56ZM94 56V82H164V56ZM36 94V118H104V94ZM114 94V118H125V94ZM134 94V118H144V94ZM153 94V118H164V94Z'}
};
const ENTRY_TYPES26 = [...FURNITURE_V6.items.map(f=>f.type),...FURNITURE_V6.decor,...Object.keys(ENTRY_SHAPES26)];
function entryDrawing26(type) {
  const extra=ENTRY_SHAPES26[type];
  return extra?`<svg xmlns="http://www.w3.org/2000/svg" class="furniture-drawing silhouette23" data-furniture-type="${type}" style="color:${extra.color}" viewBox="0 0 200 160" aria-hidden="true" focusable="false"><g class="furniture-outline" fill="currentColor" stroke="currentColor" stroke-width=".25" stroke-linecap="round" stroke-linejoin="round"><path fill-rule="evenodd" vector-effect="non-scaling-stroke" d="${extra.path}"/></g></svg>`:svg6(type);
}
function darkFurnitureMarkup26() {
  return ENTRY_TYPES26.map((type,i)=>{
    const name=ENTRY_SHAPES26[type]?.name||bin17(type).name, drawing=entryDrawing26(type).replace('color:#303735','color:#F1F0ED');
    const color=drawing.match(/style="color:([^";]+)/)?.[1]||'#89CAEA';
    const reaction=/light|lamp|pendant/.test(type)?'light':/sofa|chair|chaise|ottoman|bench/.test(type)?'seat':'object';
    return `<button type="button" class="scattered-object" data-act="dark-feedback26" data-entry-object26="${type}" data-reaction26="${reaction}" data-token="f${i}" style="color:${color}" aria-label="${esc(name)}，点一下互动；拉绳开灯后进入">${drawing}</button>`;
  }).join('');
}
function darkScatterPoints26(width,height,seed=SCATTER_SEED24) {
  const random=scatterRandom24(seed),columns=width<height*1.15?5:6,rows=30/columns;
  const marginX=Math.min(28,width*.025),marginY=Math.min(20,height*.035);
  const cellW=(width-2*marginX)/columns,cellH=(height-2*marginY)/rows;
  const size=Math.max(18,Math.min(156,cellW*.78,cellH*.78/.8)),points=[];
  for(let row=0;row<rows;row++)for(let col=0;col<columns;col++){
    points.push({x:(marginX+(col+.5+(random()-.5)*.20)*cellW)/width*100,y:(marginY+(row+.5+(random()-.5)*.18)*cellH)/height*100,size,scale:.92+random()*.14,angle:(random()-.5)*8,row,col});
  }
  for(let i=points.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[points[i],points[j]]=[points[j],points[i]];}
  const boxes=points.map(p=>{const a=Math.abs(p.angle)*Math.PI/180,w=p.size*p.scale,h=w*.8;return {x:p.x/100*width,y:p.y/100*height,w:Math.cos(a)*w+Math.sin(a)*h,h:Math.cos(a)*h+Math.sin(a)*w};});
  let fit=1;
  for(let i=0;i<boxes.length;i++){
    const a=boxes[i];
    fit=Math.min(fit,.96*Math.min(2*a.x/a.w,2*(width-a.x)/a.w,2*a.y/a.h,2*(height-a.y)/a.h));
    for(let j=i+1;j<boxes.length;j++){const b=boxes[j];fit=Math.min(fit,.96*Math.max(Math.abs(a.x-b.x)/((a.w+b.w)/2),Math.abs(a.y-b.y)/((a.h+b.h)/2)));}
  }
  return points.map(p=>({...p,size:p.size*fit}));
}
window.removeEventListener('resize',layoutDarkHome24);
layoutDarkHome24 = function() {
  const field=$('.dark-entry26 .home-dark-field8');
  if(!field||field.hidden||!field.clientWidth||!field.clientHeight)return;
  const points=darkScatterPoints26(field.clientWidth,field.clientHeight);
  $$('.scattered-object',field).forEach((button,i)=>{
    const p=points[i];if(!p)return;
    for(const [key,value]of [['--sx',p.x+'%'],['--sy',p.y+'%'],['--ss',p.scale],['--angle',p.angle+'deg'],['--scatter-size24',p.size+'px']])button.style.setProperty(key,value);
    button.dataset.entryCell26=p.col+','+p.row;
  });
  field.dataset.arrangement26='30-occupied-cells';
};
window.addEventListener('resize',layoutDarkHome24);
function ropeHint26(dark) {
  const area=$('.cord-area'),cord=$('#cord');if(!area||!cord)return;
  area.classList.add('cord-cue26');
  cord.setAttribute('aria-label',dark?'拉绳开灯，也可点击':'拉绳关灯，回到黑幕');
  cord.setAttribute('aria-describedby','cord-hint26');
  const text=$('span',area);
  if(text){text.id='cord-hint26';text.innerHTML=dark?'PULL TO LIGHT<span class="cord-arrow26" aria-hidden="true">↓</span><small>向下拉绳 · 也可点一下</small>':'PULL TO DARK<small>拉绳关灯</small>';}
  if(dark){area.insertAdjacentHTML('beforeend','<span class="cord-instruction26">先开灯，再进入房间</span><span id="dark-entry-status26" class="entry-status26" role="status" aria-live="polite"></span>');}
}
const homeBefore26=homePage;
homePage = function() {
  homeBefore26();
  if(!V6.pull){
    const home=$('.home-v9'),field=$('.home-dark-field8');if(!home||!field)return;
    home.classList.add('dark-entry26');field.innerHTML=darkFurnitureMarkup26();
    const hint=$('.home-footer-hint9');if(hint)hint.textContent='点家具，让它回应 · 拉绳开灯，再进入房间';
    layoutDarkHome24();
  }
  ropeHint26(!V6.pull);
};
function respondDarkFurniture26(button) {
  if(V6.page!=='home'||V6.pull)return;
  const home=button.closest('.dark-entry26');if(!home)return;
  const r=button.getBoundingClientRect(),cx=r.x+r.width/2,cy=r.y+r.height/2;
  const neighbors=$$('.scattered-object',home).filter(b=>b!==button).map(b=>{const t=b.getBoundingClientRect();return {button:b,distance:Math.hypot(t.x+t.width/2-cx,t.y+t.height/2-cy)};}).sort((a,b)=>a.distance-b.distance).slice(0,2);
  for(const [i,b]of [button,...neighbors.map(n=>n.button)].entries()){
    const svg=$('svg',b);if(!svg)continue;
    b.classList.remove('responding26');void b.offsetWidth;b.classList.add('responding26');
    const animation=svg.animate?.(reduce.matches?[{opacity:1},{opacity:1}]:b.dataset.reaction26==='light'?[{opacity:1,filter:'drop-shadow(0 0 0 currentColor)'},{opacity:1,filter:'drop-shadow(0 0 12px currentColor)',offset:.45},{opacity:1,filter:'drop-shadow(0 0 0 currentColor)'}]:[{transform:'translateY(0) rotate(0deg)'},{transform:'translateY(-7px) rotate(-5deg)',offset:.32},{transform:'translateY(-2px) rotate(4deg)',offset:.65},{transform:'translateY(0) rotate(0deg)'}],{duration:reduce.matches?180:650,delay:i*80,easing:'ease-out'});
    const clear=()=>b.classList.remove('responding26');if(animation)animation.onfinish=clear;else setTimeout(clear,800);
  }
  const rope=$('.cord-area',home);rope?.classList.remove('prompted26');if(rope){void rope.offsetWidth;rope.classList.add('prompted26');}
  const status=$('#dark-entry-status26');if(status)status.textContent='家具回应了你。拉绳开灯后，进入房间。';
}
document.addEventListener('click',e=>{
  const button=e.target.closest('.dark-entry26 .scattered-object');
  if(!button||V6.pull)return;
  e.preventDefault();e.stopImmediatePropagation();respondDarkFurniture26(button);
},true);
