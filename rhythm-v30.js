/* V30: uniform entrance objects, balanced bilingual type, and an inline light. */
function textSeed30(text){return [...text].reduce((v,c)=>Math.imul(v^c.codePointAt(0),16777619)>>>0,2166136261);}
function copyTokens30(parts,language){const tokens=[];for(const part of parts){if(typeof part==='number')continue;
 const page=typeof part==='object'?part.page:({display:'database',exhibition:'exhibition',premise:'premise'}[part]);
 if(page){const text=typeof part==='object'?part.word:part;tokens.push({html:`<a class="flow-keyword7 highlighter8" href="#${page}" data-section="${page}">${text}</a>`,weight:text.length,word:true});continue;}
 const segments=language==='zh'&&typeof Intl.Segmenter==='function'?[...new Intl.Segmenter('zh-CN',{granularity:'word'}).segment(part)].map(s=>({text:s.segment,word:!!s.isWordLike})):Array.from(part.matchAll(/\s+|[^\s]+/g),m=>({text:m[0],word:/[\p{L}\p{N}]/u.test(m[0])}));
 for(const segment of segments)tokens.push({html:segment.text,weight:segment.text.length,word:segment.word});
 }return tokens;}
function insertFurniture30(parts,indices,language,seed,pendant=false){const tokens=copyTokens30(parts,language),random=scatterRandom24(seed),types=bins17().map(b=>b.type);let total=0;
 const candidates=[];tokens.forEach((t,i)=>{total+=t.weight;if(t.word&&i<tokens.length-1)candidates.push({index:i,at:total});});
 const usable=candidates.filter(c=>c.at>total*.045&&c.at<total*.95),count=indices.length+(pendant?1:0),selected=[];
 for(let i=0;i<count;i++){let best=null,score=-Infinity;for(let attempt=0;attempt<80;attempt++){const c=usable[Math.floor(random()*usable.length)];if(!c||selected.some(s=>s.index===c.index))continue;const p=c.at/total,spacing=selected.length?Math.min(...selected.map(s=>Math.abs(p-s.at/total))):.5-Math.abs(p-(.15+random()*.7));const value=spacing*(.7+random()*.6);if(value>score){score=value;best=c;}}if(best)selected.push(best);}
 selected.sort((a,b)=>a.index-b.index);const ordered=[...indices];for(let i=ordered.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[ordered[i],ordered[j]]=[ordered[j],ordered[i]];}
 if(pendant)ordered.splice(Math.floor(random()*(ordered.length+1)),0,'pendant');
 const inserts=new Map(selected.map((p,i)=>{const type=ordered[i],w=(1.18+random()*.46).toFixed(3);const button=type==='pendant'?`<button id="cord" type="button" class="home-inline7 home-furniture19 inline-light30" data-act="pull" data-token="pendant30" role="switch" aria-checked="true" aria-label="点击吊灯关灯，返回黑幕" title="Click to turn off the light" style="--inline-width30:${w}em"><b>${entryDrawing26('pendant')}</b></button>`:furnitureButton19(types[type],'home-inline7 home-furniture19 inline-object30',`data-token="f${type}" style="--inline-width30:${w}em"`);
 return [p.index,language==='zh'?button:' '+button+' '];}));
 return tokens.map((t,i)=>t.html+(inserts.get(i)||'')).join('');
}
const INLINE_LIGHT_SLOT30=Math.floor(scatterRandom24(SCATTER_SEED24^0x1a30)()*6);
homeFlow8=function(){return CHAPTERS8.map(([page,en,name],section)=>{const numbers=HOME_EN29[page].filter(p=>typeof p==='number');const zh=numbers.filter((_,i)=>i%2===0),english=numbers.filter((_,i)=>i%2===1);const seed=SCATTER_SEED24^textSeed30(page);
 return `<section class="home-chapter10 bilingual-chapter29" data-section="${page}"><div class="chapter-copy29"><p lang="zh-CN" class="prose-zh29" data-home-paragraph="${page}" data-copy-language29="zh">${insertFurniture30(HOME_ZH29[page],zh,'zh',seed,INLINE_LIGHT_SLOT30===section*2)}</p><p lang="en" class="prose-en29" data-copy-language29="en">${insertFurniture30(HOME_EN29[page],english,'en',seed^0x30ab,INLINE_LIGHT_SLOT30===section*2+1)}</p></div><a class="chapter-enter10 chapter-enter30" href="#${page}" data-section="${page}" aria-label="进入${name}"><svg class="entry-chevron30" viewBox="0 0 24 24" aria-hidden="true"><path d="m8 4 8 8-8 8"/></svg><span>${en}</span></a></section>`;
}).join('');};

function uniformScatter30(width,height,seed=SCATTER_SEED24,exclusion=null){const count=ENTRY_TYPES26.length,normalSize=Math.max(18,Math.min(146,Math.sqrt(width*height/count)*.72));
 for(const fit of [1,.98,.96,.94,.92,.9,.86,.82,.76,.68]){const size=normalSize*fit,w=size*1.1,h=size*.93;
 for(let restart=0;restart<12;restart++){const random=scatterRandom24(seed+restart*104729),points=[];for(let i=0;i<count;i++){let best=null,bestScore=-Infinity;for(let attempt=0;attempt<360;attempt++){
 const x=w/2+3+random()*(width-w-6),y=h/2+3+random()*(height-h-6);
 if(exclusion&&Math.abs(x-exclusion.x)<(w+exclusion.w)/2+7&&Math.abs(y-exclusion.y)<(h+exclusion.h)/2+7)continue;
 if(points.some(p=>Math.abs(x-p.px)<w+4&&Math.abs(y-p.py)<h+4))continue;
 const nearest=points.length?Math.min(...points.map(p=>Math.hypot(x-p.px,(y-p.py)/.85))):1;
 const score=nearest*(.77+random()*.46);if(score>bestScore){bestScore=score;best={px:x,py:y};}
 }if(!best)break;points.push({...best,x:best.px/width*100,y:best.py/height*100,size,scale:1,angle:(random()-.5)*12});}
 if(points.length===count){for(let i=count-1;i>0;i--){const j=Math.floor(random()*(i+1));[points[i],points[j]]=[points[j],points[i]];}return points.map(p=>({...p,layoutFit30:fit}));}
 }}
 return [];
}
darkScatterPoints26=function(width,height,seed=SCATTER_SEED24){return uniformScatter30(width,height,seed);};
function normalizeDark30(root){for(const svg of root.querySelectorAll('svg.furniture-drawing')){const g=svg.querySelector('.furniture-outline');if(!g)continue;try{const b=g.getBBox();if(!b.width||!b.height)continue;const w=Math.max(b.width+12,(b.height+12)*1.25),h=w/1.25;svg.setAttribute('viewBox',[b.x+b.width/2-w/2,b.y+b.height/2-h/2,w,h].join(' '));}catch{}}}
window.removeEventListener('resize',layoutDarkHome24);
layoutDarkHome24=function(){const home=$('.dark-entry26'),field=home?.querySelector('.home-dark-field8'),roof=home?.querySelector('.original-roof'),lamp=home?.querySelector('.central-lamp29');if(!field||field.hidden||!roof||!lamp)return;
 home.classList.add('organic-entry27');placeLamp29();home.style.setProperty('--entry-top27',Math.ceil(roof.getBoundingClientRect().bottom-home.getBoundingClientRect().top+26)+'px');
 if(!field.clientWidth||!field.clientHeight)return;const f=field.getBoundingClientRect(),r=lamp.getBoundingClientRect();const reserve={x:r.left+r.width/2-f.left,y:r.top+r.height/2-f.top,w:r.width,h:r.height};
 const points=uniformScatter30(field.clientWidth,field.clientHeight,SCATTER_SEED24,reserve);
 $$('.scattered-object',field).forEach((button,i)=>{const p=points[i];if(!p)return;for(const[k,v]of [['--sx',p.x+'%'],['--sy',p.y+'%'],['--ss',1],['--angle',p.angle+'deg'],['--scatter-size24',p.size+'px']])button.style.setProperty(k,v);});
 field.dataset.arrangement30='uniform-size-random';normalizeDark30(field);
};
const homeBefore30=homePage;
homePage=function(){homeBefore30();if(V6.pull){$('.central-lamp29')?.remove();}else{$('#cord')?.setAttribute('data-token','pendant30');layoutDarkHome24();}};
window.addEventListener('resize',layoutDarkHome24);
