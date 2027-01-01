(function(){
/* 〇〇大吉の〇〇, ひとこと, 句, [願望,仕事,健康,待人] */
var R=[
['いちばん','言うことなし。いつもどおりのあなたで、いい一年になります。','初日さす\nいつもの道が\n光りだす',['思ったより早くかなう','いつもどおりで十分','よく笑えばよし','笑顔でやって来る']],
['絶好調','忙しくなったら、「盛り上がってきたな」と言ってみる。だんだん、そんな気がしてきます。','山ひとつ\n越えればそこに\n宴あり',['忙しい中でかなう','仲間がふえる','まず寝てから考える','友をつれて来る']],
['健康','ひつじを数える前に、眠れる一年です。','ひつじより\n先に眠った\n冬の夜',['寝て待てばかなう','朝のほうがはかどる','ふとんが一番の薬','夢の中にも来る']],
['満点','何かをがんばる前から、もう満点です。','そのままで\n花まる咲いた\n雪の朝',['もう半分かなっている','背のびはいらない','今のままでよし','今のあなたに会いに来る']],
['ひらめき','遠回りした道に、いいものが落ちています。','寄り道の\n先で見つけた\n福の種',['遊んでいるうちにかなう','思いつきが当たる','歩けばさらによし','寄り道の先にいる']],
['ごちそう','おいしい物といい知らせが、二度ずつ届きます。','ゆげ立てて\n二度よそわれる\n福の飯',['二つまとめてかなう','二度めがうまくいく','腹八分でおかわり','二人そろって来る']],
['笑顔','あなたが笑うと、まわりの人も笑っています。','門松も\nつられて笑う\n声がする',['笑っている間にかなう','冗談が助けになる','笑いじわは福のしるし','笑い声を聞いて来る']],
['ごほうび','休むのも予定のうち。先に書いた人の勝ちです。','急ぐ日は\n茶をもう一つ\nいれてから',['急がなければかなう','休みを先に決める','お茶の時間を大切に','少しおくれて来る']],
['仲間','あたたかい人が集まってきます。あなたが、あたたかいからです。','寄り合えば\n雪の夜さえ\nあたたかい',['人の助けでかなう','手を借りてよし','首と足をあたためる','手みやげを持って来る']],
['復活','うまくいかない日も、ひと晩寝れば元どおり。立ち直りの早い一年です。','ひと眠り\n覚めればもとの\n青い空',['やり直してかなう','いったん閉じて開く','早寝で元どおり','忘れたころに来る']],
['はじまり','気になっていたことが、今年はするりと始まります。','まっさらな\n雪に一つの\n足のあと',['始めたらかなう','五分だけやってみる','軽い運動がよし','こちらから行けば会える']],
['再会','会いたかった人に、思わぬ所で会えます。','曲がり角\nなつかしい声\n春の風',['思わぬ所でかなう','立ち話から進む','外の空気がよし','角を曲がった先にいる']]];
var GOOD=['すべての運、最高です。','仕事運、最高です。','健康運、最高です。','自分らしさ、満点です。','アイデア運、最高です。','食べ物運、最高です。','家庭運、最高です。','くつろぎ運、最高です。','人との縁、最高です。','立ち直り運、最高です。','挑戦運、最高です。','出会い運、最高です。'];
var LK=['みかん','赤いペン','まるい眼鏡','あたたかいお茶','毛糸のくつした','消しゴム','おにぎり','ふかふかの毛布','いつもと違う道','口笛','焼きいも','早おき'];
var GIFT=['ここまで遊んでくれて、ありがとうございます。とてもうれしいです。','また来てくれましたね。それだけで、いい日です。','今日のあなたも、100点満点です。','今日は、あたたかい飲み物がおすすめです。','だれかに「ありがとう」と言うと、今日の運勢が1つ上がります。','となりの人にも、引いてもらってください。福は、分けるとふえます。','肩の力を、ふっとぬいてみませんか。それだけで、顔がやわらぎます。','この封筒を開けた人は、好奇心大吉です。','ひつじたちが、あなたの名前をおぼえました。','今夜は、いつもより少し早くおふとんへ。いい夢が待っています。','大吉は、何回引いても大吉です。えんりょは、いりません。','さっき笑ったその顔が、いちばんの福です。'];
var FACE=['くすぐったいです。','坊主頭は、いつもどおりです。','眼鏡は、くもっていません。','この羊毛、とてもあたたかいです。','そんなに見られると、てれます。'];
var DAY={'1-1':'元日の初詣です。','1-2':'初夢は見られましたか。','1-3':'三が日も、あとすこし。','2-3':'今日は節分です。','3-3':'今日はひな祭りです。','12-31':'今年もおつかれさまでした。'};
var KAN=['一','二','三','四','五','六','七','八','九','十','十一','十二'],NEED=9,URL0='https://kawaitomohiro.github.io/omikuji-2027/';
var KEY='yomo2027',A='ひつじどし',mem={},$=function(i){return document.getElementById(i)},W=window.World,S=window.Sound,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function load(){try{return JSON.parse(localStorage.getItem(KEY))||mem}catch(e){return mem}}
function save(o){mem=o;try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function today(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function rest(s){return new Promise(function(ok){setTimeout(ok,s*1000)})}
/* ---- 毎回かわる演出。同じものが続かないよう、ひとまわりするまで重ねて出さない ---- */
var VA={sora:{yoake:'夜明け前の参道',sakura:'桜の参道',hotaru:'ほたるの参道',momiji:'もみじの参道',yuki:'大雪の参道',hoshi:'星空の参道'},
 koto:{gyoretsu:'ひつじの行列',nozoki:'鳥居のかげのひつじ',tsuru:'折り鶴の群れ',hoshi:'流れ星',hikari:'ふしぎな灯り'},
 hiki:{tutu:'おみくじ筒',keito:'毛糸玉',suzu:'大きな鈴',hitsuji:'ひつじ選び'},
 hiraki:{ori:'折り紙のおみくじ',maki:'巻物のおみくじ',mai:'舞うおみくじ'},
 owari:{hatsuhi:'初日の出',hanabi:'花火',unkai:'富士と雲海',sakura:'桜吹雪',tsuru:'千羽鶴',hitsuji:'ひつじ日和',hoshi:'流れ星の夜'}},
 TOTAL=25,V=null,nextV=null;
function bag(k,all,not){var s=load(),b=s.bag=s.bag||{},q=(b[k]||[]).filter(function(x){return all.indexOf(x)>=0});not=[].concat(not==null?[]:not);
 if(!q.length){q=all.slice();for(var i=q.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=q[i];q[i]=q[j];q[j]=t}}
 if(q.every(function(x){return not.indexOf(x)>=0}))q=q.concat(all.filter(function(x){return q.indexOf(x)<0&&not.indexOf(x)<0}));
 var c=0;while(c<q.length-1&&not.indexOf(q[c])>=0)c++;var v=q.splice(c,1)[0];b[k]=q;save(s);return v}
function choose(){var v={},s=load(),first=!s.days&&!window.__pick;for(var k in VA)v[k]=bag(k,Object.keys(VA[k]),[V&&V[k]].concat(k==='koto'&&['sakura','momiji','yuki'].indexOf(v.sora)>=0?'hoshi':[]));if(first){v.sora='yoake';v.hiki='tutu';v.hiraki='ori';v.owari='hatsuhi'}var f=window.__pick||{};for(k in f)v[k]=f[k];return v}
var OW={hatsuhi:'hatsuhi',hanabi:'hanabi',unkai:'unkai',sakura:'keidai_sakura',tsuru:'hatsuhi',hitsuji:'unkai',hoshi:'keidai_hoshi'};
function met(k,v){var s=load(),g=s.vis||(s.vis=[]),id=k+'-'+v;if(g.indexOf(id)<0){g.push(id);save(s)}}
function prep(){if(!nextV){nextV=choose();if(three)W.ready(nextV.sora).catch(function(){});else new Image().src='img/'+(nextV.sora==='yoake'?'sando':'sando_'+nextV.sora)+'.jpg'}return nextV}

var XM=/[?&]x\b/.test(location.search);
var SC=['top','gate','walk','counter','hiku','cabinet','paper','openbox','xp','yomi','after','tsugi'];
function show(){var a=[].slice.call(arguments);SC.forEach(function(x){var e=$(x),v=a.indexOf(x)<0;if(e.hidden&&!v){e.classList.remove('in');void e.offsetWidth;e.classList.add('in')}e.hidden=v})}
var st;function say(t){$('say').textContent=t;clearTimeout(st);st=setTimeout(function(){$('say').textContent=''},3000)}

/* 音 */
$('snd').onclick=function(){var on=S.toggle();this.setAttribute('aria-pressed',on);this.textContent=on?'音を止める':'音を出す';S.play('suzu')};

/* トップ */
(function(){var d=new Date(),h=d.getHours();$('hello').innerHTML=(h<4?'夜ふかしですね。':h<11?'おはようございます。':h<17?'こんにちは。':'こんばんは。')+'<br>'+(DAY[(d.getMonth()+1)+'-'+d.getDate()]||'来てくれて、うれしいです。')})();
var three=false,lost=0;try{lost=+sessionStorage.getItem('yomoLost')||0}catch(e){lost=2}
try{three=lost<2&&W.init($('gl'),$('stage'))}catch(e){}
var ready=three?Promise.race([W.load(function(){}).catch(function(){three=false}),rest(25).then(function(){if(!W.ok)three=false})]):Promise.resolve();
W.on('lost',function(){three=false;try{sessionStorage.setItem('yomoLost',lost+1);location.reload()}catch(e){$('gl').hidden=true}});
function next(){if(!three)$('gl').hidden=true;var s=load();if(R[s.n]&&s.seen===0){cur=s.n;V=choose();V.hiraki=s.hr||V.hiraki;V.owari=s.ow||V.owari;cabinet()}else if(s.open){prep();walk()}else{prep();gate()}}
var slowMsg=setTimeout(function(){$('hello').textContent='もうすぐ、着きます。'},5000);
Promise.all([rest(window.__noSplash?0:2.6),ready]).then(function(){clearTimeout(slowMsg);next()});

/* 合言葉 */
var inp='',lock=false,hints=0;
function slots(){var h='';for(var i=0;i<5;i++)h+='<span>'+(inp[i]||'')+'</span>';$('slots').innerHTML=h}
function gate(){inp='';slots();show('gate');setTimeout(function(){if(!S.on&&!$('gate').hidden)say('音を出すと、境内の音が聞こえます。')},900)}
'どうひまじさしとつる'.split('').forEach(function(c){var b=document.createElement('button');b.textContent=c;b.onclick=function(){
 if(lock||inp.length>4)return;inp+=c;S.play('tap');slots();if(inp.length<5)return;lock=true;
 if(inp===A){$('msg').textContent='ようこそ。どうぞ、お入りください。';S.play('suzu');S.play('taiko');setTimeout(function(){var s=load();s.open=1;save(s);lock=false;walk()},1100)}
 else{$('msg').textContent='おしい。もう一度どうぞ。';$('slots').classList.add('shake');setTimeout(function(){$('slots').classList.remove('shake');inp='';slots();lock=false},700)}};$('keys').appendChild(b)});
$('del').onclick=function(){if(!lock){inp=inp.slice(0,-1);slots()}};
$('hint').onclick=function(){hints++;$('msg').textContent=hints%2?'赤い字を、右から読んでみると…':'今年の干支を、ひらがな5文字で。'};

/* 参道 */
var flat=0,arriving=false;
var busy=false;
function walk(){if(busy)return;busy=true;arriving=false;flat=0;V=prep();nextV=null;fx('');W.bare=0;$('bar').style.transform='scaleX(0)';$('wmsg').textContent='参道を、お進みください。';$('prev').hidden=!(R[load().n]&&load().seen);
 var wait=setTimeout(function(){say('参道を、ととのえています。')},700);
 (three?W.theme(V.sora).then(function(k){V.sora=k}):Promise.resolve()).then(function(){clearTimeout(wait);busy=false;if($('say').textContent.indexOf('ととのえて')>0)$('say').textContent='';document.body.classList.remove('dawn','gold','dim','niji');$('more').hidden=true;scrollTo(0,0);show('walk');
  if(three){W.event(V.koto==='hoshi'?null:V.koto,{gyoretsu:8.6,nozoki:1.9,tsuru:6,hikari:7}[V.koto]);evDone=false;W.resetWalk();W.sun=0;W.to('walk',1)}else bg(V.sora==='yoake'?'sando':'sando_'+V.sora);met('sora',V.sora)})}
var evDone=false,EV={gyoretsu:'ひつじの行列が、通ります。',nozoki:'だれか、のぞいています。',tsuru:'折り鶴が、飛んでいきます。',hikari:'灯りが、ついてきます。',hoshi:'流れ星です。願いごとを、どうぞ。'};
W.on('event',function(k){said1(k);S.play({gyoretsu:'mee',nozoki:'suzu',tsuru:'crane',hikari:'star'}[k])});
function said1(k){evDone=true;say(EV[k]);met('koto',k)}
$('prev').onclick=function(){if(three)W.event(null);result(load().n,false)};
var press=0;
function down(e){if($('walk').hidden)return;if(e.pointerId!=null&&e.target.setPointerCapture)try{e.target.setPointerCapture(e.pointerId)}catch(x){}press=Date.now();$('go').classList.add('on');if(three){W.stepOnce();W.walk(true)}else flatStep()}
function up(){if(!press)return;press=0;$('go').classList.remove('on');W.walk(false)}
$('go').addEventListener('pointerdown',down);$('go').addEventListener('click',function(e){if(e.detail===0){if(three)W.stepOnce();else flatStep()}});
$('go').addEventListener('contextmenu',function(e){e.preventDefault()});
['pointerup','pointercancel','blur'].forEach(function(k){addEventListener(k,up)});
function flatStep(){flat++;S.play('step');$('bar').style.transform='scaleX('+Math.min(1,flat/8)+')';if(flat>=8)arrive()}
var said=0;
W.on('step',function(){S.play('step')});W.on('lamp',function(){S.play('lamp')});
W.on('progress',function(p){if(!$('walk').hidden){$('bar').style.transform='scaleX('+p+')';var m=p*W.END;if(!evDone&&V&&V.koto==='hoshi'&&m>5.5){said1('hoshi');S.play('star');fx('hoshi',3)}var t=m<8.3?'参道を、お進みください。':m<10.2?'鳥居を、くぐりました。':m<18?'灯ろうが、ともりました。':m<23?'お社が、見えてきました。':'お社に、着きました。';if($('wmsg').textContent!==t)$('wmsg').textContent=t}});
W.on('arrive',arrive);
function arrive(){if(arriving)return;arriving=true;W.walk(false);S.play('bell');rest(.5).then(counter)}
$('skip').onclick=arrive;

/* 筒を振る */
var drawing=false,flatShake=0;
function counter(){met('hiki',V.hiki);if(V.hiki!=='tutu')return hiku();W.bare=0;tube()}
function tube(){drawing=false;flatShake=0;show('counter');$('shk').disabled=false;$('cmsg').textContent='筒を持って、振ってください。';if(three)W.to('counter',1.1);else bg('juyosho');
 var touch='ontouchstart' in window&&window.DeviceMotionEvent;$('tilt').hidden=!touch||motion}
function bg(n){$('stage').style.backgroundImage='url(img/'+n+'.jpg)'}
var stageEl=$('stage'),last=null;
function pos(e){var r=stageEl.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]}
stageEl.addEventListener('pointerdown',function(e){if(e.target.closest&&e.target.closest('#prop'))return;var p=pos(e);if(!$('walk').hidden){down(e);return}
 if(!$('counter').hidden&&three){var h=W.hitDoll(p[0],p[1]);if(h){W.nudge();touchDoll(h.u,1-h.v);return}last=p;W.hold(true);try{stageEl.setPointerCapture(e.pointerId)}catch(x){}}
 else if(!$('cabinet').hidden&&!$('dopen').hidden&&three&&W.hitDrawer(p[0],p[1],cur))openDrawer()});
stageEl.addEventListener('pointermove',function(e){var p=pos(e);if(three)W.look(p[0]*2-1,p[1]*2-1);if(last){W.drag(p[0]-last[0],p[1]-last[1]);last=p;enough()}});
['pointerup','pointercancel'].forEach(function(k){addEventListener(k,function(){if(last){last=null;W.hold(false)}})});
$('shk').onclick=function(){if(drawing)return;if(three)W.jolt(1);else{flatShake+=2.6;S.play('rattle',.7)}setTimeout(enough,260)};
W.on('rattle',function(v){S.play('rattle',v);if(navigator.vibrate&&!calm)try{navigator.vibrate(12)}catch(e){}enough()});W.on('thud',function(){S.play('thud')});W.on('slide',function(){S.play('slide')});W.on('clack',function(){S.play('clack');if(navigator.vibrate)try{navigator.vibrate([30,40,60])}catch(e){}});
W.on('drawer',function(){S.play('drawer')});W.on('paper',function(){S.play('paper')});
var motion=false,g0=null;
function onMotion(e){if($('counter').hidden||drawing)return;var a=e.accelerationIncludingGravity;if(!a||a.x==null)return;if(g0){var d=Math.abs(a.x-g0[0])+Math.abs(a.y-g0[1])+Math.abs(a.z-g0[2]);if(d>11){W.jolt(Math.min(1.3,d/22));enough()}}g0=[a.x,a.y,a.z]}
$('tilt').onclick=function(){var ok=function(){motion=true;addEventListener('devicemotion',onMotion);$('tilt').hidden=true;if(!drawing)$('cmsg').textContent='スマホを、しゃかしゃか振ってください。'},ng=function(){$('tilt').hidden=true;if(!drawing)say('指で振っても、引けます。')};
 try{if(DeviceMotionEvent.requestPermission)DeviceMotionEvent.requestPermission().then(function(r){r==='granted'?ok():ng()}).catch(ng);else ok()}catch(e){ng()}};
var cur=0,replay=false;
function enough(){if(drawing||$('counter').hidden)return;var e=three?W.energy():flatShake;if(e>NEED){drawing=true;last=null;pull();return}if(e>NEED*.62)$('cmsg').textContent='もう少しで、出てきます。';else if(e>NEED*.2)$('cmsg').textContent='からから、鳴っています。'}
function pick(){var s=load(),n=bag('n',R.map(function(_,i){return i}),(s.got||[]).length<12?(s.got||[]).concat(s.n):s.n);s=load();var got=s.got||[];if(got.indexOf(n)<0)got.push(n);s.got=got;s.n=n;s.day=today();s.seen=0;s.days=(s.days||0)+1;s.gold=Math.random()<.12?1:0;s.niji=Math.random()<.05?1:0;s.hr=V.hiraki;s.ow=V.owari;save(s);var lk=bag('lk',LK.map(function(_,i){return i})),tg=bag('tg',window.TSUGE.map(function(_,i){return i}));s=load();s.lk=lk;s.tg=tg;save(s);if(three)W.scene(OW[V.owari]);else new Image().src='img/'+OW[V.owari]+'.jpg';return n}
function pull(){cur=pick();var s=load(),no='第'+KAN[cur]+'番';$('shk').disabled=true;$('tilt').hidden=true;$('cmsg').textContent='出ます。';$('counter').classList.add('wait');
 (three?W.stick(KAN[cur]+'番',s.gold):rest(1)).then(function(){$('cmsg').textContent=s.gold?no+'。金の棒です、めずらしい。':no+'が、出ました。';if(s.gold)haku(26);return rest(three?1.9:1.2)}).then(function(){$('counter').classList.remove('wait');cabinet()})}

/* ---- 毛糸玉・鈴・ひつじ ---- */
var hk={};
function hiku(){var k=V.hiki,m=$('prop');drawing=false;m.className=k;$('hgo').disabled=false;$('hgo').hidden=k==='hitsuji';hk={k:k,p:0};
 if(three){W.bare=k==='keito'||k==='hitsuji'?2:0;W.to(k==='suzu'?'hall':'counter',1.1)}else bg(k==='suzu'?(V.sora==='yoake'?'keidai':'keidai_'+V.sora):'juyosho');
 if(k==='keito'){$('hmsg').textContent='毛糸を、引いてください。';$('hgo').textContent='毛糸を引く';m.innerHTML='<svg id="ito" aria-hidden="true"><path class="s"/><path class="y"/><path class="t"/></svg><img id="tama" src="img/keito.webp" alt="毛糸玉" draggable="false">';yarn()}
 if(k==='suzu'){$('hmsg').textContent='綱を、左右にふってください。';$('hgo').textContent='鈴を鳴らす';m.innerHTML='<img id="rin" src="img/suzu.webp" alt="大きな鈴" draggable="false">';hk.a=hk.v=0;hk.t=null}
 if(k==='hitsuji'){$('hmsg').textContent='ひつじを、1ぴき選んでください。';m.innerHTML=[0,1,2,3,4].map(function(i){return'<button class="hj h'+i+'" aria-label="'+(i+1)+'ばんめのひつじ"><img src="img/hitsuji.webp" alt="" draggable="false"></button>'}).join('');[].forEach.call(m.children,function(b){b.onclick=function(){choice(b)}});S.play('mee')}
 m.hidden=false;show('hiku');if(k==='suzu')swing(hk)}
/* 糸の形：引いた長さだけ、台の上に輪になってたまる */
function yarn(){var b=stageEl.getBoundingClientRect(),w=b.width,h=b.height,P=[],i,r=Math.min(w*.31,h*.17),cx=w*.5,cy=h*.43;$('tama').style.cssText='width:'+2*r+'px;height:'+2*r+'px;left:'+(cx-r)+'px;top:'+(cy-r)+'px';
 var sv=$('ito');sv.setAttribute('viewBox','0 0 '+w+' '+h);P.push([cx-r*.5,cy+r*.7]);var A=Math.random()*6;for(i=1;i<=210;i++){var t=i/210,a=A+i*.36+Math.sin(i*.17)*.5,R0=w*(.13+.11*Math.sin(i*.083)+.07*Math.sin(i*.19+2));P.push([cx+Math.cos(a)*R0+Math.sin(i*.047+A)*w*.13,cy+r*1.02+h*.06+Math.sin(a)*R0*.34+Math.cos(i*.06)*h*.016])}
 var d='M'+P[0];for(i=1;i<P.length-1;i++)d+='Q'+P[i].map(f1)+' '+[(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2].map(f1);[].forEach.call(sv.children,function(q){q.setAttribute('d',d)});hk.L=sv.children[0].getTotalLength();hk.r=r;wind(0)}
function f1(x){return Math.round(x*10)/10}
function wind(p){hk.p=Math.min(1,p);var k=hk.p,L=hk.L,c=$('ito').children;c[0].style.strokeDasharray=c[1].style.strokeDasharray=L*k+' '+L;var n=Math.floor(L*k/11),q='';for(var i=0;i<n;i++)q+='4 7 ';c[2].style.strokeDasharray=n?q+'0 '+L:'0 '+L;c[2].style.opacity=n?1:0;
 $('tama').style.transform='translateY('+hk.r*(1-size(k))*.72+'px) rotate('+k*1500+'deg) scale('+size(k)+')';if(k>.66&&$('hmsg').textContent.indexOf('何か')<0)$('hmsg').textContent='中に、何か見えてきました。';if(k>=1)found()}
function size(k){return Math.sqrt(1-.88*k)}
function swing(me){var l=performance.now();(function g(t){if(hk!==me||$('prop').hidden)return;var dt=Math.min(.04,Math.max(0,(t-l)/1000));l=t;var to=me.t==null?0:me.t;me.v+=((to-me.a)*(me.t==null?26:90)-me.v*(me.t==null?1.5:9))*dt;var o=me.a;me.a=Math.max(-.5,Math.min(.5,me.a+me.v*dt));
 if(o*me.a<0&&Math.abs(me.v)>.55&&t-(me.l||0)>170){me.l=t;S.play('gara',Math.min(1,Math.abs(me.v)/2.2));if(navigator.vibrate&&!calm)try{navigator.vibrate(15)}catch(e){}if(!drawing){me.p+=.17;$('hmsg').textContent=me.p>.6?'もう少しで、とどきます。':'がらん、がらん。';if(me.p>=1)found()}}
 $('rin').style.transform='rotate('+me.a*.62+'rad)';requestAnimationFrame(g)})(l)}
(function(){var l=null,m=$('prop');m.addEventListener('pointerdown',function(e){e.stopPropagation();if(hk.k==='hitsuji')return;l=[e.clientX,e.clientY];hk.x=e.clientX;try{m.setPointerCapture(e.pointerId)}catch(x){}});
 m.addEventListener('pointermove',function(e){if(!l||drawing)return;var d=Math.hypot(e.clientX-l[0],e.clientY-l[1]);l=[e.clientX,e.clientY];if(hk.k==='keito'){hk.d=(hk.d||0)+d;if(hk.d>70){hk.d=0;S.play('yarn')}wind(hk.p+d/1900)}else if(hk.k==='suzu')hk.t=Math.max(-.5,Math.min(.5,(hk.x-e.clientX)/stageEl.clientWidth*1.5))});
 ['pointerup','pointercancel'].forEach(function(k){addEventListener(k,function(){l=null;if(hk.k==='suzu')hk.t=null})})})();
$('hgo').onclick=function(){if(drawing)return;if(hk.k==='keito'){if(hk.go)return;hk.go=1;var a=hk.p,me=hk;S.play('yarn');anim(.45,function(k){if(hk===me&&!drawing)wind(Math.max(hk.p,a+.15*io(k)))}).then(function(){me.go=0})}else if(hk.k==='suzu'){hk.v+=(hk.v<0?-1:1)*2.6}};
function choice(b){if(drawing)return;S.play('mee');[].forEach.call($('prop').children,function(x){x.classList.add(x===b?'on':'off')});$('hmsg').textContent='めぇ。この子ですね。';found(1.5)}
function found(sec){if(drawing)return;drawing=true;hk.t=null;$('hgo').disabled=true;cur=pick();var s=load(),no='第'+KAN[cur]+'番',d=document.createElement('div');d.className='fuda'+(s.gold?' kin':'');d.innerHTML='<span>'+no+'</span>';
 rest(calm?.2:sec||.35).then(function(){$('hmsg').textContent=s.gold?no+'、金の札です。':no+'の札が、出ました。';$('prop').appendChild(d);S.play('clack');if(s.gold)haku(26);return rest(1.9)}).then(function(){if(V.hiki==='hitsuji'){$('prop').hidden=true;W.bare=0;cabinet()}else{d.classList.add('ku');return rest(calm?.1:.5).then(function(){$('prop').hidden=true;S.play('paper');folded(cur,true)})}})}

/* 引き出し */
function cabinet(){var no='第'+KAN[cur]+'番';show('cabinet');$('dopen').hidden=true;$('dmsg').textContent='引き出しを、さがします。';
 (three?W.cabinet(cur):rest(.6)).then(function(){$('dmsg').textContent=no+'の引き出しです。';$('dopen').hidden=false})}
function openDrawer(){if($('dopen').hidden)return;$('dopen').hidden=true;$('dmsg').textContent='';(three?W.open(cur):rest(.3)).then(function(){folded(cur)})}
$('dopen').onclick=openDrawer;

/* 紙 */
function esc(t){return t}
function faces(n){var s=load(),r=R[n],d=(s.day||today()).split('-');function k(x){x=+x;return(x>=20?KAN[Math.floor(x/10)-1]:'')+(x>=10?'十':'')+(x%10?KAN[x%10-1]:'')}
 return['<div class="head fcx" style="display:flex;align-items:center;gap:18px"><p class="t v">羊毛みくじ</p><p class="n v" id="rs"'+(n>9?' style="font-size:28px"':'')+'>第'+KAN[n]+'番</p><div class="seal" aria-hidden="true">羊</div></div>',
 '<p class="v ku">'+r[2]+'</p>','<div class="kichi"><h2 id="rt"><span>'+r[0]+'</span><b>大吉</b></h2><p>'+GOOD[n]+'</p></div>','<p id="rb">'+r[1]+'</p>',
 '<dl class="it">'+['願望','仕事','健康','待人'].map(function(t,i){return'<dt>'+t+'</dt><dd>'+r[3][i]+'</dd>'}).join('')+'</dl>',
 '<div class="luck" style="display:flex;align-items:center;gap:20px"><p id="rl">幸を呼ぶ物<b>'+LK[s.lk||0]+'</b></p><p class="v" style="font-size:15px;line-height:1.5">令和'+k(+d[0]-2018)+'年<br>'+k(d[1])+'月'+k(d[2])+'日</p></div>']}
var pn=[];
function paper(n,flatNow){var f=faces(n),w=$('wrap'),par=w;w.innerHTML='';pn=[];document.body.classList.toggle('gold',!!load().gold);
 f.forEach(function(h,i){var p=document.createElement('div');p.className='pn p'+i+(i===5?' last':'');p.innerHTML='<div class="fc fr" style="--i:'+i+'">'+h+(i?'<i class="crease"></i>':'')+'</div><div class="fc bk" style="--i:'+(i+2)+'">'+(i===1?'<p class="cover">お み く じ</p>':'')+'</div>';
  if(flatNow){p.style.top='calc(var(--H)*'+i+')';w.appendChild(p)}else{par.appendChild(p);par=p}pn.push(p)});
 w.classList.toggle('flat',flatNow);w.style.height=flatNow?'calc(var(--H)*6)':'var(--H)';if(!flatNow)for(var i=1;i<6;i++)bend(i,1)}
/* k=1 折れている / k=0 ひらいた。山折り谷折りを交互に */
/* 2面めは手前に、3面めから先は裏に折れている。親の面がひらくまでは見えない所にあるので隠しておく */
function bend(i,k){var g=i<3?1:-1,a=178*k*g,p=pn[i],c1=pn[i+1];p.style.transform='translateZ('+(k*.6*g)+'px) rotateX('+a+'deg)';if(c1)c1.style.visibility=k>(i===1?.995:.004)?'hidden':'visible';var c=Math.cos(a*Math.PI/180),s=k<.01?0:(.06+.34*Math.abs(Math.sin(a*Math.PI/180)));p.children[0].style.setProperty('--s',c>0?s:.3);p.children[1].style.setProperty('--s',c<0?s*.6+.02:.3)}
function anim(sec,f){return new Promise(function(ok){var t0=null;sec=calm?.05:sec;(function g(t){if(t0==null)t0=t;var k=Math.min(1,(t-t0)/1000/sec);f(k);k<1?requestAnimationFrame(g):ok()})(performance.now())})}
function io(k){return k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2}
function fold(i,sec){var H=132,w=$('wrap');S.play('paper');return anim(sec,function(k){var e=io(k),b=k<1?Math.sin(k*Math.PI)*.012:0;bend(i,1-e+b*(1-e));w.style.height=H*(i+Math.max(0,Math.sin((e-.5)*Math.PI)))+'px';if(i>2)follow()})}
var hands=false;['touchstart','wheel','keydown','mousedown'].forEach(function(k){addEventListener(k,function(){if(opening)hands=true},{passive:true})});
function follow(){if(hands)return;var y=$('wrap').getBoundingClientRect().bottom+scrollY+26-innerHeight;if(y>scrollY)scrollTo(0,y)}
function home(){if(hands||scrollY<4)return Promise.resolve();var y0=scrollY;return anim(1.3,function(k){if(!hands)scrollTo(0,y0*(1-io(k)))})}
var opening=false;
function folded(n,direct){opening=false;met('hiraki',V.hiraki);var mk=V.hiraki==='maki';paper(n,mk);show('paper','openbox');scrollTo(0,0);var pad=Math.max(84,innerHeight*.5-66),w=$('wrap'),sc=1;$('paper').style.paddingTop=pad+'px';
 $('paper').classList.toggle('maki',mk);if(mk){w.style.height='0px';$('paper').style.setProperty('--jk','46px')}
 if(three&&!direct&&!mk){var r=W.slipRect(),W0=stageEl.clientWidth;sc=r.w*W0/w.offsetWidth;var y0=r.y*innerHeight-pad-66;W.hideSlip();anim(.9,function(k){var e=io(k);w.style.transform='translateY('+y0*(1-e)+'px) scale('+(sc+(1-sc)*e)+')';if(k===1)w.style.transform=''})}
 else{if(three)W.hideSlip();anim(.8,function(k){var e=io(k);$('paper').style.transform='scale('+(.35+.65*e)+')';$('paper').style.opacity=Math.min(1,k*2);if(k===1)$('paper').style.transform=$('paper').style.opacity=''})}
 $('omsg').textContent=mk?'ひもを、ときます。':V.hiraki==='mai'?'息を、ふきかけてください。':'心しずかに、お開きください。';$('unfold').textContent=mk?'巻物をひらく':V.hiraki==='mai'?'ふっ':'紙をひらく';
 $('unfold').disabled=true;rest(calm?.1:.9).then(function(){$('unfold').disabled=false})}
addEventListener('scroll',function(){if(!opening&&scrollY>60)$('more').hidden=true},{passive:true});
$('unfold').onclick=function(){if(opening)return;opening=true;hands=false;document.body.classList.add('dim');$('openbox').hidden=true;var p=$('paper'),a=parseFloat(p.style.paddingTop),b=Math.max(74,Math.min(110,innerHeight*.12));
 anim(1.2,function(k){p.style.paddingTop=a+(b-a)*io(k)+'px'});
 OP[V.hiraki]().then(function(){result(cur,true);return rest(calm?.1:1.1)}).then(home).then(function(){opening=false;if(document.documentElement.scrollHeight>innerHeight+60&&scrollY<60)$('more').hidden=false})};
var OP={
 /* 折り紙：一折りずつ */
 ori:function(){return fold(1,1.15).then(function(){return rest(calm?.1:.7)}).then(function(){S.play('taiko');
  return anim(1,function(k){bend(2,1-.2*io(k));$('wrap').style.height='264px'})}).then(function(){return rest(calm?.1:.75)}).then(function(){S.play('paper');dawn();return anim(1.1,function(k){var e=.2+.8*io(k);bend(2,1-e);$('wrap').style.height=132*(2+Math.max(0,Math.sin((e-.5)*Math.PI)))+'px'})})
  .then(function(){haku(load().gold?60:26);return rest(calm?.1:1.5)}).then(function(){return fold(3,.9)}).then(function(){return fold(4,.8)}).then(function(){return fold(5,.8)})},
 /* 巻物：軸がころがって、上からひらく */
 maki:function(){var w=$('wrap');function to(a,b,sec){S.play('paper');return anim(sec,function(k){var h=a+(b-a)*io(k);w.style.height=h+'px';$('paper').style.setProperty('--ro',f1(h*.9)+'px');$('paper').style.setProperty('--jk',Math.round(46-20*h/792)+'px');if(h>400)follow()})}
  return to(0,262,1.9).then(function(){return rest(calm?.1:.6)}).then(function(){S.play('taiko');return to(262,288,.8)}).then(function(){return rest(calm?.1:.7)}).then(function(){dawn();return to(288,396,1)}).then(function(){haku(load().gold?60:26);return rest(calm?.1:1.5)}).then(function(){return to(396,792,2.4)})},
 /* 舞う：六つに分かれて空を舞い、大吉がさいごに降りてくる */
 mai:function(){var w=$('wrap');paper(cur,true);w.style.height='792px';var P=pn.map(function(e,i){e.style.zIndex=i===2?9:i;return[0,0,i===2?180:(i%2?1:-1)*(150+i*40),i*132]});S.play('crane');
  function put(i,k,fly){var q=P[i],o=io(k),t=fly*6.28;pn[i].style.transform='translate3d('+f1(Math.cos(t+i*1.047)*Math.min(96,innerWidth*.24)*(1-o))+'px,'+f1((210-q[3]+Math.sin(t+i*1.047)*150)*(1-o))+'px,'+f1(120*(1-o))+'px) rotateX('+f1(q[2]*(1-o))+'deg) rotateZ('+f1((i%2?38:-32)*(1-o)+Math.sin(t+i)*9*(1-o))+'deg) scale('+(.46+.54*o)+')';pn[i].style.opacity=1}
  pn.forEach(function(e,i){e.style.opacity=0});
  return anim(1.5,function(k){pn.forEach(function(_,i){put(i,0,k);pn[i].style.opacity=Math.min(1,k*3)})}).then(function(){var n=0;return[0,1,5,4,3].reduce(function(q,i){return q.then(function(){S.play('paper');n++;var z=n;return anim(.62,function(k){put(i,k,1);for(var j=0;j<6;j++)if([0,1,5,4,3].indexOf(j)>=z||j===2)put(j,0,1+z*.3+k*.3)})})},Promise.resolve())}).then(function(){S.play('taiko');return anim(1.1,function(k){put(2,0,2.5+k*.5)})}).then(function(){dawn();return anim(1,function(k){put(2,k,3)})}).then(function(){pn.forEach(function(e){e.style.transform=e.style.opacity=e.style.zIndex=''});haku(load().gold?60:26);return rest(calm?.1:1.5)})}};
function dawn(){document.body.classList.remove('dim');document.body.classList.add('dawn');S.play('dawn');scene(true);if(three){W.dawn(1.8);anim(3.2,function(k){W.sun=Math.sin(Math.min(1,k*1.4)*Math.PI/2)*(1.5-.8*k)})}else bg(OW[V.owari]);
 if(!calm)anim(2.2,function(k){$('flash').style.opacity=(k<.22?k/.22:1-(k-.22)/.78)*.9})}
function haku(k){for(var i=0;i<k;i++){var p=document.createElement('i');p.className='haku';var q=stageEl.getBoundingClientRect();p.style.left=q.left+Math.random()*q.width*.96+'px';p.style.setProperty('--x',(Math.random()*120-60)+'px');p.style.setProperty('--r',Math.random());p.style.setProperty('--t',(4+Math.random()*3.5)+'s');p.style.animationDelay=Math.random()*1.4+'s';var z=5+Math.random()*7;p.style.width=z+'px';p.style.height=z*(.6+Math.random()*.6)+'px';document.body.appendChild(p);setTimeout(function(q){q.remove()},9500,p)}}

/* ---- 結果の景色 ---- */
var FX={c:null,p:[],k:'',until:0,run:false,im:{}};
function scene(first){var k=V.owari;if(first)met('owari',k);fx({hatsuhi:'kin',hanabi:'hanabi',unkai:'kin',sakura:'sakura',tsuru:'tsuru',hitsuji:'hitsuji',hoshi:'hoshi'}[k],7);if(k==='hanabi')[0,1.3,2.6,4.2].forEach(function(t){setTimeout(function(){if(FX.k==='hanabi')S.play('hanabi')},t*1000)});else if(k==='hoshi')S.play('star');else if(k==='tsuru')S.play('crane');else if(k==='hitsuji')S.play('mee');else S.play('koto');
 if(first&&load().niji){document.body.classList.add('niji');setTimeout(function(){say('虹が、出ました。とてもめずらしい。')},2600)}}
function fx(k,sec){FX.k=k;$('fx').style.zIndex=k==='hanabi'?1:4;if(!k||calm){FX.p=[];FX.k='';return}FX.until=performance.now()+sec*1000;FX.n=0;if(!FX.run){FX.run=true;FX.t=performance.now();requestAnimationFrame(fxLoop)}}
function img(n){if(!FX.im[n]){FX.im[n]=new Image();FX.im[n].src='img/'+n+'.webp'}return FX.im[n]}
function rd(a,b){return a+Math.random()*(b-a)}
function fxLoop(t){var c=$('fx'),b=stageEl.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1),w=b.width,h=b.height,x=c.getContext('2d');if(!x){FX.run=false;return}var dt=Math.min(.05,Math.max(0,(t-FX.t)/1000)),P=FX.p,live=t<FX.until&&FX.k;FX.t=t;
 if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);FX.n+=dt;
 function every(s){var k=Math.floor(FX.n/s),o=Math.floor((FX.n-dt)/s);return live&&(k!==o||FX.n===dt)}
 if(live){if(FX.k==='sakura'&&P.length<90&&every(.03))P.push({k:'pe',x:rd(-40,w),y:-20,vx:rd(10,60),vy:rd(70,150),r:rd(0,6),w:rd(-3,3),s:rd(6,13),l:12});
  if(FX.k==='kin'&&every(.06))P.push({k:'ki',x:rd(0,w),y:h+10,vx:rd(-12,12),vy:-rd(50,130),s:rd(1,3.2),l:rd(3,6),r:rd(0,6)});
  if(FX.k==='tsuru'&&every(.34))P.push({k:'ts',x:w+60,y:rd(h*.25,h*1.05),vx:-rd(110,190),vy:-rd(40,110),s:rd(34,82),l:9,r:rd(0,6)});
  if(FX.k==='hitsuji'&&every(.45))P.push({k:'hi',x:rd(10,w-10),y:-70,vx:rd(-14,14),vy:rd(70,120),s:rd(42,84),l:14,r:rd(0,6)});
  if(FX.k==='hoshi'&&every(.28))P.push({k:'st',x:rd(w*.2,w*1.3),y:rd(-40,h*.35),vx:-rd(260,520),vy:rd(150,300),s:rd(1.2,2.6),l:rd(.7,1.3)});
  if(FX.k==='hanabi'&&every(.62)){var X=rd(w*.12,w*.88),Y=rd(h*.1,h*.48),n=64,C=[['255,214,120','255,120,70'],['255,140,160','255,230,200'],['170,210,255','255,255,255'],['190,255,170','255,240,150']][Math.floor(Math.random()*4)],V0=rd(120,210)*Math.min(1,w/420+.2);for(var i=0;i<n;i++){var a=i/n*6.283,v=V0*(i%2?1:.62)*rd(.94,1.06);P.push({k:'ha',x:X,y:Y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,c:C[i%2],l:rd(1.3,1.9),s:1.7,o:[]})}P.push({k:'fl',x:X,y:Y,l:.35,vx:0,vy:0})}}
 for(i=P.length-1;i>=0;i--){var p=P[i];p.l-=dt;if(!p.m)p.m=p.l+dt;if(p.l<=0||p.y>h+90||p.x<-120||p.y<-130){P.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;var q=p.l/p.m;x.save();
  if(p.k==='pe'){p.r+=p.w*dt;p.x+=Math.sin(t/600+p.s)*24*dt;x.translate(p.x,p.y);x.rotate(p.r);x.scale(1,.45+.5*Math.abs(Math.sin(p.r*.8)));x.fillStyle=p.s>9?'#ffd3e0':'#ffb9cf';x.beginPath();x.moveTo(0,-p.s*.8);x.bezierCurveTo(p.s,-p.s*.7,p.s*.8,p.s*.7,0,p.s);x.bezierCurveTo(-p.s*.8,p.s*.7,-p.s,-p.s*.7,0,-p.s*.8);x.fill()}
  if(p.k==='ki'){x.globalAlpha=Math.min(1,q*3)*(.45+.55*Math.abs(Math.sin(t/260+p.r)));x.fillStyle='#ffe08a';x.shadowColor='#ffb52e';x.shadowBlur=8;x.beginPath();x.arc(p.x,p.y,p.s,0,7);x.fill()}
  if(p.k==='ts'||p.k==='hi'){var im=img(p.k==='ts'?'tsuru':'hitsuji');if(im.complete&&im.naturalWidth){x.translate(p.x,p.y+Math.sin(t/300+p.r)*5);x.rotate((p.k==='ts'?.18:0)+Math.sin(t/330+p.r)*.14);if(p.k==='hi'){x.strokeStyle='rgba(120,70,40,.55)';x.lineWidth=1;x.beginPath();x.moveTo(-p.s*.55,-p.s*.95);x.lineTo(0,-p.s*.2);x.lineTo(p.s*.55,-p.s*.95);x.stroke();x.fillStyle='#c8372a';x.beginPath();x.moveTo(-p.s*.62,-p.s*.92);x.quadraticCurveTo(0,-p.s*1.75,p.s*.62,-p.s*.92);x.quadraticCurveTo(0,-p.s*1.12,-p.s*.62,-p.s*.92);x.fill();x.fillStyle='#fff6e6';x.beginPath();x.moveTo(-p.s*.2,-p.s*1.01);x.quadraticCurveTo(0,-p.s*1.66,p.s*.2,-p.s*1.01);x.quadraticCurveTo(0,-p.s*1.06,-p.s*.2,-p.s*1.01);x.fill()}var W1=p.s,H1=p.s*im.naturalHeight/im.naturalWidth;x.drawImage(im,-W1/2,-H1/2,W1,H1)}}
  if(p.k==='st'){var g=x.createLinearGradient(p.x,p.y,p.x-p.vx*.26,p.y-p.vy*.26);g.addColorStop(0,'rgba(255,255,255,'+Math.min(1,q*2)+')');g.addColorStop(1,'rgba(160,200,255,0)');x.strokeStyle=g;x.lineWidth=p.s;x.lineCap='round';x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x-p.vx*.26,p.y-p.vy*.26);x.stroke()}
  if(p.k==='ha'){p.vx*=1-1.5*dt;p.vy=p.vy*(1-1.5*dt)+46*dt;p.o.push([p.x,p.y]);if(p.o.length>9)p.o.shift();x.globalCompositeOperation='lighter';x.strokeStyle='rgba('+p.c+','+Math.min(1,q*1.6)*.9+')';x.lineWidth=p.s;x.lineCap='round';x.beginPath();x.moveTo(p.o[0][0],p.o[0][1]);x.lineTo(p.x,p.y);x.stroke()}
  if(p.k==='fl'){g=x.createRadialGradient(p.x,p.y,0,p.x,p.y,130);g.addColorStop(0,'rgba(255,240,200,'+.7*q+')');g.addColorStop(1,'rgba(255,200,120,0)');x.globalCompositeOperation='lighter';x.fillStyle=g;x.fillRect(p.x-130,p.y-130,260,260)}
  x.restore()}
 if(!FX.k)P.length=0;if(P.length||live)requestAnimationFrame(fxLoop);else{FX.run=false;x.clearRect(0,0,w,h)}}

/* くわしい運勢（文は yomi.js） */
var IT=['願望','仕事','健康','待人','金運','学び','家庭','旅行','失せ物'];
function yomi(n){var y=window.YOMI[n],lk=load().lk||0;function h(t,b,c){return'<div class="yb '+(c||'')+'"><h3>'+t+'</h3>'+b+'</div>'}
 $('yomi').innerHTML='<p class="yt">くわしい運勢</p><p class="yn">第'+KAN[n]+'番　'+R[n][0]+'大吉</p>'
 +'<div class="tg"><h3>ひつじのお告げ</h3><p>'+window.TSUGE[load().tg||0]+'</p></div>'+h('総運',y.so.map(function(t){return'<p>'+t+'</p>'}).join(''))
 +h('今年のあなたの一文字','<div class="ji"><b>'+y.ji[0]+'</b><p>'+y.ji[1]+'</p></div>')
 +h('それぞれの運','<dl>'+IT.map(function(t,i){var v=y.it[i],s=i<4?[R[n][3][i],v]:v;return'<div><dt>'+t+'</dt><dd><b>'+s[0]+'</b>'+s[1]+'</dd></div>'}).join('')+'</dl>')
 +h('一年の流れ','<dl class="ki">'+['春','夏','秋','冬'].map(function(t,i){return'<div><dt>'+t+'</dt><dd>'+y.ki[i]+'</dd></div>'}).join('')+'</dl>')
 +h('くもりの日には','<p>'+y.ku+'</p>')
 +h('運がひらく、ひと手間','<p>'+y.te+'</p>')
 +h('幸を呼ぶ物','<p><b class="lk">'+LK[lk]+'</b>'+window.YOMI_LK[lk]+'</p>')
 +'<p class="en">'+y.en+'</p>'}

/* 結果 */
function hiki(n){var k=n%10;return n+(k===3?'びき':(k===1||k===6||k===8||k===0)?'ぴき':'ひき')}
function hop(e){e.classList.remove('hop');void e.offsetWidth;e.classList.add('hop')}
function flock(s){var h='',n=Math.min(s.days||1,12);for(var i=0;i<n;i++)h+='<button aria-label="ひつじ"><img src="img/kohitsuji.webp" alt=""></button>';$('flock').innerHTML=h;
 [].forEach.call($('flock').children,function(b,i){b.onclick=function(){hop(b);say(['めぇ。','めぇぇ。','もう1ぴき、明日来ます。'][i%3]);S.play('tap')}});
 var g=(s.got||[]).length,v=(s.vis||[]).length;$('cnt').innerHTML='ひつじ '+hiki(s.days||1)+'　集めた大吉 '+g+'／12<br>見つけた景色 '+v+'／'+TOTAL+'<br>'+(g>=12&&v>=TOTAL?'ぜんぶ見つけました。あなたは、この神社の主です。':g>=12?'大吉が、ぜんぶ集まりました。あなたは大吉の達人です。':'引くたびに、ちがう景色に会えます。')}
function result(n,fresh){var s=load();cur=n;if(s.seen===0){s.seen=1;if(turn){s.fam=(s.fday===today()?s.fam||[]:[]).concat(n);s.fday=today()}save(s);turn=false}var mk=$('paper').classList.contains('maki');paper(n,true);prep();if(!fresh){if(!V)V=choose();V.owari=s.ow||'hatsuhi';if(three)W.scene(OW[V.owari]);mk=false;$('paper').classList.remove('maki');document.body.classList.add('dawn');$('paper').style.paddingTop='84px';if(three){W.sun=.7;W.to('dawn',.6)}else bg(OW[V.owari])}
 $('env').hidden=false;$('gift').hidden=true;flock(s);yomi(n);fam();document.body.classList.toggle('niji',!!s.niji);share(n);show('paper','xp','yomi','after')}
/* 結果を伝える。Xから来た人（?x）はX、年賀状から来た人はLINE */
function share(n){var t=$('rt').textContent,a=$('line');if(!XM){a.href='https://line.me/R/share?text='+encodeURIComponent('今年の運勢は「'+t+'」でした。\n'+URL0);return}
 var u='https://x.com/intent/post?text='+encodeURIComponent('今年の運勢は「'+t+'」でした。\n'+GOOD[n]+'\n\n今年の一文字は「'+window.YOMI[n].ji[0]+'」。\n\n#羊毛みくじ\n')+'&url='+encodeURIComponent(URL0+'x/'+(n+1)+'/');
 a.textContent='結果をXでポストする';a.className='line x';a.href=$('xgo').href=u}
$('xgo').hidden=!XM;if(XM){$('card').hidden=false;$('card').onclick=function(){$('say').textContent='';$('nenga').hidden=false;$('nclose').focus()};$('nclose').onclick=function(){$('nenga').hidden=true;$('card').focus()};$('nenga').onclick=function(e){if(e.target===this)$('nclose').click()};addEventListener('keydown',function(e){if(e.key==='Escape'&&!$('nenga').hidden)$('nclose').click()})}
$('env').onclick=function(){var s=load();$('gift').textContent=GIFT[((s.days||1)-1)%GIFT.length];$('gift').hidden=false;$('env').hidden=true;S.play('paper');haku(16)};
$('more').onclick=function(){this.hidden=true;scrollTo({top:$('yomi').getBoundingClientRect().top+scrollY-20,behavior:calm?'auto':'smooth'})};
/* もう一度引く・つぎの人へ・景色だけ見る */
var turn=false;
function fam(){var s=load(),f=s.fday===today()?s.fam||[]:[];$('fam').hidden=f.length<2;if(f.length<2)return;$('faml').innerHTML=f.map(function(n,i){return'<li><span>'+(i+1)+'人め</span><b>'+R[n][0]+'大吉</b></li>'}).join('');$('famm').textContent=['','','二人合わせて、福も二倍です。','三人寄れば、もう宴です。','四人そろって、四方よしです。','五つの福が、そろいました。'][f.length]||'これだけ集まれば、福だらけです。'}
function again(){turn=false;walk()}
function pass(){var s=load(),f=s.fday===today()?s.fam||[]:[];if(!f.length){s.fam=f=[cur];s.fday=today();save(s)}$('nno').textContent=(f.length+1)+'人めの方、どうぞ。';fx('');scrollTo(0,0);show('tsugi');$('more').hidden=true}
['again','again2'].forEach(function(k){$(k).onclick=again});['pass','pass2'].forEach(function(k){$(k).onclick=pass});
$('nstart').onclick=function(){turn=true;S.play('suzu');walk()};$('nstop').onclick=function(){turn=false;result(cur,false)};
$('famx').onclick=function(){var s=load();s.fam=[];save(s);fam()};
$('view').onclick=function(){document.body.classList.add('view');$('vback').focus();scene(false)};$('vback').onclick=function(){document.body.classList.remove('view');$('view').focus()};
var fc=0;
function touchDoll(u,v){var z={heart:[.818,.694,.08,.06],bell:[.506,.634,.1,.08],horn:[.105,.272,.12,.1],horn2:[.9,.272,.12,.1],face:[.506,.29,.33,.3]},hit=null;for(var k in z){var q=z[k];if(Math.hypot((u-q[0])/q[2],(v-q[1])/q[3])<1){hit=k;break}}
 if(hit==='heart'){say('ハートを見つけましたね。今年、いいことに気づく人です。');S.play('suzu');haku(12)}else if(hit==='bell'){say('ちりん。いい音がしました。');S.play('bell')}else if(hit==='horn'||hit==='horn2'){say('角は、くるんと巻いています。');S.play('tap')}else if(hit==='face'){say(FACE[fc++%FACE.length]);S.play('tap')}else{say('もこ。');S.play('tap')}}
$('doll').onclick=function(e){var r=this.getBoundingClientRect();this.classList.remove('rock');void this.offsetWidth;this.classList.add('rock');e.detail===0?touchDoll(.5,.3):touchDoll((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)};
window.__app={VA:VA,choose:function(){return V=choose()},pick:pick,v:function(){return V},R:R,GOOD:GOOD,paper:function(n){paper(n,true);$('paper').hidden=false},yomi:function(n){yomi(n);$('yomi').hidden=false}};
})();
