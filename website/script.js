const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
const filters=document.querySelectorAll('.filters button'),projects=document.querySelectorAll('.project');
filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',x===b)});projects.forEach(p=>p.hidden=b.dataset.filter!=='all'&&!p.dataset.type.split(' ').includes(b.dataset.filter))}));
const data={
maxmara:['Max Mara','RETAIL EXPERIENCES / CRAFT','A bespoke artisan station within a sculptural retail setting, with personalisation on fragrance and stationery.',[['max-mara-atelier-detail.webp','A closer view of the artisan station and Max Mara stationery'],['max-mara-fragrance.webp','Max Mara Le Parfum with personalised initials']]],
embroidery:['Hermès','RETAIL EXPERIENCES / EMBROIDERY','Hand-embroidered initials and carefully selected threads bring a personal dimension to Hermès textile pieces.',[['hermes-thread-palette.webp','Hermès embroidery threads and tools']]],
lvbeauty:['Louis Vuitton','RETAIL EXPERIENCES / BEAUTY','Bespoke beauty portraits celebrate individuality through live artistry and a memorable client encounter.',[['lv-beauty-detail.webp','La Beauté Louis Vuitton illustration and makeup palette'],['lv-beauty-client.webp','A guest admiring a bespoke beauty portrait']]],
loewe:['LOEWE','PERSONALISATION / ENGRAVING','Hand-engraved details bring another dimension to fragrance and home objects.',[['loewe-hand-care.webp','Personalised LOEWE hand cleanser'],['loewe-personalised-lid.webp','Personalised LOEWE lid']]],
bottega:['Bottega Veneta','PERSONALISATION / ENGRAVING','Hand-engraved initials personalise sculptural candle holders in reflective silver and deep red finishes, creating individual keepsakes.',[['bottega-candle-holder-red-jf.webp','Red Bottega Veneta candle holder engraved with initials JF'],['bottega-candle-holder-red-mk.webp','Red Bottega Veneta candle holder engraved with initials MK']]],
hermes:['Hermès','PERSONALISATION / FRAGRANCE','A personal touch for fragrance: a handcrafted detail transforms the object into a uniquely meaningful keepsake.',[]],
lvpaper:['Louis Vuitton','RETAIL EXPERIENCES / PAPER ART','Hand-cut paper silhouettes, individually created as a keepsake of a luxury retail encounter.',[["lv-paper-silhouettes.webp","Louis Vuitton paper-art station with finished silhouette cards"],["lv-paper-art-collection.webp","A collection of paper-cut profiles and shapes on Louis Vuitton stationery"],["lv-paper-art-boutique.webp","Silhouette artwork at the Louis Vuitton boutique station"],["lv-paper-cutting-tools.webp","Hand-cut guest silhouette with scissors and artisan tools"],["lv-paper-boutique-profile.webp","Finished hand-cut silhouette displayed beside Louis Vuitton boutique objects"]]],
acqua:['Acqua di Parma','PERSONALISATION / FRAGRANCE','An intimate encounter with fragrance and craftsmanship, celebrating the individuality of every gift.',[["acqua-di-parma-engraved-caps.webp","Two Acqua di Parma bottles with personalised initials on their caps"],["acqua-di-parma-artisan-engraving.webp","Artisan holding an engraved Acqua di Parma fragrance in the boutique"],["acqua-di-parma-engraved-sandalo.webp","Acqua di Parma Sandalo bottle personalised with the year 2026"],["acqua-di-parma-cap-detail.webp","Close-up of an engraved fragrance cap in the artisan’s gloved hand"]]],
lv:['Louis Vuitton','CALLIGRAPHY / CLIENTELING','Handwritten details bring a personal dimension to luxury stationery and clienteling experiences.',[["lv-calligraphy-clienteling-stationery.webp","A collection of handwritten Louis Vuitton clienteling letters"],["lv-calligraphy-festive-stationery.webp","Hand-lettered Louis Vuitton festive envelope and illustrated card"]]],
kintsugi:['The art of repair','ARTISAN WORKSHOPS / CERAMICS','Inspired by the Japanese art of kintsugi, this workshop celebrates the beauty of repair and the human hand.',[["kintsugi-repair-materials.webp","Ceramic pieces, brushes and gold repair materials arranged on a workshop table"],["kintsugi-artist-workshop.webp","Artist with completed gold-repaired ceramics in the boutique"],["kintsugi-brussels-boutique.webp","Kintsugi workshop station within a Brussels boutique"]]],
aesop:['Aesop','PERSONALISATION / FRAGRANCE','Bespoke fragrance engraving offers a thoughtful personal touch.',[]]};
const dlg=document.querySelector('#case'),photo=document.querySelector('#case-img'),thumbs=document.querySelector('.gallery-thumbs'),controls=document.querySelector('.gallery-controls'),count=document.querySelector('#gallery-count');
let last,images=[],index=0;
function showImage(i){index=(i+images.length)%images.length;photo.src=images[index][0];photo.alt=images[index][1];count.textContent=(index+1)+' / '+images.length;[...thumbs.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(j===index)))}
projects.forEach(p=>p.addEventListener('click',()=>{last=p;const [title,type,description,additional]=data[p.dataset.project],image=p.querySelector('img');document.querySelector('#case-title').textContent=title;document.querySelector('#case-type').textContent=type;document.querySelector('#case-copy').textContent=description;images=[[image.getAttribute('src'),image.alt],...additional.map(([src,alt])=>['assets/'+src,alt])];thumbs.replaceChildren();controls.hidden=images.length<2;thumbs.hidden=images.length<2;if(images.length>1){images.forEach(([src,alt],i)=>{const button=document.createElement('button');button.type='button';button.setAttribute('aria-label','Show photograph '+(i+1)+': '+alt);const img=document.createElement('img');img.src=src;img.alt='';button.append(img);button.addEventListener('click',()=>showImage(i));thumbs.append(button)})}showImage(0);dlg.showModal()}));
document.querySelector('#gallery-prev').addEventListener('click',()=>showImage(index-1));document.querySelector('#gallery-next').addEventListener('click',()=>showImage(index+1));dlg.addEventListener('keydown',e=>{if(images.length>1&&['ArrowLeft','ArrowRight'].includes(e.key)){showImage(index+(e.key==='ArrowLeft'?-1:1));e.preventDefault()}});
dlg.querySelector('.close').addEventListener('click',()=>dlg.close());dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});dlg.addEventListener('close',()=>last?.focus());document.querySelector('#case-link').addEventListener('click',()=>dlg.close());

/* Enquiry form */
const enquiry=document.querySelector('#enquiry'),enquiryStatus=enquiry.querySelector('.enquiry-status'),enquiryButton=enquiry.querySelector('button');
const now=new Date();enquiry.eventDate.min=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
function enquiryMessage(text,isError){enquiryStatus.textContent=text;enquiryStatus.classList.toggle('error',!!isError)}
enquiry.addEventListener('invalid',e=>e.target.setAttribute('aria-invalid','true'),true);
enquiry.addEventListener('input',e=>e.target.removeAttribute('aria-invalid'));
enquiry.addEventListener('submit',async e=>{
  e.preventDefault();
  const file=enquiry.file.files[0];
  if(file&&(file.size>4*1024*1024||!['image/jpeg','image/png','application/pdf'].includes(file.type))){enquiryMessage('Please attach a JPG, PNG or PDF under 4 MB.',true);return}
  enquiryButton.disabled=true;enquiryMessage('Sending…');
  try{
    const response=await fetch('/api/enquiry',{method:'POST',body:new FormData(enquiry)});
    if(!response.ok)throw new Error(response.status);
    enquiry.reset();enquiry.classList.add('sent');
    enquiryMessage('Thank you. Your enquiry has reached our atelier and we will be in touch shortly.');
  }catch{enquiryMessage('Sorry, your enquiry could not be sent. Please email anna@plumeplush.com and we will reply directly.',true)}
  finally{enquiryButton.disabled=false}
});
