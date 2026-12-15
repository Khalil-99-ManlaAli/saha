/* رسم الأعلام كرسومات SVG داخل الصفحة (بدون صور خارجية). الأشكال مبسطة. */
window.FLAG=(function(){
const W=300,H=200;let uid=0;
const r=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
const hs=c=>c.map((f,i)=>r(0,(i*H/c.length).toFixed(2),W,(H/c.length+.6).toFixed(2),f)).join('');
const vs=c=>c.map((f,i)=>r((i*W/c.length).toFixed(2),0,(W/c.length+.6).toFixed(2),H,f)).join('');
const star=(cx,cy,R,f,n=5,ir=.382,rot=-90)=>{const p=[];for(let i=0;i<2*n;i++){const a=(rot+i*180/n)*Math.PI/180,q=i%2?R*ir:R;p.push((cx+q*Math.cos(a)).toFixed(1)+','+(cy+q*Math.sin(a)).toFixed(1))}return `<polygon points="${p.join(' ')}" fill="${f}"/>`};
const c=(cx,cy,R,f)=>`<circle cx="${cx}" cy="${cy}" r="${R}" fill="${f}"/>`;
const cres=(cx,cy,R,f,dx,dy,R2)=>{const id='m'+(++uid);return `<mask id="${id}"><rect width="${W}" height="${H}" fill="#fff"/><circle cx="${cx+dx}" cy="${cy+dy}" r="${R2}" fill="#000"/></mask><circle cx="${cx}" cy="${cy}" r="${R}" fill="${f}" mask="url(#${id})"/>`};
const nord=(bg,cr,inn)=>r(0,0,W,H,bg)+r(80,0,44,H,cr)+r(0,78,W,44,cr)+(inn?r(91,0,22,H,inn)+r(0,89,W,22,inn):'');
const poly=(p,f)=>`<polygon points="${p}" fill="${f}"/>`;
const saw=(x,tip,n,f)=>{let p=`0,0 ${x},0`;for(let i=0;i<n;i++){const h=H/n;p+=` ${tip},${(i*h+h/2).toFixed(1)} ${x},${((i+1)*h).toFixed(1)}`}return poly(p+` 0,${H}`,f)};
const txt=(t,y,s,f,fam)=>`<text x="150" y="${y}" font-size="${s}" fill="${f}" text-anchor="middle" font-family="${fam||'Amiri,Cairo,serif'}" direction="rtl">${t}</text>`;
const leaf=()=>{const p=[[50,5],[58,20],[66,16],[62,40],[76,28],[80,36],[92,32],[86,48],[95,52],[74,68],[78,76],[54,72],[54,95],[46,95],[46,72],[22,76],[26,68],[5,52],[14,48],[8,32],[20,36],[24,28],[38,40],[34,16],[42,20]];return poly(p.map(([x,y])=>(90+x*1.2).toFixed(1)+','+(40+y*1.2).toFixed(1)).join(' '),'#D52B1E')};
const usa=()=>{let s='';for(let i=0;i<13;i++)s+=r(0,(i*H/13).toFixed(2),W,(H/13+.5).toFixed(2),i%2?'#fff':'#B22234');s+=r(0,0,120,107.7,'#3C3B6E');for(let j=0;j<9;j++){const n=j%2?5:6;for(let k=0;k<n;k++)s+=star((j%2?20:10)+k*20,7+j*11.7,4.6,'#fff')}return s};
const gb=()=>r(0,0,W,H,'#012169')+`<path d="M0,0L300,200M300,0L0,200" stroke="#fff" stroke-width="40"/><path d="M0,0L300,200M300,0L0,200" stroke="#C8102E" stroke-width="13"/>`+r(125,0,50,H,'#fff')+r(0,75,W,50,'#fff')+r(134,0,32,H,'#C8102E')+r(0,84,W,32,'#C8102E');
const chakra=()=>{let s=`<circle cx="150" cy="100" r="24" fill="none" stroke="#000080" stroke-width="4"/>`;for(let i=0;i<24;i++){const a=i*15*Math.PI/180;s+=`<line x1="150" y1="100" x2="${(150+24*Math.cos(a)).toFixed(1)}" y2="${(100+24*Math.sin(a)).toFixed(1)}" stroke="#000080" stroke-width="1.6"/>`}return s};
const penta=(cx,cy,R,col)=>{const v=[0,1,2,3,4].map(i=>{const a=(-90+i*72)*Math.PI/180;return [(cx+R*Math.cos(a)).toFixed(1),(cy+R*Math.sin(a)).toFixed(1)]});const o=[0,2,4,1,3,0].map(i=>v[i].join(',')).join(' ');return `<polyline points="${o}" fill="none" stroke="${col}" stroke-width="7" stroke-linejoin="miter"/>`};
const F={
jp:()=>r(0,0,W,H,'#fff')+c(150,100,60,'#BC002D'),
de:()=>hs(['#000','#DD0000','#FFCE00']),
fr:()=>vs(['#0055A4','#fff','#EF4135']),
it:()=>vs(['#009246','#fff','#CE2B37']),
be:()=>vs(['#000','#FDDA24','#EF3340']),
ie:()=>vs(['#169B62','#fff','#FF883E']),
nl:()=>hs(['#AE1C28','#fff','#21468B']),
ru:()=>hs(['#fff','#0039A6','#D52B1E']),
pl:()=>hs(['#fff','#DC143C']),
ua:()=>hs(['#0057B7','#FFD700']),
at:()=>hs(['#C8102E','#fff','#C8102E']),
se:()=>nord('#006AA7','#FECC00'),
dk:()=>nord('#C8102E','#fff'),
no:()=>nord('#BA0C2F','#fff','#00205B'),
fi:()=>nord('#fff','#002F6C'),
is:()=>nord('#02529C','#fff','#DC1E35'),
ch:()=>r(0,0,W,H,'#D52B1E')+r(135,50,30,100,'#fff')+r(100,85,100,30,'#fff'),
gr:()=>{let s='';for(let i=0;i<9;i++)s+=r(0,(i*H/9).toFixed(2),W,(H/9+.5).toFixed(2),i%2?'#fff':'#0D5EAF');return s+r(0,0,111.2,111.2,'#0D5EAF')+r(44.4,0,22.4,111.2,'#fff')+r(0,44.4,111.2,22.4,'#fff')},
tr:()=>r(0,0,W,H,'#E30A17')+cres(112,100,50,'#fff',12,0,40)+star(168,100,24,'#fff',5,.382,180),
cn:()=>r(0,0,W,H,'#DE2910')+star(50,50,30,'#FFDE00')+star(100,20,10,'#FFDE00')+star(120,40,10,'#FFDE00')+star(120,70,10,'#FFDE00')+star(100,90,10,'#FFDE00'),
ca:()=>r(0,0,W,H,'#fff')+r(0,0,75,H,'#D52B1E')+r(225,0,75,H,'#D52B1E')+leaf(),
us:usa,gb,
br:()=>r(0,0,W,H,'#009C3B')+poly('150,18 282,100 150,182 18,100','#FFDF00')+c(150,100,46,'#002776')+`<path d="M106,92 Q150,76 194,108" stroke="#fff" stroke-width="8" fill="none"/>`,
in:()=>hs(['#FF9933','#fff','#138808'])+chakra(),
ar:()=>hs(['#74ACDF','#fff','#74ACDF'])+star(150,100,26,'#F6B40E',16,.62)+c(150,100,14,'#F6B40E'),
es:()=>r(0,0,W,50,'#AA151B')+r(0,50,W,100,'#F1BF00')+r(0,150,W,50,'#AA151B')+r(78,76,30,40,'#AA151B')+r(84,70,18,8,'#C8A02F'),
pt:()=>r(0,0,120,H,'#006600')+r(120,0,180,H,'#FF0000')+c(120,100,40,'#FFCC00')+r(102,78,36,44,'#fff')+r(108,84,24,32,'#003399'),
mx:()=>vs(['#006847','#fff','#CE1126'])+c(150,100,26,'#8C5A2B')+c(150,104,14,'#5B7F2B'),
cu:()=>{let s='';for(let i=0;i<5;i++)s+=r(0,i*40,W,40.5,i%2?'#fff':'#002A8F');return s+poly('0,0 173,100 0,200','#CF142B')+star(58,100,28,'#fff')},
cl:()=>r(0,0,W,100,'#fff')+r(0,100,W,100,'#D52B1E')+r(0,0,100,100,'#0039A6')+star(50,50,24,'#fff'),
pk:()=>r(0,0,W,H,'#01411C')+r(0,0,75,H,'#fff')+cres(190,104,58,'#fff',16,-14,50)+star(222,74,18,'#fff',5,.382,-60),
kr:()=>r(0,0,W,H,'#fff')+`<g transform="rotate(34 150 100)"><path d="M110,100a40,40 0 0 1 80,0z" fill="#CD2E3A"/><path d="M110,100a40,40 0 0 0 80,0z" fill="#0047A0"/><circle cx="130" cy="100" r="20" fill="#CD2E3A"/><circle cx="170" cy="100" r="20" fill="#0047A0"/></g>`+[[60,40,-34],[240,160,-34],[240,40,34],[60,160,34]].map(([x,y,a])=>`<g transform="rotate(${a} ${x} ${y})">${r(x-18,y-14,36,6,'#000')+r(x-18,y-3,36,6,'#000')+r(x-18,y+8,36,6,'#000')}</g>`).join(''),
id:()=>hs(['#CE1126','#fff']),
ng:()=>vs(['#008751','#fff','#008751']),
cz:()=>hs(['#fff','#D7141A'])+poly('0,0 150,100 0,200','#11457E'),
co:()=>r(0,0,W,100,'#FCD116')+r(0,100,W,50,'#003893')+r(0,150,W,50,'#CE1126'),
vn:()=>r(0,0,W,H,'#DA251D')+star(150,100,50,'#FFFF00'),
so:()=>r(0,0,W,H,'#4189DD')+star(150,100,48,'#fff'),
bd:()=>r(0,0,W,H,'#006A4E')+c(135,100,60,'#F42A41'),
sa:()=>r(0,0,W,H,'#006C35')+txt('لا إله إلا الله محمد رسول الله',92,26,'#fff')+r(75,122,150,7,'#fff')+r(215,116,6,19,'#fff'),
ae:()=>r(75,0,225,67,'#00732F')+r(75,67,225,66,'#fff')+r(75,133,225,67,'#000')+r(0,0,75,H,'#FF0000'),
kw:()=>hs(['#007A3D','#fff','#CE1126'])+poly('0,0 75,67 75,133 0,200','#000'),
qa:()=>r(0,0,W,H,'#8A1538')+saw(78,112,9,'#fff'),
bh:()=>r(0,0,W,H,'#CE1126')+saw(80,124,5,'#fff'),
iq:()=>hs(['#CE1126','#fff','#000'])+txt('الله أكبر',113,40,'#007A3D'),
sy:()=>hs(['#CE1126','#fff','#000'])+star(105,100,22,'#007A3D')+star(195,100,22,'#007A3D'),
jo:()=>hs(['#000','#fff','#007A3D'])+poly('0,0 150,100 0,200','#CE1126')+star(50,100,16,'#fff',7,.5),
ps:()=>hs(['#000','#fff','#007A3D'])+poly('0,0 120,100 0,200','#CE1126'),
lb:()=>r(0,0,W,50,'#ED1C24')+r(0,50,W,100,'#fff')+r(0,150,W,50,'#ED1C24')+poly('150,56 186,94 166,94 196,122 172,122 202,142 98,142 128,122 104,122 134,94 114,94','#00A651')+r(143,140,14,9,'#00A651'),
ma:()=>r(0,0,W,H,'#C1272D')+penta(150,104,46,'#006233'),
dz:()=>r(0,0,150,H,'#006633')+r(150,0,150,H,'#fff')+cres(158,100,50,'#D21034',14,0,41)+star(176,100,22,'#D21034',5,.382,180),
tn:()=>r(0,0,W,H,'#E70013')+c(150,100,55,'#fff')+cres(148,100,40,'#E70013',10,0,32)+star(162,100,19,'#E70013',5,.382,180),
ly:()=>r(0,0,W,50,'#E70013')+r(0,50,W,100,'#000')+r(0,150,W,50,'#239E46')+cres(140,100,30,'#fff',8,0,24)+star(170,100,13,'#fff',5,.382,180),
sd:()=>hs(['#D21034','#fff','#000'])+poly('0,0 110,100 0,200','#007229'),
eg:()=>hs(['#CE1126','#fff','#000'])+poly('150,74 166,84 164,116 150,126 136,116 134,84','#C09300'),
ye:()=>hs(['#CE1126','#fff','#000']),
kurd:()=>hs(['#ED2024','#fff','#278E43'])+star(150,100,44,'#FEBD11',21,.62)+c(150,100,24,'#FEBD11')
};
return code=>F[code]?`<svg viewBox="0 0 300 200" class="flag" role="img" aria-label="علم">${F[code]()}</svg>`:'';
})();
