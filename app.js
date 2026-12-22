(()=>{'use strict';
const $=s=>document.querySelector(s),R=Math.PI/180,sin=x=>Math.sin(x*R),cos=x=>Math.cos(x*R),at=(y,x)=>Math.atan2(y,x)/R,n360=x=>((x%360)+360)%360;
const ST=SKY.st,LN=SKY.ln;

/* ---------- положение светил (формулы П. Шлитера, точность около градуса) ---------- */
const dn=t=>t/864e5+2440587.5-2451543.5;
const kep=(M,e)=>{let E=M+e/R*sin(M)*(1+e*cos(M));for(let i=0;i<6;i++)E-=(E-e/R*sin(E)-M)/(1-e*cos(E));return E};
const EL={mer:d=>[48.3313+3.24587e-5*d,7.0047+5e-8*d,29.1241+1.01444e-5*d,.387098,.205635+5.59e-10*d,168.6562+4.0923344368*d],
ven:d=>[76.6799+2.4659e-5*d,3.3946+2.75e-8*d,54.891+1.38374e-5*d,.72333,.006773-1.302e-9*d,48.0052+1.6021302244*d],
mar:d=>[49.5574+2.11081e-5*d,1.8497-1.78e-8*d,286.5016+2.92961e-5*d,1.523688,.093405+2.516e-9*d,18.6021+.5240207766*d],
jup:d=>[100.4542+2.76854e-5*d,1.303-1.557e-7*d,273.8777+1.64505e-5*d,5.20256,.048498+4.469e-9*d,19.895+.0830853001*d],
sat:d=>[113.6634+2.3898e-5*d,2.4886-1.081e-7*d,339.3939+2.97661e-5*d,9.55475,.055546-9.499e-9*d,316.967+.0334442282*d]};
function helio([N,i,w,a,e,M]){const E=kep(n360(M),e),x=a*(cos(E)-e),y=a*Math.sqrt(1-e*e)*sin(E),v=at(y,x),r=Math.hypot(x,y),u=v+w;
 return[r*(cos(N)*cos(u)-sin(N)*sin(u)*cos(i)),r*(sin(N)*cos(u)+cos(N)*sin(u)*cos(i)),r*sin(u)*sin(i)]}
function sun(d){const w=282.9404+4.70935e-5*d,e=.016709-1.151e-9*d,M=n360(356.047+.9856002585*d),E=kep(M,e),x=cos(E)-e,y=Math.sqrt(1-e*e)*sin(E),r=Math.hypot(x,y),l=n360(at(y,x)+w);return{l,r,M,x:r*cos(l),y:r*sin(l)}}
const eq=(x,y,z,d)=>{const o=23.4393-3.563e-7*d,Y=y*cos(o)-z*sin(o),Z=y*sin(o)+z*cos(o);return[n360(at(Y,x)),at(Z,Math.hypot(x,Y))]};
function body(k,d){const s=sun(d);if(k==='sun')return eq(s.x,s.y,0,d);
 if(k==='moon'){const N=125.1228-.0529538083*d,w=318.0634+.1643573223*d,M=n360(115.3654+13.0649929509*d),h=helio([N,5.1454,w,60.2666,.0549,M]);
  let l=at(h[1],h[0]),b=at(h[2],Math.hypot(h[0],h[1]));const Ls=s.l,Lm=N+w+M,D=Lm-Ls,F=Lm-N;
  l+=-1.274*sin(M-2*D)+.658*sin(2*D)-.186*sin(s.M)-.059*sin(2*M-2*D)-.057*sin(M-2*D+s.M)+.053*sin(M+2*D)+.046*sin(2*D-s.M)+.041*sin(M-s.M)-.035*sin(D)-.031*sin(M+s.M);
  b+=-.173*sin(F-2*D)-.055*sin(M-F-2*D)-.046*sin(M+F-2*D)+.033*sin(F+2*D)+.017*sin(2*M+F);
  const q=eq(cos(l)*cos(b),sin(l)*cos(b),sin(b),d);q.el=n360(l-Ls);return q}
 const h=helio(EL[k](d));return eq(h[0]+s.x,h[1]+s.y,h[2],d)}
const lst=(t,lon)=>n360(280.46061837+360.98564736629*(t/864e5+2440587.5-2451545)+lon);
const aa=(ra,de,L,la)=>{const H=L-ra,a=Math.asin(Math.max(-1,Math.min(1,sin(la)*sin(de)+cos(la)*cos(de)*cos(H))))/R;return[a,n360(at(-cos(de)*sin(H),sin(de)*cos(la)-cos(de)*cos(H)*sin(la)))]};
window.__sky={body,aa,lst,dn};

/* ---------- города и карта ---------- */
const CT=[['Москва',55.75,37.62,3],['Санкт-Петербург',59.94,30.31,3],['Казань',55.79,49.12,3],['Екатеринбург',56.84,60.6,5],['Новосибирск',55.03,82.92,7],['Краснодар',45.04,38.98,3],['Владивосток',43.12,131.89,10]];
const NM=[['Сириус',101.29,-16.72],['Арктур',213.92,19.18],['Вега',279.23,38.78],['Капелла',79.17,46],['Ригель',78.63,-8.2],['Процион',114.83,5.22],['Бетельгейзе',88.79,7.41],['Альтаир',297.7,8.87],['Альдебаран',68.98,16.51],['Спика',201.3,-11.16],['Поллукс',116.33,28.03],['Денеб',310.36,45.28],['Регул',152.09,11.97],['Полярная',37.95,89.26]];
const PL=[['moon','Луна','#fff3d2',11],['ven','Венера','#fff7dc',5.5],['jup','Юпитер','#ffe2b0',5],['mar','Марс','#ff9a6b',4],['sat','Сатурн','#f0d9a0',3.6]];
const CN={UMa:['Большая Медведица',165,55],Cas:['Кассиопея',14,60],Ori:['Орион',84,3],Cyg:['Лебедь',306,41],Leo:['Лев',157,18],Per:['Персей',52,45],Boo:['Волопас',220,32],Peg:['Пегас',350,20],Gem:['Близнецы',108,25],Tau:['Телец',62,20],UMi:['Малая Медведица',235,75],Lyr:['Лира',284,36]};
const col=b=>b<0?'#bcd0ff':b<3?'#dfe8ff':b<7?'#fffaf0':b<11?'#ffe9c4':'#ffcf9c';
const city=$('#city');CT.forEach((c,i)=>city.add(new Option(c[0],i)));
const shift=$('#shift'),two=n=>String(n).padStart(2,'0'),loc=(t,z)=>new Date(t+z*36e5),hm=(t,z)=>{const d=loc(t,z);return two(d.getUTCHours())+':'+two(d.getUTCMinutes())};
const now=()=>Date.now();
const DIR=['на севере','на северо-востоке','на востоке','на юго-востоке','на юге','на юго-западе','на западе','на северо-западе'];
const where=(a,z)=>a>68?'почти над головой':(a<14?'у самого горизонта ':a<34?'невысоко ':'высоко ')+DIR[Math.round(z/45)%8];
function dome(){const cv=$('#dome'),S=cv.width=cv.height=Math.min(1400,Math.round(cv.clientWidth*Math.min(2,devicePixelRatio||1)))||800,g=cv.getContext('2d'),c=S/2,r=S*.455,[nm,la,lo,z]=CT[city.value|0],t=now()+shift.value*6e4,d=dn(t),L=lst(t,lo),k=S/800,q0=Math.max(k,.86*S/(cv.clientWidth||S));
 const P=(ra,de)=>{const[a,h]=aa(ra,de,L,la);const f=Math.tan((90-a)/2*R);return[c-r*f*sin(h),c-r*f*cos(h),a,h]};
 const sa=aa(...body('sun',d),L,la)[0],day=Math.max(0,Math.min(1,(sa+14)/16));
 const mix=(a,b)=>`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*day))})`;
 const gr=g.createRadialGradient(c,c,0,c,c,r);gr.addColorStop(0,mix([5,10,20],[52,86,128]));gr.addColorStop(.7,mix([9,19,33],[82,120,158]));gr.addColorStop(1,mix([30,49,68],[160,178,190]));
 g.clearRect(0,0,S,S);g.save();g.beginPath();g.arc(c,c,r,0,7);g.fillStyle=gr;g.fill();g.clip();
 g.lineWidth=1.1*k;for(const[id,ls]of LN){g.strokeStyle=CN[id]?'#7fa3c8b0':'#5b7a9a55';for(const l of ls){g.beginPath();let on=0;for(let i=0;i<l.length;i+=2){const p=P(l[i],l[i+1]);if(p[2]<-12){on=0;continue}on?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);on=1}g.stroke()}}
 g.globalAlpha=1-day*.75;for(let i=0;i<ST.length;i+=4){const p=P(ST[i]/10,ST[i+1]/10);if(p[2]<0)continue;const m=ST[i+2]/10;g.fillStyle=col(ST[i+3]);g.beginPath();g.arc(p[0],p[1],Math.max(.45,(5.6-m)*.62)*k,0,7);g.fill()}
 g.globalAlpha=1;g.textAlign='center';const busy=[];
 const put=(s,x,y,f,co)=>{g.font=f;const w=g.measureText(s).width/2+4*k,h=11*q0;if(busy.some(b=>Math.abs(b[0]-x)<b[2]+w&&Math.abs(b[1]-y)<b[3]+h))return;if(Math.hypot(x-c,y-c)>r-w*.8)return;busy.push([x,y,w,h]);g.fillStyle=co;g.fillText(s,x,y+4*k)};
 const seen=[];
 for(const[id,n,co,q]of PL){const e=body(id,d),p=P(e[0],e[1]);if(p[2]<0)continue;seen.push([id==='moon'?-12:-3,n,p[2],p[3]]);g.fillStyle=co;g.shadowColor=co;g.shadowBlur=16*k;g.beginPath();g.arc(p[0],p[1],q*k,0,7);g.fill();g.shadowBlur=0;put(n,p[0],p[1]-20*q0,`500 ${15*q0}px Onest`,co)}
 for(const[n,ra,de]of NM){const p=P(ra,de);if(p[2]<4)continue;seen.push([0,n,p[2],p[3]]);put(n,p[0],p[1]+16*q0,`400 ${13*q0}px Onest`,'#ece7db')}
 for(const id in CN){const[n,ra,de]=CN[id],p=P(ra,de);if(p[2]>12)put(n,p[0],p[1],`400 ${16*q0}px Oranienbaum`,'#9dbbd9')}
 g.restore();g.lineWidth=1.5*k;g.strokeStyle='#5b7a9a';g.beginPath();g.arc(c,c,r,0,7);g.stroke();
 g.font=`400 ${23*k}px Oranienbaum`;g.fillStyle='#f0c668';g.textBaseline='middle';[['С',0],['В',90],['Ю',180],['З',270]].forEach(([s,h])=>g.fillText(s,c-(r+20*k)*sin(h),c-(r+20*k)*cos(h)));g.textBaseline='alphabetic';
 const v=+shift.value;$('#when').textContent=(Math.abs(v)<3?'Сейчас, ':'')+hm(t,z);
 const lst2=seen.sort((a,b)=>a[0]-b[0]).slice(0,5).map(s=>s[1]+' '+where(s[2],s[3]));
 $('#see').textContent=sa>-6?'В это время светло, на карте звёзды, которые прячет солнечный свет. Сдвиньте время к вечеру.':lst2.join(', ').replace(/^./,x=>x.toUpperCase())+'.'}
(function start(){const[,la,lo,z]=CT[0],t=now();if(aa(...body('sun',dn(t)),lst(t,lo),la)[0]>-8){for(let m=0;m<840;m+=5){const q=t+m*6e4;if(aa(...body('sun',dn(q)),lst(q,lo),la)[0]<-13){shift.value=m;break}}$('#s2 h2').innerHTML='Небо над вами сегодня&nbsp;вечером'}})();
let raf=0;const re=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(dome)};shift.oninput=city.onchange=re;addEventListener('resize',()=>{re();charts()});setInterval(()=>+shift.value||re(),6e4);

/* ---------- маленькие карты в программе ---------- */
const VW={uma:[192,66,46,['UMa','UMi'],0],cas:[33,54,44,['Cas','Per','Aur'],0],ori:[88,6,56,['Ori','CMa','CMi','Gem','Tau'],0]};
const VN={uma:[['Полярная',37.95,89.26],['Мицар',200.98,54.93],['Дубхе',165.93,61.75]],cas:[['Мирфак',51.08,49.86],['Капелла',79.17,46]],ori:[['Бетельгейзе',88.79,7.41],['Ригель',78.63,-8.2],['Сириус',101.29,-16.72],['Альдебаран',68.98,16.51],['Процион',114.83,5.22]]};
function charts(){document.querySelectorAll('[data-chart]').forEach(cv=>{const k=cv.dataset.chart,[r0,d0,fov,ids]=VW[k],W=cv.width=Math.round(cv.clientWidth*2)||900,H=cv.height=Math.round(W*2/3),g=cv.getContext('2d'),sc=H/(2*Math.tan(fov/4*R)),u=W/900;
 const P=(ra,de)=>{const c=sin(d0)*sin(de)+cos(d0)*cos(de)*cos(ra-r0),q=sc/(1+c);return[W/2-q*cos(de)*sin(ra-r0),H/2-q*(cos(d0)*sin(de)-sin(d0)*cos(de)*cos(ra-r0)),c]};
 g.fillStyle='#060c15';g.fillRect(0,0,W,H);g.lineWidth=2.4*u;
 for(const[id,ls]of LN){g.strokeStyle=ids.includes(id)?'#f0c668':'#ffffff14';for(const l of ls){g.beginPath();for(let i=0;i<l.length;i+=2){const p=P(l[i],l[i+1]);if(p[2]<.2)break;i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.stroke()}}
 for(let i=0;i<ST.length;i+=4){const p=P(ST[i]/10,ST[i+1]/10);if(p[2]<.3)continue;g.fillStyle=col(ST[i+3]);g.beginPath();g.arc(p[0],p[1],Math.max(.9,(5.8-ST[i+2]/10)*1.35)*u,0,7);g.fill()}
 g.font=`400 ${25*u}px Onest`;g.fillStyle='#ece7db';for(const[n,ra,de]of VN[k]){const p=P(ra,de);g.fillText(n,p[0]+15*u,p[1]-13*u)}})}

/* ---------- путь к Полярной ---------- */
const hop=$('#hop'),HX=(ra,de)=>{const r=(90-de)*11.6;return[(545+r*cos(ra)).toFixed(1),(365-r*sin(ra)).toFixed(1)]};
const D={dub:[165.93,61.75],mer:[165.46,56.38],phe:[178.46,53.69],meg:[183.86,57.03],ali:[193.51,55.96],miz:[200.98,54.93],alk:[206.89,49.31],pol:[37.95,89.26],cap:[2.29,59.15],sch:[10.13,56.54],nav:[14.18,60.72],ruc:[21.45,60.24],seg:[28.6,63.67]};
const pl=a=>a.map(k=>HX(...D[k]).join()).join(' ');let bg='';
for(let i=0;i<ST.length;i+=4){const de=ST[i+1]/10;if(de<42||ST[i+2]>50)continue;const p=HX(ST[i]/10,de);if(p[0]<-20||p[0]>1020||p[1]<-10||p[1]>730)continue;bg+=`<circle cx="${p[0]}" cy="${p[1]}" r="${Math.max(.8,(5.6-ST[i+2]/10)*1.25).toFixed(1)}" fill="${col(ST[i+3])}"/>`}
const tx=(k,s,dx,dy,c='')=>{const p=HX(...D[k]);return`<text x="${+p[0]+dx}" y="${+p[1]+dy}" class="${c}">${s}</text>`};
const a0=HX(...D.mer).map(Number),b0=HX(...D.dub).map(Number),po=HX(...D.pol).map(Number);let tk='';for(let i=1;i<=5;i++){const x=b0[0]+(po[0]-b0[0])*i/5.25,y=b0[1]+(po[1]-b0[1])*i/5.25,L=Math.hypot(po[0]-b0[0],po[1]-b0[1]),nx=-(po[1]-b0[1])/L*9,ny=(po[0]-b0[0])/L*9;tk+=`<path d="M${x-nx} ${y-ny}L${x+nx} ${y+ny}"/><text x="${x-14}" y="${y+36}" text-anchor="middle">${i}</text>`}
hop.innerHTML=`<style>#hop g{transition:opacity .5s}#hop .l{fill:none;stroke:#7fa3c8;stroke-width:2.2}#hop .y{fill:none;stroke:#f0c668;stroke-width:3}#hop .k path{stroke:#f0c668;stroke-width:2.5}</style>${bg}
<g data-s="0"><polyline class="l" points="${pl(['alk','miz','ali','meg','dub','mer','phe','meg'])}"/>${tx('miz','Ковш',-30,62,'big')}</g>
<g data-s="1"><path class="y" d="M${a0}L${b0}"/><circle class="y" cx="${a0[0]}" cy="${a0[1]}" r="14"/><circle class="y" cx="${b0[0]}" cy="${b0[1]}" r="14"/><g text-anchor="end" data-s="1">${tx('mer','Мерак',-24,8)}</g>${tx('dub','Дубхе',-6,-28)}</g>
<g data-s="2" class="k"><path class="y" stroke-dasharray="4 7" d="M${b0}L${po}"/>${tk}</g>
<g data-s="3"><circle class="y" cx="${po[0]}" cy="${po[1]}" r="19"/>${tx('pol','Полярная',-52,-38,'big')}</g>
<g data-s="4"><polyline class="l" points="${pl(['seg','ruc','nav','sch','cap'])}"/>${tx('nav','Кассиопея',-150,104,'big')}</g>`;
const HT=['Найдите Ковш. Семь ярких звёзд: зимним вечером он стоит на ручке на северо-востоке, весной висит почти над головой.','Возьмите две крайние звезды, дальние от ручки. Их зовут Мерак и Дубхе.','Продолжите линию и отложите на ней пять таких же отрезков.','Вот Полярная. Вокруг неё ярких звёзд нет, поэтому не перепутаете. Под ней всегда север.','Ещё столько же в ту же сторону, и вы в Кассиопее. Так в первый вечер появляются три созвездия.'];
let hs=0;function hopShow(){hop.querySelectorAll('g').forEach(e=>e.style.opacity=+e.dataset.s<=hs?1:0);$('#hopt').textContent=HT[hs];$('#hopb').textContent=hs===4?'Сначала':'Дальше'}
$('#hopb').onclick=()=>{hs=(hs+1)%5;hopShow()};hopShow();

/* ---------- Луна ---------- */
const mi=new Image();mi.src='img/m4.jpg';const mc=$('#moon'),mg=mc.getContext('2d'),mk=document.createElement('canvas');mk.width=mk.height=380;
const MN=[[14,'Новолуние'],[80,'Молодая Луна'],[100,'Первая четверть'],[168,'Растущая Луна'],[192,'Полнолуние'],[260,'Убывающая Луна'],[280,'Последняя четверть'],[346,'Старая Луна'],[361,'Новолуние']];
const lit=e=>Math.round((1-cos(e))*50);
function rs(t0){const[,la,lo,z]=CT[0];let up='',dn_='',p=null;for(let m=0;m<=1440;m+=4){const t=t0+m*6e4,a=aa(...body('moon',dn(t)),lst(t,lo),la)[0]-.125;if(p!==null){if(p<0&&a>=0&&!up)up=hm(t,z);if(p>=0&&a<0&&!dn_)dn_=hm(t,z)}p=a}return[up,dn_]}
function moon(){const sh=+$('#mshift').value,z=3,t=now()+sh*864e5,l=loc(t,z),noon=Date.UTC(l.getUTCFullYear(),l.getUTCMonth(),l.getUTCDate(),9),ev=noon+9*36e5,E=body('moon',dn(ev)).el,S=mc.width,g=mk.getContext('2d'),n=mk.width,im=g.createImageData(n,n);
 for(let y=0,i=0;y<n;y++)for(let x=0;x<n;x++,i+=4){const X=(x+.5)/n*2-1,Y=(y+.5)/n*2-1,q=X*X+Y*Y,Z=q<1?Math.sqrt(1-q):0,b=X*sin(E)-Z*cos(E),v=Math.max(0,Math.min(1,(b+.02)/.3));im.data[i]=4;im.data[i+1]=8;im.data[i+2]=14;im.data[i+3]=255*(1-Math.max(.045,v**.8))}
 g.putImageData(im,0,0);mg.clearRect(0,0,S,S);const r=S*.465;mg.save();mg.beginPath();mg.arc(S/2,S/2,r,0,7);mg.clip();mg.save();mg.translate(S/2,S/2);mg.rotate(.27);const q=r*2*1.075;mg.filter='saturate(.55) contrast(1.12) brightness(1.08)';if(mi.complete)mg.drawImage(mi,-q/2,-q/2,q,q);mg.restore();mg.drawImage(mk,S/2-r,S/2-r,r*2,r*2);mg.restore();
 const nm=MN.find(a=>E<a[0])[1],[u,s]=rs(noon),dt=loc(ev,z).toLocaleDateString('ru',{day:'numeric',month:'long',timeZone:'UTC'});
 $('#mday').textContent=sh?dt:'Сегодня';$('#mname').textContent=nm;$('#mtext').textContent=`Освещено ${lit(E)}% диска. В Москве ${u?'взойдёт в '+u:'сегодня не взойдёт'}${s?', зайдёт в '+s:''}.`}
mi.onload=moon;$('#mshift').oninput=moon;

/* ---------- красный фонарь ---------- */
$('#redb').onclick=e=>{const on=document.documentElement.classList.toggle('isred');e.currentTarget.setAttribute('aria-pressed',on);e.currentTarget.lastChild.textContent=on?'Выключить красный фонарь':'Включить красный фонарь'};

/* ---------- страница дневника ---------- */
(()=>{const s=$('#sketch');let q=7;const rnd=()=>(q=(q*16807)%2147483647)/2147483647-.5;
const pts=[[88.79,7.41],[81.28,6.35],[85.19,-1.94],[84.05,-1.2],[83,-.3],[78.63,-8.2],[86.94,-9.67],[83.78,9.93]].map(([a,d])=>[262-(a-83.5)*13.5,265-(d+.5)*13.5]);
const L=[[7,0],[7,1],[0,1],[0,2],[1,4],[2,3],[3,4],[2,6],[4,5],[6,5]];let h='';
for(const[a,b]of L){const[A,B]=[pts[a],pts[b]];for(let j=0;j<2;j++)h+=`<path d="M${A[0]+rnd()*4} ${A[1]+rnd()*4}Q${(A[0]+B[0])/2+rnd()*9} ${(A[1]+B[1])/2+rnd()*9} ${B[0]+rnd()*4} ${B[1]+rnd()*4}"/>`}
const dots=pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${[8,5,5.5,5.5,5,8.5,5,3.5][i]}"/>`).join('');
let ln='';for(let y=486;y<650;y+=38)ln+=`<path d="M44 ${y}H476"/>`;
const T=(x,y,t,z=23,c='#2f3a5c')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}">${t}</text>`,F=(x,y,t)=>`<text x="${x}" y="${y}" style="font:400 13px Onest" fill="#7b776c">${t}</text>`;
s.innerHTML=`<style>#sketch text{font-family:"Bad Script"}</style>${F(44,44,'Вечер 3')}${F(210,44,'Дата и время')}${F(390,44,'Небо')}${T(44,76,'Зимний круг')}${T(210,76,'10 марта, 21:10')}${T(390,76,'ясно')}<g stroke="#b9b2a0" stroke-width="1"><path d="M44 96H476"/>${ln}</g>
<circle cx="260" cy="272" r="164" fill="none" stroke="#8d8778" stroke-width="1.4"/><g fill="none" stroke="#4b4b55" stroke-width="1.5" opacity=".75">${h}</g><g fill="#2a2a33">${dots}</g>
<ellipse cx="${pts[3][0]+2}" cy="${pts[3][1]+62}" rx="9" ry="13" fill="#2a2a33" opacity=".22"/>${T(96,150,'рыжая!',21)}${T(330,398,'Ригель',21)}${T(290,262,'пояс',21)}
${T(44,476,'Сириус нашёлся сразу, ниже и левее пояса.',21)}${T(44,514,'Под поясом мутное пятно. Облако или что-то',21)}${T(44,552,'настоящее?',21)}
${T(74,598,'Настоящее! Это туманность Ориона.',22,'#b8361f')}${T(74,636,'В бинокль увидите в ней четыре звезды.',22,'#b8361f')}`})();

/* ---------- выбор вечера, часы, шапка ---------- */
(()=>{const w=$('#days'),l=loc(now(),3),base=Date.UTC(l.getUTCFullYear(),l.getUTCMonth(),l.getUTCDate(),17),wd=l.getUTCDay();const o=[[0,'Сегодня'],[1,'Завтра']];const s=(6-wd+7)%7;if(s>1)o.push([s,'В субботу']);else o.push([s+7,'В следующую субботу']);
o.forEach(([d,n],i)=>{const t=base+d*864e5,dt=new Date(t).toLocaleDateString('ru',{day:'numeric',month:'long',timeZone:'UTC'}),e=body('moon',dn(t)).el;w.insertAdjacentHTML('beforeend',`<label><input type="radio" name="d" ${i?'':'checked'}><span>${n}, ${dt}<small>Луна ${lit(e)}%</small></span></label>`)})})();
$('#form').onsubmit=e=>{e.preventDefault();$('#done').textContent='Это образец страницы, заявка никуда не ушла.'};
const secs=[...document.querySelectorAll('section')].map(s=>{const[h,m]=s.dataset.t.split(':').map(Number);return{s,m:(h<12?h+24:h)*60+m}});
const tick=()=>{const y=scrollY+innerHeight*.35;let i=secs.findIndex(q=>q.s.offsetTop>y);if(i<0)i=secs.length;const a=secs[Math.max(0,i-1)],b=secs[Math.min(secs.length-1,i)],f=a===b?0:(y-a.s.offsetTop)/(b.s.offsetTop-a.s.offsetTop),m=Math.round((a.m+(b.m-a.m)*Math.max(0,f))/5)*5;$('#clock').textContent=two(Math.floor(m/60)%24)+':'+two(m%60);$('.top').classList.toggle('on',scrollY>80)};
addEventListener('scroll',tick,{passive:true});tick();
(document.fonts?.ready||Promise.resolve()).then(()=>{dome();charts();moon()});
})();
