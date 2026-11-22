/* V29 continues v27: paired paragraphs, a pendant light switch and one framed view system. */
const SECTION_ORDER29=['database','exhibition','premise'];
CHAPTERS8.sort((a,b)=>SECTION_ORDER29.indexOf(a[0])-SECTION_ORDER29.indexOf(b[0]));
HOME_COPY8.sort((a,b)=>SECTION_ORDER29.indexOf(a[0])-SECTION_ORDER29.indexOf(b[0]));
const HOME_ZH29={
 database:['走近一点，',14,'再换个角度看。在', {page:'database',word:'展示'},15,'中，图像沿着家具的线索聚在一起，',16,'也可以铺展到四面墙上。',17,'沿一条关联阅读，并置两种视角，',18,'或者把一张图像放进书柜，',19,'与另一张并排。客厅会随着',20,'我们观看的方式而改变。',21],
 exhibition:['一间尚未完成的房间，',0,'为图像、资料和关系留下位置。',1,'这里的',{page:'exhibition',word:'展览'},2,'并非固定的结果：它可以组装、移动，',3,'可以拆开，',4,'再重新聚合。每一次停留，',5,'都能带来另一种阅读。',6],
 premise:['一个客厅，能让人感到多熟悉？',7,'这份档案的',{page:'premise',word:'前提'},8,'从客、伴、主出发，',9,'观察交谈有多热烈、',10,'接触铺得多广、',11,'关系深入到哪里，',12,'以及谁能自由行动。这四个问题互不替代，却能一起描述此刻的相处。',13]
};
const HOME_EN29={
 database:['Look closer, ',14,'then change your point of view. In the ',{page:'database',word:'display'},15,', images gather along the clues of furniture ',16,'or spread onto four walls around you. ',17,'Follow a connection, compare two views, ',18,'or pin one image ',19,'beside another. A room changes ',20,'with the way we look at it. ',21],
 exhibition:HOME_COPY8.find(([page])=>page==='exhibition')[1],
 premise:['How familiar can a living room become? ',7,'The ',{page:'premise',word:'premise'},8,'of this archive begins with guest, companion, and host. ',9,'The heat of an exchange, ',10,'the extent of contact, ',11,'the depth of intimacy, ',12,'and the freedom to act are four different questions. They remain distinct, yet together describe how we relate to one another. ',13]
};
function homeText29(parts,language,indices){const types=bins17().map(b=>b.type);return parts.map(part=>{
 if(typeof part==='number')return indices.has(part)?furnitureButton19(types[part],'home-inline7 home-furniture19',`data-token="f${part}"`):'';
 const page=typeof part==='object'?part.page:['exhibition','premise','display'].includes(part)?({display:'database',exhibition:'exhibition',premise:'premise'}[part]):null;
 if(page)return `<a class="flow-keyword7 highlighter8" href="#${page}" data-section="${page}">${typeof part==='object'?part.word:part}</a>`;
 return part;
}).join('');}
homeFlow8=function(){return CHAPTERS8.map(([page,en,name])=>{
 const numbers=HOME_EN29[page].filter(p=>typeof p==='number');
 const zh=new Set(numbers.filter((_,i)=>i%2===0)),english=new Set(numbers.filter((_,i)=>i%2===1));
 return `<section class="home-chapter10 bilingual-chapter29" data-section="${page}"><div class="chapter-copy29"><p lang="zh-CN" class="prose-zh29" data-home-paragraph="${page}" data-copy-language29="zh">${homeText29(HOME_ZH29[page],'zh',zh)}</p><p lang="en" class="prose-en29" data-copy-language29="en">${homeText29(HOME_EN29[page],'en',english)}</p></div><a class="chapter-enter10" href="#${page}" data-section="${page}" aria-label="进入${name}"><span>${en}</span></a></section>`;
}).join('');};

const ROOM_ZH29={
 all:{theme:'一间属于彼此的客厅。',parts:['客人到来，',0,'伙伴停留，',1,'主人为彼此腾出一点空间。',2,'座位让我们靠近，',3,'桌面承接日常，',4,'也为倾听、',5,'停顿，',6,'以及改变相处方式留下位置。',7]},
 guest:{theme:'一个受到欢迎的位置。',parts:['欢迎，',0,'发生在落座之前。',1,'房间保留着一点距离，',2,'也留出一把被邀请的椅子。',3,'桌面隔在彼此之间，',4,'门却可以打开。',5,'谁能进入，',6,'又由谁来选择一个位置？',7]},
 companion:{theme:'一处在你身旁的位置。',parts:['我们分享座位，',0,'共用桌面，',1,'也分享一小段时间。',2,'窗户通向逐渐熟悉的房间，',3,'家具为交谈、',4,'日常习惯、',5,'安静的陪伴，',6,'以及靠近与自在之间的距离，留下空间。',7]},
 host:{theme:'一间可以由自己安排的客厅。',parts:['我们知道坐在哪里，',0,'哪些东西可以移动，',1,'也知道何时把灯留着。',2,'房间容纳熟悉的生活，',3,'座位可以认领，',4,'桌面可以分享，',5,'习惯可以改变，',6,'也可以再为另一个人腾出一点位置。',7]}
};
const ROOM_EN29=Object.fromEntries(Object.entries(ROOM_COPY14).map(([k,c])=>[k,{theme:c.theme,parts:[...c.parts]}]));
ROOM_EN29.host.parts=ROOM_EN29.host.parts.map(p=>typeof p==='string'?p.replace('This open house shows its furniture.','This open house makes space for familiar routines.'):p);
function roomText29(parts,language){return parts.map(p=>typeof p==='number'?(p%2===(language==='zh'?0:1)?readerFurniture14(p):''):p).join('');}
roomIntroduction14=function(){const zh=ROOM_ZH29[V6.role],en=ROOM_EN29[V6.role];return `<section class="room-introduction14" aria-label="${roleName9(V6.role)}房屋介绍"><div class="introduction-composition15 introduction-${V6.role}15"><div class="bilingual-room29"><p lang="zh-CN" class="prose-zh29"><em class="marker14">${zh.theme}</em> ${roomText29(zh.parts,'zh')}</p><p lang="en" class="prose-en29"><em class="marker14">${en.theme}.</em> ${roomText29(en.parts,'en')}</p></div>${inlineHouse14()}</div></section>`;};

// No lateral page carousel. Role selection remains available inside Display.
roleArrows17=function(){return '';};
carouselRole9=function(){};
const facadeBefore29=facadeMarkup9;
facadeMarkup9=function(){return facadeBefore29().replace(/<button class="neighbor-house9[\s\S]*?<\/button>/g,'').replace(/<button class="house-carousel-arrow9[\s\S]*?<\/button>/g,'');};
function menuEnglish29(markup){return markup.replace(/<small>(展览|前提|展示)<\/small>/g,'');}
const navBefore29=navContent12;
navContent12=function(){const n=navBefore29();n.bottom=menuEnglish29(n.bottom);
 if(V6.page==='home')n.bottom=n.bottom.replace(/<button\b[^>]*data-act="exterior-role"[\s\S]*?<\/button>/g,'');
 if(V6.page==='home'&&!V6.pull){n.top='';n.utility='';}
 if(isEditorial14())n.utility='';
 return n;
};
const layoutBefore29=renderLayout20;
renderLayout20=function(){if(V6.page==='home'&&!V6.pull){U20.open=false;const panel=$('#layout-panel20');if(panel)panel.hidden=true;return;}layoutBefore29();};
archiveHeader17=function(){return `<header class="database-top"><button class="db-wordmark" data-act="navigate" data-page="home"><span>几分熟</span><small>HOW AT HOME ARE YOU?</small></button><div class="db-identity13"><h1>所有关系</h1></div></header>`;};

// Move the existing pendant, not the old rope, into the centre of the scene.

// Filled, single-color body profiles for the additional entrance furniture.
ENTRY_SHAPES26['writing-desk'].path='M20 50H180Q188 50 188 59Q188 68 180 68H175V129H167V143H153V129H47V143H33V129H25V68H20Q12 68 12 59Q12 50 20 50ZM132 83Q127 83 127 88Q127 93 132 93H154Q159 93 159 88Q159 83 154 83Z';
ENTRY_SHAPES26['arch-cabinet'].path='M100 13Q158 13 158 62V132H148L151 143Q152 149 145 149Q141 149 139 143L136 132H64L61 143Q59 149 55 149Q48 149 49 143L52 132H42V62Q42 13 100 13ZM96 66V122H104V66ZM76 88Q72 88 72 93V106Q72 111 76 111Q80 111 80 106V93Q80 88 76 88ZM124 88Q120 88 120 93V106Q120 111 124 111Q128 111 128 106V93Q128 88 124 88Z';
ENTRY_SHAPES26['spindle-chair'].path='M100 14Q145 14 145 55V85H55V55Q55 14 100 14ZM49 92H151Q159 92 159 101V115H147V146H132V115H68V146H53V115H41V101Q41 92 49 92Z';
ENTRY_SHAPES26['low-bookcase'].path='M31 44H169Q177 44 177 52V130H165V145H151V130H49V145H35V130H23V52Q23 44 31 44ZM41 58V81H49V58ZM58 58V81H66V58ZM75 58V81H83V58ZM92 58V81H100V58ZM112 97V117H120V97ZM129 97V117H137V97ZM146 97V117H154V97Z';

const pendantIndex29=ENTRY_TYPES26.indexOf('pendant');if(pendantIndex29>=0)ENTRY_TYPES26.splice(pendantIndex29,1);
ropeHint26=function(dark){const area=$('.cord-area');if(!area)return;area.className='cord-area central-lamp29';
 area.innerHTML=`<button id="cord" type="button" data-act="pull" role="switch" aria-checked="${!dark}" aria-label="${dark?'点击吊灯开灯，也可向下拉动':'点击吊灯关灯，返回黑幕'}" aria-describedby="lamp-hint29"><b class="lamp-bob29">${entryDrawing26('pendant')}</b></button><span id="lamp-hint29">${dark?'CLICK OR PULL TO LIGHT':'CLICK TO DARK'}</span><span id="dark-entry-status26" class="entry-status26" role="status" aria-live="polite"></span>`;
 placeLamp29();if(dark)layoutDarkHome24();
};
function placeLamp29(){const area=$('.central-lamp29'),home=area?.closest('.home-v9,.home-page19'),roof=home?.querySelector('.original-roof');if(!area||!home||!roof)return;home.style.setProperty('--switch-top29',Math.ceil(roof.getBoundingClientRect().bottom-(area.offsetParent||home).getBoundingClientRect().top+12)+'px');}
window.removeEventListener('resize',layoutDarkHome24);
layoutDarkHome24=function(){const home=$('.dark-entry26'),field=home?.querySelector('.home-dark-field8'),roof=home?.querySelector('.original-roof'),lamp=home?.querySelector('.central-lamp29');if(!field||field.hidden||!roof||!lamp)return;
 home.classList.add('organic-entry27');placeLamp29();
 const top=Math.ceil(Math.max(roof.getBoundingClientRect().bottom,lamp.getBoundingClientRect().bottom)-home.getBoundingClientRect().top+22);home.style.setProperty('--entry-top27',top+'px');
 if(!field.clientWidth||!field.clientHeight)return;
 const points=darkScatterPoints26(field.clientWidth,field.clientHeight);
 $$('.scattered-object',field).forEach((button,i)=>{const p=points[i];if(!p)return;for(const[k,v]of [['--sx',p.x+'%'],['--sy',p.y+'%'],['--ss',p.scale],['--angle',p.angle+'deg'],['--scatter-size24',p.size+'px']])button.style.setProperty(k,v);delete button.dataset.entryCell26;});
 field.dataset.arrangement27='blue-noise';
};
window.addEventListener('resize',()=>{placeLamp29();layoutDarkHome24();});
const homeBefore29=homePage;
homePage=function(){V6.role='all';homeBefore29();const hint=$('.home-footer-hint9');if(hint)hint.textContent='Touch an object. Click the light to enter.';};

// One unchanged carved frame around every outside view; all data and camera functions remain shared.
function frameModes29(){return `<nav class="frame-toolbar29" aria-label="Display views">${galleryModeTools17()}</nav>`;}
renderDisplayEditorial14=function(){return `<div class="display-paper14">${roofArtwork13(V6.role)}<div class="display-page-index14"><span>DISPLAY</span><span>${V6.role==='all'?'ALL RELATIONS':ROLES6.find(r=>r.key===V6.role).english}</span></div>${roomIntroduction14()}<section class="editorial-records14 archive-weave19 framed-room29" id="archive-stage17" aria-label="照片与家具画廊">${frameModes29()}<div id="editorial-record-content14"></div></section></div><div id="editorial-axis-host14"></div>`;};
const recordsBefore29=renderEditorialRecords14;
renderEditorialRecords14=function(){recordsBefore29();const stage=$('#archive-stage17');if(!stage)return;stage.classList.add('framed-grid21','framed-room29');decorateGrand22(stage);if(!stage.querySelector('.frame-toolbar29'))stage.insertAdjacentHTML('afterbegin',frameModes29());stage.querySelectorAll('[data-act="gallery-mode17"]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.mode===V6.galleryMode17)));};

// Paired prose on explanatory pages. Captions and photo interpretation are untouched.
function insertEnglish29(element,text){if(!element||element.nextElementSibling?.dataset.translation29)return;element.lang='zh-CN';element.classList.add('prose-zh29');const p=document.createElement('p');p.lang='en';p.className='prose-en29';p.dataset.translation29='true';p.textContent=text;element.after(p);}
const exhibitionBefore29=exhibitionPage7;
exhibitionPage7=function(){exhibitionBefore29();const lead=$('.exhibition7>p');insertEnglish29(lead,'Look, place, lean, sit, and lie down. Louver modules move along a curved track: what begins as a surface to look at gradually becomes a living room the body can take part in.');const label=$('.exhibition7>small');if(label)label.textContent='EXHIBITION';};
const premiseBefore29=premisePage7;
premisePage7=function(){premiseBefore29();const translations=[
 'From an invited visit, to being together, to knowing the room as your own, the living room gives relationships an observable form. A seat, a conversation, and a shared surface reveal our distance from one another and from the room. This archive records guest, companion, and host as roles, then uses four separate facets to observe how each relationship works in the moment.',
 'Guest, companion, and host are the archive\'s three roles. They are not a one-way hierarchy and cannot replace observation of a particular scene. A guest may speak freely while a host quietly watches; closeness does not automatically grant permission to change the room.',
 'Intensity is not the same as time spent knowing someone. Contact is not the same as intimacy, and feeling at home does not automatically mean taking control. The four facets remain separate and can be combined in different ways.',
 'A friend who is visiting for the first time, yet talks openly all evening, is still a guest. The exchange is lively and personal, contact remains limited, and the friend has some freedom to participate. This is one example, rather than a template for every guest.',
 'The archive contains 143 records: 45 guest, 50 companion, and 48 host. Confirmed classifications are preserved; the same three-level criteria have been applied to the remaining facet values. Background, selection reason, and the four values are presented separately.'
 ];
 $$('.premise7>p').forEach((p,i)=>insertEnglish29(p,translations[i]||translations[translations.length-1]));
 const leads=['How familiar can we become with one another in a living room?','Guest, companion, and host describe a role. The four facets describe how we relate in the moment.','A guest can also mean a lively exchange, partial contact, personal familiarity, and shared participation.'];
 $$('.premise-lead7>p').forEach((p,i)=>insertEnglish29(p,leads[i]));
 const cn=['一个客厅，能让人感到多熟悉？这份档案从客、伴、主出发，而一种身份并不能说明关系的全部。','交谈有多热烈、接触铺得多广、关系深入到哪里，以及谁能自由行动，是四个不同的问题。'];
 $$('.premise7 .editorial7>p').forEach((p,i)=>{p.lang='en';p.classList.add('prose-en29');const z=document.createElement('p');z.lang='zh-CN';z.className='prose-zh29';z.textContent=cn[i];p.before(z);});
 const label=$('.premise7>small');if(label)label.textContent='PREMISE';
};
