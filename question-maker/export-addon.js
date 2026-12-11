/* প্রশ্নপত্র মেকার — সরাসরি PDF ফাইল ও টিপে ধরে সেভের ছবি */
(function(){
const SCALE=4; // প্রায় ৪০০ DPI
const css=`.xa-btn{position:fixed;left:104px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:99999;background:#a9772f;color:#fff;border:0;padding:9px 14px;border-radius:24px;font:600 15px 'Hind Siliguri',sans-serif;box-shadow:0 3px 10px rgba(0,0,0,.25);cursor:pointer}
.xa-menu{position:fixed;left:12px;bottom:calc(60px + env(safe-area-inset-bottom,0px));z-index:99999;background:#fff;color:#1f2a24;border-radius:12px;box-shadow:0 8px 28px rgba(0,0,0,.25);padding:8px;display:flex;flex-direction:column;gap:6px;min-width:220px;font-family:'Hind Siliguri',sans-serif}
.xa-menu button{border:1px solid #d9d3c4;background:#fff;color:#1b3a4b;border-radius:8px;padding:10px;font:600 15px 'Hind Siliguri',sans-serif;text-align:left;cursor:pointer}
.xa-ov{position:fixed;inset:0;z-index:100000;background:rgba(15,20,25,.92);overflow:auto;padding:calc(14px + env(safe-area-inset-top,0px)) 14px 40px;color:#fff;font-family:'Hind Siliguri',sans-serif}
.xa-ov img{display:block;width:100%;max-width:800px;margin:12px auto;background:#fff;-webkit-touch-callout:default}
.xa-ov .xa-top{display:flex;justify-content:space-between;gap:10px;align-items:center;max-width:800px;margin:auto}
.xa-ov .xa-top button{background:#fff;color:#1b3a4b;border:0;border-radius:8px;padding:8px 14px;font:600 15px 'Hind Siliguri',sans-serif}
.xa-busy{position:fixed;inset:0;z-index:100001;background:rgba(0,0,0,.5);color:#fff;display:flex;align-items:center;justify-content:center;font:600 18px 'Hind Siliguri',sans-serif}`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
const pages=()=>[...document.querySelectorAll('.a4-paper')];
const busy=t=>{const b=document.createElement('div');b.className='xa-busy';b.textContent=t;document.body.append(b);return b};
async function shot(el){
  const prev=el.style.transform;el.style.transform='none';
  try{await document.fonts.ready;
    return await htmlToImage.toCanvas(el,{pixelRatio:SCALE,backgroundColor:'#ffffff',cacheBust:true,filter:n=>!(n.classList&&n.classList.contains('no-print'))});
  }finally{el.style.transform=prev}}
const mm=(el,k)=>parseFloat(el.style[k])||(k=='width'?210:297);
function save(blob,name){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000)}
async function longPress(){
  const P=pages();if(!P.length)return alert('কোনো পৃষ্ঠা পাওয়া যায়নি।');
  const b=busy('ছবি তৈরি হচ্ছে…'),ov=document.createElement('div');ov.className='xa-ov';
  ov.innerHTML='<div class="xa-top"><span>ছবিতে আঙুল টিপে ধরে রাখুন, তারপর “Download image” চাপুন।</span><button>বন্ধ</button></div>';
  ov.querySelector('button').onclick=()=>ov.remove();
  try{for(let i=0;i<P.length;i++){b.textContent=`ছবি তৈরি হচ্ছে… ${i+1}/${P.length}`;const c=await shot(P[i]),img=new Image();
      img.src=c.toDataURL('image/jpeg',0.95);img.alt='প্রশ্নপত্র পৃষ্ঠা '+(i+1);ov.append(img);c.width=c.height=0}
    document.body.append(ov);
  }catch(e){console.error(e);alert('ছবি তৈরি করা যায়নি।')}finally{b.remove()}}
const btn=document.createElement('button');btn.className='xa-btn';btn.textContent='⬇ ডাউনলোড';
let menu=null;
btn.onclick=()=>{if(menu){menu.remove();menu=null;return}
  menu=document.createElement('div');menu.className='xa-menu';
  menu.innerHTML='<button data-a="pdf">📄 PDF ডাউনলোড (আসল লেখা)</button><button data-a="lp">🖼️ টিপে ধরে সেভের ছবি</button>';
  menu.onclick=e=>{const a=e.target.dataset.a;if(!a)return;menu.remove();menu=null;a=='pdf'?window.realPdf():longPress()};document.body.append(menu)};
document.body.append(btn);
})();
