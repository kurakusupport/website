(function(){
'use strict';
const root=document.documentElement,key='kuraku-display-preferences-v1';
const fonts=['normal','large','largest'],themes=['standard','light','dark'];
let state={font:'normal',theme:'standard'};
try{const p=JSON.parse(localStorage.getItem(key)||'{}');if(fonts.includes(p.font))state.font=p.font;if(themes.includes(p.theme))state.theme=p.theme;}catch(e){}
function apply(){root.dataset.kurakuFont=state.font;root.dataset.kurakuTheme=state.theme;}
apply();
function boot(){
const panel=document.getElementById('a11y');
if(panel){
panel.hidden=false;
const status=panel.querySelector('[role="status"]');
function sync(message){
apply();
panel.querySelectorAll('[data-pref]').forEach(b=>b.setAttribute('aria-pressed',String(state[b.dataset.pref]===b.dataset.value)));
if(message){try{localStorage.setItem(key,JSON.stringify(state));}catch(e){}if(status)status.textContent=message;}
}
panel.addEventListener('click',e=>{
const b=e.target.closest('button');if(!b)return;
if(b.hasAttribute('data-reset')){state={font:'normal',theme:'standard'};sync('標準の表示に戻しました。');}
else if(b.dataset.pref==='font'&&fonts.includes(b.dataset.value)){state.font=b.dataset.value;sync('文字サイズを変更しました。');}
else if(b.dataset.pref==='theme'&&themes.includes(b.dataset.value)){state.theme=b.dataset.value;sync('配色を変更しました。');}
});
sync();
}
const all=document.getElementById('program-all'),list=document.getElementById('programs');
if(all&&list){
const items=()=>Array.from(list.querySelectorAll('details'));
function label(){all.textContent=items().every(d=>d.open)?'すべて閉じる':'すべて開く';}
all.hidden=false;all.addEventListener('click',()=>{const open=!items().every(d=>d.open);items().forEach(d=>d.open=open);label();});
items().forEach(d=>d.addEventListener('toggle',label));label();
}
function dates(){
document.querySelectorAll('.mini-cal').forEach(month=>{
if(month.querySelector('.accessible-date-list'))return;
const marked=month.querySelectorAll('.cal-grid [aria-label]');
const list=document.createElement('ul');list.className='accessible-date-list';list.setAttribute('aria-label','開催予定・案内の日付一覧');
marked.forEach(day=>{const li=document.createElement('li');li.textContent=day.getAttribute('aria-label');list.append(li);});
if(!marked.length){const li=document.createElement('li');li.textContent='記録のある日付はありません。';list.append(li);}
month.append(list);
});
}
dates();
const archive=document.getElementById('activity-archive');
if(archive){const observer=new MutationObserver(dates);observer.observe(archive,{childList:true,subtree:true});}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();