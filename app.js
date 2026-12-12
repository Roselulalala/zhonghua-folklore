import {categories,regions,topics,seasons,prepare,filterEntries,pageNumbers,normalize,cleanURL} from './core.js';
import {icon,illustration} from './icons.js';

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const count=x=>x.toLocaleString('zh-CN');
const pageSize=12;
const reader=$('#reader');
const defaultState={query:'',category:'',scope:'all',region:'',number:'',batch:'',sort:'',edition:'',page:1,favorites:false};
const state={...defaultState};
const baseTitle=document.title;
const getLocal=(key,fallback)=>{try{return JSON.parse(localStorage.getItem('folklore-'+key))??fallback}catch{return fallback}};
const setLocal=(key,value)=>{try{localStorage.setItem('folklore-'+key,JSON.stringify(value))}catch{toast('浏览器无法写入，所选内容仅在本次访问中保留。')}};
const saved=getLocal('favorites',[]);
let fav=new Set(Array.isArray(saved)?saved:[]), layout=getLocal('layout','cards');
let data,entries=[],folk=[],catalog=[],idx,filtered=[],choice=-1,featured=0,priorFocus,openId,wasIndex=false;
let homeUrl='#home',lastScroll=0,trail=[];
function toast(text){
  const el=reader.open?$('#reader .toast'):$('#status');
  el.textContent=text;el.classList.add('visible');
  clearTimeout(el.timer);el.timer=setTimeout(()=>el.classList.remove('visible'),2400);
}
const pics=['城隍信俗','皮影戏','龙舟竞渡','风筝制作','青团','进香','木版年画','苏绣','狮舞','灯会','粽子','龙泉青瓷'];
const captions=[
  '城隍守护一方，庙中有祭典，街巷有巡游。','隔着一方亮幕，艺人用影偶和唱腔讲故事。','鼓点一响，桨手合力划动龙舟竞速。','竹篾扎骨，糊面彩绘，让燕子飞上春日的天空。',
  '江南春日的糯米团，常用艾草等染绿。','香客结伴赴庙，沿途各有分工。','从门神到怀抱鲤鱼的娃娃，刻版印出新年吉愿。','苏州绣工以丝线的深浅疏密绣出花鸟。',
  '锣鼓声里，舞者配合着演出狮子的神态。','从屋檐下的挂灯，到街巷里的游灯。','叶裹糯米，甜咸馅料各有地方滋味。','从粉青到梅子青，釉色在窑火中形成。'
];
const pic=e=>{
  const i=pics.indexOf(e.title);
  return i<0||e.type==='catalogue'?'':'<span aria-hidden="true" class="vignette" style="background-position:'+((i%4)*100/3)+'% '+Math.floor(i/4)*50+'%"></span>';
};
const option=(v,label=v)=>'<option value="'+esc(v)+'">'+esc(label)+'</option>';
const entryLink=(e,txt)=>'<a href="#entry='+encodeURIComponent(e.id)+'">'+esc(txt||e.title)+'</a>';
const saveBtn=(e,full=false)=>`<button class="mark ${full?'full':''}" aria-label="收藏${esc(e.title)}" title="收藏${esc(e.title)}" data-save="${e.id}" aria-pressed="${fav.has(e.id)}">${icon('bookmark')}${full?'<span>'+(fav.has(e.id)?'已收藏':'收藏')+'</span>':''}</button>`;
function refreshFav(){
  $('#favorite-count').textContent=count(fav.size);
  $$('[data-save]').forEach(b=>{
    const on=fav.has(b.dataset.save);
    b.setAttribute('aria-pressed',String(on));
    b.title=b.ariaLabel=(on?'取消收藏':'收藏')+idx.ids.get(b.dataset.save).title;
    if(b.querySelector('span'))b.querySelector('span').textContent=on?'已收藏':'收藏';
  });
}
function card(e,featured=false){
  const record=e.type==='catalogue';
  const visual=featured?pic(e):'';
  const info=record?e.number+' · '+e.batch.slice(0,4)+' 年':e.pinyin.toLowerCase();
  return `<article class="card ${visual?'illustrated':''}"><a class="cover-link" href="#entry=${e.id}">
    <span class="category">${esc(e.category)}</span>
    <h3>${esc(e.title)}</h3><span class="phonetic">${esc(info)}</span>
    <p>${esc(record?e.region+' · '+(e.protectionUnit||e.registrationType):featured?captions[pics.indexOf(e.title)]:e.summary)}</p>${visual}
    ${featured||record?'':'<span class="place">'+icon('location')+esc(e.region)+'</span>'}
    </a>${saveBtn(e)}</article>`;
}
function renderFeatures(){
  const list=featured?[8,11,6,10,5,3]:[0,1,2,4,7,9];
  $('#features').innerHTML=list.map(i=>card(idx.names.get(pics[i]),true)).join('');
  refreshFav();
}
function renderHome(){
  $('#fact-folk').textContent=count(folk.length);
  $('#fact-records').textContent=count(catalog.length);
  const editionSize=k=>folk.filter(e=>e.edition===k).length+' 条';
  $('#addedCount').textContent=editionSize('4');
  $('#latest').textContent='新收 '+editionSize('4');
  $('#edition').innerHTML=option('','全部版本')+[['4','本次增补'],['3','上次增补'],['1','初收释义']].map(([k,label])=>option(k,label+' · '+editionSize(k))).join('');
  $('#cat-strip').innerHTML=categories.map((c,i)=>`<a href="#dictionary?scope=folklore&category=${encodeURIComponent(c)}">${illustration(i)}<strong>${c}</strong><small>${folk.filter(e=>e.category===c).length} 条</small></a>`).join('');
  $('#reading-list').innerHTML=topics.filter(t=>!t.image).map((t,i)=>`<a href="#topic=${t.id}"><span>${String(i+1).padStart(2,'0')}</span><div><h3>${t.name}</h3><small>${t.kicker}　·　${t.titles.length} 条</small></div></a>`).join('');
  $('#topic-list').innerHTML=topics.filter(t=>t.image).map(t=>`<a class="story" href="#topic=${t.id}"><img loading="lazy" src="./assets/${t.image}.jpg" alt=""><span>${t.kicker}</span><h3>${t.name}</h3></a>`).join('');
  $('#about-copy').textContent=`本词典按九个门类编写 ${folk.length} 条民俗释义，另收录中国非遗网公布的五批国家级非遗名录。同一项目可由不同地区或单位申报，${count(idx.groups.size)} 个总项目共列 ${count(catalog.length)} 条记录。名录沿用官方的十个门类，记录以 ${data.catalogueMeta.fetchedAt} 存档为准。`;
  $('#region').innerHTML=option('','全部地域')+regions.map(r=>option(r)).join('');
  renderFeatures();
  const month=Number(new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Shanghai',month:'numeric'}).format(new Date()));
  renderSeason(Math.floor(((month+10)%12)/3));
}
function renderSeason(i){
  $$('[data-season]').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  const [season,terms,holidays]=seasons[i];
  $('#season-body').innerHTML=`<div class="terms">${terms.split(' ').map((name,j)=>`<a href="#entry=${idx.names.get(name).id}"><span>${(i*3+Math.floor(j/2)+1)%12+1} 月 · ${(315+(i*6+j)*15)%360}°</span>${name}</a>`).join('')}</div><div class="holidays"><strong>${season}日节俗</strong>${holidays.split(' ').map(name=>entryLink(idx.names.get(name))).join('')}</div>`;
}
function renderTopic(t){
  document.title=t.name+' · 中国民俗词典';
  const next=topics[(topics.indexOf(t)+1)%topics.length];
  const toolbar=`<div class="section-head"><a class="minor" href="#topics">全部专题</a><button class="minor" data-guide="${t.id}">${icon('download')}导出专题 · ${t.titles.length} 条</button></div>`;
  const banner=t.image?`<section class="topic-banner"><div><h2>${t.name}</h2><p>${t.intro}</p></div><img src="./assets/${t.image}.jpg" alt=""></section>`:
    `<section class="guide-intro"><div><span>${t.kicker}</span><h2>${t.name}</h2><p>${t.intro}</p></div>${illustration(t.ornament)}</section>`;
  $('#topic-page').innerHTML=toolbar+banner+`${t.groups.map(([title,desc,items])=>`<section class="guide"><div><h3>${title}</h3><p>${desc}</p></div><div class="guide-items">${items.split(' ').map(name=>idx.names.get(name)).map(e=>`<a href="#entry=${e.id}"><strong>${e.title}</strong><span>${e.summary}</span></a>`).join('')}</div></section>`).join('')}<div class="section-head more-guides"><a class="minor" href="#topics">全部专题</a><a href="#topic=${next.id}">下一篇　${next.name} →</a></div>`;
}
const makeUrl=()=>{
  const params=new URLSearchParams();
  for(const [k,v] of Object.entries(state))if(k!=='favorites'&&v!==defaultState[k])params.set(k,v===true?'1':v);
  return (state.favorites?'#favorites':'#dictionary')+(params.size?'?'+params.toString():'');
};
function readQuery(hash){
  const params=new URLSearchParams(hash.split('?')[1]);
  Object.assign(state,defaultState,{favorites:hash.startsWith('#favorites')});
  for(const k in defaultState)if(params.has(k)&&typeof defaultState[k]==='string')state[k]=params.get(k).slice(0,80);
  if(!['all','folklore','catalogue'].includes(state.scope))state.scope='all';
  if(params.get('added')==='1'&&!state.edition)state.edition='3';
  if(state.scope==='catalogue'||!['1','3','4'].includes(state.edition))state.edition='';
  state.page=Math.max(1,parseInt(params.get('page'))||1);
}
function update(change,reset=true){
  Object.assign(state,reset?{page:1}:{},change);
  renderResults();history.replaceState(null,'',makeUrl());
}
function renderResults(){
  const isCat=state.scope==='catalogue';
  let list=state.favorites?[...fav].reverse().map(id=>idx.ids.get(id)).filter(Boolean):entries;
  const pool=filterEntries(list,{...state,scope:'all'},fav);
  const counts=state.category||state.edition||state.batch||state.number?filterEntries(list,{...state,category:'',edition:'',batch:'',number:'',scope:'all',sort:''},fav):pool;
  filtered=pool.filter(e=>state.scope==='all'||e.type===state.scope);
  const max=Math.max(1,Math.ceil(filtered.length/pageSize));
  state.page=Math.min(max,state.page);
  const offset=(state.page-1)*pageSize;
  const title=state.favorites?'我的收藏':state.number?'同编号项目':'词条索引';
  $('#dict-title').textContent=title;
  if(!reader.open)document.title=(state.query||state.category||title)+' · 中国民俗词典';
  for(const k of ['query','region','batch','edition','sort'])if($('#'+k).value!==state[k])$('#'+k).value=state[k];
  $$('[data-scope]').forEach(b=>{
    const s=b.dataset.scope;
    b.setAttribute('aria-pressed',s===state.scope);
    b.querySelector('span').textContent=count(s==='all'?counts.length:counts.filter(e=>e.type===s).length);
  });
  const categoryOpts=arr=>arr.map(c=>option(c)).join('');
  const catNames=[...new Set(catalog.map(e=>e.category))];
  const allCat=[...new Set([...categories,...catNames])];
  $('#category').innerHTML=option('','全部门类')+categoryOpts(isCat?catNames:state.scope==='all'?allCat:categories);
  $('#category').value=state.category;
  $('#batch').hidden=!isCat;
  $('#edition').hidden=isCat;
  $('#number').hidden=!state.number;
  $('#number').textContent=state.number+' ×';
  $('#clear').hidden=!Object.entries(state).some(([key,val])=>key!=='favorites'&&val!==defaultState[key]);
  $('#catalog-note').hidden=!isCat;
  $('#catalog-note').textContent=`五批国家级名录共 ${count(idx.groups.size)} 个总项目，按申报地区或单位分列。点进记录可查看同编号子项与官方原文。`;
  $('#results-count').textContent='共 '+count(filtered.length)+' 条'+(filtered.length?'　·　第 '+state.page+' / '+max+' 页':'');
  $('#results').className=layout==='list'?'list':'cards';
  $$('[data-layout]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.layout===layout));
  $('#results').innerHTML=filtered.slice(offset,offset+pageSize).map(e=>card(e)).join('');
  $('#empty').hidden=!!filtered.length;
  const noSaved=state.favorites&&!fav.size;
  $('#empty h3').textContent=noSaved?'还没有收藏词条':'没有匹配的词条';
  $('#empty p').textContent=noSaved?'点击词条旁的书签图标，就能保存在此浏览器中。':'试试更短的词，或减少地域与门类限制。';
  $('#random').disabled=$('#download').disabled=!filtered.length;
  const nums=pageNumbers(state.page,max);
  const page=(n,title)=>`<button data-page="${n}" ${n===state.page?'aria-current="page"':''} ${n<1||n>max?'disabled':''}>${title}</button>`;
  $('#pages').hidden=max<=1;
  $('#pages').innerHTML=page(state.page-1,'上一页')+nums.map((n,i)=>(n-nums[i-1]>1?'<span>…</span>':'')+page(n,n)).join('')+page(state.page+1,'下一页');
  refreshFav();
}
function exportData(items=filtered,label=state.favorites?'收藏':'检索'){
  const col=v=>'"'+String(v||'').replace(/"/g,'""')+'"';
  const rows=[['名称','类型','门类','地域或申报单位','拼音或编号','释义或登记说明','正文','田野问题','资料链接','词条链接','资料标题','相关词条','专题'],...items.map(e=>[e.title,e.type==='catalogue'?'非遗名录':'民俗释义',e.category,e.region,e.pinyin||e.number,e.summary,e.detail,e.question,e.url||e.sourceIds.map(id=>idx.sources.get(id).url).join(' | '),new URL('./',location.href).href+'#entry='+e.id,e.url?'中国非遗网 · '+e.title:e.sourceIds.map(id=>idx.sources.get(id).title).join(' | '),e.related?.join('、'),e.guides?.map(t=>t.name).join('、')])];
  const file=new Blob(['\uFEFF'+rows.map(r=>r.map(col).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8;'});
  const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download='中国民俗词典_'+label+'_'+items.length+'.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
const reference=s=>`<a class="source" target="_blank" rel="noopener noreferrer" href="${esc(s.url)}">${esc(s.title)}<small>${esc(s.description)}</small></a>`;
const topbar=label=>`<div class="reader-bar">${trail.length?'<button data-back>返回上条</button>':'<span>'+esc(label)+'</span>'}<button class="close" aria-label="关闭" data-close>${icon('close')}</button></div>`;
function showReader(content){
  $('#reading').innerHTML=content;
  if(!reader.open){
    priorFocus=document.activeElement;
    reader.showModal();document.body.classList.add('reading');
  }
  reader.scrollTop=0;$('#reader .toast').classList.remove('visible');
  $('#reading [data-close]').focus({preventScroll:true});
}
function closeReader(){
  if(!reader.open)return;
  reader.close();document.body.classList.remove('reading');trail=[];openId=null;
  if(priorFocus?.isConnected)priorFocus.focus({preventScroll:true});
}
function showSources(){
  const refs=[...new Map(data.sources.map(s=>[cleanURL(s.url),s])).values()];
  showReader(topbar('关于词典')+`<article class="reader-body"><h2 id="reader-title">资料来源与图像署名</h2>
  <h3>名录范围</h3><p>${esc($('#about-copy').textContent)} 仅展示项目登记信息，最新保护单位等请核对原页。</p>
  <a class="source" href="https://www.ihchina.cn/project.html" target="_blank" rel="noopener">中国非物质文化遗产网 · 国家级代表性项目名录</a>
  <a class="source" href="./national-catalogue.csv" download>下载完整名录 CSV</a>
  <h3>释义与观察</h3><p>释义由本站整理。参考资料包括项目档案、博物馆藏品记录、地方文献和研究文章。神像以具体藏品或殿堂为例，传说按流传地记述。旧会期和旧仪程只反映资料所记的时地。田野问题是供观察与访谈使用的提问，不代表已取得的访谈成果。名录的拼音检索使用自动转写，多音字和地方读音可能有差异。</p>
  <details><summary>资料索引（${refs.length}）</summary><label class="search-inline">${icon('search')}<input type="search" aria-label="筛选资料" id="source-query" placeholder="筛选资料名称或机构"></label><div id="references">${refs.map(reference).join('')}</div><p id="no-refs" hidden>没有找到对应的资料。</p></details>
  <h3>图片</h3><p>首页舞龙图与词条插图由 AI 辅助创作，用作民俗意象示意，未作为文物、建筑或历史影像引用。</p>
  ${data.credits.map(c=>reference({title:c.author+' · '+c.title,description:c.license,url:c.source})).join('')}
  <h3>收藏与隐私</h3><p>收藏仅保存在当前浏览器。清除浏览数据会移除收藏，请在收藏页使用“导出结果”保留副本。</p></article>`);
  $('#source-query').oninput=ev=>{
    let n=0;for(const a of $$('#references a')){a.hidden=!normalize(a.textContent).includes(normalize(ev.target.value));if(!a.hidden)n++}
    $('#no-refs').hidden=!!n;
  };
}
function showEntry(e){
  openId=e.id;
  const cat=e.type==='catalogue';
  const refs=(e.sourceIds||[]).map(id=>idx.sources.get(id));
  const related=(e.related||[]).map(t=>idx.names.get(t)).filter(Boolean);
  const alias=(e.aliases||[]).filter(a=>normalize(a)!==e.key);
  const links=[...e.links].map(id=>idx.ids.get(id));
  const group=idx.groups.get(e.number)||[];
  const fields=[['项目编号',e.number],['公布批次',e.batch],['申报地区或单位',e.region],['保护单位',e.protectionUnit]];
  const linkList=items=>items.map(r=>`<a href="#entry=${r.id}" class="rec-link">${esc(r.title)}<small>${esc(r.region)} · ${esc(r.number||r.category)}</small></a>`).join('');
  const tagLinks=items=>'<div class="see">'+items.map(r=>entryLink(r)).join('')+'</div>';
  const external=cat?[{title:'中国非遗网 · '+e.title,description:'核对项目原文与保护单位信息',url:e.url}]:refs;
  document.title=e.title+' · 中国民俗词典';
  showReader(topbar((cat?'国家级非遗名录':'民俗释义')+'　/　'+e.category)+`<article class="reader-body">
    <div class="entry-heading"><div><h2 id="reader-title">${esc(e.title)}</h2><span class="phonetic">${esc(e.pinyin?.toLowerCase()||e.number)}</span></div>${pic(e)}</div>
    <div class="actions">${saveBtn(e,true)}<button data-copy="url">${icon('link')}复制链接</button><button data-copy="cite">${icon('copy')}复制引用</button></div>
    ${cat?`<dl>${fields.filter(([,v])=>v).map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+esc(v)+'</dd></div>').join('')}</dl><p class="note">本条为${esc(e.registrationType||"非遗项目")}的登记记录，申报名称及地区沿用公布时的写法。</p>`: `
      <div class="place">${icon('location')}${esc(e.region)}</div>
      ${alias.length?'<p class="alias">另可检索　'+alias.map(esc).join('、')+'</p>':''}
      <p class="definition">${esc(e.summary)}</p><p>${esc(e.detail)}</p>
      ${e.practices?.length?'<div class="tags">'+e.practices.map(p=>'<button data-search="'+esc(p)+'">'+esc(p)+'</button>').join('')+'</div>':''}
      ${e.question?'<aside><strong>田野一问</strong><p>'+esc(e.question)+'</p></aside>':''}
    `}
    ${e.id==='solar-terms'?seasons.map(([season,terms])=>'<h3>'+season+'季节气</h3>'+tagLinks(terms.split(' ').map(name=>idx.names.get(name)))).join(''):related.length?'<h3>相关词条</h3>'+tagLinks(related):''}
    ${e.citedBy?.length?'<details class="backlinks"><summary>查看指向本条的词条（'+e.citedBy.length+'）</summary>'+tagLinks(e.citedBy.map(id=>idx.ids.get(id)))+'</details>':''}
    ${e.guides?.length?'<h3>收录专题</h3><div class="see">'+e.guides.map(t=>'<a href="#topic='+t.id+'">'+t.name+'</a>').join('')+'</div>':''}
    ${links.length?(cat?'<h3>相关民俗释义</h3>'+tagLinks(links):'<h3>相关非遗记录 · '+links.length+'</h3>'+linkList(links.slice(0,3))+(links.length>3?'<details><summary>其余 '+(links.length-3)+' 条记录</summary>'+linkList(links.slice(3))+'</details>':'')):''}
    ${group.length>1?'<h3>同一项目编号</h3>'+linkList(group.filter(a=>a!==e).slice(0,2))+'<a class="all-group" href="#dictionary?scope=catalogue&number='+encodeURIComponent(e.number)+'">浏览 '+esc(e.number)+' 全部 '+group.length+' 条记录</a>':''}
    <h3>${cat?'官方资料':'参考资料与延伸阅读'}</h3>${external.map(reference).join('')}
    <div id="manual-copy" hidden><label>请长按复制<textarea readonly></textarea></label></div>
  </article>`);
  refreshFav();
}
async function copy(kind){
  const e=idx.ids.get(openId);
  const url=new URL('./',location.href).href+'#entry='+encodeURIComponent(e.id);
  const date=new Intl.DateTimeFormat('zh-CN',{year:'numeric',month:'long',day:'numeric',timeZone:'Asia/Shanghai'}).format(new Date());
  const txt=kind==='url'?url:`《中国民俗词典》〈${e.title}〉${e.type==='catalogue'?'（'+e.number+'，'+e.region+'）':''}，${url}，访问日期：${date}。`;
  try{await navigator.clipboard.writeText(txt);toast(kind==='url'?'已复制词条链接':'已复制引用')}
  catch{const area=$('#manual-copy textarea');if(area){$('#manual-copy').hidden=false;area.value=txt;area.focus();area.select();area.scrollIntoView({block:'center'});}}
}
function hideHints(){
  choice=-1;$('#matches').hidden=true;$('#hero-query').setAttribute('aria-expanded','false');$('#hero-query').removeAttribute('aria-activedescendant');
}
function hints(){
  const q=$('#hero-query').value.trim(),box=$('#matches');
  hideHints();if(!q)return;
  const best=filterEntries(entries,{query:q}).slice(0,5);
  box.innerHTML=best.map((e,i)=>`<button type="button" id="match${i}" role="option" aria-selected="false" tabindex="-1" data-hint="${e.id}"><b>${esc(e.title)}</b><span>${esc(e.type==='catalogue'?e.region:e.category)}</span></button>`).join('')+`<button role="option" id="match${best.length}" tabindex="-1" aria-selected="false" data-search="${esc(q)}">搜索全部“${esc(q)}”</button>`;
  box.hidden=false;$('#hero-query').setAttribute('aria-expanded','true');
}
function search(q){
  hideHints();$('#hero-query').value=q;
  const hash='#dictionary'+(q?'?query='+encodeURIComponent(q):'');
  if(hash===location.hash||reader.open){
    history.pushState(null,'',hash);route();
  }else location.hash=hash;
}
function setNav(section){
  $$('#nav a, .saved').forEach(a=>{if(a.hash==='#'+section)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
}
function route(){
  const hash=location.hash||'#home';
  hideHints();
  if(hash.startsWith('#entry=')){
    const id=hash.slice(7);
    if(idx.ids.has(id)){
      if(!reader.open){lastScroll=window.scrollY;trail=[]}
      showEntry(idx.ids.get(id));return;
    }
    toast('未找到此词条');history.replaceState(null,'',homeUrl);
    return route();
  }
  const restoring=!!openId&&hash===homeUrl;
  closeReader();homeUrl=hash;document.title=baseTitle;
  const anchor=hash.slice(1).split('?')[0];
  const topic=topics.find(t=>'topic='+t.id===anchor);
  const index=anchor==='dictionary'||anchor==='favorites';
  $('#home').hidden=!!(index||topic);$('#dictionary').hidden=!index;$('#topic-page').hidden=!topic;
  if(index){
    readQuery(hash);renderResults();setNav(anchor);
  }else if(topic){renderTopic(topic);setNav('topics')}
  else setNav(['topics','seasons','about'].includes(anchor)?anchor:'home');
  if(restoring){hideHints();window.scrollTo(0,lastScroll)}
  else if(!topic&&!index&&['topics','categories','featured','seasons','about'].includes(anchor)){
    document.getElementById(anchor).scrollIntoView({block:'start'});
  }else window.scrollTo(0,0);
  wasIndex=index;
}
function navigateEntry(id){
  hideHints();
  if(reader.open){
    if(openId===id)return;
    if(openId)trail.push(openId);
    history.replaceState(history.state,'','#entry='+id);
  }else{
    homeUrl=location.hash||'#home';
    history.pushState({reader:true},'','#entry='+id);
  }
  route();
}
function dismiss(){
  if(!openId){closeReader();return}
  if(history.state?.reader){history.back();return}
  history.replaceState(null,'',homeUrl);route();
}
function bind(){
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  window.addEventListener('hashchange',route);
  reader.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
  reader.addEventListener('click',e=>{
    if(e.target!==reader)return;
    const r=reader.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss();
  });
  document.addEventListener('click',ev=>{
    if(!ev.target.closest('.search-box'))hideHints();
    const a=ev.target.closest('a[href^="#entry="]');
    if(a&&!ev.metaKey&&!ev.ctrlKey&&!ev.shiftKey){ev.preventDefault();navigateEntry(a.hash.slice(7));return}
    const b=ev.target.closest('button');if(!b)return;
    const d=b.dataset;
    if(d.save){
      if(fav.has(d.save))fav.delete(d.save);else fav.add(d.save);
      setLocal('favorites',[...fav]);refreshFav();if(wasIndex&&state.favorites)renderResults();
    }else if('close' in d)dismiss();
    else if('back' in d){const prev=trail.pop();history.replaceState(history.state,'','#entry='+prev);showEntry(idx.ids.get(prev))}
    else if(d.copy)copy(d.copy);
    else if('sources' in d)showSources();
    else if('hint' in d)navigateEntry(d.hint);
    else if('search' in d)search(d.search);
    else if('browse' in d)search('');
    else if(b.id==='shuffle'){featured=1-featured;renderFeatures()}
    else if(d.scope)update({scope:d.scope,category:'',edition:'',number:'',batch:''});
    else if('season' in d)renderSeason(+d.season);
    else if(d.page){update({page:+d.page},false);$('.toolbar').scrollIntoView({block:'start'})}
    else if(d.layout){layout=d.layout;setLocal('layout',layout);renderResults()}
    else if(b.id==='number')update({number:''});
    else if(b.id==='clear')update({...defaultState,favorites:state.favorites});
    else if(b.id==='random'&&filtered.length)navigateEntry(filtered[Math.floor(Math.random()*filtered.length)].id);
    else if(d.guide){
      const t=topics.find(t=>t.id===d.guide);
      exportData(t.titles.map(title=>idx.names.get(title)),t.name);
    }
    else if(b.id==='download')exportData();
  });
  if(matchMedia('(min-width: 620px)').matches)$('#hero-query').placeholder='输入词条、拼音、地域或关键词';
  $('#hero-form').onsubmit=e=>{e.preventDefault();search($('#hero-query').value.trim())};
  const input=$('#hero-query');
  input.oninput=e=>{if(!e.isComposing)hints()};
  input.oncompositionend=hints;
  input.onfocus=hints;
  input.onkeydown=e=>{
    if(e.isComposing)return;
    if(e.key==='Escape'){hideHints();return}
    if(e.key==='Tab'){hideHints();return}
    if($('#matches').hidden)return;
    const buttons=$$('#matches button');
    if(e.key==='Enter'&&choice>=0){e.preventDefault();buttons[choice].click();return}
    if(['ArrowUp','ArrowDown'].includes(e.key)){
      e.preventDefault();choice=(choice+(e.key==='ArrowDown'?1:choice<0?0:-1)+buttons.length)%buttons.length;
      buttons.forEach((b,i)=>b.setAttribute('aria-selected',choice===i));
      input.setAttribute('aria-activedescendant','match'+choice);
    }
  };
  $('#nav').addEventListener('click',e=>{
    const link=e.target.closest('a');
    if(link?.hash===location.hash){e.preventDefault();route()}
  });
  $('#query').oninput=e=>{if(!e.isComposing)update({query:e.target.value})};
  $('#query').oncompositionend=e=>update({query:e.target.value});
  for(const k of ['region','category','batch','edition','sort'])$('#'+k).onchange=e=>update({[k]:e.target.value});
  window.addEventListener('storage',e=>{
    if(e.key!=='folklore-favorites')return;
    const f=getLocal('favorites',[]);fav=new Set((Array.isArray(f)?f:[]).filter(id=>idx.ids.has(id)));
    refreshFav();if(wasIndex&&state.favorites)renderResults();
  });
}
async function init(){
  $$('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon));
  const res=await fetch('./data.json');if(!res.ok)throw Error('词典数据');
  data=await res.json();entries=data.entries;idx=prepare(data);
  folk=entries.filter(e=>e.type==='folklore');catalog=entries.filter(e=>e.type==='catalogue');
  fav=new Set([...fav].filter(id=>idx.ids.has(id)));
  renderHome();bind();route();
}
init().catch(err=>{console.error(err);$('#error').hidden=false});
