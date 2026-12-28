(function(){
var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var rv=function(s){return s.split('').reverse().join('')};
$$('[data-mail],[data-tel]').forEach(function(b){b.addEventListener('click',function(){
  var m=b.getAttribute('data-mail'),v=rv(m||b.getAttribute('data-tel')),a=document.createElement('a');
  a.href=(m?'mailto:':'tel:+2')+v;a.textContent=v;a.dir='ltr';a.style.cssText=b.style.cssText+';display:inline-block';b.replaceWith(a);a.focus();});});
$$('form.fs').forEach(function(f){var st=f.querySelector('[role=status]');f.addEventListener('submit',function(e){
  e.preventDefault();var btn=f.querySelector('[type=submit]');if(btn.disabled)return;btn.disabled=true;st.textContent='جارٍ الإرسال…';
  fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}).then(function(r){
    if(!r.ok)throw 0;f.reset();st.textContent='وصلتني رسالتك، شكراً لك.';}).catch(function(){
    st.textContent='تعذّر الإرسال الآن. حاول مرة أخرى بعد قليل، أو استخدم زر «إظهار البريد» في قسم التواصل.';}).then(function(){btn.disabled=false;});});});
$$('[data-filter]').forEach(function(b){b.addEventListener('click',function(){var k=b.getAttribute('data-filter');
  $$('[data-filter]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
  $$('[data-cat]').forEach(function(c){c.style.display=(k==='all'||c.getAttribute('data-cat')===k)?'flex':'none'});});});
$$('[data-zoom]').forEach(function(b){b.addEventListener('click',function(){var c=b.closest('article'),i=b.querySelector('img'),o=c.style.gridColumn==='1 / -1';
  c.style.gridColumn=o?'auto':'1 / -1';b.style.cursor=o?'zoom-in':'zoom-out';if(!o)i.src=i.getAttribute('data-full');});});
if($('#zakat')){
  var mode='ind',year='lunar';
  var num=function(id){return Math.max(0,parseFloat($('#'+id).value)||0)};
  var fmt=function(x){return x.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})};
  var calc=function(){
    var base=mode==='ind'?num('amount'):Math.max(0,num('cash')+num('inv')+num('rec')-num('liab'));
    var rate=year==='lunar'?0.025:0.025775,gold=num('gold'),from=$('#from').value,to=$('#to').value,msg=[],due=true;
    if(gold){var nisab=85*gold;if(base<nisab){due=false;msg.push('الوعاء لم يبلغ النصاب ('+fmt(nisab)+')، فلا زكاة على هذا المبلغ.')}}
    else msg.push('لم يُتحقق من النصاب: أدخل سعر جرام الذهب.');
    if(from&&to){var days=Math.round((new Date(to)-new Date(from))/864e5),need=year==='lunar'?354:365;
      if(days<0){due=false;msg.push('تاريخ نهاية الحول يسبق بدايته.')}else if(days<need){due=false;msg.push('لم يَحُل الحول بعد: مضى '+days+' يوماً من '+need+'.')}}
    else msg.push('لم يُتحقق من الحول: أدخل التاريخين.');
    $('#base').textContent=fmt(base);$('#zakat').textContent=due?fmt(base*rate):'—';
    $('#rate').textContent=year==='lunar'?'2.5% هجرية':'2.5775% ميلادية';$('#note').textContent=msg.join(' ');};
  $$('[data-mode],[data-year]').forEach(function(b){b.addEventListener('click',function(){
    var k=b.hasAttribute('data-mode')?'data-mode':'data-year',v=b.getAttribute(k);if(k==='data-mode')mode=v;else year=v;
    $$('['+k+']').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    $$('[data-panel]').forEach(function(p){p.hidden=p.getAttribute('data-panel')!==mode});calc();});});
  $$('input').forEach(function(i){i.addEventListener('input',calc)});calc();
}
})();
