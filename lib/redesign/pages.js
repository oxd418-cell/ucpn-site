const validPages=['home','programme','about','publications','collaborations','arts-in-harmony','contact'];
const projectIds=['confessions','albina-yaloza-children','albina-yaloza','kinder-album'];
const essayIds=['yakovlenko','kosmidis','halilovic','stiazhkina','averbuch'];
function routeName(p){
  const val=String(p||'').replace(/^\/+|\/+$/g,'');
  if(!val) return 'home';
  if(val==='publications/on-artistic-practice-and-community')return 'publications';
  if(val.startsWith('events/'))return 'project-'+val.slice(7);
  if(val.startsWith('projects/'))return 'project-'+val.slice(9);
  if(val.startsWith('essays/'))return 'essay-'+val.slice(7);
  return val;
}
function internalRoute(p){
  const route=routeName(p);
  return validPages.includes(route)||projectIds.some(id=>route==='project-'+id)||essayIds.some(id=>route==='essay-'+id)?route:'home';
}
function pagePath(p){
  const q=new URLSearchParams();
  if(p!=='home') q.set('page',p);
  q.set('lang',lang);
  if(p==='home'&&studyMode){q.set('concept',concept);q.set('study','1')}
  return '?'+q.toString();
}
function pageTitle(t,c,heading,desc){
  return `<section class="page-heading frame"><h1>${heading}</h1>${desc?`<p>${desc}</p>`:''}</section>`;
}
function projectPath(id){return href('projects/'+id)}
function essayPath(id){return href('essays/'+id)}
function projectTile(p){
  return `<article class="project-tile" data-category="${p.category}"><a href="${projectPath(p.id)}">
    <div class="project-tile-image ${p.category==='urban'?'art-tile':''}">${img(p.image,p.alt)}</div>
    <div class="tile-meta"><span>${p.type}</span><span>${p.date}</span></div>
    <p class="tile-artist">${p.name}</p><h2>${p.title}</h2></a></article>`;
}
function programmePage(t,c){
  const filters=[['all',c.all],['urban',c.urban],['participatory',c.participatory],...(c.projectItems.some(p=>p.category==='other')?[['other',lang==='uk'?'Інше':'Other']]:[])];
  return `<main class="inner-page" id="main-content">${pageTitle(t,c,t.programme,c.programmeIntro)}
    <section class="programme-archive frame">
      <div class="archive-filters" role="group" aria-label="${lang==='uk'?'Фільтрувати програму':'Filter programme'}">${filters.map(([value,label])=>`<button type="button" data-filter="${value}" aria-pressed="${filter===value}">${label}</button>`).join('')}</div>
      <div class="project-grid" id="project-grid">${c.projectItems.filter(p=>filter==='all'||filter===p.category).map(projectTile).join('')}</div>
    </section></main>`;
}
function album(title,images,c){
  if(!images?.length)return '';
  return `<section class="photo-section frame"><div class="section-head"><h2>${title}</h2></div><div class="photo-grid ${images.length===3?'photo-triptych':''}">${images.map((file,i)=>`<figure>${img(file,c.imageLabel+' '+(i+1))}</figure>`).join('')}</div></section>`;
}
// Authored photo sequences, drawn only from project documentation.
const ph=(file,en,uk)=>({file,en,uk});
const row=(layout,...photos)=>({layout,photos});
const section=(en,uk,...rows)=>({en,uk,rows});
const photoStories={
  "confessions":{
    sections:[
      section("The city as a participant","Місто як учасник",
        row("pair",ph("maria-street-encounter.jpg","The intervention team carrying painted objects along a Kyiv street","Команда переносить живописні об’єкти вулицею Києва"),ph("maria-street-hand.jpg","A painted hand installed against a city wall","Живописна рука на міській стіні")),
        row("wide-left",ph("maria-street-rose.jpg","The rose held by a painted hand against a brick wall","Рука з трояндою на тлі цегляної стіни"),ph("maria-street-disc.jpg","A circular painted object on an architectural surface","Круглий живописний об’єкт на архітектурній поверхні")),
        row("pair",ph("maria-city-1.jpeg","A painted figure seen against a barred window","Живописний об’єкт на тлі решітки вікна"),ph("maria-city-2.jpeg","A blue painted cross on the wall","Синій живописний хрест на стіні"))),
      section("Making the intervention","Створення інтервенції",
        row("wide-left",ph("maria-studio-inventory.jpg","Objects prepared for the urban intervention","Об’єкти перед розміщенням у місті"),ph("maria-install-transport.jpg","The team carrying an object through Kyiv","Команда переносить об’єкт вулицями Києва")),
        row("pair",ph("maria-install-crew.jpg","The team installing the work together","Спільний монтаж роботи"),ph("maria-install-4.jpeg","Installing the painted hand on a wall","Розміщення живописної руки на стіні"))),
      section("A walk through the city","Прогулянка містом",
        row("pair",ph("maria-press-street.jpg","The group approaching an installation site","Учасники прогулянки біля місця інтервенції"),ph("maria-press-art.jpg","A visitor looking at an artwork on the wall","Глядачка розглядає роботу на стіні")),
        row("pair",ph("maria-press-bandage.jpg","The group discovers a painted bandage in the urban environment","Учасники розглядають живописний пластир у міському просторі"),ph("maria-press-crossing.jpg","Participants moving between the artworks","Учасники прогулянки переходять між роботами")))
    ]
  },
  "albina-yaloza-children":{
    hero:row("single",ph("nov-blocks.jpg","Linocut blocks with different personal symbols","Ліногравюрні дощечки з різними особистими символами")),
    sections:[
      section("From block to print","Від дощечки до відбитка",
        row("wide-left",ph("nov-block-detail.jpg","Close view of a carved linocut design","Деталь вирізаного зображення"),ph("nov-bag-process.jpg","A linocut transferred to fabric","Лінорит, перенесений на тканину")),
        row("pair",ph("albina-nov-detail-1.jpeg","Carved motifs and symbols","Вирізані мотиви й символи"),ph("nov-bags.jpg","Printed textile bags displayed together","Сумки з відбитками, представлені разом"))),
      section("Personal talismans","Особисті талісмани",
        row("three",ph("nov-bag-01.jpg","Textile bag with an individual linocut print","Тканинна сумка з індивідуальним відбитком"),ph("nov-bag-02.jpg","Textile bag with a second distinct linocut design","Тканинна сумка з іншим ліноритом"),ph("nov-bag-03.jpg","Textile bag with a third distinct design","Тканинна сумка з третім ліноритом")))
    ]
  },
  "albina-yaloza":{
    hero:row("wide-left",ph("albina-oct-detail-3.jpeg","Albina Yaloza working during the linocut session","Альбіна Ялоза під час роботи з ліноритом"),ph("oct-roller.jpg","Hands rolling ink onto a linocut block","Руки наносять фарбу валиком на дощечку")),
    sections:[
      section("Printing together","Спільний процес друку",
        row("pair",ph("oct-press.jpg","Pressing an image onto paper","Перенесення зображення на папір"),ph("oct-prints-table.jpg","Fresh impressions laid out on the table","Розкладені на столі свіжі відбитки"))),
      section("Individual impressions","Індивідуальні відбитки",
        row("four",ph("oct-print-01.jpg","Linocut print with a figure seen from behind","Лінорит із фігурою зі спини"),ph("oct-print-02.jpg","Linocut print depicting a sailboat","Лінорит із вітрильником"),ph("oct-print-03.jpg","Abstract linocut with interlocking lines","Абстрактний лінорит із переплетенням ліній"),ph("oct-print-04.jpg","Geometric linocut composition","Геометрична ліногравюра")))
    ]
  },
  "kinder-album":{
    hero:row("pair",ph("kinder-artist-demo.jpg","Kinder Album presenting a sheet to the group","Kinder Album демонструє аркуш учасникам"),ph("kinder-shared-practice.jpg","The artist working alongside a participant at a table","Мисткиня працює разом з учасником за столом")),
    sections:[
      section("A shared creative process","Спільний творчий процес",
        row("pair",ph("kinder-artist-table.jpg","Kinder Album working with painting materials","Kinder Album працює з матеріалами для живопису"),ph("kinder-participant-working.jpg","A participant working independently at a table","Учасник самостійно працює за столом"))),
      section("Works made during the session","Роботи, створені під час зустрічі",
        row("pair",ph("kinder-painting-01.jpg","A colourful painting with a dark central form","Барвиста робота з темною центральною формою"),ph("kinder-painting-02.jpg","A painting with pink and green organic forms","Робота з рожевими й зеленими органічними формами")),
        row("single",ph("kinder-painting-detail.jpg","Detail of a painted red flower motif","Деталь живописного мотиву з червоною квіткою")),
        row("pair",ph("kinder-painting-03.jpg","Painting in red, blue and black","Живописна робота в червоних, синіх і чорних тонах"),ph("kinder-painting-04.jpg","Painting with curved fields of blue and orange","Живописна робота з вигнутими синіми й помаранчевими площинами")))
    ]
  }
};
const storyImageSizes={"albina-nov-detail-1.jpeg":[1303,500],"albina-oct-detail-3.jpeg":[642,473],"kinder-artist-demo.jpg":[899,1600],"kinder-artist-table.jpg":[899,1600],"kinder-painting-01.jpg":[1600,899],"kinder-painting-02.jpg":[1600,899],"kinder-painting-03.jpg":[1600,899],"kinder-painting-04.jpg":[1600,899],"kinder-painting-detail.jpg":[1600,899],"kinder-participant-working.jpg":[899,1600],"kinder-shared-practice.jpg":[899,1600],"maria-city-1.jpeg":[641,585],"maria-city-2.jpeg":[641,585],"maria-install-4.jpeg":[642,608],"maria-install-crew.jpg":[889,592],"maria-install-transport.jpg":[580,869],"maria-press-art.jpg":[1200,1600],"maria-press-bandage.jpg":[1200,1600],"maria-press-crossing.jpg":[1200,1600],"maria-press-street.jpg":[1200,1600],"maria-street-disc.jpg":[549,869],"maria-street-encounter.jpg":[756,1080],"maria-street-hand.jpg":[484,869],"maria-street-rose.jpg":[929,619],"maria-studio-inventory.jpg":[900,599],"nov-bag-01.jpg":[1067,1600],"nov-bag-02.jpg":[1067,1600],"nov-bag-03.jpg":[1067,1600],"nov-bag-process.jpg":[1067,1600],"nov-bags.jpg":[1067,1600],"nov-block-detail.jpg":[1600,1067],"nov-blocks.jpg":[1600,1067],"oct-press.jpg":[900,1600],"oct-print-01.jpg":[1200,1600],"oct-print-02.jpg":[1200,1600],"oct-print-03.jpg":[1200,1600],"oct-print-04.jpg":[1200,1600],"oct-prints-table.jpg":[900,1600],"oct-roller.jpg":[1200,1600]};
function storyRow(r){
  const ratios=r.photos.map(photo=>{const [w,h]=storyImageSizes[photo.file];return w/h;});
  const ceiling=r.layout==='single'?900:720;
  const maxWidth=Math.round(ratios.reduce((a,b)=>a+b,0)*ceiling+22*(ratios.length-1));
  const columns=ratios.map(ratio=>`minmax(0,${ratio.toFixed(4)}fr)`).join(' ');
  return `<div class="story-row story-row--${r.layout}" style="--story-columns:${columns};--story-max:${maxWidth}px">${r.photos.map(photo=>{const [w,h]=storyImageSizes[photo.file];return `<figure><img src="assets/${photo.file}" alt="${photo[lang]}" width="${w}" height="${h}" loading="lazy" decoding="async"></figure>`;}).join('')}</div>`;
}
function curatedStory(story){
  return story.sections.map(part=>`<section class="photo-section curated-section frame"><div class="section-head"><h2>${part[lang]}</h2></div><div class="story-rows">${part.rows.map(storyRow).join('')}</div></section>`).join('');
}

function supportLine(c){return `<div class="credit-line frame"><p>${c.support}</p></div>`;}
function projectPage(t,c,p){
  const story=p.curated?photoStories[p.id]:null;
  return `<main class="inner-page project-detail" id="main-content">
    <section class="project-heading frame">
      <div class="back-link">${link(href('programme/'),c.backProgramme,'text-link')}</div>
      <div class="detail-meta"><span class="accent">${p.type}</span><span>${c.city} · ${p.date}</span></div>
      <div class="project-heading-grid"><div><div class="detail-artist">${p.name}</div><h1>${p.title}</h1></div><p class="project-lead">${p.intro}</p></div>
    </section>
    ${story?.hero?`<div class="curated-hero frame">${storyRow(story.hero)}</div>`:`<figure class="detail-hero frame ${p.map?'art-hero':''}">${img(p.image,p.alt)}</figure>`}
    <section class="project-reading frame"><div><h2>${p.name}</h2><p class="page-type">${p.type}</p>${p.map?link(p.mapUrl||map,t.explore,'accent-button'):''}</div><div class="prose">${p.html||p.paragraphs.map(para=>`<p>${para}</p>`).join('')}</div></section>
    ${story?curatedStory(story)+eventGallery(p.extraGallery,c):eventGallery(p.gallery,c)}
    ${eventDetails(p,c)}
    ${supportLine(c)}
    <section class="related frame"><div class="section-head"><h2>${c.related}</h2>${link(href('programme/'),c.backProgramme,'text-link')}</div>
      <div class="related-grid">${c.projectItems.filter(item=>item.id!==p.id).slice(0,2).map(projectTile).join('')}</div>
    </section>
    </main>`;
}
function essayListItem(e,c){
  const state=e.published?c.published:c.forthcoming;
  const meta=e.date||e.expected||'';
  return `<article class="essay-list-item ${e.published?'is-published':'is-forthcoming'}">
    <div class="essay-list-meta"><span class="essay-status">${state}</span><span>${meta}</span></div>
    <div class="essay-list-title"><p>${e.author}</p><a href="${essayPath(e.id)}"><h3>${e.title}</h3></a></div>
    <div class="essay-list-detail"><p>${e.summary}</p>${link(essayPath(e.id),c.aboutEssay,'text-link')}</div>
  </article>`;
}
function publicationsPage(t,c){
  return `<main class="inner-page publications-page" id="main-content">
    <header class="publication-heading frame"><div class="page-type accent">${t.publications} / ${t.editorial}</div><div class="publication-intro"><h1>${t.essays}</h1><div><p class="publication-lead">${c.essaysIntro}</p></div></div></header>
    <div class="pub-rule frame"><div><span class="accent">${lang==='uk'?'Серія есеїв':'Essay series'}</span><span>2026 / 2027</span></div></div>
    <section class="essay-list frame">
      ${c.dialogueTitles.map((title,i)=>`<section class="essay-dialogue"><h2>${title}</h2>${c.essayItems.filter(e=>e.dialogue===i+1).map(e=>essayListItem(e,c)).join('')}</section>`).join('')}
      <div class="publication-endnote"><p>${c.essaysPartner}</p><p>${c.essaysNote}</p></div>
    </section>
    ${c.otherPublications?.length?`<section class="essay-list frame"><h2>${lang==='uk'?'Інші публікації':'Other publications'}</h2>${c.otherPublications.map(e=>essayListItem(e,c)).join('')}</section>`: ''}
    ${supportLine(c)}
    </main>`;
}
function essayReading(e,c){
  const article=essayEnglish[e.id];
  if(!article)return '';
  const escape=t=>t.replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
  const blocks=article.text.trim().split(/\n\s*\n/).map(b=>b.startsWith('## ')?`<h2>${escape(b.slice(3))}</h2>`:b.startsWith('> ')?`<blockquote><p>${b.split('\n').map(l=>escape(l.replace(/^> ?/,''))).join('<br>')}</p></blockquote>`:`<p>${escape(b)}</p>`).join('');
  const note=article.kind==='original'?'Author’s English text.':'Unofficial English translation prepared by UCPN. This translation has not been reviewed or approved by the author.';
  const extra=article.kind==='draft'?' Based on the supplied editorial draft; to be checked against the published version.':article.kind==='forthcoming'?' Preview of an unpublished manuscript.':'';
  return `<section class="essay-reading frame" aria-label="Full essay in English"><div class="reading-column"><div class="reading-label">${article.kind==='original'?'Original text':'English translation'}</div><p class="reading-note">${note}${extra}</p><div class="essay-text">${blocks}</div>${e.url?`<p class="reading-source">First published in Ukrainian by Ukrainska Pravda. ${link(e.url,'Read the original publication','text-link')}</p>`:'<p class="reading-source">Publication forthcoming.</p>'}</div></section>`;
}
function essayPage(t,c,e){
  const peer=c.essayItems.find(x=>x.dialogue===e.dialogue&&x.id!==e.id), theme=c.dialogueTitles[e.dialogue-1]||'';
  return `<main class="inner-page essay-detail" id="main-content">
    <section class="essay-heading frame"><div class="back-link">${link(href('publications/'),c.backEssays,'text-link')}</div>
      <div class="detail-meta"><span class="accent">${c.seriesLabel} / ${c.essayLabel}</span><span>${e.date||e.expected}</span></div>
      <div class="detail-artist">${e.author}</div><h1>${e.title}</h1>
      <div class="essay-lead"><p>${e.summary}</p>${e.published?'':`<span class="page-type accent">${c.forthcoming}</span>`}</div>
    </section>
    <section class="essay-context frame"><div><div class="page-type accent">${theme}</div><h2>${c.essayContextTitle}</h2></div><div class="prose"><p>${e.detail}</p>${peer?`<p><strong>${c.withDialogue}:</strong> ${link(essayPath(peer.id),peer.author,'text-link')}</p>`:''}</div></section>
    ${lang==='en'?essayReading(e,c):e.html?`<section class="essay-reading frame"><div class="reading-column essay-text">${e.html}</div></section>`:''}
    ${e.url&&(lang==='uk'||!essayEnglish[e.id])?`<div class="essay-original frame">${link(e.url,c.readPublished,'accent-button')}</div>`:''}
    <section class="essay-context frame"><div><h2>${c.seriesLabel}</h2></div><div class="prose"><p>${c.essaysIntro}</p><p>${c.essaysPartner}</p>${link(href('publications/'),t.seeEssays,'text-link')}</div></section>
    ${supportLine(c)}
    </main>`;
}
const coreTeam={
  en:[
    {name:"Hnat Zabrodskyy",role:"Founder",photo:"team-hnat.jpg",bio:"Lawyer and cultural manager. Founder of UCPN. Focuses on organisational development, building horizontal networks, implementing long-term programmes, and securing funding."},
    {name:"Yevhen Hrytsai",role:"Project coordinator",photo:"team-yevhen.jpg"},
    {name:"Maksym Hamulets",role:"Legal officer, special projects manager",photo:"team-maksym.jpg"}
  ],
  uk:[
    {name:"Гнат Забродський",role:"Засновник",photo:"team-hnat.jpg",bio:"Юрист і культурний менеджер. Засновник UCPN. Працює над розвитком організації та горизонтальним мережуванням, реалізацією системних програм та залученням фінансування."},
    {name:"Євген Грицай",role:"Проєктний координатор",photo:"team-yevhen.jpg"},
    {name:"Максим Гамулець",role:"Юрист, менеджер спеціальних проєктів",photo:"team-maksym.jpg"}
  ]
};
function teamSection(){
  const title=lang==='en'?'Core team':'Основна команда';
  return `<section class="team-section frame" aria-labelledby="team-heading"><h2 id="team-heading">${title}</h2><div class="team-grid">${coreTeam[lang].map(member=>`<article class="team-member"><figure class="team-portrait">${img(member.photo,member.name)}</figure><div class="team-caption"><h3>${member.name}</h3><p class="team-role">${member.role}</p>${member.bio?`<p class="team-bio">${member.bio}</p>`:''}</div></article>`).join('')}</div></section>`;
}
function keyPartner(){
  const uk=lang==='uk';
  return `<section class="key-partner frame" aria-labelledby="partner-heading"><div class="key-partner-panel"><div class="partner-copy"><p class="page-type accent">${uk?'Ключовий партнер':'Key partner'}</p><h2 id="partner-heading">Performing Arts Fund NL</h2><p>${uk?'Підтримка Фонду стала основою для запуску UCPN та реалізації нашої пілотної програми у 2026 році.':'The Fund’s support laid the foundation for the launch of UCPN and the delivery of our pilot programme in 2026.'}</p><a class="text-link" href="https://fondspodiumkunsten.nl/en/" target="_blank" rel="noopener">${uk?'Сайт Фонду':'Visit the Fund’s website'}</a></div><a class="partner-brand" href="https://fondspodiumkunsten.nl/en/" target="_blank" rel="noopener" aria-label="Performing Arts Fund NL"><img src="assets/fonds.svg" alt="Performing Arts Fund NL" loading="lazy" decoding="async"></a></div><div class="project-support"><div><p class="page-type">${uk?'Грантова підтримка проєктів':'Project grant support'}</p><h3>${uk?'Фундація Множина':'Mnozhyna Foundation'}</h3><p>${uk?'Підтримка проєкту «Мистецьке злагодження».':'Support for the Arts in Harmony project.'}</p><a class="text-link" href="https://mnozhyna.foundation/" target="_blank" rel="noopener">${uk?'Сайт Фундації':'Visit the Foundation’s website'}</a></div><a class="project-support-logo" href="https://mnozhyna.foundation/" target="_blank" rel="noopener" aria-label="Mnozhyna Foundation"><img src="assets/mnozhyna.png" alt="${uk?'Фундація Множина':'Mnozhyna Foundation'}" loading="lazy" decoding="async"></a></div></section>`;
}
function aboutPage(t,c){
  return `<main class="inner-page about-page" id="main-content">
      <section class="about-heading frame"><div class="page-type accent">${c.aboutLabel}</div><div class="about-hero-grid"><h1>${c.aboutHeadline}</h1><div><p>${c.aboutLead}</p></div></div></section>
      <section class="about-mission frame"><h2>${t.network}</h2><div class="prose"><p>${c.aboutText}</p><p>${c.aboutText2}</p></div></section>
      <figure class="about-image frame">${img('maria-walk-1.jpeg',c.imageLabel)}<figcaption>${t.artist} · ${t.title}, 2026</figcaption></figure>
      <section class="focus-section frame"><h2>${c.focusTitle}</h2><div class="focus-list">${c.focus.map(([heading,description])=>`<div class="focus-row"><h3>${heading}</h3><p>${description}</p></div>`).join('')}</div></section>
      <section class="about-practice frame"><h2>${c.practiceTitle}</h2><div><p>${c.practiceText}</p><div class="practice-links">${link(href('collaborations'),collaborations[lang].label,'text-link')}${link(href('contact/'),t.contact,'text-link')}</div></div></section>
      <section class="about-pilot frame"><div><h2>${c.pilotTitle}</h2><p>${c.pilotText}</p>${link(href('programme/'),c.exploreProgramme,'text-link')}</div>${img('kinder-detail-1.jpeg',c.imageLabel)}</section>
      ${c.aboutExtra?`<section class="about-mission frame"><div class="prose">${c.aboutExtra}</div></section>`:''}
      ${teamSection()}
      ${keyPartner()}
    </main>`;
}
function contactPage(t,c){
  const email=c.externalContact;
  return `<main class="inner-page contact-page" id="main-content"><section class="contact-hero frame"><div class="page-type accent">${t.contact}</div><h1>${c.contactTitle}</h1><div class="contact-grid"><p class="contact-lead">${c.contactIntro}</p><div><p>${c.contactBody}</p>${link('mailto:'+email,c.externalContact,'accent-button')}</div></div></section>
    <section class="contact-foot frame"><h2>${t.fullname}</h2><p>${c.contactAddress}</p></section></main>`;
}
function currentPage(t,c){
  switch(page){
    case 'home': return B(t);
    case 'programme': return programmePage(t,c);
    case 'publications': return publicationsPage(t,c);
    case 'collaborations': return collaborationsPage(t,c);
    case 'arts-in-harmony': return artsInHarmonyPage(t,c);
    case 'about': return aboutPage(t,c);
    case 'contact': return contactPage(t,c);
    default: {
      if(page.startsWith('project-')){const p=c.projectItems.find(x=>'project-'+x.id===page);if(p) return projectPage(t,c,p);}
      if(page.startsWith('essay-')){const e=c.essayItems.find(x=>'essay-'+x.id===page);if(e)return essayPage(t,c,e);const other=c.otherPublications.find(x=>'essay-'+x.id===page);if(other)return genericPublication(t,c,other);}
      return B(t);
    }
  }
}

function eventGallery(gallery,c){
 if(!gallery?.length)return '';
 return `<section class="photo-section frame"><div class="section-head"><h2>${c.photoDocumentation}</h2></div><div class="photo-grid">${gallery.map(g=>`<figure>${img(g.image,g.alt?.[lang]||c.imageLabel)}</figure>`).join('')}</div></section>`;
}
function eventDetails(p,c){
 const e=p.source,uk=lang==='uk', future=e.start&&e.start>=new Date().toISOString().slice(0,10);
 const details=[[uk?'Місце':'Location',e.location],[uk?'Адреса':'Address',e.address],[uk?'Час':'Time',e.time],[uk?'Доступність':'Accessibility',e.accessibility],[uk?'Як дістатися':'Directions',e.directions]].filter(x=>x[1]);
 const actions=[future&&e.registrationUrl?link(e.registrationUrl,uk?'Зареєструватися':'Register','accent-button'):'',future&&e.start?link(pagePath('project-'+p.id)+'event.ics',uk?'Додати в календар':'Add to calendar','text-link'):'',e.mapUrl&&!e.urban?link(e.mapUrl,uk?'Мапа':'Map','text-link'):'',e.zip?link(runtime.base+e.zip.url,uk?'Завантажити фото':'Download photos','text-link'):'',e.videoUrl?link(e.videoUrl,uk?'Дивитися відео':'Watch video','text-link'):''].filter(Boolean);
 if(!details.length&&!actions.length&&!e.resultsHtml&&!e.schedule?.length)return '';
 return `<section class="project-reading frame"><div><h2>${uk?'Інформація про подію':'Event details'}</h2></div><div class="prose">${details.map(([k,v])=>`<p><strong>${k}:</strong> ${runtime.clean(v)}</p>`).join('')}${(e.schedule||[]).map(s=>`<p><strong>${runtime.clean(s.time)} ${runtime.clean(s.title)}</strong> ${runtime.clean(s.description)}</p>`).join('')}${e.resultsHtml||''}${actions.join(' ')}</div></section>`;
}
function genericPublication(t,c,e){
 return `<main class="inner-page essay-detail" id="main-content"><section class="essay-heading frame"><div class="back-link">${link(href('publications/'),c.backEssays,'text-link')}</div><div class="detail-meta"><span>${runtime.clean(e.date||e.expected)}</span></div><div class="detail-artist">${runtime.clean(e.author)}</div><h1>${runtime.clean(e.title)}</h1><div class="essay-lead"><p>${runtime.clean(e.summary)}</p></div></section>${e.source.image?`<figure class="detail-hero frame">${img(e.source.image,e.source.imageAlt||e.title)}</figure>`:''}<section class="essay-reading frame"><div class="reading-column essay-text">${e.html||''}${e.source.pdf?link(runtime.base+e.source.pdf,'PDF','text-link'):''}${e.url?link(e.url,lang==='uk'?'Читати':'Read','accent-button'):''}</div></section>${eventGallery(e.source.gallery,c)}${supportLine(c)}</main>`;
}
