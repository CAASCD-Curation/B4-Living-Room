/* Even random scatter without rows or columns. All drawing and interaction assets are shared. */
function entrySafeTop27(homeRect,roofRect,cordRect) {
  return Math.ceil(Math.max(roofRect.bottom,cordRect?.bottom||roofRect.bottom)-homeRect.top+32);
}
function entryBoxes27(points,width,height) {
  return points.map(p=>{
    const angle=Math.abs(p.angle)*Math.PI/180,w=p.size*p.scale,h=w*.8;
    return {x:p.x/100*width,y:p.y/100*height,w:Math.cos(angle)*w+Math.sin(angle)*h,h:Math.cos(angle)*h+Math.sin(angle)*w};
  });
}
darkScatterPoints26 = function(width,height,seed=SCATTER_SEED24) {
  const random=scatterRandom24(seed),count=ENTRY_TYPES26.length;
  const size=Math.max(18,Math.min(146,Math.sqrt(width*height/count)*.72));
  const marginX=Math.min(width*.18,size*.48+8),marginY=Math.min(height*.18,size*.40+8);
  const points=[],edgeSpread=Math.sqrt(width*height/count)*.26;
  for(let i=0;i<count;i++){
    let best=null,bestScore=-Infinity;
    if(i<4){
      const edgeX=marginX+random()*edgeSpread,edgeY=marginY+random()*edgeSpread;
      best={x:(i%2?width-edgeX:edgeX)/width*100,y:(i>=2?height-edgeY:edgeY)/height*100};
    }
    else for(let attempt=0;attempt<112;attempt++){
      const x=marginX+random()*(width-marginX*2),y=marginY+random()*(height-marginY*2);
      // Wrapped distances remove the tendency to form a neat row along each outer edge.
      const nearest=i?Math.min(...points.map(p=>{
        const dx=Math.abs(x-p.x/100*width),dy=Math.abs(y-p.y/100*height);
        return Math.hypot(Math.min(dx,width-marginX*2-dx),Math.min(dy,height-marginY*2-dy)/.8);
      })):1;
      const score=nearest*(.90+random()*.20);
      if(score>bestScore){bestScore=score;best={x:x/width*100,y:y/height*100};}
    }
    points.push({...best,size,scale:.84+random()*.32,angle:(random()-.5)*16});
  }
  // Uniform fitting respects every silhouette's aspect ratio and its rotated visible box.
  const boxes=entryBoxes27(points,width,height),fits=points.map(()=>1);
  for(let i=0;i<boxes.length;i++){
    const a=boxes[i];
    fits[i]=Math.min(fits[i],.94*Math.min(2*a.x/a.w,2*(width-a.x)/a.w,2*a.y/a.h,2*(height-a.y)/a.h));
    for(let j=i+1;j<boxes.length;j++){
      const b=boxes[j];
      const fit=.94*Math.max(Math.abs(a.x-b.x)/((a.w+b.w)/2),Math.abs(a.y-b.y)/((a.h+b.h)/2));
      fits[i]=Math.min(fits[i],fit);fits[j]=Math.min(fits[j],fit);
    }
  }
  for(let i=0;i<points.length;i++)points[i].size*=fits[i];
  // Mix the furniture types across the field; nearby objects need not share a category.
  for(let i=points.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[points[i],points[j]]=[points[j],points[i]];}
  return points;
};
window.removeEventListener('resize',layoutDarkHome24);
layoutDarkHome24 = function() {
  const home=$('.dark-entry26'),field=$('.dark-entry26 .home-dark-field8'),roof=$('.dark-entry26 .original-roof');
  if(!home||!field||field.hidden||!roof)return;
  home.classList.add('organic-entry27');
  if(!$('#cord-hint26'))return;
  const safeTop=entrySafeTop27(home.getBoundingClientRect(),roof.getBoundingClientRect(),$('.cord-area',home)?.getBoundingClientRect());
  home.style.setProperty('--entry-top27',safeTop+'px');
  if(!field.clientWidth||!field.clientHeight)return;
  const points=darkScatterPoints26(field.clientWidth,field.clientHeight);
  $$('.scattered-object',field).forEach((button,i)=>{
    const p=points[i];if(!p)return;
    for(const [key,value]of [['--sx',p.x+'%'],['--sy',p.y+'%'],['--ss',p.scale],['--angle',p.angle+'deg'],['--scatter-size24',p.size+'px']])button.style.setProperty(key,value);
    delete button.dataset.entryCell26;
  });
  field.dataset.arrangement26='even-random';field.dataset.arrangement27='blue-noise';
};
window.addEventListener('resize',layoutDarkHome24);
const ropeBefore27=ropeHint26;
ropeHint26 = function(dark) {ropeBefore27(dark);if(dark)layoutDarkHome24();};
