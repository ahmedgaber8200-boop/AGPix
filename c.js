
/* إغلاق واضح + زر/سحبة الرجوع تقفل المفتوح بدل ما تخرج من الموقع */
(function(){
 var $=function(i){return document.getElementById(i)};
 var title=$("pht"),x=document.createElement("button"),txt=document.createElement("span");
 x.type="button";x.textContent="✕";x.setAttribute("aria-label","إغلاق");x.onclick=function(){$("phok").click()};
 function head(){if(x.parentNode===title)return;txt.textContent=title.textContent;title.textContent="";title.append(txt,x)}
 head();new MutationObserver(head).observe(title,{childList:true});
 function top(){
  var o=document.querySelector("#agCrop [data-x],#agBg [data-x]");if(o&&o.getClientRects().length)return o;
  if(!$("phm").hidden)return $("phok");
  if($("collage").hidden)return null;
  if($("collSheet").classList.contains("open"))return $("collSheetClose");
  var p=$("paSub");return p&&!p.hidden?p.querySelector(".paHead button"):null;
 }
 function level(){return (history.state&&history.state.agEd)||0}
 /* المتصفح بيحترم خطوات الرجوع اللي اتسجلت مع لمسة من المستخدم بس */
 document.addEventListener("click",function(e){
  if(!e.isTrusted)return;
  setTimeout(function(){
   if($("collage").hidden)return;
   var want=top()?2:1;
   for(var n=level()+1;n<=want;n++)history.pushState({agEd:n},"");
  },0);
 },true);
 window.addEventListener("popstate",function(){
  var b=top();
  if(b){b.click();return}
  if($("collage").hidden)return;
  if(level())history.back();else $("collClose").click();
 });
})();
