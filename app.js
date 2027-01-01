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
var GIFT=['ここまで遊んでくれて、ありがとうございます。とてもうれしいです。','また来てくれましたね。それだけで、いい日です。','今日のあなたも、100点満点です。','今日は、あたたかい飲み物がおすすめです。','だれかに「ありがとう」と言うと、今日の運勢が1つ上がります。'];
var FACE=['くすぐったいです。','坊主頭は、いつもどおりです。','眼鏡は、くもっていません。','この羊毛、とてもあたたかいです。','そんなに見られると、てれます。'];
var DAY={'1-1':'元日の初詣です。','1-2':'初夢は見られましたか。','1-3':'三が日も、あとすこし。','2-3':'今日は節分です。','3-3':'今日はひな祭りです。','12-31':'今年もおつかれさまでした。'};
var KAN=['一','二','三','四','五','六','七','八','九','十','十一','十二'],NEED=9,URL0='https://kawaitomohiro.github.io/omikuji-2027/';
var KEY='yomo2027',A='ひつじどし',mem={},$=function(i){return document.getElementById(i)},W=window.World,S=window.Sound,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function load(){try{return JSON.parse(localStorage.getItem(KEY))||mem}catch(e){return mem}}
function save(o){mem=o;try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function today(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function rest(s){return new Promise(function(ok){setTimeout(ok,s*1000)})}
var XM=/[?&]x\b/.test(location.search);
var SC=['top','gate','walk','counter','cabinet','paper','openbox','xp','yomi','after'];
function show(){var a=[].slice.call(arguments);SC.forEach(function(x){var e=$(x),v=a.indexOf(x)<0;if(e.hidden&&!v){e.classList.remove('in');void e.offsetWidth;e.classList.add('in')}e.hidden=v})}
var st;function say(t){$('say').textContent=t;clearTimeout(st);st=setTimeout(function(){$('say').textContent=''},3000)}
function drawn(){var s=load();return s.day===today()&&R[s.n]}
function done(){return drawn()&&load().seen!==0}

/* 音 */
$('snd').onclick=function(){var on=S.toggle();this.setAttribute('aria-pressed',on);this.textContent=on?'音を止める':'音を出す';S.play('suzu')};

/* トップ */
(function(){var d=new Date(),h=d.getHours();$('hello').innerHTML=(h<4?'夜ふかしですね。':h<11?'おはようございます。':h<17?'こんにちは。':'こんばんは。')+'<br>'+(DAY[(d.getMonth()+1)+'-'+d.getDate()]||'来てくれて、うれしいです。')})();
var three=false,lost=0;try{lost=+sessionStorage.getItem('yomoLost')||0}catch(e){lost=2}
try{three=lost<2&&W.init($('gl'),$('stage'))}catch(e){}
var ready=three?Promise.race([W.load(function(){}).catch(function(){three=false}),rest(25).then(function(){if(!W.ok)three=false})]):Promise.resolve();
W.on('lost',function(){three=false;try{sessionStorage.setItem('yomoLost',lost+1);location.reload()}catch(e){$('gl').hidden=true}});
function next(){if(!three)$('gl').hidden=true;if(done())result(load().n,false);else if(drawn()){cur=load().n;cabinet()}else if(load().open)walk();else gate()}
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
function walk(){arriving=false;flat=0;$('bar').style.transform='scaleX(0)';$('wmsg').textContent='参道を、お進みください。';document.body.classList.remove('dawn','gold','dim');
 if(three){W.resetWalk();W.sun=0;W.to('walk',1)}else bg('sando');$('more').hidden=true;show('walk')}
var press=0;
function down(e){if($('walk').hidden)return;if(e.pointerId!=null&&e.target.setPointerCapture)try{e.target.setPointerCapture(e.pointerId)}catch(x){}press=Date.now();$('go').classList.add('on');if(three){W.stepOnce();W.walk(true)}else flatStep()}
function up(){if(!press)return;press=0;$('go').classList.remove('on');W.walk(false)}
$('go').addEventListener('pointerdown',down);$('go').addEventListener('click',function(e){if(e.detail===0){if(three)W.stepOnce();else flatStep()}});
$('go').addEventListener('contextmenu',function(e){e.preventDefault()});
['pointerup','pointercancel','blur'].forEach(function(k){addEventListener(k,up)});
function flatStep(){flat++;S.play('step');$('bar').style.transform='scaleX('+Math.min(1,flat/8)+')';if(flat>=8)arrive()}
var said=0;
W.on('step',function(){S.play('step')});W.on('lamp',function(){S.play('lamp')});
W.on('progress',function(p){if(!$('walk').hidden){$('bar').style.transform='scaleX('+p+')';var m=p*W.END,t=m<8.3?'参道を、お進みください。':m<10.2?'鳥居を、くぐりました。':m<18?'灯ろうが、ともりました。':m<23?'お社が、見えてきました。':'お社に、着きました。';if($('wmsg').textContent!==t)$('wmsg').textContent=t}});
W.on('arrive',arrive);
function arrive(){if(arriving)return;arriving=true;W.walk(false);S.play('bell');rest(.5).then(counter)}
$('skip').onclick=arrive;

/* 筒を振る */
var drawing=false,flatShake=0;
function counter(){drawing=false;flatShake=0;show('counter');$('shk').disabled=false;$('cmsg').textContent='筒を持って、振ってください。';if(three)W.to('counter',1.1);else bg('juyosho');
 var touch='ontouchstart' in window&&window.DeviceMotionEvent;$('tilt').hidden=!touch||motion}
function bg(n){$('stage').style.backgroundImage='url(img/'+n+'.jpg)'}
var stageEl=$('stage'),last=null;
function pos(e){var r=stageEl.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]}
stageEl.addEventListener('pointerdown',function(e){var p=pos(e);if(!$('walk').hidden){down(e);return}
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
function pick(){var s=load();if(drawn())return s.n;var got=s.got||[],c=[],n;R.forEach(function(_,i){if(got.indexOf(i)<0)c.push(i)});if(!c.length)R.forEach(function(_,i){if(i!==s.n)c.push(i)});
 n=c[Math.floor(Math.random()*c.length)];if(got.indexOf(n)<0)got.push(n);s.got=got;s.n=n;s.day=today();s.seen=0;s.days=(s.days||0)+1;s.gold=Math.random()<.12?1:0;s.lk=Math.floor(Math.random()*LK.length);save(s);return n}
function pull(){cur=pick();var s=load(),no='第'+KAN[cur]+'番';$('shk').disabled=true;$('tilt').hidden=true;$('cmsg').textContent='出ます。';$('counter').classList.add('wait');
 (three?W.stick(KAN[cur]+'番',s.gold):rest(1)).then(function(){$('cmsg').textContent=s.gold?no+'。金の棒です、めずらしい。':no+'が、出ました。';if(s.gold)haku(26);return rest(three?1.9:1.2)}).then(function(){$('counter').classList.remove('wait');cabinet()})}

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
function folded(n){opening=false;paper(n,false);show('paper','openbox');scrollTo(0,0);var pad=Math.max(84,innerHeight*.5-66),w=$('wrap'),sc=1;$('paper').style.paddingTop=pad+'px';
 if(three){var r=W.slipRect(),W0=stageEl.clientWidth;sc=r.w*W0/w.offsetWidth;var y0=r.y*innerHeight-pad-66;W.hideSlip();anim(.9,function(k){var e=io(k);w.style.transform='translateY('+y0*(1-e)+'px) scale('+(sc+(1-sc)*e)+')';if(k===1)w.style.transform=''})}
 $('unfold').disabled=true;rest(calm?.1:.9).then(function(){$('unfold').disabled=false})}
addEventListener('scroll',function(){if(!opening&&scrollY>60)$('more').hidden=true},{passive:true});
$('unfold').onclick=function(){if(opening)return;opening=true;hands=false;document.body.classList.add('dim');$('openbox').hidden=true;var p=$('paper'),a=parseFloat(p.style.paddingTop),b=Math.max(74,Math.min(110,innerHeight*.12));
 anim(1.2,function(k){p.style.paddingTop=a+(b-a)*io(k)+'px'});
 fold(1,1.15).then(function(){return rest(calm?.1:.7)}).then(function(){S.play('taiko');
  /* 運勢の折り目だけ、少しひらいて止まる */
  return anim(1,function(k){bend(2,1-.2*io(k));$('wrap').style.height='264px'})}).then(function(){return rest(calm?.1:.75)}).then(function(){S.play('paper');dawn();return anim(1.1,function(k){var e=.2+.8*io(k);bend(2,1-e);$('wrap').style.height=132*(2+Math.max(0,Math.sin((e-.5)*Math.PI)))+'px'})})
 .then(function(){haku(load().gold?60:26);return rest(calm?.1:1.5)}).then(function(){return fold(3,.9)}).then(function(){return fold(4,.8)}).then(function(){return fold(5,.8)}).then(function(){result(cur,true);return rest(calm?.1:1.1)}).then(home).then(function(){opening=false;if(document.documentElement.scrollHeight>innerHeight+60&&scrollY<60)$('more').hidden=false})};
function dawn(){document.body.classList.remove('dim');document.body.classList.add('dawn');S.play('dawn');if(three){W.dawn(1.8);anim(3.2,function(k){W.sun=Math.sin(Math.min(1,k*1.4)*Math.PI/2)*(1.5-.8*k)})}else bg('hatsuhi');
 if(!calm)anim(2.2,function(k){$('flash').style.opacity=(k<.22?k/.22:1-(k-.22)/.78)*.9})}
function haku(k){for(var i=0;i<k;i++){var p=document.createElement('i');p.className='haku';var q=stageEl.getBoundingClientRect();p.style.left=q.left+Math.random()*q.width*.96+'px';p.style.setProperty('--x',(Math.random()*120-60)+'px');p.style.setProperty('--r',Math.random());p.style.setProperty('--t',(4+Math.random()*3.5)+'s');p.style.animationDelay=Math.random()*1.4+'s';var z=5+Math.random()*7;p.style.width=z+'px';p.style.height=z*(.6+Math.random()*.6)+'px';document.body.appendChild(p);setTimeout(function(q){q.remove()},9500,p)}}

/* くわしい運勢（文は yomi.js） */
var IT=['願望','仕事','健康','待人','金運','学び','家庭','旅行','失せ物'];
function yomi(n){var y=window.YOMI[n],lk=load().lk||0;function h(t,b,c){return'<div class="yb '+(c||'')+'"><h3>'+t+'</h3>'+b+'</div>'}
 $('yomi').innerHTML='<p class="yt">くわしい運勢</p><p class="yn">第'+KAN[n]+'番　'+R[n][0]+'大吉</p>'
 +h('総運',y.so.map(function(t){return'<p>'+t+'</p>'}).join(''))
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
 var g=(s.got||[]).length;$('cnt').innerHTML='ひつじ '+hiki(s.days||1)+'　集めた大吉 '+g+'／12<br>'+(g>=12?'ぜんぶ集まりました。あなたは大吉の達人です。':'毎日1ぴきずつ、ふえていきます。')}
function result(n,fresh){var s=load();cur=n;if(s.seen===0){s.seen=1;save(s)}paper(n,true);if(!fresh){document.body.classList.add('dawn');$('paper').style.paddingTop='84px';if(three){W.sun=.7;W.to('dawn',.6)}else bg('hatsuhi')}
 $('env').hidden=false;$('gift').hidden=true;flock(s);yomi(n);share(n);XM?show('paper','xp','yomi','after'):show('paper','yomi','after')}
/* 結果を伝える。Xから来た人（?x）はX、年賀状から来た人はLINE */
function share(n){var t=$('rt').textContent,a=$('line');if(!XM){a.href='https://line.me/R/share?text='+encodeURIComponent('今日の運勢は「'+t+'」でした。\n'+URL0);return}
 var u='https://x.com/intent/post?text='+encodeURIComponent('今年の運勢は「'+t+'」でした。\n'+GOOD[n]+'\n\n今年の一文字は「'+window.YOMI[n].ji[0]+'」。\n\n#羊毛みくじ\n')+'&url='+encodeURIComponent(URL0+'x/'+(n+1)+'/');
 a.textContent='結果をXでポストする';a.className='line x';a.href=$('xgo').href=u}
if(XM){$('card').hidden=false;$('card').onclick=function(){$('say').textContent='';$('nenga').hidden=false;$('nclose').focus()};$('nclose').onclick=function(){$('nenga').hidden=true;$('card').focus()};$('nenga').onclick=function(e){if(e.target===this)$('nclose').click()};addEventListener('keydown',function(e){if(e.key==='Escape'&&!$('nenga').hidden)$('nclose').click()})}
$('env').onclick=function(){var s=load();$('gift').textContent=GIFT[((s.days||1)-1)%GIFT.length];$('gift').hidden=false;$('env').hidden=true;S.play('paper');haku(16)};
$('more').onclick=function(){this.hidden=true;scrollTo({top:$('yomi').getBoundingClientRect().top+scrollY-20,behavior:calm?'auto':'smooth'})};
$('again').onclick=function(){scrollTo(0,0);walk()};
var fc=0;
function touchDoll(u,v){var z={heart:[.818,.694,.08,.06],bell:[.506,.634,.1,.08],horn:[.105,.272,.12,.1],horn2:[.9,.272,.12,.1],face:[.506,.29,.33,.3]},hit=null;for(var k in z){var q=z[k];if(Math.hypot((u-q[0])/q[2],(v-q[1])/q[3])<1){hit=k;break}}
 if(hit==='heart'){say('ハートを見つけましたね。今年、いいことに気づく人です。');S.play('suzu');haku(12)}else if(hit==='bell'){say('ちりん。いい音がしました。');S.play('bell')}else if(hit==='horn'||hit==='horn2'){say('角は、くるんと巻いています。');S.play('tap')}else if(hit==='face'){say(FACE[fc++%FACE.length]);S.play('tap')}else{say('もこ。');S.play('tap')}}
$('doll').onclick=function(e){var r=this.getBoundingClientRect();this.classList.remove('rock');void this.offsetWidth;this.classList.add('rock');e.detail===0?touchDoll(.5,.3):touchDoll((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)};
document.addEventListener('visibilitychange',function(){if(!document.hidden&&!$('after').hidden&&!drawn())walk()});
window.__app={R:R,GOOD:GOOD,paper:function(n){paper(n,true);$('paper').hidden=false},yomi:function(n){yomi(n);$('yomi').hidden=false}};
})();
