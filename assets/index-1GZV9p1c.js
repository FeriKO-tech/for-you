var ft=Object.defineProperty;var vt=(p,t,e)=>t in p?ft(p,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):p[t]=e;var o=(p,t,e)=>vt(p,typeof t!="symbol"?t+"":t,e);import{g}from"./gsap-DdEiTQuA.js";import{V as f,I as gt,G as Z,S as k,N as yt,F as xt,M as N,a as wt,T as Mt,A as j,b as x,B as et,c as A,d as X,P as it,e as St,f as at,g as Tt,h as F,C as Pt,i as ot,L as At,j as bt,D as q,R as Ct,k as Lt,l as Ht,W as Ft,m as It,n as Gt}from"./three-BSUg6Dii.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const n of s.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&i(n)}).observe(document,{childList:!0,subtree:!0});function e(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=e(a);fetch(a.href,s)}})();const P={recipientName:"кисуля",introGreetingTemplate:"Кое-что важное для тебя, {name}",unlockHint:"Удерживай, чтобы открыть",holdDurationMs:1200,letterDedicationTemplate:"Для тебя, {name}",confessionLines:["На любом языке мира это звучит одинаково.","Ты — лучшее, что со мной случилось.","Я тебя люблю."]};function kt(){if(typeof window<"u"){const t=new URLSearchParams(window.location.search).get("name")?.trim();if(t&&t.length>0)return t.slice(0,40)}return P.recipientName}function _(p,t){return p.replace("{name}",t)}const Y=[{text:"Я тебя люблю",lang:"Русский",script:"serif",italic:!0},{text:"I love you",lang:"English",script:"serif",italic:!0},{text:"愛してる",lang:"日本語",script:"jp"},{text:"Je t’aime",lang:"Français",script:"serif",italic:!0},{text:"사랑해",lang:"한국어",script:"kr"},{text:"Σ’ αγαπώ",lang:"Ελληνικά",script:"sans"},{text:"我爱你",lang:"中文",script:"sc"},{text:"Я тебе кохаю",lang:"Українська",script:"serif",italic:!0},{text:"أحبك",lang:"العربية",script:"arabic"},{text:"Te quiero",lang:"Español",script:"serif",italic:!0},{text:"ฉันรักเธอ",lang:"ไทย",script:"thai"},{text:"Ti amo",lang:"Italiano",script:"serif",italic:!0},{text:"मैं तुमसे प्यार करता हूँ",lang:"हिन्दी",script:"devanagari"},{text:"Ich liebe dich",lang:"Deutsch",script:"serif"},{text:"Eu te amo",lang:"Português",script:"serif",italic:!0},{text:"Seni seviyorum",lang:"Türkçe",script:"sans"},{text:"Kocham cię",lang:"Polski",script:"sans"},{text:"Anh yêu em",lang:"Tiếng Việt",script:"sans"},{text:"Jag älskar dig",lang:"Svenska",script:"serif"},{text:"Ik hou van jou",lang:"Nederlands",script:"serif"},{text:"Jeg elsker deg",lang:"Norsk",script:"serif"},{text:"Jeg elsker dig",lang:"Dansk",script:"serif"},{text:"Minä rakastan sinua",lang:"Suomi",script:"sans"},{text:"Miluji tě",lang:"Čeština",script:"sans"},{text:"Te iubesc",lang:"Română",script:"serif",italic:!0},{text:"Szeretlek",lang:"Magyar",script:"serif",italic:!0},{text:"Volim te",lang:"Hrvatski",script:"serif"},{text:"Aku cinta kamu",lang:"Indonesia",script:"sans"},{text:"Mahal kita",lang:"Filipino",script:"serif",italic:!0},{text:"Nakupenda",lang:"Kiswahili",script:"sans"},{text:"Aloha au iā ‘oe",lang:"Hawai‘i",script:"sans"},{text:"Ég elska þig",lang:"Íslenska",script:"sans"},{text:"Tá grá agam duit",lang:"Gaeilge",script:"serif"},{text:"T’estimo",lang:"Català",script:"serif",italic:!0},{text:"Ma armastan sind",lang:"Eesti",script:"sans"},{text:"Te amo",lang:"Latina",script:"serif",italic:!0}];let st=!1;function Rt(p){const t=window.Telegram?.WebApp;if(!t)return;const e=!!(t.initData&&t.initData.length>0||t.platform&&t.platform!=="unknown");st=e;try{t.ready(),t.expand(),t.disableVerticalSwipes?.(),e&&(t.setHeaderColor?.("#060208"),t.setBackgroundColor?.("#060208"),t.setBottomBarColor?.("#060208")),p&&t.onEvent&&t.onEvent("viewportChanged",p)}catch{}}function T(p="light"){const t=window.Telegram?.WebApp;if(st&&t?.HapticFeedback)try{p==="success"?t.HapticFeedback.notificationOccurred("success"):t.HapticFeedback.impactOccurred(p);return}catch{}if(typeof navigator<"u"&&typeof navigator.vibrate=="function")try{switch(p){case"soft":case"light":navigator.vibrate(10);break;case"medium":navigator.vibrate(18);break;case"rigid":case"heavy":navigator.vibrate(28);break;case"success":navigator.vibrate([16,40,26]);break}}catch{}}class Et{constructor(){o(this,"ctx",null);o(this,"masterGain",null);o(this,"reverbNode",null);o(this,"padFilter",null);o(this,"padBus",null);o(this,"chargeGain",null);o(this,"chargeFilter",null);o(this,"isMuted",!1);o(this,"isSoundscapeActive",!1);o(this,"chimeStep",0);o(this,"actMode",1);o(this,"lastFocusTickMs",0);o(this,"chimeScale",[523.25,587.33,659.25,698.46,783.99,880,1046.5,1174.66,1318.51])}ensureContext(){if(typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;const e=new t;this.ctx=e;const i=e.createDynamicsCompressor();i.threshold.value=-16,i.knee.value=22,i.ratio.value=3.5,i.attack.value=.015,i.release.value=.25,i.connect(e.destination);const a=e.createGain();a.gain.value=this.isMuted?0:.82,a.connect(i),this.masterGain=a,this.reverbNode=this.createVelvetReverb(e,3.1,2.4);const s=e.createGain();s.gain.value=.52,this.reverbNode.connect(s),s.connect(a),this.setupChargeVoices(e)}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}createVelvetReverb(t,e,i){const a=t.sampleRate,s=Math.floor(a*e),n=t.createBuffer(2,s,a);for(let l=0;l<2;l++){const d=n.getChannelData(l);let r=0;for(let h=0;h<s;h++){const u=h/s,m=Math.random()*2-1;r=r*.74+m*.26;const v=Math.pow(1-u,i)*(1-Math.exp(-h/(a*.018)));d[h]=r*v*.65}}const c=t.createConvolver();return c.buffer=n,c}setupChargeVoices(t){if(!this.masterGain||!this.reverbNode)return;const e=t.createBiquadFilter();e.type="lowpass",e.frequency.value=200,e.Q.value=2.2;const i=t.createGain();i.gain.value=1e-4,e.connect(i),i.connect(this.masterGain),i.connect(this.reverbNode),[174.61,261.63,392].forEach((s,n)=>{const c=t.createOscillator();c.type=n===1?"triangle":"sine",c.frequency.value=s,c.detune.value=(n-1)*5;const l=t.createGain();l.gain.value=n===2?.14:.24,c.connect(l),l.connect(e),c.start()}),this.chargeFilter=e,this.chargeGain=i}setHoldProgress(t){const e=this.ctx;if(!e||!this.chargeGain||!this.chargeFilter)return;const i=Math.max(0,Math.min(1,t)),a=e.currentTime;if(i<=.005)this.chargeGain.gain.setTargetAtTime(1e-4,a,.08),this.chargeFilter.frequency.setTargetAtTime(190,a,.1);else{const s=.02+i*.14,n=210+Math.pow(i,1.55)*1450;this.chargeGain.gain.setTargetAtTime(s,a,.045),this.chargeFilter.frequency.setTargetAtTime(n,a,.045)}}startAmbientSoundscape(){const t=this.ensureContext();if(!t||!this.masterGain||!this.reverbNode)return;if(this.setHoldProgress(0),!this.isSoundscapeActive){this.isSoundscapeActive=!0,this.actMode=2;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.value=260,i.Q.value=.85;const a=t.createGain();a.gain.setValueAtTime(1e-4,t.currentTime),a.gain.exponentialRampToValueAtTime(.22,t.currentTime+2.6),i.connect(a),a.connect(this.masterGain),a.connect(this.reverbNode);const s=t.createOscillator();s.type="sine",s.frequency.value=.095;const n=t.createGain();n.gain.value=135,s.connect(n),n.connect(i.frequency),s.start(),[{freq:87.31,type:"sine",detune:-3,level:.34},{freq:130.81,type:"sine",detune:4,level:.24},{freq:174.61,type:"triangle",detune:-6,level:.18},{freq:220,type:"triangle",detune:5,level:.15},{freq:329.63,type:"sine",detune:-4,level:.11},{freq:392,type:"sine",detune:7,level:.08}].forEach(l=>{const d=t.createOscillator();d.type=l.type,d.frequency.value=l.freq,d.detune.value=l.detune;const r=t.createGain();r.gain.value=l.level,d.connect(r),r.connect(i),d.start()}),i.frequency.setTargetAtTime(520,t.currentTime+.2,1.4),this.padFilter=i,this.padBus=a}[349.23,440,523.25,659.25,783.99,1046.5].forEach((i,a)=>{this.scheduleCrystalVoice(i,.07+a*.085,.095-a*.008,(a-2.5)*.22)})}setMotionEnergy(t){if(!this.ctx||!this.padFilter||!this.isSoundscapeActive)return;const e=Math.max(0,Math.min(1,t)),a=(this.actMode===3?640:490)+e*680;this.padFilter.frequency.setTargetAtTime(a,this.ctx.currentTime,.14)}setActMode(t){if(this.actMode=t,!this.ctx||!this.padBus||!this.padFilter)return;const e=this.ctx.currentTime;t===3?(this.padBus.gain.setTargetAtTime(.25,e,.8),this.padFilter.frequency.setTargetAtTime(660,e,.9),[523.25,659.25,880,1046.5].forEach((i,a)=>{this.scheduleCrystalVoice(i,a*.12,.065,(a-1.5)*.28)})):t===2&&(this.padBus.gain.setTargetAtTime(.22,e,.6),this.padFilter.frequency.setTargetAtTime(490,e,.7))}triggerHeartbeat(t){const e=this.ctx;if(!e||!this.masterGain||!this.isSoundscapeActive||this.isMuted)return;const i=e.currentTime,a=t==="lub",s=this.actMode===3?.55:1,n=e.createOscillator();n.type="sine";const c=a?68:56,l=a?33:29,d=a?.16:.13;n.frequency.setValueAtTime(c,i),n.frequency.exponentialRampToValueAtTime(l,i+d);const r=e.createOscillator();r.type="triangle",r.frequency.setValueAtTime(c*1.5,i),r.frequency.exponentialRampToValueAtTime(l*1.25,i+d*.85);const h=e.createBiquadFilter();h.type="lowpass",h.frequency.value=a?118:98,h.Q.value=1.1;const u=e.createGain(),m=(a?.26:.17)*s;u.gain.setValueAtTime(1e-4,i),u.gain.linearRampToValueAtTime(m,i+.016),u.gain.exponentialRampToValueAtTime(1e-4,i+d+.05);const v=e.createGain();v.gain.value=.22,n.connect(h),r.connect(v),v.connect(h),h.connect(u),u.connect(this.masterGain),n.start(i),r.start(i),n.stop(i+d+.07),r.stop(i+d+.07)}playInteractiveChime(t=0){if(!this.ctx||this.isMuted)return;const e=this.chimeScale[this.chimeStep%this.chimeScale.length],i=this.chimeScale[(this.chimeStep+4)%this.chimeScale.length];this.chimeStep++,this.scheduleCrystalVoice(e,0,.095,t),this.scheduleCrystalVoice(i*2,.035,.028,-t*.6)}playMorphTransition(t){if(!this.ctx||this.isMuted)return;const e=[[349.23,440,523.25,659.25],[392,523.25,587.33,783.99],[440,523.25,659.25,880]];e[t%e.length].forEach((a,s)=>{this.scheduleCrystalVoice(a,s*.055,.058,(s-1.5)*.3)})}playLanguageFocusTick(){if(!this.ctx||this.isMuted||!this.isSoundscapeActive)return;const t=performance.now();if(t-this.lastFocusTickMs<260)return;this.lastFocusTickMs=t;const e=this.chimeScale[this.chimeStep++%this.chimeScale.length];this.scheduleCrystalVoice(e*2,0,.016,0)}playSparkCascade(){if(!this.ctx||this.isMuted)return;[523.25,659.25,783.99,880,1046.5,1318.51,1567.98].forEach((e,i)=>{const a=Math.sin(i*1.3)*.55;this.scheduleCrystalVoice(e,i*.068,.082-i*.006,a)})}scheduleCrystalVoice(t,e,i,a=0){const s=this.ctx;if(!s||!this.masterGain||!this.reverbNode)return;const n=s.currentTime+Math.max(0,e),c=1.65,l=s.createOscillator();l.type="sine",l.frequency.setValueAtTime(t,n);const d=s.createOscillator();d.type="sine",d.frequency.setValueAtTime(t*2.995,n);const r=s.createGain();r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(i*.22,n+.006),r.gain.exponentialRampToValueAtTime(1e-4,n+.28);const h=s.createGain();h.gain.setValueAtTime(1e-4,n),h.gain.linearRampToValueAtTime(Math.max(.005,i),n+.01),h.gain.exponentialRampToValueAtTime(1e-4,n+c);const u=s.createStereoPanner();u.pan.setValueAtTime(Math.max(-.85,Math.min(.85,a)),n),l.connect(h),d.connect(r),r.connect(u),h.connect(u),u.connect(this.masterGain),u.connect(this.reverbNode),l.start(n),d.start(n),l.stop(n+c+.05),d.stop(n+.32)}toggleMute(){if(this.isMuted=!this.isMuted,this.ctx&&this.masterGain){const t=this.isMuted?1e-4:.82;this.masterGain.gain.setTargetAtTime(t,this.ctx.currentTime,.09)}return this.isMuted}getMuted(){return this.isMuted}}const J=1.24,K=1.34,$=1.22,nt=-.23;function Wt(p,t,e){const i=.76*p*p+2.25*e*e+t*t-1,a=t*t*t;return i*i*i-2.35*p*p*a-.12*e*e*a}function Bt(p,t,e,i=new f){const a=.76*p*p+2.25*e*e+t*t-1,s=a*a,n=t*t,c=n*t,l=4.56*p*s-4.7*p*c,d=6*t*s-7.05*p*p*n-.36*e*e*n,r=13.5*e*s-.24*e*c;return i.set(l/J,d/K,r/$),i.lengthSq()<1e-10?i.set(0,1,0):i.normalize(),i}function O(p,t,e,i=new f,a=new f){const s=Math.hypot(p,t,e)||1,n=p/s,c=t/s,l=e/s,d=.16;let r=0,h=2.2;for(let w=0;w<20;w++){const y=(r+h)*.5,S=n*y,L=d+c*y,b=l*y;Wt(S,L,b)<=0?r=y:h=y}const u=(r+h)*.5,m=n*u,v=d+c*u,M=l*u;return Bt(m,v,M,a),i.set(m*J,(v+nt)*K,M*$),{position:i,normal:a,radialDist:i.length()}}function rt(p,t,e=!1,i=new f){const a=(p+.5)/t,s=p%3,n=e?.65+Math.pow(a,.78)*1.65:.18+Math.pow(Math.random(),.75)*2.15,c=n*2.35+s*Math.PI*2/3,l=e?(p%5-2)*.08:(Math.random()-.5)*.52,d=c+l,r=Math.cos(d)*n,h=Math.sin(d)*n,u=(1-Math.min(1,n/2.4))*(e?.34:.42)+.08,m=e?Math.sin(p*1.9)*u:(Math.random()-.5)*2*u,v=.64,M=Math.cos(v),w=Math.sin(v);return i.set(r,m*M-h*w,m*w+h*M),i}function lt(p,t=.22,e=0,i=new f){const a=p*Math.PI*2,s=Math.sin(a),n=Math.cos(a),c=1+s*s,l=2.05*n/c,d=1.72*s*n/c,r=.58*s,h=Math.cos(e)*t*.65,u=Math.sin(e)*t,m=Math.cos(e+1.1)*t*.85;return i.set(l+h,d+u,r+m),i}function Nt(p=4){const t=new gt(1,p),e=t.attributes.position,i=t.attributes.normal,a=new f,s=new f;for(let n=0;n<e.count;n++)O(e.getX(n),e.getY(n),e.getZ(n),a,s),e.setXYZ(n,a.x,a.y,a.z),i.setXYZ(n,s.x,s.y,s.z);return e.needsUpdate=!0,i.needsUpdate=!0,t.computeBoundingSphere(),t}function zt(p){const t=Math.PI*(3-Math.sqrt(5)),e=[];for(let l=0;l<p;l++){const r=1-(l+.5)/p*1.82+.03,h=Math.sqrt(Math.max(0,1-r*r)),u=t*l;e.push(new f(Math.cos(u)*h,r,Math.sin(u)*h).normalize())}const i=e.map(()=>new f),a=e.map(()=>new f),s=e.map(()=>new f),n=new f;for(let l=0;l<80;l++){for(let r=0;r<p;r++)O(e[r].x,e[r].y,e[r].z,i[r],a[r]),s[r].set(0,0,0);for(let r=0;r<p;r++)for(let h=r+1;h<p;h++){n.subVectors(i[r],i[h]),n.x*=.66;const u=Math.max(.032,n.lengthSq()),m=1/(u*Math.sqrt(u));n.multiplyScalar(m),s[r].add(n),s[h].sub(n)}const d=.0068*(1-l/100);for(let r=0;r<p;r++){const h=a[r],u=s[r];u.addScaledVector(h,-u.dot(h)),u.length()>2&&u.setLength(2),i[r].addScaledVector(u,d),i[r].y<-1.3&&(i[r].y=-1.3),i[r].y>1.02&&Math.abs(i[r].x)<.28&&(i[r].x+=(i[r].x>=0?1:-1)*.05),e[r].set(i[r].x/J,i[r].y/K-nt-.16,i[r].z/$).normalize()}}const c=e.map(l=>{const d=new f,r=new f;return O(l.x,l.y,l.z,d,r)});return c.sort((l,d)=>d.position.z-l.position.z),c}class Dt{constructor(){o(this,"periodSec",1.05);o(this,"prevPhase",.95)}update(t){const e=(t%this.periodSec+this.periodSec)%this.periodSec/this.periodSec,i=.08,a=.27,s=this.prevPhase>e&&(this.prevPhase<i||e>=i)||this.prevPhase<i&&e>=i,n=this.prevPhase<a&&e>=a;this.prevPhase=e;const c=(e-i)/.048,l=(e-a)/.056,d=Math.exp(-c*c),r=.66*Math.exp(-l*l),h=.06*(.5+.5*Math.sin(e*Math.PI*2)),u=Math.min(1,d+r+h),m=e>=i?e-i:e+1-i,v=Math.min(2.8,m*3.6),M=Math.max(0,1-m*1.45);return{pulse:u,waveRadius:v,waveStrength:M,triggeredLub:s,triggeredDub:n}}}class Yt{constructor(){o(this,"group",new Z);o(this,"mesh");o(this,"hitMesh");o(this,"material");o(this,"rings",[]);const t=Nt(4);this.material=new k({transparent:!0,depthWrite:!1,side:xt,blending:yt,uniforms:{uTime:{value:0},uForm:{value:0},uPull:{value:0},uHalo:{value:0},uMorphAlt:{value:0},uPulse:{value:0},uWaveRadius:{value:0},uWaveStrength:{value:0},uPointerLocal:{value:new f(0,0,10)},uPointerActive:{value:0}},vertexShader:`
        uniform float uTime;
        uniform float uForm;
        uniform float uPull;
        uniform float uHalo;
        uniform float uMorphAlt;
        uniform float uPulse;
        uniform vec3 uPointerLocal;
        uniform float uPointerActive;

        varying vec3 vWorldNormal;
        varying vec3 vWorldPos;
        varying vec3 vLocalPos;
        varying float vPointerProx;

        void main() {
          vec3 norm = normalize(normal);
          // В режимах Галактика / Бесконечность ядро сжимается в компактную центральную звезду
          vec3 heartTarget = position * 0.96;
          vec3 starCore = norm * 0.34;
          vec3 targetPos = mix(heartTarget, starCore, uMorphAlt);

          float seedRadius = 0.075 + uPull * 0.065 + sin(uTime * 2.8) * 0.007;
          vec3 seedPos = norm * seedRadius;

          float formSmooth = smoothstep(0.0, 1.0, uForm);
          vec3 pos = mix(seedPos, targetPos, formSmooth);

          float beatExpand = uPulse * 0.048 * formSmooth * (1.0 - uHalo);
          pos += norm * beatExpand;

          float dPtr = distance(pos, uPointerLocal);
          float ptrWave = exp(-dPtr * dPtr * 2.1) * uPointerActive * formSmooth * (1.0 - uHalo);
          pos += norm * (ptrWave * 0.045);
          vPointerProx = ptrWave;

          pos *= 1.0 + uHalo * 1.25;

          vLocalPos = pos;
          vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
          vWorldPos = worldPosition.xyz;
          vWorldNormal = normalize(mat3(modelMatrix) * norm);

          gl_Position = projectionMatrix * viewMatrix * worldPosition;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uForm;
        uniform float uPull;
        uniform float uHalo;
        uniform float uMorphAlt;
        uniform float uPulse;
        uniform float uWaveRadius;
        uniform float uWaveStrength;

        varying vec3 vWorldNormal;
        varying vec3 vWorldPos;
        varying vec3 vLocalPos;
        varying float vPointerProx;

        void main() {
          vec3 V = normalize(cameraPosition - vWorldPos);
          vec3 N = normalize(vWorldNormal);
          float NdotV = clamp(dot(N, V), 0.0, 1.0);

          float fresnelWide = pow(1.0 - NdotV, 2.2);
          float fresnelRim = pow(1.0 - NdotV, 4.6);

          // Тёмный обсидианово-гранатовый кристалл для максимального контраста с белым текстом
          vec3 obsidianCore = vec3(0.032, 0.004, 0.018);
          vec3 garnetBody = vec3(0.32, 0.02, 0.10);
          vec3 rubyRim = vec3(0.86, 0.09, 0.30);
          vec3 champagneGold = vec3(1.0, 0.78, 0.58);

          float r = length(vLocalPos);
          float waveBand = exp(-pow((r - uWaveRadius) * 3.4, 2.0)) * uWaveStrength;

          vec3 col = mix(obsidianCore, garnetBody, fresnelWide * 0.85);
          col += rubyRim * (fresnelRim * 0.72 + waveBand * 0.25);
          col += champagneGold * (pow(fresnelRim, 2.0) * 0.38 + vPointerProx * 0.32);

          vec3 seedCol = mix(rubyRim, champagneGold, fresnelWide * 0.65 + uPull * 0.35);
          col = mix(seedCol, col, smoothstep(0.0, 0.6, uForm));

          float seedAlpha = (0.18 + fresnelWide * 0.36 + uPull * 0.28) * (1.0 - smoothstep(0.0, 0.5, uForm));
          float heartAlpha = (0.72 - fresnelWide * 0.12 + fresnelRim * 0.22)
            * smoothstep(0.08, 0.85, uForm)
            * mix(1.0, 0.55, uMorphAlt);

          float alpha = (seedAlpha + heartAlpha) * (1.0 - smoothstep(0.0, 0.6, uHalo));

          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.84));
        }
      `}),this.mesh=new N(t,this.material),this.mesh.renderOrder=1,this.group.add(this.mesh);const e=new wt({visible:!1});this.hitMesh=new N(t,e),this.group.add(this.hitMesh),this.createOrbitalGyroRings()}createOrbitalGyroRings(){[{radius:1.92,tiltX:1.08,tiltY:.32,speed:.52},{radius:2.12,tiltX:-.92,tiltY:-.48,speed:-.41},{radius:2.34,tiltX:.38,tiltY:1.12,speed:.33}].forEach((e,i)=>{const a=new Mt(e.radius,.0085,6,96),s=new k({transparent:!0,depthWrite:!1,blending:j,uniforms:{uTime:{value:0},uOffset:{value:i*2.1},uOpacity:{value:.32}},vertexShader:`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,fragmentShader:`
          uniform float uTime;
          uniform float uOffset;
          uniform float uOpacity;
          varying vec2 vUv;

          void main() {
            float angle = vUv.x * 6.2831853;
            // Две бегущие световые кометы по орбите
            float cometA = pow(0.5 + 0.5 * sin(angle - uTime * 1.85 + uOffset), 10.0);
            float cometB = pow(0.5 + 0.5 * sin(angle * 2.0 + uTime * 1.25 - uOffset), 16.0);

            vec3 ruby = vec3(0.95, 0.14, 0.38);
            vec3 champagne = vec3(1.0, 0.85, 0.66);

            vec3 col = mix(ruby, champagne, clamp(cometA + cometB, 0.0, 1.0));
            float baseLine = 0.08;
            float alpha = (baseLine + cometA * 0.72 + cometB * 0.55) * uOpacity;

            gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.88));
          }
        `}),n=new N(a,s);n.rotation.set(e.tiltX,e.tiltY,0),n.renderOrder=2,this.group.add(n),this.rings.push({mesh:n,mat:s,baseTiltX:e.tiltX,baseTiltY:e.tiltY,speed:e.speed})})}update(t){const e=Math.max(t.morphGalaxy,t.morphInfinity),i=this.material.uniforms;i.uTime.value=t.time,i.uForm.value=t.form,i.uPull.value=t.pull,i.uHalo.value=t.halo,i.uMorphAlt.value=e,i.uPulse.value=t.pulse,i.uWaveRadius.value=t.waveRadius,i.uWaveStrength.value=t.waveStrength,i.uPointerLocal.value.copy(t.pointerLocal),i.uPointerActive.value=t.pointerActive;for(let a=0;a<this.rings.length;a++){const s=this.rings[a],n=1+t.pull*2.8*(1-t.form),c=t.time*s.speed*n,l=x.lerp(.56,.34,t.pull),d=x.lerp(1+t.pulse*.025,1.24,t.morphGalaxy),r=x.lerp(l,d,t.form)*(1+t.halo*.85);s.mesh.scale.setScalar(r);const h=x.lerp(s.baseTiltX,.64+(a-1)*.14,t.morphGalaxy),u=t.pull*(1-t.form);s.mesh.rotation.x=x.lerp(h,0,u*.78)+Math.sin(c*.7)*.12,s.mesh.rotation.y=x.lerp(s.baseTiltY,0,u*.78)+c*.45,s.mesh.rotation.z=c,s.mat.uniforms.uTime.value=t.time*n;const m=x.lerp(.32+t.pull*.55,.42,t.form)*(1-t.morphInfinity*.55)*(1-t.halo*.65);s.mat.uniforms.uOpacity.value=m}}dispose(){this.mesh.geometry.dispose(),this.material.dispose(),this.hitMesh.material.dispose(),this.rings.forEach(t=>{t.mesh.geometry.dispose(),t.mat.dispose()})}}class Ot{constructor(){o(this,"points");o(this,"material");o(this,"count",3e3);const t=new et,e=new Float32Array(this.count*3),i=new Float32Array(this.count*3),a=new Float32Array(this.count*3),s=new Float32Array(this.count*3),n=new Float32Array(this.count*3),c=new Float32Array(this.count*3),l=new Float32Array(this.count*4),d=Math.PI*(3-Math.sqrt(5)),r=new f,h=new f,u=new f;for(let m=0;m<this.count;m++){const v=m*3,M=m*4,y=1-2*((m+.5)/this.count),S=Math.sqrt(Math.max(0,1-y*y)),L=d*m+(Math.random()-.5)*.14;O(Math.cos(L)*S+(Math.random()-.5)*.05,y+(Math.random()-.5)*.05,Math.sin(L)*S+(Math.random()-.5)*.05,r,h);const b=Math.random()<.84,H=b?.98+Math.random()*.045:.48+Math.pow(Math.random(),.7)*.48;e[v]=r.x*H,e[v+1]=r.y*H,e[v+2]=r.z*H,i[v]=h.x,i[v+1]=h.y,i[v+2]=h.z,rt(m,this.count,!1,u),a[v]=u.x,a[v+1]=u.y,a[v+2]=u.z,s[v]=m/this.count,s[v+1]=.08+Math.pow(Math.random(),.85)*.28,s[v+2]=Math.random()*Math.PI*2;const R=Math.random()*Math.PI*2,z=1.65+Math.pow(Math.random(),.8)*5.2;n[v]=Math.cos(R)*z,n[v+1]=Math.sin(R)*z*1.1,n[v+2]=(Math.random()-.5)*7;const D=m/this.count*Math.PI*2+(Math.random()-.5)*.3,C=3.45+Math.pow(Math.random(),1.2)*2.25;c[v]=Math.cos(D)*C,c[v+1]=Math.sin(D)*C,c[v+2]=(Math.random()-.5)*2,m===0&&lt(0,.1,0,u),l[M]=Math.random();const V=Math.random()<.07?1.75:1;l[M+1]=(.52+Math.pow(Math.random(),2.2)*.88)*V,l[M+2]=Math.random(),l[M+3]=b?1:.45}t.setAttribute("position",new A(e,3)),t.setAttribute("aNormal",new A(i,3)),t.setAttribute("aGalaxyPos",new A(a,3)),t.setAttribute("aInfinityMeta",new A(s,3)),t.setAttribute("aAmbientPos",new A(n,3)),t.setAttribute("aHaloPos",new A(c,3)),t.setAttribute("aRandom",new A(l,4)),this.material=new k({transparent:!0,depthWrite:!1,blending:j,uniforms:{uTime:{value:0},uForm:{value:0},uPull:{value:0},uBurst:{value:0},uHalo:{value:0},uMorphGalaxy:{value:0},uMorphInfinity:{value:0},uMorphTurbulence:{value:0},uHaloScale:{value:new X(1.15,1)},uPulse:{value:0},uWaveRadius:{value:0},uWaveStrength:{value:0},uPointerLocal:{value:new f(0,0,10)},uPointerActive:{value:0},uTapOrigin:{value:new f(0,0,0)},uTapWave:{value:-1},uPointScale:{value:75}},vertexShader:`
        attribute vec3 aNormal;
        attribute vec3 aGalaxyPos;
        attribute vec3 aInfinityMeta;
        attribute vec3 aAmbientPos;
        attribute vec3 aHaloPos;
        attribute vec4 aRandom;

        uniform float uTime;
        uniform float uForm;
        uniform float uPull;
        uniform float uBurst;
        uniform float uHalo;
        uniform float uMorphGalaxy;
        uniform float uMorphInfinity;
        uniform float uMorphTurbulence;
        uniform vec2 uHaloScale;
        uniform float uPulse;
        uniform float uWaveRadius;
        uniform float uWaveStrength;
        uniform vec3 uPointerLocal;
        uniform float uPointerActive;
        uniform vec3 uTapOrigin;
        uniform float uTapWave;
        uniform float uPointScale;

        varying float vPalette;
        varying float vGlowBoost;
        varying float vAlpha;

        mat2 rot2d(float a) {
          float s = sin(a);
          float c = cos(a);
          return mat2(c, -s, s, c);
        }

        vec3 curlField(vec3 p, float t) {
          float x = sin(p.y * 1.7 + t * 0.65) + cos(p.z * 1.5 - t * 0.48);
          float y = sin(p.z * 1.6 + t * 0.58) + cos(p.x * 1.8 + t * 0.52);
          float z = sin(p.x * 1.5 - t * 0.62) + cos(p.y * 1.9 + t * 0.44);
          return vec3(x, y, z) * 0.5;
        }

        // Живой поток частиц вдоль 3D-ленты Бесконечности (∞)
        vec3 evalInfinityFlow(vec3 meta, float tSec) {
          float t = fract(meta.x + tSec * 0.065) * 6.2831853;
          float st = sin(t);
          float ct = cos(t);
          float denom = 1.0 + st * st;

          vec3 center = vec3(
            (2.05 * ct) / denom,
            (1.72 * st * ct) / denom,
            0.58 * st
          );

          float ang = meta.z + tSec * 1.4;
          float r = meta.y;
          vec3 offset = vec3(
            cos(ang) * r * 0.65,
            sin(ang) * r,
            cos(ang + 1.1) * r * 0.85
          );
          return center + offset;
        }

        void main() {
          float seed = aRandom.x;
          float sizeFactor = aRandom.y;
          vPalette = aRandom.z;
          float isShell = aRandom.w;

          // --- АКТ 1: гиперпространственный портальный варп ---
          vec3 amb = aAmbientPos;
          amb += curlField(amb * 0.35 + seed * 4.0, uTime * 0.45) * 0.24;

          float pullEase = pow(clamp(uPull, 0.0, 1.0), 1.3);
          vec3 vortexPos = amb;
          vortexPos.xy = rot2d(pullEase * (3.2 + seed * 2.5)) * amb.xy;
          // При удержании частицы устремляются сквозь Z-туннель к ядру портала
          vortexPos.z += pullEase * 3.8 * (seed - 0.35);
          vortexPos = mix(vortexPos, normalize(amb + vec3(0.001)) * (0.08 + seed * 0.14), pullEase * 0.92);

          // --- АКТ 2: Выбор и вихревой морфинг между 3 скульптурами ---
          vec3 sculptPos = position;

          if (uMorphGalaxy > 0.001) {
            vec3 gal = aGalaxyPos;
            // Дифференциальное вращение спиральных рукавов галактики
            float galDist = length(gal.xz) + 0.2;
            float orbitSpeed = uTime * (0.34 / galDist);
            gal.xz = rot2d(orbitSpeed) * gal.xz;
            sculptPos = mix(sculptPos, gal, uMorphGalaxy);
          }

          if (uMorphInfinity > 0.001) {
            vec3 infPos = evalInfinityFlow(aInfinityMeta, uTime);
            sculptPos = mix(sculptPos, infPos, uMorphInfinity);
          }

          // Вихревой разлёт в момент переключения между Сердцем / Галактикой / Бесконечностью
          if (uMorphTurbulence > 0.001) {
            vec3 turb = curlField(sculptPos * 1.4 + seed * 8.0, uTime * 2.4);
            sculptPos += turb * (uMorphTurbulence * 0.88);
            sculptPos.xz = rot2d(uMorphTurbulence * (1.2 + seed)) * sculptPos.xz;
          }

          float localForm = clamp((uForm - seed * 0.2) / 0.8, 0.0, 1.0);
          float smoothF = smoothstep(0.0, 1.0, localForm);
          float spring = 1.0 - exp(-5.5 * localForm) * cos(localForm * 5.4);

          float swirlAngle = (1.0 - smoothF) * (3.8 + seed * 2.2);
          vec3 formingPos = sculptPos;
          formingPos.xz = rot2d(swirlAngle) * sculptPos.xz;
          formingPos += curlField(sculptPos * 1.3 + seed * 5.0, uTime * 1.4) * (1.0 - smoothF) * 0.75;

          vec3 pos = mix(vortexPos, formingPos, clamp(spring, 0.0, 1.12));

          pos += aNormal * (uBurst * (0.28 + seed * 0.3));

          float activeSculpt = smoothF * (1.0 - uHalo);
          float heartWeight = activeSculpt * (1.0 - max(uMorphGalaxy, uMorphInfinity) * 0.65);

          pos += curlField(sculptPos * 1.9 + seed * 3.0, uTime * 0.85) * 0.02 * activeSculpt;
          pos += aNormal * (uPulse * (0.062 * isShell + 0.026) * heartWeight);

          float radialDist = length(sculptPos);
          float beatWave = exp(-pow((radialDist - uWaveRadius) * 3.5, 2.0)) * uWaveStrength * activeSculpt;
          pos += normalize(sculptPos + vec3(0.001)) * (beatWave * 0.035);

          float tapGlow = 0.0;
          if (uTapWave >= 0.0 && uTapWave < 3.8) {
            float dTap = distance(sculptPos, uTapOrigin);
            tapGlow = exp(-pow((dTap - uTapWave) * 4.4, 2.0)) * (1.0 - uTapWave / 3.8) * activeSculpt;
            pos += normalize(sculptPos + vec3(0.001)) * (tapGlow * 0.095);
          }

          // Магнитная рябь от курсора / пальца во всех 3 режимах
          float dPtr = distance(pos, uPointerLocal);
          float magnetic = exp(-dPtr * dPtr * 1.7) * uPointerActive * activeSculpt;
          if (magnetic > 0.001) {
            vec3 away = normalize(pos - uPointerLocal + vec3(0.0, 0.0, 0.25));
            vec3 swirl = cross(away, vec3(0.0, 1.0, 0.0));
            pos += (away * 0.12 + swirl * 0.09) * magnetic;
          }

          // --- АКТ 3: широкое периферийное гало ---
          if (uHalo > 0.001) {
            float haloEase = smoothstep(0.0, 1.0, uHalo);
            vec3 targetHalo = aHaloPos;
            targetHalo.x *= uHaloScale.x;
            targetHalo.y *= uHaloScale.y;
            targetHalo.xy = rot2d(uTime * 0.048 + seed * 0.25) * targetHalo.xy;
            pos = mix(pos, targetHalo, haloEase);
          }

          vec4 worldPos = modelMatrix * vec4(pos, 1.0);
          vec3 worldNormal = normalize(mat3(modelMatrix) * aNormal);
          vec3 viewDir = normalize(cameraPosition - worldPos.xyz);
          float ndotv = dot(worldNormal, viewDir);

          vGlowBoost = clamp(
            beatWave * 0.8 + magnetic * 1.15 + tapGlow * 1.4 + uMorphTurbulence * 0.75 + uPull * (1.0 - smoothF) * 0.65,
            0.0,
            1.5
          );

          // В Акте 1 тонкие редкие звёзды (не перекрывают белый текст!)
          float ambientVis = step(0.76, seed) * 0.48 + uPull * 0.55;
          float ambientAlpha = (0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * 1.6 + seed * 14.0))) * ambientVis;

          float rimAccent = 1.0 - abs(ndotv);
          float backDim = mix(smoothstep(-0.85, 0.25, ndotv), 0.85, max(uMorphGalaxy, uMorphInfinity));
          float sculptAlpha = (0.26 + 0.34 * pow(rimAccent, 1.3) + 0.12 * isShell) * (0.4 + 0.6 * backDim);
          sculptAlpha += vGlowBoost * 0.28;

          vAlpha = mix(ambientAlpha, sculptAlpha, smoothF) * mix(1.0, 0.68, uHalo);

          vec4 mvPosition = viewMatrix * worldPos;
          float depthAtten = uPointScale / max(1.5, -mvPosition.z);
          gl_PointSize = clamp(sizeFactor * depthAtten * (1.0 + vGlowBoost * 0.34), 1.6, 11.0);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,fragmentShader:`
        varying float vPalette;
        varying float vGlowBoost;
        varying float vAlpha;

        void main() {
          vec2 uv = gl_PointCoord - vec2(0.5);
          float dist = length(uv);
          if (dist > 0.5) discard;

          float softHalo = pow(max(0.0, 1.0 - dist * 2.0), 2.5);
          float hotCore = exp(-dist * dist * 44.0);

          // Насыщенная ювелирная палитра: рубин, алый, розовое золото и тёплое золото шампанского
          vec3 deepRuby = vec3(0.74, 0.055, 0.23);
          vec3 scarlet = vec3(1.0, 0.12, 0.34);
          vec3 roseGold = vec3(1.0, 0.55, 0.67);
          vec3 champagne = vec3(1.0, 0.88, 0.72);

          vec3 baseColor;
          if (vPalette < 0.45) {
            baseColor = mix(deepRuby, scarlet, vPalette / 0.45);
          } else if (vPalette < 0.82) {
            baseColor = mix(scarlet, roseGold, (vPalette - 0.45) / 0.37);
          } else {
            baseColor = mix(roseGold, champagne, (vPalette - 0.82) / 0.18);
          }

          vec3 finalColor = mix(baseColor, champagne, clamp(hotCore * 0.45 + vGlowBoost * 0.48, 0.0, 0.95));
          float alpha = (softHalo * 0.58 + hotCore * 0.78) * vAlpha;

          gl_FragColor = vec4(finalColor, clamp(alpha, 0.0, 0.92));
        }
      `}),this.points=new it(t,this.material),this.points.renderOrder=3}update(t){const e=this.material.uniforms;e.uTime.value=t.time,e.uForm.value=t.form,e.uPull.value=t.pull,e.uBurst.value=t.burst,e.uHalo.value=t.halo,e.uMorphGalaxy.value=t.morphGalaxy,e.uMorphInfinity.value=t.morphInfinity,e.uMorphTurbulence.value=t.morphTurbulence,e.uHaloScale.value.set(t.haloScaleX,t.haloScaleY),e.uPulse.value=t.pulse,e.uWaveRadius.value=t.waveRadius,e.uWaveStrength.value=t.waveStrength,e.uPointerLocal.value.copy(t.pointerLocal),e.uPointerActive.value=t.pointerActive,e.uTapOrigin.value.copy(t.tapOrigin),e.uTapWave.value=t.tapWave,e.uPointScale.value=t.pointScale}dispose(){this.points.geometry.dispose(),this.material.dispose()}}const E=2048,W=2048,B=4,Xt=9,I=E/B,G=Math.floor(W/Xt);function Vt(p,t=!1){switch(p){case"serif":return{font:`${t?"italic ":""}600 54px "Cormorant Garamond", Georgia, serif`};case"sans":return{font:'500 40px "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'};case"jp":return{font:'500 46px "Noto Sans JP", "Hiragino Sans", "Yu Gothic", sans-serif'};case"kr":return{font:'500 46px "Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'};case"sc":return{font:'500 48px "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif'};case"thai":return{font:'500 44px "Noto Sans Thai", "Thonburi", "Leelawadee UI", sans-serif'};case"devanagari":return{font:'500 34px "Noto Sans Devanagari", "Kohinoor Devanagari", "Nirmala UI", sans-serif'};case"arabic":return{font:'500 50px "Noto Sans Arabic", "Geeza Pro", "Segoe UI", sans-serif',rtl:!0}}}async function Ut(){if(typeof document>"u"||!("fonts"in document))return;const p=[['italic 600 54px "Cormorant Garamond"',"Я тебя люблю Je t’aime"],['600 54px "Cormorant Garamond"',"Ich liebe dich"],['500 40px "Inter"',"Σ’ αγαπώ Kocham cię Ég elska þig"],['500 46px "Noto Sans JP"',"愛してる"],['500 46px "Noto Sans KR"',"사랑해"],['500 48px "Noto Sans SC"',"我爱你"],['500 44px "Noto Sans Thai"',"ฉันรักเธอ"],['500 34px "Noto Sans Devanagari"',"मैं तुमसे प्यार करता हूँ"],['500 50px "Noto Sans Arabic"',"أحبك"]],t=new Promise(i=>{window.setTimeout(i,2200)}),e=(async()=>{await Promise.allSettled(p.map(([i,a])=>document.fonts.load(i,a))),await document.fonts.ready})();await Promise.race([e,t])}class qt{constructor(t=4,e){o(this,"group",new Z);o(this,"instancedMesh",null);o(this,"material",null);o(this,"atlasTexture",null);o(this,"instanceCount",64);o(this,"maxAnisotropy");o(this,"records",[]);o(this,"currentFocusIndex",-1);o(this,"onFocusChange");o(this,"tmpLocal",new f);o(this,"tmpInf",new f);o(this,"tmpWorld",new f);o(this,"tmpNormalWorld",new f);o(this,"tmpToCam",new f);o(this,"tmpNormMat",new St);this.maxAnisotropy=t,this.onFocusChange=e,this.group.renderOrder=6,this.initAsync()}async initAsync(){await Ut();const{texture:t,cellWidths:e}=this.buildTextureAtlas();this.atlasTexture=t;const i=zt(this.instanceCount),a=new at(1,1),s=new Tt;s.index=a.index,s.attributes.position=a.attributes.position,s.attributes.uv=a.attributes.uv,s.instanceCount=this.instanceCount;const n=new Float32Array(this.instanceCount*3),c=new Float32Array(this.instanceCount*3),l=new Float32Array(this.instanceCount*3),d=new Float32Array(this.instanceCount*3),r=new Float32Array(this.instanceCount*4),h=new Float32Array(this.instanceCount*4),u=new f;for(let m=0;m<this.instanceCount;m++){const v=m%Y.length,M=Y[v],w=i[m],y=m*3,S=m*4,L=.12+m%3*.025,b=w.position.clone().addScaledVector(w.normal,L);n[y]=b.x,n[y+1]=b.y,n[y+2]=b.z,c[y]=w.normal.x,c[y+1]=w.normal.y,c[y+2]=w.normal.z,rt(m,this.instanceCount,!0,u),l[y]=u.x,l[y+1]=u.y,l[y+2]=u.z;const H=m/this.instanceCount*Math.PI*2,R=3.85+m%3*.45;d[y]=Math.cos(H)*R,d[y+1]=Math.sin(H)*R,d[y+2]=-.5+m%5*.25;const z=v%B,D=Math.floor(v/B),C=e[v],V=z*I+(I-C)*.5,ct=D*G,ht=V/E,ut=C/E,pt=1-(ct+G)/W,dt=G/W;r[S]=ht,r[S+1]=pt,r[S+2]=ut,r[S+3]=dt;const U=395,Q=Math.min(1.26,C/U),mt=G/U*(Q/(C/U)),tt=m/this.instanceCount;h[S]=Q,h[S+1]=mt,h[S+2]=tt,h[S+3]=m,this.records.push({phrase:M,heartPos:b,heartNormal:w.normal.clone(),galaxyPos:u.clone(),infT:tt})}s.setAttribute("aHeartPos",new F(n,3)),s.setAttribute("aHeartNormal",new F(c,3)),s.setAttribute("aGalaxyPos",new F(l,3)),s.setAttribute("aHaloPos",new F(d,3)),s.setAttribute("aUvRect",new F(r,4)),s.setAttribute("aMeta",new F(h,4)),this.material=new k({transparent:!0,depthWrite:!1,depthTest:!0,uniforms:{uAtlas:{value:t},uTime:{value:0},uForm:{value:0},uHalo:{value:0},uMorphGalaxy:{value:0},uMorphInfinity:{value:0},uMorphTurbulence:{value:0},uHaloScale:{value:new X(1.15,1)},uPulse:{value:0},uFocusIndex:{value:-1},uPointerLocal:{value:new f(0,0,10)},uPointerActive:{value:0}},vertexShader:`
        attribute vec3 aHeartPos;
        attribute vec3 aHeartNormal;
        attribute vec3 aGalaxyPos;
        attribute vec3 aHaloPos;
        attribute vec4 aUvRect;
        attribute vec4 aMeta;

        uniform float uTime;
        uniform float uForm;
        uniform float uHalo;
        uniform float uMorphGalaxy;
        uniform float uMorphInfinity;
        uniform float uMorphTurbulence;
        uniform vec2 uHaloScale;
        uniform float uPulse;
        uniform float uFocusIndex;
        uniform vec3 uPointerLocal;
        uniform float uPointerActive;

        varying vec2 vAtlasUv;
        varying float vOpacity;
        varying float vHighlight;

        mat2 rot2d(float a) {
          float s = sin(a);
          float c = cos(a);
          return mat2(c, -s, s, c);
        }

        vec3 evalInfinityCenter(float tBase, float tSec) {
          float t = fract(tBase + tSec * 0.042) * 6.2831853;
          float st = sin(t);
          float ct = cos(t);
          float denom = 1.0 + st * st;
          return vec3(
            (2.18 * ct) / denom,
            (1.82 * st * ct) / denom,
            0.68 * st
          );
        }

        void main() {
          float worldW = aMeta.x;
          float worldH = aMeta.y;
          float infT = aMeta.z;
          float instIdx = aMeta.w;

          // Плавное появление после сборки частичного ядра
          float stagger = fract(instIdx * 0.137) * 0.25;
          float reveal = clamp((uForm - 0.32 - stagger) / 0.45, 0.0, 1.0);
          float revealSmooth = smoothstep(0.0, 1.0, reveal);

          // Базовая позиция в режиме Сердца
          float floatWave = sin(uTime * 1.5 + instIdx * 0.6) * 0.022;
          vec3 anchor = aHeartPos + aHeartNormal * (floatWave + uPulse * 0.068 * (1.0 - uHalo));

          // Морфинг в Галактику
          if (uMorphGalaxy > 0.001) {
            vec3 gal = aGalaxyPos;
            float galDist = length(gal.xz) + 0.25;
            gal.xz = rot2d(uTime * (0.26 / galDist)) * gal.xz;
            anchor = mix(anchor, gal, uMorphGalaxy);
          }

          // Морфинг в 3D-Бесконечность
          if (uMorphInfinity > 0.001) {
            vec3 inf = evalInfinityCenter(infT, uTime);
            anchor = mix(anchor, inf, uMorphInfinity);
          }

          if (uMorphTurbulence > 0.001) {
            anchor.xz = rot2d(uMorphTurbulence * 0.9) * anchor.xz;
            anchor *= 1.0 + uMorphTurbulence * 0.22;
          }

          float dPtr = distance(anchor, uPointerLocal);
          float hover = exp(-dPtr * dPtr * 2.0) * uPointerActive * (1.0 - uHalo);

          // Акт 3: уход в далёкое периферийное кольцо (чтобы письмо в центре было абсолютно чистым)
          if (uHalo > 0.001) {
            vec3 hTarget = aHaloPos;
            hTarget.x *= uHaloScale.x;
            hTarget.y *= uHaloScale.y;
            anchor = mix(anchor, hTarget, smoothstep(0.0, 1.0, uHalo));
          }

          vec4 worldCenter = modelMatrix * vec4(anchor, 1.0);
          vec3 toCam = normalize(cameraPosition - worldCenter.xyz);
          vec3 worldNorm = normalize(mat3(modelMatrix) * aHeartNormal);

          // В режиме Сердца используем угол нормали, в Галактике/Бесконечности — Z-глубину к камере
          float heartFacing = smoothstep(-0.18, 0.55, dot(worldNorm, toCam));
          float camDist = distance(cameraPosition, worldCenter.xyz);
          float openSpaceDepth = smoothstep(11.5, 6.2, camDist);
          float altWeight = max(uMorphGalaxy, uMorphInfinity);
          float depthFactor = mix(heartFacing, openSpaceDepth, altWeight);

          float isFocused = 1.0 - step(0.5, abs(instIdx - uFocusIndex));
          vHighlight = clamp(isFocused * (1.0 - uHalo) + hover * 0.85, 0.0, 1.0);

          // Чёткая иерархия глубины: передние фразы яркие (0.98), задние почти растворены (0.04)
          float activeOpacity = mix(0.035, 0.98, pow(depthFactor, 1.25));
          activeOpacity = max(activeOpacity, vHighlight * 1.0);
          float haloOpacity = 0.09 * depthFactor;

          vOpacity = mix(activeOpacity, haloOpacity, uHalo) * revealSmooth * (1.0 - uMorphTurbulence * 0.45);

          float scaleMult = mix(0.76, 1.05, depthFactor) * (1.0 + vHighlight * 0.22) * (0.75 + 0.25 * revealSmooth);

          // Быстрый GPU-биллбординг в пространстве камеры
          vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
          vec3 camUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);

          vec3 vertexWorld = worldCenter.xyz
            + camRight * (position.x * worldW * scaleMult)
            + camUp * (position.y * worldH * scaleMult);

          vAtlasUv = aUvRect.xy + uv * aUvRect.zw;

          if (vOpacity < 0.01) {
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          } else {
            gl_Position = projectionMatrix * viewMatrix * vec4(vertexWorld, 1.0);
          }
        }
      `,fragmentShader:`
        uniform sampler2D uAtlas;

        varying vec2 vAtlasUv;
        varying float vOpacity;
        varying float vHighlight;

        void main() {
          vec4 tex = texture2D(uAtlas, vAtlasUv);
          if (tex.a < 0.015) discard;

          // В фокусе или под пальцем белый глиф окрашивается в благородное золото шампанского
          vec3 champagne = vec3(1.0, 0.87, 0.65);
          vec3 softRose = vec3(1.0, 0.88, 0.92);
          vec3 glyphTint = mix(softRose, champagne, vHighlight);

          // Тёмная подложка в атласе имеет низкую яркость RGB, а буквы — высокую яркость RGB:
          // умножаем только светлые пиксели букв, сохраняя тёмный контрастный ореол!
          float luma = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
          vec3 finalRgb = mix(tex.rgb, glyphTint, smoothstep(0.25, 0.85, luma));

          gl_FragColor = vec4(finalRgb, tex.a * vOpacity);
        }
      `}),this.instancedMesh=new N(s,this.material),this.instancedMesh.frustumCulled=!1,this.group.add(this.instancedMesh)}buildTextureAtlas(){const t=document.createElement("canvas");t.width=E,t.height=W;const e=t.getContext("2d");e.clearRect(0,0,E,W);const i=[];for(let s=0;s<Y.length;s++){const n=Y[s],c=Vt(n.script,n.italic),l=s%B,d=Math.floor(s/B),r=l*I+I*.5,h=d*G+G*.5;e.save(),e.font=c.font,e.textAlign="center",e.textBaseline="middle",e.direction=c.rtl?"rtl":"ltr";const u=e.measureText(n.text),m=Math.min(I-44,Math.max(84,Math.ceil(u.width))),v=Math.min(I-8,m+56);i.push(v);const M=v*.48,w=46;e.save(),e.translate(r,h),e.scale(M/w,1);const y=e.createRadialGradient(0,0,4,0,0,w);y.addColorStop(0,"rgba(6, 2, 10, 0.84)"),y.addColorStop(.58,"rgba(8, 2, 12, 0.58)"),y.addColorStop(1,"rgba(6, 2, 10, 0)"),e.fillStyle=y,e.beginPath(),e.arc(0,0,w,0,Math.PI*2),e.fill(),e.restore(),e.lineJoin="round",e.miterLimit=2,e.lineWidth=4.5,e.strokeStyle="rgba(5, 1, 8, 0.92)",e.strokeText(n.text,r,h),e.fillStyle="#ffffff",e.fillText(n.text,r,h),e.restore()}const a=new Pt(t);return a.colorSpace=ot,a.minFilter=At,a.magFilter=bt,a.anisotropy=this.maxAnisotropy,a.generateMipmaps=!0,a.needsUpdate=!0,{texture:a,cellWidths:i}}update(t){if(!this.material||this.records.length===0)return;const e=this.material.uniforms;if(e.uTime.value=t.time,e.uForm.value=t.form,e.uHalo.value=t.halo,e.uMorphGalaxy.value=t.morphGalaxy,e.uMorphInfinity.value=t.morphInfinity,e.uMorphTurbulence.value=t.morphTurbulence,e.uHaloScale.value.set(t.haloScaleX,t.haloScaleY),e.uPulse.value=t.pulse,e.uPointerLocal.value.copy(t.pointerLocal),e.uPointerActive.value=t.pointerActive,t.form>.6&&t.halo<.35){this.tmpNormMat.getNormalMatrix(t.parentMatrixWorld);let i=-999,a=-1;for(let s=0;s<this.records.length;s++){const n=this.records[s];if(this.tmpLocal.copy(n.heartPos),t.morphGalaxy>.5){this.tmpLocal.copy(n.galaxyPos);const l=Math.hypot(this.tmpLocal.x,this.tmpLocal.z)+.25,d=t.time*(.26/l),r=Math.cos(d),h=Math.sin(d),u=this.tmpLocal.x*r-this.tmpLocal.z*h,m=this.tmpLocal.x*h+this.tmpLocal.z*r;this.tmpLocal.x=u,this.tmpLocal.z=m}else if(t.morphInfinity>.5){const l=(n.infT+t.time*.042)%1;lt(l,0,0,this.tmpInf),this.tmpLocal.copy(this.tmpInf)}this.tmpWorld.copy(this.tmpLocal).applyMatrix4(t.parentMatrixWorld),this.tmpToCam.subVectors(t.camera.position,this.tmpWorld).normalize();let c=this.tmpWorld.z;if(t.morphGalaxy<.5&&t.morphInfinity<.5&&(this.tmpNormalWorld.copy(n.heartNormal).applyMatrix3(this.tmpNormMat).normalize(),c=this.tmpNormalWorld.dot(this.tmpToCam)),t.pointerActive>.4){const l=Math.exp(-this.tmpLocal.distanceToSquared(t.pointerLocal)*2.2);c+=l*.9}c>i&&(i=c,a=s)}a!==-1&&a!==this.currentFocusIndex&&(this.currentFocusIndex=a,e.uFocusIndex.value=a,this.onFocusChange?.(this.records[a].phrase))}}dispose(){this.instancedMesh?.geometry.dispose(),this.material?.dispose(),this.atlasTexture?.dispose()}}class _t{constructor(){o(this,"points");o(this,"material");o(this,"maxSparks",900);o(this,"origins");o(this,"velocities");o(this,"timings");o(this,"cursor",0);o(this,"currentTime",0);o(this,"originAttr");o(this,"velAttr");o(this,"timingAttr");const t=new et;this.origins=new Float32Array(this.maxSparks*3),this.velocities=new Float32Array(this.maxSparks*3),this.timings=new Float32Array(this.maxSparks*4);for(let e=0;e<this.maxSparks;e++)this.timings[e*4]=-100,this.timings[e*4+1]=1,this.timings[e*4+2]=1,this.timings[e*4+3]=.5;this.originAttr=new A(this.origins,3),this.originAttr.setUsage(q),this.velAttr=new A(this.velocities,3),this.velAttr.setUsage(q),this.timingAttr=new A(this.timings,4),this.timingAttr.setUsage(q),t.setAttribute("position",this.originAttr),t.setAttribute("aVelocity",this.velAttr),t.setAttribute("aTiming",this.timingAttr),this.material=new k({transparent:!0,depthWrite:!1,blending:j,uniforms:{uTime:{value:0},uPointScale:{value:90}},vertexShader:`
        attribute vec3 aVelocity;
        attribute vec4 aTiming;

        uniform float uTime;
        uniform float uPointScale;

        varying float vLife;
        varying float vColorSeed;

        void main() {
          float spawnTime = aTiming.x;
          float lifetime = aTiming.y;
          float size = aTiming.z;
          vColorSeed = aTiming.w;

          float age = uTime - spawnTime;
          if (age < 0.0 || age >= lifetime) {
            vLife = 2.0;
            gl_PointSize = 0.0;
            gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
            return;
          }

          vLife = age / lifetime;

          // Аналитическая физика с воздушным сопротивлением прямо в GPU
          float dragFactor = (1.0 - exp(-2.2 * age)) / 2.2;
          vec3 pos = position + aVelocity * dragFactor;
          pos.y -= 0.24 * age * age;
          pos.x += sin(age * 5.0 + vColorSeed * 12.0) * 0.04 * age;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          float fadeScale = sin(clamp(1.0 - vLife, 0.0, 1.0) * 3.14159265 * 0.65);
          float atten = uPointScale / max(1.2, -mvPosition.z);
          gl_PointSize = clamp(size * atten * (0.4 + 0.85 * fadeScale), 1.5, 22.0);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,fragmentShader:`
        uniform float uTime;
        varying float vLife;
        varying float vColorSeed;

        void main() {
          if (vLife > 1.0) discard;

          vec2 uv = gl_PointCoord - vec2(0.5);
          float dist = length(uv);
          if (dist > 0.5) discard;

          float crossRay = exp(-abs(uv.x) * 24.0) * exp(-abs(uv.y) * 6.5)
                         + exp(-abs(uv.y) * 24.0) * exp(-abs(uv.x) * 6.5);
          float core = exp(-dist * dist * 50.0);
          float halo = pow(max(0.0, 1.0 - dist * 2.0), 2.3);

          vec3 champagne = vec3(1.0, 0.88, 0.64);
          vec3 roseGold = vec3(1.0, 0.56, 0.68);
          vec3 ruby = vec3(0.96, 0.12, 0.35);
          vec3 whiteStar = vec3(1.0, 0.98, 0.95);

          vec3 tint = mix(champagne, roseGold, smoothstep(0.0, 0.55, vColorSeed));
          tint = mix(tint, ruby, smoothstep(0.55, 1.0, vColorSeed));

          vec3 color = mix(whiteStar, tint, smoothstep(0.0, 0.4, vLife));
          float twinkle = 0.84 + 0.16 * sin(uTime * 24.0 + vColorSeed * 37.0);
          float lifeFade = pow(max(0.0, 1.0 - vLife), 1.3);
          float alpha = (halo * 0.52 + core * 0.85 + crossRay * 0.36) * lifeFade * twinkle;

          gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0));
        }
      `}),this.points=new it(t,this.material),this.points.frustumCulled=!1,this.points.renderOrder=8}writeSpark(t,e,i,a,s,n,c,l,d){const r=this.cursor;this.cursor=(this.cursor+1)%this.maxSparks;const h=r*3,u=r*4;this.origins[h]=t,this.origins[h+1]=e,this.origins[h+2]=i,this.velocities[h]=a,this.velocities[h+1]=s,this.velocities[h+2]=n,this.timings[u]=this.currentTime,this.timings[u+1]=c,this.timings[u+2]=l,this.timings[u+3]=d}flushBuffers(){this.originAttr.needsUpdate=!0,this.velAttr.needsUpdate=!0,this.timingAttr.needsUpdate=!0}emitPointerTrail(t,e,i){for(let a=0;a<2;a++)this.writeSpark(t.x+(Math.random()-.5)*.12,t.y+(Math.random()-.5)*.12,t.z+(Math.random()-.5)*.12,e*.35+(Math.random()-.5)*.55,i*.35+(Math.random()-.5)*.55+.18,(Math.random()-.5)*.45,.55+Math.random()*.45,.85+Math.random()*1.15,Math.random()*.75);this.flushBuffers()}emitTapBurst(t,e,i=68){const a=new f,s=new f;for(let n=0;n<i;n++){s.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();const c=1.1+Math.random()*2.5;a.copy(e).multiplyScalar(.55+Math.random()*.85).addScaledVector(s,.92).normalize().multiplyScalar(c),this.writeSpark(t.x,t.y,t.z,a.x,a.y,a.z,.75+Math.random()*.9,1.1+Math.pow(Math.random(),1.5)*1.9,Math.random())}this.flushBuffers()}emitCelebrationFireworks(t=2.2,e=2.2){for(let a=0;a<5;a++){const s=a/5*Math.PI*2+Math.random()*.8,n=.45+Math.random()*1.35,c=Math.cos(s)*n*t*.75,l=Math.sin(s)*n*e*.65+.15,d=(Math.random()-.5)*1.2;for(let r=0;r<54;r++){const h=Math.random()*Math.PI*2,u=Math.acos(2*Math.random()-1),m=1.25+Math.pow(Math.random(),.7)*3.1;this.writeSpark(c,l,d,Math.sin(u)*Math.cos(h)*m,Math.sin(u)*Math.sin(h)*m+.5,Math.cos(u)*m*.75,1+Math.random()*1.3,1.2+Math.pow(Math.random(),1.4)*2.3,Math.random())}}this.flushBuffers()}update(t,e){this.currentTime=t,this.material.uniforms.uTime.value=t,this.material.uniforms.uPointScale.value=e}dispose(){this.points.geometry.dispose(),this.material.dispose()}}function Zt(){const p=new at(2,2),t=new k({depthTest:!1,depthWrite:!1,uniforms:{uTime:{value:0},uPulse:{value:0},uForm:{value:0},uHalo:{value:0},uAspect:{value:1},uPointerNdc:{value:new X(0,0)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.9999, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uPulse;
      uniform float uForm;
      uniform float uHalo;
      uniform float uAspect;
      uniform vec2 uPointerNdc;

      varying vec2 vUv;

      void main() {
        vec2 centered = (vUv - 0.5) * 2.0;
        vec2 p = centered;
        p.x *= max(0.65, min(1.5, uAspect));

        float dist = length(p - uPointerNdc * 0.12);

        vec3 obsidian = vec3(0.0235, 0.0078, 0.0314); // #060208
        vec3 deepPlum = vec3(0.058, 0.009, 0.038);
        vec3 rubyGlow = vec3(0.135, 0.014, 0.056);

        float radial = exp(-dist * dist * (1.35 - uHalo * 0.3));
        float pulseBoost = (0.3 + uForm * 0.7) * (0.85 + uPulse * 0.25);

        vec3 color = mix(obsidian, deepPlum, radial * 0.75);
        color += rubyGlow * (pow(radial, 2.4) * 0.38 * pulseBoost);

        gl_FragColor = vec4(color, 1.0);
      }
    `}),e=new N(p,t);return e.frustumCulled=!1,e.renderOrder=-10,{mesh:e,material:t}}class jt{constructor(t,e={}){o(this,"callbacks");o(this,"renderer");o(this,"scene");o(this,"camera");o(this,"backdrop");o(this,"heartGroup",new Z);o(this,"crystalHeart");o(this,"particleHeart");o(this,"typography");o(this,"sparkSystem");o(this,"heartbeatClock",new Dt);o(this,"animState",{pull:0,form:0,burst:0,halo:0,morphGalaxy:0,morphInfinity:0,morphTurbulence:0,cameraZoomOffset:.75,cameraFov:42});o(this,"sculptureMode",0);o(this,"baseCameraZ",9);o(this,"pointScale",85);o(this,"haloScaleX",1.15);o(this,"haloScaleY",1);o(this,"userRotY",-.14);o(this,"rotX",.05);o(this,"velY",0);o(this,"velX",0);o(this,"isDragging",!1);o(this,"activePointerId",null);o(this,"dragStartX",0);o(this,"dragStartY",0);o(this,"lastDragX",0);o(this,"lastDragY",0);o(this,"pointerDownTime",0);o(this,"totalDragTravel",0);o(this,"lastTrailEmitMs",0);o(this,"raycaster",new Ct);o(this,"pointerNdc",new X(0,0));o(this,"pointerTargetLocal",new f(0,0,10));o(this,"pointerSmoothLocal",new f(0,0,10));o(this,"pointerTargetActive",0);o(this,"pointerSmoothActive",0);o(this,"tapOriginLocal",new f);o(this,"tapWaveRadius",-1);o(this,"tmpVec3",new f);o(this,"tmpTrailWorld",new f);o(this,"tmpNormal",new f);o(this,"invHeartMatrix",new Lt);o(this,"heartPlane",new Ht(new f(0,0,1),0));o(this,"currentAct",1);o(this,"rafId",0);o(this,"lastTimeSec",0);o(this,"elapsedSec",0);o(this,"handlePointerDown",t=>{this.updatePointerRayAndTrail(t.clientX,t.clientY,0,0),!(this.currentAct!==2||this.isInteractiveUiTarget(t.target))&&this.activePointerId===null&&(this.activePointerId=t.pointerId,this.isDragging=!0,this.dragStartX=t.clientX,this.dragStartY=t.clientY,this.lastDragX=t.clientX,this.lastDragY=t.clientY,this.totalDragTravel=0,this.pointerDownTime=performance.now(),this.callbacks.onUserInteract?.())});o(this,"handlePointerMove",t=>{const e=t.clientX-this.lastDragX,i=t.clientY-this.lastDragY;if(this.updatePointerRayAndTrail(t.clientX,t.clientY,e,i),!this.isDragging||t.pointerId!==this.activePointerId||this.currentAct!==2){this.lastDragX=t.clientX,this.lastDragY=t.clientY;return}this.lastDragX=t.clientX,this.lastDragY=t.clientY,this.totalDragTravel+=Math.hypot(e,i);const a=.0064;this.userRotY+=e*a,this.rotX=x.clamp(this.rotX+i*a*.8,-.78,.78),this.velY=x.lerp(this.velY,e*a*44,.45),this.velX=x.lerp(this.velX,i*a*34,.45)});o(this,"handlePointerUp",t=>{if(t.pointerId===this.activePointerId){const e=performance.now()-this.pointerDownTime,i=Math.hypot(t.clientX-this.dragStartX,t.clientY-this.dragStartY);this.currentAct===2&&this.totalDragTravel<14&&i<12&&e<360&&this.animState.form>.45&&this.handleSculptureTap(t.clientX,t.clientY),this.isDragging=!1,this.activePointerId=null}t.pointerType==="touch"&&(this.pointerTargetActive=0)});o(this,"tick",()=>{this.rafId=window.requestAnimationFrame(this.tick);const t=performance.now()*.001,e=Math.min(.05,Math.max(.001,t-this.lastTimeSec));this.lastTimeSec=t,this.elapsedSec+=e;const i=this.heartbeatClock.update(this.elapsedSec);this.currentAct>=2&&this.animState.form>.35&&(i.triggeredLub&&this.callbacks.onHeartbeat?.("lub"),i.triggeredDub&&this.callbacks.onHeartbeat?.("dub"));const a=Math.exp(-e*4.2);this.isDragging||(this.userRotY+=this.velY*e,this.rotX=x.clamp(this.rotX+this.velX*e,-.78,.78),this.velY*=a,this.velX*=a,this.rotX=x.lerp(this.rotX,.05,1-Math.exp(-e*1.4)));const s=this.currentAct===3?this.elapsedSec*.04:Math.sin(this.elapsedSec*.48)*.24,n=this.userRotY+s;this.heartGroup.rotation.set(this.rotX,n,Math.sin(this.elapsedSec*.42)*.025),this.heartGroup.updateMatrixWorld(!0);const c=Math.min(1,Math.hypot(this.velY,this.velX)/2.8);this.callbacks.onMotionEnergy?.(c),Math.abs(this.camera.fov-this.animState.cameraFov)>.02&&(this.camera.fov=x.lerp(this.camera.fov,this.animState.cameraFov,1-Math.exp(-e*10)),this.camera.updateProjectionMatrix());const l=this.baseCameraZ+this.animState.cameraZoomOffset;this.camera.position.z=x.lerp(this.camera.position.z,l,1-Math.exp(-e*6.5));const d=this.currentAct===3?.1:.22;this.camera.position.x=x.lerp(this.camera.position.x,this.pointerNdc.x*d,1-Math.exp(-e*3.5)),this.camera.position.y=x.lerp(this.camera.position.y,this.pointerNdc.y*d*.75,1-Math.exp(-e*3.5)),this.camera.lookAt(0,0,0);const r=1-Math.exp(-e*14);this.pointerSmoothLocal.lerp(this.pointerTargetLocal,r),this.pointerSmoothActive=x.lerp(this.pointerSmoothActive,this.pointerTargetActive,1-Math.exp(-e*10)),this.tapWaveRadius>=0&&(this.tapWaveRadius+=e*3.4,this.tapWaveRadius>3.9&&(this.tapWaveRadius=-1));const h=this.backdrop.material.uniforms;h.uTime.value=this.elapsedSec,h.uPulse.value=i.pulse,h.uForm.value=this.animState.form,h.uHalo.value=this.animState.halo,h.uPointerNdc.value.copy(this.pointerNdc),this.crystalHeart.update({time:this.elapsedSec,form:this.animState.form,pull:this.animState.pull,halo:this.animState.halo,morphGalaxy:this.animState.morphGalaxy,morphInfinity:this.animState.morphInfinity,pulse:i.pulse,waveRadius:i.waveRadius,waveStrength:i.waveStrength,pointerLocal:this.pointerSmoothLocal,pointerActive:this.pointerSmoothActive}),this.particleHeart.update({time:this.elapsedSec,form:this.animState.form,pull:this.animState.pull,burst:this.animState.burst,halo:this.animState.halo,morphGalaxy:this.animState.morphGalaxy,morphInfinity:this.animState.morphInfinity,morphTurbulence:this.animState.morphTurbulence,haloScaleX:this.haloScaleX,haloScaleY:this.haloScaleY,pulse:i.pulse,waveRadius:i.waveRadius,waveStrength:i.waveStrength,pointerLocal:this.pointerSmoothLocal,pointerActive:this.pointerSmoothActive,tapOrigin:this.tapOriginLocal,tapWave:this.tapWaveRadius,pointScale:this.pointScale}),this.typography.update({time:this.elapsedSec,form:this.animState.form,halo:this.animState.halo,morphGalaxy:this.animState.morphGalaxy,morphInfinity:this.animState.morphInfinity,morphTurbulence:this.animState.morphTurbulence,haloScaleX:this.haloScaleX,haloScaleY:this.haloScaleY,pulse:i.pulse,camera:this.camera,parentMatrixWorld:this.heartGroup.matrixWorld,pointerLocal:this.pointerSmoothLocal,pointerActive:this.pointerSmoothActive}),this.sparkSystem.update(this.elapsedSec,this.pointScale),this.renderer.render(this.scene,this.camera)});this.callbacks=e;const i=Math.max(1,window.innerWidth),a=Math.max(1,window.innerHeight),s=Math.min(window.devicePixelRatio||1,1.75);this.renderer=new Ft({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.setPixelRatio(s),this.renderer.setSize(i,a,!1),this.renderer.setClearColor("#060208",1),this.renderer.outputColorSpace=ot,this.scene=new It,this.camera=new Gt(42,i/a,.1,100),this.scene.add(this.camera),this.backdrop=Zt(),this.scene.add(this.backdrop.mesh),this.scene.add(this.heartGroup),this.crystalHeart=new Yt,this.heartGroup.add(this.crystalHeart.group),this.particleHeart=new Ot,this.heartGroup.add(this.particleHeart.points);const n=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());this.typography=new qt(n,c=>{this.callbacks.onLanguageFocus?.(c)}),this.heartGroup.add(this.typography.group),this.sparkSystem=new _t,this.scene.add(this.sparkSystem.points),this.updateResponsiveMetrics(i,a),this.bindInteractionEvents(),this.lastTimeSec=performance.now()*.001,this.tick()}resize(){const t=Math.max(1,window.innerWidth),e=Math.max(1,window.innerHeight),i=Math.min(window.devicePixelRatio||1,1.75);this.renderer.setPixelRatio(i),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.updateResponsiveMetrics(t,e)}updateResponsiveMetrics(t,e){const i=t/Math.max(1,e),a=Math.tan(x.degToRad(42*.5)),s=3.18/a,n=2.62/(a*Math.max(.34,i));this.baseCameraZ=Math.max(s,n);const c=Math.min(window.devicePixelRatio||1,1.75);this.pointScale=e*c*.088,i<.85?(this.haloScaleX=.92,this.haloScaleY=1.48):(this.haloScaleX=Math.min(1.5,.95+i*.28),this.haloScaleY=.98),this.backdrop.material.uniforms.uAspect.value=i}setHoldProgress(t){if(this.currentAct!==1)return;const e=x.clamp(t,0,1);this.animState.pull=e,this.animState.cameraZoomOffset=.75-e*.85,this.animState.cameraFov=42+e*11}transitionToHeart(t){this.currentAct=2,g.killTweensOf(this.animState),g.timeline({onComplete:t}).to(this.animState,{pull:1,cameraZoomOffset:-.55,cameraFov:56,duration:.16,ease:"power2.in"}).call(()=>{this.sparkSystem.emitTapBurst(new f(0,0,0),new f(0,.15,1).normalize(),75)}).to(this.animState,{burst:.78,cameraFov:38,duration:.24,ease:"power3.out"},">").to(this.animState,{burst:0,cameraFov:42,duration:1.15,ease:"expo.out"},">").to(this.animState,{form:1,cameraZoomOffset:0,duration:2.1,ease:"power3.out"},.16),this.velY=.32}setSculptureMode(t){if(this.sculptureMode===t||this.currentAct!==2)return;this.sculptureMode=t;const e=t===1?1:0,i=t===2?1:0;g.killTweensOf(this.animState,"morphGalaxy,morphInfinity,morphTurbulence,cameraFov"),g.fromTo(this.animState,{morphTurbulence:.05},{morphTurbulence:1,duration:.38,ease:"power2.out",yoyo:!0,repeat:1}),g.to(this.animState,{morphGalaxy:e,morphInfinity:i,duration:1.35,ease:"power3.inOut"}),g.fromTo(this.animState,{cameraFov:45.5},{cameraFov:42,duration:1.1,ease:"expo.out"}),this.velY+=t===1?.65:.42,this.sparkSystem.emitTapBurst(new f(0,0,0),new f(0,.3,1).normalize(),38)}transitionToLetter(t){this.currentAct=3,this.isDragging=!1,this.pointerTargetActive=0,g.killTweensOf(this.animState),g.to(this.animState,{halo:1,cameraZoomOffset:-1.1,cameraFov:44,duration:1.45,ease:"power3.inOut",onComplete:t})}transitionBackToHeart(t){this.currentAct=2,g.killTweensOf(this.animState),g.to(this.animState,{halo:0,cameraZoomOffset:0,cameraFov:42,duration:1.25,ease:"power3.inOut",onComplete:t}),this.velY=.28}launchCelebrationSparks(){const t=window.innerWidth/Math.max(1,window.innerHeight),e=t<.85?1.55:2.6,i=t<.85?2.5:1.85;this.sparkSystem.emitCelebrationFireworks(e,i)}isUserDragging(){return this.isDragging}bindInteractionEvents(){window.addEventListener("pointerdown",this.handlePointerDown,{passive:!0}),window.addEventListener("pointermove",this.handlePointerMove,{passive:!0}),window.addEventListener("pointerup",this.handlePointerUp,{passive:!0}),window.addEventListener("pointercancel",this.handlePointerUp,{passive:!0})}isInteractiveUiTarget(t){return t instanceof Element?!!t.closest("button, a, .mode-switcher, .letter-card"):!1}updatePointerRayAndTrail(t,e,i,a){const s=Math.max(1,window.innerWidth),n=Math.max(1,window.innerHeight);this.pointerNdc.set(t/s*2-1,-(e/n)*2+1),this.raycaster.setFromCamera(this.pointerNdc,this.camera);const c=performance.now();if(Math.hypot(i,a)>3&&c-this.lastTrailEmitMs>26&&this.currentAct!==3&&(this.lastTrailEmitMs=c,this.raycaster.ray.intersectPlane(this.heartPlane,this.tmpTrailWorld)&&this.sparkSystem.emitPointerTrail(this.tmpTrailWorld,i/s*14,-(a/n)*14)),this.currentAct!==2){this.pointerTargetActive=0;return}this.invHeartMatrix.copy(this.heartGroup.matrixWorld).invert();const l=this.sculptureMode===0?this.raycaster.intersectObject(this.crystalHeart.hitMesh,!1):[];if(l.length>0)this.pointerTargetLocal.copy(l[0].point).applyMatrix4(this.invHeartMatrix),this.pointerTargetActive=1;else if(this.raycaster.ray.intersectPlane(this.heartPlane,this.tmpVec3)){if(this.tmpVec3.applyMatrix4(this.invHeartMatrix),this.tmpVec3.length()<2.8){this.pointerTargetLocal.copy(this.tmpVec3),this.pointerTargetActive=.82;return}this.pointerTargetActive=0}else this.pointerTargetActive=0}handleSculptureTap(t,e){const i=Math.max(1,window.innerWidth),a=Math.max(1,window.innerHeight);this.pointerNdc.set(t/i*2-1,-(e/a)*2+1),this.raycaster.setFromCamera(this.pointerNdc,this.camera),this.invHeartMatrix.copy(this.heartGroup.matrixWorld).invert();const s=this.sculptureMode===0?this.raycaster.intersectObject(this.crystalHeart.hitMesh,!1):[];let n=null,c=null;if(s.length>0)n=s[0].point.clone(),c=(s[0].face?.normal??new f(0,0,1)).clone().transformDirection(this.heartGroup.matrixWorld).normalize(),this.tapOriginLocal.copy(n).applyMatrix4(this.invHeartMatrix);else if(this.raycaster.ray.intersectPlane(this.heartPlane,this.tmpVec3)){const l=this.tmpVec3.clone().applyMatrix4(this.invHeartMatrix);l.length()<=2.75&&(n=this.tmpVec3.clone(),this.tmpNormal.copy(n).add(new f(0,0,.6)).normalize(),c=this.tmpNormal.clone(),this.tapOriginLocal.copy(l))}!n||!c||(this.tapWaveRadius=0,this.sparkSystem.emitTapBurst(n,c,72),this.velY+=-this.pointerNdc.x*.25,this.velX+=this.pointerNdc.y*.16,this.callbacks.onHeartTap?.(x.clamp(this.pointerNdc.x,-.8,.8)))}dispose(){window.cancelAnimationFrame(this.rafId),window.removeEventListener("pointerdown",this.handlePointerDown),window.removeEventListener("pointermove",this.handlePointerMove),window.removeEventListener("pointerup",this.handlePointerUp),window.removeEventListener("pointercancel",this.handlePointerUp),this.crystalHeart.dispose(),this.particleHeart.dispose(),this.typography.dispose(),this.sparkSystem.dispose(),this.backdrop.mesh.geometry.dispose(),this.backdrop.material.dispose(),this.renderer.dispose()}}const Jt=2*Math.PI*64;class Kt{constructor(){o(this,"appRoot",document.getElementById("app"));o(this,"canvas",document.getElementById("scene-canvas"));o(this,"actIntro",document.getElementById("act-intro"));o(this,"introGreeting",document.getElementById("intro-greeting"));o(this,"unlockBtn",document.getElementById("unlock-trigger"));o(this,"unlockHint",document.getElementById("unlock-hint"));o(this,"ringProgress",document.getElementById("ring-progress"));o(this,"langSpotlight",document.getElementById("lang-spotlight"));o(this,"spotlightLang",document.getElementById("spotlight-lang"));o(this,"spotlightPhrase",document.getElementById("spotlight-phrase"));o(this,"soundToggleBtn",document.getElementById("sound-toggle"));o(this,"gestureHint",document.getElementById("heart-gesture-hint"));o(this,"modeSwitcher",document.getElementById("mode-switcher"));o(this,"modeButtons",Array.from(document.querySelectorAll(".mode-btn")));o(this,"readLetterBtn",document.getElementById("btn-read-letter"));o(this,"actLetter",document.getElementById("act-letter"));o(this,"letterCard",document.getElementById("letter-card"));o(this,"letterDedication",document.getElementById("letter-dedication"));o(this,"letterLinesContainer",document.getElementById("letter-lines"));o(this,"letterActions",document.querySelector(".letter-actions"));o(this,"backHeartBtn",document.getElementById("btn-back-heart"));o(this,"sendSparkBtn",document.getElementById("btn-send-spark"));o(this,"sound",new Et);o(this,"scene");o(this,"currentAct",1);o(this,"isTransitioning",!1);o(this,"isHolding",!1);o(this,"isAutoCompletingTap",!1);o(this,"holdPointerId",null);o(this,"holdStartTime",0);o(this,"holdStartX",0);o(this,"holdStartY",0);o(this,"holdProgress",0);o(this,"holdRafId",0);o(this,"hapticStage",0);o(this,"autoClimaxTimer",null);o(this,"hasVisitedLetter",!1);o(this,"hasInteractedWithHeart",!1);o(this,"cardTargetRotX",0);o(this,"cardTargetRotY",0);o(this,"cardCurRotX",0);o(this,"cardCurRotY",0);o(this,"onIntroPointerDown",t=>{this.currentAct!==1||this.isTransitioning||this.isAutoCompletingTap||t.target instanceof Element&&t.target.closest("#sound-toggle")||(this.sound.ensureContext(),this.soundToggleBtn.dataset.visible="true",this.isHolding=!0,this.holdPointerId=t.pointerId,this.holdStartTime=performance.now(),this.holdStartX=t.clientX,this.holdStartY=t.clientY,this.hapticStage=0,g.killTweensOf(this),this.actIntro.classList.add("is-holding"),this.unlockBtn.classList.add("is-holding"),T("soft"),window.cancelAnimationFrame(this.holdRafId),this.holdRafId=window.requestAnimationFrame(this.updateHoldLoop))});o(this,"updateHoldLoop",()=>{if(!this.isHolding||this.currentAct!==1||this.isTransitioning)return;const t=performance.now()-this.holdStartTime,e=Math.min(1,t/P.holdDurationMs);if(this.applyHoldProgress(e),e>=.32&&this.hapticStage<1?(this.hapticStage=1,T("light")):e>=.64&&this.hapticStage<2?(this.hapticStage=2,T("medium")):e>=.88&&this.hapticStage<3&&(this.hapticStage=3,T("rigid")),e>=1){this.isHolding=!1,this.completeUnlockToAct2();return}this.holdRafId=window.requestAnimationFrame(this.updateHoldLoop)});o(this,"onIntroPointerUp",t=>{if(!this.isHolding||t.pointerId!==this.holdPointerId||(this.isHolding=!1,this.holdPointerId=null,window.cancelAnimationFrame(this.holdRafId),this.currentAct!==1||this.isTransitioning))return;const e=performance.now()-this.holdStartTime,i=Math.hypot(t.clientX-this.holdStartX,t.clientY-this.holdStartY);if(e<340&&i<20||this.holdProgress>=.76){this.autoCompleteUnlock();return}this.actIntro.classList.remove("is-holding"),this.unlockBtn.classList.remove("is-holding");const a={p:this.holdProgress};g.to(a,{p:0,duration:.45,ease:"power2.out",onUpdate:()=>{this.isHolding||this.currentAct!==1||this.applyHoldProgress(a.p)}})});this.populatePersonalizedCopy(),Rt(()=>{this.scene.resize()}),this.scene=new jt(this.canvas,{onHeartbeat:t=>{this.sound.triggerHeartbeat(t)},onHeartTap:t=>{T("light"),this.sound.playInteractiveChime(t),this.fadeGestureHintOnUse(),this.deferAutoClimaxIfActive()},onMotionEnergy:t=>{this.sound.setMotionEnergy(t),t>.25&&this.fadeGestureHintOnUse()},onUserInteract:()=>{this.deferAutoClimaxIfActive()},onLanguageFocus:t=>{this.updateLanguageSpotlight(t)}}),this.bindEvents(),this.setupZentryCardTilt(),this.setupDesktopCursor(),this.playIntroEntrance()}populatePersonalizedCopy(){const t=kt();document.title=_(P.introGreetingTemplate,t);const e=P.introGreetingTemplate.split("{name}");if(this.introGreeting.textContent="",e.length===2){this.introGreeting.append(document.createTextNode(e[0]));const i=document.createElement("span");i.className="recipient-accent",i.textContent=t,this.introGreeting.append(i),this.introGreeting.append(document.createTextNode(e[1]))}else this.introGreeting.textContent=_(P.introGreetingTemplate,t);this.unlockHint.textContent=P.unlockHint,this.unlockBtn.setAttribute("aria-label",P.unlockHint),this.letterDedication.textContent=_(P.letterDedicationTemplate,t),this.letterLinesContainer.innerHTML="",P.confessionLines.forEach((i,a)=>{const s=document.createElement("p"),n=a===P.confessionLines.length-1;s.className=n?"confession-line confession-line--climax":"confession-line",s.textContent=i,this.letterLinesContainer.appendChild(s)}),this.setRingProgress(0)}updateLanguageSpotlight(t){this.spotlightPhrase.textContent!==t.text&&(this.spotlightPhrase.classList.add("is-switching"),this.sound.playLanguageFocusTick(),window.setTimeout(()=>{this.spotlightLang.textContent=t.lang.toUpperCase(),this.spotlightPhrase.textContent=t.text,this.spotlightPhrase.classList.remove("is-switching")},90))}playIntroEntrance(){g.fromTo([this.introGreeting,this.unlockBtn,this.unlockHint],{opacity:0,y:14,filter:"blur(8px)"},{opacity:1,y:0,filter:"blur(0px)",duration:1.1,stagger:.14,ease:"power3.out"})}bindEvents(){const t=()=>this.scene.resize();window.addEventListener("resize",t,{passive:!0}),window.visualViewport?.addEventListener("resize",t,{passive:!0}),window.addEventListener("contextmenu",e=>{e.preventDefault()}),this.actIntro.addEventListener("pointerdown",this.onIntroPointerDown),window.addEventListener("pointerup",this.onIntroPointerUp),window.addEventListener("pointercancel",this.onIntroPointerUp),this.unlockBtn.addEventListener("keydown",e=>{(e.key==="Enter"||e.key===" ")&&this.currentAct===1&&!this.isTransitioning&&(e.preventDefault(),this.sound.ensureContext(),this.autoCompleteUnlock())}),this.soundToggleBtn.addEventListener("click",e=>{e.stopPropagation(),this.sound.ensureContext();const i=this.sound.toggleMute();this.soundToggleBtn.setAttribute("aria-pressed",String(i)),T("soft")}),this.modeButtons.forEach(e=>{e.addEventListener("click",i=>{if(i.stopPropagation(),this.currentAct!==2)return;const a=Number(e.dataset.mode||0);this.modeButtons.forEach(s=>s.classList.toggle("is-active",s===e)),T("medium"),this.sound.playMorphTransition(a),this.scene.setSculptureMode(a),this.deferAutoClimaxIfActive()})}),this.readLetterBtn.addEventListener("click",e=>{e.stopPropagation(),!(this.currentAct!==2||this.isTransitioning)&&(T("light"),this.enterAct3Letter())}),this.backHeartBtn.addEventListener("click",e=>{e.stopPropagation(),!(this.currentAct!==3||this.isTransitioning)&&(T("light"),this.returnToAct2Heart())}),this.sendSparkBtn.addEventListener("click",e=>{e.stopPropagation(),this.currentAct===3&&(T("success"),this.sound.playSparkCascade(),this.scene.launchCelebrationSparks(),g.fromTo(this.letterCard,{boxShadow:"0 30px 95px rgba(255, 110, 158, 0.42), inset 0 1px 0 rgba(255, 240, 220, 0.4)"},{boxShadow:"0 30px 85px rgba(0, 0, 0, 0.82), inset 0 1px 0 rgba(255, 255, 255, 0.18)",duration:1.2,ease:"power2.out"}))})}setupZentryCardTilt(){window.addEventListener("pointermove",e=>{if(this.currentAct!==3)return;const i=this.letterCard.getBoundingClientRect();if(i.width<=0||i.height<=0)return;const a=(e.clientX-i.left)/i.width,s=(e.clientY-i.top)/i.height,n=Math.max(-.5,Math.min(1.5,a)),c=Math.max(-.5,Math.min(1.5,s));this.cardTargetRotY=(n-.5)*11,this.cardTargetRotX=(.5-c)*10,this.letterCard.style.setProperty("--glare-x",`${(n*100).toFixed(1)}%`),this.letterCard.style.setProperty("--glare-y",`${(c*100).toFixed(1)}%`)},{passive:!0}),window.addEventListener("pointerup",()=>{this.cardTargetRotX=0,this.cardTargetRotY=0},{passive:!0});const t=()=>{this.currentAct===3&&!this.isTransitioning&&(this.cardCurRotX+=(this.cardTargetRotX-this.cardCurRotX)*.12,this.cardCurRotY+=(this.cardTargetRotY-this.cardCurRotY)*.12,this.letterCard.style.transform=`rotateX(${this.cardCurRotX.toFixed(2)}deg) rotateY(${this.cardCurRotY.toFixed(2)}deg)`),window.requestAnimationFrame(t)};window.requestAnimationFrame(t)}autoCompleteUnlock(){if(this.isAutoCompletingTap||this.currentAct!==1||this.isTransitioning)return;this.isAutoCompletingTap=!0,this.actIntro.classList.add("is-holding"),this.unlockBtn.classList.add("is-holding");const t={p:this.holdProgress},e=Math.max(.42,(1-this.holdProgress)*.85);g.to(t,{p:1,duration:e,ease:"power2.inOut",onUpdate:()=>{this.applyHoldProgress(t.p),t.p>=.55&&this.hapticStage<2&&(this.hapticStage=2,T("medium"))},onComplete:()=>{this.isAutoCompletingTap=!1,this.completeUnlockToAct2()}})}applyHoldProgress(t){this.holdProgress=Math.max(0,Math.min(1,t)),this.setRingProgress(this.holdProgress),this.scene.setHoldProgress(this.holdProgress),this.sound.setHoldProgress(this.holdProgress)}setRingProgress(t){const e=Jt*(1-Math.max(0,Math.min(1,t)));this.ringProgress.style.strokeDashoffset=e.toFixed(2)}completeUnlockToAct2(){this.currentAct!==1||this.isTransitioning||(this.isTransitioning=!0,this.currentAct=2,this.appRoot.dataset.act="2",T("success"),this.soundToggleBtn.dataset.visible="true",this.langSpotlight.dataset.visible="true",this.sound.startAmbientSoundscape(),this.actIntro.style.pointerEvents="none",g.to(this.unlockBtn,{scale:1.28,opacity:0,filter:"blur(10px)",duration:.55,ease:"power3.in"}),g.to([this.introGreeting,this.unlockHint],{opacity:0,y:-10,filter:"blur(8px)",duration:.48,ease:"power2.in",onComplete:()=>{this.actIntro.style.visibility="hidden"}}),this.scene.transitionToHeart(()=>{this.isTransitioning=!1,this.scheduleAutoClimax(9200)}),g.to(this.gestureHint,{opacity:1,y:0,duration:.9,delay:1.1,ease:"power3.out"}),g.to(this.modeSwitcher,{opacity:1,y:0,duration:.9,delay:1.35,ease:"power3.out",onStart:()=>{this.modeSwitcher.style.pointerEvents="auto"}}),g.to(this.readLetterBtn,{opacity:1,y:0,duration:.95,delay:1.65,ease:"power3.out",onStart:()=>{this.readLetterBtn.style.pointerEvents="auto"}}))}fadeGestureHintOnUse(){this.hasInteractedWithHeart||(this.hasInteractedWithHeart=!0,g.to(this.gestureHint,{opacity:.38,duration:.8,ease:"power2.out"}))}scheduleAutoClimax(t){this.clearAutoClimax(),!(this.hasVisitedLetter||this.currentAct!==2)&&(this.autoClimaxTimer=window.setTimeout(()=>{if(!(this.currentAct!==2||this.hasVisitedLetter||this.isTransitioning)){if(this.scene.isUserDragging()){this.scheduleAutoClimax(3200);return}this.enterAct3Letter()}},t))}deferAutoClimaxIfActive(){!this.hasVisitedLetter&&this.currentAct===2&&this.autoClimaxTimer!==null&&this.scheduleAutoClimax(7800)}clearAutoClimax(){this.autoClimaxTimer!==null&&(window.clearTimeout(this.autoClimaxTimer),this.autoClimaxTimer=null)}enterAct3Letter(){if(this.currentAct!==2||this.isTransitioning)return;this.isTransitioning=!0,this.hasVisitedLetter=!0,this.clearAutoClimax(),this.currentAct=3,this.appRoot.dataset.act="3",this.sound.setActMode(3),this.langSpotlight.dataset.visible="false",this.readLetterBtn.style.pointerEvents="none",this.modeSwitcher.style.pointerEvents="none",g.to([this.gestureHint,this.modeSwitcher,this.readLetterBtn],{opacity:0,y:12,duration:.4,ease:"power2.in"}),this.scene.transitionToLetter();const t=Array.from(this.letterLinesContainer.querySelectorAll(".confession-line"));this.actLetter.style.visibility="visible",this.actLetter.setAttribute("aria-hidden","false"),this.cardCurRotX=0,this.cardCurRotY=0,this.cardTargetRotX=0,this.cardTargetRotY=0,g.set(this.actLetter,{opacity:1}),g.set(this.letterCard,{opacity:0,y:18,scale:.975}),g.set(t,{opacity:0,y:12,filter:"blur(10px)"}),g.set(this.letterActions,{opacity:0,y:10}),g.timeline({delay:.28,onComplete:()=>{this.isTransitioning=!1}}).to(this.letterCard,{opacity:1,y:0,scale:1,duration:.85,ease:"power3.out"}).to(t,{opacity:1,y:0,filter:"blur(0px)",duration:.88,stagger:.34,ease:"power3.out"},"-=0.45").to(this.letterActions,{opacity:1,y:0,duration:.65,ease:"power3.out"},"-=0.4")}returnToAct2Heart(){this.currentAct!==3||this.isTransitioning||(this.isTransitioning=!0,this.currentAct=2,this.appRoot.dataset.act="2",this.sound.setActMode(2),this.langSpotlight.dataset.visible="true",g.to([this.letterCard,this.letterActions],{opacity:0,y:12,duration:.42,ease:"power2.in",onComplete:()=>{this.actLetter.style.visibility="hidden",this.actLetter.setAttribute("aria-hidden","true")}}),this.scene.transitionBackToHeart(()=>{this.isTransitioning=!1}),g.to(this.gestureHint,{opacity:.55,y:0,duration:.75,delay:.55,ease:"power3.out"}),g.to(this.modeSwitcher,{opacity:1,y:0,duration:.8,delay:.62,ease:"power3.out",onStart:()=>{this.modeSwitcher.style.pointerEvents="auto"}}),g.to(this.readLetterBtn,{opacity:1,y:0,duration:.85,delay:.7,ease:"power3.out",onStart:()=>{this.readLetterBtn.style.pointerEvents="auto"}}))}setupDesktopCursor(){if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;const t=document.createElement("div");t.className="custom-cursor",t.setAttribute("aria-hidden","true"),this.appRoot.appendChild(t);let e=-100,i=-100,a=-100,s=-100,n=0;window.addEventListener("pointermove",l=>{if(l.pointerType!=="mouse"){t.classList.remove("is-visible");return}e=l.clientX,i=l.clientY,t.classList.add("is-visible");const d=l.target instanceof Element&&!!l.target.closest("button");t.classList.toggle("is-hover",d),window.clearTimeout(n),n=window.setTimeout(()=>{t.classList.remove("is-visible")},1600)},{passive:!0});const c=()=>{a+=(e-a)*.22,s+=(i-s)*.22,t.style.transform=`translate3d(${a.toFixed(1)}px, ${s.toFixed(1)}px, 0)`,window.requestAnimationFrame(c)};window.requestAnimationFrame(c)}}window.addEventListener("DOMContentLoaded",()=>{new Kt});
