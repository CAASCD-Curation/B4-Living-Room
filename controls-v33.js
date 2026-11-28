/* V33: annotated control labels and proportions; existing actions stay intact. */
const PAGE_LABELS33={database:'展示',exhibition:'展览',premise:'主题'};
function controlLabel33(attributes){
 const act=attributes.match(/\bdata-act="([^"]+)"/)?.[1];
 if(act==='navigate'&&/\bdata-page="home"/.test(attributes))return ['首页','回到首页'];
 if(act==='exterior-role')return ({all:['全部','选择全部关系'],guest:['客人','选择客'],companion:['伙伴','选择伴'],host:['主人','选择主']})[attributes.match(/\bdata-role="([^"]+)"/)?.[1]];
 if(act==='gallery-mode17')return ({grid:['网格','照片网格'],data:['数据','三维数据'],store:['收纳','家具收纳']})[attributes.match(/\bdata-mode="([^"]+)"/)?.[1]];
 return ({menu:['菜单','网站三个页面'],help:['导览','阅读指南'],layout20:['尺度','调整尺度'],'db-tools':['筛选','筛选资料'],pin:['书柜','书柜研究桌'],'view-grid':['网格','平面网格'],'layout-wall':['墙面','四面墙']})[act];
}
function localizeControls33(markup){
 const buttons=markup.replace(/<button\b([^>]*)>([\s\S]*?)<\/button>/g,(whole,attributes,inside)=>{
  const words=controlLabel33(attributes);if(!words)return whole;
  const [label,description]=words;
  const attrs=attributes.replace(/\b(aria-label|title)="([^"]*)"/g,(match,key,value)=>/[A-Z]/.test(value)?`${key}="${description}"`:match);
  return `<button${attrs}>${inside.replace(/<span>[^<>]*<\/span>\s*$/,`<span>${label}</span>`)}</button>`;
 });
 return buttons.replace(/(<nav\b[^>]*class="site-menu7"[^>]*>)([\s\S]*?)(<\/nav>)/g,(whole,start,inside,end)=>start+inside.replace(/(<a\b[^>]*data-section="(database|exhibition|premise)"[^>]*>)([\s\S]*?)(<\/a>)/g,(item,open,page,body,close)=>open+body.replace(/(<span\b[^>]*>)[^<]*(<\/span>)/,`$1${PAGE_LABELS33[page]}$2`).replace(/<small>[\s\S]*?<\/small>/g,'')+close)+end);
}
const navBefore33=navContent12;
navContent12=function(){const markup=navBefore33();for(const key of ['bottom','top','utility'])markup[key]=localizeControls33(markup[key]);return markup;};
const modesBefore33=galleryModeTools17;
galleryModeTools17=function(){return localizeControls33(modesBefore33());};
const frameBefore33=frameModes29;
frameModes29=function(){return frameBefore33().replace('aria-label="Display views"','aria-label="展示视图"');};
const homeBefore33=homePage;
homePage=function(){homeBefore33();$('.home-coordinate9')?.remove();};
