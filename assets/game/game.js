'use strict';
const $=id=>document.getElementById(id);
const PI=Math.PI,clamp=(v,a,b)=>v<a?a:v>b?b:v,R=(a,b)=>a+Math.random()*(b-a);
const angd=(a,b)=>((a-b+PI)%(2*PI)+2*PI)%(2*PI)-PI;
let _s=7;const rnd=()=>{_s=(_s*16807)%2147483647;return(_s-1)/2147483646};
const LN=k=>-280+k*70;
const TX={
en:{play:'New Game',cont:'Continue',sett:'Settings',lang:'Language',qual:'Graphics',low:'Low',med:'Medium',high:'High',snd:'Sound',back:'Back',resume:'Resume',shop:'Garage & Shop',save:'Save game',quit:'Main menu',char:'Choose your character',shirt:'Outfit',skin:'Skin',start:'Start',buyHouse:'Buy safehouse',rest:'Rest & save',buyCar:'Buy sports car',owned:'Owned',accept:'Accept',later:'Later',eng:'Engine upgrade',repair:'Repair vehicle',heal:'Heal',paint:'Paint (tap a color)',noveh:'Get in a vehicle first',noMoney:'Not enough money',saved:'Game saved',saveFail:'Saving is unavailable',wasted:'WASTED',pickup:'Pick up the package',deliver:'Deliver the package',cp:'Reach the checkpoint',visit:'Visit the location',done:'Mission complete!',fail:'Mission failed',needveh:'Use a vehicle',max:'MAX',side:'Side job',sided:'A quick delivery job. Pick up the package and deliver it before time runs out.',hint:'Left: move/steer. Right: look. 🚗 enter/exit, ⚡ sprint/handbrake, ▲▼ gas/brake',on:'On',off:'Off',
m1t:'The Return',m1d:'Welcome back, Ahmed. Your uncle\'s courier office is still in the city. Walk to the yellow marker.',
m2t:'First Delivery',m2d:'The Iron Crown gang wants to control all deliveries. Pick up the package and deliver it before time runs out.',
m3t:'Street Race',m3d:'Iron Crown drivers challenge you. Pass every checkpoint before time runs out.',
m4t:'Uncle\'s Map',m4d:'Your uncle\'s map marks three secret places. Visit all of them.',
m5t:'Night Courier',m5d:'Three urgent packages tonight. Be fast.',
m6t:'The Last Race',m6d:'The Iron Crown boss is waiting. Win this race and free the city.'},
ar:{play:'لعبة جديدة',cont:'متابعة',sett:'الإعدادات',lang:'اللغة',qual:'الجودة',low:'منخفضة',med:'متوسطة',high:'عالية',snd:'الصوت',back:'رجوع',resume:'استئناف',shop:'المرآب والمتجر',save:'حفظ اللعبة',quit:'القائمة الرئيسية',char:'اختر شخصيتك',shirt:'الملابس',skin:'البشرة',start:'ابدأ',buyHouse:'شراء المنزل',rest:'استراحة وحفظ',buyCar:'شراء سيارة رياضية',owned:'مملوك',accept:'قبول',later:'لاحقًا',eng:'تطوير المحرك',repair:'إصلاح المركبة',heal:'علاج',paint:'طلاء (اضغط لونًا)',noveh:'اركب مركبة أولًا',noMoney:'المال لا يكفي',saved:'تم الحفظ',saveFail:'الحفظ غير متاح',wasted:'انتهت المحاولة',pickup:'استلم الطرد',deliver:'سلّم الطرد',cp:'اذهب إلى نقطة السباق',visit:'زر المكان',done:'اكتملت المهمة!',fail:'فشلت المهمة',needveh:'استخدم مركبة',max:'الحد الأقصى',side:'مهمة جانبية',sided:'توصيلة سريعة. استلم الطرد وسلّمه قبل انتهاء الوقت.',hint:'يسار: حركة/توجيه. يمين: الكاميرا. 🚗 ركوب/نزول، ⚡ جري/فرامل يد، ▲▼ بنزين/فرامل',on:'تشغيل',off:'إيقاف',
m1t:'العودة',m1d:'مرحبًا بعودتك يا أحمد. مكتب عمك للتوصيل ما زال في المدينة. اذهب إلى العلامة الصفراء.',
m2t:'أول توصيلة',m2d:'عصابة التاج الحديدي تريد احتكار التوصيل. استلم الطرد وسلّمه قبل انتهاء الوقت.',
m3t:'سباق الشوارع',m3d:'سائقو التاج الحديدي يتحدونك. مرّ بكل النقاط قبل انتهاء الوقت.',
m4t:'خريطة العم',m4d:'خريطة عمك تشير إلى ثلاثة أماكن سرية. زرها كلها.',
m5t:'ساعي الليل',m5d:'ثلاثة طرود عاجلة هذه الليلة. كن سريعًا.',
m6t:'السباق الأخير',m6d:'زعيم التاج الحديدي ينتظرك. اربح هذا السباق لتحرر المدينة.'},
fr:{play:'Nouvelle partie',cont:'Continuer',sett:'Paramètres',lang:'Langue',qual:'Graphismes',low:'Bas',med:'Moyen',high:'Élevé',snd:'Son',back:'Retour',resume:'Reprendre',shop:'Garage et boutique',save:'Sauvegarder',quit:'Menu principal',char:'Choisis ton personnage',shirt:'Tenue',skin:'Peau',start:'Commencer',buyHouse:'Acheter la planque',rest:'Se reposer et sauver',buyCar:'Acheter une sportive',owned:'Possédé',accept:'Accepter',later:'Plus tard',eng:'Amélioration moteur',repair:'Réparer le véhicule',heal:'Soigner',paint:'Peinture (touche une couleur)',noveh:'Monte d\'abord dans un véhicule',noMoney:'Pas assez d\'argent',saved:'Partie sauvegardée',saveFail:'Sauvegarde indisponible',wasted:'ÉLIMINÉ',pickup:'Récupère le colis',deliver:'Livre le colis',cp:'Va au point de passage',visit:'Visite le lieu',done:'Mission réussie !',fail:'Mission échouée',needveh:'Utilise un véhicule',max:'MAX',side:'Petit boulot',sided:'Une livraison rapide. Récupère le colis et livre-le avant la fin du temps.',hint:'Gauche : déplacement/volant. Droite : caméra. 🚗 monter/descendre, ⚡ sprint/frein à main, ▲▼ accélérer/freiner',on:'Activé',off:'Désactivé',
m1t:'Le retour',m1d:'Bienvenue, Ahmed. Le bureau de coursier de ton oncle est toujours là. Va au repère jaune.',
m2t:'Première livraison',m2d:'Le gang Couronne de Fer veut contrôler les livraisons. Récupère le colis et livre-le à temps.',
m3t:'Course de rue',m3d:'Les pilotes de la Couronne de Fer te défient. Passe tous les points avant la fin du temps.',
m4t:'La carte de l\'oncle',m4d:'La carte de ton oncle marque trois lieux secrets. Visite-les tous.',
m5t:'Coursier de nuit',m5d:'Trois colis urgents ce soir. Sois rapide.',
m6t:'La dernière course',m6d:'Le chef de la Couronne de Fer t\'attend. Gagne cette course et libère la ville.'}
};

Object.assign(TX.en,{nA:'Ahmed',nY:'Yassine',next:'Next',lost:'You lost Yassine!',follow:'Follow Yassine',hunt:'Iron Crown is chasing you!',theEnd:'THE END',free:'Free roam',endT:'Ahmed kept his father\'s workshop, and Yassine\'s lessons stayed with him forever. The story ends here — the city is yours.',
c1t:'Ch.1 — The Workshop',c1a:'Ahmed! Over here. Your dad\'s old workshop is still standing, but Iron Crown wants it to cover his debt.',c1b:'How much time do we have?',c1c:'Thirty days. Come, I\'ll show you around. Walk to the yellow marker.',
c2t:'Ch.2 — First Wheels',c2a:'A courier lives on wheels. Take a car and drive through the checkpoints.',c2b:'I have never driven in this city.',c2c:'Gas, brake, steer gently. Every crash costs money.',
c3t:'Ch.3 — The First Package',c3a:'Pick up the package across town and deliver it. The client hates waiting.',c3b:'On my way.',
c4t:'Ch.4 — Learning the Streets',c4a:'Today you follow me. Stay close, I know every shortcut.',c4b:'Try not to lose me.',c4c:'Ha! Try to keep up.',
c5t:'Ch.5 — Rain',c5a:'Rain makes roads slippery. Brake early and steer smoothly.',c5b:'Got it.',
c6t:'Ch.6 — Iron Crown',c6a:'Those black cars are Iron Crown. They don\'t want us delivering.',c6b:'What do they want?',c6c:'The workshop. Lose them and reach the plaza!',
c7t:'Ch.7 — The Challenge',c7a:'Their driver challenged you to a race. Win, and they back off for a while.',c7b:'And if I lose?',c7c:'Don\'t.',
c8t:'Ch.8 — Night Run',c8a:'Three urgent packages tonight. Iron Crown will be everywhere.',c8b:'Then I\'ll be faster.',
c9t:'Ch.9 — The Debt',c9a:'The boss raised the debt. We deliver the big shipment to pay it off.',c9b:'That\'s all of it?',c9c:'Everything. Cars are already on your tail.',
c10t:'Ch.10 — The Last Race',c10a:'The boss wants a race himself. Win, and the workshop is ours for good.',c10b:'Will you be at the finish?',c10c:'Always.',
c11t:'Ch.11 — Sunset',c11a:'You did it, Ahmed. Your father would be proud.',c11b:'I couldn\'t have done it without you.',c11c:'I\'m leaving tomorrow for a job abroad. Meet me at the workshop one last time.',
e1:'Remember everything I taught you.',e2:'I will. Thank you, brother.',e3:'Drive safe. Always.',sidea:'Another delivery came in.'});
Object.assign(TX.ar,{nA:'أحمد',nY:'ياسين',next:'التالي',lost:'فقدتَ ياسين!',follow:'تبع ياسين',hunt:'سيارات التاج الحديدي تطاردك!',theEnd:'النهاية',free:'جولة حرة',endT:'حافظ أحمد على ورشة أبيه، وبقيت دروس ياسين معه إلى الأبد. هنا تنتهي القصة — والمدينة صارت لك.',
c1t:'الفصل 1 — الورشة',c1a:'أحمد! هنا. ورشة أبيك القديمة ما زالت قائمة، لكن التاج الحديدي يريدها مقابل دينه.',c1b:'كم بقي لنا من الوقت؟',c1c:'ثلاثون يومًا. تعال أريك المكان. اذهب إلى العلامة الصفراء.',
c2t:'الفصل 2 — العجلات الأولى',c2a:'الساعي يعيش على العجلات. خذ سيارة وامرّ بنقاط التحقق.',c2b:'لم أقد في هذه المدينة من قبل.',c2c:'بنزين، فرامل، وانعطف بهدوء. كل حادث يكلّف مالًا.',
c3t:'الفصل 3 — أول طرد',c3a:'استلم الطرد من الجهة الأخرى للمدينة وسلّمه. الزبون لا يحب الانتظار.',c3b:'في الطريق.',
c4t:'الفصل 4 — تعلّم الشوارع',c4a:'اليوم تتبعني. ابقَ قريبًا، أعرف كل الطرق المختصرة.',c4b:'لا تضيّعني.',c4c:'ها! حاول أن تلحق بي.',
c5t:'الفصل 5 — المطر',c5a:'المطر يجعل الطرق زلقة. افرمل مبكرًا وانعطف بسلاسة.',c5b:'فهمت.',
c6t:'الفصل 6 — التاج الحديدي',c6a:'تلك السيارات السوداء للتاج الحديدي. لا يريدوننا أن نوصّل.',c6b:'وماذا يريدون؟',c6c:'الورشة. اهرب منهم واصل إلى الساحة!',
c7t:'الفصل 7 — التحدي',c7a:'سائقهم تحداك في سباق. إن ربحت، يتراجعون قليلًا.',c7b:'وإن خسرت؟',c7c:'لا تخسر.',
c8t:'الفصل 8 — جولة الليل',c8a:'ثلاثة طرود عاجلة الليلة. التاج الحديدي في كل مكان.',c8b:'إذن سأكون أسرع.',
c9t:'الفصل 9 — الدَّين',c9a:'الزعيم رفع الدين. نسلّم الشحنة الكبيرة لنسدده.',c9b:'هذا كل شيء؟',c9c:'كل شيء. سيارات تلاحقك الآن.',
c10t:'الفصل 10 — السباق الأخير',c10a:'الزعيم نفسه يريد سباقًا. إن ربحت، الورشة لنا إلى الأبد.',c10b:'هل ستكون عند خط النهاية؟',c10c:'دائمًا.',
c11t:'الفصل 11 — الغروب',c11a:'نجحت يا أحمد. أبوك كان سيفخر بك.',c11b:'ما كنت لأنجح بدونك.',c11c:'سأسافر غدًا إلى عمل في الخارج. قابلني عند الورشة آخر مرة.',
e1:'تذكّر كل ما علّمتك.',e2:'سأتذكر. شكرًا يا أخي.',e3:'قُد بأمان. دائمًا.',sidea:'وصلت توصيلة جديدة.'});
let lang='en',Q=1,snd=true,state='menu',menuCam='city',scrFrom='main';
try{const s=JSON.parse(localStorage.getItem('ac_set')||'{}');const nl=(navigator.language||'en').slice(0,2);lang=s.l||(TX[nl]?nl:'en');if(s.q!=null)Q=s.q;if(s.s!=null)snd=s.s}catch(e){}
const tr=k=>(TX[lang]&&TX[lang][k])||TX.en[k]||k;
const OUT=[{top:0x14141a,bot:0x7b8aa0,shoe:0x222222},{top:0xf2f2f2,bot:0xf2f2f2,shoe:0xffffff},{top:0x101418,bot:0x8c97ad,shoe:0x222222},{top:0xeeeaf4,bot:0x5b86c4,shoe:0x151515},{top:0xefb48f,bot:0xefb48f,shoe:0x6a4a2a}];
const SH=OUT.map(o=>o.top),SK=[0xd9a37a,0xb97d56,0x8a5a3a];
const CC=[0xc0392b,0x2980b9,0x27ae60,0xf1c40f,0xecf0f1,0x2c2c34];
const SK_='ahmedcity_save_v1';
const newG=()=>({money:500,hp:100,mi:0,eng:0,house:0,sport:0,shirt:0,skin:1,hr:9,x:35,z:18});
let G=newG();
const hasSave=()=>{try{return!!localStorage.getItem(SK_)}catch(e){return false}};
function save(){try{G.hp=P.hp;G.x=P.v?P.v.x:P.x;G.z=P.v?P.v.z:P.z;localStorage.setItem(SK_,JSON.stringify(G));return true}catch(e){return false}}

/* ===== mesh helpers ===== */
const FACES=[
{n:[1,0,0],v:[[.5,-.5,.5],[.5,-.5,-.5],[.5,.5,-.5],[.5,.5,.5]]},
{n:[-1,0,0],v:[[-.5,-.5,-.5],[-.5,-.5,.5],[-.5,.5,.5],[-.5,.5,-.5]]},
{n:[0,1,0],v:[[-.5,.5,.5],[.5,.5,.5],[.5,.5,-.5],[-.5,.5,-.5]]},
{n:[0,-1,0],v:[[-.5,-.5,-.5],[.5,-.5,-.5],[.5,-.5,.5],[-.5,-.5,.5]]},
{n:[0,0,1],v:[[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]]},
{n:[0,0,-1],v:[[.5,-.5,-.5],[-.5,-.5,-.5],[-.5,.5,-.5],[.5,.5,-.5]]}];
const UU=[0,1,1,0],VV=[0,0,1,1];
function MB(){return{p:[],n:[],u:[],c:[],i:[]}}
function box(B,cx,cy,cz,w,h,d,col,uv,uo){
 for(const f of FACES){
  const b=B.p.length/3;
  let su=0,sv=0;
  if(uv&&f.n[1]===0){su=(f.n[0]!==0?d:w)/12;sv=h/8}
  for(let k=0;k<4;k++){
   const v=f.v[k];
   B.p.push(cx+v[0]*w,cy+v[1]*h,cz+v[2]*d);B.n.push(f.n[0],f.n[1],f.n[2]);B.c.push(col[0],col[1],col[2]);
   B.u.push(UU[k]*su+(uo||0),VV[k]*sv);
  }
  B.i.push(b,b+1,b+2,b,b+2,b+3);
 }
}
function mkMesh(B,mat){
 const g=new THREE.BufferGeometry();
 g.setAttribute('position',new THREE.Float32BufferAttribute(B.p,3));
 g.setAttribute('normal',new THREE.Float32BufferAttribute(B.n,3));
 g.setAttribute('uv',new THREE.Float32BufferAttribute(B.u,2));
 g.setAttribute('color',new THREE.Float32BufferAttribute(B.c,3));
 g.setIndex(B.i);
 const m=new THREE.Mesh(g,mat);m.castShadow=true;m.receiveShadow=true;return m;
}
function ctex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}

/* ===== renderer / scene ===== */
const cv=$('gl');
const renderer=new THREE.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance'});
const scene=new THREE.Scene();
const cam=new THREE.PerspectiveCamera(60,1,.5,400);
scene.fog=new THREE.FogExp2(0x88aacc,.004);scene.background=new THREE.Color(0x88aacc);
const hemi=new THREE.HemisphereLight(0xcfe3ff,0x556644,1);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xffffff,1);sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0008;
{const c=sun.shadow.camera;c.left=c.bottom=-60;c.right=c.top=60;c.near=1;c.far=400;c.updateProjectionMatrix()}
scene.add(sun,sun.target);

const boxes=[];
let HX=0,HZ=0,HIT=0;
function pushOut(x,z,r){
 HIT=0;
 for(let i=0;i<boxes.length;i++){const b=boxes[i];
  const cx=x<b[0]?b[0]:x>b[1]?b[1]:x,cz=z<b[2]?b[2]:z>b[3]?b[3]:z;
  const dx=x-cx,dz=z-cz,d2=dx*dx+dz*dz;
  if(d2<r*r){
   if(d2>1e-8){const d=Math.sqrt(d2),pen=r-d;x+=dx/d*pen;z+=dz/d*pen;if(pen>HIT)HIT=pen}
   else{const l=x-b[0],rr=b[1]-x,t=z-b[2],bt=b[3]-z,m=Math.min(l,rr,t,bt);
    if(m===l)x=b[0]-r;else if(m===rr)x=b[1]+r;else if(m===t)z=b[2]-r;else z=b[3]+r;HIT=r}
  }
 }
 HX=x;HZ=z;
}

/* ===== world ===== */
const texWall=ctex(128,128,g=>{g.fillStyle='#c9ccd2';g.fillRect(0,0,128,128);g.fillStyle='#a2a8b2';g.fillRect(0,62,128,4);
 for(let a=0;a<2;a++)for(let b=0;b<2;b++){g.fillStyle='#1d2b3d';g.fillRect(a*64+14,b*64+14,36,36);g.fillStyle='#3a587a';g.fillRect(a*64+14,b*64+14,36,12)}});
const texLit=ctex(128,128,g=>{g.fillStyle='#000';g.fillRect(0,0,128,128);g.fillStyle='#ffd88a';[[0,0],[1,0],[1,1]].forEach(p=>g.fillRect(p[0]*64+14,p[1]*64+14,36,36))});
const texRoad=ctex(64,256,g=>{g.fillStyle='#2b2d31';g.fillRect(0,0,64,256);g.fillStyle='#34363b';for(let i=0;i<260;i++)g.fillRect(Math.random()*64,Math.random()*256,2,2);
 g.fillStyle='#e8c64a';g.fillRect(31,20,2,56);g.fillRect(31,148,2,56);g.fillStyle='#ddd';g.fillRect(3,0,2,256);g.fillRect(59,0,2,256)});
texRoad.repeat.set(1,600/64);
const matW=new THREE.MeshLambertMaterial({map:texWall,vertexColors:true,emissive:0xffffff,emissiveMap:texLit,emissiveIntensity:0});
const matP=new THREE.MeshLambertMaterial({vertexColors:true});
const matLamp=new THREE.MeshBasicMaterial({color:0x888888});
let lampBulbs=null;
const WALLC=[[.95,.9,.85],[.8,.85,.95],[.9,.95,.9],[1,.95,.8],[.85,.85,.88]];
const CONTC=[[.75,.2,.15],[.15,.35,.7],[.2,.55,.3],[.85,.6,.1],[.6,.6,.62],[.5,.25,.1]];
const isPark=(i,j)=>(i*3+j*5)%7===2&&!(i===7&&j>=3&&j<=6);
const isPort=(i,j)=>i===7&&j>=3&&j<=6;
function buildWorld(){
 const BW=MB(),BP=MB(),BL=MB();
 const tree=(x,z)=>{box(BP,x,1.5,z,.6,3,.6,[.35,.22,.1]);box(BP,x,4.2,z,3.2,2.8,3.2,[.15+rnd()*.1,.45+rnd()*.15,.15]);boxes.push([x-.5,x+.5,z-.5,z+.5])};
 for(let k=0;k<9;k++)for(let l=0;l<9;l++){
  box(BP,LN(k),.07,LN(l),16,.06,16,[.17,.18,.2]);
  for(const s of [1,-1]){const lx=LN(k)+s*9.5,lz=LN(l)+s*9.5;box(BP,lx,3,lz,.3,6,.3,[.3,.3,.32]);box(BL,lx,6.1,lz,.9,.4,.9,[1,1,1])}
 }
 for(let i=0;i<8;i++)for(let j=0;j<8;j++){
  const cx=-245+i*70,cz=-245+j*70;
  box(BP,cx,.1,cz,54,.2,54,[.62,.62,.6]);
  if(i===4&&j===4){
   box(BP,cx,.2,cz,52,.04,52,[.78,.74,.66]);
   box(BP,cx,.5,cz,8,.8,8,[.6,.6,.62]);box(BP,cx,.7,cz,6,.5,6,[.2,.45,.75]);box(BP,cx,2,cz,1,3,1,[.7,.7,.72]);boxes.push([cx-4,cx+4,cz-4,cz+4]);
   for(const p of [[14,14],[56,14],[14,56],[56,56],[14,35],[56,35]])tree(p[0],p[1]);
  }else if(isPort(i,j)){
   for(let a=0;a<3;a++)for(let b=0;b<4;b++){
    const x=cx-16+a*16,z=cz-18+b*12,lv=1+((rnd()*3)|0),c=CONTC[(rnd()*6)|0];
    for(let q=0;q<lv;q++)box(BP,x,1.3+q*2.6,z,12,2.6,2.6,c);
    boxes.push([x-6,x+6,z-1.3,z+1.3]);
   }
  }else if(isPark(i,j)){
   box(BP,cx,.2,cz,52,.1,52,[.28,.52,.26]);
   for(let n=0;n<22;n++)tree(cx+(rnd()-.5)*48,cz+(rnd()-.5)*48);
  }else if(i===2&&j===5){
   box(BP,cx,2.2,cz-17,18,4.4,9,[.85,.85,.8]);boxes.push([cx-9,cx+9,cz-21.5,cz-12.5]);
   box(BP,cx,5,cz+6,24,.6,14,[.9,.2,.2]);
   for(const s of [[-10,1],[10,1],[-10,11],[10,11]]){box(BP,cx+s[0],2.5,cz+s[1],1,5,1,[.8,.8,.8]);boxes.push([cx+s[0]-.5,cx+s[0]+.5,cz+s[1]-.5,cz+s[1]+.5])}
   for(const s of [-4,4]){box(BP,cx+s,.6,cz+6,1,1.2,.8,[.9,.9,.2]);boxes.push([cx+s-.5,cx+s+.5,cz+5.6,cz+6.4])}
  }else{
   const dist=Math.hypot(cx,cz);
   for(let a=0;a<2;a++)for(let b=0;b<2;b++){
    const bx=cx+(a?13.5:-13.5),bz=cz+(b?13.5:-13.5),w=15+rnd()*6,d=15+rnd()*6;
    const h=dist<150?22+rnd()*55:8+rnd()*22,wc=WALLC[(rnd()*5)|0],sh=.8+rnd()*.2;
    box(BW,bx,h/2,bz,w,h,d,[wc[0]*sh,wc[1]*sh,wc[2]*sh],true,rnd()<.5?0:.5);
    box(BP,bx,h+.6,bz,w*.3,1.2,d*.3,[.4,.4,.42]);
    boxes.push([bx-w/2,bx+w/2,bz-d/2,bz+d/2]);
   }
  }
 }
 const mW=mkMesh(BW,matW),mP=mkMesh(BP,matP);scene.add(mW,mP);
 lampBulbs=mkMesh(BL,matLamp);lampBulbs.castShadow=false;scene.add(lampBulbs);
 const rm=new THREE.MeshLambertMaterial({map:texRoad});
 const rg=new THREE.PlaneGeometry(16,600);rg.rotateX(-PI/2);const rh=rg.clone();rh.rotateY(PI/2);
 for(let k=0;k<9;k++){
  const a=new THREE.Mesh(rg,rm);a.position.set(LN(k),.04,0);a.receiveShadow=true;scene.add(a);
  const b=new THREE.Mesh(rh,rm);b.position.set(0,.04,LN(k));b.receiveShadow=true;scene.add(b);
 }
 const gg=new THREE.PlaneGeometry(3000,3000);gg.rotateX(-PI/2);
 const gr=new THREE.Mesh(gg,new THREE.MeshLambertMaterial({color:0x3f5f3a}));gr.receiveShadow=true;scene.add(gr);
 const wg=new THREE.PlaneGeometry(1200,3000);wg.rotateX(-PI/2);
 const wt=new THREE.Mesh(wg,new THREE.MeshLambertMaterial({color:0x1c4a78}));wt.position.set(900,.03,0);scene.add(wt);
}
buildWorld();
// minimap source
const mapC=document.createElement('canvas');mapC.width=mapC.height=640;
{const g=mapC.getContext('2d');g.fillStyle='#3f5f3a';g.fillRect(0,0,640,640);g.fillStyle='#2b2d31';
 for(let k=0;k<9;k++){g.fillRect(LN(k)-8+320,0,16,640);g.fillRect(0,320-LN(k)-8,640,16)}
 for(let i=0;i<8;i++)for(let j=0;j<8;j++){const cx=-245+i*70,cz=-245+j*70;
  g.fillStyle=isPark(i,j)?'#3d7a3a':isPort(i,j)?'#8a6a3a':(i===4&&j===4)?'#c8bd9f':'#8c9097';g.fillRect(cx-27+320,320-(cz+27),54,54)}
 g.fillStyle='#1c4a78';g.fillRect(622,0,18,640)}
// stars
const stars=(()=>{const n=500,a=new Float32Array(n*3);for(let i=0;i<n;i++){const u=Math.random()*2*PI,v=Math.random()*.9+.1,r=400;a[i*3]=Math.cos(u)*Math.sqrt(1-v*v)*r;a[i*3+1]=v*r;a[i*3+2]=Math.sin(u)*Math.sqrt(1-v*v)*r}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));
 const p=new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:2,sizeAttenuation:false,transparent:true,opacity:0,fog:false,depthWrite:false}));p.frustumCulled=false;scene.add(p);return p})();
// rain
const RN=800,rdrops=[],rpos=new Float32Array(RN*6);
for(let i=0;i<RN;i++)rdrops.push([R(-30,30),R(0,25),R(-30,30)]);
const rainG=new THREE.BufferGeometry();rainG.setAttribute('position',new THREE.BufferAttribute(rpos,3));
const rain=new THREE.LineSegments(rainG,new THREE.LineBasicMaterial({color:0xaabbdd,transparent:true,opacity:.5}));rain.frustumCulled=false;rain.visible=false;scene.add(rain);
// markers
function mkMark(col){const g=new THREE.Group();
 const c=new THREE.Mesh(new THREE.CylinderGeometry(2.2,2.2,40,16,1,true),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.28,depthWrite:false,side:THREE.DoubleSide}));c.position.y=20;g.add(c);
 const r=new THREE.Mesh(new THREE.RingGeometry(2,3,24),new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide,transparent:true,opacity:.8}));r.rotation.x=-PI/2;r.position.y=.35;g.add(r);scene.add(g);return g}
const mkM=mkMark(0xffd84a),mkH=mkMark(0x4db8ff),mkD=mkMark(0xff8a2e);
const SPOTS=[{k:'house',x:20,z:50,m:mkH},{k:'dealer',x:50,z:50,m:mkD}];
mkH.position.set(20,0,50);mkD.position.set(50,0,50);

/* ===== characters ===== */
function makeHuman(ht,curly){
 const g=new THREE.Group(),M=c=>new THREE.MeshLambertMaterial({color:c}),top=M(0x111111),bot=M(0x667788),shoe=M(0x1b1b1b),skin=M(SK[1]),hair=M(0x1b130e),dk=M(0x0d0d0d);
 const add=(geo,mat,x,y,z,par,sc)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);if(sc)m.scale.set(sc[0],sc[1],sc[2]);m.castShadow=true;(par||g).add(m);return m};
 const cap=(r,l)=>new THREE.CapsuleGeometry(r,l,4,10),sph=r=>new THREE.SphereGeometry(r,14,10);
 const piv=(x,y)=>{const p=new THREE.Group();p.position.set(x,y,0);g.add(p);return p};
 const lL=piv(-.09,.92),lR=piv(.09,.92),aL=piv(-.21,1.43),aR=piv(.21,1.43);
 for(const p of [lL,lR]){add(cap(.072,.7),bot,0,-.45,0,p);add(new THREE.BoxGeometry(.11,.07,.27),shoe,0,-.885,.05,p)}
 for(const p of [aL,aR]){add(cap(.048,.42),top,0,-.27,0,p);add(sph(.042),skin,0,-.58,0,p)}
 add(cap(.15,.34),top,0,1.2,0,null,[1,1,.66]);
 add(new THREE.CylinderGeometry(.05,.055,.1,10),skin,0,1.45,0);
 add(sph(.105),skin,0,1.6,.005,null,[.92,1.12,1]);
 for(const sx of [-1,1]){add(sph(.011),dk,sx*.04,1.615,.098);add(new THREE.BoxGeometry(.05,.01,.01),hair,sx*.042,1.64,.1);add(sph(.02),skin,sx*.1,1.6,0)}
 add(sph(.014),skin,0,1.585,.108);add(new THREE.BoxGeometry(.04,.008,.008),dk,0,1.545,.1);
 add(new THREE.SphereGeometry(.112,14,8,0,PI*2,0,PI*.52),hair,0,1.625,-.012,null,[.95,1.05,1.02]);
 if(curly){for(let i=0;i<18;i++){const a=i/18*PI*2;add(sph(.035),hair,Math.sin(a)*.085,1.7+(i%3)*.012,Math.cos(a)*.08-.005)}
  for(let i=0;i<6;i++)add(sph(.04),hair,(i%3-1)*.04,1.725,i<3?.03:-.03)}
 g.scale.setScalar(ht/1.77);scene.add(g);return{g,lL,lR,aL,aR,top,bot,shoe,skin};
}
const H=makeHuman(1.68,true),F=makeHuman(1.9,false),fr={x:38,z:14,r:0,a:0};
F.top.color.setHex(0xf2f2f2);F.bot.color.setHex(0xf2f2f2);F.shoe.color.setHex(0xffffff);F.g.visible=false;
const P={x:35,z:18,r:0,a:0,v:null,hp:100,cd:0,dead:0};
function setLook(){const o=OUT[G.shirt]||OUT[0];H.top.color.setHex(o.top);H.bot.color.setHex(o.bot);H.shoe.color.setHex(o.shoe);H.skin.color.setHex(SK[G.skin])}

/* ===== vehicles ===== */
const SP={sedan:{max:28,acc:11,brk:24,turn:1.9,off:1.25,r:1.05,cr:1.7},sport:{max:40,acc:17,brk:28,turn:2.2,off:1.3,r:1.05,cr:1.7},truck:{max:21,acc:7,brk:18,turn:1.5,off:1.7,r:1.25,cr:2.3},bike:{max:34,acc:15,brk:22,turn:2.7,off:.6,r:.55,cr:1}};
const vehicles=[];
function mkVeh(type,col,x,z,ry){
 const S=SP[type],PB=MB(),D=MB(),W=[1,1,1],dk=[.07,.07,.08],gl=[.14,.2,.28],hl=[1,.95,.7],tl=[.9,.1,.1];
 const wheels=(wx,zs,y,s,w)=>{for(const sx of [1,-1])for(const z of zs)box(D,sx*wx,y,z,w,s,s,dk)};
 const lights=(wx,y,z)=>{for(const sx of [1,-1]){box(D,sx*wx,y,z,.45,.25,.1,hl);box(D,sx*wx,y,-z,.45,.25,.1,tl)}};
 if(type==='sedan'){box(PB,0,.62,0,1.9,.6,4.3,W);box(PB,0,1.43,-.25,1.62,.08,2,W);box(D,0,1.15,-.25,1.64,.5,2.1,gl);wheels(.95,[1.4,-1.4],.38,.76,.3);lights(.65,.7,2.16)}
 else if(type==='sport'){box(PB,0,.5,0,1.95,.5,4.4,W);box(PB,0,1.17,-.3,1.52,.06,1.4,W);box(D,0,.92,-.3,1.5,.4,1.8,gl);box(PB,0,1.05,-2,1.8,.08,.5,W);wheels(.97,[1.4,-1.4],.37,.74,.34);lights(.7,.6,2.21)}
 else if(type==='truck'){box(D,0,.6,0,2,.4,6,dk);box(PB,0,1.3,2,2,1.5,1.8,W);box(D,0,1.65,2.92,1.9,.55,.05,gl);box(D,0,1.55,-1.2,2.2,1.9,3.8,[.82,.82,.84]);wheels(1,[2,-1,-2.3],.45,.9,.35);lights(.7,.7,3)}
 else{box(PB,0,.75,.1,.35,.5,1.2,W);box(D,0,.35,.8,.2,.7,.7,dk);box(D,0,.35,-.8,.2,.7,.7,dk);box(D,0,1,-.3,.3,.15,.7,dk);box(D,0,1.15,.6,.9,.1,.1,dk);box(D,0,.95,.72,.2,.2,.1,hl);box(D,0,.85,-.72,.2,.15,.1,tl)}
 const g=new THREE.Group(),mat=new THREE.MeshLambertMaterial({color:col});
 g.add(mkMesh(PB,mat),mkMesh(D,matP));g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);
 return{type,S,g,mat,x,z,ry,s:0,hp:100,cool:0,lean:0};
}
const addVeh=(t,c,x,z,r)=>{const v=mkVeh(t,c,x,z,r);vehicles.push(v);return v};
const vCar=addVeh('sedan',CC[1],22,30,0),vBike=addVeh('bike',CC[0],48,30,0);
let vSport=null;
const START={};START.car=[22,30,0];START.bike=[48,30,0];
for(let n=0;n<14;n++){
 const axis=n%2,r=(Math.random()*9)|0,seg=(Math.random()*8)|0,pos=LN(seg)+R(16,54),side=Math.random()<.5?1:-1,L=LN(r),t=['sedan','sedan','sport','truck','bike'][(Math.random()*5)|0];
 if(Math.abs(LN(r)-35)<1&&false)continue;
 const x=axis===0?pos:L+side*6.3,z=axis===0?L+side*6.3:pos;
 addVeh(t,CC[(Math.random()*6)|0],x,z,axis===0?PI/2:0);
}
function resetVeh(){
 for(const v of vehicles){v.hp=100;v.s=0}
 vCar.x=22;vCar.z=30;vCar.ry=0;vBike.x=48;vBike.z=30;vBike.ry=0;
 if(G.sport){if(!vSport)vSport=addVeh('sport',CC[3],50,43,0);vSport.x=50;vSport.z=43;vSport.ry=0}
 for(const v of vehicles){v.g.position.set(v.x,0,v.z);v.g.rotation.y=v.ry}
}
let shake=0;
function crash(v,imp){
 if(v.cool>0)return;v.cool=.5;v.hp=Math.max(0,v.hp-imp*1.1*(1+.07*Math.min(G.mi,10)));
 if(P.v===v){P.hp-=imp*.35;shake=.4;sfx('crash')}
}
function stepVeh(v,dt,t,u,hand){
 const S=v.S,lv=1+.12*G.eng,mx=S.max*lv*(v.hp<25?.5:1);
 if(t!==null){
  if(t>.05)v.s+=(v.s<-.5?S.brk:S.acc*lv*(1-Math.max(0,v.s)/mx*.85))*t*dt;
  else if(t<-.05)v.s-=(v.s>.5?S.brk:S.acc*.5)*-t*dt;
  else v.s-=Math.sign(v.s)*Math.min(Math.abs(v.s),3*dt);
  if(hand)v.s-=Math.sign(v.s)*Math.min(Math.abs(v.s),26*dt);
  v.s=clamp(v.s,-10,mx);
  v.ry-=u*S.turn*dt*clamp(v.s/5,-1,1)*(1-Math.abs(v.s)/(mx*1.7));
 }else v.s-=Math.sign(v.s)*Math.min(Math.abs(v.s),5*dt);
 v.cool-=dt;
 if(Math.abs(v.s)>.01){
  const hx=Math.sin(v.ry),hz=Math.cos(v.ry);
  v.x+=hx*v.s*dt;v.z+=hz*v.s*dt;
  let hit=0;
  for(let q=0;q<2;q++){const o=q?-S.off:S.off,px=v.x+hx*o,pz=v.z+hz*o;pushOut(px,pz,S.r);if(HIT>0){v.x+=HX-px;v.z+=HZ-pz;if(HIT>hit)hit=HIT}}
  v.x=clamp(v.x,-296,296);v.z=clamp(v.z,-296,296);
  if(hit>.03){const imp=Math.abs(v.s);if(imp>6){crash(v,imp-4);v.s*=-.25}else v.s*=.9}
  for(const c of cars){const dx=v.x-c.x,dz=v.z-c.z,d=Math.hypot(dx,dz);
   if(d<3&&d>.01){v.x+=dx/d*(3-d);v.z+=dz/d*(3-d);c.v=0;c.hold=1;const imp=Math.abs(v.s);if(imp>5)crash(v,imp-3);v.s*=.6}}
 }
 v.g.position.set(v.x,0,v.z);v.g.rotation.y=v.ry;
 const tl=v.type==='bike'&&P.v===v&&u?-u*clamp(v.s/20,0,1)*.5:0;v.lean+=(tl-v.lean)*.2;v.g.rotation.z=v.lean;
}

/* ===== agents (traffic + pedestrians) ===== */
const cars=[],peds=[];
function mkAgent(ped){
 const a={ped,axis:Math.random()<.5?0:1,r:(Math.random()*9)|0,dir:Math.random()<.5?-1:1,sp:ped?R(1.3,2):R(9,13),v:0,side:Math.random()<.5?-1:1,x:0,z:0,ry:0,m:null,down:0,hold:0,id:Math.random()*10};
 const seg=(Math.random()*8)|0;a.pos=LN(seg)+R(16,54);a.k=a.dir>0?seg+1:seg;a.v=a.ped?a.sp:0;
 const q=apt(a);a.x=q[0];a.z=q[1];
 if(ped){const B=MB(),c=[Math.random(),Math.random(),Math.random()],sk=SK[(Math.random()*3)|0],skc=[(sk>>16&255)/255,(sk>>8&255)/255,(sk&255)/255];
  box(B,0,.45,0,.5,.9,.3,[.15,.17,.3]);box(B,0,1.2,0,.6,.7,.34,c);box(B,0,1.7,0,.34,.34,.34,skc);
  a.m=mkMesh(B,matP);a.m.castShadow=false}
 else{a.m=mkVeh(['sedan','sedan','sport','truck'][(Math.random()*4)|0],CC[(Math.random()*6)|0],a.x,a.z,0).g}
 scene.add(a.m);return a;
}
function apt(a){const Lr=LN(a.r),o=a.ped?a.side*10:4*a.dir;return a.axis===0?[a.pos,Lr+o]:[Lr+(a.ped?o:-o),a.pos]}
for(let i=0;i<44;i++)peds.push(mkAgent(true));
for(let i=0;i<18;i++)cars.push(mkAgent(false));
function stepAgent(a,dt){
 a.pos+=a.dir*a.v*dt;
 if(a.dir*(a.pos-LN(a.k))>=0){
  let turn=Math.random()<.6?0:1;const nk=a.k+a.dir;
  if(!turn&&(nk<0||nk>8))turn=1;
  if(!turn)a.k=nk;
  else{let nd=Math.random()<.5?-1:1,kk=a.r+nd;if(kk<0||kk>8){nd=-nd;kk=a.r+nd}
   const nr=a.k,np=LN(a.r);a.axis=1-a.axis;a.r=nr;a.pos=np;a.dir=nd;a.k=kk}
 }
}
function updAgent(a,dt,T){
 let want=a.sp*(a.ped?1:1+.03*Math.min(G.mi,10));
 if(!a.ped){
  const hx=Math.sin(a.ry),hz=Math.cos(a.ry);
  const chk=(x,z)=>{const dx=x-a.x,dz=z-a.z,f=dx*hx+dz*hz;if(f>0&&f<9&&Math.abs(dx*hz-dz*hx)<1.9)want=0};
  for(const c of cars)if(c!==a)chk(c.x,c.z);
  for(const v of vehicles)chk(v.x,v.z);
  if(!P.v)chk(P.x,P.z);
  if(a.hold>0){a.hold-=dt;want=0}
  a.v+=(want-a.v)*Math.min(1,dt*3);
 }else if(a.down>0){a.down-=dt;a.v=0}else a.v=a.sp;
 stepAgent(a,dt);
 const q=apt(a),f=Math.min(1,dt*5);a.x+=(q[0]-a.x)*f;a.z+=(q[1]-a.z)*f;
 const hd=a.axis===0?(a.dir>0?PI/2:-PI/2):(a.dir>0?0:PI);a.ry+=angd(hd,a.ry)*f;
 a.m.position.set(a.x,a.ped&&a.down<=0?Math.abs(Math.sin(T*6+a.id))*.06:(a.ped?.25:0),a.z);a.m.rotation.y=a.ry;
 if(a.ped)a.m.rotation.z=a.down>0?PI/2:0;
}

/* ===== audio ===== */
let AC=null,eng,engG,NB,rainGn,musT=0;
function initAudio(){
 if(AC){AC.resume();return}
 try{AC=new(window.AudioContext||window.webkitAudioContext)();
  eng=AC.createOscillator();eng.type='sawtooth';engG=AC.createGain();engG.gain.value=0;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=420;eng.connect(lp);lp.connect(engG);engG.connect(AC.destination);eng.start();
  NB=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const ns=(type,fr,gv)=>{const s=AC.createBufferSource();s.buffer=NB;s.loop=true;const f=AC.createBiquadFilter();f.type=type;f.frequency.value=fr;const g=AC.createGain();g.gain.value=gv;s.connect(f);f.connect(g);g.connect(AC.destination);s.start();return g};
  ns('lowpass',350,.04);rainGn=ns('highpass',1800,0);
 }catch(e){AC=null}
}
function tone(f,d,type,v,delay){if(!AC)return;const t=AC.currentTime+(delay||0),o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.05)}
function sfx(k){
 if(!AC||!snd)return;
 if(k==='crash'){const s=AC.createBufferSource();s.buffer=NB;const g=AC.createGain(),f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=900;g.gain.setValueAtTime(.5,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+.5);s.connect(f);f.connect(g);g.connect(AC.destination);s.start();s.stop(AC.currentTime+.55)}
 else if(k==='coin'){tone(660,.2,'sine',.15);tone(990,.3,'sine',.15,.12)}
 else if(k==='win'){[523,659,784,1047].forEach((f,i)=>tone(f,.35,'triangle',.15,i*.12))}
 else if(k==='fail'){[330,262,196].forEach((f,i)=>tone(f,.4,'sawtooth',.08,i*.18))}
 else tone(520,.08,'square',.05);
}
const SCALE=[220,261.6,293.7,329.6,392,440,523.3];
function music(dt){if(!AC||!snd)return;musT-=dt;if(musT<=0){musT=R(2,4);const f=SCALE[(Math.random()*7)|0]*(Math.random()<.3?2:1);tone(f,2.8,'triangle',.035);if(Math.random()<.4)tone(f/2,3.5,'sine',.04)}}

/* ===== input ===== */
const K={},joy={x:0,y:0,id:null,ox:0,oy:0},lk={id:null,x:0,y:0},hold={gas:0,brk:0,run:0};
let camYaw=0,camPitch=.3,lookT=0,camMode=0;
addEventListener('keydown',e=>{K[e.code]=1;if(e.code==='KeyE')act();if(e.code==='KeyC')camToggle();if(e.code==='Escape')onBack()});
addEventListener('keyup',e=>{K[e.code]=0});
{const L=$('look'),jel=$('joy'),jk=jel.firstElementChild;
 L.addEventListener('pointerdown',e=>{
  if(e.clientX<innerWidth*.45&&joy.id===null){joy.id=e.pointerId;joy.ox=e.clientX;joy.oy=e.clientY;jel.style.display='block';jel.style.left=(e.clientX-60)+'px';jel.style.top=(e.clientY-60)+'px';jk.style.transform='none'}
  else if(lk.id===null){lk.id=e.pointerId;lk.x=e.clientX;lk.y=e.clientY}
  L.setPointerCapture(e.pointerId)});
 L.addEventListener('pointermove',e=>{
  if(e.pointerId===joy.id){let dx=(e.clientX-joy.ox)/50,dy=(e.clientY-joy.oy)/50;const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}joy.x=dx;joy.y=-dy;jk.style.transform='translate('+dx*40+'px,'+dy*40+'px)'}
  else if(e.pointerId===lk.id){camYaw-=(e.clientX-lk.x)*.006;camPitch=clamp(camPitch+(e.clientY-lk.y)*.004,-.15,.9);lk.x=e.clientX;lk.y=e.clientY;lookT=2.5}});
 const up=e=>{if(e.pointerId===joy.id){joy.id=null;joy.x=joy.y=0;jel.style.display='none'}if(e.pointerId===lk.id)lk.id=null};
 L.addEventListener('pointerup',up);L.addEventListener('pointercancel',up);
}
function bindHold(id,key){const b=$(id);b.addEventListener('pointerdown',e=>{hold[key]=1;b.setPointerCapture(e.pointerId);e.preventDefault()});['pointerup','pointercancel'].forEach(t=>b.addEventListener(t,()=>{hold[key]=0}))}
bindHold('bGas','gas');bindHold('bBrk','brk');bindHold('bRun','run');
$('bAct').addEventListener('pointerdown',e=>{e.preventDefault();act()});
$('bCam').addEventListener('pointerdown',e=>{e.preventDefault();camToggle()});
$('bPause').addEventListener('pointerdown',e=>{e.preventDefault();openPause()});
$('bBuy').addEventListener('pointerdown',e=>{e.preventDefault();buySpot()});
const gpPrev={};
function gpad(){const g=navigator.getGamepads?navigator.getGamepads():[];for(const p of g)if(p)return p;return null}
function readInput(){
 let x=joy.x,y=joy.y,gas=hold.gas,brk=hold.brk,run=hold.run||K.ShiftLeft||K.ShiftRight||K.Space;
 if(K.KeyA||K.ArrowLeft)x-=1;if(K.KeyD||K.ArrowRight)x+=1;if(K.KeyW||K.ArrowUp)y+=1;if(K.KeyS||K.ArrowDown)y-=1;
 const p=gpad();
 if(p){const ax=p.axes[0]||0,ay=-(p.axes[1]||0);if(Math.abs(ax)>.15)x+=ax;if(Math.abs(ay)>.15)y+=ay;
  const rx=p.axes[2]||0,ry=p.axes[3]||0;if(Math.abs(rx)>.2){camYaw-=rx*.04;lookT=2}if(Math.abs(ry)>.2)camPitch=clamp(camPitch+ry*.02,-.15,.9);
  if(p.buttons[7]&&p.buttons[7].pressed)gas=1;if(p.buttons[6]&&p.buttons[6].pressed)brk=1;if(p.buttons[2]&&p.buttons[2].pressed)run=1;
  const edge=(i,fn)=>{const d=p.buttons[i]&&p.buttons[i].pressed;if(d&&!gpPrev[i])fn();gpPrev[i]=d};
  edge(0,act);edge(3,camToggle);edge(9,openPause)}
 x=clamp(x,-1,1);y=clamp(y,-1,1);
 return{x,y,gas,brk,run:!!run};
}
function camToggle(){if(state==='play'&&P.v)camMode=1-camMode}

/* ===== story / missions ===== */
const I=(k,l,ox,oz)=>[LN(k)+ox,LN(l)+oz];
const st_=(arr,t,v)=>arr.map(p=>({p,t,v}));
const CH=[
{k:'c1',start:[35,26],L:[['y','c1a'],['a','c1b'],['y','c1c']],steps:[{p:I(5,4,10,10),t:'visit'}],tf:0,rew:300},
{k:'c2',start:I(5,4,10,10),L:[['y','c2a'],['a','c2b'],['y','c2c']],steps:st_([I(5,3,0,0),I(3,3,0,0),I(3,5,0,0),I(5,5,0,0)],'cp',1),tf:3,rew:500},
{k:'c3',start:I(5,5,10,10),L:[['y','c3a'],['a','c3b']],steps:[{p:I(2,6,10,10),t:'pickup'},{p:I(7,2,10,10),t:'deliver'}],tf:2.6,rew:700},
{k:'c4',start:I(5,4,10,10),L:[['y','c4a'],['a','c4b'],['y','c4c']],route:[I(5,4,0,0),I(5,2,0,0),I(3,2,0,0),I(3,6,0,0),I(6,6,0,0),I(6,4,0,0)],steps:[{p:I(6,4,0,0),t:'follow'}],tf:0,rew:900},
{k:'c5',start:I(6,4,10,10),L:[['y','c5a'],['a','c5b']],rain:1,steps:[{p:I(1,1,10,10),t:'pickup'},{p:I(7,7,10,10),t:'deliver'},{p:I(1,7,10,10),t:'deliver'}],tf:2,rew:1200},
{k:'c6',start:I(1,7,10,10),L:[['y','c6a'],['a','c6b'],['y','c6c']],hunt:1,steps:[{p:I(6,6,10,10),t:'cp',v:1},{p:[35,26],t:'visit'}],tf:1.9,rew:1500},
{k:'c7',start:I(2,2,12,12),L:[['y','c7a'],['a','c7b'],['y','c7c']],steps:st_([I(6,2,0,0),I(6,6,0,0),I(2,6,0,0),I(2,2,0,0),I(4,4,0,0)],'cp',1),tf:1.5,rew:2000},
{k:'c8',start:I(4,4,10,10),L:[['y','c8a'],['a','c8b']],hr:22,hunt:2,steps:[{p:I(7,7,10,10),t:'pickup'},{p:I(7,1,10,10),t:'deliver'},{p:I(1,1,10,10),t:'deliver'},{p:I(1,7,10,10),t:'deliver'}],tf:1.45,rew:2600},
{k:'c9',start:I(4,4,10,10),L:[['y','c9a'],['a','c9b'],['y','c9c']],hunt:3,steps:[{p:I(7,4,10,10),t:'pickup'},{p:I(0,0,10,10),t:'deliver'},{p:I(0,8,10,10),t:'deliver'},{p:I(4,4,10,10),t:'deliver'}],tf:1.35,rew:3500},
{k:'c10',start:I(4,0,10,10),L:[['y','c10a'],['a','c10b'],['y','c10c']],rain:1,hunt:3,steps:st_([I(8,0,0,0),I(8,8,0,0),I(0,8,0,0),I(0,0,0,0),I(4,0,0,0),I(4,4,0,0)],'cp',1),tf:1.25,rew:5000},
{k:'c11',start:I(5,4,10,10),L:[['y','c11a'],['a','c11b'],['y','c11c']],hr:18.3,steps:[{p:[35,26],t:'visit'}],tf:0,rew:1000}];
const END=[['y','e1'],['a','e2'],['y','e3']];
let side=null;
function jobM(){const a=I((Math.random()*9)|0,(Math.random()*9)|0,10,10),b=I((Math.random()*9)|0,(Math.random()*9)|0,10,10);
 return{k:'side',start:a,L:[['-','sidea']],steps:[{p:b,t:'deliver'}],tf:2.2,rew:Math.round(150+Math.hypot(a[0]-b[0],a[1]-b[1])*.4)}}
const curM=()=>G.mi<CH.length?CH[G.mi]:(side||(side=jobM()));
const M={on:false,s:0,t:0,lim:false,lead:null,warn:0,wk:0};let dlgLock=false;
const mTitle=m=>m.k==='side'?tr('side'):tr(m.k+'t');
const spkName=s=>s==='a'?tr('nA'):s==='y'?tr('nY'):'';
function curTarget(){const m=curM();
 if(!M.on)return m.start;
 if(m.route&&M.lead)return M.lead.done?m.route[m.route.length-1]:[M.lead.x,M.lead.z];
 return m.steps[M.s].p}
/* hunters (Iron Crown) */
const hunters=[];
function spawnHunters(n,sp){despawnHunters();for(let i=0;i<n;i++){const a=R(0,2*PI),d=R(80,110),x=clamp(P.x+Math.sin(a)*d,-290,290),z=clamp(P.z+Math.cos(a)*d,-290,290);
 hunters.push({v:mkVeh('sport',0x15151a,x,z,0),x,z,ry:0,s:0,sp:sp+i*1.5,cool:0,turn:1})}}
function despawnHunters(){for(const h of hunters)scene.remove(h.v.g);hunters.length=0}
function updHunters(dt){
 for(const h of hunters){
  const tx=P.v?P.v.x:P.x,tz=P.v?P.v.z:P.z,dx=tx-h.x,dz=tz-h.z,d=Math.hypot(dx,dz);
  h.ry+=angd(Math.atan2(dx,dz),h.ry)*Math.min(1,dt*2.2);
  h.s+=((d>5?h.sp:0)-h.s)*Math.min(1,dt*1.2);h.cool-=dt;
  const hx=Math.sin(h.ry),hz=Math.cos(h.ry);h.x+=hx*h.s*dt;h.z+=hz*h.s*dt;
  let hit=0;
  for(const o of [1.3,-1.3]){const px=h.x+hx*o,pz=h.z+hz*o;pushOut(px,pz,1.1);if(HIT>0){h.x+=HX-px;h.z+=HZ-pz;hit=1}}
  if(hit){h.s*=.9;h.ry+=h.turn*dt*1.5}else if(Math.random()<.01)h.turn=Math.random()<.5?-1:1;
  if(d<3.3&&h.cool<=0){h.cool=1;h.s*=.3;if(P.v){crash(P.v,10);P.v.s*=.6}else{P.hp-=12;shake=.3;sfx('crash')}}
  if(d>150){const a=R(0,2*PI);h.x=clamp(tx+Math.sin(a)*90,-290,290);h.z=clamp(tz+Math.cos(a)*90,-290,290)}
  h.v.g.position.set(h.x,0,h.z);h.v.g.rotation.y=h.ry;
 }
}
/* lead car (Yassine) */
function spawnLead(route){despawnLead();const r0=route[0];M.lead={x:r0[0],z:r0[1],ry:0,wp:1,done:false,route,v:mkVeh('sedan',0xf2f2f2,r0[0],r0[1],0)}}
function despawnLead(){if(M.lead){scene.remove(M.lead.v.g);M.lead=null}}
function updLead(dt){
 const L=M.lead;if(!L||!M.on)return;
 if(!L.done){
  const t=L.route[L.wp],dx=t[0]-L.x,dz=t[1]-L.z,d=Math.hypot(dx,dz),pd=Math.hypot((P.v?P.v.x:P.x)-L.x,(P.v?P.v.z:P.z)-L.z);
  const sp=pd>45?3:pd>28?9:14;
  L.ry+=angd(Math.atan2(dx,dz),L.ry)*Math.min(1,dt*4);
  L.x+=Math.sin(L.ry)*sp*dt;L.z+=Math.cos(L.ry)*sp*dt;
  if(d<4){L.wp++;if(L.wp>=L.route.length)L.done=true}
 }
 L.v.g.position.set(L.x,0,L.z);L.v.g.rotation.y=L.ry;
}
function clearM(){despawnHunters();despawnLead()}
function startM(m){
 M.on=true;M.s=0;M.warn=0;M.wk=0;
 if(m.hr!=null)G.hr=m.hr;if(m.rain){wState=1;wT=150}
 const pts=[[P.v?P.v.x:P.x,P.v?P.v.z:P.z]].concat(m.route?[]:m.steps.map(s=>s.p));let dist=0;
 for(let i=1;i<pts.length;i++)dist+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
 M.lim=!!m.tf&&!m.route;M.t=M.lim?Math.ceil(dist*1.25/20*m.tf+15):0;
 if(m.hunt){spawnHunters(m.hunt,20+G.mi*1.2);toast(tr('hunt'),2500)}
 if(m.route)spawnLead(m.route);
}
function failM(){M.on=false;clearM();toast(tr('fail'),3000);sfx('fail')}
function finishM(m){
 M.on=false;clearM();G.money+=m.rew;toast(tr('done')+' +$'+m.rew,3500);sfx('win');dlgLock=true;
 if(G.mi<CH.length){const last=G.mi===CH.length-1;G.mi++;save();if(last)setTimeout(()=>{if(state==='play')openDlg(END,'',showEnd,false)},1800)}
 else{side=jobM();save()}
}
function tickMission(dt){
 const m=curM(),px=P.v?P.v.x:P.x,pz=P.v?P.v.z:P.z;
 if(!M.on){
  const d=Math.hypot(px-m.start[0],pz-m.start[1]);
  if(d<4.5&&!dlgLock){dlgLock=true;openDlg(m.L,mTitle(m),()=>startM(m),true)}
  if(d>9)dlgLock=false;return;
 }
 if(M.lim){M.t-=dt;if(M.t<=0){failM();return}}
 if(m.route){
  const L=M.lead;if(!L)return;const d=Math.hypot(px-L.x,pz-L.z);
  if(d>70){M.warn+=dt;const k=(M.warn*2)|0;if(k!==M.wk){M.wk=k;toast(tr('lost'),600)}if(M.warn>8){failM();return}}else M.warn=0;
  if(L.done&&d<22)finishM(m);
  return;
 }
 const st=m.steps[M.s],d=Math.hypot(px-st.p[0],pz-st.p[1]);
 if(d<(P.v?8:6)){
  if(st.v&&!P.v)toast(tr('needveh'),1500);
  else{M.s++;sfx('coin');if(M.s>=m.steps.length)finishM(m)}
 }
}
let dlgL=null,dlgI=0,dlgDone=null,dlgAcc=false;
function showDlgLine(){const l=dlgL[dlgI],last=dlgI===dlgL.length-1;
 $('dlgS').textContent=spkName(l[0]);$('dlgD').textContent=tr(l[1]);
 $('dOk').textContent=tr(last&&dlgAcc?'accept':'next');$('dNo').style.display=last&&dlgAcc?'':'none'}
function openDlg(lines,title,onDone,acc){dlgL=lines;dlgI=0;dlgDone=onDone;dlgAcc=!!acc;state='paused';$('dlgT').textContent=title||'';showDlgLine();showScr('dlg')}
$('dOk').onclick=()=>{if(dlgI<dlgL.length-1){dlgI++;showDlgLine()}else{hideMenu();state='play';const f=dlgDone;dlgL=null;if(f)f()}};
$('dNo').onclick=()=>{hideMenu();state='play';dlgL=null};
function showEnd(){state='paused';F.g.visible=false;showScr('end')}
$('bFree').onclick=()=>{hideMenu();state='play'};
$('bEndMenu').onclick=()=>$('pQuit').onclick();

/* ===== shop / spots ===== */
function nearSpot(){if(P.v)return null;for(const s of SPOTS)if(Math.hypot(P.x-s.x,P.z-s.z)<4)return s;return null}
function buySpot(){
 const s=nearSpot();if(!s||state!=='play')return;
 if(s.k==='house'){
  if(!G.house){if(G.money<3000){toast(tr('noMoney'),1500);return}G.money-=3000;G.house=1;sfx('coin')}
  P.hp=100;toast(save()?tr('saved'):tr('saveFail'),1500);
 }else if(s.k==='dealer'&&!G.sport){
  if(G.money<4500){toast(tr('noMoney'),1500);return}G.money-=4500;G.sport=1;resetVeh();sfx('coin');save();
 }
}
function spend(n){if(G.money<n){toast(tr('noMoney'),1500);return false}G.money-=n;sfx('coin');return true}
const EP=[800,1600,2800];
function buildShop(){
 $('shopMoney').textContent='$'+G.money;const L=$('shopList');L.innerHTML='';
 const add=(txt,fn,dis)=>{const b=document.createElement('button');b.className='btn';b.textContent=txt;b.disabled=!!dis;b.onclick=()=>{fn();buildShop()};L.appendChild(b)};
 add(tr('eng')+' '+(G.eng<3?(G.eng+1)+'/3  $'+EP[G.eng]:tr('max')),()=>{if(spend(EP[G.eng]))G.eng++},G.eng>=3);
 const v=P.v,rp=v?Math.ceil((100-v.hp)*6):0;
 add(tr('repair')+(v&&rp?'  $'+rp:''),()=>{if(spend(rp))v.hp=100},!v||rp===0);
 add(tr('heal')+'  $60',()=>{if(spend(60))P.hp=100},P.hp>=100);
 const row=document.createElement('div');row.className='row';const lb=document.createElement('div');lb.textContent=tr('paint')+'  $120';L.appendChild(lb);
 CC.forEach(c=>{const b=document.createElement('button');b.className='sw';b.style.background='#'+c.toString(16).padStart(6,'0');b.onclick=()=>{if(!v){toast(tr('noveh'),1500);return}if(spend(120)){v.mat.color.setHex(c);buildShop()}};row.appendChild(b)});L.appendChild(row);
}

/* ===== UI ===== */
let tT=0;
function toast(s,ms,big){const t=$('toast');t.textContent=s;t.className='on'+(big?' big':'');clearTimeout(tT);tT=setTimeout(()=>{t.className=''},ms||2000)}
function showScr(id){document.querySelectorAll('.scr').forEach(e=>e.classList.remove('on'));$('s-'+id).classList.add('on');$('menu').classList.remove('hide')}
function hideMenu(){$('menu').classList.add('hide')}
function applyLang(){
 document.querySelectorAll('[data-t]').forEach(e=>{e.textContent=tr(e.dataset.t)});
 $('menu').dir=lang==='ar'?'rtl':'ltr';$('bSnd').textContent=tr('snd')+': '+tr(snd?'on':'off');
 document.querySelectorAll('[data-l]').forEach(b=>b.classList.toggle('sel',b.dataset.l===lang));
 document.querySelectorAll('[data-q]').forEach(b=>b.classList.toggle('sel',+b.dataset.q===Q));
 $('bCont').disabled=!hasSave();
}
function saveSet(){try{localStorage.setItem('ac_set',JSON.stringify({l:lang,q:Q,s:snd}))}catch(e){}}
document.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{lang=b.dataset.l;saveSet();applyLang()});
document.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{Q=+b.dataset.q;saveSet();applyQ();applyLang()});
$('bSnd').onclick=()=>{snd=!snd;saveSet();applyLang();if(AC&&!snd)engG.gain.value=0};
const sw=(id,list,key)=>{const el=$(id);list.forEach((c,i)=>{const b=document.createElement('button');b.className='sw';b.style.background='#'+c.toString(16).padStart(6,'0');b.onclick=()=>{G[key]=i;setLook();el.querySelectorAll('.sw').forEach((x,j)=>x.classList.toggle('sel',j===i))};el.appendChild(b)})};
sw('swShirt',SH,'shirt');sw('swSkin',SK,'skin');
function markSw(){['swShirt','swSkin'].forEach((id,n)=>$(id).querySelectorAll('.sw').forEach((x,j)=>x.classList.toggle('sel',j===(n?G.skin:G.shirt))))}
$('bNew').onclick=()=>{G=newG();setLook();markSw();menuCam='char';showScr('char');sfx('click')};
$('bCharBack').onclick=()=>{menuCam='city';showScr('main')};
$('bStart').onclick=()=>startPlay(true);
$('bCont').onclick=()=>{try{G=Object.assign(newG(),JSON.parse(localStorage.getItem(SK_)))}catch(e){G=newG()}startPlay(false)};
$('bSet').onclick=()=>{scrFrom='main';showScr('set')};
$('pSet').onclick=()=>{scrFrom='pause';showScr('set')};
$('bSetBack').onclick=()=>showScr(scrFrom);
$('pRes').onclick=resume;
$('pShop').onclick=()=>{buildShop();showScr('shop')};
$('shopBack').onclick=()=>showScr('pause');
$('pSave').onclick=()=>toast(save()?tr('saved'):tr('saveFail'),1500);
$('pQuit').onclick=()=>{save();clearM();F.g.visible=false;state='menu';menuCam='city';$('hud').classList.add('hide');P.v=null;H.g.visible=true;M.on=false;applyLang();showScr('main')};
function openPause(){if(state!=='play'||P.dead>0)return;state='paused';showScr('pause')}
function resume(){hideMenu();state='play'}
window.onBack=()=>{
 if(state==='play')openPause();
 else if(state==='paused'){const on=document.querySelector('.scr.on').id;if(on==='s-pause'||on==='s-dlg')resume();else showScr(on==='s-set'?scrFrom:'pause')}
 else if(document.querySelector('.scr.on').id!=='s-main'){menuCam='city';showScr(document.querySelector('.scr.on').id==='s-set'?'main':'main')}
};
window.onHide=()=>{if(state==='play'){save();openPause()}};
function startPlay(isNew){
 hideMenu();$('hud').classList.remove('hide');initAudio();resetVeh();M.on=false;dlgLock=true;
 P.x=G.x;P.z=G.z;P.hp=isNew?100:G.hp;P.v=null;P.dead=0;H.g.visible=true;P.r=0;camYaw=0;camPitch=.3;camMode=0;
 pushOut(P.x,P.z,.5);P.x=HX;P.z=HZ;setLook();state='play';
 fr.x=P.x+1.6;fr.z=P.z+1.6;clearM();
 if(isNew){save();toast(tr('hint'),7000);const m=curM();dlgLock=true;openDlg(m.L,mTitle(m),()=>startM(m),true)}
}
function act(){
 if(state!=='play'||P.dead>0)return;
 if(P.v){const v=P.v;if(Math.abs(v.s)>8)return;
  const lx=Math.cos(v.ry),lz=-Math.sin(v.ry);pushOut(v.x+lx*2.3,v.z+lz*2.3,.45);P.x=HX;P.z=HZ;P.v=null;H.g.visible=true;sfx('click')}
 else{let b=null,bd=5;for(const v of vehicles){const d=Math.hypot(v.x-P.x,v.z-P.z);if(d<bd){bd=d;b=v}}
  if(b){P.v=b;H.g.visible=b.type==='bike';camMode=0;sfx('click')}}
}

/* ===== quality ===== */
function applyQ(){
 const dpr=Math.min(window.devicePixelRatio||1,2),pr=[Math.min(dpr,1)*.75,Math.min(dpr,1.5),dpr][Q];
 renderer.setPixelRatio(pr);renderer.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;
 cam.far=[200,300,420][Q];cam.updateProjectionMatrix();stars.scale.setScalar(cam.far*.9/400);
 renderer.shadowMap.enabled=Q===2;sun.castShadow=Q===2;
 scene.traverse(o=>{const m=o.material;if(m)(Array.isArray(m)?m:[m]).forEach(x=>{x.needsUpdate=true})});
 const np=[14,28,44][Q],nc=[6,12,18][Q];peds.forEach((a,i)=>{a.m.visible=i<np});cars.forEach((a,i)=>{a.m.visible=i<nc});
}
addEventListener('resize',applyQ);

/* ===== environment ===== */
let wState=0,wT=60,rainAmt=0,fogD=.0035;
const cDay=new THREE.Color(0x87b8e8),cNight=new THREE.Color(0x050a1a),cDusk=new THREE.Color(0xd98a5a),cGray=new THREE.Color(0x8d98a6),sky=new THREE.Color(),cSunD=new THREE.Color(0xfff1d6),cSunN=new THREE.Color(0x6688cc);
function envUpdate(dt){
 G.hr=(G.hr+dt*.05)%24;
 wT-=dt;if(wT<=0){wT=R(60,120);const r=Math.random();wState=r<.5?0:r<.8?1:2}
 const wg=wState===1?1:0;rainAmt+=(wg-rainAmt)*Math.min(1,dt*.5);
 const h=Math.sin((G.hr-6)/24*2*PI),day=clamp(h*2.5+.5,0,1),dusk=Math.max(0,1-Math.abs(h)*5),dim=1-rainAmt*.35-(wState===2?.2:0);
 sky.copy(cNight).lerp(cDay,day).lerp(cDusk,dusk*.6).lerp(cGray,rainAmt*.5+(wState===2?.5:0));
 scene.background.copy(sky);scene.fog.color.copy(sky);
 const fd=wState===2?.018:wState===1?.009:.0035;fogD+=(fd-fogD)*Math.min(1,dt*.4);scene.fog.density=fogD;
 hemi.intensity=(.28+.8*day)*dim;sun.intensity=(.12+.9*day)*dim;sun.color.copy(cSunN).lerp(cSunD,day);
 matW.emissiveIntensity=(1-day)*.9;matLamp.color.setHex(day<.4?0xffe6a0:0x888888);
 stars.material.opacity=(1-day)*.9*(1-rainAmt);
 const e=(G.hr-6)/12*PI,sy=Math.max(.25,Math.abs(Math.sin(e)));
 sun.position.set(cam.position.x+Math.cos(e)*90,sy*110,cam.position.z+40);sun.target.position.set(cam.position.x,0,cam.position.z);
 stars.position.copy(cam.position);
 rain.visible=rainAmt>.05;rain.material.opacity=.5*rainAmt;
 if(rain.visible){
  for(let i=0;i<RN;i++){const d=rdrops[i];d[1]-=dt*35;if(d[1]<0)d[1]+=25;const o=i*6;rpos[o]=d[0];rpos[o+1]=d[1];rpos[o+2]=d[2];rpos[o+3]=d[0]-.15;rpos[o+4]=d[1]+.9;rpos[o+5]=d[2]}
  rainG.attributes.position.needsUpdate=true;rain.position.set(cam.position.x,0,cam.position.z)}
 if(AC&&rainGn)rainGn.gain.value=snd?.05*rainAmt:0;
}

/* ===== main update ===== */
let T=0,hudT=0,saveT=0;
function updateWorld(dt){
 T+=dt;
 for(const a of cars)if(a.m.visible)updAgent(a,dt,T);
 for(const a of peds)if(a.m.visible){
  updAgent(a,dt,T);
  for(const v of vehicles){if(Math.abs(v.s)>3&&a.down<=0&&Math.hypot(v.x-a.x,v.z-a.z)<v.S.cr){a.down=4;if(P.v===v)sfx('crash')}}
 }
 for(const v of vehicles)if(v!==P.v)stepVeh(v,dt,null,0,false);
}
function footUpdate(dt,In){
 const mag=Math.min(1,Math.hypot(In.x,In.y));let sp=0;
 if(mag>.1){
  const fx=Math.sin(camYaw),fz=Math.cos(camYaw);
  let dx=fx*In.y-Math.cos(camYaw)*In.x,dz=fz*In.y+Math.sin(camYaw)*In.x;const l=Math.hypot(dx,dz);dx/=l;dz/=l;
  sp=(In.run?8:4.6)*mag;P.r+=angd(Math.atan2(dx,dz),P.r)*Math.min(1,dt*12);P.x+=dx*sp*dt;P.z+=dz*sp*dt;
 }
 pushOut(P.x,P.z,.45);P.x=HX;P.z=HZ;
 for(const v of vehicles){const dx=P.x-v.x,dz=P.z-v.z,d=Math.hypot(dx,dz),r=v.S.cr*.8;
  if(d<r&&d>.01){P.x=v.x+dx/d*r;P.z=v.z+dz/d*r;if(Math.abs(v.s)>6&&P.cd<=0){P.hp-=Math.abs(v.s)*1.5;P.cd=1;shake=.3;sfx('crash')}}}
 P.cd-=dt;P.x=clamp(P.x,-296,296);P.z=clamp(P.z,-296,296);
 P.a+=sp*dt*1.6;const sw_=Math.sin(P.a*3.2)*.8*(sp>0?1:0);
 H.lL.rotation.x=sw_;H.lR.rotation.x=-sw_;H.aL.rotation.x=-sw_;H.aR.rotation.x=sw_;
 H.g.position.set(P.x,0,P.z);H.g.rotation.y=P.r;
}
function respawn(){
 const h=G.house;G.money-=Math.min(200,Math.floor(G.money*.1));P.hp=100;P.v=null;P.dead=0;H.g.visible=true;
 P.x=h?20:35;P.z=h?46:18;M.on=false;clearM();toast('',1);
}

function updFriend(dt){
 const show=G.mi<CH.length&&!P.v&&!M.lead&&P.dead<=0;
 if(F.g.visible!==show){F.g.visible=show;if(show){fr.x=P.x+1.6;fr.z=P.z+1.6}}
 if(!show)return;
 const tx=P.x-Math.sin(P.r)*2.2+Math.cos(P.r)*1.8,tz=P.z-Math.cos(P.r)*2.2-Math.sin(P.r)*1.8;
 let dx=tx-fr.x,dz=tz-fr.z,d=Math.hypot(dx,dz),sp=0;
 if(d>40){fr.x=tx;fr.z=tz;d=0}
 if(d>.9){sp=Math.min(8.5,d*2.2);fr.x+=dx/d*sp*dt;fr.z+=dz/d*sp*dt;fr.r+=angd(Math.atan2(dx,dz),fr.r)*Math.min(1,dt*10)}
 else fr.r+=angd(Math.atan2(P.x-fr.x,P.z-fr.z),fr.r)*Math.min(1,dt*4);
 pushOut(fr.x,fr.z,.45);fr.x=HX;fr.z=HZ;
 fr.a+=sp*dt*1.6;const w=Math.sin(fr.a*3.2)*.8*(sp>0?1:0);
 F.lL.rotation.x=w;F.lR.rotation.x=-w;F.aL.rotation.x=-w;F.aR.rotation.x=w;
 F.g.position.set(fr.x,0,fr.z);F.g.rotation.y=fr.r;
}
function update(dt){
 const In=readInput();
 if(P.dead>0){P.dead-=dt;if(P.dead<=0)respawn()}
 else if(P.v){
  const v=P.v,t=In.gas?1:In.brk?-1:In.y;
  stepVeh(v,dt,t,In.x,In.run);P.x=v.x;P.z=v.z;
  H.g.visible=v.type==='bike';
  if(v.type==='bike'){H.g.position.set(v.x-Math.sin(v.ry)*.3,.25,v.z-Math.cos(v.ry)*.3);H.g.rotation.y=v.ry;H.g.rotation.z=v.lean;H.lL.rotation.x=H.lR.rotation.x=-1;H.aL.rotation.x=H.aR.rotation.x=-.9}
  if(AC&&engG){const mx=v.S.max;eng.frequency.setTargetAtTime((v.type==='bike'?60:38)+Math.abs(v.s)/mx*(v.type==='bike'?170:120),AC.currentTime,.08);engG.gain.setTargetAtTime(snd?.03+Math.abs(t)*.03+Math.abs(v.s)/mx*.03:0,AC.currentTime,.1)}
 }else{footUpdate(dt,In);if(AC&&engG)engG.gain.setTargetAtTime(0,AC.currentTime,.1);H.g.rotation.z=0}
 if(P.hp<=0&&P.dead<=0){P.dead=3;toast(tr('wasted'),3000,true);if(M.on){M.on=false;clearM()}sfx('fail')}
 updateWorld(dt);updHunters(dt);updLead(dt);updFriend(dt);
 if(P.dead<=0)tickMission(dt);
 music(dt);
 saveT+=dt;if(saveT>25){saveT=0;save()}
 // shop spots
 const sp=nearSpot(),bb=$('bBuy');
 if(sp&&state==='play'){bb.classList.remove('hide');
  bb.textContent=sp.k==='house'?(G.house?tr('rest'):tr('buyHouse')+' $3000'):(G.sport?tr('owned'):tr('buyCar')+' $4500');bb.disabled=sp.k==='dealer'&&!!G.sport}
 else bb.classList.add('hide');
 hudUpdate(dt);
}
function hudUpdate(dt){
 const v=P.v;
 $('bAct').textContent=v?'🚪':'🚗';$('bGas').classList.toggle('hide',!v);$('bBrk').classList.toggle('hide',!v);
 $('vbar').style.display=v?'block':'none';$('bCam').style.display=v?'block':'none';
 hudT-=dt;
 if(hudT<=0){hudT=.15;
  $('money').textContent='$'+G.money;$('hp').style.width=clamp(P.hp,0,100)+'%';if(v)$('vhp').style.width=v.hp+'%';
  $('spd').textContent=v?Math.round(Math.abs(v.s)*3.6)+' km/h':'';
  const m=curM();let s='';
  if(M.on){const st=m.steps[M.s];s=mTitle(m)+' ('+(M.s+1)+'/'+m.steps.length+'): '+tr(st.t)+(st.v&&!v?' — '+tr('needveh'):'')+(M.lim?'  ⏱ '+Math.max(0,Math.ceil(M.t))+'s':'')}
  else s=mTitle(m);
  $('mis').textContent=s;
  const tg=curTarget(),px=v?v.x:P.x,pz=v?v.z:P.z,dx=tg[0]-px,dz=tg[1]-pz;
  $('arr').style.transform='rotate('+(-(Math.atan2(dx,dz)-camYaw)*180/PI)+'deg)';$('dst').textContent=Math.round(Math.hypot(dx,dz))+' m';
  mkM.position.set(tg[0],0,tg[1]);
 }
 // minimap
 const c=$('mm').getContext('2d'),px=(v?v.x:P.x),pz=(v?v.z:P.z),sc=v?.7:1.2,tg=curTarget();
 c.fillStyle='#000';c.fillRect(0,0,120,120);c.save();c.translate(60,60);c.rotate(-camYaw);c.scale(sc,sc);c.translate(-(px+320),-(320-pz));c.drawImage(mapC,0,0);
 c.fillStyle='#ffd84a';c.beginPath();c.arc(tg[0]+320,320-tg[1],6,0,7);c.fill();
 c.fillStyle='#4db8ff';c.beginPath();c.arc(20+320,320-50,4,0,7);c.fill();c.fillStyle='#ff8a2e';c.beginPath();c.arc(50+320,320-50,4,0,7);c.fill();
 c.restore();c.fillStyle='#fff';c.beginPath();c.moveTo(60,50);c.lineTo(67,68);c.lineTo(60,64);c.lineTo(53,68);c.fill();
}
function updCam(dt){
 let tx,ty,tz,dist,hg=.9;
 const v=P.v;
 if(v){
  if(camMode===1){const hx=Math.sin(v.ry),hz=Math.cos(v.ry);cam.position.set(v.x+hx*.6,v.type==='bike'?1.6:1.35,v.z+hz*.6);cam.lookAt(v.x+hx*20,1.2,v.z+hz*20);return}
  tx=v.x;ty=1;tz=v.z;dist=v.type==='bike'?6:v.type==='truck'?11:8.5;hg=1.7;
  if(lookT<=0)camYaw+=angd(v.ry,camYaw)*Math.min(1,dt*3.5);
 }else{tx=P.x;ty=1.2;tz=P.z;dist=5.5}
 lookT-=dt;
 const cp=Math.cos(camPitch),sp=Math.sin(camPitch);
 let cx=tx-Math.sin(camYaw)*cp*dist,cz=tz-Math.cos(camYaw)*cp*dist;
 pushOut(cx,cz,.8);cx=HX;cz=HZ;
 shake=Math.max(0,shake-dt);
 cam.position.set(cx+(Math.random()-.5)*shake,Math.max(.7,ty+hg+sp*dist),cz+(Math.random()-.5)*shake);
 cam.lookAt(tx,ty+.8,tz);
 const f=v?60+Math.min(15,Math.abs(v.s)*.4):60;if(Math.abs(cam.fov-f)>.3){cam.fov+=(f-cam.fov)*.1;cam.updateProjectionMatrix()}
}
let last=0,orb=0;
function frame(now){
 requestAnimationFrame(frame);
 const dt=Math.min(.05,(now-last)/1000||0.016);last=now;
 if(state==='play'){update(dt);updCam(dt)}
 else if(state==='menu'){
  orb+=dt*.12;updateWorld(dt);F.g.visible=false;
  if(menuCam==='char'){H.g.position.set(35,0,18);H.g.rotation.y=orb*3;cam.position.set(35+Math.sin(.3)*4.5,1.6,18+Math.cos(.3)*4.5);cam.lookAt(35,1.1,18)}
  else{cam.position.set(35+Math.cos(orb)*75,22,35+Math.sin(orb)*75);cam.lookAt(35,6,35);H.g.position.set(35,0,18)}
 }
 if(state!=='paused'||true)envUpdate(state==='paused'?0:dt);
 renderer.render(scene,cam);
}
applyQ();applyLang();
setTimeout(()=>{if(state==='menu'){applyLang();showScr('main')}},1800);
requestAnimationFrame(frame);
