// Opens the visitor's own WhatsApp or email app with the brief filled in. Nothing is stored.
document.getElementById('briefForm').addEventListener('submit',e=>{
  e.preventDefault();
  const d=new FormData(e.target);
  const msg=`Project brief\nName: ${d.get('name')}\nBusiness: ${d.get('business')||'-'}\nNeed: ${d.get('service')}\nBudget: ${d.get('budget')}\nDetails: ${d.get('details')}`;
  const text=encodeURIComponent(msg);
  if(e.submitter&&e.submitter.value==='mail') location.href=`mailto:info@swiftcreations.co.ke?subject=Project%20brief&body=${text}`;
  else window.open(`https://wa.me/254798347975?text=${text}`,'_blank','noopener');
});
