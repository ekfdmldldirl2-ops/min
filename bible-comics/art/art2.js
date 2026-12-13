/* Bust portrait generator: same drawing language as jesus.svg (head drawn in the same coordinates). */
function bust(c,uid,o){
 o=o||{};
 const L='#3a2416',id=k=>k+uid;
 const P=[];const p=s=>P.push(s);
 const sk=c.skin; // [light, base, shadow]
 p('<defs>'
  +'<linearGradient id="'+id('sky')+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+(c.sky||['#3a86dc','#cfe7fb'])[0]+'"/><stop offset="1" stop-color="'+(c.sky||['#3a86dc','#cfe7fb'])[1]+'"/></linearGradient>'
  +'<radialGradient id="'+id('sun')+'" cx="625" cy="210" r="300" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff"/><stop offset=".2" stop-color="#fffbe8" stop-opacity=".9"/><stop offset=".6" stop-color="#fff6d0" stop-opacity=".25"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>'
  +'<linearGradient id="'+id('sk')+'" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="'+sk[2]+'"/><stop offset=".45" stop-color="'+sk[1]+'"/><stop offset="1" stop-color="'+sk[0]+'"/></linearGradient>'
  +'<linearGradient id="'+id('hr')+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+c.hair[0]+'"/><stop offset=".6" stop-color="'+c.hair[1]+'"/><stop offset="1" stop-color="'+c.hair[2]+'"/></linearGradient>'
  +'<linearGradient id="'+id('cl')+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+c.cloth[0]+'"/><stop offset="1" stop-color="'+c.cloth[1]+'"/></linearGradient>'
  +(c.mantle?'<linearGradient id="'+id('mt')+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+c.mantle[0]+'"/><stop offset=".6" stop-color="'+c.mantle[1]+'"/><stop offset="1" stop-color="'+c.mantle[2]+'"/></linearGradient>':'')
  +(c.head==='scarf'||c.head==='helmet'?'<linearGradient id="'+id('hw')+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+c.wear[0]+'"/><stop offset="1" stop-color="'+c.wear[1]+'"/></linearGradient>':'')
  +'<clipPath id="'+id('eL')+'"><path d="M564,259 C575,247 597,246 608,256 C603,269 590,275 571,271 Z"/></clipPath>'
  +'<clipPath id="'+id('eR')+'"><path d="M635,254 C646,244 665,244 674,253 C669,265 656,270 639,267 Z"/></clipPath>'
  +'</defs>');
 // background
 if(o.bg!==false){p('<rect x="380" y="100" width="480" height="580" fill="url(#'+id('sky')+')"/>');
 p('<g fill="#fff" opacity=".2"><path d="M625,210 L470,100 L510,100Z"/><path d="M625,210 L600,100 L640,100Z"/><path d="M625,210 L740,100 L790,100Z"/><path d="M625,210 L880,180 L880,230Z"/><path d="M625,210 L880,360 L880,420Z"/><path d="M625,210 L380,200 L380,250Z"/><path d="M625,210 L380,330 L380,390Z"/></g>');
 p('<rect x="380" y="100" width="480" height="580" fill="url(#'+id('sun')+')"/>');
 p('<path d="M380,600 C470,585 560,590 640,600 C720,588 800,585 860,595 V680 H380Z" fill="'+c.ground+'"/>');}
 p('<g stroke="'+L+'" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">');
 const HS='<g transform="translate(615 330) scale(1.1) translate(-615 -330)">';
 // props behind
 if(!o.full&&c.prop==='staff')p('<path d="M800,700 V190 C800,150 840,140 850,170 C856,190 840,200 832,190" fill="none" stroke="#6b4423" stroke-width="12"/><path d="M800,700 V190" stroke="#8a5a32" stroke-width="4"/>');
 if(!o.full&&c.prop==='spear')p('<path d="M805,700 V170" stroke="#6b4423" stroke-width="11"/><path d="M805,110 L825,175 H785Z" fill="#c9cfd6"/><path d="M805,110 L825,175 H805Z" fill="#9aa3ad" stroke="none"/>');
 // back hair / back drape
 p(HS);
 if(c.head==='long')p('<path d="M555,150 C495,172 478,245 484,300 C468,330 492,356 478,386 C460,412 486,442 462,470 C448,490 472,505 450,518 C492,534 532,514 560,482 L665,480 C700,512 742,532 802,516 C780,500 798,480 776,460 C754,440 780,410 758,386 C738,360 764,330 748,300 C752,230 730,170 672,150 C640,138 588,138 555,150Z" fill="'+c.hair[0]+'"/>');
 if(c.head==='longf')p('<path d="M548,165 C498,186 486,260 490,340 C492,420 484,470 476,525 L774,525 C766,470 758,420 760,340 C764,250 742,180 690,158 C650,144 590,146 548,165Z" fill="'+c.hair[0]+'"/>');
 if(c.head==='short')p('<path d="M545,262 C530,200 560,138 625,136 C690,138 722,200 706,262 C700,282 694,292 692,302 L560,302 C552,292 548,278 545,262Z" fill="'+c.hair[0]+'"/>');
 if(c.head==='scarf')p('<path d="M550,158 C500,178 486,250 490,320 C492,392 476,442 458,505 L792,508 C770,442 752,392 748,322 C752,240 730,176 676,156 C640,142 590,142 550,158Z" fill="'+c.wear[1]+'"/>');
 p('</g>');
 // body
 const F=!!o.full,BY=F?1150:690;
 const body=F?(c.body==='robe'||!c.body?'M430,1150 C432,900 440,620 496,478 C538,460 568,452 592,450 L640,450 C682,453 722,462 762,482 C808,600 818,900 822,1150Z'
   :'M446,800 C440,660 448,540 496,478 C538,460 568,452 592,450 L640,450 C682,453 722,462 762,482 C804,540 812,660 806,800Z')
  :'M392,690 C400,580 432,508 496,478 C538,460 568,452 592,450 L640,450 C682,453 722,462 762,482 C818,510 842,590 850,690Z';
 if(F){
  if(c.prop==='staff')p('<path d="M'+(o.staffX||850)+',1170 V330 C'+(o.staffX||850)+',290 '+((o.staffX||850)+40)+',280 '+((o.staffX||850)+50)+',310 C'+((o.staffX||850)+56)+',330 '+((o.staffX||850)+40)+',340 '+((o.staffX||850)+32)+',330" fill="none" stroke="#6b4423" stroke-width="16"/>');
  if(c.prop==='spear')p('<path d="M860,1170 V250" stroke="#6b4423" stroke-width="16"/><path d="M860,150 L885,255 H835Z" fill="#c9cfd6"/><path d="M860,150 L885,255 H860Z" fill="#9aa3ad" stroke="none"/>');
  const sd=c.cloth[1];
  if(c.body==='shirt'){
   p('<path d="M462,790 L800,790 L792,1135 L660,1135 L634,880 L616,880 L590,1135 L470,1135Z" fill="'+(c.pants||'#2d3a4f')+'"/>');
   p('<path d="M625,800 V880" fill="none" stroke="#1a2230" stroke-width="3"/>');
   p('<path d="M462,1135 h132 l6,26 h-146z M656,1135 h136 l8,26 h-150z" fill="#2a1e18"/>');
  }else if(c.body==='armor'){
   p('<path d="M530,920 L520,1135 L600,1135 L606,920Z M650,920 L656,1135 L736,1135 L728,920Z" fill="url(#'+id('sk')+')"/>');
   p('<path d="M520,1020 L600,1020 L600,1135 L520,1135Z M656,1020 L736,1020 L736,1135 L656,1135Z" fill="'+c.cloth[0]+'"/>');
   p('<path d="M500,1135 h110 l4,24 h-120z M646,1135 h110 l6,24 h-122z" fill="#5a3a20"/>');
   for(let i=0;i<8;i++)p('<path d="M'+(462+i*40)+',800 h36 l-4,130 h-28z" fill="'+(i%2?c.cloth[1]:c.cloth[0])+'"/>');
  }else{
   p('<path d="M545,1150 h70 l4,18 h-80z M640,1150 h70 l6,18 h-82z" fill="#6b4423"/>');
  }
 }
 if(c.body==='armor'){
  p('<path d="'+body+'" fill="url(#'+id('cl')+')"/>');
  p('<path d="M470,560 H780 M455,610 H795 M445,660 H805'+(F?' M448,720 H800 M450,770 H802':'')+'" fill="none" stroke="#7a5a2a" stroke-width="3"/>');
  p('<path d="M560,470 L625,530 L690,470" fill="none" stroke="#7a5a2a" stroke-width="5"/>');
 }else{
  p('<path d="'+body+'" fill="url(#'+id('cl')+')"/>');
  p('<path d="M470,520 C450,580 440,640 438,'+BY+' M530,520 C522,590 520,640 522,'+BY+(F&&c.body!=='shirt'?' M700,800 C716,900 724,1000 730,1150 M600,820 C598,940 596,1040 596,1150':'')+'" fill="none" stroke="'+c.fold+'" stroke-width="3"/>');
  if(c.body==='shirt'){
   p('<path d="M566,452 L612,520 L662,452" fill="'+sk[1]+'"/>');
   p('<path d="M566,452 L586,500 L612,478 Z M662,452 L640,500 L612,478 Z" fill="'+c.cloth[0]+'"/>');
   p('<path d="M612,520 V'+(F?790:690)+'" fill="none" stroke="'+c.fold+'" stroke-width="3"/><circle cx="612" cy="560" r="4" fill="#fff"/><circle cx="612" cy="610" r="4" fill="#fff"/><circle cx="612" cy="660" r="4" fill="#fff"/>'+(F?'<circle cx="612" cy="710" r="4" fill="#fff"/><circle cx="612" cy="760" r="4" fill="#fff"/>':''));
  }else{
   p('<path d="M566,452 L612,545 L662,452 C640,460 590,460 566,452Z" fill="'+sk[2]+'"/>');
   if(o.torn)p('<path d="M612,545 l-10,30 l14,22 l-12,30 l10,24" fill="none" stroke-width="3"/>');
  }
  if(c.mantle){
   if(F){
    p('<path d="M688,462 C740,470 792,496 806,560 C818,700 822,900 816,1060 L700,1072 C708,900 706,600 680,470Z" fill="url(#'+id('mt')+')"/>');
    p('<path d="M690,468 L726,482 L520,770 L470,748Z" fill="url(#'+id('mt')+')"/>');
    p('<path d="M740,520 C760,640 770,860 770,1060 M690,470 C742,478 790,506 806,560" fill="none" stroke="'+c.mantle[2]+'" stroke-width="3"/>');
   }else{
    p('<path d="M688,462 C740,470 792,496 818,542 C838,582 846,630 850,690 L690,690 C700,610 700,530 680,470Z" fill="url(#'+id('mt')+')"/>');
    p('<path d="M690,468 L726,482 L540,690 L494,690Z" fill="url(#'+id('mt')+')"/>');
    p('<path d="M730,520 C760,580 772,640 778,690 M690,470 C742,478 790,506 818,552" fill="none" stroke="'+c.mantle[2]+'" stroke-width="3"/>');
   }
   p('<path d="M700,476 C748,486 788,512 812,556" fill="none" stroke="#fff" stroke-width="4" opacity=".35"/>');
  }
  if(F&&c.body!=='shirt')p('<path d="M450,750 C540,772 710,772 800,750 L801,768 C710,790 540,790 449,768Z" fill="'+(c.cord||'#7a4a22')+'"/>');
 }
 if(c.body==='armor')p('<ellipse cx="478" cy="505" rx="62" ry="40" fill="#b8893e" transform="rotate(-25 478 505)"/><ellipse cx="775" cy="505" rx="62" ry="40" fill="#a07a34" transform="rotate(25 775 505)"/>');
 // arms (full body)
 if(F){
  const A=o.arms||[12,-12],mod=c.body==='shirt';
  [[498,500,A[0]],[752,500,A[1]]].forEach(([x,y,a],i)=>{
   p('<g transform="translate('+x+','+y+') rotate('+a.toFixed(1)+')">');
   p(mod?'<path d="M-30,0 C-32,120 -32,220 -32,290 L32,290 C32,220 32,120 30,0Z" fill="url(#'+id('cl')+')"/>'
        :'<path d="M-36,0 C-42,120 -52,230 -60,300 L60,300 C52,230 42,120 36,0Z" fill="url(#'+id('cl')+')"/><ellipse cx="0" cy="300" rx="60" ry="14" fill="'+c.cloth[1]+'"/>');
   if(o.stone&&i===1)p('<circle cx="0" cy="380" r="34" fill="#9a9087"/>');
   p('<ellipse cx="0" cy="'+(mod?318:330)+'" rx="28" ry="36" fill="url(#'+id('sk')+')"/>');
   p('</g>');
  });
 }
 // head group
 p(HS);
 p('<path d="M578,368 C581,410 576,438 566,458 C595,466 635,466 662,456 C652,430 648,400 652,362Z" fill="url(#'+id('sk')+')"/>');
 p('<path d="M580,372 C600,410 630,412 652,376 L652,400 C630,425 598,425 580,400Z" fill="'+sk[2]+'" stroke="none" opacity=".8"/>');
 p('<path d="M553,262 C536,254 527,272 531,292 C535,312 546,324 558,318 Z" fill="'+sk[2]+'"/><path d="M548,276 C540,282 541,298 548,306" fill="none" stroke-width="1.8"/>');
 const face=c.female?'M550,236 C554,192 588,170 625,172 C664,174 690,202 692,242 C694,284 686,316 672,342 C658,368 638,386 616,388 C594,389 574,376 563,354 C551,330 546,296 548,264 Z'
  :'M548,232 C552,190 586,168 625,170 C665,172 691,200 693,240 C695,285 689,320 677,348 C665,378 641,398 614,400 C588,402 566,388 556,362 C546,336 544,295 546,262 Z';
 p('<path d="'+face+'" fill="url(#'+id('sk')+')"/>');
 p('<path d="M552,240 C549,290 552,335 566,368 C556,330 556,285 566,250Z" fill="'+sk[2]+'" stroke="none" opacity=".7"/>');
 p('<ellipse cx="575" cy="306" rx="16" ry="9" fill="#f09a8a" stroke="none" opacity="'+(c.female?.5:.32)+'"/><ellipse cx="665" cy="300" rx="13" ry="8" fill="#f09a8a" stroke="none" opacity="'+(c.female?.5:.32)+'"/>');
 // eyes
 const look=c.look||[0,0],fear=c.expr==='fear',ir=fear?7:(c.female?11:10);
 const eye=(shape,clip,cx,cy,lid,low)=>{
  if(o.blink){p('<path d="'+low+'" fill="none" stroke-width="4"/>');return;}
  p('<path d="'+shape+'" fill="#fff" stroke="none"/>');
  p('<g clip-path="url(#'+id(clip)+')" stroke="none"><circle cx="'+(cx+look[0])+'" cy="'+(cy+look[1])+'" r="'+ir+'" fill="'+c.iris+'"/><circle cx="'+(cx+look[0])+'" cy="'+(cy+look[1])+'" r="'+(ir*.5)+'" fill="#1e0f08"/><circle cx="'+(cx+look[0]+3)+'" cy="'+(cy+look[1]-4)+'" r="3" fill="#fff"/><circle cx="'+(cx+look[0]-4)+'" cy="'+(cy+look[1]+4)+'" r="1.5" fill="#fff"/></g>');
  p('<path d="'+lid+'" fill="none" stroke-width="'+(c.female?5:4.2)+'"/>');
  p('<path d="'+low+'" fill="none" stroke-width="1.5" stroke="#8a5a40"/>');
 };
 eye('M564,259 C575,247 597,246 608,256 C603,269 590,275 571,271 Z','eL',587,261,'M562,261 C574,246 598,244 610,256','M572,273 C585,277 597,274 604,267');
 eye('M635,254 C646,244 665,244 674,253 C669,265 656,270 639,267 Z','eR',655,257,'M633,256 C645,242 667,242 677,253','M641,269 C653,272 664,268 670,262');
 if(c.female)p('<path d="M562,258 l-8,-5 M565,253 l-6,-8 M676,251 l8,-5 M673,247 l6,-8" fill="none" stroke-width="2.4"/>');
 if(c.old)p('<path d="M556,272 l-8,4 M556,264 l-9,0 M684,262 l9,2 M682,270 l8,5 M574,282 C584,288 596,288 604,282 M640,278 C650,284 662,282 668,276" fill="none" stroke="#a86e4e" stroke-width="1.6"/>');
 if(o.tears!=null){const ph=o.tears%1;p('<path transform="translate(0,'+(ph*60)+')" d="M585,278 q-6,10 0,14 q6,-4 0,-14z M655,274 q-6,10 0,14 q6,-4 0,-14z" fill="#8fd3ff" stroke="#4a8ab8" stroke-width="1.2" opacity="'+(1-ph)+'"/>');}
 if(fear)p('<path d="M700,215 q7,12 0,16 q-7,-4 0,-16z" fill="#8fd3ff" stroke="#4a8ab8" stroke-width="1.5"/>');
 // brows
 const BR={kind:['M559,243 C573,228 596,225 610,233 L608,240 C595,234 576,236 563,248Z','M632,235 C646,224 667,223 680,232 L677,238 C665,232 648,233 635,241Z'],
  firm:['M559,236 C574,231 595,235 611,246 L608,253 C594,244 576,242 561,243Z','M631,246 C646,235 667,231 681,236 L680,243 C665,241 648,244 634,253Z'],
  fear:['M559,247 C574,240 592,231 608,223 L611,230 C595,238 578,246 562,253Z','M631,223 C648,231 666,240 681,247 L678,253 C664,246 646,238 629,230Z']};
 const br=BR[c.brow||'kind'];
 p('<path d="'+br[0]+'" fill="'+c.browC+'" stroke-width="'+(c.female?1.5:2.6)+'"/><path d="'+br[1]+'" fill="'+c.browC+'" stroke-width="'+(c.female?1.5:2.6)+'"/>');
 // nose
 p('<path d="M621,262 C619,284 613,300 615,313" fill="none" stroke-width="2" stroke="#b27352"/>');
 p(c.female?'<path d="M611,316 C616,320 624,320 629,315" fill="none" stroke-width="2"/>':'<path d="M607,318 C614,324 628,324 635,317" fill="none" stroke-width="2.2"/>');
 p('<ellipse cx="626" cy="306" rx="4" ry="6" fill="#ffe6d0" stroke="none"/>');
 // mouth (before beard)
 const MO={open:'<path d="M588,346 C604,353 636,350 652,340 C647,363 629,373 612,371 C597,369 589,359 588,346Z" fill="#6a2418"/><path d="M591,347 C606,353 634,351 649,342 L647,351 C633,357 607,358 593,354Z" fill="#fff" stroke="none"/><path d="M601,364 C612,369 628,368 638,362" fill="none" stroke="#c0605a" stroke-width="2.5"/>',
  smile:'<path d="M594,346 C608,357 632,356 646,343" fill="none" stroke-width="2.8"/><path d="M604,356 C614,360 626,360 634,355" fill="none" stroke="#c0605a" stroke-width="2"/>',
  firm:'<path d="M596,350 C610,355 630,354 644,346" fill="none" stroke-width="3"/>',
  fear:'<path d="M604,346 C612,340 628,340 636,346 C640,362 600,362 604,346Z" fill="#6a2418"/><path d="M606,345 C614,341 626,341 634,345 L633,349 C624,347 614,347 607,349Z" fill="#fff" stroke="none"/>',
  sweet:'<path d="M596,338 C608,352 630,352 642,336 C636,350 626,356 618,356 C608,356 600,350 596,338Z" fill="#b0403e"/><path d="M599,339 C610,346 628,346 639,338 L638,342 C628,348 610,348 600,343Z" fill="#fff" stroke="none"/>'};
 p(MO[o.talk?(c.talkMouth||'open'):(c.mouth||'smile')]);
 // beard
 if(c.beard){
  const bc=c.beard;
  if(c.beardType==='long')p('<path d="M552,320 C548,400 560,470 590,520 C600,540 612,556 618,566 C626,552 640,536 650,516 C676,466 690,400 690,320 C680,350 668,372 650,384 C632,394 604,394 586,384 C570,374 558,352 552,320Z" fill="'+bc[0]+'"/><path d="M590,420 C596,460 604,500 612,540 M630,420 C634,460 636,500 628,540 M570,400 C576,440 586,480 600,510 M660,400 C660,440 654,480 642,510" fill="none" stroke="'+bc[1]+'" stroke-width="2.4"/>');
  p('<path d="M547,296 C551,338 560,372 580,394 C600,416 632,418 654,400 C674,383 687,350 692,296 C686,320 677,340 667,354 C655,373 640,383 620,385 C600,386 582,376 571,359 C561,343 554,322 547,296Z" fill="'+bc[0]+'"/>');
  p('<path d="M596,370 C607,382 630,382 642,370 C638,394 604,394 596,370Z" fill="'+bc[0]+'"/>');
  p('<path d="M565,355 l6,10 M578,375 l5,9 M600,392 l2,9 M625,394 l-1,9 M648,382 l-4,9 M668,360 l-5,9" fill="none" stroke="'+bc[1]+'" stroke-width="2"/>');
  p('<path d="M582,342 C595,329 610,331 620,338 C630,330 647,329 658,337 C649,336 633,340 620,344 C607,341 594,340 582,342Z" fill="'+bc[0]+'"/>');
 }
 // front hair / headwear
 const HR='url(#'+id('hr')+')';
 if(c.head==='long'){
  p('<path d="M546,216 C551,160 600,134 642,140 C692,148 714,192 706,242 C690,196 656,172 619,171 C585,173 560,192 546,216Z" fill="'+HR+'"/>');
  p('<path d="M617,170 C590,172 561,191 549,230 C541,262 541,300 531,340 C521,382 502,422 491,472 C478,430 487,380 493,330 C499,268 519,200 560,168 C581,156 606,157 617,170Z" fill="'+HR+'"/>');
  p('<path d="M620,171 C652,169 686,192 699,234 C706,272 706,312 716,352 C726,392 746,432 762,474 C731,442 712,402 700,362 C690,322 692,272 681,237 C671,206 646,186 620,171Z" fill="'+HR+'"/>');
  p('<path d="M538,262 C516,302 534,342 513,382 C498,412 510,442 494,474 C516,452 529,422 531,392 C535,352 524,302 538,262Z" fill="'+c.hair[1]+'"/><path d="M700,282 C722,322 708,362 730,402 C744,432 736,462 752,492 C729,470 719,442 717,412 C713,372 721,322 700,282Z" fill="'+c.hair[2]+'"/>');
  p('<g fill="none" stroke="'+c.hairHi+'" stroke-width="3" opacity=".85"><path d="M600,150 C580,175 565,210 560,250"/><path d="M640,148 C668,165 688,195 694,230"/><path d="M530,300 C520,340 525,380 505,430"/><path d="M712,320 C720,360 716,400 738,450"/></g>');
 }
 if(c.head==='longf'){
  p('<path d="M548,240 C536,300 540,380 520,470 C515,492 508,508 500,525 L538,525 C550,470 558,380 558,300Z" fill="'+HR+'"/><path d="M702,240 C714,300 710,380 730,470 C735,492 742,508 750,525 L712,525 C700,470 692,380 692,300Z" fill="'+HR+'"/>');
  p('<path d="M544,262 C536,186 582,148 628,148 C678,150 716,186 706,262 L694,244 C684,222 670,208 656,202 C644,222 622,232 598,236 C580,244 562,252 544,262Z" fill="'+HR+'"/>');
  p('<path d="M572,180 C600,166 650,166 680,182" fill="none" stroke="'+c.hairHi+'" stroke-width="6" opacity=".7"/>');
 }
 if(c.head==='short'){
  p('<path d="M546,250 C540,186 584,146 628,146 C676,148 714,186 704,250 L692,234 L684,252 L670,226 L652,248 L640,222 L624,248 L612,220 L596,244 L586,222 L570,248 L560,230Z" fill="'+HR+'"/>');
  p('<path d="M580,168 C604,156 648,156 672,170" fill="none" stroke="'+c.hairHi+'" stroke-width="5" opacity=".7"/>');
 }
 if(c.head==='scarf'){
  const W='url(#'+id('hw')+')';
  p('<path d="M546,236 C536,292 540,362 520,442 C514,468 504,488 494,502 L542,506 C552,452 556,382 556,302 C556,272 552,252 546,236Z" fill="'+W+'"/>');
  p('<path d="M704,236 C716,292 712,362 732,442 C738,468 748,488 758,502 L712,506 C700,452 696,382 696,302 C696,272 700,252 704,236Z" fill="'+W+'"/>');
  p('<path d="M540,246 C540,172 588,138 626,138 C670,138 712,172 710,246 C694,206 662,188 624,188 C586,188 556,206 540,246Z" fill="'+W+'"/>');
  p('<path d="M542,232 C580,206 670,204 708,232 L706,246 C668,220 582,222 544,248Z" fill="'+c.cord+'"/>');
  p('<path d="M570,170 C590,200 596,190 600,150 M660,150 C664,180 672,190 690,178" fill="none" stroke="'+c.wear[1]+'" stroke-width="2"/>');
 }
 if(c.head==='helmet'){
  p('<path d="M538,250 C534,162 584,128 625,128 C672,128 718,162 712,250 C694,236 662,228 625,228 C588,228 556,236 538,250Z" fill="url(#'+id('hw')+')"/>');
  p('<path d="M538,250 C556,236 588,228 625,228 C662,228 694,236 712,250 L712,262 C694,248 662,240 625,240 C588,240 556,248 538,262Z" fill="'+c.wear[1]+'"/>');
  p('<path d="M618,236 H632 L630,300 H620Z" fill="'+c.wear[1]+'"/>');
  p('<path d="M560,150 C590,120 660,118 692,150" fill="none" stroke="#ffe2a0" stroke-width="5" opacity=".7"/>');
  p('<path d="M600,132 C590,80 640,60 680,80 C650,86 640,100 650,128Z" fill="#b8302a"/>');
 }
 p('</g></g>');
 if(o.bg===false)return '<g>'+P.join('')+'</g>';
 return '<svg viewBox="380 100 480 580" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+c.name+' 초상">'+P.join('')+'</svg>';
}
