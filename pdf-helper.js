/* আসল লেখার PDF: ব্রাউজারের প্রিন্ট → "Save as PDF" দিয়ে তৈরি হয়, তাই লেখা ছবি নয়, আসল টেক্সট থাকে */
(function(){
const st=document.createElement('style');
st.textContent=`@media print{.hm-btn,.xa-btn,.xa-menu,.rp-btn,.rp-toast{display:none!important}}
.rp-toast{position:fixed;left:50%;top:calc(16px + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:100002;background:#1b3a4b;color:#fff;padding:12px 16px;border-radius:10px;font:600 15px 'Hind Siliguri',sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.3);max-width:92vw;text-align:center;line-height:1.5}
.rp-btn{position:fixed;left:104px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:99999;background:#a9772f;color:#fff;border:0;padding:9px 14px;border-radius:24px;font:600 15px 'Hind Siliguri',sans-serif;box-shadow:0 3px 10px rgba(0,0,0,.25);cursor:pointer}`;
document.head.append(st);
window.realPdf=async function(run){
  const t=document.createElement('div');t.className='rp-toast';
  t.innerHTML='পরের পাতায় প্রিন্টার হিসেবে <b>“Save as PDF”</b> বেছে নিয়ে ডাউনলোড চাপুন।';
  document.body.append(t);
  try{await document.fonts.ready}catch(e){}
  await new Promise(r=>setTimeout(r,1200));t.remove();
  (run||window.print)();
};
window.addRealPdfButton=function(run){
  const b=document.createElement('button');b.className='rp-btn';b.textContent='📄 PDF ডাউনলোড';
  b.onclick=()=>window.realPdf(run);document.body.append(b);
};
})();
