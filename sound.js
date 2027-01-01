/* 境内の音。音源ファイルは使わず、その場で作る。 */
(function(){var S=window.Sound={on:false},ac,out,rev,noise,wind;
function boot(){if(ac)return;ac=new (window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.gain.value=.9;var c=ac.createDynamicsCompressor();out.connect(c);c.connect(ac.destination);
 noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);var d=noise.getChannelData(0),i;for(i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 var ir=ac.createBuffer(2,ac.sampleRate*2.6,ac.sampleRate);for(var k=0;k<2;k++){var q=ir.getChannelData(k);for(i=0;i<q.length;i++)q[i]=(Math.random()*2-1)*Math.pow(1-i/q.length,3.2)}
 rev=ac.createConvolver();rev.buffer=ir;var g=ac.createGain();g.gain.value=.35;rev.connect(g);g.connect(out)}
function env(v,a,d,t){var g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,v),t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);return g}
function nz(type,f,q,v,a,d,wet,dt,f2){var t=ac.currentTime+(dt||0),s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=env(v,a,d,t);s.buffer=noise;b.type=type;b.frequency.setValueAtTime(f,t);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+a+d);b.Q.value=q;s.connect(b);b.connect(g);g.connect(out);if(wet)g.connect(rev);s.start(t,Math.random()*1.2);s.stop(t+a+d+.05)}
function tone(f,v,a,d,wet,dt,type,f2){var t=ac.currentTime+(dt||0),o=ac.createOscillator(),g=env(v,a,d,t);o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+a+d);o.connect(g);if(wet!==2)g.connect(out);if(wet)g.connect(rev);o.start(t);o.stop(t+a+d+.05)}
var A={
 step:function(){var i,n=5+Math.random()*4;nz('lowpass',420,.6,.34,.008,.13,0);for(i=0;i<n;i++)nz('bandpass',1500+Math.random()*3200,2.5,.10+Math.random()*.08,.002,.03+Math.random()*.04,1,Math.random()*.15)},
 lamp:function(){nz('bandpass',700,1,.10,.02,.25,1,0,300)},
 rattle:function(v){var i,n=2+Math.floor(v*4);for(i=0;i<n;i++){var f=900+Math.random()*1500;tone(f,.10*v+.02,.001,.045,1,Math.random()*.06,'triangle',f*.8);nz('bandpass',f*1.6,6,.22*v,.001,.03,1,Math.random()*.06)}},
 thud:function(){tone(150,.4,.002,.13,1,0,'sine',70);nz('lowpass',700,.8,.22,.001,.05,1)},
 slide:function(){nz('bandpass',1900,3,.16,.05,.4,1,0,3600)},
 clack:function(){[1180,1760,2630].forEach(function(f,i){tone(f,.16/(i+1),.001,.10,1,0,'triangle')});nz('bandpass',2400,4,.35,.001,.03,1)},
 drawer:function(){nz('lowpass',520,1.2,.42,.15,1.15,1,0,240);nz('bandpass',1100,5,.06,.2,.9,1,.05,700);tone(110,.35,.002,.16,1,1.38,'sine',60)},
 paper:function(){for(var i=0;i<7;i++)nz('highpass',2600+Math.random()*2600,.8,.05+Math.random()*.09,.004,.05+Math.random()*.08,1,Math.random()*.34)},
 bell:function(){[[1,.20,3.4],[2.01,.11,2.4],[2.76,.09,1.8],[5.4,.045,1]].forEach(function(p){tone(620*p[0],p[1],.003,p[2],1)})},
 suzu:function(){for(var i=0;i<9;i++)tone(2500+Math.random()*2300,.035,.002,.2+Math.random()*.25,1,i*.045+Math.random()*.03)},
 taiko:function(){tone(92,.8,.003,.9,1,0,'sine',46);nz('lowpass',260,.8,.5,.002,.12,1)},
 dawn:function(){[440,493.88,587.33,659.25,739.99,880].forEach(function(f,i){[0,1.5].forEach(function(c){tone(f*(1+c/1200*3),.030,1.1+i*.14,4.6,1,i*.09,'sawtooth')});tone(f,.05,.9,4.8,1,i*.09)})},
 yarn:function(){nz('lowpass',900,.7,.10,.02,.12,0);nz('bandpass',2600,1.5,.03,.01,.08,1)},
 gara:function(v){v=v||.6;for(var i=0;i<4;i++){var f=1150+Math.random()*900;tone(f,.085*v,.002,.22,1,i*.035,'triangle',f*.96);nz('bandpass',f*2.2,7,.16*v,.001,.05,1,i*.035)}tone(540,.07*v,.002,.5,1)},
 mee:function(){var i;for(i=0;i<9;i++)tone(430+(i%2)*46-i*6,.07,.012,.055,1,i*.062,'sawtooth')},
 hanabi:function(){nz('bandpass',900,6,.03,.5,.5,1,0,2600);tone(70,.7,.003,.8,1,1,'sine',34);nz('lowpass',900,.6,.45,.003,.5,1,1,120);for(var i=0;i<14;i++)nz('highpass',4200,1,.05,.001,.03,1,1.25+Math.random()*.9)},
 star:function(){[1568,1975,2349,3136].forEach(function(f,i){tone(f,.035,.004,.7,1,i*.07)})},
 crane:function(){for(var i=0;i<6;i++)nz('bandpass',1500+i*160,1.2,.07,.03,.1,1,i*.16)},
 koto:function(){[293.7,329.6,440,493.9,587.3,880].forEach(function(f,i){tone(f,.13,.003,1.3,1,i*.11,'triangle')})},
 tap:function(){tone(420,.08,.002,.08,0,0,'triangle')}};
S.play=function(k,v){if(!S.on||!ac)return;try{A[k](v)}catch(e){S.err=(S.err||'')+k+':'+e.message+' '}};
S.toggle=function(){try{S.on=!S.on;if(S.on){boot();ac.resume();if(!wind){var s=ac.createBufferSource(),b=ac.createBiquadFilter(),l=ac.createOscillator(),lg=ac.createGain();wind=ac.createGain();s.buffer=noise;s.loop=true;b.type='lowpass';b.frequency.value=330;l.frequency.value=.11;lg.gain.value=130;l.connect(lg);lg.connect(b.frequency);s.connect(b);b.connect(wind);wind.connect(out);wind.gain.value=0;s.start();l.start()}wind.gain.setTargetAtTime(.055,ac.currentTime,.8)}else{wind.gain.setTargetAtTime(0,ac.currentTime,.1);out.gain.setTargetAtTime(0,ac.currentTime,.05)}if(S.on)out.gain.setTargetAtTime(.9,ac.currentTime,.05)}catch(e){S.on=false}return S.on};
document.addEventListener('visibilitychange',function(){if(ac){if(document.hidden)ac.suspend();else if(S.on)ac.resume()}});
})();
