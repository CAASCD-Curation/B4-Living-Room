/* Preserve the original 200:160 SVG proportions in every STORE placement. */
const storeBefore25 = storePositions21;
storePositions21 = function() {
  const places = storeBefore25().map(p => {
    const scale = Math.min(p.w / 200, p.h / 160);
    return {...p,w:200 * scale,h:160 * scale};
  });
  const console = places.find(p => p.type === 'console');
  console.y = console.baseline + (1 - STORE_FEET24.console / 160) * console.h;
  const surfaceY = console.y - console.h + 57 / 160 * console.h;
  for (const p of places) {
    if (p.support === 'console') p.baseline = surfaceY;
    p.y = p.baseline + (1 - STORE_FEET24[p.type] / 160) * p.h;
    if (p.type === 'table-3') p.x = STORE_GUIDES24.right - .47 * p.w;
    if (p.type === 'bench') p.x = STORE_GUIDES24.left + .42 * p.w;
  }
  return places;
};
const roomBefore25 = storageRoom17;
storageRoom17 = function(pool) {
  return roomBefore25(pool)
    .replace('balanced-store24','balanced-store24 proportional-store25')
    .replaceAll('preserveAspectRatio="none"','preserveAspectRatio="xMidYMid meet"');
};

/* A little larger, retaining the same stable, evenly distributed random positions. */
const scatterBefore25 = darkScatterPoints24;
darkScatterPoints24 = function(width, height, seed = SCATTER_SEED24) {
  const points = scatterBefore25(width, height, seed);
  const boxes = points.map(p => {
    const angle = Math.abs(p.angle) * Math.PI / 180, w = p.size * p.scale, h = w * .8;
    return {x:p.x / 100 * width,y:p.y / 100 * height,w:Math.cos(angle)*w+Math.sin(angle)*h,h:Math.cos(angle)*h+Math.sin(angle)*w};
  });
  let growth = 1.10;
  for (let i = 0; i < boxes.length; i++) {
    const a = boxes[i];
    growth = Math.min(growth, .97 * Math.min(2*a.x/a.w,2*(width-a.x)/a.w,2*a.y/a.h,2*(height-a.y)/a.h));
    for (let j = i + 1; j < boxes.length; j++) {
      const b = boxes[j];
      growth = Math.min(growth, .97 * Math.max(Math.abs(a.x-b.x)/((a.w+b.w)/2),Math.abs(a.y-b.y)/((a.h+b.h)/2)));
    }
  }
  growth = Math.max(1, growth);
  return points.map(p => ({...p,size:p.size * growth,growth25:growth}));
};
