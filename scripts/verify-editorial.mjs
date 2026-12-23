import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { parse } from 'parse5';
import { walk } from './approved-editorial.mjs';
const attr=(n,k)=>n.attrs?.find(a=>a.name===k)?.value;
const cls=(n,c)=>(attr(n,'class')??'').split(/\s+/).includes(c);
const txt=n=>n.tagName==='script'?'':n.value??(n.childNodes??[]).map(txt).join('');
const outputRoot=process.argv.includes('--hostinger')?'out-hostinger':'out';
const pagePath=f=>path.join(outputRoot,f==='index.html'?'index.html':f==='404.html'?'404.html':outputRoot==='out'?`${f}/index.html`:f);
const page=f=>parse(fs.readFileSync(pagePath(f),'utf8'));
const manifest=JSON.parse(fs.readFileSync('evidence/html-baseline-20261018/manifest.json'));
const integrity=manifest.files.map(f=>{const b=fs.readFileSync('reference-html/'+f.path);const hash=b=>crypto.createHash('sha256').update(b).digest('hex');return{path:f.path,status:hash(b)===f.sha256?'exact':(hash(Buffer.from(b.toString().replace(/\r\n/g,'\n')))===f.sha256 || hash(b.toString().replace(/\r?\n/g,'\r\n'))===f.sha256)?'git-lf-normalization':'MISMATCH'};});
assert(!integrity.some(x=>x.status==='MISMATCH'));
const files=manifest.files.filter(f=>f.path.endsWith('.html')).map(f=>f.path);
for(const f of files){const d=page(f);for(const nav of walk(d,n=>n.tagName==='nav'||n.tagName==='footer'))assert(!walk(nav,n=>n.tagName==='a'&&attr(n,'href')==='blog.html').length,`${f}: blog navigation`);assert(!/444 2525|0665 Broadway|info@denartclinic|123 456 7890|123 567 8910/.test(txt(d)),`${f}: stale contact`);assert.equal(walk(d,n=>cls(n,'js-cursor')).length,0,`${f}: custom cursor`);for(const foot of walk(d,n=>n.tagName==='footer')){assert(txt(foot).includes('frontdesk@wcaldwelldentalarts.com'));assert(txt(foot).includes('Office Hours'));assert(!txt(foot).includes('Subscribe'));for(const s of ['Tuesday','Every other Wednesday','Thursday','One Friday per month','Second Saturday'])assert(txt(foot).includes(s));}}
for(const f of files){
 const groups=walk(page(f),n=>cls(n,'social-list')||cls(n,'social-icon'));
 for(const group of groups)assert.deepEqual(walk(group,n=>n.tagName==='a').map(n=>attr(n,'href')),['https://www.instagram.com/westcaldwelldentalarts/','https://www.facebook.com/people/West-Caldwell-Dental-Arts/100078420296133/'],f);
}
const h=page('index.html'),a=page('about.html');
const catalog=JSON.parse(fs.readFileSync('src/content/services.json','utf8'));
assert.deepEqual(catalog.map(x=>x.title),['Family & Preventive Dentistry','Cosmetic Dentistry','Restorative & Implant Dentistry','Invisalign® Clear Aligners']);
for(const file of files){
 const doc=page(file);
 const links=walk(doc,n=>n.tagName==='a'&&attr(n,'href')?.startsWith('services-details-')).map(n=>attr(n,'href'));
 if(file==='index.html'||file.startsWith('services'))assert.deepEqual(links,catalog.map(x=>x.href),file);
 else assert.equal(links.length,0,file);
 for(const ticker of walk(doc,n=>cls(n,'scrolling-ticker'))){
  for(const group of walk(ticker,n=>cls(n,'content')))assert.deepEqual(walk(group,n=>n.tagName==='span').map(txt),catalog.map(x=>x.title));
 }
 if(file==='index.html'||file==='services.html'){
  const faqImages = walk(doc, n => n.tagName==='img' && cls(n.parentNode,'faqs'));
  assert.deepEqual(faqImages.map(n => attr(n,'src')?.split('?')[0]), ['/brand/faq-mix3.webp'], file + ' Popular Questions');
  const home=file==='index.html';
  const section=walk(doc,n=>cls(n,home?'services3':'services2'))[0];
  assert.deepEqual(walk(section,n=>n.tagName===(home?'h3':'h5')).map(txt),catalog.map(x=>x.titleSEO),file);
 }
 const entry=catalog.find(x=>x.href===file);
 if(entry){
  const related=walk(doc,n=>cls(n,'services'))[0];
  assert.deepEqual(walk(related,n=>n.tagName==='img').map(n=>attr(n,'src')?.split('?')[0]),catalog.map(x=>x.cardImage),file+' related service images');
  assert.deepEqual(walk(related,n=>n.tagName==='h3').map(txt),catalog.map(x=>x.titleSEO),file);
  assert.equal(txt(walk(doc,n=>n.tagName==='title')[0]),entry.titleSEO);
  assert.equal(attr(walk(doc,n=>n.tagName==='meta'&&attr(n,'name')==='description')[0],'content'),entry.description);
  assert.deepEqual(walk(walk(doc,n=>cls(n,'post'))[0],n=>n.tagName==='p').map(txt),entry.paragraphs);
 }else if(file.startsWith('services')){
  assert.deepEqual(walk(walk(doc,n=>cls(n,'services2'))[0],n=>n.tagName==='p').map(txt),catalog.map(x=>x.description));
 }
}
const ht=txt(h).replace(/\s+/g,' '),at=txt(a).replace(/\s+/g,' ');
for(const s of ['Modern, compassionate care - building on a foundation of trust with advanced treatments and personalized attention.','In House Plans','Insurances','We participate with most major PPO insurances.',"If you don't have insurance, we offer in-house financing.",'Dr. Jonnathan Matute','Dr. Katherine Vega'])assert(ht.includes(s),s);
assert(!ht.includes('A Trusted Dental You Can Trust'));assert(!at.includes('A Trusted Dental You Can Trust'));assert(!at.includes('Popular Questions'));assert(!at.includes('Biography pending approval.'));
assert(!ht.includes('Recent Articles'));assert(!at.includes('How are we'));assert.equal(walk(a,n=>cls(n,'team')).length,0);
for(const s of ['Rutgers School of Dental Medicine in 2020','Mountainside Hospital','University at Buffalo School of Dental Medicine','waffles, and trying new food!'])assert(at.includes(s),s);
const matuteSection=walk(a,n=>cls(n,'about')&&txt(n).includes('Dr. Jonnathan Matute is a dedicated'))[0];
const vegaSection=walk(a,n=>attr(n,'id')==='dr-vega')[0];
assert(matuteSection&&vegaSection,'Both doctor sections are present');
const count=(s,needle)=>s.split(needle).length-1;
assert.equal(count(txt(matuteSection),'He has since served in leadership roles'),1,'Matute biography is not repeated');
assert.equal(count(txt(vegaSection),'He has since served in leadership roles'),0,'Vega does not contain Matute biography');
assert(!at.includes('mentoring high school and college students'),'Old biography removed from visible About');
assert.equal(count(txt(vegaSection),'Outside of the office, Dr. Vega loves'),1,'Vega biography is not repeated');
for(const s of ['Adult Dental Membership Plan','Kids Dental Membership Plan','499','399','Full CT/CBCT Scans'])assert(ht.includes(s),s);
assert(!ht.includes('Gold Plan')&&!ht.includes('Platinum Plan')&&!ht.includes('Silver Plan'));
const contact=page('contact.html');assert(!txt(contact).includes('Select Department'));assert(!txt(contact).includes('Select Doctor'));
assert(txt(contact).includes('Make an appointment'));
const pricing=page('pricing.html');
for(const s of ['Adult Dental Membership Plan','Kids Dental Membership Plan','499','399'])assert(txt(pricing).includes(s),`Pricing page: ${s}`);
for(const s of ['Large Business','Big Business','Basic Plan','Basic Dental Check-Up'])assert(!txt(pricing).includes(s),`Pricing page legacy copy: ${s}`);
const homeTeams=walk(h,n=>cls(n,'team'));
assert.equal(homeTeams.length,1);
const [homeTeam]=homeTeams;
assert.equal(attr(homeTeam,'data-approved-team'),'two');
assert.equal(walk(homeTeam,n=>cls(n,'wcda-pair')).length,1);
const doctors=walk(homeTeam,n=>cls(n,'item'));
assert.deepEqual(doctors.map(card=>walk(card,n=>cls(n,'name')).map(n=>txt(n).trim())),
 [['Dr. Jonnathan Matute'],['Dr. Katherine Vega']]);
assert.doesNotMatch(ht,/Jennifer\s+Oliveira/i);
const sections=walk(h,n=>cls(n,'section-title')).map(n=>txt(n).replace(/\s+/g,' ').trim());
const expectedOrder=['The core values','Your Trusted Partner','Dental Care','In House Plans','Insurances','Our Expert','Popular Questions'];
const positions=expectedOrder.map(t=>{const matches=sections.flatMap((s,i)=>s.toLowerCase().includes(t.toLowerCase())?[i]:[]);assert.equal(matches.length,1,`Unique Home heading: ${t}`);return matches[0];});
assert(positions.every((p,i)=>i===0||p>positions[i-1]),`Home section order: ${sections.join(' > ')}`);
const chair=walk(h,n=>n.tagName==='img'&&attr(n,'alt')==='Dental chair');
assert.equal(chair.length,1,'One approved chair in Home');
const chairOutput=path.join(outputRoot,attr(chair[0],'src').replace(/^\/+/, ''));
assert(fs.readFileSync(chairOutput).equals(fs.readFileSync('src/assets/wcda-01-01.png')),'Chair exported byte-for-byte');
assert(!walk(h,n=>cls(n,'in-circle')&&walk(n,c=>cls(c,'dental-icon-asset-8')).length).length,'Old center icon replaced');
const report={baseline:'7568450f5c3af34b1ccc3f899f881e2a66a712ec',pages:files.length,homeSectionOrder:expectedOrder,assertions:'PASS',original:{exact:integrity.filter(x=>x.status==='exact').length,gitLineEndingsOnly:integrity.filter(x=>x.status==='git-lf-normalization').length,mismatch:0},pending:['Service and About photos','Book Online label/destination','Pricing page individual service prices await approval','Browser visual and interaction verification'],integrity};
fs.mkdirSync('evidence/editorial-20261021',{recursive:true});fs.writeFileSync('evidence/editorial-20261021/static-checks.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({...report,integrity:undefined},null,2));
