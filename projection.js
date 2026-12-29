// Minimal flattening tests, TensorFlatteningTests/Construction.lean, exampleCode.
// Encode each of the 64 axis labels as three pairs of bits. Each of
// the resulting 15 columns is one bipartition of the axes.
const cuts64=Array.from({length:64},(_,axis)=>{
 const a=axis>>4,b=(axis>>2)&3,c=axis&3;
 const rot=x=>((x&1)<<1)^((x>>1)^(x&1));
 const digits=[a,c,a^b^c,a^rot(b)^rot(rot(c)),a^rot(rot(b))^rot(c)];
 return digits.flatMap(x=>[x>>1,x&1,(x>>1)^(x&1)])
});

// Six narrated, seekable scenes. Position is measured in steps, from 0 to 4.
function drawLesson(c,index,t,lang,dx=0,dy=0,quiet=false,precision=null){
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
   const {at,first,maxima,kappa,vStar,phase}=ReturnModel;
   // q/x^(2^i) falls rapidly. The final visible distance bounds the whole tail.
   if(step<2){
     const q=step?4:9,d=at(q),epsilon=.34,x=v=>212+v*900;
     const hue=d.error>epsilon?rose:mint;
     chip('$q='+q+'$',110,42,white,136);
     const exact=q===4?'\\tfrac{1}{3}':'\\tfrac{256}{729}';
     write('$E_{3/2}('+q+')='+exact+'$',354,42,26,hue,600);
     write('$\\varepsilon=0.34$',600,43,22,amber,600);
     const right=x(epsilon);
     c.fillStyle='#70dfc412';c.fillRect(212,100,right-212,243);
     for(let a=0;a<=5;a++){
       const xx=x(a/10);seg(xx,100,xx,343,dim,1);
       write((a/10).toFixed(1),xx,84,18,steel)
     }
     c.setLineDash([4,4]);seg(right,100,right,348,amber,2.3);c.setLineDash([]);
     d.row.forEach(({error},i)=>{
       const y=127+i*61,end=x(error),h=error>epsilon?rose:mint;
       const term='\\Bigl\\lVert\\,'+q+'\\left(\\frac{2}{3}\\right)^{'+(2**i)+'}\\,\\Bigr\\rVert';
       write('$'+term+'$',103,y,23,white,500);
       const p=step?1:during(.12*i,.12*i+.22);
       seg(212,y,662,y,'#a6d3f019',6);
       seg(212,y,x(error*p),y,h+'55',15);seg(212,y,x(error*p),y,h,4);
       point(x(error*p),y,6,h);
       if(p>.9)write(error===0?'0':error.toFixed(3),end+21,y,20,h,600,'left')
     });
     if(step===0){
       write(say('最初の2項は整数でも、4項目で許容誤差を超える','Both initial terms are integers. Entry four exceeds $\\varepsilon$.'),360,395,21,white,500)
     }else{
       for(let j=0;j<4;j++){
         const x=114+165*j;write('$q='+(j+1)+'$',x,382,19,steel);
         write(maxima[j].toFixed(4),x,414,23,j<3?rose:mint,600)
       }
     }
   }else if(step===2){
     const eps=precision??(u<.39?34:33),r=first(eps);
     const x=q=>67+7.31*q,y=e=>340-(e-.12)*625;
     const e=eps/100;
     chip('ε = '+e.toFixed(2),138,42,amber,160);
     write(say('最小の倍率','Least multiplier'),366,47,22,white);
     chip('q = '+r.q,586,47,mint,169);
     c.fillStyle='#70dfc414';c.fillRect(73,y(e),607,340-y(e));
     for(const v of [.2,.3,.4,.5]){
       seg(72,y(v),680,y(v),dim);write(v.toFixed(1),45,y(v),19,steel)
     }
     write('E(q)',38,76,18,white);
     seg(72,y(e),680,y(e),amber,2.4);
     for(let i=1;i<=81;i++){
       const h=maxima[i-1],a=i===r.q?mint:h<=e?ice:h>.45?'#6e8798':rose;
       if(i>1)seg(x(i-1),y(maxima[i-2]),x(i),y(h),'#7790a030');
       if(i===r.q)seg(x(i),y(h),x(i),340,a,2);
       point(x(i),y(h),i===r.q?8:i===4?5:3.45,a,i===r.q||i===4);
     }
     for(let q of [4,16,32,45,60,72,81])write(q,x(q),353,20,q===4||q===45?white:steel,600);
     write('q',696,353,21,white);
     write('$E(4)=\\tfrac{1}{3}'+(eps===34?'\\le':'>')+e.toFixed(2)+'$',eps===34?360:187,404,eps===34?26:22,eps===34?mint:rose,650);
     if(eps===33)write('E(45) ≈ 0.2442  ≤  0.33',526,404,22,mint,650)
   }else{
     const x=v=>133+(v-.5)*1006,y=r=>325-(r-kappa)*209;
     const left=2+1/vStar,right=left+1;
     write(say('定理 1.1    精度の列に沿った極限','Theorem 1.1    Limit along a sequence of precisions'),360,33,21,ice,550);
     write('$\\lim_{j\\to\\infty} \\log R_x(t_j)/t_j\\qquad t_j=v\\cdot 2^j\\log 3$',360,70,23,white,550);
     for(let val of [kappa,4,kappa+1]){seg(133,y(val),643,y(val),dim,1);write(val.toFixed(3),82,y(val),21,steel)}
     c.setLineDash([4,5]);seg(x(vStar),y(left),x(vStar),y(right),amber,1.7);c.setLineDash([]);
     const curve=(a,b,delta,color)=>{const p=seq(70,j=>{const v=mix(a,b,j/69);return [x(v),y(2+1/v+delta)]});stroke(p,color+'28',13);stroke(p,color,3.6)};
     curve(.5,vStar,0,mint);curve(vStar,1,1,ice);
     for(const [v,z,tone,open] of [[.5,4,mint,1],[vStar,left,mint,0],[vStar,right,ice,1],[1,4,ice,0]]){
       ball(c,x(v),y(z),7,tone);if(open)ball(c,x(v),y(z),4.8,'#0d1c2b')
     }
     const v=.5+.5*(.01+.99*smooth(u));
     point(x(v),y(phase(v)),7,white);
     for(const w of [.5,vStar,.8,1])write(w===vStar?'v* ≈ 0.651':w.toFixed(1),x(w),355,20,w===vStar?amber:steel,550);
     write('v',679,354,21,white);
     write(say('集積値の区間','Limit points')+'　$[3.536\\ldots,4.536\\ldots]$',360,409,24,mint,600)
   }
 }
 if(index===1){
   const names=['0000','0011','1100','1111'],cols=[mint,amber,ice,lilac];
   const pos=(i,j)=>[255+70*i,141+65*j];
   const f=during(.55,1.15),h=during(1.95,2.45);
   if(step<3){
     const changed=t>=2.13;
     write(step===0?'T(i, j, k, l) = [i = j] · [k = l]':changed?'ik   |   jl':'ij   |   kl',360,40,27,white,600);
     const words=['00','01','10','11'];
     // The canvas tiles move underneath the MathML overlay. Use the tile
     // positions to suppress obscured zero labels, even during a transition.
     const width=mix(203,63,f),height=mix(110,56,f);
     const ones=seq(4,n=>{
       const row=n>>1,col=n%2;
       const origin=[230+col*260,160+row*145];
       return blend(origin,blend(pos(3*col,3*row),pos(n,n),h),f)
     });
     c.globalAlpha=f;
     for(let i=0;i<4;i++){
       write(words[i],pos(i,0)[0],88,20,steel,600);
       write(words[i],190,pos(0,i)[1],20,steel,600);
       for(let j=0;j<4;j++){
          const [x,y]=pos(i,j);tile(x,y,63,56,7,'#10293d','#426072');
          if(!ones.some(([a,b])=>abs(a-x)<width/2+6&&abs(b-y)<height/2+10))write('0',x,y,24,steel)
       }
     }
     c.globalAlpha=1;
     if(f>.6)write(changed?'ik':'ij',189,86,21,amber,600);
     if(f>.6)write(changed?'jl':'kl',547,88,21,amber,600);
     for(let n=0;n<4;n++){
       const i=n>>1,j=n%2,[a,b]=ones[n];
       if(h>.02&&h<.98)seg(...pos(3*j,3*i),a,b,cols[n]+'99',2);
       tile(a,b,width,height,9,'#0c2737',cols[n],2);
       glow(c,a,b,45,cols[n],.15);
       if(f<.36)write(names[n],a,b-23,24,cols[n],600,'center',true);
       write('1',a,b+20*(1-f),32,cols[n],650);
     }
     if(f>.93&&h<.02){
       for(const j of [0,3]){const [,y]=pos(0,j);seg(514,y,534,y,mint,2);seg(534,y,534,238,mint,1.7)}
       write('=',553,238,36,mint,600)
     }
     if(f>.95&&(h===0||h===1))chip(say('ランク ','Rank ')+'$'+(h===1?4:1)+'$',360,408,h===1?amber:mint,149);
     else write(say('色は元の添字を表す','Colors track the original indices'),360,408,21,steel)
   }else{
     write(say('64 軸の全分割','All cuts of 64 axes'),360,34,22,ice,600);
     write('2⁶³ − 1 = 9,223,372,036,854,775,807',360,78,27,white,600,'center',true);
     const count=Math.round(15*during(3,3.51));
     for(let j=0;j<15;j++){
       const y=126+13.2*j;
       if(j===0||j===14)write(j+1,39,y,17,steel,500);
       for(let i=0;i<64;i++){
         const x=68+9*i+Math.floor(i/8)*2;
         tile(x,y,7.5,11,1.3,j<count?(cuts64[i][j]?mint:amber):'#274054',null);
       }
     }
     write(say('1行が1分割   ・   1列が1軸','One row per cut   ·   One column per axis'),360,349,21,white);
     write(say('必要十分な検査数    15','Minimum number of tests    15'),360,401,32,mint,600);

   }
 }
 if(index===2){
   const words=['ABCABC','AABBCC'],f=during(2.04,2.65),old=[0,2,4,1,3,5];
   const k=t<2?Math.round(3*during(.09,.95)):t<2.67?0:Math.min(5,1+Math.floor(5*during(2.71,3.7)));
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
     write('$'+'ABCABC'[i]+'_'+(i<3?1:2)+'$',x,y,30,color,600)
   });
   if(t<2||t>=2.67){
     const x=xpos(k)-54; c.setLineDash([6,6]);seg(x,55,x,295,white,1.8);c.setLineDash([]);point(x,55,4,white);
     write(say('分割位置','Cut'),max(66,x),30,19,white,600)
   }else{
     write(words[0],235,52,25,ice,500,'center',true);
     seg(314,52,406,52,mint,2.4);stroke([[396,43],[406,52],[396,61]],mint,2.4);
     write(words[1],485,52,25,ice,500,'center',true);
   }
   const size=2**hits;
   for(let j=0;j<8;j++){let x=360+(j-3.5)*70;tile(x,342,60,41,8,j<size?'#1c484f':'#101e2b',j<size?mint:dim);
     if(j<size)write(hits?j.toString(2).padStart(hits,'0'):'–',x,343,20,mint,600,'center',!!hits)}
   write(say('またぐペア $'+hits+'$ 組　·　ランク $'+size+'$','$'+hits+'$ split '+(hits===1?'pair':'pairs')+'    ·    rank $'+size+'$'),360,403,24,white,550)
 }
 if(index===3){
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
   write(say('二項係数の添字 $j$','Binomial index $j$'),360,412,20,steel);
   write(say('重みの和　','Total weight  ')+'$j\\ge '+k+'$',182,38,19,amber,550);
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

 if(index===4){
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
 if(index===5){
   if(step===3){
     write(say('全てのミルズ数を保つ非定数の実解析関数','Nonconstant analytic maps preserving all Mills numbers'),360,48,22,ice,600);
     const cols=[mint,ice,lilac,amber];
     for(let j=0;j<4;j++){
       const y=114+65*j,shift=['x','x³','x⁹','x²⁷'][j];
       write(shift,90,y,27,white,600);
       seg(133,y,188,y,steel,1.5);
       stroke([[177,y-5],[188,y],[177,y+5]],steel,1.5);
       for(let i=0;i<4;i++){
          const x=243+i*111,m=i+j,col=cols[m%4];
          c.globalAlpha=.23+.77*during(3+j*.11,3.21+j*.11);
          tile(x,y,95,48,10,'#10283a',col+'bb',1.4);
          write('p'+'₁₂₃₄₅₆₇'[m],x,y,25,col,600);
       }
       c.globalAlpha=1;write('…',668,y,24,steel)
     }
     write('$f(x)=x^{3^k}\\qquad k=0,1,2,\\ldots$',360,396,25,mint,550);
     c.restore();return
   }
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
     write(say('次の候補は 8 以上 27 未満の素数','The next prime must lie in $[8,27)$.'),360,406,23,white,550)
   }else if(step===2){
     write('x²⁷ = 1361.05952…',164,313,21,amber,600);
     write(say('2 を飛ばす　　$11\\to1361\\to\\ldots$','Skip 2      $11\\to1361\\to\\ldots$'),360,406,23,white,550)
   }
 }
 c.restore()
}
