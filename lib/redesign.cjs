'use strict';
/* Rendering the approved B1 design at real, crawlable paths. Content remains
 * sourced from the same Markdown/YAML files edited by Sveltia CMS. */
const fs=require('fs');
const path=require('path');
const vm=require('vm');
const compiled=['content.js','essay-texts.js','pages.js','collaborations.js','app.js'].map(file=>{
 let js=fs.readFileSync(path.join(__dirname,'redesign',file),'utf8');
 if(file==='app.js')js=js.split('function render(){')[0];
 return new vm.Script(js,{filename:file});
});
const clean=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const strip=v=>String(v??'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
const uploads='/assets/uploads/redesign/';
const photo=v=>v?String(v).startsWith('/')?String(v):uploads+v:'';
const date=(s,l)=>s?new Intl.DateTimeFormat(l==='uk'?'uk-UA':'en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(s+'T12:00:00Z')):'';
module.exports=function(S,pages){
 const base=String(S.site.basePath||'').replace(/\/$/,'');
 const domain=S.site.url+base;
 const route=(l,key)=>{
   if(key==='home')return base+'/'+l+'/';
   if(key.startsWith('project-'))return base+'/'+l+'/events/'+key.slice(8)+'/';
   if(key.startsWith('essay-'))return base+'/'+l+'/publications/'+key.slice(6)+'/';
   return base+'/'+l+'/'+key+'/';
 };
 const asset=v=>v?base+photo(v):'';
 function render(l,key,canonical=null){
  const ctx=vm.createContext({URLSearchParams,location:{search:'?lang='+l+'&page='+key}});
  for(const script of compiled)script.runInContext(ctx);
  const data=vm.runInContext('({content,languages,photoStories,coreTeam,essayEnglish,collaborations})',ctx);
  const c=data.content[l],t=data.languages[l];
  
  const series=S.pubs.find(p=>p.lang===l&&p.key==='on-artistic-practice-and-community');
  const seriesPubs=S.pubs.filter(p=>p.lang===l&&Number(p.seriesOrder)>0).sort((a,b)=>a.seriesOrder-b.seriesOrder);
  const otherPubs=S.pubs.filter(p=>p.lang===l&&p.key!=='on-artistic-practice-and-community'&&!Number(p.seriesOrder));
  const events=S.events.filter(e=>e.lang===l);
  c.projectItems=events.map(e=>{
    const gallery=[...(e.gallery||[]),...(e.documentation||[])].filter(x=>x&&x.image);
    const story=data.photoStories[e.key];
    const storyFiles=story?[...(story.hero?[story.hero]:[]),...story.sections.flatMap(s=>s.rows)].flatMap(r=>r.photos.map(p=>uploads+p.file)):[];
    const curated=storyFiles.length>0&&gallery.length>=storyFiles.length&&storyFiles.every((f,i)=>gallery[i]?.image===f);
    const category=e.urban||e.category==='performance'?'urban':e.category==='practice'||e.category==='event'?'participatory':'other';
    return {id:e.key,name:e.artist?.name||e.involved||'',title:e.title,date:e.displayDate||date(e.start,l)||(l==='uk'?'Буде оголошено':'To be announced'),type:e.format||e.category,category,image:e.image||gallery[0]?.image||'',alt:e.imageAlt||e.title,intro:e.lead||e.summary||'',html:e.html||'',paragraphs:[],images:gallery.map(g=>g.image),gallery,curated,map:!!e.urban&&!!e.mapUrl,mapUrl:e.mapUrl,location:e.location||'',artist:e.artist||null,source:e,extraGallery:curated?gallery.slice(storyFiles.length):[]};
  }).sort((a,b)=>{
    if(a.id===S.site.featuredKey)return -1;if(b.id===S.site.featuredKey)return 1;
    return String(b.source.start||'').localeCompare(String(a.source.start||''));
  });
  const hero=c.projectItems.find(p=>p.id===S.site.featuredKey)||c.projectItems[0];
  if(hero){t.artist=hero.name;t.title=hero.title;t.type=hero.type;t.summary=hero.source.homeSummary||hero.intro;t.heroImage=hero.image;t.heroId=hero.id;t.year=hero.source.start?.slice(0,4)||'2026';}
  t.cards=c.projectItems.filter(p=>p.id!==hero?.id).slice(0,3).map(p=>({name:p.name,title:p.title,type:p.type,image:p.image,alt:p.alt,date:p.source.cardDate||p.date,link:'events/'+p.id+'/'}));
  t.statement=S.site.homeStatement?.[l]||t.statement;t.detail=S.site.homeDetail?.[l]||t.detail;t.fullname=S.site.fullName?.[l]||t.fullname;c.programmeIntro=S.site.programmeIntro?.[l]||c.programmeIntro;
  t.aboutBody=S.site.description?.[l]||t.aboutBody;c.externalContact=S.site.email||c.externalContact;c.contactAddress=S.site.address?.[l]||c.contactAddress;
  const about=pages.find(p=>p.lang===l&&p.key==='about');
  if(about){for(const field of ['aboutHeadline','aboutLead','aboutText','aboutText2','focusTitle','practiceTitle','practiceText','pilotTitle','pilotText'])if(about[field]!==undefined)c[field]=about[field];if(Array.isArray(about.focus))c.focus=about.focus.map(f=>[f.heading,f.description]);if(about.html)c.aboutExtra=about.html;t.aboutBody=c.aboutText;}
  if(series){t.essays=series.title;c.seriesLabel=series.title;t.essayDesc=series.cardSummary||t.essayDesc;c.essaysIntro=series.summary||c.essaysIntro;c.essaysPartner=series.seriesPartner||'';c.essaysNote=series.seriesNote||'';c.dialogueTitles=series.dialogueTitles||c.dialogueTitles;t.seriesImage=series.image;}
  const pubToEssay=p=>({id:p.key,author:p.authors||'',title:p.title,date:p.displayDate||date(p.published,l),expected:p.expected||'',summary:p.summary||'',detail:p.essayContext||'',url:p.sourceUrl||'',dialogue:Number(p.dialogue)||1,article:p.body||'',kind:p.translationKind||'',published:p.status==='published',series:!!Number(p.seriesOrder),html:p.html,source:p});
  c.essayItems=seriesPubs.map(pubToEssay);c.otherPublications=otherPubs.map(pubToEssay);
  for(const k of Object.keys(data.essayEnglish))delete data.essayEnglish[k];
  if(l==='en')for(const p of seriesPubs)if(p.body?.trim())data.essayEnglish[p.key]={kind:p.translationKind||'original',text:p.body};
  data.coreTeam[l]=(S.site.team||[]).map(m=>({name:m.name?.[l]||'',role:m.role?.[l]||'',bio:m.bio?.[l]||'',photo:m.photo||''}));
  ctx.runtime={route,asset,base,key,hero,site:S.site,partners:S.partners,clean,otherPubs};
  vm.runInContext(`
    lang=${JSON.stringify(l)};page=runtime.key;concept='b1';studyMode=false;
    projectIds.splice(0,projectIds.length,...content[lang].projectItems.map(p=>p.id));
    essayIds.splice(0,essayIds.length,...content[lang].essayItems.map(e=>e.id),...content[lang].otherPublications.map(e=>e.id));
    pagePath=(p,l=lang)=>runtime.route(l,p);
    img=(name,alt,cls='')=>name?\`<img class="\${runtime.clean(cls)}" src="\${runtime.clean(runtime.asset(name))}" alt="\${runtime.clean(alt)}" loading="lazy" decoding="async">\`:''; 
  `,ctx);
  let html=vm.runInContext('header(languages[lang])+currentPage(languages[lang],content[lang])+footer(languages[lang])',ctx);
  html=html.replace(/src="assets\/([^"]+)"/g,(_,name)=>'src="'+clean(asset(name))+'"');
  // CMS-managed partner images and website URLs stay editable.
  for(const [id,original] of [['fonds-podium-kunsten','fonds.svg'],['mnozhyna-foundation','mnozhyna.png']]){
    const p=S.partners.find(x=>x.id===id);
    if(p?.logo)html=html.split(clean(asset(original))).join(clean(base+p.logo));
    if(p?.url){const from=id==='fonds-podium-kunsten'?'https://fondspodiumkunsten.nl/en/':'https://mnozhyna.foundation/';html=html.split(from).join(clean(p.url));}
  }
  const p=key.startsWith('project-')?c.projectItems.find(x=>x.id===key.slice(8)):null;
  const e=key.startsWith('essay-')?[...c.essayItems,...c.otherPublications].find(x=>x.id===key.slice(6)):null;
  const label=p?.title||e?.title||(key==='home'?t.fullname:key==='about'?t.about:key==='programme'?t.programme:key==='publications'?t.essays:key==='contact'?t.contact:key==='collaborations'?data.collaborations[l].label:data.collaborations[l].arts.title);
  const description=strip(p?.intro||e?.summary||(key==='publications'?c.essaysIntro:key==='about'?c.aboutText:S.site.description?.[l]));
  const canon=domain+(canonical||route(l,key).slice(base.length));
  const otherL=l==='uk'?'en':'uk';
  const translated=key.startsWith('project-')?S.events.some(e=>e.lang===otherL&&e.key===key.slice(8)):key.startsWith('essay-')?S.pubs.some(p=>p.lang===otherL&&p.key===key.slice(6)):true;
  const photoUrl=p?.image||e?.source.image||S.site.ogImage;
  const og=photoUrl?domain+photo(photoUrl):'';
  const alt=translated?`<link rel="alternate" hreflang="${otherL}" href="${clean(S.site.url+route(otherL,key))}">`:'';
  return `<!doctype html><html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>UCPN · ${clean(label)}</title><meta name="description" content="${clean(description)}"><link rel="canonical" href="${clean(canon)}"><link rel="alternate" hreflang="${l}" href="${clean(canon)}">${alt}<meta property="og:title" content="${clean(label)}"><meta property="og:description" content="${clean(description)}"><meta property="og:url" content="${clean(canon)}">${og?`<meta property="og:image" content="${clean(og)}">`:''}<link rel="icon" href="${base}/favicon.svg"><link rel="stylesheet" href="${base}/assets/redesign/style.css?v=b1-20261224"><script defer src="${base}/assets/redesign/filter.js"></script></head><body data-concept="b" data-variant="b1" data-page="${clean(key)}"><div id="site">${html}</div></body></html>`;
 }
 return {render,route};
};
