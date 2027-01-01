/* 境内の3D。参道は写真を立体に投影して中を歩く。筒・棒・引き出しは本物の立体。 */
(function(){
var T=window.THREE,W=window.World={ok:false,s:0,END:24.5};
var ren,cv,stage,cam,last=0,now=0,mode='walk',tex={},reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
var look={x:0,y:0,tx:0,ty:0},tweens=[],cb={};
W.on=function(k,f){cb[k]=f};function fire(k,a){if(cb[k])cb[k](a)}
var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))},mix=function(a,b,t){return a+(b-a)*t},ss=function(a,b,x){x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
var ease={io:function(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},out:function(t){return 1-Math.pow(1-t,3)},drop:function(t){return t<.72?Math.pow(t/.72,2):1-.09*Math.sin((t-.72)/.28*Math.PI)},lin:function(t){return t}};
function tween(sec,f,e,delay){return new Promise(function(ok){tweens.push({t:-(delay||0),d:reduced?Math.min(sec,.35):sec,f:f,e:e||ease.io,ok:ok})})}
W.wait=function(s){return tween(s,function(){},ease.lin)};

W.init=function(canvas,st){cv=canvas;stage=st;if(!T)return false;
 try{ren=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'})}catch(e){return false}
 ren.outputEncoding=T.sRGBEncoding;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.05;ren.autoClear=false;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
 cam=new T.PerspectiveCamera(60,.56,.05,120);size();addEventListener('resize',size);
 cv.addEventListener('webglcontextlost',function(e){e.preventDefault();W.ok=false;fire('lost')});return true};
function size(){var w=stage.clientWidth,h=stage.clientHeight;ren.setPixelRatio(Math.min(devicePixelRatio||1,2));ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();if(bg)fitBg()}

W.load=function(prog){var names=['sando.jpg','keidai.jpg','torii.webp','toro.webp','juyosho.jpg','hatsuhi.jpg','hariko.webp','wood.jpg','kohitsuji.webp','tsuru.webp'],n=0,L=new T.TextureLoader();
 return Promise.all(names.map(function(f){return new Promise(function(ok,ng){L.load('img/'+f,function(t){t.generateMipmaps=true;t.anisotropy=8;tex[f.split('.')[0]]=t;prog(++n/names.length);ok()},undefined,ng)})})).then(function(){return Promise.all([document.fonts.load('60px "Yuji Boku"','御神籤一二三四五六七八九十番'),document.fonts.load('700 40px "Shippori Mincho"','番')]).catch(function(){})}).then(function(){build();W.ok=true;last=performance.now();requestAnimationFrame(loop)})};

/* ---- 写真の部屋 ---- */
var rooms=[],roomCam,sprites=new T.Scene(),snow,lamps=[],torii,bg,bgCam,bgScene;
function roomMat(t,vp,flip){return new T.ShaderMaterial({transparent:true,depthWrite:true,uniforms:{m:{value:t},vp:{value:vp},fl:{value:flip?-1:1},op:{value:1},warm:{value:0},mist:{value:0},zm:{value:1},mc:{value:new T.Color(.30,.38,.54)}},
 vertexShader:'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
 fragmentShader:'uniform sampler2D m;uniform float vp,fl,op,warm,mist,zm;uniform vec3 mc;varying vec3 w;void main(){float d=max(.05,-w.z);vec2 u=vec2(.5+fl*w.x/d*.93/zm,vp+w.y/d*.62/zm);vec3 c=texture2D(m,clamp(u,.002,.998)).rgb;c=mix(c,c*vec3(1.12,1.02,.94)+vec3(.02,.01,.0),warm);c=mix(c,mc,mist*smoothstep(1.,16.,d));gl_FragColor=vec4(c,op);}'})}
function room(t,o){var s=new T.Scene(),m=roomMat(t,o.vp,o.flip),X=o.w,D=o.d,g=function(w,h){return new T.PlaneGeometry(w,h,1,1)},a;m.side=T.DoubleSide;m.uniforms.zm.value=o.z||1;
 a=new T.Mesh(g(X*2,D),m);a.rotation.x=-Math.PI/2;a.position.set(0,-1.6,-D/2);s.add(a);
 [-1,1].forEach(function(k){a=new T.Mesh(g(D,60),m);a.rotation.y=Math.PI/2;a.position.set(k*X,28.4,-D/2);s.add(a)});
 a=new T.Mesh(g(X*2,60),m);a.position.set(0,28.4,-D);s.add(a);
 return{sc:s,m:m,a:o.a,b:o.b}}
function sprite(t,w,h,x,y,z){var m=new T.Mesh(new T.PlaneGeometry(w,h),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{m:{value:t},op:{value:1},br:{value:1},lit:{value:0},ti:{value:new T.Color(.62,.7,.92)}},
 vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform sampler2D m;uniform float op,br,lit;uniform vec3 ti;varying vec2 u;void main(){vec4 c=texture2D(m,u);if(c.a<.01)discard;float f=smoothstep(.55,.95,c.r)*smoothstep(.0,.25,c.r-c.b);vec3 k=c.rgb*br*mix(ti,vec3(1.),f*lit);k=mix(k,k*mix(.35,1.25,lit),f);k+=vec3(.16,.08,.02)*lit*c.a*.5;gl_FragColor=vec4(k,c.a*op);}'}));
 m.position.set(x,y,z);sprites.add(m);return m}
var fT={};function footTex(flat){if(fT[flat])return fT[flat];var c=document.createElement('canvas');c.width=256;c.height=flat?256:64;var x=c.getContext('2d'),i,H=c.height;function blob(a,b,r,col,o,sy){x.save();x.translate(a,b);x.scale(1,sy||1);var g=x.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'rgba('+col+','+o+')');g.addColorStop(1,'rgba('+col+',0)');x.fillStyle=g;x.fillRect(-r,-r,2*r,2*r);x.restore()}
 if(flat){blob(128,128,120,'6,10,20',.95)}else for(i=0;i<34;i++){var u=18+i*6.6;blob(u,H-14-6*Math.sin(i*2.3)-8*Math.sin(u/256*3.14),20,'58,72,104',.5,.8)}
 return fT[flat]=new T.CanvasTexture(c)}
function glowTex(){var c=document.createElement('canvas');c.width=c.height=128;var x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,190,105,.9)');g.addColorStop(.25,'rgba(255,150,60,.38)');g.addColorStop(1,'rgba(255,120,30,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(c)}
function dust(n,color,size,fall,add){var g=new T.BufferGeometry(),p=new Float32Array(n*3),r=new Float32Array(n);for(var i=0;i<n;i++){p[i*3]=Math.random()*10;p[i*3+1]=Math.random()*9;p[i*3+2]=Math.random()*16;r[i]=Math.random()}
 g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('r',new T.BufferAttribute(r,1));
 var m=new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,blending:add?T.AdditiveBlending:T.NormalBlending,uniforms:{t:{value:0},cz:{value:0},c:{value:new T.Color(color)},s:{value:size},f:{value:fall},px:{value:1},op:{value:1},pe:{value:0},sw:{value:.35}},
 vertexShader:'attribute float r;uniform float t,cz,s,f,px,sw,pe;varying float a,q;void main(){q=t*(1.+r*2.)+r*40.;vec3 p=position;p.y=mod(p.y-t*f*(.5+r),9.)-3.5;p.x=mod(p.x+sin(t*.5+r*30.)*sw+t*.12,10.)-5.;p.z=-mod(p.z-cz,16.);vec4 v=vec4(p,1.);v.xyz=p;gl_Position=projectionMatrix*v;gl_PointSize=min(s*px*(.4+r)/max(.6,-p.z),26.*px);a=smoothstep(0.3,1.6,-p.z)*(1.-smoothstep(11.,16.,-p.z))*mix(.45+.55*sin(q)*sin(q),1.,pe);}',
 fragmentShader:'uniform vec3 c;uniform float op,pe;varying float a,q;void main(){vec2 g=gl_PointCoord-.5;float d=length(g);float n=cos(q),m=sin(q);vec2 h=vec2(g.x*n-g.y*m,g.x*m+g.y*n);float e=length(h*vec2(1.,1.5+1.1*abs(sin(q*.7))));float k=mix(smoothstep(.5,.08,d),smoothstep(.47,.38,e),pe);gl_FragColor=vec4(c*mix(1.,.82+.3*h.x+.18,pe),a*op*k);}'});
 var q=new T.Points(g,m);q.frustumCulled=false;var s=new T.Scene();s.add(q);return{sc:s,m:m}}
var gold;
function build(){
 rooms=[room(tex.sando,{vp:.513,w:2.8,d:42,a:0,b:7}),room(tex.sando,{vp:.513,w:2.8,d:37,z:1.135,a:5,b:12,flip:1}),room(tex.sando,{vp:.513,w:2.8,d:32,z:1.31,a:10,b:17}),room(tex.sando,{vp:.513,w:2.8,d:27,z:1.556,a:15,b:22.4,flip:1}),room(tex.keidai,{vp:.48,w:5.2,d:8,a:20,b:25})];
 var ta=tex.torii.image,w=7.6;torii=sprite(tex.torii,w,w*ta.height/ta.width,0,0,-14);torii.position.y=-1.66+w*ta.height/ta.width/2;
 var gt=glowTex(),la=tex.toro.image;[17,19.5,22].forEach(function(z){[-1,1].forEach(function(k){var h=2.35,m=sprite(tex.toro,h*la.width/la.height,h,k*2.35,-1.62+h/2,-z);var g=new T.Sprite(new T.SpriteMaterial({map:gt,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:0}));g.scale.set(2.3,2.3,1);g.position.set(k*2.35,-1.62+h*.62,-z+.05);sprites.add(g);var ft=[];[[2.1,1.5,true],[1.25,.2,false]].forEach(function(q){var e=new T.Mesh(new T.PlaneGeometry(q[0],q[1]),new T.MeshBasicMaterial({map:footTex(q[2]),transparent:true,depthWrite:false,toneMapped:false}));if(q[2])e.rotation.x=-Math.PI/2;e.position.set(k*2.35,q[2]?-1.598:-1.57,-z+(q[2]?0:.06));e.renderOrder=q[2]?-1:2;sprites.add(e);ft.push(e)});lamps.push({m:m,g:g,ft:ft,z:z,on:0,go:false})})});
 snow=dust(260,0xdfe9ff,34,.55,false);gold=dust(170,0xffd98a,30,-.18,true);
 bgScene=new T.Scene();bgCam=new T.OrthographicCamera(-.5,.5,.5,-.5,0,1);
 bg=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({depthTest:false,depthWrite:false,transparent:true,uniforms:{m:{value:null},sc:{value:new T.Vector2(1,1)},of:{value:new T.Vector2(0,0)},op:{value:1},br:{value:1},sun:{value:0}},
 vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform sampler2D m;uniform vec2 sc,of;uniform float op,br,sun;varying vec2 u;void main(){vec2 q=(u-.5)*sc+.5+of;vec3 c=texture2D(m,clamp(q,0.,1.)).rgb*br;c+=vec3(1.,.78,.45)*sun*exp(-length((u-vec2(.5,.56))*vec2(1.,1.5))*3.2);gl_FragColor=vec4(c,op);}'}));
 bgScene.add(bg);W.hall=tex.keidai;W.dawnTex=tex.hatsuhi;buildCounter();buildCabinet();fitBg()}
/* 参道の季節。絵はその時に読みこみ、前の季節は片づける */
var TH={yoake:{mc:[.30,.38,.54],ti:[.62,.7,.92],c:0xdfe9ff,s:34,f:.55},sakura:{mc:[.60,.48,.60],ti:[.95,.84,.92],c:0xffc9da,s:74,f:.42,pe:1,sw:.9},hotaru:{mc:[.13,.21,.22],ti:[.5,.68,.66],c:0xd8ff6a,s:62,f:-.05,add:1,sw:1.1},momiji:{mc:[.58,.40,.27],ti:[1.05,.86,.66],c:0xe0441c,s:88,f:.5,pe:1,sw:1},yuki:{mc:[.72,.77,.86],ti:[.98,1.02,1.1],c:0xffffff,s:60,f:1.05,sw:.6},hoshi:{mc:[.19,.24,.42],ti:[.55,.64,.98],c:0xcfe0ff,s:18,f:.06}},cur='yoake',base={},loads={};
function one(f){return loads[f]||(loads[f]=new Promise(function(ok,ng){new T.TextureLoader().load('img/'+f+'.jpg',function(t){t.anisotropy=8;ok(t)},undefined,ng)}).catch(function(e){delete loads[f];throw e}))}
function limit(p,s){return Promise.race([p,new Promise(function(_,ng){setTimeout(ng,s*1000)})])}
W.ready=function(k){return k==='yoake'?Promise.resolve():Promise.all([one('sando_'+k),one('keidai_'+k)])};
W.theme=function(k){return limit(W.ready(k),9).then(function(a){set(k,a?a[0]:tex.sando,a?a[1]:tex.keidai)},function(){set('yoake',tex.sando,tex.keidai)}).then(function(){return cur})};
function set(k,a,b){var old=cur,h=TH[k];cur=k;for(var i=0;i<4;i++)rooms[i].m.uniforms.m.value=a;rooms[4].m.uniforms.m.value=b;W.hall=b;rooms.forEach(function(r){r.m.uniforms.mc.value.setRGB(h.mc[0],h.mc[1],h.mc[2])});
 sprites.children.forEach(function(m){if(m.material.uniforms&&m.material.uniforms.ti&&!m.userData.own)m.material.uniforms.ti.value.setRGB(h.ti[0],h.ti[1],h.ti[2])});
 var u=snow.m.uniforms;u.c.value.set(h.c);u.s.value=h.s;u.f.value=h.f;u.pe.value=h.pe||0;u.sw.value=h.sw||.35;snow.m.blending=h.add?T.AdditiveBlending:T.NormalBlending;snow.m.needsUpdate=true;
 if(old!==k&&old!=='yoake')['sando_','keidai_'].forEach(function(f){var q=loads[f+old];if(q&&W.keep!==f+old){delete loads[f+old];q.then(function(t){t.dispose()})}})}
/* 結果の景色 */
W.keep='';W.scene=function(f){W.keep=f;if(tex[f])return Promise.resolve(W.dawnTex=tex[f]);return limit(one(f),9).then(function(t){W.dawnTex=t},function(){W.dawnTex=tex.hatsuhi})};

/* 参道のできごと */
var ev=null,evS=[],evAt=0;
W.event=function(k,at){ev=k;evAt=at;evS.forEach(function(o){sprites.remove(o.m);if(o.m.geometry&&o.m.type!=='Sprite')o.m.geometry.dispose();o.m.material.dispose()});evS=[];if(!k)return;
 function sp(t,h,x,y,z){var i=t.image,m=sprite(t,h*i.width/i.height,h,x,y,z),c=TH[cur].ti;m.material.uniforms.ti.value.setRGB(c[0],c[1],c[2]);m.material.uniforms.br.value=1.22;m.material.uniforms.lit.value=.55;return m}
 var i;if(k==='gyoretsu')for(i=0;i<8;i++)evS.push({i:i,m:sp(tex.kohitsuji,.74+.14*(i%3),9,-1.3,-(at+9.6+.5*(i%2)))});
 if(k==='nozoki')evS.push({i:0,m:sp(tex.hariko,1.5,2.4,-.9,-14.25)}),evS[0].m.material.uniforms.lit.value=.62;
 if(k==='tsuru')for(i=0;i<9;i++)evS.push({i:i,m:sp(tex.tsuru,.66+.14*(i%3),9,0,-(at+5))});
 if(k==='hikari')for(i=0;i<16;i++){var g=new T.Sprite(new T.SpriteMaterial({map:lamps[0].g.material.map,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:0}));g.scale.set(.7,.7,1);sprites.add(g);evS.push({i:i,m:g})}
 evS.forEach(function(o){o.m.visible=false})};
var evT=-1;function stepEvent(dt){if(!ev)return;if(evT<0){if(W.s<evAt)return;evT=0;fire('event',ev)}evT+=dt;var t=evT;
 evS.forEach(function(o){var i=o.i,m=o.m,z;if(ev==='gyoretsu'){var x=3+i*.86-t*2;m.position.x=x;m.position.y=-1.6+m.geometry.parameters.height/2+Math.abs(Math.sin(t*8+i*1.7))*.16;m.rotation.z=Math.sin(t*8+i*1.7)*.05;m.visible=x>-4&&x<4&&-m.position.z-W.s>.4}
  if(ev==='nozoki'){var k=ss(.2,1.2,t)*(1-ss(4.2,5,t));m.position.x=mix(2.3,1.28,k)+Math.sin(t*3)*.02;m.rotation.z=Math.sin(t*4.5)*.06*k+.1*k;m.visible=k>.01&&14.25-W.s>.5}
  if(ev==='tsuru'){var q=t-i*.28;m.position.set(3-q*1.25,-.5+i%3*.5+q*.3+Math.sin(q*3+i)*.1,-(evAt+8.5+i%4*.9+q*.6));m.rotation.z=-.2+Math.sin(q*6+i)*.12;m.visible=q>0&&q<6&&-m.position.z-W.s>.5}
  if(ev==='hikari'){z=evAt+3+i*.55;var p=ss(i*.12,i*.12+1,t)*(1-ss(7,9,t));m.position.set((i%2?1:-1)*(1.1+.5*Math.sin(i*2.1)),-1.1+((t*.28+i*.37)%2.6),-z);m.material.opacity=p*(.55+.3*Math.sin(t*4+i));m.visible=p>.01&&z-W.s>.4}})}
var bgZoom=1.06;
function fitBg(){if(!bg.material.uniforms.m.value)return;var i=bg.material.uniforms.m.value.image,a=cam.aspect,b=i.width/i.height,s=bg.material.uniforms.sc.value;if(a<b)s.set(a/b/bgZoom,1/bgZoom);else s.set(1/bgZoom,b/a/bgZoom)}
function setBg(t){bg.material.uniforms.m.value=t;fitBg()}

/* ---- 授与所：筒と棒 ---- */
var ct,box,stick,shadow,doll,ctCam,env,key;
function canvas(w,h){var c=document.createElement('canvas');c.width=w;c.height=h;return c}
function ctex(c){var t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t}
function envMap(){var c=canvas(512,256),x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,'#1d2740');g.addColorStop(.5,'#2c3148');g.addColorStop(.52,'#4a3320');g.addColorStop(1,'#20140c');x.fillStyle=g;x.fillRect(0,0,512,256);
 [[130,90,70,'255,190,110'],[400,100,60,'120,150,220'],[260,60,30,'255,220,170']].forEach(function(q){var r=x.createRadialGradient(q[0],q[1],0,q[0],q[1],q[2]);r.addColorStop(0,'rgba('+q[3]+',1)');r.addColorStop(1,'rgba('+q[3]+',0)');x.fillStyle=r;x.fillRect(0,0,512,256)});
 var t=ctex(c);t.mapping=T.EquirectangularReflectionMapping;var p=new T.PMREMGenerator(ren),e=p.fromEquirectangular(t).texture;p.dispose();return e}
function lights(s){s.environment=env;var h=new T.HemisphereLight(0x8fa6d8,0x5a3a20,.35);s.add(h);var k=new T.DirectionalLight(0xffc98a,1.9);k.position.set(-2.4,3.6,3.2);k.castShadow=true;k.shadow.mapSize.set(1024,1024);var c=k.shadow.camera;c.left=c.bottom=-3;c.right=c.top=3;c.near=.5;c.far=12;k.shadow.bias=-.0008;k.shadow.normalBias=.02;k.shadow.radius=5;s.add(k);var b=new T.DirectionalLight(0x7fa2ff,.55);b.position.set(3,1.5,-1);s.add(b);return k}
function sideTex(){var F=340,H=900,c=canvas(F*6,H),x=c.getContext('2d'),im=tex.wood.image;for(var i=0;i<6;i++){x.save();x.beginPath();x.rect(i*F,0,F,H);x.clip();var o=(i*173)%400;x.drawImage(im,o,0,im.width*.55,im.height,i*F,0,F,H);x.fillStyle='rgba(60,25,5,'+(.10+.05*(i%3))+')';x.fillRect(i*F,0,F,H);
  var g=x.createLinearGradient(i*F,0,i*F+F,0);g.addColorStop(0,'rgba(30,12,2,.75)');g.addColorStop(.025,'rgba(255,225,170,.28)');g.addColorStop(.06,'rgba(0,0,0,0)');g.addColorStop(.94,'rgba(0,0,0,0)');g.addColorStop(.975,'rgba(255,225,170,.22)');g.addColorStop(1,'rgba(30,12,2,.75)');x.fillStyle=g;x.fillRect(i*F,0,F,H);x.restore()}
 var v=x.createLinearGradient(0,0,0,H);v.addColorStop(0,'rgba(40,18,4,.35)');v.addColorStop(.1,'rgba(0,0,0,0)');v.addColorStop(.85,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(30,12,2,.55)');x.fillStyle=v;x.fillRect(0,0,F*6,H);
 for(i=0;i<6;i+=2){x.save();x.fillStyle='rgba(24,14,8,.9)';x.font='190px "Yuji Boku",serif';x.textAlign='center';x.textBaseline='middle';'御神籤'.split('').forEach(function(q,j){x.fillText(q,i*F+F/2,250+j*205)});x.restore()}return ctex(c)}
function topTex(){var c=canvas(512,512),x=c.getContext('2d');x.drawImage(tex.wood.image,0,0,512,512);x.fillStyle='rgba(60,25,5,.12)';x.fillRect(0,0,512,512);var g=x.createRadialGradient(256,256,60,256,256,256);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(30,12,2,.4)');x.fillStyle=g;x.fillRect(0,0,512,512);g=x.createRadialGradient(256,262,10,256,256,58);g.addColorStop(0,'#050302');g.addColorStop(.86,'#120903');g.addColorStop(1,'#3a2210');x.fillStyle=g;x.beginPath();x.arc(256,256,56,0,7);x.fill();x.strokeStyle='rgba(255,225,170,.45)';x.lineWidth=4;x.beginPath();x.arc(256,257,58,.3,2.8);x.stroke();return ctex(c)}
function stickTex(txt,goldTip){var c=canvas(128,1600),x=c.getContext('2d');var g=x.createLinearGradient(0,0,128,0);g.addColorStop(0,'#c79a5a');g.addColorStop(.18,'#ecd09a');g.addColorStop(.8,'#e3c186');g.addColorStop(1,'#b98a4c');x.fillStyle=g;x.fillRect(0,0,128,1600);for(var i=0;i<150;i++){x.fillStyle='rgba(120,70,20,'+Math.random()*.13+')';x.fillRect(Math.random()*128,Math.random()*900,1+Math.random()*2,300+Math.random()*900)}
 x.fillStyle=goldTip?'#d9a520':'#b3261a';x.fillRect(0,0,128,150);x.fillStyle='rgba(255,255,255,.14)';x.fillRect(18,0,14,150);
 x.save();x.translate(64,0);x.rotate(Math.PI);x.fillStyle='#1c110a';x.font='98px "Yuji Boku",serif';x.textAlign='center';x.textBaseline='middle';var a=txt.split('');a.forEach(function(q,j){x.fillText(q,0,-(210+(a.length-1-j)*104))});x.restore();return ctex(c)}
function buildCounter(){env=envMap();ct=new T.Scene();key=lights(ct);ctCam=new T.PerspectiveCamera(34,.56,.1,40);ctCam.position.set(0,1.1,6.4);ctCam.lookAt(0,.12,0);
 box=new T.Group();var side=new T.MeshStandardMaterial({map:sideTex(),roughness:.5,metalness:0,envMapIntensity:.9}),top=new T.MeshStandardMaterial({map:topTex(),roughness:.6});
 var g=new T.CylinderGeometry(.46,.46,1.7,6,1,true);g.rotateY(Math.PI/6);var m=new T.Mesh(g,side);m.castShadow=m.receiveShadow=true;m.rotation.y=0;box.add(m);
 var cg=new T.CircleGeometry(.46,6),t=new T.Mesh(cg,top);t.rotation.x=-Math.PI/2;t.rotation.z=Math.PI/6*0;t.position.y=.85;box.add(t);var b=t.clone();b.rotation.x=Math.PI/2;b.position.y=-.85;b.material=new T.MeshStandardMaterial({color:0x6b4422,roughness:.8});box.add(b);
 [.80,-.80].forEach(function(y){var r=new T.Mesh(new T.CylinderGeometry(.474,.474,.09,6,1,true).rotateY(Math.PI/6),new T.MeshStandardMaterial({color:0x1a0b04,roughness:.35,envMapIntensity:.55}));r.position.y=y;r.castShadow=true;box.add(r)});
 stick=new T.Mesh(new T.BoxGeometry(.1,1.5,.035),[0,0,0,0,1,1].map(function(k){return new T.MeshStandardMaterial({color:k?0xffffff:0xd9b27a,roughness:.55})}));stick.position.y=.05;stick.visible=false;stick.castShadow=true;box.add(stick);
 var sg=canvas(128,128),sx=sg.getContext('2d'),r=sx.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(10,4,0,.85)');r.addColorStop(.5,'rgba(10,4,0,.4)');r.addColorStop(1,'rgba(10,4,0,0)');sx.fillStyle=r;sx.fillRect(0,0,128,128);
 shadow=new T.Mesh(new T.PlaneGeometry(2.1,.62),new T.MeshBasicMaterial({map:new T.CanvasTexture(sg),transparent:true,depthWrite:false,toneMapped:false}));shadow.position.set(.12,-1.05,.1);ct.add(shadow);ct.add(box);
 var hi=tex.hariko.image,hh=1.05,hw=hh*hi.width/hi.height;var pg=new T.PlaneGeometry(hw,hh);pg.translate(0,hh/2,0);doll=new T.Mesh(pg,new T.MeshBasicMaterial({map:tex.hariko,transparent:true,toneMapped:false,depthWrite:false}));tex.hariko.encoding=T.sRGBEncoding;doll.position.set(-.68,-.98,-1.2);doll.userData.w=0;
 var ds=shadow.clone();ds.scale.set(.42,.5,1);ds.position.set(-.64,-.95,-1.25);ct.add(ds);ct.add(doll);resetBox()}
var BX=.27,P={x:BX,y:-.2,vx:0,vy:0,tx:BX,ty:-.2,rz:0,vr:0,held:false,e:0,rattle:0,lock:false},REST=-.2;
function resetBox(){P.x=P.tx=BX;P.y=P.ty=REST;P.vx=P.vy=P.rz=P.vr=P.e=0;P.lock=false;P.held=false;box.rotation.set(0,0,0);box.position.set(BX,REST,0);stick.visible=false;stick.position.y=.05}
W.hold=function(v){if(P.lock)return;P.held=v;if(!v){P.tx=BX;P.ty=REST}else P.ty=Math.max(P.ty,.12)};
W.drag=function(dx,dy){if(P.lock)return;var L=Math.max(.3,6.4*.306*cam.aspect-.52);P.tx=clamp(P.tx+dx*3.4,-L,L);P.ty=clamp(P.ty-dy*4,REST,1.0)};
var flip=1;W.jolt=function(a){if(P.lock)return;flip=-flip;P.vx+=flip*5.2*(a||1);P.vy+=3.4*(a||1);P.vr+=flip*4*(a||1)};
W.energy=function(){return P.e};
function stepCounter(dt){if(!P.lock){var n=Math.max(1,Math.ceil(dt/.012)),h=dt/n;for(var i=0;i<n;i++){var ax=(P.tx-P.x)*190-P.vx*13,ay=(P.ty-P.y)*190-P.vy*13;P.vx+=ax*h;P.vy+=ay*h;P.x+=P.vx*h;P.y+=P.vy*h;if(P.y<REST){P.y=REST;if(P.vy<-1.2)fire('thud');P.vy*=-.2}
   P.vr+=((-P.vx*.055-P.rz)*160-P.vr*12)*h;P.rz+=P.vr*h;var sp=Math.abs(P.vx)+Math.abs(P.vy);P.e+=sp*h;P.rattle+=sp*h;if(P.rattle>.42){P.rattle=0;if(sp>1.1)fire('rattle',clamp(sp/9,.15,1))}}
  box.position.set(P.x,P.y,0);box.rotation.set(P.vy*.02+.02,Math.sin(now*.7)*.03+P.vx*.03,P.rz);
  var up=clamp((P.y-REST)/1.3,0,1);shadow.position.x=.12+P.x;shadow.material.opacity=1-up*.75;shadow.scale.set(1+up*.5,1+up*.4,1)}
 doll.userData.w*=Math.pow(.32,dt);doll.rotation.z=Math.sin(now*7)*doll.userData.w}
W.nudge=function(a){if(doll)doll.userData.w=a||.22};
W.bare=0;W.hitDoll=function(x,y){if(mode!=='counter'||W.bare===2)return false;var r=new T.Raycaster();r.setFromCamera(new T.Vector2(x*2-1,1-y*2),ctCam);var h=r.intersectObject(doll);if(!h.length)return false;return{u:h[0].uv.x,v:h[0].uv.y}};
/* 筒を返して、棒が落ちてくる */
W.stick=function(txt,g){P.lock=true;var m=stickTex(txt,g),f=function(o,b){o.map=m;o.needsUpdate=true};f(stick.material[4]);f(stick.material[5]);stick.material[4].metalness=0;stick.visible=true;
 var a={x:P.x,y:P.y,r:box.rotation.z,rx:box.rotation.x,ry:box.rotation.y},R=-Math.PI*.93,dx=doll.position.x,dz=doll.position.z;P.vx=P.vy=P.vr=0;
 return tween(1.15,function(k){doll.position.x=mix(dx,-.74,k);doll.position.z=mix(dz,-1.9,k);box.position.set(mix(a.x,.02,k),mix(a.y,.92,k)+Math.sin(k*Math.PI)*.12,mix(0,.35,k));box.rotation.set(mix(a.rx,.1,k),mix(a.ry,0,k),mix(a.r,R,k));shadow.material.opacity=mix(shadow.material.opacity,.12,k)})
 .then(function(){return tween(.75,function(k){box.rotation.z=R+Math.sin(k*Math.PI*5)*.05*(1-k);box.position.y=.92+Math.sin(k*Math.PI*5)*.035*(1-k)},ease.lin)})
 .then(function(){fire('slide');return tween(.55,function(k){stick.position.y=mix(.05,1.32,k)},ease.drop)})
 .then(function(){fire('clack');return tween(1.5,function(k){ctCam.position.set(mix(0,.2,k),mix(1.1,-.3,k),mix(6.4,3.6,k));ctCam.lookAt(mix(0,.2,k),mix(.12,-.62,k),0)})})};

/* ---- 番号の引き出し ---- */
var cb3,cbCam,dr=[],slip,cbLight;
var KAN=['一','二','三','四','五','六','七','八','九','十','十一','十二'];W.KAN=KAN;
function buildCabinet(){cb3=new T.Scene();cb3.background=new T.Color(0x0c0705);cbLight=lights(cb3);cbLight.position.set(-2.6,3.4,4.2);cbLight.intensity=.75;var sp=new T.PointLight(0xffb870,1.5,7,2);cb3.add(sp);cb3.userData.sp=sp;cb3.children[0].intensity=.16;cbCam=new T.PerspectiveCamera(40,.56,.1,30);
 var wm=tex.wood.clone();wm.encoding=T.sRGBEncoding;wm.needsUpdate=true;wm.wrapS=wm.wrapT=T.RepeatWrapping;
 var fr=new T.MeshStandardMaterial({map:wm,color:0x4a2c1c,roughness:.6,envMapIntensity:.5}),DW=1,DH=.62,GX=.1,GY=.1,cols=3,rows=4,tw=cols*(DW+GX)+GX,th=rows*(DH+GY)+GY;
 function bx(w,h,d,x,y,z,m,s){var q=new T.Mesh(new T.BoxGeometry(w,h,d),m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;(s||cb3).add(q);return q}
 for(var i=0;i<=cols;i++)bx(GX,th,.9,-tw/2+GX/2+i*(DW+GX),0,-.45,fr);for(i=0;i<=rows;i++)bx(tw,GY,.9,0,-th/2+GY/2+i*(DH+GY),-.451,fr);
 bx(tw+.3,.16,1.05,0,th/2+.08,-.42,fr);bx(tw+.3,.2,1.05,0,-th/2-.1,-.42,fr);[-1,1].forEach(function(k){bx(3,th+12,.9,k*(tw/2+1.5),0,-.6,fr)});bx(9,6,.9,0,th/2+3.15,-.62,fr);bx(9,6,.9,0,-th/2-3.2,-.62,fr);bx(tw,th,.05,0,0,-.9,new T.MeshStandardMaterial({color:0x080402}));
 var iron=new T.MeshStandardMaterial({color:0x7a5a2c,metalness:.95,roughness:.34,envMapIntensity:1.6});
 for(i=0;i<12;i++){var G=new T.Group(),c=i%3,r=Math.floor(i/3),x=-tw/2+GX+DW/2+c*(DW+GX),y=th/2-GY-DH/2-r*(DH+GY);
  var u=wm.clone();u.needsUpdate=true;u.repeat.set(.42,.3);u.offset.set((i*.217)%1,(i*.391)%1);u.rotation=Math.PI/2;var q=.82+.18*((i*7)%5)/4,fm=new T.MeshStandardMaterial({map:u,color:new T.Color(q*.60,q*.45,q*.34),roughness:.46,envMapIntensity:.55});
  bx(DW-.025,DH-.025,.07,0,0,0,fm,G);var im=new T.MeshStandardMaterial({map:wm,color:0x8d6a45,roughness:.8,envMapIntensity:.4});bx(.04,DH-.12,.8,-DW/2+.06,-.02,-.42,im,G);bx(.04,DH-.12,.8,DW/2-.06,-.02,-.42,im,G);bx(DW-.1,.03,.8,0,-DH/2+.06,-.42,im,G);bx(DW-.1,DH-.12,.04,0,-.02,-.8,im,G);
  var lc=canvas(200,260),lx=lc.getContext('2d');lx.fillStyle='#efe3c6';lx.fillRect(0,0,200,260);for(var j=0;j<240;j++){lx.fillStyle='rgba(130,90,40,'+Math.random()*.10+')';lx.fillRect(Math.random()*200,Math.random()*260,Math.random()*22,1)}lx.strokeStyle='#a5301f';lx.lineWidth=5;lx.strokeRect(12,12,176,236);lx.fillStyle='#1c110a';lx.textAlign='center';lx.textBaseline='middle';var ch=(KAN[i]+'番').split('');lx.font=(ch.length>2?78:104)+'px "Yuji Boku",serif';ch.forEach(function(k,j){lx.fillText(k,100,130+(j-(ch.length-1)/2)*(ch.length>2?76:108))});
  var lb=new T.Mesh(new T.PlaneGeometry(.29,.377),new T.MeshStandardMaterial({map:ctex(lc),roughness:.95}));lb.position.set(0,.075,.0365);lb.receiveShadow=true;G.add(lb);
  var kn=new T.Mesh(new T.TorusGeometry(.062,.013,12,28),iron);kn.position.set(0,-.225,.075);kn.rotation.x=-.35;kn.castShadow=true;G.add(kn);var pl=new T.Mesh(new T.CylinderGeometry(.03,.034,.03,20).rotateX(Math.PI/2),iron);pl.position.set(0,-.168,.045);G.add(pl);
  G.position.set(x,y,.0);G.userData={x:x,y:y};cb3.add(G);dr.push(G)}
 var pc=canvas(256,110),px=pc.getContext('2d');px.fillStyle='#efe5cd';px.fillRect(0,0,256,110);px.fillStyle='#241812';px.font='34px "Yuji Boku",serif';px.textAlign='center';px.textBaseline='middle';px.fillText('お み く じ',128,56);for(j=0;j<200;j++){px.fillStyle='rgba(150,120,70,'+Math.random()*.12+')';px.fillRect(Math.random()*256,Math.random()*110,Math.random()*20,1)}
 slip=new T.Mesh(new T.BoxGeometry(.6,.262,.035),new T.MeshStandardMaterial({map:ctex(pc),color:0xe9dfcc,roughness:.95,envMapIntensity:.6}));slip.castShadow=true;slip.visible=false;cb3.add(slip)}
function camAt(px,py,pz,lx,ly,lz){cb3.userData.sp.position.set(px-.5,py+.35,Math.min(pz-.6,2.2));cbCam.position.set(px,py,pz);cbCam.lookAt(lx,ly,lz)}

W.cabinet=function(n){var d=dr[n].userData;dr.forEach(function(g){g.position.z=0});slip.visible=false;var FAR=Math.min(11,1.86/(.364*cam.aspect));camAt(0,.1,FAR,0,-.35,0);
 return W.to('cabinet',.9).then(function(){return tween(2.1,function(k){camAt(mix(0,d.x*.96,k),mix(.1,d.y+.55,k),mix(FAR,2.9,k),mix(0,d.x,k),mix(-.35,d.y-.22,k),0)})})};
W.hitDrawer=function(x,y,n){var r=new T.Raycaster();r.setFromCamera(new T.Vector2(x*2-1,1-y*2),cbCam);return r.intersectObject(dr[n],true).length>0};
W.open=function(n){var g=dr[n],d=g.userData;fire('drawer');slip.visible=true;slip.rotation.set(-1.2,0,.09);slip.position.set(d.x,d.y-.12,-.36);
 var up=tween(1.5,function(k){g.position.z=k*.74;slip.position.z=-.36+k*.74;camAt(mix(d.x*.96,d.x,k),mix(d.y+.55,d.y+1.75,k),mix(2.9,1.85,k),d.x,mix(d.y-.22,d.y-.25,k),mix(0,.36,k))},ease.io);
 return up.then(function(){return W.wait(.35)}).then(function(){fire('paper');var q0=slip.quaternion.clone(),p0=slip.position.clone(),dir=new T.Vector3();cbCam.getWorldDirection(dir);var p1=cbCam.position.clone().addScaledVector(dir,1.25),q1=cbCam.quaternion.clone();
  return tween(1.5,function(k){slip.position.lerpVectors(p0,p1,k);slip.position.y+=Math.sin(k*Math.PI)*.12;slip.quaternion.slerpQuaternions(q0,q1,k)})})};
/* 紙がいま画面のどこに、どの幅で見えているか */
W.slipRect=function(){var a=new T.Vector3(-.3,0,.018),b=new T.Vector3(.3,0,.018);slip.updateMatrixWorld();a.applyMatrix4(slip.matrixWorld).project(cbCam);b.applyMatrix4(slip.matrixWorld).project(cbCam);return{y:(1-(a.y+b.y)/2)/2,w:(b.x-a.x)/2}};
W.hideSlip=function(){slip.visible=false};

/* ---- 場面の切り替え ---- */
var prev=null,fade=1;
W.to=function(m,sec){if(m===mode)return Promise.resolve();prev=mode;mode=m;fade=0;if(m==='counter'){resetBox();doll.position.set(-.68,-.98,-1.2);ctCam.position.set(0,1.1,6.4);ctCam.lookAt(0,.12,0)}if(m==='walk'){lamps.forEach(function(l){l.on=0;l.go=false})}return tween(sec||1.2,function(k){fade=k},ease.lin).then(function(){prev=null;fade=1})};
W.mode=function(){return mode};
W.sun=0;W.dawn=function(sec){return W.to('dawn',sec||1.6)};
W.look=function(x,y){look.tx=clamp(x,-1,1);look.ty=clamp(y,-1,1)};

/* ---- 歩く ---- */
var goal=0,v=0,walking=false,foot=0;
W.walk=function(on){walking=on};W.stepOnce=function(){goal=Math.min(W.END,Math.max(goal,W.s)+1.25)};W.resetWalk=function(){evT=-1;W.s=goal=v=foot=0;arrived=false};
var arrived=false;
function stepWalk(dt){if(mode!=='walk')return;if(walking)goal=Math.min(W.END,W.s+1.3);var want=W.s<goal-.02?Math.min(1.75,(goal-W.s)*3.2+.25):0;v+=(want-v)*Math.min(1,dt*4.5);W.s=Math.min(W.END,W.s+v*dt);
 var f=Math.floor(W.s/.72);if(f>foot){foot=f;fire('step',f)}
 lamps.forEach(function(l){var d=l.z-W.s;if(!l.go&&d<9.8&&W.s>6){l.go=true;fire('lamp')}if(l.go)l.on=Math.min(1,l.on+dt*1.6)});
 stepEvent(dt);fire('progress',W.s/W.END);if(W.s>=W.END-.15&&!arrived){arrived=true;walking=false;fire('arrive')}}

/* ---- 描く ---- */
function drawWalk(op){var s=W.s,bob=reduced?0:Math.min(1,v/1.4),ph=s/.72*Math.PI,by=Math.abs(Math.sin(ph))*.05*bob-.02*bob,bx=Math.sin(ph)*.035*bob,br=Math.sin(ph)*.0045*bob,idle=reduced?0:Math.sin(now*.6)*.012;
 function cs(z){cam.position.set(bx+look.x*.12,by+idle,z);cam.rotation.set(-look.y*.03,-look.x*.05,br)}
 rooms.forEach(function(r,i){if(s<r.a-.001||(i<rooms.length-1&&s>r.b+.001))return;var k=i?ss(r.a,r.a+(i===4?2.3:2),s):1;if(k<=0)return;r.m.uniforms.op.value=k*op;r.m.uniforms.warm.value=ss(6,24,s)*.8;r.m.uniforms.mist.value=i===4?.75*(1-ss(20.6,23,s)):.12+.8*ss(17.5,21,s);cs(-(s-r.a));ren.clearDepth();ren.render(r.sc,cam)});
 cs(-s);ren.clearDepth();var td=14-s;torii.visible=td>.15;torii.material.uniforms.op.value=op*ss(.15,1.2,td);torii.material.uniforms.br.value=.92;
 lamps.forEach(function(l){var d=l.z-s,a=ss(17,10,d)*ss(.2,1.2,d)*op;l.m.visible=l.g.visible=l.ft[0].visible=l.ft[1].visible=d>.2&&a>.004;l.ft[0].material.opacity=l.ft[1].material.opacity=a;l.m.material.uniforms.op.value=a;l.m.material.uniforms.lit.value=l.on;l.m.material.uniforms.br.value=.75+.2*l.on;l.g.material.opacity=a*l.on*(.62+.1*Math.sin(now*9+l.z)+.06*Math.sin(now*23+l.z*3))});
 ren.render(sprites,cam);dustDraw(snow,op,s)}
function ss2(a,b,x){return ss(a,b,x)}
function dustDraw(d,op,cz){d.m.uniforms.t.value=now;d.m.uniforms.cz.value=cz||0;d.m.uniforms.op.value=op;d.m.uniforms.px.value=ren.getPixelRatio()*stage.clientHeight/700;ren.render(d.sc,cam)}
function drawBg(t,op,br,sun){if(bg.material.uniforms.m.value!==t)setBg(t);var u=bg.material.uniforms;u.op.value=op;u.br.value=br;u.sun.value=sun;u.of.value.set(look.x*.012,-look.y*.008);ren.render(bgScene,bgCam)}
var veil;
function drawMode(m,op){if(m==='walk')drawWalk(op);
 else if(m==='counter'){bgZoom=1.05;drawBg(tex.juyosho,op,1,0);ctCam.aspect=cam.aspect;ctCam.fov=cam.aspect<.62?34:34;ctCam.updateProjectionMatrix();ren.clearDepth();box.visible=shadow.visible=op>.5&&!W.bare;ct.children.forEach(function(c){if(c.isMesh&&c!==shadow)c.visible=op>.5&&W.bare!==2});ren.render(ct,ctCam)}
 else if(m==='cabinet'){cbCam.aspect=cam.aspect;cbCam.updateProjectionMatrix();ren.clearDepth();ren.render(cb3,cbCam);if(op<1){/* 暗がりから灯りが入る */}}
 else if(m==='hall'){bgZoom=1.05;drawBg(W.hall,op,.9,0);cam.position.set(0,0,0);cam.rotation.set(0,0,0);dustDraw(snow,op,0)}
 else if(m==='dawn'){bgZoom=1.05;drawBg(W.dawnTex,op,1,(W.dawnTex===tex.hatsuhi||W.keep==='unkai'?1:.12)*W.sun*(.32+.05*Math.sin(now*.8)));cam.position.set(0,0,0);cam.rotation.set(0,0,0);dustDraw(gold,op*.9,0)}}
var acc=0,slow=0;
function loop(t){requestAnimationFrame(loop);if(!W.ok||document.hidden){last=t;return}var dt=Math.min(.1,Math.max(0,(t-last)/1000));last=t;now+=dt;
 if(dt>.045)slow++;else slow=Math.max(0,slow-1);if(slow>50&&ren.getPixelRatio()>1){slow=-200;ren.setPixelRatio(1);ren.setSize(stage.clientWidth,stage.clientHeight,false)}
 look.x+=(look.tx-look.x)*Math.min(1,dt*3);look.y+=(look.ty-look.y)*Math.min(1,dt*3);
 for(var i=0;i<tweens.length;i++){var w=tweens[i];w.t+=dt;if(w.t<0)continue;var k=clamp(w.t/w.d,0,1);w.f(w.e(k));if(k>=1){tweens.splice(i--,1);w.ok()}}
 stepWalk(dt);if(mode==='counter'||prev==='counter')stepCounter(dt);
 ren.clear();
 /* 切り替え：引き出しと筒の場面は暗転、写真どうしは重ねる */
 if(prev&&(mode==='cabinet'||mode==='counter')){var h=fade<.5;drawMode(h?prev:mode,1);cv.style.opacity=h?1-fade*2:fade*2-1}
 else{if(cv.style.opacity!=='1')cv.style.opacity='1';if(prev){drawMode(prev,1);if(mode==='cabinet')drawMode(mode,1);else drawMode(mode,ease.io(fade))}else drawMode(mode,1)}}
})();
