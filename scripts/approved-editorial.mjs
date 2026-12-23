// Approved batch H01-H12, A01-A05, G01-G02. Original files remain immutable.
import catalog from '../src/content/services.json' with { type: 'json' };
import { parseFragment, serializeOuter } from 'parse5';
export const walk = (n, p) => [...(p(n) ? [n] : []), ...(n.childNodes ?? []).flatMap(c => walk(c,p))];
const attr = (n,k) => n.attrs?.find(a=>a.name===k)?.value;
const cls = (n,c) => (attr(n,'class')??'').split(/\s+/).includes(c);
const text = n => n.value ?? (n.childNodes??[]).map(text).join('');
const one = (n,p) => {const a=walk(n,p);if(a.length!==1)throw Error(`Expected one node, got ${a.length}`);return a[0]};
const html = (n,s) => {n.childNodes=parseFragment(s).childNodes;for(const c of n.childNodes)c.parentNode=n;};
const set = (n,k,v) => {const a=n.attrs.find(a=>a.name===k);if(a)a.value=v;else n.attrs.push({name:k,value:v});};
const clone = n => parseFragment(serializeOuter(n)).childNodes[0];
const disable = (n,key) => {n.editorialFlag=key;};
const insertBefore = (target,n) => {let p=target.parentNode;n.parentNode=p;p.childNodes.splice(p.childNodes.indexOf(target),0,n)};
const insertAfter = (target,n) => {let p=target.parentNode;n.parentNode=p;p.childNodes.splice(p.childNodes.indexOf(target)+1,0,n)};
const remove = n => {let p=n.parentNode;p.childNodes.splice(p.childNodes.indexOf(n),1)};
const section = (b,needle) => one(b,n=>n.parentNode===b && text(n).includes(needle));
const title = n => one(n,x=>cls(x,'section-title'));
const schedule=[['Tuesday','8:00 AM – 5:00 PM'],['Every other Wednesday','10:00 AM – 3:00 PM'],['Thursday','9:00 AM – 6:00 PM'],['One Friday per month','9:00 AM – 2:00 PM'],['Second Saturday','8:00 AM – 1:00 PM']];
const hours='<ul>'+schedule.map(([d,t])=>`<li style="display:block;margin-bottom:10px"><div class="tit" style="display:block">${d}</div><span style="display:block">${t}</span></li>`).join('')+'</ul>';
const email='<a href="mailto:frontdesk@wcaldwelldentalarts.com">frontdesk@wcaldwelldentalarts.com</a>';
const phone='<a href="tel:+19735751507">(973) 575-1507</a>';
const address='555 Passaic Ave. Suite 203<br>West Caldwell NJ 07006';
const escapeHtml=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const matuteBio=[
 'Dr. Jonnathan Matute is a dedicated and compassionate general dentist committed to delivering high-quality, patient-centered care. He earned his Doctor of Dental Medicine degree from the Rutgers School of Dental Medicine in 2020, where he refined his clinical skills and strengthened his passion for serving diverse communities.',
 'Originally born and raised in Ecuador, Dr. Matute moved to the United States in 2010 to pursue his academic and professional goals. He enrolled at Kean University, earning his Bachelor’s degree in Biology. His passion for education led him to serve as an Anatomy and Spanish instructor in 2015, reflecting his commitment to mentorship and lifelong learning.',
 'After Dental school, Dr. Matute completed a General Practice Residency at Mountainside Hospital in Montclair, NJ, graduating in July 2021. This advanced training provided him with comprehensive experience in all aspects of general dentistry, including restorative and surgical care. He has since served in leadership roles as both a primary dentist and managing doctor, consistently striving to elevate the standard of care within his practices.',
 'Dr. Matute is deeply committed to continuing education and professional growth. He has completed extensive advanced training in implant dentistry, clear aligner therapy, and esthetic dentistry, allowing him to offer modern, minimally invasive, and results-driven treatment options tailored to each patient’s needs.',
 'Service to the community remains at the heart of his mission. Dr. Matute participates annually in outreach initiatives providing dental care to underserved communities in the Dominican Republic. He currently serves as a Board Member of World of Smiles and is actively involved in multiple committees with the New York Academy of Dentistry.',
 'As the first in his family to pursue a career in dentistry, Dr. Matute embodies perseverance, leadership, and gratitude. Outside the office, he enjoys spending time with his wife and children, attending sporting events, and cheering for their favorite teams—the New York Red Bulls and the Seattle Seahawks. He also enjoys playing soccer and golf, appreciating and working on classic cars with Lucas, and trying new restaurants with Jessica.',
 'Dr. Matute’s combination of clinical excellence, leadership, and genuine care for others makes him a trusted provider and valued member of the community.',
];
const vegaBio=[
 'Dr. Katherine Vega earned her Bachelor of Science in Biology with a minor in Psychology from Rutgers University, before receiving her Doctor of Dental Surgery degree from University at Buffalo School of Dental Medicine.',
 'She is passionate about providing compassionate, patient-centered care and believes that exceptional dentistry starts with truly listening to her patients, understanding their needs, and building a relationship based on trust. Her goal is to make every patient feel comfortable, heard, and confident in their care.',
 'Dr. Vega enjoys building long-lasting relationships with her patients and helping them and their families keep their smiles healthy and happy for years to come. With her gentle approach and attention to detail, she strives to make every visit a positive and comfortable experience, whether you’re coming in for a routine cleaning or more comprehensive treatment.',
 'Outside of the office, Dr. Vega loves spending time with family and friends, going on hikes, waffles, and trying new food!',
];
const setBio=(doctor,paragraphs)=>{
 const body=one(doctor,n=>cls(n,'mb-25')&&walk(n,x=>x.tagName==='p').length>=3);
 const continuation=one(doctor,n=>cls(n,'col-lg-10')&&walk(n,x=>x.tagName==='p').length>=3);
 const bottom=one(continuation,n=>cls(n,'fadeInUp'));
 const render=part=>part.map((p,i)=>`<p class="${i===part.length-1?'mb-0':'mb-20'}">${escapeHtml(p)}</p>`).join('');
 // The original biography spans two rows. Replace both, or its old second row
 // remains visible underneath the approved text (and is copied for Dr. Vega).
 html(body,render(paragraphs.slice(0,3)));
 html(bottom,render(paragraphs.slice(3)));
};
const membershipFeatures={
 adult:['2 Professional Dental Cleanings','2 Routine Dental Exams','Digital Dental Scan','All Necessary Routine X-Rays','1 Exam','Panoramic X-Ray'],
 kids:['2 Professional Dental Cleanings','2 Routine Dental Exams','Fluoride (Optional)','All Necessary Routine X-Rays','1 Exam','Panoramic X-Ray'],
};
const membershipExclusion='The 15% membership discount does not apply to Full CT/CBCT Scans, Invisalign® treatment, Dental Implants, or Veneers.';
function inHousePlans(b){
  const pricing=one(b,n=>cls(n,'pricing'));html(title(pricing),'In House <span>Plans</span>');
  const carousel=one(pricing,n=>cls(n,'owl-carousel'));
  const oldCards=walk(carousel,n=>cls(n,'item'));
  if(oldCards.length!==3)throw Error('Unexpected pricing inventory');
  oldCards.forEach((card,i)=>disable(card,['legacySilverPlan','legacyGoldPlan','legacyPlatinumPlan'][i]));
  const adult=clone(oldCards[2]),kids=clone(oldCards[2]);
  membershipCard(adult,'Adult Dental Membership Plan',499,'adult');
  membershipCard(kids,'Kids Dental Membership Plan',399,'kids');
  for(const card of [adult,kids]){card.parentNode=carousel;carousel.childNodes.push(card);}
  return pricing;
}
function membershipCard(card,name,price,kind){
 html(one(card,n=>cls(n,'title')),name);
 html(one(card,n=>cls(n,'price')),String(price));
 html(one(card,n=>cls(n,'frequency')),kind==='adult'?'per adult / year':'per child / year');
 const benefits=kind==='adult'?'Fillings • Crowns • Root Canals • Dentures • Extractions':'Fillings • Sealants • Extractions';
 const rows=membershipFeatures[kind].map(feature=>`<div class="price-line"><i class="ti-check"></i>${escapeHtml(feature)}</div>`).join('');
 const content=one(card,n=>cls(n,'content'));
 html(content,`${rows}<div class="price-line membership-discount"><strong>Members also receive 15% off</strong><br>${benefits}</div><p class="membership-exclusions"><strong>Exclusions:</strong> ${membershipExclusion}</p><div class="button-wrap"><a href="contact.html" class="durubtn2"><span class="text-wrapper"><span class="text slide-up">Contact us</span><span class="text slide-down">Contact us</span></span></a></div>`);
}
function team(b,names,home){
 const s=one(b,n=>cls(n,'team'));
 set(s,'data-approved-team',home?'two':'three');
 if(home)disable(one(s,n=>cls(n,'section-subtitle')),'homeSpecialistLabel');
 else html(title(s),'Our <span>Team</span>');
 const list=one(s,n=>cls(n,'owl-carousel'));
 if(home)set(list,'class','wcda-pair owl-theme');
 const cards=walk(list,n=>cls(n,'item'));
 if(cards.length!==6)throw Error('Unexpected team inventory');
 cards.forEach((c,i)=>{
  if(i>=names.length)disable(c,home?'homeAdditionalTeam':'aboutAdditionalTeam');
  else{
   html(one(c,n=>cls(n,'name')),names[i][0]);
   html(one(c,n=>cls(n,'position')),names[i][1]);
   if(home&&i===0){
    const image=one(c,n=>n.tagName==='img');
    set(image,'src','/brand/wcda-local-004-matute.png');
    set(image,'style','aspect-ratio:1 / 1;object-fit:cover;');
   }
   if(home&&i===1){
    const image=one(c,n=>n.tagName==='img');
    set(image,'src','/brand/wcda-local-004-vega.png');
    set(image,'style','aspect-ratio:1 / 1;object-fit:cover;');
   }
   if(!home&&i===0){
    const image=one(c,n=>n.tagName==='img');
    set(image,'src','/brand/wcda-local-005-jess-avatar.png');
   }
  }
 });
}
function serviceDetails(b,service){
 const banner=one(b,n=>cls(n,'banner-header'));
 html(one(banner,n=>n.tagName==='h3'),escapeHtml(service.title));
 const post=one(b,n=>cls(n,'post')&&n.parentNode===b);
 const body=clone(post);
 const container=one(body,n=>cls(n,'container'));
 const intro=walk(container,n=>cls(n,'row'))[0];
 const columns=walk(intro,n=>n.tagName==='p');
 service.paragraphs.forEach((copy,i)=>html(columns[i],escapeHtml(copy)));
 container.childNodes=[intro];
 set(intro,'class','row');
 insertBefore(post,body);
 disable(post,'legacyServiceCatalog');
 disable(one(b,n=>cls(n,'before-after')&&n.parentNode===b),'legacyServiceCatalog');
 const carousel=one(one(b,n=>cls(n,'services')),n=>cls(n,'owl-carousel'));
 const template=walk(carousel,n=>cls(n,'item'))[0];
 for(const item of walk(carousel,n=>cls(n,'item')))disable(item,'legacyServiceCatalog');
 for(const entry of catalog){
  const item=clone(template);
  const link=one(item,n=>n.tagName==='a');
  set(link,'href',entry.href);set(link,'aria-label',entry.titleSEO);
  set(one(item,n=>n.tagName==='img'),'src','img/services/'+entry.image);
  html(one(item,n=>n.tagName==='h3'),escapeHtml(entry.titleSEO));
  disable(one(item,n=>cls(n,'cat')),'legacyServiceCatalog');
  item.parentNode=carousel;carousel.childNodes.push(item);
 }
}

export function applyEditorial(b,file){
 const active=catalog.find(entry=>entry.href===file);
 if(active)serviceDetails(b,active);
 for(const ticker of walk(b,n=>cls(n,'scrolling-ticker'))){
  for(const group of walk(ticker,n=>cls(n,'content'))){
   html(group,catalog.map(entry=>`<span><i class="dental-icon-asset-9 mr-30"></i>${escapeHtml(entry.title)}</span>`).join(' '));
  }
 }
 for(const group of walk(b,n=>cls(n,'social-list')||cls(n,'social-icon'))){
  html(group,'<a href="https://www.instagram.com/westcaldwelldentalarts/" aria-label="West Caldwell Dental Arts on Instagram" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-instagram"></i></a> <a href="https://www.facebook.com/people/West-Caldwell-Dental-Arts/100078420296133/" aria-label="West Caldwell Dental Arts on Facebook" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-facebook-f"></i></a>');
 }
 // The original cursor script starts only when its .js-cursor element exists.
 for(const cursor of walk(b,n=>cls(n,'js-cursor')))disable(cursor,'customCursor');
 // B01: preserve the navigation slot; display the supplied official artwork.
 for(const a of walk(b,n=>n.tagName==='a'&&cls(n,'logo'))){
  html(a,'<span class="brand-logo-frame"><img src="/brand/logo-official.png" class="logo-img" alt="West Caldwell Dental Arts"></span>');
 }

 // Outreach uses the common FAQ shell, without its page-specific sections.
 if(file==='outreach.html'){
  for(const a of walk(b,n=>cls(n,'active')))set(a,'class',attr(a,'class').replace(/\bactive\b/g,'').trim());
  const banner=one(b,n=>cls(n,'banner-header'));
  insertBefore(banner,parseFragment('<main class="wcda-outreach"><h1>Outreach</h1><a href="https://www.world-smiles.org/" target="_blank" rel="noopener noreferrer"><i class="fa-light fa-hand-holding-heart" aria-hidden="true"></i>Donate</a></main>').childNodes[0]);
  for(const node of [banner,one(b,n=>cls(n,'faqs')),one(b,n=>cls(n,'appointment'))])remove(node);
 }
 // Navigation only; retain the Blog page, posts and Home articles.
 for(const root of walk(b,n=>n.tagName==='nav'||n.tagName==='footer')){
  for(const a of walk(root,n=>n.tagName==='a'&&attr(n,'href')==='contact.html'&&n.parentNode.tagName==='li'&&text(n).trim()==='Contact')){
   const li=clone(a.parentNode);
   const link=one(li,n=>n.tagName==='a');
   set(link,'href','outreach.html');
   html(link,'Outreach');
   if(root.tagName==='nav')set(link,'class',file==='outreach.html'?'nav-link active':'nav-link');
   insertBefore(a.parentNode,li);
  }
  for(const a of walk(root,n=>n.tagName==='a'&&text(n).trim()==='Pages'&&n.parentNode.tagName==='li'))disable(a.parentNode,'pagesNavigation');
  for(const a of walk(root,n=>n.tagName==='a'&&attr(n,'href')==='blog.html'))disable(a.parentNode,'blogNavigation');
  for(const a of walk(root,n=>n.tagName==='a'&&attr(n,'href')==='about.html'&&text(n).trim()==='About'))html(a,'About Us');
  for(const a of walk(root,n=>n.tagName==='a'&&attr(n,'href')==='contact.html'&&text(n).trim()==='Contact'))html(a,'Contact Us');
 }
 const current=file.startsWith('services-details')?'services.html':file;
 for(const root of walk(b,n=>n.tagName==='nav'||cls(n,'footer-bottom'))){
  for(const a of walk(root,n=>n.tagName==='a'&&n.parentNode.tagName==='li'&&attr(n,'href')===current))
   set(a,'aria-current',file===current?'page':'location');
 }
 // Contact corrections are scoped to real contact elements, not prose/testimonials.
 for(const f of walk(b,n=>n.tagName==='footer')){
  for(const credit of walk(f,n=>n.tagName==='a'&&text(n).trim()==='DuruThemes')){
   set(credit,'href','https://us-neuratec.com/');
   set(credit,'rel','noopener noreferrer');
   html(credit,'NeuraTec Corporation');
  }
  const item=walk(f,n=>cls(n,'item')).find(n=>walk(n,x=>x.tagName==='h3'&&text(x)==='Contact').length);
  const map=parseFragment('<div class="wcda-location"><iframe title="West Caldwell Dental Arts location" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3017.999640155921!2d-74.2975884!3d40.8499317!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c301152ee6b8cf%3A0x173046e7b02d072c!2sWest%20Caldwell%20Dental%20Arts!5e0!3m2!1sen!2sus!4v1797350121360!5m2!1sen!2sus"></iframe></div>').childNodes[0];
  insertBefore(one(f,n=>cls(n,'footer-top')),map);
  set(item.parentNode,'class','wcda-contact');
  set(one(f,n=>cls(n,'opening')).parentNode.parentNode,'class','wcda-hours');
  if(item){html(walk(item,n=>n.tagName==='p')[0],address);const p=one(item,n=>cls(n,'phone'));html(p,`<small>Phone</small><br>${phone}`);for(const old of walk(item,n=>n.tagName==='p'&&text(n)==='Emergency phone'))disable(old,'duplicateEmergencyLabel');html(one(item,n=>cls(n,'mail')),email);}
  for(const heading of walk(f,n=>n.tagName==='h3'&&text(n).trim()==='Work Time'))html(heading,'Office Hours');
  for(const heading of walk(f,n=>n.tagName==='h3'&&text(n).trim()==='Subscribe'))disable(one(f,n=>cls(n,'item')&&walk(n,x=>x===heading).length>0).parentNode,'footerSubscribe');
 }
 for(const n of walk(b,n=>cls(n,'opening')||cls(n,'worktime')))html(n,hours);
 for(const n of walk(b,n=>n.tagName==='p'&&text(n).trim()==='Book appointment'))html(n,'Contact');
 for(const n of walk(b,n=>n.tagName==='a'&&/^tel:/.test(attr(n,'href')??''))){set(n,'href','tel:+19735751507');if(!walk(n,x=>x.tagName==='i').length)html(n,'(973) 575-1507');else {set(n,'aria-label','(973) 575-1507');for(const c of n.childNodes??[])if(c.nodeName==='#text'&&/444|903/.test(c.value))c.value=' (973) 575-1507';}}
 for(const a of walk(b,n=>cls(n,'phonex')))html(a,'<i class="fa-solid fa-phone mr-5" aria-hidden="true"></i> (973) 575-1507');
 for(const n of walk(b,n=>cls(n,'call-button'))){for(const s of walk(n,x=>x.tagName==='span'&&cls(x,'text')))html(s,'Phone');for(const a of walk(n,x=>x.tagName==='a'&&cls(x,'phone'))){html(a,'(973) 575-1507');set(a,'href','tel:+19735751507');}}
 for(const n of walk(b,n=>n.tagName==='a'&&/^mailto:/.test(attr(n,'href')??''))){set(n,'href','mailto:frontdesk@wcaldwelldentalarts.com');html(n,'frontdesk@wcaldwelldentalarts.com');}
 for(const n of walk(b,n=>n.nodeName==='#text')){n.value=n.value.replace(/\+\(1\) 123 456 7890/g,'(973) 575-1507').replace(/\+1 123 567 8910(?: \/ 5)?/g,'(973) 575-1507').replace(/info@denartclinic\.com/g,'frontdesk@wcaldwelldentalarts.com');}
 if(file==='services.html'){
  const faq = one(b, n => cls(n,'faqs') && cls(n,'img'));
  set(one(faq, n => n.tagName==='img'), 'src', '/brand/faq-mix3.webp');
  remove(one(b,n=>cls(n,'pricing')));
  const grid=one(b,n=>cls(n,'services2'));
  const container=one(grid,n=>cls(n,'container'));
  const cards=catalog.map(({href,titleSEO:title,description:summary},index)=>{
   const link=one(grid,n=>attr(n,'href')===href);
   const card=clone(one(grid,n=>cls(n,'item')&&walk(n,x=>x===link).length===1).parentNode);
   set(one(card,n=>n.tagName==='img'),'src',catalog[index].cardImage);
   set(card,'class','col-12 col-md-6 wow fadeInUp');
   set(card,'data-wow-delay',index%2?'.2s':'.1s');
   set(one(card,n=>n.tagName==='a'),'aria-label',title);
   html(one(card,n=>n.tagName==='h5'),escapeHtml(title));
   html(one(card,n=>n.tagName==='p'),escapeHtml(summary));
   return card;
  });
  for(const row of walk(container,n=>n.parentNode===container&&cls(n,'row')))disable(row,'legacyServiceCatalog');
  const row=parseFragment('<div class="row g-4 service-catalog"></div>').childNodes[0];
  row.parentNode=container;container.childNodes.push(row);
  for(const card of cards){card.parentNode=row;row.childNodes.push(card);}
 }
 if(file==='pricing.html'){
  const banner=one(b,n=>cls(n,'banner-header'));
  for(const heading of walk(banner,n=>/^h[1-6]$/.test(n.tagName??'')&&/pricing plan/i.test(text(n))))html(heading,'In House Plans');
  const pricing=one(b,n=>cls(n,'pricing')&&n.parentNode===b);
  const cards=walk(pricing,n=>cls(n,'item')&&walk(n,x=>cls(x,'price-wrapper')).length===1);
  if(cards.length!==3)throw Error('Unexpected Pricing page card inventory');
  const wrappers=cards.map(card=>card.parentNode);
  wrappers.forEach((wrapper,i)=>disable(wrapper,['legacyPricingPageBasic','legacyPricingPageLarge','legacyPricingPageBig'][i]));
  const row=wrappers[0].parentNode;
  for(const [template,name,price,kind] of [[wrappers[1],'Adult Dental Membership Plan',499,'adult'],[wrappers[2],'Kids Dental Membership Plan',399,'kids']]){
   const wrapper=clone(template);
   set(wrapper,'class',(attr(wrapper,'class')??'').replace('col-lg-4','col-lg-5'));
   membershipCard(one(wrapper,n=>cls(n,'item')),name,price,kind);
   wrapper.parentNode=row;row.childNodes.push(wrapper);
  }
  disable(one(b,n=>cls(n,'pricing2')&&n.parentNode===b),'pricingPageUnapprovedPrices');
 }
 if(file==='contact.html'){
  const banner=one(b,n=>cls(n,'banner-header'));
  for(const h of walk(banner,n=>/^h[1-6]$/.test(n.tagName??'')&&text(n).trim()==='Contact'))html(h,'Contact Us');
  const form=one(b,n=>cls(n,'contact-form'));
  for(const [label,key] of [['Select Department','contactDepartmentField'],['Select Doctor','contactDoctorField']]){
   const select=one(form,n=>n.tagName==='select'&&text(n).includes(label));
   disable(one(form,n=>cls(n,'col-md-6')&&walk(n,x=>x===select).length>0),key);
  }
  const boxes=walk(one(b,n=>cls(n,'contact-box')),n=>cls(n,'item'));
  [address,email,phone].forEach((s,i)=>html(one(boxes[i],n=>n.tagName==='p'),s));html(one(boxes[2],n=>n.tagName==='h5'),'Phone');
  disable(one(b,n=>cls(n,'contact-box')),'contactTopBoxes');
  const info=one(b,n=>cls(n,'info-box'));
  disable(one(info,n=>n.tagName==='img'&&attr(n,'src')==='img/contact.jpg'),'contactAppointmentPhoto');
  const cards=walk(one(b,n=>cls(n,'services4')),n=>cls(n,'item'));
  if(cards.length!==3)throw Error('Unexpected contact card inventory');
  const call=cards[1];
  html(one(call,n=>cls(n,'title')),'Contact');
  html(one(call,n=>n.tagName==='p'),'<a class="contact-emergency-link" href="tel:+19735751507" aria-label="Call at (973) 575-1507"><i class="fa-thin fa-phone-arrow-down-left" aria-hidden="true"></i> (973) 575-1507</a>');
  set(one(call,n=>n.tagName==='a'&&cls(n,'arrow')),'href','tel:+19735751507');
 }
 if(file==='index.html'){
  const tour=one(b,n=>cls(n,'video-fullscreen-video'));
  set(tour,'class',attr(tour,'class')+' clinic-tour');
  set(one(tour,n=>n.tagName==='source'),'src','/brand/clinic-tour.mp4');
  set(one(tour,n=>n.tagName==='video'),'poster','/brand/clinic-tour.jpg');
  set(one(b,n=>n.tagName==='a' && cls(n,'durubtn2') && text(n).includes('Make Appointment')), 'href', 'contact.html');
  const hero=one(b,n=>n.tagName==='header');disable(one(hero,n=>n.tagName==='h5'),'homeDentalClinicLabel');html(one(hero,n=>n.tagName==='p'),'Modern, compassionate care - building on a foundation of trust with advanced treatments and personalized attention.');
  team(b,[['Dr. Jonnathan Matute','General Dentistry'],['Dr. Katherine Vega','General Dentistry']],true);
  const trusted=section(b,'A Trusted Dental');disable(trusted,'homeTrustedSection');
  const pricing=inHousePlans(b);remove(pricing);insertBefore(trusted,pricing);
  const core=section(b,'The core values');
  const call=one(core,n=>cls(n,'call-button'));disable(call.parentNode.parentNode,'homeCoreAppointment');
  const insurance=clone(core);set(insurance,'id','insurances');
  const values = one(core, n => cls(n,'ovalimage') && walk(n, img => attr(img,'src')?.endsWith('about4.jpg')).length);
  set(one(values, n => attr(n,'src')?.endsWith('about4.jpg')), 'src', '/brand/values-r6-i1b.webp');
  set(one(values, n => attr(n,'src')?.endsWith('about5.jpg')), 'src', '/brand/values-i1.webp');
  html(title(insurance),'Insurances');html(one(insurance,n=>cls(n,'section-subtitle')),'<i class="icon"></i> We accept');
  const lists=walk(insurance,n=>n.tagName==='ul'&&cls(n,'page-list'));
  const names=[['Aetna PPO','Blue Cross Blue Shield PPO','United Concordia','Metlife PPO'],['Anthem PPO','Cigna','Guardian Dental PPO','Delta Dental PPO, Delta Dental Advantage, Delta Dental Advantage Plus, Delta Dental Premier Plus']];
  lists.forEach((ul,i)=>{const template=ul.childNodes.find(n=>n.tagName==='li');ul.childNodes=[];for(const name of names[i]){let li=clone(template);html(one(li,n=>n.tagName==='p'),name);set(one(li,n=>n.tagName==='span'),'class','fa-solid fa-check');li.parentNode=ul;ul.childNodes.push(li);}});
  const p=one(insurance,n=>n.tagName==='p'&&text(n).includes('Principles guiding'));html(p,'<strong>We participate with major insurances</strong><br>• We participate with most major PPO insurances.<br>• If you don\'t have insurance, we offer in-house financing.');
  const icall=one(insurance,n=>cls(n,'call-button'));disable(icall.parentNode.parentNode,'insuranceAppointment');
  insertBefore(core,insurance);
  // R02: move entire source nodes; preserve all markup and disabled sections.
  const about=one(b,n=>n.parentNode===b&&cls(n,'about')&&text(n).includes('Your Trusted Partner'));
  about.approvedHomeAbout=true;
  const services=one(b,n=>n.parentNode===b&&cls(n,'services3'));
  const doctors=one(b,n=>n.parentNode===b&&cls(n,'team'));
  const faq=one(b,n=>n.parentNode===b&&cls(n,'faqs'));
  set(one(faq, n => attr(n,'src')?.endsWith('about7.jpg')), 'src', '/brand/faq-mix3.webp');
  const articles=one(b,n=>n.parentNode===b&&cls(n,'blog'));disable(articles,'homeRecentArticles');
  let previous=hero;
  for(const block of [core,about,services,pricing,insurance,doctors,faq,articles]){
    remove(block);insertAfter(previous,block);previous=block;
  }
 }
 if(file==='about.html'){
  const banner=one(b,n=>cls(n,'banner-header'));
  disable(one(banner,n=>/^h[1-6]$/.test(n.tagName??'')&&text(n).trim().toLowerCase()==='how are we'),'aboutHowAreWe');
  // Match the approved Home badge before duplicating the physician section.
  for(const circle of walk(b,n=>cls(n,'circle-button'))){
   for(const label of walk(circle,n=>n.tagName?.toLowerCase()==='textpath')){
    html(label,'COMPASSIONATE DENTAL CARE •');
    set(label,'startOffset','21');set(label,'textLength','900');set(label,'lengthAdjust','spacingAndGlyphs');
   }
   for(const center of walk(circle,n=>cls(n,'in-circle')))html(center,'<img src="__WCDA_DENTAL_CHAIR__" alt="Dental chair" width="60" height="54" style="width:60px;height:auto;display:block">');
  }
  const matute=section(b,'Dr. Jonnathan Matute is');
  const matuteImage=one(matute,n=>n.tagName==='img'&&attr(n,'src')==='img/about.jpg');
  set(matuteImage,'src','/brand/wcda-local-004-matute.png');
  set(matuteImage,'style','aspect-ratio:10 / 11;object-fit:cover;');
  setBio(matute,matuteBio);
  const vega=clone(matute);set(vega,'id','dr-vega');html(title(vega),'Dr. Katherine <span>Vega</span>');
  const vegaImage=one(vega,n=>n.tagName==='img'&&attr(n,'src')==='/brand/wcda-local-004-matute.png');
  set(vegaImage,'src','/brand/wcda-local-004-vega.png');
  setBio(vega,vegaBio);
  // Preserve the copied layout but never attribute Matute's credentials to Vega.
  for(const n of walk(vega,n=>attr(n,'id')==='textcircle'))set(n,'id','textcircle-vega');
  for(const n of walk(vega,n=>n.tagName?.toLowerCase()==='textpath')){for(const a of n.attrs)if(a.value==='#textcircle')a.value='#textcircle-vega';}
  insertAfter(matute,vega);
  disable(section(b,'A Trusted Dental'),'aboutTrustedSection');disable(one(b,n=>n.parentNode===b&&cls(n,'faqs')),'aboutFaqSection');
  team(b,[['Jessica Matute','Office Manager'],['Caren Pino','Front Desk'],['Katie Calandriello','Dental Assistant']],false);
  disable(one(b,n=>n.parentNode===b&&cls(n,'team')),'aboutSpecialistTeam');
 }
}
