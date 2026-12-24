const languages = {
en: {
  fullname:"Ukrainian Culture Professionals Network", programme:"Programme", publications:"Stories & Publications", about:"About", contact:"Contact",
  statement:"Culture grows through connections.", detail:"We build them between people, artistic practices and independent initiatives in Ukraine and beyond.",
  featured:"Featured project", city:"Kyiv, Ukraine", year:"2026", artist:"Maria Vasylenko", title:"Confessions to the City", type:"Performative urban intervention",
  summary:"Art meets an unexpected audience. Through a series of site-specific interventions across Kyiv, Maria Vasylenko opens a dialogue between artworks, everyday encounters and the city itself.",
  explore:"Explore the project map", programmeTitle:"Selected programme", allProgramme:"View full programme", editorial:"Essays in dialogue", essays:"Angels of History",
  essayDesc:"Essays bring Ukrainian and international voices into conversation about culture, memory and the experience of war.",
  seeEssays:"Explore the essay series", network:"A network for independent culture", aboutBody:"UCPN supports independent, grassroots and non-institutional cultural projects, and initiatives arising through horizontal collaboration between artists, curators and cultural organisations.", moreAbout:"More about UCPN",
  support:"UCPN is supported by Performing Arts Fund NL.", read:"Read more", source:"Project documentation",
  cards:[
    {name:"Albina Yaloza", title:"Linocut, Fears and Personal Talismans", date:"14 Nov 2026", type:"Participatory practice", image:"group.jpg", alt:"Participants in the Albina Yaloza workshop", link:"events/albina-yaloza-children/"},
    {name:"Albina Yaloza", title:"Linocut as a Practice of Memory and Reflection", date:"22 Oct 2026", type:"Participatory practice", image:"linocut-oct-trimmed.png", alt:"Participants working with linocut during the October workshop", link:"events/albina-yaloza/"},
    {name:"Kinder Album", title:"How Artists Encode Meaning in Images", date:"14 Oct 2026", type:"Participatory practice", image:"kinder-trimmed.jpg", alt:"Participants creating art together", link:"events/kinder-album/"}
  ]
},
uk: {
  fullname:"Мережа Українських Фахівців Культури", programme:"Програма", publications:"Історії та публікації", about:"Про нас", contact:"Контакти",
  statement:"Культура розвивається через зв’язки.", detail:"Ми створюємо їх між людьми, мистецькими практиками та незалежними ініціативами в Україні й за її межами.",
  featured:"Проєкт у фокусі", city:"Київ, Україна", year:"2026", artist:"Марія Василенко", title:"Зізнання місту", type:"Перформативна міська інтервенція",
  summary:"Мистецтво зустрічає випадкового глядача. Через серію інтервенцій у публічному просторі Києва Марія Василенко вибудовує діалог між мистецькими об’єктами, повсякденними зустрічами та самим містом.",
  explore:"Дивитися мапу проєкту", programmeTitle:"Вибрані події", allProgramme:"Уся програма", editorial:"Есеї в діалозі", essays:"Ангели історії",
  essayDesc:"Есеї поєднують українські та міжнародні голоси у розмові про культуру, пам’ять і досвід війни.",
  seeEssays:"Перейти до серії есеїв", network:"Мережа для незалежної культури", aboutBody:"UCPN підтримує самостійні, низові та неінституційні культурні проєкти, а також ініціативи, що виникають через горизонтальну співпрацю митців, кураторів та культурних організацій.", moreAbout:"Більше про UCPN",
  support:"Проєкт UCPN реалізується за підтримки Performing Arts Fund NL.", read:"Детальніше", source:"Документація проєкту",
  cards:[
    {name:"Альбіна Ялоза", title:"Лінорит, страхи та особисті талісмани", date:"14 лист 2026", type:"Партисипативна практика", image:"group.jpg", alt:"Учасники воркшопу Альбіни Ялози", link:"events/albina-yaloza-children/"},
    {name:"Альбіна Ялоза", title:"Лінорит як практика пам’яті та рефлексії", date:"22 жовт 2026", type:"Партисипативна практика", image:"linocut-oct-trimmed.png", alt:"Учасники працюють із ліноритом під час жовтневого воркшопу", link:"events/albina-yaloza/"},
    {name:"Kinder Album", title:"Як художники кодують сенс в образі", date:"14 жовт 2026", type:"Партисипативна практика", image:"kinder-trimmed.jpg", alt:"Учасники разом створюють мистецькі роботи", link:"events/kinder-album/"}
  ]
}};
const params=new URLSearchParams(location.search);
const variants=['b1','b2','b3','b4','b5'];
const requested=params.get('concept');
let lang=params.get('lang')==='uk'?'uk':'en', concept=['a','c',...variants].includes(requested)?requested:'b1';
let page=params.get('page')||'home', filter='all';
const allowedRoute=[...validPages,...projectIds.map(x=>'project-'+x),...essayIds.map(x=>'essay-'+x)];
if(!allowedRoute.includes(page))page='home';
let studyMode=page==='home'&&(params.get('study')==='1'||!!requested&&requested!=='b1'&&requested!=='b');
if(page!=='home')concept='b1';
const href=(p='')=>pagePath(internalRoute(p));
const map='https://oxd418-cell.github.io/vasylenko-map/';
const link=(url,label,cls='')=>`<a class="${cls}" href="${url}"${url.startsWith('https:')?' target="_blank" rel="noopener"':''}>${label}</a>`;
const title=(t)=>`<span>${t}</span>`;
function img(name,alt,cls=''){return `<img class="${cls}" src="assets/${name}" alt="${alt}" loading="lazy" decoding="async">`}
function header(t){
  const navItems=[['programme',t.programme],['publications',t.publications],['collaborations',collaborations[lang].label],['about',t.about],['contact',t.contact]];
  const active=page.startsWith('project-')?'programme':page.startsWith('essay-')?'publications':page==='arts-in-harmony'?'collaborations':page;
  return `<header class="site-header frame"><a class="brand" href="${href()}" aria-label="UCPN homepage"><img src="assets/ucpn-logo.svg" alt="UCPN" width="3240" height="1214"></a><div class="identity">${t.fullname}</div><nav aria-label="${lang==='uk'?'Основне меню':'Main navigation'}">${navItems.map(([key,label])=>`<a href="${href(key)}"${active===key?' aria-current="page"':''}>${label}</a>`).join('')}</nav><div class="languages" role="group" aria-label="Language"><a href="${pagePath(page,'uk')}" aria-current="${lang==='uk'?'true':'false'}">UA</a><span>/</span><a href="${pagePath(page,'en')}" aria-current="${lang==='en'?'true':'false'}">EN</a></div></header>`;
}
function card(c){return `<article class="event"><a href="${href(c.link)}">${img(c.image,c.alt,'event-image')}<div class="event-meta"><span>${c.type}</span><time>${c.date}</time></div><div class="artist">${c.name}</div><h3>${c.title}</h3></a></article>`}
function programmes(t){return `<section class="programme frame" id="programme"><div class="section-head"><h2>${t.programmeTitle}</h2>${link(href('programme/'),t.allProgramme,'text-link')}</div><div class="event-grid">${t.cards.map(card).join('')}</div></section>`}
function essays(t){return `<section class="essays frame"><div class="essay-image">${img(t.seriesImage||'prints.jpg',lang==='en'?'Black and white printed artworks':'Чорно-білі мистецькі відбитки')}</div><div class="essay-copy"><div class="kicker">${t.editorial}</div><h2>${t.essays}</h2><p>${t.essayDesc}</p>${link(href('publications/on-artistic-practice-and-community/'),t.seeEssays,'text-link')}</div></section>`}
function about(t){return `<section class="about frame"><h2>${t.network}</h2><div><p>${t.aboutBody}</p>${link(href('about/'),t.moreAbout,'text-link')}</div></section>`}
function footer(t){return `<footer class="footer frame"><div><a class="footer-logo" href="${href()}" aria-label="UCPN homepage"><img src="assets/ucpn-logo.svg" alt="UCPN" width="3240" height="1214"></a><p>${t.fullname}</p></div><div class="footer-links">${link(href('programme/'),t.programme)}${link(href('publications/'),t.publications)}${link(href('collaborations'),collaborations[lang].label)}${link(href('about/'),t.about)}${link(href('contact/'),t.contact)}</div><div class="funding"><a href="https://fondspodiumkunsten.nl/en/" target="_blank" rel="noopener"><img class="funding-logo" src="assets/fonds.svg" alt="Performing Arts Fund NL"></a><p>${t.support}</p></div></footer>`}
function featureInfo(t){return `<div class="feature-meta"><span>${t.type}</span><span>${t.city} · ${t.year}</span></div><p class="feature-artist">${t.artist}</p><h2>${t.title}</h2><p class="feature-summary">${t.summary}</p>${link(href('projects/'+(t.heroId||'confessions')),content[lang].work,'text-link')}`}
function B(t){
return `<main><section class="b-intro frame"><h1>${t.statement}</h1><div class="b-description"><p>${t.detail}</p>${link(href('about/'),t.about,'text-link')}</div></section><section class="b-feature"><a class="b-feature-visual" href="${href('projects/'+(t.heroId||'confessions'))}" aria-label="${t.title}">${img(t.heroImage||'rose-art.png',t.artist+', '+t.title)}<div class="b-credit">${t.artist} · ${t.year}</div></a><div class="b-feature-copy"><div class="kicker">${t.featured}</div>${featureInfo(t)}</div></section>${essays(t)}${programmes(t)}${about(t)}</main>`;
}
