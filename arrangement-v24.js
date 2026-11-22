/* Spatial arrangement only. Furniture geometry, palette, records and interactions remain shared. */
const SCATTER_SEED24 = Math.floor(Math.random() * 4294967296);
function scatterRandom24(seed) {
  let value = seed >>> 0;
  return () => { value += 0x6D2B79F5; let n = value; n = Math.imul(n ^ n >>> 15, n | 1); n ^= n + Math.imul(n ^ n >>> 7, n | 61); return ((n ^ n >>> 14) >>> 0) / 4294967296; };
}
function darkScatterPoints24(width, height, seed = SCATTER_SEED24) {
  const random = scatterRandom24(seed), columns = width < height * .8 ? 4 : 5, rows = columns === 4 ? 6 : 5;
  const marginX = Math.min(64, Math.max(18, width * .055)), marginY = Math.min(42, Math.max(24, height * .055));
  const cellW = (width - marginX * 2) / columns, cellH = (height - marginY * 2) / rows;
  const corners = [0, columns - 1, (rows - 1) * columns, columns * rows - 1];
  for (let i = corners.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [corners[i], corners[j]] = [corners[j], corners[i]]; }
  const omitted = new Set(corners.slice(0, columns * rows - 22)), slots = [];
  for (let row = 0; row < rows; row++) for (let col = 0; col < columns; col++) {
    if (omitted.has(row * columns + col)) continue;
    const center = columns % 2 && rows % 2 && col === Math.floor(columns / 2) && row === Math.floor(rows / 2);
    let dx = (random() - .5) * (center ? .1 : .28), dy = (random() - .5) * (center ? .1 : .2);
    if (!center && columns % 2 && col === Math.floor(columns / 2)) dx = (row % 2 ? -1 : 1) * (.04 + random() * .04);
    if (!center && rows % 2 && row === Math.floor(rows / 2)) dy = (col % 2 ? -1 : 1) * (.04 + random() * .04);
    slots.push({x:marginX + (col + .5 + dx) * cellW, y:marginY + (row + .5 + dy) * cellH});
  }
  for (let i = slots.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [slots[i], slots[j]] = [slots[j], slots[i]]; }
  const size = Math.max(20, Math.min(124, cellW * .62, cellH * .67 / .8));
  return slots.map(p => ({x:p.x / width * 100, y:p.y / height * 100, size, scale:.88 + random() * .16, angle:(random() - .5) * 10}));
}
function layoutDarkHome24() {
  const field = $('.home-dark-field8');
  if (!field || field.hidden || !field.clientWidth || !field.clientHeight) return;
  const points = darkScatterPoints24(field.clientWidth, field.clientHeight);
  $$('.scattered-object', field).forEach((button, i) => {
    const p = points[i]; if (!p) return;
    for (const [key, value] of [['--sx',p.x+'%'],['--sy',p.y+'%'],['--ss',p.scale],['--angle',p.angle+'deg'],['--scatter-size24',p.size+'px']]) button.style.setProperty(key, value);
  });
  field.dataset.arrangement24 = 'stratified-random';
}
const baseHome24 = homePage;
homePage = function() { baseHome24(); layoutDarkHome24(); };
window.addEventListener('resize', layoutDarkHome24);

const STORE_ROOM24 = {width:1200,height:1000,floor:310,backBaseline:440,sofaBaseline:690,frontBaseline:900};
const STORE_GUIDES24 = {left:44,right:1156,seatLeft:250};
// SVG foot positions allow different silhouettes to share a visible floor baseline.
const STORE_FEET24 = {'sofa-1':148,'sofa-2':146,'sofa-3':145,'table-1':141,'table-2':138,'table-3':135,'chair-1':145,'chair-2':148,'chair-3':149,'light-1':124,'light-2':145,'light-3':129,cabinet:149,mirror:146,bookshelf:148,drawers:152,cart:151,bench:140,screen:146,console:144,rug:150,lamp:146};
const STORE_PLAN24 = {
  'light-3':{x:600,baseline:160,w:170,h:115,plane:'ceiling',align:'ceiling'},
  'light-1':{x:150,baseline:205,w:95,h:100,plane:'wall',align:'wall'},
  screen:{x:120,baseline:440,w:130,h:216,align:'back'},
  console:{x:330,baseline:440,w:250,h:142,align:'back'},
  lamp:{x:330,w:68,h:88,plane:'surface',support:'console',align:'console-top'},
  drawers:{x:560,baseline:440,w:135,h:182,align:'back'},
  cabinet:{x:750,baseline:440,w:190,h:276,align:'back'},
  bookshelf:{x:965,baseline:440,w:190,h:288,align:'back'},
  mirror:{x:STORE_GUIDES24.right-.24*125,baseline:440,w:125,h:232,align:'back'},
  'light-2':{x:116,baseline:700,w:112,h:245,align:'sofa-side'},
  'sofa-1':{x:STORE_GUIDES24.seatLeft+.33*205,baseline:690,w:205,h:164,align:'sofa'},
  'sofa-2':{x:600,baseline:690,w:330,h:204,align:'sofa'},
  'sofa-3':{x:925,baseline:690,w:244,h:180,align:'sofa'},
  cart:{x:STORE_GUIDES24.right-.305*118,baseline:700,w:118,h:138,align:'sofa-side'},
  rug:{x:625,baseline:845,w:860,h:238,align:'seating-area'},
  'chair-1':{x:STORE_GUIDES24.seatLeft+.255*145,baseline:900,w:145,h:155,align:'front'},
  'chair-2':{x:475,baseline:900,w:165,h:165,align:'front'},
  'chair-3':{x:670,baseline:900,w:170,h:174,align:'front'},
  'table-1':{x:824,baseline:900,w:110,h:135,align:'front'},
  'table-2':{x:1000,baseline:820,w:176,h:112,align:'table-corner'},
  'table-3':{x:STORE_GUIDES24.right-.47*220,baseline:965,w:220,h:148,align:'table-corner'},
  bench:{x:STORE_GUIDES24.left+.42*180,baseline:935,w:180,h:110,align:'left-corner'}
};
function storePositions21() {
  const console = STORE_PLAN24.console, consoleY = console.baseline + (1 - STORE_FEET24.console / 160) * console.h;
  const surfaceY = consoleY - console.h + 57 / 160 * console.h;
  return bins17().map(b => {
    const p = STORE_PLAN24[b.type], baseline = p.support ? surfaceY : p.baseline;
    return {type:b.type,instance:b.type,x:p.x,y:baseline + (1 - STORE_FEET24[b.type] / 160) * p.h,w:p.w,h:p.h,baseline,align24:p.align,plane:p.plane || 'floor',support:p.support || null,layer:b.type==='rug'?1:p.support?5:3};
  });
}
function storageRoom17(pool) {
  const places = storePositions21();
  return `<section class="storage-room17 storage-room19 planned-store21 grounded-store22 balanced-store24" aria-label="大沙发居中，柜架沿后排基准线落地，沙发区共用一块地毯"><div class="room-wall17" aria-hidden="true"></div><div class="room-ground17" aria-hidden="true"></div><span class="room-address21" aria-hidden="true">THE OBJECT ROOM<br>A PLACE FOR EVERY OBJECT</span>${places.sort((a,b)=>a.layer-b.layer).map(p=>furnitureButton19(p.type,'archive-furniture17 room-furniture17 '+(p.type==='rug'?'room-rug17':''),`data-store-plane22="${p.plane}" data-store-instance22="${p.instance}" data-store-align24="${p.align24}" ${p.support?'data-store-support22="'+p.support+'"':''} style="left:${p.x/STORE_ROOM24.width*100}%;top:${p.y/STORE_ROOM24.height*100}%;width:${p.w/STORE_ROOM24.width*100}%;height:${p.h/STORE_ROOM24.height*100}%;z-index:${p.layer}"`,pool).replace('<svg ','<svg preserveAspectRatio="none" ')).join('')}</section>`;
}
