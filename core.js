// The two collections share a search index but retain their independent taxonomies.
export const categories=['岁时节令','人生礼俗','民间信俗','民间艺术','传统技艺','口头传统','衣食住行','游艺竞技','生产商贸'];
export const regions='北京 天津 河北 山西 内蒙古 辽宁 吉林 黑龙江 上海 江苏 浙江 安徽 福建 江西 山东 河南 湖北 湖南 广东 广西 海南 重庆 四川 贵州 云南 西藏 陕西 甘肃 青海 宁夏 新疆 香港 澳门 台湾 全国多地'.split(' ');
export const seasons=[
  ['春','立春 雨水 惊蛰 春分 清明 谷雨','春节 查干萨日 六盘山区春官送福 怀仁旺火 元宵节 秦淮灯会 九曲黄河阵灯俗 蔚县拜灯山 枫亭元宵游灯 闽台东石灯俗 上坂关公灯 南安英都拔拔灯 烟台渔灯节 二月二 上巳节 清明节'],
  ['夏','立夏 小满 芒种 夏至 小暑 大暑','端午节 苏州端午习俗 罗店划龙船习俗 西塞神舟会 彝族火把节 那达慕'],
  ['秋','立秋 处暑 白露 秋分 寒露 霜降','七夕节 中元节 河曲河灯会 资源河灯节 松花江放河灯 中秋节 兔儿爷 重阳节'],
  ['冬','立冬 小雪 大雪 冬至 小寒 大寒','三门祭冬 数九 查干湖冬捕 腊八节 小年 行花街 除夕']
];
export const topics=[
 {id:'gods',name:'庙里的神像怎么认',ornament:2,kicker:'神像与仪式',intro:'先读榜题，再看手里拿的东西，最后看相邻的位置。把一幅画放回整套画轴、一尊像放回殿堂，身份的线索往往会变多。',groups:[
 ['谁坐在正中','同一位神祇可以出现在山上庙会、地方祠庙和卷轴里。记录殿名、题签和陪祀者时，将所见与讲解人的说法分开。','东岳大帝 碧霞元君 北京东岳庙庙会 泰山东岳庙会'],
 ['一堂画里的秩序','先找地藏、十王和判官各自的位置，再比较水陆画的题名与城隍庙里的称呼。不同场所未必照搬同一套班次。','水陆画 地藏菩萨 十殿阎王 判官 城隍信俗'],
 ['同一种愿望，不同的像','考试求取功名，会拜魁星还是文昌？同说迎财神，来的是一位还是一组？把造像、题名和愿望逐一配对。','魁星 文昌帝君 赵公明 五路财神 福禄寿']]},
 {id:'river',name:'从码头听到渔船',ornament:8,kicker:'劳动与歌唱',intro:'一声号子里，哪一拍是提醒，哪一拍要一齐用力？沿着长江从峡江到上海，再到海上的捕鱼现场，听一听领唱者与同伴怎样接应。',groups:[
 ['货物怎样上岸','起身、迈步、放下，动作换了，号子的长短和密度怎样变化？把一件货物从船上移到岸上的过程分段听。','上海港码头号子 长江峡江号子 川江号子'],
 ['在水流里掌握节奏','河道的险急和行船方向怎样进入喊声？读到一个曲名，先问它对应的水势、船上位置和动作。','澧水船工号子 酉水船工号子 黄河号子 南安英都拔拔灯'],
 ['网起之后还唱什么','把起网时合力呼喊的号子，同渔家讲述生活的歌对照。衬词有多少，歌词里出现了哪些人称？','舟山渔民号子 长岛渔号 长海号子 嵊泗渔歌 惠东渔歌']]},
 {id:'lights',name:'一盏灯的去处',ornament:0,kicker:'元宵与中元',intro:'有人提灯穿街，有人绕灯走阵，也有人把灯放进水里。跟一盏灯走到最后，看看谁来接它，它又寄托了谁的愿望。',groups:[
 ['沿着灯走','看灯的人走，灯也可能跟着队伍走。画一张观灯图，分别标出人停留的地点和灯移动的路径。','秦淮灯会 九曲黄河阵灯俗 蔚县拜灯山 枫亭元宵游灯'],
 ['数一数，谁家出了灯','东石数的是新婚人家的宫灯，上坂数的是板凳龙的桥。两种计数各能告诉我们多少关于家庭和村落的事？','闽台东石灯俗 上坂关公灯 南安英都拔拔灯'],
 ['从船头到水面','先分清正月和七月的节期，再找庙、船、渡口与江岸。送灯的人如何说起平安、追思与归途？','烟台渔灯节 河曲河灯会 资源河灯节 松花江放河灯']]},
 {id:'repair',name:'藏品背后的手艺',ornament:4,kicker:'艺术史与修复',intro:'一件藏品的一生，有时要从边角读起。顺着纸张的接缝、锦边的配色和器物上的补痕，寻找成品离开作坊以后的经历。',groups:[
 ['在画心之外看什么','将画心、镶料和外层装具分别记录。哪些色彩来自原画，哪些来自一次重装？试着把裱工也写入作品的履历。','京裱 苏裱 宋锦 永春纸织画'],
 ['一页书的前后','先问纸从哪里来、文字如何落到纸上，再找书页的破损与修补。修过的书，哪些线索还能帮助判断它的版本？','铅山连四纸 宣纸制作 金陵刻经 瑞安木活字印刷 古籍修复'],
 ['器物何时算修好','青铜器的形制、瓷器的表面和钟表的运转，分别要求修复者做出哪些判断？对照修复记录再看展签。','上海青铜器修复 上海古陶瓷修复 故宫钟表修复']]},
 {id:'sea',name:'妈祖与四处港湾',ornament:2,kicker:'沿海信俗',intro:'从湄洲的礼仪广场、洞头的船舱，到天津的茶棚和香港的家宅，看看人们怎样迎请同一位神明。',groups:[
 ['礼仪的中心在哪里','先画出仪仗、乐舞和主祭的位置，再找船上的龛位。祭典日期与渔汛的起止各怎样影响祭拜？','妈祖信俗 湄洲妈祖祭典 洞头妈祖祭典'],
 ['巡游中的停靠点','宝辇行进时由谁肩抬，停下时又由谁照看？把葛沽与天津市区的会分别标在地图上。','葛沽宝辇会 天津皇会 茶棚 神轿'],
 ['小像进了谁家','追踪一件花炮从庙里回到家中、次年再回庙的过程。这和从别处请来香火有哪些相似和差异？','香港天后诞 分香 进香 酬神戏']]},
 {id:'lineage',name:'族谱之外的家史',ornament:6,kicker:'亲属与文书',intro:'同一个人可能在宗谱、分家文书和墓志里留下三种身影。把姓名、辈分、财物和亲属称谓放在一起，看看每份材料为何而写。',groups:[
 ['名字怎样排进一张谱','先对照堂号与字辈，再问何时收集各房的名字，谁来校字、排版和印谱。','堂号 字辈 家谱 修谱 瑞安木活字印刷'],
 ['族产怎样供人使用','宗祠要修，祭礼要办，族内也有人需要帮助。追查一笔收入从哪块田来、由谁经管、记在哪本账上。','宗祠 祭田 义庄 祭祖'],
 ['怎样读一份家庭文书','分家清单写了什么物件，家训要求后代怎样做，墓志又会选取哪些生平故事？三类文字各有什么容易遗漏的人和事？','分家阄书 钱氏家训 德安义门陈家训 墓志铭']]},
 {id:'tea',name:'一杯茶之前',ornament:8,kicker:'物产与待客',intro:'把茶从席面上往回追，经过泡茶人、做茶人，一直追到茶山。比较同一个“茶”字到了不同地方，究竟指饮品、食物还是待客的次序。',groups:[
 ['茶山上在唱什么','先辨采茶与挖山，再听是谁领唱、谁在劳动。把歌声放回一年农时，哪些工序要许多人一起做？','茶山号子 采茶 传统制茶技艺'],
 ['名字里有一处地名','看一片茶叶的外形、香气与产地称呼。相同的鲜叶描述经过哪些工序，才逐渐出现地方差异？','西湖龙井 武夷岩茶 祁门红茶'],
 ['是喝茶还是吃茶','有的茶分几道来敬，有的要和食材一起加工。观察主人何时添茶、客人怎样表示喝够了。','潮州工夫茶 白族三道茶 恭城油茶 赣南客家擂茶 德昂族酸茶']]},
 {id:'play',name:'弄堂里的游戏',ornament:7,kicker:'童年与游艺',intro:'一根皮筋、一圈线绳、几条画在地上的线就能开场。请不同年代的玩家各讲一遍规则，听听童谣、图案和输赢的判法怎样变化。',groups:[
 ['先画出场地','哪些游戏靠墙角，哪些得有一条长路？记下地面材质、活动范围与轮候者的位置。','跳房子 滚铁环 跳皮筋'],
 ['一个人，还是一群人','数数谁先动手、何时换人、谁有权宣布重来。器具相近时，参与人数会如何改变玩法？','翻花绳 踢毽子 打陀螺 抖空竹'],
 ['唱词是怎样学来的','有的韵语能跟动作配在一起，有的只在街坊之间流传。试着记下传唱者的年龄、方言和第一次听到它的地方。','北京童谣 绍兴童谣 闽南童谣 青林寺谜语']]},
 {id:'ancestors',name:'祭典与地方记忆',ornament:2,kicker:'传说与史料',intro:'一处遗址何时见于文献，一座庙何时重修，一场祭典又何时复办？沿着三条时间线读同一地方的故事。',groups:[
 ['伏羲的三个祭场','淮阳的长会期、天水的地方仪程和新乐的诞辰传说各有依据。把日期写在主办者与资料年代旁边。','淮阳太昊陵庙会 淮阳泥泥狗 天水伏羲祭典 新乐伏羲祭典'],
 ['传说怎样落在地名上','比较女娲故事中可反复讲述的情节和两地祭典中特定的庙址、会日与参与者。','女娲传说 涉县女娲祭典 秦安女娲祭典'],
 ['先师、家祖与治水者','祭孔者以什么身份参加？绍兴与河曲祭禹又各由谁来筹办？从称呼、仪程和出资者分辨祭典的地方意义。','曲阜祭孔大典 南孔祭典 绍兴大禹祭典 河曲河灯会']]},
 {id:'voice',name:'江南故事谁来讲',ornament:5,kicker:'口传与说唱',intro:'一段传说可以依附在地名上，也可能被编成书目、卷本和曲词。听故事时，别漏掉讲述者身旁的帮腔与听众。',groups:[
 ['一湖有多少故事','把地名、人物与情节分别记下。不同导览、地方讲述和戏曲改编，会选取湖边的哪一处作为开头？','西湖传说 白蛇传说 济公传说 西施传说'],
 ['谁领唱，谁接话','把歌声、讲白和众人帮腔分栏记录。从吴地传到浦东，唱本和到场的人怎样配合？','吴歌 吴地宝卷 浦东宣卷 河西宝卷'],
 ['一张书桌前','先听是否有乐器，再记叙述者怎样出入角色。换一种方言，听众还能从哪里听出人物的身份？','苏州评话 苏州评弹 浦东说书 北京评书 四川评书']]},
 {id:'fabric',name:'衣裳里的经纬',ornament:1,kicker:'织染与服饰',intro:'从一件衣服的领口、缝边和纹样往回找，哪些细节出自织机，哪些要靠染色与缝制，哪些要到穿戴时才有意义？',groups:[
 ['从线到布','比较孔眼、花纹与表面光泽各从哪道工序而来。试着在一块织物的正反面找到同一处花纹。','杭罗 万载夏布 宋锦 蜀锦 香云纱'],
 ['看得见的地方差别','同样用织花、刺绣或染色，不同地区怎样安排腰间、衣襟与头部的图案？先把单件织物与整身装束分开描述。','黎锦 黎族服饰 西兰卡普 花腰傣服饰 甪直水乡妇女服饰'],
 ['什么时候换一身衣服','同一件装束在日常劳动、成年礼和婚礼中各有怎样的意义？着重问清衣服由谁预备、谁来替穿戴者整理。','彝族换裙礼 昭觉彝族服饰 美姑彝族婚礼 裕固族头面 裕固族婚礼']]},
 {id:'salt',name:'盐从哪里来',ornament:8,kicker:'生产与贸易',intro:'一粒盐曾经是海水、湖卤或井卤中的一部分。沿着水从哪里来、到哪里蒸发、最后如何外运这三个问题，比较沿海与内陆的盐业。',groups:[
 ['海边怎样留住水','把石槽、滩地和盐田各画成一张平面图。潮水从哪里进入，晒卤与收盐又在何处进行？','洋浦石槽晒盐 象山海盐晒制 淮盐制作 寿光卤水晒盐'],
 ['井与池之间','河谷、盐湖与深井各给制盐人带来什么条件？比较运卤的距离和水分蒸发所用的热源。','四川井盐 河东池盐 芒康井盐晒制'],
 ['出了盐场以后','从驮运歌调、黄河号子和水乡木船认识三类运货方式。要复原一条具体盐路，还得寻找运单、地方志或商号账本。','冕宁赶马调 黄河号子 竹泓木船']]},
 {id:'temples',name:'江南的庙会',image:'dragonboat',kicker:'地方信俗',intro:'从上海老城厢走到太湖水乡，看看一场庙会如何把街道、河道和庙宇连在一起。',groups:[
 ['同一座城，不同的会期','把活动地点、神诞日期、主办者分开记。城隍寿面分给谁，龙华香市又吸引谁来？','上海城隍华诞 上海龙华庙会 金泽庙会'],
 ['同名的“圣堂”','三林与苏州的圣堂各有所指。比较两地的主祀对象和行进路线，再看龙队怎样进入街巷。','三林塘圣堂庙会 苏州圣堂庙会 浦东绕龙灯'],
 ['水上的会场','如果船既是交通工具又是仪式的一部分，哪里才是庙会的边界？','网船会 罗店划龙船习俗 水乡社戏 海宁潮神祭祀']]},
 {id:'incense',name:'进香路上',image:'hero',kicker:'仪式与组织',intro:'从香火、器物和沿途的分工入手，读懂进香、分香与绕境的区别。',groups:[
 ['出发前，先问去哪里','同一支队伍可以在沿途绕境，又去别处进香。注意记录当地人怎样称呼每段行程。','进香 绕境 分香 刈火 妈祖信俗'],
 ['队伍里，谁在做什么','先找出由谁携带器物、谁负责接待。北方香会和台湾进香队伍有各自的称谓。','神轿 香担 香灯脚 进香旗 香会 会首 茶棚 妙峰山庙会'],
 ['回到庙里','从一个人的心愿，到请来一班戏，这中间多了哪些参与者？','许愿 掷筊 还愿 酬神戏 神庙戏台']]},
 {id:'objects',name:'年画里的地方',image:'lanterns',kicker:'民间美术',intro:'画面上的人物和色彩只是开头。沿着纸张、画版与作坊，再读一遍年画。',groups:[
 ['从门户看图像','先看张贴的位置与人物朝向，再比较相同题材到了不同地方如何重新构图。','门神 木版年画 佛山木版年画 武强木版年画'],
 ['从画稿到成品','找出轮廓线与色块交叠的地方，分辨哪部分用版印，哪部分靠手绘。','高密扑灰年画 杨柳青年画 绵竹木版年画'],
 ['作坊怎样接力','一张画经过哪些人手？从原料产地到年画街，把每道工序放回它所在的地方。','滩头木版年画 桃花坞年画 雕版印刷']]},
 {id:'shanghai',name:'上海百工与市声',image:'craft',kicker:'城市生活',intro:'从黄浦江边的劳动节拍到弄堂里的饭桌，一条读懂上海日常生活的线索。',groups:[
 ['听见做工的人','比较码头上的齐声发力、书桌旁的帮腔和龙队的锣鼓，看看人如何靠声音协作。','上海港码头号子 浦东宣卷 浦东绕龙灯 沪谚'],
 ['手里的材料','丝、棉、绒线与黄草有怎样不同的手感？贴近看材料，再后退看图案。','顾绣 上海绒绣 乌泥泾棉纺织 徐行草编 嘉定竹刻'],
 ['从弄堂走到老城厢','一份点心的叫法、一张糖纸和一处老店地址，都可能成为城市生活史的线索。','石库门 上海本帮菜 南翔小笼馒头 上海梨膏糖 豫园灯会']]}
];
for(const t of topics)t.titles=[...new Set(t.groups.flatMap(g=>g[2].split(' ')))];
let variants={};
export const normalize=value=>String(value??'').normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f\s'’·.()（）\-—–‐_]/g,'').replace(/[\u3400-\u9fff]/g,c=>variants[c]||c);
export const cleanURL=url=>url.replace(/^http:/,'https:').replace(/(?:\.html)?\/?$/,'');
export function prepare(data){
  variants=data.variants||{};
  const records=data.entries;
  const ids=new Map(records.map(e=>[e.id,e]));
  const sources=new Map(data.sources.map(s=>[s.id,s]));
  const names=new Map(), groups=new Map(), urls=new Map();
  for(const e of records){
    e.links=new Set();
    e.key=normalize(e.title);
    e.serial=normalize(e.number);
    e.alt=(e.aliases||[]).map(normalize);
    e.latin=normalize(e.pinyin||e.roman);
    e.initials=(e.pinyin||e.roman||'').trim().split(/[\s'’]+/).map(x=>normalize(x)[0]).join('');
    e.search=normalize([e.title,...e.aliases||[], e.category,e.region,e.number,e.protectionUnit,e.batch,e.detail,e.summary,e.question,...e.practices||[]].join('|'));
    if(e.type==='catalogue'){
      urls.set(cleanURL(e.url),e);
      if(!groups.has(e.number))groups.set(e.number,[]);
      groups.get(e.number).push(e);
    }else{
      names.set(e.title,e);
      e.guides=topics.filter(t=>t.titles.includes(e.title));
      e.citedBy=[];
    }
  }
  const join=(a,b)=>{if(a&&b){a.links.add(b.id);b.links.add(a.id)}};
  for(const e of names.values()){
    for(const id of e.sourceIds)join(e,urls.get(cleanURL(sources.get(id).url)));
    for(const title of e.related||[]){
      const other=names.get(title);
      if(other&&!other.related.includes(e.title))other.citedBy.push(e.id);
    }
  }
  for(const e of urls.values()){
    const [,a,b]=/^([^（]+)(?:（(.+)）)?$/.exec(e.title)||[];
    for(const title of [a,b]) join(e,names.get(title?.trim()));
  }
  return {ids,names,sources,groups};
}
export function makeQuery(query){
  const q=normalize(query).replace(/([nl])v/g,'$1u');
  const terms=query.trim().split(/[\s，,、]+/).map(normalize).filter(Boolean);
  return {q,terms};
}
function rank(e,word){
  if(e.key===word)return 100;
  if(e.alt.includes(word)||e.latin===word||e.serial===word)return 95;
  if(e.key.startsWith(word))return 80;
  if(e.key.includes(word))return 70;
  if(e.alt.some(a=>a.includes(word)))return 65;
  if(e.latin.startsWith(word)||(word.length>1&&e.initials===word))return 60;
  if(e.latin.includes(word))return 50;
  if(e.search.includes(word))return 30;
  return 0;
}
export function filterEntries(entries,state,favorites=new Set()){
  const {q,terms}=makeQuery(state.query||'');
  const scores=new Map();
  const bySerial=/^(?:i{1,3}|iv|vi{0,3}|ix|x)\d+$/.test(q);
  const result=entries.filter(e=>{
    if((state.scope&&state.scope!=='all'&&e.type!==state.scope)||(state.category&&e.category!==state.category)||(state.region&&!e.region.includes(state.region))||(state.favorites&&!favorites.has(e.id))||(state.batch&&!e.batch?.startsWith(state.batch))||(state.number&&e.number!==state.number)||(state.edition&&e.edition!==state.edition))return false;
    if(!q)return true;
    if(bySerial)return e.serial===q;
    let score=rank(e,q);
    if(!score&&terms.length>1&&!/^[a-z]+$/.test(q)){
      const ranks=terms.map(term=>rank(e,term));
      if(ranks.every(Boolean))score=ranks.reduce((a,b)=>a+b,0)/ranks.length;
    }
    if(!score)return false;
    scores.set(e.id,score+(e.type==='folklore'?4:0));
    return true;
  });
  if(state.sort==='pinyin')result.sort((a,b)=>a.latin.localeCompare(b.latin)||a.title.localeCompare(b.title,'zh-CN'));
  else if(q)result.sort((a,b)=>scores.get(b.id)-scores.get(a.id));
  else if(!state.favorites&&state.scope!=='catalogue') result.sort((a,b)=>(b.edition||0)-(a.edition||0));
  return result;
}
export function pageNumbers(current,total){return [...new Set([1,current-1,current,current+1,total])].filter(n=>n>0&&n<=total).sort((a,b)=>a-b);}
