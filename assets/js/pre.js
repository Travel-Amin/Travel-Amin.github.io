/* يُحمَّل في <head> قبل الرسم: يضبط الثيم قبل أول paint ويمنع وميض الثيم الخاطئ،
   ويرجّع زائر النسخة العربية إلى /en/ إذا كان قد اختار الإنجليزية سابقًا.
   (كان سابقًا سكربتًا درون‌خطيًا؛ نقله إلى ملف يلغي الحاجة إلى هش sha256 في CSP.) */
(function(){
  var r=document.documentElement,t=null;
  try{t=localStorage.getItem("ta_theme")}catch(e){}
  if(t!=="dark"&&t!=="light"){try{t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}catch(e){t="light"}}
  r.setAttribute("data-theme",t);

  /* صنف js: يفعّل الإظهار التدريجي عند التمرير.
     CSS يُخفي .reveal فقط تحت html.js، فبدون جافاسكربت يبقى كل المحتوى ظاهرًا. */
  try{
    var calm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(!calm&&"IntersectionObserver" in window) r.classList.add("js");
  }catch(e){}

  /* موجة تبديل اللغة: تستأنف الحركة بعد الانتقال */
  try{
    var v=sessionStorage.getItem("ta_langsw");
    if(v){
      sessionStorage.removeItem("ta_langsw");
      var a=v.split(",");
      r.style.setProperty("--lx",(+a[0]||0)+"px");
      r.style.setProperty("--ly",(+a[1]||0)+"px");
      r.classList.add("lang-in");
      setTimeout(function(){r.classList.remove("lang-in")},1400);
    }
  }catch(e){}

  /* تذكّر اختيار اللغة */
  try{
    var home=r.hasAttribute("data-home"),en=(r.lang||"").slice(0,2)==="en";
    if(home&&!en&&localStorage.getItem("ta_lang")==="en"&&!/[?&]lang=ar/.test(location.search)){
      location.replace("en/"+location.hash);
    }
  }catch(e){}
})();
