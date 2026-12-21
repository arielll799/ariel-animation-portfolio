(() => {
  'use strict';
  const cfg = window.PORTFOLIO;
  const $ = id => document.getElementById(id);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const hover = matchMedia('(hover: hover)');
  const NS = 'http://www.w3.org/2000/svg';
  const categories = ['3d', 'pixel', '2d'];
  const styles = ['realistic', 'stylized'];
  const kinds = ['collab', 'concept', 'studies', 'stills'];
  const subfilters = { '3d': styles, '2d': kinds };
  const subfilterField = { '3d': 'style', '2d': 'kind' };
  const labels = {
    zh: { skip:'跳到内容', home:'首页', work:'作品', open:'游戏动画作品集', claim:'赋予角色以灵魂，捕捉运动的纯粹张力。', claimStart:'赋予角色以', claimMark:'灵魂', claimEnd:'，捕捉运动的纯粹张力。', reel:'作品集短片', scroll:'向下滚动', selected:'精选作品', allWork:'查看全部作品', allTitle:'全部作品', disciplineLabel:'02 // 作品与实习', statement:'03 // 创作宣言', experience:'实习经历', timeline:'实习履历', move:'一起让画面动起来', '2d':'二维动画', '3d':'3D 角色动画', pixel:'像素动画', realistic:'写实', stylized:'二次元', all:'全部', menu:'菜单', closeMenu:'关闭菜单', nav:'主导航', play:'播放', pause:'暂停', seek:'播放进度', speed:'播放速度', mute:'静音', unmute:'取消静音', full:'全屏', close:'关闭', noAdmin:'这是独立展示版。可在网站源码中修改内容。', failed:'暂时无法播放此短片。请检查视频和网页是否放在同一套目录中。', coming:'作品整理中', hold2d:'二维动画作品暂未上传。', back:'返回作品', fullWork:'播放完整作品', projectFailed:'视频未能加载。你也可以尝试直接打开 MP4。', openVideo:'打开 MP4', chart:'作品分类', subChart:'3D 作品风格', ticker:['2D ANIMATION','作画','3D CHARACTER','角色动画','PIXEL ART','像素动画'] },
    en: { skip:'Skip to content', home:'HOME', work:'WORK', open:'GAME ANIMATION PORTFOLIO', claim:'Giving characters a soul, capturing the pure energy of motion.', claimStart:'Giving characters a ', claimMark:'soul', claimEnd:', capturing the pure energy of motion.', reel:'SHOWREEL', scroll:'SCROLL DOWN', selected:'SELECTED WORK', allWork:'VIEW ALL WORK', allTitle:'ALL WORK', disciplineLabel:'02 // WORK & INTERNSHIPS', statement:'03 // ARTIST STATEMENT', experience:'INTERNSHIPS', timeline:'Internship timeline', move:'Let’s bring frames to life', '2d':'2D ANIMATION', '3d':'3D CHARACTER ANIMATION', pixel:'PIXEL ANIMATION', realistic:'REALISTIC', stylized:'STYLIZED', all:'ALL', menu:'Menu', closeMenu:'Close menu', nav:'Main navigation', play:'Play', pause:'Pause', seek:'Playback position', speed:'Playback speed', mute:'Mute', unmute:'Unmute', full:'Full screen', close:'Close', noAdmin:'This standalone edition is maintained in the website source files.', failed:'The reel could not play. Check that the video is included with the site files.', coming:'WORK IN PROGRESS', hold2d:'2D animation work has not been added yet.', back:'BACK TO WORK', fullWork:'PLAY FULL REEL', projectFailed:'The video could not load. Try opening the MP4 directly.', openVideo:'OPEN MP4', chart:'Work categories', subChart:'3D styles', ticker:['2D ANIMATION','KEY DRAWING','3D CHARACTER','CHARACTER MOTION','PIXEL ART','SPRITE ANIMATION'] }
  };
  Object.assign(labels.zh,{internProjects:'实习项目展示',internPixelTab:'像素项目',intern3dTab:'3D 项目',pixelStart:'点击皇冠，展开项目',pixelOverview:'项目风格概览',pixelCore:'2D 像素 · 竖版塔防 + SLG',pixelMagic:'轻魔法',pixelAvalon:'阿瓦隆',pixelMedieval:'中世纪',internReplay:'重播动效',next3d:'下一页：3D 项目',intern3d:'3D 实习项目',internCover:'项目封面',internNav:'选择实习项目',internArrows:'实习项目翻页',internPrev:'上一页',internNext:'下一页',intern3dAlt:'3D 实习项目封面，多位角色与战场场景'});
  Object.assign(labels.en,{internProjects:'INTERNSHIP PROJECTS',internPixelTab:'PIXEL PROJECT',intern3dTab:'3D PROJECT',pixelStart:'Select the crown to reveal the project',pixelOverview:'Art Direction',pixelCore:'2D Pixel Art · Vertical Tower Defense + SLG',pixelMagic:'Low Fantasy',pixelAvalon:'Avalon',pixelMedieval:'Medieval',internReplay:'Replay reveal',next3d:'Next: 3D Project',intern3d:'3D Internship Project',internCover:'Project Cover',internNav:'Choose an internship project',internArrows:'Internship project navigation',internPrev:'Previous project',internNext:'Next project',intern3dAlt:'3D internship project cover featuring characters and a battlefield'});
  Object.assign(labels.zh,{collab:'联合创作',concept:'概念短片',studies:'动画练习',threeBlocks:'联合创作 / 概念短片 / 动画练习',collection:'3 段练习',theme:'主旨内核',art:'美术风格',team:'小组成员',contribution:'我的分工 · 李若瑶',advisor:'指导老师',author:'概念设计',coverAndDesign:'封面与人物设定',atmosphere:'概念氛围图',openImage:'查看大图',closeImage:'关闭大图',prevImage:'上一张',nextImage:'下一张',playClip:'播放练习'});
  Object.assign(labels.en,{collab:'COLLABORATIVE SHORT',concept:'CONCEPT SHORT',studies:'ANIMATION STUDIES',threeBlocks:'COLLABORATION / CONCEPT SHORT / STUDIES',collection:'3 CLIPS',theme:'Story & Theme',art:'Art Direction',team:'Team',contribution:'My contribution · Li Ruoyao',advisor:'Advisor',author:'Concept Design',coverAndDesign:'Cover & Character Design',atmosphere:'Mood Studies',openImage:'View artwork',closeImage:'Close artwork',prevImage:'Previous image',nextImage:'Next image',playClip:'Play study'});
  Object.assign(labels.zh,{profileTitle:'个人信息与联系',school:'院校 / 专业',graduation:'预计毕业',location:'现居',email:'邮箱',phone:'电话',twoChart:'二维动画子分类'});
  Object.assign(labels.en,{profileTitle:'PROFILE & CONTACT',school:'Education',graduation:'Expected graduation',location:'Based in',email:'Email',phone:'Phone',twoChart:'2D animation subcategories'});
  Object.assign(labels.zh,{stills:'静帧作品',stillOpen:'浏览静帧作品',reelHeading:'作品预览',reelExplore:'向下滚动查看更多作品'});
  Object.assign(labels.en,{stills:'STILL ARTWORK',stillOpen:'Browse still artwork',reelHeading:'WORK PREVIEW',reelExplore:'SCROLL FOR MORE WORK'});
  let lang='zh';
  try { if(localStorage.getItem('portfolio-lang')==='en')lang='en'; } catch (_) {}
  const t=key=>labels[lang][key]||key;
  const l=pair=>pair[lang]||pair.zh;
  function el(tag,cls,text){const node=document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node;}
  function svg(name,cls=''){const node=document.createElementNS(NS,'svg'),use=document.createElementNS(NS,'use');node.setAttribute('class',`icon ${cls}`);node.setAttribute('viewBox','0 0 24 24');node.setAttribute('aria-hidden','true');use.setAttribute('href',`#i-${name}`);node.append(use);return node;}
  function setIcon(button,key){button.querySelector('use').setAttribute('href',`#i-${key}`);}
  const notice=$('notice');
  function info(title,body){$('notice-title').textContent=title;$('notice-body').textContent=body;if(!notice.open)notice.showModal();}
  notice.querySelector('[data-dismiss]').addEventListener('click',()=>notice.close());
  notice.addEventListener('click',e=>{if(e.target===notice)notice.close();});
  const menuButton=$('menu-button'),menu=$('site-menu');
  function menuState(open){menu.hidden=!open;menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',t(open?'closeMenu':'menu'));setIcon(menuButton,open?'x':'menu');}
  menuButton.addEventListener('click',()=>menuState(menu.hidden));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){menuState(false);menuButton.focus();}});
  document.addEventListener('click',e=>{if(!e.target.closest('#header'))menuState(false);});
  document.querySelectorAll('[data-admin]').forEach(b=>b.addEventListener('click',()=>{menuState(false);info('ADMIN',t('noAdmin'));}));
  const workURL=(key='all',sub='')=>`#work${key==='all'?'':`/${key}`}${sub?`/${sub}`:''}`;
  function tagText(p){return p.style?`${t(p.category)} / ${t(p.style)}`:p.kind?`${t(p.category)} / ${t(p.kind)}`:t(p.category);}
  function makeCard(p,i){
    const card=el('a','project-card real-card');card.href=`#project/${encodeURIComponent(p.id)}`;card.dataset.work=p.id;
    const visual=el('img','work-cover');visual.src=p.cover;visual.alt='';visual.loading='lazy';visual.decoding='async';visual.width=1280;visual.height=720;card.append(visual);
    if(p.preview){
      const preview=el('video','card-preview');preview.muted=true;preview.defaultMuted=true;preview.loop=true;preview.playsInline=true;preview.preload='none';preview.disablePictureInPicture=true;preview.setAttribute('aria-hidden','true');
      function start(){if(reduced.matches)return;if(!preview.getAttribute('src'))preview.src=p.preview;preview.play().catch(()=>{});}
      function stop(){if(!card.matches(':hover,:focus-visible')||!hover.matches)preview.pause();}
      preview.addEventListener('playing',()=>card.classList.add('is-previewing'));preview.addEventListener('pause',()=>card.classList.remove('is-previewing'));
      card.addEventListener('pointerenter',e=>{if(hover.matches&&e.pointerType!=='touch')start();});card.addEventListener('pointerleave',()=>setTimeout(stop,0));
      card.addEventListener('focus',()=>{if(card.matches(':focus-visible'))start();});card.addEventListener('blur',()=>setTimeout(stop,0));card.append(preview);
    }
    const tag=el('span','card-tag mono');tag.append(el('b','',String(i+1).padStart(2,'0')),document.createTextNode(tagText(p)));card.append(tag);
    const caption=el('div','card-caption'),text=el('div');const meta=p.kind==='studies'?t('collection'):`${p.kind==='collab'?'FILM':p.kind==='concept'?'TEASER':'SHOWREEL'} // ${p.duration||cfg.year}`;text.append(el('small','mono',meta),el('h3','',l(p.title)));
    const arrow=el('span','card-arrow');arrow.setAttribute('aria-hidden','true');arrow.append(svg('up','rest-arrow'),svg('right','hover-arrow'));caption.append(text,arrow);card.append(caption);return card;
  }
  const magneticPointer=matchMedia('(any-hover: hover) and (any-pointer: fine)');
  function filterLink(href,label,active){
    const a=el('a','filter-link'),face=el('span','filter-face',label);
    a.href=href;a.append(face);if(active)a.setAttribute('aria-current','page');
    const reset=()=>{face.style.removeProperty('--magnet-x');face.style.removeProperty('--magnet-y');};
    a.addEventListener('pointermove',e=>{
      if(e.pointerType!=='mouse'||!magneticPointer.matches||reduced.matches)return;
      const box=a.getBoundingClientRect();
      const offset=(cursor,origin,size,factor,cap)=>Math.max(-cap,Math.min(cap,(cursor-origin-size*.5)*factor));
      face.style.setProperty('--magnet-x',`${offset(e.clientX,box.left,box.width,.16,6).toFixed(2)}px`);
      face.style.setProperty('--magnet-y',`${offset(e.clientY,box.top,box.height,.20,4).toFixed(2)}px`);
    },{passive:true});
    ['pointerleave','pointercancel','blur'].forEach(event=>a.addEventListener(event,reset));
    return a;
  }
  function updateArchive(filter,selection){
    const filters=$('filters'),archive=$('archive');
    const focused=filters.contains(document.activeElement)?document.activeElement.getAttribute('href'):null;
    filters.setAttribute('aria-label',t('chart'));archive.classList.toggle('two-index',filter==='2d');$('work-title').textContent=t(filter==='2d'?'2d':'allTitle');
    const primary=el('div','filter-row');primary.append(...['all',...categories].map(cat=>filterLink(workURL(cat),t(cat),filter===cat)));
    const rows=[primary];
    if(subfilters[filter]){
      const sub=el('div','filter-row filter-sub');sub.setAttribute('role','group');sub.setAttribute('aria-label',t(filter==='3d'?'subChart':'twoChart'));
      const options=filter==='3d'?['',...styles]:kinds;
      sub.append(el('span','filter-index mono',`${filter.toUpperCase()} //`),...options.map(key=>filterLink(workURL(filter,key),t(key||'all'),selection===key)));rows.push(sub);
    }
    filters.replaceChildren(...rows);
    if(focused){const match=Array.from(filters.querySelectorAll('a')).find(a=>a.getAttribute('href')===focused);if(match)match.focus({preventScroll:true});}
    if(selection==='stills'){
      archive.classList.remove('two-index');
      archive.replaceChildren(makeStillFolio());scheduleStillColor();return;
    }
    const works=cfg.projects.map((p,i)=>[p,i]).filter(([p])=>(filter==='all'||p.category===filter)&&(!selection||p[subfilterField[filter]]===selection));
    if(!works.length){const empty=el('div','work-empty');empty.append(el('div','eyebrow mono',`INDEX // ${filter.toUpperCase()}`),el('h2','',t('coming')),el('p','',t('hold2d')));archive.replaceChildren(empty);return;}
    if(filter==='3d'){
      archive.replaceChildren(...styles.filter(key=>!selection||key===selection).map(key=>{
        const section=el('section','work-group');const head=el('div','work-group-head');head.append(el('span','eyebrow mono',`3D // 0${styles.indexOf(key)+1}`),el('h2','',t(key)));const group=el('div','project-list');group.append(...works.filter(([p])=>p.style===key).map(([p,index])=>makeCard(p,index)));section.append(head,group);return section;
      }));
    }else if(filter==='2d'){
      archive.replaceChildren(...works.map(([p,i])=>{
        const block=el('section','two-index-entry');const head=el('div','two-index-meta');head.append(el('span','eyebrow mono',`2D // ${String(kinds.indexOf(p.kind)+1).padStart(2,'0')}`),el('h2','',t(p.kind)),el('p','',l(p.blurb)));block.append(head,makeCard(p,i));return block;
      }));
      if(!selection&&cfg.stillFolio)archive.append(makeStillIndex());
    }else archive.replaceChildren(...works.map(([p,i])=>makeCard(p,i)));
  }
  function makeTicker(){const group=el('div','ticker-group');t('ticker').forEach(name=>group.append(el('span','',name),el('b','','×')));$('ticker-track').replaceChildren(group,group.cloneNode(true));}
  function makeDisciplines(){
    const entries=[
      ['3d',workURL('3d'),`${t('realistic')} / ${t('stylized')}`],
      ['pixel',workURL('pixel')],
      ['2d',workURL('2d'),cfg.projects.some(p=>p.category==='2d')?kinds.map(t).join(' / '):t('coming')],
      ['experience','#internships',`${t('internProjects')} / ${t('timeline')}`]
    ];
    $('disciplines').replaceChildren(...entries.map(([key,href,note],i)=>{
      const a=el('a',key==='experience'?'discipline-row internship-row':'discipline-row');a.href=href;
      const row=el('span','wrap discipline-body'),text=el('span','discipline-text');text.append(el('strong','',t(key)));
      if(note)text.append(el('span','discipline-note mono',note));
      row.append(el('small','mono',String(i+1).padStart(2,'0')),text,svg('up'));a.append(row);return a;
    }));
  }
  function makeSocials(){const items=Object.entries(cfg.socials).filter(([,href])=>/^(https?:\/\/|mailto:)/i.test(href)).map(([name,href])=>{const a=el('a','',name);a.href=href;if(/^https?:/i.test(href)){a.target='_blank';a.rel='noopener noreferrer';}a.append(svg('up'));return a;});$('socials').hidden=!items.length;$('socials').replaceChildren(...items);}
  const intern=$('intern-showcase'), internStage=$('intern-stage'), pixel=$('intern-pixel'), scene3d=$('intern-3d');
  const pixelStart=$('pixel-start'), pixelCopy=$('pixel-project-copy'), pixelReplay=$('pixel-replay');
  const internTabs=$('intern-tabs'), internPrev=$('intern-prev'), internNext=$('intern-next');
  let internPage=0;
  function revealPixel(open,manageFocus){
    pixel.classList.toggle('is-revealed',open);pixelStart.setAttribute('aria-expanded',String(open));
    pixelStart.tabIndex=open?-1:0;pixelStart.toggleAttribute('inert',open);pixelCopy.toggleAttribute('inert',!open);
    if(manageFocus)(open?$('pixel-project-title'):pixelStart).focus({preventScroll:true});
  }
  $('pixel-project-title').tabIndex=-1;
  function internStatus(){ $('intern-status').textContent=internPage===0?`01 / 02 · ${t('internPixelTab')}`:`02 / 02 · ${t('intern3dTab')}`; }
  function goIntern(i, moveFocus=false){
    if(i===internPage||i<0||i>1)return;
    internStage.dataset.direction=i>internPage?'next':'prev';internPage=i;
    pixel.hidden=i!==0;scene3d.hidden=i!==1;
    $('intern-count').textContent=i===0?'01 / 02':'02 / 02';
    internTabs.querySelectorAll('button').forEach((tab,idx)=>{if(i===idx)tab.setAttribute('aria-current','true');else tab.removeAttribute('aria-current');});
    internPrev.disabled=i===0;internNext.disabled=i===1;internStatus();
    if(moveFocus)internTabs.querySelector(`[data-intern-page="${i}"]`).focus({preventScroll:true});
  }
  function setupIntern(){
    const {pixel:p,threeD}=cfg.internshipShowcase;
    pixel.style.setProperty('--pixel-art',`url("${p.art}")`);
    [['pixel-logo',p.logo],['pixel-hero',p.hero],['pixel-crown',p.crown],['pixel-crown-end',p.crown],['intern-3d-cover',threeD.cover]].forEach(([id,url])=>{$(id).src=url;});
    $('pixel-logo').alt=p.title;
    pixelStart.addEventListener('click',()=>revealPixel(true,true));pixelReplay.addEventListener('click',()=>revealPixel(false,true));
    intern.querySelectorAll('[data-intern-page]').forEach(b=>b.addEventListener('click',()=>goIntern(Number(b.dataset.internPage),true)));
    internPrev.addEventListener('click',()=>goIntern(internPage-1,true));internNext.addEventListener('click',()=>goIntern(internPage+1,true));
    intern.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();goIntern(internPage+(e.key==='ArrowRight'?1:-1),true);}});
    let touch=null;
    internStage.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&!e.target.closest('button'))touch={id:e.pointerId,x:e.clientX,y:e.clientY};});
    internStage.addEventListener('pointerup',e=>{if(!touch||e.pointerId!==touch.id)return;const dx=e.clientX-touch.x,dy=e.clientY-touch.y;touch=null;if(Math.abs(dx)>48&&Math.abs(dx)>1.45*Math.abs(dy))goIntern(internPage+(dx<0?1:-1));});
    internStage.addEventListener('pointercancel',()=>{touch=null;});
  }
  setupIntern();
  function makeProfile(){
    $('profile-intro').replaceChildren(...l(cfg.intro).map(paragraph=>el('p','',paragraph)));
    const {school,graduation,location,email,phone}=cfg.profile;
    const fields=[['school',l(school)],['graduation',l(graduation)],['location',l(location)],['email',email,`mailto:${email}`],['phone',phone,`tel:${phone.replace(/[^+\d]/g,'')}`]];
    $('profile-facts').replaceChildren(...fields.map(([key,text,href])=>{
      const field=el('div',`profile-field profile-${key}`),value=el('dd');
      if(href){const link=el('a','profile-link',text);link.href=href;value.append(link,svg('up'));}
      else value.textContent=text;
      field.append(el('dt','mono',t(key)),value);return field;
    }));
  }
  function makeExperience(){
    internTabs.setAttribute('aria-label',t('internNav'));$('intern-arrows').setAttribute('aria-label',t('internArrows'));
    internPrev.setAttribute('aria-label',t('internPrev'));internNext.setAttribute('aria-label',t('internNext'));
    $('intern-3d-cover').alt=t('intern3dAlt');internStatus();
    $('experience-list').replaceChildren(...cfg.experience.map((job,i)=>{
      const item=el('li','experience-item'),index=el('div','experience-index mono');index.append(el('span','experience-counter',String(i+1).padStart(2,'0')),el('span','experience-date',l(job.date)));
      const data=el('div','experience-content'),list=el('ul','experience-notes');list.append(...job.highlights.map(note=>el('li','',l(note))));
      data.append(el('h3','',l(job.company)),el('p','experience-role',l(job.role)),el('p','experience-scope',l(job.scope)),list);item.append(index,data);return item;
    }));
  }
  const video=$('reel-video'),seek=$('seek'),play=$('play'),mute=$('mute'),speed=$('speed'),full=$('fullscreen');
  video.src=cfg.showreel;video.poster=cfg.showreelPoster;mute.hidden=!cfg.showreelHasAudio;
  let resumeReel=true;
  function maybePlay(){if(!reduced.matches&&resumeReel&&!$('home').hidden)video.play().catch(()=>{});}
  function togglePlay(){if(video.paused){resumeReel=true;video.play().catch(()=>info('SHOWREEL',t('failed')));}else{resumeReel=false;video.pause();}}
  function sync(){const f=Math.max(0,Math.floor(video.currentTime*24)),pad=x=>String(x).padStart(2,'0');const progress=video.duration>0?video.currentTime/video.duration:0;$('timecode').textContent=`${pad(Math.floor(f/1440))}:${pad(Math.floor(f/24)%60)}:${pad(f%24)}`;seek.value=Math.round(progress*1000);seek.style.setProperty('--progress',`${progress*100}%`);}
  function controlLabels(){play.setAttribute('aria-label',t(video.paused?'play':'pause'));setIcon(play,video.paused?'play':'pause');mute.setAttribute('aria-label',t(video.muted?'unmute':'mute'));setIcon(mute,video.muted?'muted':'sound');seek.setAttribute('aria-label',t('seek'));speed.setAttribute('aria-label',t('speed'));full.setAttribute('aria-label',t('full'));video.setAttribute('aria-label',t('reel'));}
  play.addEventListener('click',togglePlay);video.addEventListener('click',togglePlay);mute.addEventListener('click',()=>{video.muted=!video.muted;controlLabels();});
  const rates=[1,1.25,1.5,2,.5,.75];let rate=0;
  speed.addEventListener('click',()=>{rate=(rate+1)%rates.length;video.playbackRate=rates[rate];speed.textContent=`${rates[rate]}x`;});
  seek.addEventListener('input',()=>{if(Number.isFinite(video.duration))video.currentTime=Number(seek.value)/1000*video.duration;sync();});
  full.addEventListener('click',()=>{if(document.fullscreenElement){document.exitFullscreen().catch(()=>{});}else if($('reel').requestFullscreen){$('reel').requestFullscreen().catch(()=>{if(video.webkitEnterFullscreen)video.webkitEnterFullscreen();});}else if(video.webkitEnterFullscreen)video.webkitEnterFullscreen();});
  ['timeupdate','loadedmetadata','seeked'].forEach(n=>video.addEventListener(n,sync));['play','pause','volumechange'].forEach(n=>video.addEventListener(n,controlLabels));
  const watched=new IntersectionObserver(([entry])=>{if(entry.isIntersecting)maybePlay();else if(!$('reel').matches(':fullscreen'))video.pause();},{threshold:.02});watched.observe($('reel'));
  const viewer=$('art-viewer'),viewerClose=$('art-close'),viewerPrev=$('art-prev'),viewerNext=$('art-next');
  let viewerItems=[],viewerIndex=0;
  function showArt(){
    const art=viewerItems[viewerIndex],image=$('art-image');image.src=art.src;image.alt=l(art.label);$('art-caption').textContent=l(art.label);$('art-count').textContent=`${viewerIndex+1} / ${viewerItems.length}`;
    viewerPrev.disabled=viewerIndex===0;viewerNext.disabled=viewerIndex===viewerItems.length-1;
    viewerClose.setAttribute('aria-label',t('closeImage'));viewerPrev.setAttribute('aria-label',t('prevImage'));viewerNext.setAttribute('aria-label',t('nextImage'));
  }
  function stepArt(delta){const next=viewerIndex+delta;if(next>=0&&next<viewerItems.length){viewerIndex=next;showArt();}}
  viewerClose.addEventListener('click',()=>viewer.close());viewerPrev.addEventListener('click',()=>stepArt(-1));viewerNext.addEventListener('click',()=>stepArt(1));
  viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close();});viewer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();stepArt(e.key==='ArrowLeft'?-1:1);}});
  function makeStillIndex(){
    const section=el('section','two-index-entry');
    const head=el('div','two-index-meta');
    head.append(el('span','eyebrow mono','2D // 04'),el('h2','',t('stills')),el('p','',l(cfg.stillFolio.blurb)));
    const link=el('a','still-index-link');link.href=workURL('2d','stills');
    const art=cfg.stillFolio.groups[0].items[0],image=el('img');image.src=art.src;image.alt='';image.width=art.width;image.height=art.height;image.loading='lazy';
    const label=el('span','mono',t('stillOpen'));label.append(svg('right'));link.append(image,label);section.append(head,link);return section;
  }
  let stillFrame=0;
  function syncStillColor(){
    stillFrame=0;
    const track=$('still-shift-track');
    if(!track||$('work').hidden||reduced.matches)return;
    const top=track.getBoundingClientRect().top, headerBottom=$('header').getBoundingClientRect().bottom;
    const viewport=Math.max(1,window.innerHeight-headerBottom);
    const start=headerBottom+Math.min(430,viewport*.62);
    const distance=Math.min(280,viewport*.38);
    const amount=Math.max(0,Math.min(1,(start-top)/distance));
    track.style.setProperty('--still-tint',String(amount*amount*(3-2*amount)));
  }
  function scheduleStillColor(){if(!stillFrame&&!reduced.matches&&!$('work').hidden&&$('still-shift-track'))stillFrame=requestAnimationFrame(syncStillColor);}
  window.addEventListener('scroll',scheduleStillColor,{passive:true});
  window.addEventListener('resize',scheduleStillColor,{passive:true});
  reduced.addEventListener?.('change',scheduleStillColor);
  function makeStillFolio(){
    const folio=el('section','still-folio');
    const lead=el('div','still-lead'),title=el('h2','',t('stills'));title.id='still-folio-title';folio.setAttribute('aria-labelledby',title.id);
    lead.append(el('span','eyebrow mono','2D // 04'),title,el('p','',l(cfg.stillFolio.blurb)));folio.append(lead);
    const artworks=cfg.stillFolio.groups.flatMap(group=>group.items);
    cfg.stillFolio.groups.forEach((group,i)=>{
      const section=el('section',`still-group still-theme-${group.theme}`),heading=el('div','still-group-head');
      heading.append(el('span','eyebrow mono',String(i+1).padStart(2,'0')),el('h3','',l(group.title)));section.append(heading);
      const grid=el('div','still-grid');
      group.items.forEach(art=>{
        const figure=el('figure',art.cutout?'still-figure still-cutout':'still-figure'),trigger=el('button','still-art');trigger.type='button';trigger.setAttribute('aria-label',`${t('openImage')}：${l(art.label)}`);
        const image=el('img');image.src=art.src;image.width=art.width;image.height=art.height;image.alt='';image.loading=art.red?'eager':'lazy';image.decoding='async';trigger.append(image);
        if(art.red){const tint=el('img','still-tint');tint.src=art.red;tint.alt='';tint.setAttribute('aria-hidden','true');trigger.append(tint);}
        trigger.append(svg('up','still-expand'));
        trigger.addEventListener('click',()=>{viewerItems=artworks;viewerIndex=artworks.indexOf(art);showArt();viewer.showModal();viewerClose.focus();});
        figure.append(trigger,el('figcaption','mono',l(art.label)));
        if(art.red){const track=el('div','still-shift-track');track.id='still-shift-track';track.append(figure);grid.append(track);}else grid.append(figure);
      });
      section.append(grid);folio.append(section);
    });
    return folio;
  }
  function makeGallery(group){
    const section=el('section','project-gallery');section.append(el('h2','',t(group.key)));const grid=el('div','art-grid');
    group.items.forEach((art,i)=>{
      const figure=el('figure',`art-tile${art.tall?' art-tall':''}${art.wide?' art-wide':''}`);const trigger=el('button','art-trigger');trigger.type='button';trigger.setAttribute('aria-label',`${t('openImage')}：${l(art.label)}`);
      const image=el('img');image.src=art.src;image.alt='';image.loading='lazy';image.decoding='async';trigger.append(image,svg('up'));
      trigger.addEventListener('click',()=>{viewerItems=group.items;viewerIndex=i;showArt();viewer.showModal();viewerClose.focus();});
      figure.append(trigger,el('figcaption','mono',l(art.label)));grid.append(figure);
    });section.append(grid);return section;
  }
  function supplemental(p){
    const details=el('div','two-details');
    if(p.credits){const list=el('dl','project-credits');for(const [k,v] of Object.entries(p.credits)){const cell=el('div',`credit-${k}`);cell.append(el('dt','mono',t(k)),el('dd','',l(v)));list.append(cell);}details.append(list);}
    if(p.theme||p.art){const context=el('div','project-context');for(const k of ['theme','art'])if(p[k]){const section=el('section','project-context-part');section.append(el('h2','',t(k)),el('p','',l(p[k])));context.append(section);}details.append(context);}
    if(p.galleries)details.append(...p.galleries.map(makeGallery));return details;
  }
  function workPlayer(p,isClip=false){
    const wrapper=el('div','project-player-unit'),frame=el('div','work-player');const media=el('video','project-detail-visual');if(!isClip)media.id='project-video';media.src=p.video;media.poster=p.cover;media.preload='none';media.playsInline=true;media.controls=true;media.setAttribute('aria-label',l(p.title));
    const launch=el('button','work-player-launch');launch.type='button';const text=el('span','',t(isClip?'playClip':'fullWork'));launch.append(svg('play'),text);
    const error=el('p','project-detail-caption');error.hidden=true;const direct=el('a','under-link',t('openVideo'));direct.href=p.video;direct.target='_blank';direct.rel='noopener noreferrer';error.append(document.createTextNode(t('projectFailed')+' '),direct);
    media.addEventListener('play',()=>{launch.hidden=true;$('project-body').querySelectorAll('video').forEach(v=>{if(v!==media)v.pause();});});media.addEventListener('error',()=>{launch.hidden=true;error.hidden=false;});
    launch.addEventListener('click',()=>{launch.hidden=true;media.play().catch(()=>{if(media.error)error.hidden=false;else launch.hidden=false;});media.focus({preventScroll:true});});
    frame.append(media,launch);wrapper.append(frame,error);
    return {wrapper,localize(){media.setAttribute('aria-label',l(p.title));text.textContent=t(isClip?'playClip':'fullWork');error.firstChild.textContent=t('projectFailed')+' ';direct.textContent=t('openVideo');}};
  }
  let current='home',projectId='',projectView=null;
  function stopProject(){ $('project-body').querySelectorAll('video').forEach(v=>v.pause());if(viewer.open)viewer.close(); }
  function projectDetails(p){
    $('project-back').href=workURL(p.category,p[subfilterField[p.category]]);$('project-back-label').textContent=t('back');
    if(projectView&&projectId===p.id){if(projectView.language!==lang)projectView.localize();return;}
    stopProject();
    const type=el('div','eyebrow mono',tagText(p));type.id='project-kicker';const title=el('h1','inner-title',l(p.title));title.id='project-title';
    const items=[type,title],updates=[];
    if(p.clips){
      const intro=el('p','project-intro',l(p.blurb)),list=el('div','study-list');items.push(intro,list);updates.push(()=>{intro.textContent=l(p.blurb);});
      p.clips.forEach((clip,i)=>{const section=el('section','study-item'),head=el('div','study-head');const label=el('h2','',l(clip.title));head.append(el('span','eyebrow mono',`STUDY // 0${i+1}`),label,el('span','mono',clip.duration));const player=workPlayer(clip,true);section.append(head,player.wrapper);list.append(section);updates.push(()=>{label.textContent=l(clip.title);player.localize();});});
    }else{const player=workPlayer(p);items.push(player.wrapper);updates.push(player.localize);}
    let extra=null;if(p.kind&&!p.clips){extra=supplemental(p);items.push(extra);}
    $('project-body').replaceChildren(...items);projectId=p.id;
    projectView={language:lang,localize(){this.language=lang;type.textContent=tagText(p);title.textContent=l(p.title);updates.forEach(fn=>fn());if(extra){const next=supplemental(p);extra.replaceWith(next);extra=next;}}};
  }
  function route(scroll=true,initial=false){
    const [base,arg,sub]=location.hash.slice(1).split('/'),found=cfg.projects.find(p=>encodeURIComponent(p.id)===arg);
    const internshipRoute=base==='internships'||base==='about'||base==='experience';
    const profileRoute=base==='profile'||(internshipRoute&&arg==='profile');
    const page=profileRoute?'profile':internshipRoute?'internships':base==='work'?'work':base==='project'&&found?'project':'home';
    if(page!==current){if(current==='project')stopProject();current=page;['home','work','internships','profile','project'].forEach(name=>{$(name).hidden=name!==page;});}
    if(page==='work'){const filter=categories.includes(arg)?arg:'all';updateArchive(filter,subfilters[filter]?.includes(sub)?sub:'');}
    if(page==='project')projectDetails(found);
    menu.querySelectorAll('a').forEach(a=>{if(a.getAttribute('href')===`#${page==='project'?'work':page}`)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
    if(!scroll)return;
    menuState(false);if(page!=='home')video.pause();
    const dest=page==='internships'?(arg==='timeline'?'internship-timeline-title':arg==='experience'||base==='experience'?'experience':null):['selected','portfolio-index','contact','main'].includes(base)?base:null;
    if(dest){const jump=()=>$(dest).scrollIntoView({behavior:initial||reduced.matches?'instant':'smooth'});requestAnimationFrame(jump);if(initial&&document.fonts)document.fonts.ready.then(jump);}else window.scrollTo({top:0,behavior:'instant'});
  }
  function render(){
    document.documentElement.lang=lang==='zh'?'zh-CN':'en';document.title=`${l(cfg.name)} · Animation Portfolio`;
    document.querySelectorAll('[data-t]').forEach(node=>{node.textContent=t(node.dataset.t);});
    document.querySelectorAll('[data-name]').forEach(node=>{node.textContent=l(cfg.name);});document.querySelectorAll('[data-role]').forEach(node=>{node.textContent=l(cfg.role);});
    document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
    menu.setAttribute('aria-label',t('nav'));menuButton.setAttribute('aria-label',t(menu.hidden?'menu':'closeMenu'));notice.querySelector('[data-dismiss]').setAttribute('aria-label',t('close'));
    $('featured').replaceChildren(...cfg.projects.map(makeCard));makeTicker();makeDisciplines();makeSocials();makeProfile();makeExperience();controlLabels();route(false);
  }
  document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{if(lang===b.dataset.lang)return;lang=b.dataset.lang;try{localStorage.setItem('portfolio-lang',lang);}catch(_){}render();}));
  function setupHomeMotion(){
    const home=$('home'),hero=$('home-hero'),statement=$('home-statement');
    let frame=0,last=0,heroNow=0,raysNow=0;
    const clamp=(value,min,max)=>Math.min(max,Math.max(min,value));
    function schedule(){if(!frame&&!reduced.matches&&!home.hidden)frame=requestAnimationFrame(update);}
    function update(now){
      frame=0;
      if(reduced.matches||home.hidden){last=0;return;}
      const height=window.innerHeight,heroBounds=hero.getBoundingClientRect(),raysBounds=statement.getBoundingClientRect();
      const heroTarget=clamp(-heroBounds.top,0,620),raysTarget=clamp((height*.5-raysBounds.top-raysBounds.height*.5)/Math.max(1,height),-.7,.7);
      const factor=1-Math.exp(-clamp(last?now-last:16,1,40)/78);
      const ease=(value,target,threshold)=>Math.abs(target-value)<=threshold?target:value+(target-value)*factor;
      heroNow=ease(heroNow,heroTarget,.15);raysNow=ease(raysNow,raysTarget,.0015);
      const compact=window.innerWidth<=600?.68:1;
      if(heroBounds.bottom>0){
        const depth=heroNow*compact;
        hero.style.setProperty('--dots-y',`${depth*.16}px`);
        hero.style.setProperty('--ambient-x',`${-depth*.075}px`);
        hero.style.setProperty('--ambient-y',`${depth*.29}px`);
        hero.style.setProperty('--ambient-scale',String(1+depth*.00015));
        hero.style.setProperty('--mark-x',`${depth*.045}px`);
        hero.style.setProperty('--mark-y',`${depth*.22}px`);
        hero.style.setProperty('--title-y',`${depth*.105}px`);
        hero.style.setProperty('--title-scale',String(1-depth*.000075));
      }
      if(raysBounds.bottom>0&&raysBounds.top<height){
        statement.style.setProperty('--rays-y',`${raysNow*56*compact}px`);
        statement.style.setProperty('--rays-angle',`${raysNow*5}deg`);
      }
      if((heroBounds.bottom>0&&heroNow!==heroTarget)||(raysBounds.bottom>0&&raysBounds.top<height&&raysNow!==raysTarget)){last=now;schedule();}else last=0;
    }
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule,{passive:true});
    window.addEventListener('hashchange',schedule);
    reduced.addEventListener?.('change',schedule);
    schedule();
  }
  window.addEventListener('hashchange',()=>route());
  document.querySelectorAll('#site-menu a,.brand').forEach(a=>a.addEventListener('click',()=>{menuState(false);if(location.hash===a.getAttribute('href'))route();}));
  render();route(true,true);setupHomeMotion();
})();
