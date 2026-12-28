// Six narrated, seekable scenes. Position is measured in steps, from 0 to 4.
function drawLesson(c,index,t,lang,dx=0,dy=0,quiet=false){
 const {PI,tau,sin,cos,abs,sqrt,min,max,pow,mint,amber,ice,white,lilac,rose,steel,clamp,mix,smooth,blend,seq,fill,path,ball,glow,text,rotation,firmament}=Studio;
 const say=(jp,en)=>lang?en:jp;
 const write=(s,x,y,sz=20,col=white,weight=500,align='center',mono=false)=>text(c,s,x,y,sz,col,weight,align,mono);
 const stroke=(P,col,w=1,b)=>path(c,P,col,w,b);
 const seg=(x,y,X,Y,col,w=1)=>stroke([[x,y],[X,Y]],col,w);
 function tile(x,y,w,h,r,face,edge,width=1){
    c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,r);
    if(face)fill(c,face);
    if(edge){c.lineWidth=width;c.strokeStyle=edge;c.stroke()}
 }
 const chip=(s,x,y,col=mint,w=116)=>{tile(x,y,w,40,20,'#0d2333',col+'77');write(s,x,y,20,col,600)};
 const dim='#7897ab6e';
 const step=min(3,Math.floor(t)),u=t-step,during=(a,b)=>smooth((t-a)/(b-a));
 c.clearRect(0,0,720,448);c.save();c.lineCap='round';c.lineJoin='round';
 firmament(c,720,448,t*9,160,.34);
 glow(c,370,230,251,'#135471',.28);
 function point(x,y,r,col,on=true){
   if(on)glow(c,x,y,r*2.6,col,.36);
   ball(c,x,y,r,col);ball(c,x-r*.18,y-r*.25,r*.5,'#ffffff58')
 }
 if(index===0){
   const f=during(.65,1.11)-during(1.89,2.31)+during(2.75,3.18);
   const a=t>=2.335?1:0;
   const b=1-f;
   const yaw=(.46+dx+(quiet?0:.076*sin(t*5.1)))*b,pitch=(-.45+dy+.07*cos(5*t))*b;
   const rotate=rotation(yaw,pitch);
   const cells=[],rows=[[],[]];
   for(let i=0;i<8;i++){
     let x=i>>2,y=(i>>1)&1,z=i&1;
     let row=a?y:x,col=(a?x:y)*2+z;
     let value=(1+x)*(1+y+z+2*y*z);rows[row][col]=value;
     let [X,Y,Z]=rotate([x-.5,y-.5,z-.5].map((v,j)=>v*(146+((a===j)?26*sin(PI*f):0))));
     let cx=360+X*b+(col-1.5)*127*f,cy=214+6*f+Y*b+(row-.5)*120*f;
     const tone=row?amber:mint, edge=row?'#ffa85f':'#6eeed7';
     const hot=col===1&&a&&t>3.2;
     if(f>.02&&f<.98){
       let p=rotation(.5+dx,-.45+dy)([x-.5,y-.5,z-.5].map(v=>146*v));
       seg(360+p[0],214+p[1],cx,cy,tone+'58',1.4);
     }
     cells.push({z:Z*b,paint(){
       for(let d of [0,1,2]){
         let N=rotate([+(d===0),+(d===1),+(d===2)]);
         if(abs(N[2])<.0001)continue;
         const face=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([u,v])=>{
           let V=[0,0,0];V[d]=Math.sign(N[2]);V[(d+1)%3]=u;V[(d+2)%3]=v;
           let [U,VV]=rotate([V[0]*(38+17*f),V[1]*(38+10*f),V[2]*38*b]);return [cx+U,cy+VV]
         });
         let grad=c.createLinearGradient(cx-56,cy-64,cx+48,cy+61);
         grad.addColorStop(0,row?['#904421','#d58c46','#a75926'][d]:['#04505f','#288f95','#087783'][d]);
         grad.addColorStop(1,row?'#371d1b':'#061c2e');
         stroke(face,hot?white:edge,hot?2.9:1.35,grad);
         stroke(face.map(P=>blend(P,[cx,cy],.10)),tone+'3f',.8);
       }
     },tag(){
       if(hot)glow(c,cx,cy,48,tone,.34);
       ball(c,cx,cy,22,'#071620dd');c.beginPath();c.arc(cx,cy,22,0,tau);c.strokeStyle=tone+'99';c.lineWidth=1.2;c.stroke();
       write(value,cx,cy+1,27,white,650);
     }});
   }
   cells.sort((a,b)=>a.z-b.z);
   for(const v of cells)v.paint();for(const v of cells)v.tag();
   const rank=rows[1].every((n,i)=>n*rows[0][0]===rows[0][i]*rows[1][0])?1:2;
   if(f>.94){
     for(let i=0;i<2;i++)write('XY'[a]+' = '+i,63,160+120*i,20,i?amber:mint,600);
     for(let i=0;i<4;i++){
       const x=360+(i-1.5)*127;
       const good=rows[1][i]===rows[0][i]*2;
       write(good?'× 2':'× 2.5',x,344,21,good?mint:amber,600)
     }
     chip(say('ランク ','Rank ')+rank,360,60,rank===1?mint:amber,166);
     write(rank===1?'1 × 2 = 2      2 × 2 = 4      5 × 2 = 10':'2 × 2 = 4   ≠   5',360,403,25,white,550)
   }else{
     const view=rotation(yaw,pitch);
     ['X','Y','Z'].forEach((k,i)=>{
       let [x,y]=view(seq(3,j=>i===j?58:0));seg(65,67,65+x,67+y,i===a?amber:steel,2);
       write(k,65+1.35*x,67+1.35*y,19,i===a?amber:white,600)
     });
     write(a?say('上下に分ける','Split top to bottom'):say('左右に分ける','Split left to right'),360,426,21,white,550)
   }
 }
 if(index===1){
   const words=['ABCABC','AABBCC'],f=during(2.04,2.65),old=[0,2,4,1,3,5];
   const k=t<1.96?Math.round(3*during(.09,.95)):t<2.67?0:Math.min(5,1+Math.floor(5*during(2.71,3.7)));
   const xpos=i=>90+108*i;
   const pts=old.map((goal,i)=>[xpos(mix(i,goal,f)),235+sin(f*PI)*(i-goal)*30]);
   const hues=[mint,amber,lilac];
   let hits=0;
   for(let i=0;i<3;i++){
     let a=pts[i],b=pts[i+3];let s=(1-f)*i+f*old[i],e=(1-f)*(i+3)+f*old[i+3];
     let active=(s<k&&e>=k);if(active)hits++;
     let arc=seq(51,j=>{let u=j/50;return [mix(a[0],b[0],u),mix(a[1],b[1],u)-sin(u*PI)*mix(137,81,f)]});
     for(let l=0;l<3;l++)stroke(arc,hues[i]+['11','30',active?'ff':'ac'][l],[17,7,2.6][l]);
     const dot=arc[Math.floor(((t*2+i*.24)%1)*50)];point(...dot,4,hues[i]);
   }
   pts.forEach(([x,y],i)=>{
     const color=hues[i%3];tile(x,y,70,72,15,'#102537',color,1.8);
     write('ABCABC'[i],x,y,32,color,600)
   });
   if(t<1.96||t>=2.67){
     const x=xpos(k)-54; c.setLineDash([6,6]);seg(x,55,x,295,white,1.8);c.setLineDash([]);point(x,55,4,white);
     write(say('読み取り位置','Cut'),max(66,x),30,19,white,600)
   }else{
     write(words[0],235,52,25,ice,500,'center',true);
     seg(314,52,406,52,mint,2.4);stroke([[396,43],[406,52],[396,61]],mint,2.4);
     write(words[1],485,52,25,ice,500,'center',true);
   }
   const size=2**hits;
   for(let j=0;j<8;j++){let x=360+(j-3.5)*70;tile(x,342,60,41,8,j<size?'#1c484f':'#101e2b',j<size?mint:dim);
     if(j<size)write(hits?j.toString(2).padStart(hits,'0'):'–',x,343,20,mint,600,'center',!!hits)}
   write(say('線をまたぐペア '+hits+'組　·　記憶 '+size+'通り',hits+' open '+(hits===1?'pair':'pairs')+'    ·    '+size+' memory '+(size===1?'state':'states')),360,403,24,white,550)
 }
 if(index===2){
   const k=Math.round(32+9*during(.99,2.1)+during(2.88,3.07));
   const P=binTail(64,k),e=sqrt(P),x=i=>61+i*9.5;
   const grad=c.createLinearGradient(0,159,0,348);
   grad.addColorStop(0,mint);grad.addColorStop(1,'#1b8596');
   for(let j=0;j<5;j++){let y=345-j*48;seg(55,y,665,y,dim,.6)}
   let mass=2**-63;
   for(let i=0;i<64;i++){
     const h=mass*1850*(.15+.85*during(-.32+i*.009,.18+i*.009));mass*=(63-i)/(i+1);
     const tone=i>=k?amber:mint;
     if(h>1){tile(x(i),345-h/2,7.5,h,2,i>=k?amber:grad);if(h>3)ball(c,x(i),345-h,2.5,tone)}
     if(i%8===0||i===63)write(i,x(i),369,18,steel)
   }
   const cut=x(k)-4.8;
   seg(cut,131,cut,348,white,1.6);point(cut,345,4,amber);
   chip('k = '+k,cut,129,white,114);
   write(say('表の回数','Number of heads'),360,412,20,steel);
   write(say('表が '+k+' 回以上','At least '+k+' heads'),182,38,19,amber,550);
   write((P*100).toFixed(3)+'%',182,81,36,amber,600,'center',true);
   seg(307,67,413,67,ice,1.7);
   stroke([[405,60],[413,67],[405,74]],ice,1.7);
   write(say('平方根','Square root'),360,40,18,ice,550);
   point(311+96*((t*1.2)%1),67,3.3,amber);
   write(say('相対誤差の下限','Relative error floor'),534,38,19,white,550);
   write((e*100).toFixed(2)+'%',534,81,38,e<.1?mint:white,600,'center',true);
   if(step>=2){
     // The 41st bar leaves the gold tail when k moves from 41 to 42.
     const ax=x(41),ay=345-(binTail(64,41)-binTail(64,42))*1850;
     stroke([[ax,ay-2],[ax+36,ay-24],[ax+48,ay-24]],k===41?amber:mint,1.4);
     point(ax,ay,4,k===41?amber:mint);
     write('41',ax+64,ay-24,20,k===41?amber:mint,600);
     write('k = 41',544,182,18,steel);write('k = 42',544,242,18,steel);
     const p=i=>(100*sqrt(binTail(64,i))).toFixed(2)+'%';
     write(p(41)+' > 10%',544,208,21,k===41?amber:steel,650);
     write(p(42)+' < 10%',544,268,21,k===42?mint:steel,650);
   }
 }

 if(index===3){
   const toRing=during(1.2,1.91);
   const r=rotation(.48+t*.43+dx,.34+.25*sin(t*2)+dy);
   const route=[1,3,2,6,4,12,8,9],rot=t*.61;
   const pts=seq(16,n=>{
     let [x,y,z,w]=seq(4,i=>(n>>i&1?1:-1));
     let h=x*cos(rot)+w*sin(rot),l=-x*sin(rot)+w*cos(rot);
     let [a,b,d]=r([h,y,z]);
     let s=87/(1-l*.159);
     const k=route.indexOf(n);
     const angle=k*tau/8-PI/2;
     let P=[360+s*a,222+s*b,d];
     return k<0?P:blend(P,[360+239*cos(angle),221+173*sin(angle),0],toRing)
   });
   const fade=1-.92*during(.85,1.13);
   for(let i=0;i<16;i++)for(let j=0;j<4;j++){
     if((i>>j)&1)continue;
     const n=i+(1<<j);
     const good=route.includes(i)&&route.includes(n);
     c.globalAlpha=good?.7:fade;
     stroke([pts[i],pts[n]],good&&step>0?mint:'#649abc',good&&step>0?2.1:1.5)
   }
   c.globalAlpha=1;
   const progress=8*during(1.99,2.96);
   for(let i=0;i<8;i++){
     const v=clamp(progress-i),P=pts[route[i]],Q=blend(P,pts[route[(i+1)%8]],v);
     if(v>0){stroke([P,Q],amber+'26',14);stroke([P,Q],amber,3.7);if(v<1)point(Q[0],Q[1],8,amber)}
   }
   pts.forEach(([x,y,z],i)=>{
     const n=route.indexOf(i);
     c.globalAlpha=n<0?fade:1;const col=n<0?ice:progress>=n&&step>=2?amber:mint;
     if(n<0||t<1.01)point(x,y,7+z*1.9,col);
     else{const rad=9+18*during(1,1.95);ball(c,x,y,rad+2,col);ball(c,x,y,rad,'#0c2231');
       if(rad>21)write(['A','AB','B','BC','C','CD','D','DA'][n],x,y,22,col,600)}
   });c.globalAlpha=1;
   if(toRing>.95){
     write(say('選んだ点　8個','8 vertices'),360,201,21,ice);
     write(step===3?say('近道　0本','0 shortcuts'):say('進んだ辺　'+Math.floor(progress)+'本',Math.floor(progress)+' / 8 edges'),360,244,27,amber,650);
   }else chip(say('点 16　辺 32','16 vertices · 32 edges'),360,416,white,260)
 }
 if(index===4){
   const roots=[11,13,17,19,23],far=[1361,1367,1373,1381,1399];
   const val=1.30638;
   if(t<1){
     // This finite decimal generates three prime floors, then an even floor.
     const a=during(.06,.46),b=during(.40,.57);
     write('x = '+val,360,58,30,ice,600);
     const w=v=>87+(v-1)*273;
     for(let j=0;j<2;j++){
       const x=w(j+1);
       tile(x+136.5,238,273,74,0,j?'#4c362a':'#12333f',j?amber+'93':mint+'88',1.5);
       write(say('整数部分 ','Floor ')+(1+j),x+136.5,238,23,j?amber:mint,600);
     }
     for(let i=0;i<=20;i++){
       const x=87+i*27.3;
       seg(x,277,x,i%10===0?302:288,steel,i%10===0?2:1.3);
       if(i%10===0)write(1+i/10,x,325,24,white,650)
     }
     let P=w(mix(val,val**3,a)),tone=a<.5?mint:amber;
     seg(P,170,P,278,tone,2.6);
     point(P,184,7,tone);
     write(a<.01?'x':a<1?'× '+val+'²':'x³ = '+(val**3).toFixed(7).slice(0,-1)+'…',P,137,25,tone,650);
     if(b>.01){c.globalAlpha=b;chip(say('2 は素数','2 is prime'),360,394,amber,181);c.globalAlpha=1}
     c.restore();return
   }
   const levels=[{x:72,v:['x']},{x:232,v:[2]},{x:427,v:roots},{x:627,v:far}];
   const rise=1,r=during(.91,1.33),q=during(1.62,2.09),jump=during(2.21,2.82);
   const loc=(j,i)=>[levels[j].x,j<2?213:95+60*i];
   const alpha=[1-jump,1,r,q];
   for(let j=1;j<=3;j++){
     const [x,y]=loc(j-1,0);
     const f=[0,rise,r,q][j];
     levels[j].v.forEach((_,i)=>{
       const [X,Y]=loc(j,i);
       if(!f)return;
       const tr=seq(61,k=>[mix(x,X,k/60),mix(y,Y,smooth(k/60))]);
       c.globalAlpha=alpha[j-1]*(i?.54:1);
       const lead=tr.slice(0,Math.ceil(f*60)+1);
       if(!i){stroke(lead,amber+'2a',13);point(...lead[Math.floor((lead.length-1)*((t*2.2)%1))],5,amber)}
       stroke(lead,i?'#659ab6':amber,i?1.3:2.6);
     })
   }
   levels.forEach(({v,x},j)=>{
     c.globalAlpha=alpha[j];
     write(['x','⌊x³⌋','⌊x⁹⌋','⌊x²⁷⌋'][j],x,36,24,ice,550);
     v.forEach((value,i)=>{
       const [X,Y]=loc(j,i);
       tile(X,Y,j===3?94:76,43,19,i?'#112436':'#493325',i?steel:amber,i?1:2);
       write(value,X,Y+1,24,i?white:amber,600)
     });
     if(j===3)write('⋮',x,362,23,steel)
   });
   c.globalAlpha=1;
   if(jump>.01){
     c.globalAlpha=jump;
     chip(say('ここから','Start here'),231,137,mint,147);
     seg(231,158,231,185,mint,2);
     write('x  →  x³',76,214,24,mint,600);c.globalAlpha=1
   }
   if(step===1){
     write('x⁹ = 11.08219…',164,313,21,amber,600);
     write(say('次の候補は 8 以上 27 未満の素数','The next prime must lie in [8, 27).'),360,406,23,white,550)
   }else if(step===2){
     write('x²⁷ = 1361.05952…',164,313,21,amber,600);
     write(say('2 を飛ばす　　11 → 1361 → …','Skip 2      11 → 1361 → …'),360,406,23,white,550)
   }else{
     write('⌊x⁸¹⌋ = 2,521,339,684',175,314,23,rose,600);
     write(say('偶数なので、ここで途切れます','An even number ends this run.'),360,406,23,rose,550)
   }
 }
 if(index===5){
   const time=2*during(0,.9)+2*during(.94,1.4)+12*during(1.84,2.43)+240*during(2.87,3.49);
   const periods=[2,4,16,256];
   const count=periods.filter(p=>abs(Math.round(time/p)-time/p)<1e-8).length;
   write(say('時刻 ','Time  ')+(Number.isInteger(time)?time:time.toFixed(2)),360,43,29,white,600);
   periods.forEach((p,i)=>{
     const x=107+i*169,y=208;
     const a=time/p*tau-PI/2,hit=abs(Math.round(time/p)-time/p)<1e-8;
     const col=hit?mint:[ice,lilac,rose,amber][i],pos=(a,r)=>[x+cos(a)*r,y+sin(a)*r];
     glow(c,x,y,105,col,.20);
     for(let j of [79,72,60,50]){
       c.beginPath();c.arc(x,y,j,0,tau);c.strokeStyle=col+(j===72?'b9':'48');c.lineWidth=1.1;c.stroke()
     }
     for(let j=0;j<60;j++){let q=j*tau/60;stroke([pos(q,j%5===0?59:65),pos(q,69)],col,j%5===0?1.7:.6)}
     for(let j=0;j<22;j++){
       const alpha=(22-j)/22;c.globalAlpha=alpha*.55;stroke([pos(a-.068*j,53),pos(a-.068*(j+1),53)],col,3.5)
     }
     c.globalAlpha=1;stroke([pos(a,-11),pos(a,53)],col,3);point(...pos(a,53),5,col);ball(c,x,y,4,white);
     point(x,y-74,5.2,hit?mint:steel);
     write(say('周期 ','Period ')+p,x,319,21,col,600)
   });
   chip(say('真上に揃った針　'+count+' / 4',count+' / 4 at the top'),360,392,mint,292);
 }
 c.restore()
}

