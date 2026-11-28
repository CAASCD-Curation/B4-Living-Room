/* V34: retain role selectors, remove their duplicate captions, and simplify the lamp. */
function roleCaptions34(markup){return markup.replace(/(<button\b[^>]*class="role-choice10"[^>]*>)([\s\S]*?)(<\/button>)/g,(whole,start,inside,end)=>start+inside.replace(/<span>(?:客人|伙伴|主人)<\/span>\s*$/,'')+end);}
const navBefore34=navContent12;
navContent12=function(){const markup=navBefore34();markup.bottom=roleCaptions34(markup.bottom);return markup;};
const ropeBefore34=ropeHint26;
ropeHint26=function(dark){ropeBefore34(dark);$('.central-lamp29 #lamp-hint29')?.remove();$('.central-lamp29 #cord')?.removeAttribute('aria-describedby');};
const DARK_HINT_ZH34='触碰家具，点击吊灯进入。';
const homeBefore34=homePage;
homePage=function(){
 homeBefore34();
 const home=$('.dark-entry26'),hint=home?.querySelector('.home-footer-hint9');
 if(!hint)return;
 hint.lang='en';
 const translation=document.createElement('span');translation.className='home-footer-hint9 footer-translation34';translation.lang='zh-CN';translation.textContent=DARK_HINT_ZH34;hint.before(translation);
};
