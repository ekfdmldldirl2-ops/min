/* Scenes for 메뚜기와 거인 v2. Requires bust() from art2.js, JESUS (svg inner string), TL (timeline). */
const L='#3a2416';
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const ez=x=>x<.5?2*x*x:1-((-2*x+2)**2)/2;
const k=(t,a,b)=>ez(cl((t-a)/(b-a),0,1));
const lerp=(a,b,p)=>a+(b-a)*p;
const f1=n=>n.toFixed(1);

/* ---------- characters ---------- */
const sky0=['#3a86dc','#cfe7fb'];
const C={
 jesus:{name:'예수님',skin:['#f8d6b6','#f3c7a2','#e0a57c'],hair:['#4e2d17','#7a4826','#a0662f'],hairHi:'#c48a4a',browC:'#4a2a14',iris:'#7a4520',beard:['#5a3418','#8a5a30'],head:'long',cloth:['#fbf6ec','#e6dac6'],fold:'#d6c6ac',mantle:['#d23a32','#ae2228','#7c1419'],mouth:'smile'},
 moses:{skin:['#f2c9a6','#e7b48c','#c98a64'],hair:['#c9c6bf','#e9e7e1','#ffffff'],hairHi:'#ffffff',browC:'#e8e6e0',iris:'#5a3a20',beard:['#f1efe9','#c9c4b8'],beardType:'long',old:1,head:'long',cloth:['#efe4cf','#d6c6a8'],fold:'#c9b896',mantle:['#4a5ea0','#34467a','#1f2b52'],mouth:'smile',brow:'firm',prop:'staff',cord:'#8a6a3a'},
 caleb:{skin:['#f0c4a0','#dfa87e','#c2865c'],hair:['#4a2a14','#6a3a1a','#8a5a30'],hairHi:'#b07a40',browC:'#4a2a14',iris:'#6a3a1a',beard:['#6a3a1a','#9a6a3a'],head:'scarf',wear:['#fbf1dc','#e3cfa6'],cord:'#7a4a22',cloth:['#f2e8d4','#dccbb0'],fold:'#cdb998',mantle:['#4a90d8','#2f6fb0','#1d4a80'],mouth:'smile',brow:'firm'},
 joshua:{skin:['#eebf98','#d9a077','#bb7d55'],hair:['#1e140c','#2e1e12','#4a3020'],hairHi:'#6a4a30',browC:'#1e140c',iris:'#3a2414',beard:['#241810','#4a3426'],head:'scarf',wear:['#f4ecdc','#d8c8a8'],cord:'#4a3022',cloth:['#efe4ce','#d8c6a6'],fold:'#c8b48e',mantle:['#c4583a','#9a3b26','#6a2418'],mouth:'firm',brow:'firm'},
 spy:{skin:['#f0c29e','#dca47a','#bd8258'],hair:['#3a2414','#5a3a20','#7a5030'],hairHi:'#9a7048',browC:'#3a2414',iris:'#4a2a14',beard:['#3a2414','#6a4a2a'],head:'scarf',wear:['#e6d6b0','#c4ad80'],cord:'#6a4a2a',cloth:['#e8dcc0','#cdb994'],fold:'#bba57e',mantle:['#d09a3a','#b07a2e','#7a5018'],mouth:'smile',brow:'kind'},
 giant:{skin:['#e2ad84','#c98d5e','#a06a42'],hair:['#1a120a','#2a1c12','#3a2a1a'],hairHi:'#4a3624',browC:'#1a120a',iris:'#2a1a0e',beard:['#1e140c','#4a3426'],head:'helmet',wear:['#e2b65e','#9a6e2a'],cloth:['#b8893e','#7a5a2a'],fold:'#6a4a20',body:'armor',mouth:'firm',brow:'firm',prop:'spear'},
 minjun:{skin:['#fbdcc0','#f2c8a4','#dca883'],hair:['#14100c','#241a12','#3a2a1e'],hairHi:'#5a4a3e',browC:'#1e1612',iris:'#3a2414',head:'short',body:'shirt',cloth:['#f08a48','#d0652a'],fold:'#b85420',pants:'#2d3a4f',mouth:'smile'},
 sua:{skin:['#fde2ca','#f6d0b0','#e2ae8c'],hair:['#3a2214','#5a3420','#7a4a2e'],hairHi:'#b07a50',browC:'#4a2e1c',iris:'#5a3420',head:'longf',female:1,body:'shirt',cloth:['#4a98e6','#2f74c4'],fold:'#2a62a8',pants:'#3a3a3a',mouth:'sweet',talkMouth:'sweet'},
 cow1:{skin:['#f6d4b6','#eabf9a','#d29e78'],hair:['#2a201a','#3a2e26','#5a4a40'],hairHi:'#7a6a60',browC:'#2a201a',iris:'#3a2414',head:'short',body:'shirt',cloth:['#9aa8b8','#788898'],fold:'#5a6a7a',pants:'#3a3a40',mouth:'firm',brow:'fear'},
 cow2:{skin:['#fbe0c8','#f2cdae','#dca988'],hair:['#1e1410','#2e201a','#4a3428'],hairHi:'#7a5a48',browC:'#2a1c14',iris:'#3a2414',head:'longf',female:1,body:'shirt',cloth:['#e89ab0','#c87890'],fold:'#a8607a',pants:'#3a3040',mouth:'firm',talkMouth:'fear',brow:'firm'}
};
const V=(b,x)=>Object.assign({},C[b],x);
C.oldcaleb=V('caleb',{beard:['#f1efe9','#c9c4b8'],browC:'#e8e6e0',old:1,mouth:'smile'});
C.minjunSad=V('minjun',{brow:'fear',mouth:'firm',talkMouth:'fear'});
C.spyFear=V('spy',{brow:'fear',expr:'fear',mouth:'fear',talkMouth:'fear'});
const SPYM=[['#d09a3a','#b07a2e','#7a5018'],['#7a8a4a','#5f6f34','#3f4a20'],['#9a5a8a','#7a3f6e','#4f2448'],['#c47a4a','#a05a30','#6a3a1a'],['#5a7aa0','#3f5a80','#263c58'],['#b04a4a','#8a3030','#5a1a1a'],['#4a8a7a','#2f6a5a','#1a4a3a'],['#c0a040','#9a7e28','#6a5418'],['#8a6a4a','#6a4e32','#4a341e'],['#6a6aa8','#4f4f88','#33335a']];
const SPIES=SPYM.map((m,i)=>V('spy',{mantle:m,wear:i%2?['#efe2c4','#d0bb90']:['#e6d6b0','#c4ad80'],beard:i%3?['#3a2414','#6a4a2a']:['#5a3418','#8a5a30']}));
SPIES.splice(3,0,C.caleb);SPIES.splice(8,0,C.joshua);

/* ---------- helpers ---------- */
let UID=0;
const uid=()=>'u'+(++UID);
const FB=(c,x,y,s,o)=>'<g transform="translate('+f1(x)+','+f1(y)+') scale('+((o&&o.flip)?-s:s).toFixed(3)+','+s.toFixed(3)+') translate(-625,-1166)">'+bust(c,uid(),Object.assign({bg:false,full:true},o))+'</g>';
const BU=(c,x,y,s,o)=>'<g transform="translate('+f1(x)+','+f1(y)+') scale('+((o&&o.flip)?-s:s).toFixed(3)+','+s.toFixed(3)+') translate(-620,-690)">'+bust(c,uid(),Object.assign({bg:false},o))+'</g>';
const cam=(s,cx,cy,inner)=>'<g transform="translate(640,360) scale('+s.toFixed(4)+') translate('+f1(-cx)+','+f1(-cy)+')">'+inner+'</g>';
const flap=t=>Math.sin(t*23)+.6*Math.sin(t*37+1)>-.1;
const blink=(t,s)=>((t+s*1.37)%3.6)<.13;
const swing=(t,a)=>[12+Math.sin(t*6+a)*14,-12+Math.sin(t*6+a)*14];
const bob=(t,a)=>-Math.abs(Math.sin(t*6+a))*6;
const txt=(x,y,s,size,fill,font,op)=>'<text x="'+x+'" y="'+y+'" font-family="'+(font||'Black Han Sans')+',sans-serif" font-size="'+size+'" fill="'+fill+'" stroke="'+L+'" stroke-width="'+(size/12).toFixed(1)+'" paint-order="stroke" stroke-linejoin="round" text-anchor="middle" opacity="'+(op??1).toFixed(3)+'">'+s+'</text>';

/* ---------- background pieces ---------- */
const lg=(id,a,b,v)=>'<linearGradient id="'+id+'" x1="0" y1="0" x2="'+(v?0:1)+'" y2="'+(v?1:0)+'"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>';
function skyBG(id,top,bot,sx,sy,rays){
 let g='<defs>'+lg(id,top,bot,1)+'<radialGradient id="'+id+'s" cx="'+sx+'" cy="'+sy+'" r="520" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff"/><stop offset=".12" stop-color="#fffbe8" stop-opacity=".95"/><stop offset=".45" stop-color="#fff3c8" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>';
 g+='<rect width="1280" height="720" fill="url(#'+id+')"/>';
 if(rays){g+='<g fill="#fff" opacity=".18">';for(let i=0;i<14;i++){const a=i/14*Math.PI*2+.1,b=a+.07;g+='<path d="M'+sx+','+sy+' L'+f1(sx+Math.cos(a)*1600)+','+f1(sy+Math.sin(a)*1600)+' L'+f1(sx+Math.cos(b)*1600)+','+f1(sy+Math.sin(b)*1600)+'Z"/>';}g+='</g>';}
 return g+'<rect width="1280" height="720" fill="url(#'+id+'s)"/>';
}
const cloud=(x,y,s,op)=>'<g transform="translate('+x+','+y+') scale('+s+')" opacity="'+(op||1)+'"><path d="M-150,40 C-160,0 -120,-25 -90,-15 C-80,-60 -20,-80 15,-50 C45,-90 120,-70 118,-20 C160,-22 170,30 140,40 Z" fill="#fff"/><path d="M-150,40 C-80,52 60,54 140,40 C110,26 50,32 0,22 C-50,32 -110,28 -150,40Z" fill="#d9e9f9"/></g>';
const farHills=(y,c)=>'<path d="M0,'+y+' C120,'+(y-60)+' 260,'+(y-70)+' 380,'+(y-30)+' C480,'+(y-80)+' 640,'+(y-90)+' 760,'+(y-40)+' C880,'+(y-70)+' 1040,'+(y-80)+' 1280,'+(y-30)+' V720 H0Z" fill="'+c+'"/>';
function dunes(a,b,c){return '<path d="M0,470 C200,420 420,440 640,465 C860,440 1080,420 1280,455 V720 H0Z" fill="'+a+'"/><path d="M0,470 C200,420 420,440 640,465" fill="none" stroke="#fff3d6" stroke-width="4" opacity=".6"/><path d="M0,560 C260,520 520,540 760,570 C980,540 1140,530 1280,550 V720 H0Z" fill="'+b+'"/><path d="M0,650 C300,620 700,640 1280,630 V720 H0Z" fill="'+c+'"/>';}
const tent=(x,y,s,c1,c2,glow)=>'<g transform="translate('+x+','+y+') scale('+s+')" stroke="'+L+'" stroke-width="2.5" stroke-linejoin="round"><path d="M-80,0 L-50,-70 L50,-70 L80,0Z" fill="'+c1+'"/><path d="M-50,-70 L50,-70 L80,0 L20,0Z" fill="rgba(0,0,0,.18)" stroke="none"/><path d="M-60,-48 H60 M-70,-24 H70" stroke="'+c2+'" stroke-width="8"/><path d="M-16,0 L0,-44 L16,0Z" fill="'+(glow||'#3a2416')+'"/><path d="M-50,-70 L-58,-90 M50,-70 L58,-90" /></g>';
const palm=(x,y,s)=>'<g transform="translate('+x+','+y+') scale('+s+')" stroke="'+L+'" stroke-width="2.5"><path d="M-6,0 C-4,-60 4,-120 10,-170 L18,-170 C14,-120 8,-60 8,0Z" fill="#8a6038"/>'+[[-80,-150],[-60,-195],[0,-210],[70,-190],[85,-145]].map(p=>'<path d="M14,-172 Q'+((p[0]+14)/2)+','+(p[1]-40)+' '+(p[0]+14)+','+p[1]+' Q'+((p[0]+14)/2)+','+(p[1]-15)+' 14,-172Z" fill="#4f9a3a"/>').join('')+'</g>';
const olive=(x,y,s)=>'<g transform="translate('+x+','+y+') scale('+s+')" stroke="'+L+'" stroke-width="2.5"><path d="M-6,0 C-10,-40 -2,-60 -8,-80 L8,-80 C4,-60 12,-40 8,0Z" fill="#7a5a3a"/><ellipse cx="0" cy="-110" rx="70" ry="45" fill="#6f9a52"/><ellipse cx="-30" cy="-120" rx="34" ry="24" fill="#86b065" stroke="none"/><ellipse cx="25" cy="-130" rx="30" ry="20" fill="#86b065" stroke="none"/></g>';
const city=(x,y,w,h)=>{let g='<g stroke="'+L+'" stroke-width="3"><rect x="'+x+'" y="'+(y-h)+'" width="'+w+'" height="'+h+'" fill="#d9bf92"/><rect x="'+(x+w*.62)+'" y="'+(y-h)+'" width="'+(w*.38)+'" height="'+h+'" fill="#bfa276" stroke="none"/>';for(let i=x;i<x+w-10;i+=26)g+='<rect x="'+i+'" y="'+(y-h-16)+'" width="16" height="16" fill="#d9bf92"/>';g+='<rect x="'+(x-30)+'" y="'+(y-h-50)+'" width="60" height="'+(h+50)+'" fill="#ceb184"/><rect x="'+(x+w-30)+'" y="'+(y-h-50)+'" width="60" height="'+(h+50)+'" fill="#b89a6e"/>';g+='<path d="M'+(x+w/2-30)+','+y+' v-50 a30,30 0 0,1 60,0 v50z" fill="#5a3e28"/>';for(let r=1;r<4;r++)g+='<path d="M'+x+','+(y-h+r*h/4)+' H'+(x+w)+'" stroke="#bfa276" stroke-width="2"/>';return g+'</g>';};
const stars=op=>'<g fill="#fff" opacity="'+op+'">'+Array.from({length:40},(_,i)=>'<circle cx="'+((i*317)%1280)+'" cy="'+((i*131)%380)+'" r="'+(1.2+(i%3)*.8)+'"/>').join('')+'</g>';
function crowdBacks(t,y,n,cols,raise){let g='<g stroke="'+L+'" stroke-width="3">';for(let i=0;i<n;i++){const x=40+i*(1200/(n-1)),b=Math.sin(t*3+i*1.7)*4,c=cols[i%cols.length];
 if(raise&&i%2)g+='<path d="M'+(x+30)+','+(y+20+b)+' L'+(x+40)+','+(y-90+b)+'" stroke="'+c+'" stroke-width="22" stroke-linecap="round"/><circle cx="'+(x+40)+'" cy="'+(y-102+b)+'" r="17" fill="#9a9087"/>';
 g+='<path d="M'+(x-62)+','+(y+130+b)+' C'+(x-60)+','+(y+50+b)+' '+(x-40)+','+(y+30+b)+' '+x+','+(y+28+b)+' C'+(x+40)+','+(y+30+b)+' '+(x+60)+','+(y+50+b)+' '+(x+62)+','+(y+130+b)+'Z" fill="'+c+'"/>';
 g+='<path d="M'+(x-40)+','+(y+40+b)+' C'+(x-48)+','+(y-30+b)+' '+(x+48)+','+(y-30+b)+' '+(x+40)+','+(y+40+b)+' C'+(x+20)+','+(y+50+b)+' '+(x-20)+','+(y+50+b)+' '+(x-40)+','+(y+40+b)+'Z" fill="'+c+'"/><path d="M'+(x-30)+','+(y-5+b)+' C'+(x-10)+','+(y-15+b)+' '+(x+10)+','+(y-15+b)+' '+(x+30)+','+(y-5+b)+'" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="5"/>';}
 return g+'</g>';}
const CROWDC=['#8a6a4a','#a08060','#6a5a4a','#9a7a50','#7a6a5a','#b09070'];
const hopper=(x,y,s,c)=>'<g transform="translate('+f1(x)+','+f1(y)+') scale('+s.toFixed(3)+')" stroke="'+(c?'none':L)+'" stroke-width="3" stroke-linejoin="round"><path d="M-44,-16 Q-12,-44 36,-24 Q48,-16 40,-8 Q0,0 -44,-16Z" fill="'+(c||'#7bbf3a')+'"/><path d="M-30,-18 Q0,-30 30,-20" fill="none" stroke="'+(c||'#a6dc5a')+'" stroke-width="4"/><circle cx="32" cy="-24" r="5" fill="'+(c||L)+'"/><path d="M-8,-24 L-32,-60 L-48,-4 M12,-12 L4,8 M-16,-12 L-24,8 M36,-28 Q60,-60 76,-56" stroke="'+(c||L)+'" stroke-width="5" fill="none"/></g>';

const BG={
 desert:()=>skyBG('bd','#3a86dc','#cfe7fb',980,140,1)+cloud(220,150,1)+cloud(1100,250,.8,.9)+farHills(430,'#c9b6c8')+dunes('#f1c98a','#e6b46c','#d99e56')+tent(160,470,.9,'#c9a27a','#8a4a2a')+tent(330,455,.7,'#a8846a','#4a6a8a')+tent(1080,470,1,'#c49a6a','#9a3a2a')+tent(1220,455,.7,'#b89a7a','#5a7a4a')+palm(60,520,1)+palm(1240,525,.9),
 canaan:()=>skyBG('bc','#3f8fe0','#e2f2ff',260,130,1)+cloud(900,140,1.1)+cloud(420,230,.7,.9)+farHills(420,'#a9c79a')+'<path d="M0,470 C200,400 420,420 640,455 C860,410 1080,400 1280,440 V720 H0Z" fill="#9fcf6a"/><path d="M0,470 C200,400 420,420 640,455" fill="none" stroke="#d4f0a0" stroke-width="4"/>'+city(860,440,240,80)+'<path d="M0,580 C300,530 700,550 1280,560 V720 H0Z" fill="#7cbf4f"/>'+Array.from({length:6},(_,i)=>'<path d="M'+(0+i*230)+',620 C'+(60+i*230)+',600 '+(140+i*230)+',600 '+(200+i*230)+',620" fill="none" stroke="#4f8a32" stroke-width="10" stroke-linecap="round"/>').join('')+olive(130,540,1)+olive(1150,545,1.1)+olive(560,470,.6)+'<path d="M0,680 C400,660 900,670 1280,660 V720 H0Z" fill="#5f9a3a"/>',
 night:()=>'<defs>'+lg('bn','#0b1430','#3a3a6a',1)+'<radialGradient id="bnf" cx="640" cy="560" r="300" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffb35a" stop-opacity=".45"/><stop offset="1" stop-color="#ffb35a" stop-opacity="0"/></radialGradient></defs><rect width="1280" height="720" fill="url(#bn)"/>'+stars(1)+'<path d="M1080,90 a48,48 0 1,0 36,84 a36,36 0 1,1 -36,-84z" fill="#fff6c8"/>'+farHills(430,'#3a3458')+dunes('#5a4a6a','#4a3c5a','#3a2e48')+tent(170,470,.9,'#6a5a7a','#3a2a4a','#ffb35a')+tent(1110,470,1,'#5a4a6a','#2a2a4a','#ffb35a')+'<rect width="1280" height="720" fill="url(#bnf)"/>',
 glory:()=>'<defs>'+lg('bg2','#0b1430','#2a2a58',1)+'</defs><rect width="1280" height="720" fill="url(#bg2)"/>'+stars(.8)+farHills(470,'#2a2648')+'<path d="M0,560 C300,520 700,540 1280,550 V720 H0Z" fill="#3a2e48"/>',
 mountain:()=>skyBG('bm','#f4a86a','#ffe6b0',1040,300,1)+cloud(260,160,.9)+'<path d="M300,720 L720,170 L1280,500 V720Z" fill="#a08a64" stroke="'+L+'" stroke-width="3"/><path d="M720,170 L1280,500 V720 H1040Z" fill="rgba(0,0,0,.16)"/><path d="M720,170 L660,250 L700,240 L640,330" fill="none" stroke="#d6c49a" stroke-width="5"/><path d="M0,620 C200,560 380,580 560,620 L560,720 H0Z" fill="#7cbf4f"/><path d="M380,720 C500,640 760,640 1280,660 V720Z" fill="#8ac85a"/>'+olive(140,640,1),
 room:(wall,floor)=>'<rect width="1280" height="720" fill="'+wall+'"/><rect y="560" width="1280" height="160" fill="'+floor+'"/><path d="M0,560 H1280" stroke="'+L+'" stroke-width="3"/><path d="M0,600 H1280 M0,650 H1280" stroke="rgba(0,0,0,.08)" stroke-width="3"/>'
};
const laptop=(x,y,s,lines)=>'<g transform="translate('+x+','+y+') scale('+s+')" stroke="'+L+'" stroke-width="3"><path d="M-130,0 L-110,-150 H110 L130,0Z" fill="#3a3f48"/><rect x="-100" y="-140" width="200" height="128" fill="#eaf4ff"/><path d="M-160,0 H160 L150,14 H-150Z" fill="#9aa2ac"/><text x="0" y="-92" text-anchor="middle" font-family="Jua,sans-serif" font-size="24" fill="#1b1410" stroke="none">'+lines[0]+'</text><text x="0" y="-58" text-anchor="middle" font-family="Jua,sans-serif" font-size="26" fill="#d6452b" stroke="none">'+lines[1]+'</text></g>';

/* ---------- scenes ---------- */
const SC={};
const cache={};
const bgc=(id,f)=>cache[id]||(cache[id]=f());
SC.open=(t,d)=>{const z=lerp(1,1.12,t/d);return cam(z,640,300,'<g transform="translate(0,-230) scale(1.28)">'+JESUS+'</g>');};
SC.title=(t,d)=>bgc('desert',BG.desert)+FB(C.giant,980,740,.62,{op:1,blink:blink(t,2)}).replace('<g transform','<g opacity="'+(k(t,0,1.5)*.92).toFixed(2)+'" transform')+hopper(330,660-Math.abs(Math.sin(t*3))*80,2.6)
 +'<rect width="1280" height="720" fill="#000" opacity=".15"/>'+txt(470,300+40*(1-k(t,.3,1.6)),'메뚜기와 거인',130,'#fff',0,k(t,.3,1.6))+txt(470,390,'민수기 13–14장',52,'#ffd23f','Jua',k(t,1.2,2.2));
SC.camp=(t,d,x)=>{const p=k(t,0,4.5),dx=(1-p)*760,w=p<1;let g='';
 for(let i=0;i<6;i++)g+=FB(SPIES[i],620+i*105+dx,575+(w?bob(t,i):0),.24,{flip:true,arms:w?swing(t,i):[12,-12],blink:blink(t,i)});
 for(let i=0;i<6;i++)g+=FB(SPIES[i+6],580+i*115+dx*1.1,655+(w?bob(t,i+3):0),.28,{flip:true,arms:w?swing(t,i+2):[12,-12],blink:blink(t,i+6)});
 return cam(lerp(1,1.06,t/d),640,380,bgc('desert',BG.desert)+FB(C.moses,280,665,.43,{arms:[14,-28],staffX:830,blink:blink(t,1)})+g);};
SC.moses=(t,d,x)=>cam(1.5,640,400,bgc('desert',BG.desert))+'<rect width="1280" height="720" fill="#fff" opacity=".18"/>'+BU(C.moses,760,735,1.22,{talk:x.talk('moses'),blink:blink(t,1)});
SC.journey=(t,d)=>{let g='';for(let i=0;i<12;i++)g+=FB(SPIES[i],-260+t*70+i*95,610+(i%2)*40+bob(t,i),.22+(i%2)*.03,{arms:swing(t,i),blink:blink(t,i)});
 return bgc('canaan',BG.canaan)+g+txt(1100,110,Math.min(40,1+Math.floor(t/(d-1)*39))+'일째',72,'#fff');};
SC.grapes=(t,d)=>{const cx=lerp(330,700,t/d),b=bob(t,0),s=.36,py=670-990*s+b,sw=Math.sin(t*3)*5;
 let gr='';for(let r=0;r<7;r++)for(let c=0;c<7-r;c++){const gx=-(7-r-1)*15+c*30,gy=40+r*26;gr+='<circle cx="'+gx+'" cy="'+gy+'" r="17" fill="#6a2c8a"/><circle cx="'+(gx-5)+'" cy="'+(gy-6)+'" r="5" fill="#c49ae0" stroke="none"/>';}
 return bgc('canaan',BG.canaan)+FB(C.caleb,cx-230,670+b,s,{arms:[172,-168],blink:blink(t,1)})+FB(C.joshua,cx+230,670+b,s,{arms:[168,-172],blink:blink(t,2)})
  +'<g stroke="'+L+'" stroke-width="3"><path d="M'+f1(cx-300)+','+f1(py)+' L'+f1(cx+300)+','+f1(py)+'" stroke="#6b4423" stroke-width="12" stroke-linecap="round"/><g transform="translate('+f1(cx)+','+f1(py)+') rotate('+f1(sw)+')"><path d="M0,0 v26" stroke="#6b4423" stroke-width="7"/><path d="M0,22 q-50,-26 -80,8 q42,8 80,-8z M0,22 q50,-26 80,8 q-42,8 -80,-8z" fill="#4f9a3a"/>'+gr+'</g></g>';};
SC.report=(t,d,x)=>{const l1=x.li===1,sh=l1?Math.sin(t*40)*2.5:0;
 const g=bgc('desert',BG.desert)+'<path d="M380,640 C440,560 840,560 900,640 V700 H380Z" fill="#b08a62" stroke="'+L+'" stroke-width="3"/><path d="M640,575 C760,580 860,600 900,640 V700 H700Z" fill="rgba(0,0,0,.15)"/>'
  +FB(l1?C.spyFear:C.spy,560+sh,600,.4,{talk:x.talk('spy'),arms:l1?[150,-150]:[12,-60],blink:blink(t,3)})+FB(C.caleb,770,600,.4,{flip:true,blink:blink(t,5)})
  +crowdBacks(t,620,9,CROWDC);
 return cam(l1?lerp(1,1.35,k(x.lt,0,1.2)):1,l1?lerp(640,560,k(x.lt,0,1.2)):640,l1?lerp(360,380,k(x.lt,0,1.2)):360,g);};
SC.giant=(t,d,x)=>{const gs=lerp(.5,.66,k(t,0,4)),ss=lerp(.2,.15,k(t,0,4)),bp=x.li>=1?k(x.lt,0,.5):0;let g=bgc('canaan',BG.canaan);
 g+=FB(C.giant,930,712,gs,{blink:blink(t,2)});
 for(let i=0;i<3;i++)g+=FB(C.spyFear,180+i*90+Math.sin(t*30+i)*2,700,ss,{talk:x.talk('spy')&&i===1,arms:i===1?[12,-12]:[150,-150],blink:blink(t,i)});
 g+='<g transform="translate(340,240) scale('+bp.toFixed(3)+')" opacity="'+bp.toFixed(3)+'" stroke="'+L+'" stroke-width="4"><circle cx="-110" cy="230" r="12" fill="#fff"/><circle cx="-80" cy="180" r="20" fill="#fff"/><ellipse cx="0" cy="0" rx="190" ry="115" fill="#fff"/>'+hopper(-10,40,3.2)+'</g>';
 return g;};
SC.caleb=(t,d,x)=>cam(1.4,840,420,bgc('desert',BG.desert))+'<circle cx="640" cy="330" r="'+f1(300*k(t,0,1.2))+'" fill="#fff3c0" opacity=".45"/>'+BU(C.caleb,640,780+40*(1-k(t,0,1)),1.18,{talk:x.talk('caleb'),blink:blink(t,3)})+crowdBacks(t*.4,640,9,CROWDC);
SC.night=(t,d,x)=>{const P=[[330,'#7a6a8a',[150,-150]],[640,'#8a5a5a',[-25,25]],[950,'#5a6a8a',[150,-150]]];let g=bgc('night',BG.night);
 P.forEach((p,i)=>{g+=FB(V('spyFear',{mantle:[p[1],p[1],'#2a2030']}),p[0],660+Math.sin(t*5+i)*3,.42,{flip:i===2,arms:p[2],talk:x.talk('crowd')&&flap(t+i*.3),tears:x.li===0||i===1?t*.9+i*.3:null,blink:blink(t,i)});});
 return g+'<rect width="1280" height="720" fill="#0b1430" opacity=".12"/>';};
SC.two=(t,d,x)=>{let g=cam(1.3,640,360,bgc('desert',BG.desert))+'<rect width="1280" height="720" fill="#fff" opacity=".12"/>';
 g+=BU(C.joshua,370,760,1.08,{talk:x.talk('joshua'),torn:1,blink:blink(t,1)})+BU(C.caleb,910,760,1.08,{flip:true,talk:x.talk('caleb'),torn:1,blink:blink(t,2)});
 if(x.li===2){const r=k(x.lt,0,1);g+='<g transform="translate(0,'+f1(260*(1-r))+')">'+crowdBacks(t,560,8,['#4a3a2e','#5a4636','#3e3028'],1)+'</g>';}
 return g;};
SC.forty=(t,d)=>{const b=k(t,0,2);let g=bgc('glory',BG.glory)+'<path d="M640,0 L380,720 H900Z" fill="rgba(255,210,63,'+(.3*b).toFixed(3)+')"/><path d="M640,0 L530,720 H750Z" fill="rgba(255,236,160,'+(.35*b).toFixed(3)+')"/>';
 g+=txt(330,330,'40일',150,'#fff',0,k(t,1,2.5))+'<g opacity="'+k(t,d*.45,d*.45+1).toFixed(3)+'"><path d="M520,280 H690" stroke="#ffd23f" stroke-width="16"/><path d="M690,250 l50,30 -50,30z" fill="#ffd23f"/></g>'+txt(940,330,'40년',150,'#ffd23f',0,k(t,d*.5,d*.5+1));
 for(let i=0;i<26;i++){const fx=40+i*47,fy=600+Math.sin(i*.8)*30+(i%2)*14;g+='<ellipse cx="'+fx+'" cy="'+f1(fy)+'" rx="12" ry="7" fill="#1a1428" opacity="'+k(t,d*.5+i*.18,d*.5+.3+i*.18).toFixed(3)+'"/>';}
 return g;};
SC.old=(t,d,x)=>{const bg=bgc('mountain',BG.mountain);
 if(x.li===1)return cam(1.3,900,330,bg)+'<rect width="1280" height="720" fill="#fff" opacity=".15"/>'+BU(C.oldcaleb,640,760,1.15,{talk:x.talk('oldcaleb'),blink:blink(t,1)});
 const L0=x.L(0),p=L0?k(t,0,L0.t1):1,px=lerp(1100,800,p),py=lerp(660,300,p),w=p<1;
 return bg+'<circle cx="1040" cy="'+f1(lerp(320,150,k(t,0,d)))+'" r="60" fill="#fff1b0" opacity=".9"/>'+FB(C.oldcaleb,px,py+(w?bob(t,0):0)+6,.22,{flip:w,arms:x.li===2?[150,-150]:(w?swing(t,0):[12,-12]),blink:blink(t,1)});};
SC.today=(t,d)=>'<rect width="1280" height="720" fill="#120c06"/>'+txt(640,390,'그리고, 오늘',110,'#ffd23f',0,k(t,.3,1.2)*(1-k(t,d-.8,d)));
SC.monday=(t,d,x)=>{let g=bgc('monday',()=>BG.room('#cdbfe0','#a88a68')+'<rect x="90" y="110" width="300" height="230" fill="#1c2448" stroke="'+L+'" stroke-width="5"/><path d="M240,110 V340 M90,225 H390" stroke="'+L+'" stroke-width="5"/>'+stars(.9).replace('<g ','<g clip-path="none" transform="translate(95,115) scale(.23)" ')+'<path d="M320,150 a22,22 0 1,0 16,40 a16,16 0 1,1 -16,-40z" fill="#fff6c8"/><rect x="760" y="470" width="480" height="22" fill="#8a5a32" stroke="'+L+'" stroke-width="3"/><rect x="790" y="492" width="18" height="150" fill="#6a4426" stroke="'+L+'" stroke-width="3"/><rect x="1190" y="492" width="18" height="150" fill="#6a4426" stroke="'+L+'" stroke-width="3"/>'+laptop(990,470,1,['신규 프로젝트','리더 공모'])+'<ellipse cx="1150" cy="468" rx="34" ry="8" fill="#3a3f48" stroke="'+L+'" stroke-width="3"/><path d="M1150,466 V372" stroke="#3a3f48" stroke-width="8"/><path d="M1146,382 L1196,382 L1236,470 H1066 L1106,382Z" fill="rgba(255,230,140,.25)" stroke="none"/><path d="M1108,382 L1124,330 H1176 L1192,382Z" fill="#e8c86a" stroke="'+L+'" stroke-width="3"/>');
 const sp=x.li===1?k(x.lt,0,2.5):0;
 g+='<g opacity="'+(sp*.35).toFixed(3)+'">'+hopper(560,330,lerp(2,7,sp),'#2a1e48')+'</g>';
 return g+BU(C.minjunSad,470,760,1.1,{talk:x.talk('minjun'),blink:blink(t,1)});};
SC.office=(t,d,x)=>{const g=bgc('office',()=>BG.room('#cfe0d6','#b5a48a')+'<rect x="70" y="90" width="300" height="200" fill="#bfe3ff" stroke="'+L+'" stroke-width="5"/><path d="M220,90 V290 M70,190 H370" stroke="'+L+'" stroke-width="5"/><rect x="820" y="400" width="420" height="160" fill="#e8e0d4" stroke="'+L+'" stroke-width="3"/><rect x="820" y="390" width="420" height="16" fill="#7a6a5a" stroke="'+L+'" stroke-width="3"/><rect x="1060" y="300" width="90" height="92" rx="8" fill="#3a3f48" stroke="'+L+'" stroke-width="3"/><circle cx="1105" cy="335" r="14" fill="#9aa2ac"/><rect x="900" y="340" width="40" height="50" rx="6" fill="#fff" stroke="'+L+'" stroke-width="3"/>');
 return g+FB(C.cow1,300,690,.46,{talk:x.talk('cowork1'),arms:x.talk('cowork1')?[12,-70]:[12,-12],blink:blink(t,1)})+FB(C.cow2,990,690,.46,{flip:true,talk:x.talk('cowork2'),arms:x.talk('cowork2')?[12,-70]:[12,-12],blink:blink(t,2)})+FB(C.minjunSad,640,690,lerp(.42,.36,k(t,0,d)),{blink:blink(t,3)});};
SC.cafe=(t,d,x)=>{const g=bgc('cafe',()=>'<defs>'+lg('cs','#ff9a5a','#ffd890',1)+'</defs><rect width="1280" height="720" fill="url(#cs)"/><circle cx="640" cy="380" r="110" fill="#fff0b0"/><path d="M0,470 V300 h110 v-80 h90 v140 h110 v-180 h100 v180 h90 v-100 h140 v180 h110 v-240 h100 v240 h110 v-80 h220 v220z" fill="#7a4a6a"/><path d="M0,470 H1280" stroke="'+L+'" stroke-width="3"/><rect y="470" width="1280" height="250" fill="#5a3a3a"/><rect x="0" y="0" width="1280" height="40" fill="#4a2e2e"/><path d="M320,0 V470 M960,0 V470" stroke="#4a2e2e" stroke-width="24"/>');
 return g+BU(x.li===2?V('minjun',{talkMouth:'smile'}):C.minjunSad,370,760,1.08,{talk:x.talk('minjun'),blink:blink(t,1)})+BU(C.sua,910,760,1.04,{flip:true,talk:x.talk('sua'),blink:blink(t,2)});};
SC.door=(t,d,x)=>{const p=k(t,0,(x.L(0)||{t1:5}).t1+.5),px=lerp(170,780,p),w=p<1,o=x.li===1?k(x.lt,0,2.5):0;
 const g=bgc('door',()=>BG.room('#d8e6f2','#a8b8c8')+'<text x="1000" y="80" text-anchor="middle" font-family="Jua,sans-serif" font-size="40" fill="#1b1410">면접실</text>');
 return g+'<rect x="880" y="110" width="240" height="450" fill="#fff6c8" stroke="'+L+'" stroke-width="5"/><path d="M880,560 L'+f1(560-300*o)+',720 H1280 L1120,560Z" fill="rgba(255,230,120,'+(.3+.4*o).toFixed(3)+')"/>'
  +'<ellipse cx="'+f1(px-200)+'" cy="700" rx="230" ry="22" fill="rgba(30,40,60,.22)"/>'+FB(V('minjun',{brow:'firm',mouth:'smile'}),px,700+(w?bob(t,0):0),.5,{talk:x.talk('minjun'),arms:w?swing(t,0):[12,-12],blink:blink(t,1)});};
SC.end=(t,d)=>{const z=lerp(1.12,1,k(t,0,d));return cam(z,640,300,'<g transform="translate(0,-230) scale(1.28)">'+JESUS+'</g>')+'<rect width="1280" height="720" fill="#120c06" opacity="'+(k(t,d-3.2,d-2.2)*.95).toFixed(3)+'"/>'+txt(640,360,'메뚜기와 거인',96,'#ffd23f',0,k(t,d-2.2,d-1.4))+txt(640,440,'민수기 13–14장',44,'#fff','Jua',k(t,d-1.9,d-1.2));};
