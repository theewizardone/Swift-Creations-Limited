// Prices live here. Keep them in step with the cards in index.html and the labels in quote.html.
const TYPES={landing:['Launch website',15000],corporate:['Growth website',35000],ecommerce:['Online store',55000],webapp:['Custom web application',90000]};
const EXTRAS={seo:['Advanced search optimisation',5000],cms:['Content editing (CMS)',8000]};
const EXPRESS=10000;
const CARE={essential:['Essential care',2500],growth:['Growth care',6000]};
const form=document.getElementById('form');
const $=id=>document.getElementById(id);
const fmt=n=>'KSh '+n.toLocaleString('en-KE');
const pick=(n,v)=>form.querySelector(`input[name="${n}"][value="${v}"]`);

function update(){
  const type=form.elements.type.value;
  const express=pick('speed','express');
  express.disabled=type==='ecommerce'||type==='webapp';
  if(express.disabled&&express.checked) pick('speed','standard').checked=true;
  const cms=pick('extra','cms');
  const included=type==='corporate'||type==='ecommerce';
  cms.disabled=included; if(included) cms.checked=false;
  cms.parentElement.querySelector('em').textContent=included?'included':'+ KSh 8,000';

  const lines=[];
  const fast=express.checked;
  if(type){
    lines.push(TYPES[type]);
    if(fast) lines.push(['72-hour express',EXPRESS]);
    form.querySelectorAll('input[name="extra"]:checked').forEach(x=>lines.push(EXTRAS[x.value]));
  }
  const total=lines.reduce((s,l)=>s+l[1],0);
  const from=type==='ecommerce'||type==='webapp';
  const shown=(from?'From ':'')+fmt(total);
  $('lines').innerHTML=lines.map(l=>`<li><span>${l[0]}</span><b>${fmt(l[1])}</b></li>`).join('');
  $('total').textContent=type?shown:'KSh 0';
  const time=!type?'Choose what you need to start.':fast?'Delivered in 72 hours once we have your content.':from?'Timeline agreed in your consultation.':'Delivered in 7–10 business days.';
  $('delivery').textContent=time;
  const care=CARE[form.elements.care.value];
  const monthly=care?`Then ${care[0]}: ${fmt(care[1])} a month, after your 90 days of support.`:'';
  $('monthly').textContent=monthly;
  $('print').hidden=!type;
  $('send').hidden=!type;
  if(type){
    const name=$('name').value.trim();
    const msg=`Hi${name?`, I'm ${name}`:''}. My website quote:\n${lines.map(l=>`- ${l[0]}: ${fmt(l[1])}`).join('\n')}\nTotal: ${shown}\n${monthly?monthly+'\n':''}${time}`;
    $('send').href='https://wa.me/254798347975?text='+encodeURIComponent(msg);
  }
}

const params=new URLSearchParams(location.search);
['type','speed'].forEach(k=>{
  const v=params.get(k);
  const el=[...form.querySelectorAll(`input[name="${k}"]`)].find(i=>i.value===v);
  if(el) el.checked=true;
});
if(!form.elements.speed.value) pick('speed','standard').checked=true;
form.addEventListener('input',update);
form.addEventListener('submit',e=>e.preventDefault());
$('print').addEventListener('click',()=>print());
update();
