// Each diagram is a pure function of position in the reading. Existing
// continuous sequences keep their own coordinates in projection.js.
function drawScene(c,index,t,lang,dx=0,dy=0,quiet=false){
 const n=Math.min(11,Math.floor(t)),u=Math.min(.9999,t-n),id=lessons[index].steps[n].art;
 if(/^b\d$/.test(id))return drawLesson(c,index,+id[1]+u,lang,dx,dy,quiet);
 const {ice,mint,rose,amber,white,steel,lilac,clamp,mix,smooth,seq,path,ball,glow,text,firmament,tau,cos,sin}=Studio;
 const say=(j,e)=>lang?e:j, colors=[mint,amber,lilac,ice], p=smooth(u/.76);
 const enter=(i,k)=>smooth((u*1.45-i*.76/k)*3.3);
 const line=(x,y,X,Y,col=steel,w=2,a=1)=>path(c,[[x,y],[mix(x,X,a),mix(y,Y,a)]],col,w);
 const label=(v,x,y,col=white,z=22,max=650)=>{
   c.save();c.translate(x,y);c.font='500 '+z+'px Sans, sans-serif';
   const fit=String(v).includes('$')?1:Math.min(1,max/(c.measureText(String(v)).width||1));c.scale(fit,1);text(c,v,0,0,z,col,550);c.restore()
 };
 const heading=(j,e)=>label(say(j,e),360,40,ice,23);
 const foot=(j,e,col=mint)=>label(say(j,e),360,406,col,23);
 const tile=(x,y,w,h,col,a=1,rad=7)=>{
   c.save();c.globalAlpha*=a;c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,rad);c.fillStyle=col;c.fill();c.restore()
 };
 const point=(x,y,r,col)=>{glow(c,x,y,4*r,col,.26);ball(c,x,y,r,col)};
 const box=(x,y,v,col=mint,w=108,h=56,z=24)=>{
   tile(x,y,w,h,col,.65,11);tile(x,y,w-3,h-3,'#0d2132',1,10);
   label(v,x,y,col,z,w-12)
 };
 const arrow=(x,y,X,Y,col=steel,a=1)=>{
   line(x,y,X,Y,col,2,a);
   const b=Math.atan2(Y-y,X-x),xx=mix(x,X,a),yy=mix(y,Y,a);
   for(let s of [-.46,.46])line(xx,yy,xx-11*cos(b+s),yy-11*sin(b+s),col,2)
 };
 const reveal=(f,draw)=>{c.save();c.globalAlpha*=.18+.82*f;draw();c.restore()};
 const bars=(x,y,w,h,vals,top,col,display=true)=>vals.forEach((v,i)=>{
   const xx=x+(i+.5)*w/vals.length,hh=Math.max(1,h*v/top*enter(i,vals.length)),color=typeof col==='function'?col(i):col;
   tile(xx,y-hh/2,Math.max(2,w/vals.length*.58),hh,color,.82,3);
   if(display)label(v,xx,y-hh-22,color,21)
 });
 const cell=(x,y,w,h,col,a=1)=>tile(x,y,w-3,h-3,col,a,4);
 const matrix=(x,y,r,s,d,fn)=>seq(r,i=>seq(s,j=>cell(x+d*(j-(s-1)/2),y+d*(i-(r-1)/2),d,d,...fn(i,j))));
 const pop=i=>i.toString(2).split('1').length-1;
 const choose=(n,k)=>seq(k,i=>(n-i)/(i+1)).reduce((x,y)=>x*y,1);
 const grid=(X,Y,W,H,m=4)=>{
    for(let i=0;i<=m;i++)line(X,Y-i*H/m,X+W,Y-i*H/m,'#264155',1);
    line(X,Y,X+W,Y);line(X,Y,X,Y-H)
 };
 c.save();c.clearRect(0,0,720,448);firmament(c,720,448,quiet?0:t*10,160,.34);
 c.lineCap='round';c.lineJoin='round';
 switch(id){
 case 'seq':
   heading('項を進めると指数が2倍になる','Squaring doubles the exponent');
   [[1,3],[2,9],[4,81],[8,6561]].forEach(([a,b],i)=>{
     const x=161+i*142,f=enter(i,4);
     reveal(f,()=>{
       if(i)arrow(x-91,131,x-50,131,steel,f);
       box(x,131,a,ice,82);
       line(x,165,x,mix(171,294,f),mint,2);
       point(x,171+123*f,6,mint);box(x,331,b,mint,110)
     })
   });
   label(say('指数','Power'),61,131,ice,20);
   label(say('分母','Denom.'),58,331,mint,20);
   foot('分母はそれぞれ3の累乗','The denominators are powers of three');break;
 case 'dist':
   heading('最寄りの整数までの距離','Distance to the nearest integer');
   line(60,223,660,223);seq(5,i=>{line(120+i*120,209,120+i*120,237);label(i,120+i*120,270)});
   [[360,137,'2/3',steel],[480,323,'1/3',mint]].forEach(([x,y,v,col],i)=>{
     const f=enter(i,2);line(x,223,x,y,col,1,f);line(440,223,440,y,col,1,f);
     line(x,y,440,y,col,5,f);reveal(f,()=>label(v,(440+x)/2,y+(i?38:-38),col,26))
   });
   point(440,223,9,amber);label('8/3',501,177,amber,25);break;
 case 'pair':{
   heading('向かい合う辺を同一視する','Identify opposite edges');
   const x=175,y=349,d=266;
   seq(4,i=>{const z=i*d/3;line(x+z,y,x+z,y-d,i%3===0?mint:'#335163');line(x,y-z,x+d,y-z,i%3===0?amber:'#335163')});
   // q=9 returns to the origin. Both multipliers share its label.
   for(let i=0;i<9;i++){
     let X=x+(4*i%9)*d/9,Y=y-(2*i%3)*d/3,f=enter(i,9);
     reveal(f,()=>{point(X,Y,7,i===0?amber:ice);label(i===0?'0,9':i,X+14,Y-14,i?white:amber,18)})
   }
   label('q/x',103,197,mint);label('q/x²',305,392,amber);
   label(say('整数の倍率','Integer steps'),573,163,steel);box(573,221,'q = '+Math.round(9*p),amber,136);
   const k=Math.round(9*p);point(x+(4*k%9)*d/9,y-(2*k%3)*d/3,9,amber);
   label(say('数字は倍率 $q$','Labels give $q$'),571,289,ice,19);break}
 case 'sieve':
   heading('1から45までの候補を絞る','Filtering the first 45 candidates');
   seq(45,i=>{
     const q=i+1,f=q%3?enter(i%9,21):q%9?enter(10+i%9,21):0;
     const x=105+(i%9)*64,y=103+Math.floor(i/9)*58;
     tile(x,y,53,44,q%9?ice:mint,.18*(1-f)+.03);
     reveal(1-f,()=>label(q,x,y,q%9?white:mint));
     if(f)line(x-18,y+12,x+18,y-12,rose+'9a',1.5,f)
   });
   foot('3の倍数のみ　→　9の倍数のみ','Multiples of 3   →   multiples of 9');break;
 case 'five':{
   heading('最大誤差とそれを与える項','Largest distance and its term');
   const X=v=>140+v*820;
   [9,18,27,36,45].forEach((q,i)=>{
     const r=ReturnModel.at(q),k=r.row.findIndex(z=>z.n*r.d===r.n*z.d)+1,y=106+i*58;
     const col=r.error<=.33?mint:rose,xx=X(r.error*enter(i,5));
     label('q = '+q,77,y);line(140,y,550,y,'#284457',2);line(140,y,xx,y,col,8);point(xx,y,6,col);
     label(r.error.toFixed(4),612,y,col,22);label(say('第'+k+'項','Term '+k),256,y-15,white,17)
   });
   line(X(.33),70,X(.33),368,amber,2);label('0.33',X(.33),393,amber);break}
 case 'stairs':{
   heading('横軸は精度、縦軸は最小倍率の対数','Log minimum multiplier against precision');
   ReturnModel.first(2);
   const rs=ReturnModel.records,X=t=>91+(t-.65)*162,Y=q=>353-29*Math.log(q);
   grid(91,353,540,265);
   for(let i=1;i<=4;i++)label(i,X(i),378,steel,18);
   for(let i=0;i<=8;i+=2)label(i,62,353-29*i,steel,18);
   let prev=.65,q=1;
   const t=.65+p*3.26;
   for(const r of rs){
     const end=-Math.log(r.error);
     if(prev>t)break;
     line(X(prev),Y(q),X(prev),Y(r.q),mint,2);
     line(X(prev),Y(r.q),X(Math.min(end,t)),Y(r.q),mint,4);
     prev=end;q=r.q
   }
   point(X(t),Y(q),7,amber);label('q = '+q,200,115,amber,24);label('t',659,352);label('log R',93,65,ice,17);
   foot('許容誤差が小さくなる方向　→','Decreasing tolerance   →');break}
 case 'phasegrid':
   heading('横軸は精度の対数','Precision on a logarithmic axis');
   seq(5,j=>{
     const x=72+j*115;
     line(x,85,x,335,'#395369',1);label('j = '+(j+1),x+57,353,steel,18);
     [.55,.8,1].forEach((v,i)=>{
       const X=x+115*Math.log2(2*v),y=125+i*79;
       if(!j)label('v = '+v,76,y-25,colors[i],17);
       line(x,y,x+115,y,colors[i]+'4a',1);
       if(j)line(X-115,y,X,y,colors[i],2,enter(j,5));
       reveal(enter(j,5),()=>point(X,y,7,colors[i]))
     })
   });foot('隣り合う区間では精度が2倍','Each band doubles the precision parameter');break;
 case 'cluster':{
   heading('位相ごとの極限を縦軸に集める','Projecting the limits onto a single axis');
   const {vStar,kappa,phase}=ReturnModel,X=v=>90+790*(v-.5),Y=z=>350-(z-kappa)*246;
   grid(90,350,398,246);
   line(610,104,610,350,amber,4);
   for(let i=1;i<=230;i++){
     const v=.5+i/460,z=phase(v),y=Y(z),col=v>vStar?ice:mint,f=enter(i,230);
     ball(c,X(v),y,3,col);if(i%12===0)line(X(v),y,610,y,col+'40',1,f);
     ball(c,mix(X(v),610,f),y,2.6,col)
   }
   for(const i of [0,1]){point(610,Y(kappa+i),6,amber);label((kappa+i).toFixed(4),607,Y(kappa+i)+(i?-25:29),amber)}
   label('0.5',90,374);label('1',484,374);label('v',295,378);label('v*',X(vStar),377,mint);
   break}
 case 'bits':
   heading('4軸、各軸2通り、全16成分','Four binary axes give sixteen entries');
   seq(16,i=>{
     const x=140+146*(i%4),y=100+73*Math.floor(i/4);
     reveal(enter(i,16),()=>{const pairs=[0,3,12,15].includes(i);box(x,y,i.toString(2).padStart(4,'0'),pairs?mint:steel,120, 50,24)})
   });
   foot('青緑は二つのペアがともに一致する成分','Teal marks agreement within both pairs');break;
 case 'balanced':
   heading('4軸を二つずつに分ける3通り','All balanced splits of four axes');
   ['ijkl','ikjl','iljk'].forEach((v,i)=>{
     const x=144+i*216,a=enter(i,3);
     reveal(a,()=>{
       [0,1].forEach(j=>{tile(x+(j-.5)*88,207,79,164,j?amber:mint,.13);
          seq(2,k=>box(x+(j-.5)*88,171+k*72,v[2*j+k],j?amber:mint,54,51))});
       line(x,114,x,300,steel,1.5);label(i?'4':'1',x,330,i?amber:mint,27)
     })
   });foot('下段は先ほどの例でのランク','Below each split is the rank in this example');break;
 case 'triple':
   heading('指定した軸を他の2軸から分ける','Separate one designated axis from two others');
   tile(196,214,235,245,mint,.11,22);tile(518,214,235,245,amber,.1,22);
   box(196,156,'i',mint,78);seq(3,j=>reveal(enter(j,5),()=>box(130+66*j,252,j,mint,55,49)));
   seq(2,j=>reveal(enter(j+3,5),()=>box(518,155+104*j,'jk'[j],amber,110)));
   line(357,87,357,343,steel,2);foot('左は次元3の例　　他の軸の所属は任意','A dimension-three axis at left. Other axes are free.');break;
 case 'cross':
   heading('二つの分割を重ねたときの4領域','Four regions cut out by two bipartitions');
   tile(258,222,198,270,mint,.15);tile(462,222,198,270,ice,.13);
   tile(360,153,402,132,amber,.16*p);tile(360,291,402,132,lilac,.16*p);
   line(360,74,360,370,mint,3);line(141,222,579,222,amber,3,p);
   ['A ∩ B','B ∖ A','A ∖ B','(A ∪ B)ᶜ'].forEach((v,i)=>reveal(enter(i,4),()=>label(v,258+i%2*204,153+138*(i>>1),white,28)));
   label('A',258,73,mint);label('B',115,152,amber);foot('縦線と横線がそれぞれ一つの分割','Vertical and horizontal lines each give one cut');break;
 case 'universal':
   heading('任意のテンソルに通用する検査の条件','Conditions for a universal list');
   [say('4軸の条件','Quartets'),say('3軸の条件','Triples')].forEach((v,i)=>{
     const y=152+i*141;box(153,y,v,colors[i],190,68);
     line(248,y,342,222,colors[i],3,enter(i,3))
   });
   point(342,222,8,lilac);arrow(350,222,437,222,white,enter(2,3));arrow(432,235,353,235,white,enter(2,3));
   reveal(enter(2,3),()=>{box(551,223,say('全分割で保証','All cuts certified'),mint,207,81);label('rank ≤ 2',553,298,mint,25)});
   foot('二条件を合わせると必要十分','The two conditions together are necessary and sufficient');break;
 case 'logcuts':
   heading('軸数を2倍ずつ増やす','Doubling the number of axes');
   [say('軸数','Axes'),say('全分割','All cuts'),say('下界','Lower'),say('上界','Upper')].forEach((v,i)=>label(v,[95,313,531,631][i],91,steel,20));
   seq(5,i=>{const m=i+2,d=2**m,y=142+i*51;
     reveal(enter(i,5),()=>{if(i%2===0)tile(358,y,640,46,steel,.08);
       [d,String((1n<<BigInt(d-1))-1n),m+Math.ceil(Math.log2(d-2))-1,5*m-2].forEach((v,j)=>label(v,[95,313,531,631][j],y,[white,ice,mint,amber][j],22,290))
     })
   });foot('右2列は最小検査数の評価','Last two columns bound the minimum list size');break;
 case 'words':{
   heading('64軸の構成から最初の8軸を抜粋','First eight axes of the 64-axis construction');
   seq(8,i=>label(i+1,207+i*42,79,i<2?mint:i<4?amber:steel,18));
   seq(15,j=>{
     const y=102+j*18.8,hit=cuts64[0][j]!==cuts64[1][j]&&cuts64[2][j]!==cuts64[3][j];
     if(hit)tile(358,y,435,18,white,.18*enter(j,15));
     label(j+1,159,y,steel,14);
     seq(8,i=>cell(207+i*42,y,40,18,cuts64[i][j]?amber:mint,.2+.75*enter(j,15)));
     if(hit)reveal(enter(j,15),()=>point(553,y,5,white))
   });foot('白点はペア $(1,2)$ と $(3,4)$ を同時に分離','White dots separate both pairs $(1,2)$ and $(3,4)$');break}
 case 'capacity':
   heading('分割リストの長さと軸数の限界','Capacity of a list of cuts');
   [14,15,16].forEach((v,i)=>{
     const y=132+i*87;
     box(126,y,v,colors[i],90);arrow(195,y,326,y,colors[i],enter(i,3));
     reveal(enter(i,3),()=>box(482,y,[say('64軸に届かない','Fewer than 64 axes'),say('最大64軸','At most 64 axes'),say('65軸には16回以上','65 axes need $\\ge 16$')][i],colors[i],275))
   });foot('65軸の最小値については下界のみを表示','For 65 axes only a lower bound is shown');break;


 case 'cores':
   heading('各列で添字1の行列を選ぶ','Select index one in each core');
   ['G_1','G_2','G_3'].forEach((name,i)=>{
     const x=158+205*i;
     label('$'+name+'$',x,84,colors[i],23);
     const choices=[
       ['1&0','0&1'],['1&0\\\\0&1','2&0\\\\0&2'],['1\\\\0','0\\\\1']
     ];
     for(let b=0;b<=1;b++){
       const y=154+b*122;
       tile(x,y,151,99,colors[i],b?.035+.16*enter(i,4):.04);
       reveal(b?enter(i,4):.44,()=>label('$\\begin{pmatrix}'+choices[i][b]+'\\end{pmatrix}$',x,y,b?colors[i]:steel,26))
     }
     if(i<2)label('×',x+103,276);
   });
   label('0',49,155,steel);label('1',49,276,white);
   reveal(enter(3,4),()=>label('$T_{111}=\\begin{pmatrix}0&2\\end{pmatrix}\\begin{pmatrix}0\\\\1\\end{pmatrix}=2$',360,387,mint,26));break;
 case 'bonds':
   heading('最初の軸で分け、全成分を行列に並べる','Flattening after the first axis');
   [['1&0\\\\0&1',113,'U','2 × 2'],['1&0&2&0\\\\0&1&0&2',322,'V','2 × 4'],['1&0&2&0\\\\0&1&0&2',570,'M','2 × 4']].forEach(([v,x,a,d],i)=>{
      reveal(enter(i,3),()=>{
         label(a,x,116,colors[i],29);
         tile(x,222,i?183:118,125,colors[i],.1);
         label('$\\begin{pmatrix}'+v+'\\end{pmatrix}$',x,222,colors[i],26);
         label(d,x,320,white,22)
      })
   });
   label('×',200,222);label('=',447,222);
   foot('行と列の内積で各成分が再現される','Each dot product recovers an entry');break;
 case 'profile':
   heading('各切れ目で必要なランク','Required rank at each cut');
   grid(100,330,500,228);
   [0,2,4,6,8].forEach(v=>label(v,67,330-v*28.5,steel,18));
   seq(5,i=>label(i+1,120+i*115,358,white,20));
   [[2,4,8,4,2],[2,1,2,1,2]].forEach((vs,j)=>vs.forEach((v,i)=>{
     const x=120+115*i,y=330-28.5*v,col=j?mint:amber;
     if(i)line(x-115,330-vs[i-1]*28.5,x,y,col,3,enter(i,5));
     reveal(enter(i,5),()=>point(x,y,j?5:9,col))
   }));
   label('ABCABC · 8',198,404,amber);label('AABBCC · 2',501,404,mint);break;
 case 'prefix':
 case 'layers':{
   const route=id==='prefix',rows=seq(5,j=>seq(16,i=>i).filter(i=>pop(i)===j));
   const loc=i=>{const row=rows[pop(i)];return [360+(row.indexOf(i)-(row.length-1)/2)*98,364-72*pop(i)]};
   const chosen=[0,1,3,7,15];
   for(let i=0;i<16;i++)for(let j=0;j<4;j++)if(!(i&(1<<j))){
     const k=i|1<<j;line(...loc(i),...loc(k),!route&&pop(i)===1?ice+'9c':'#355369',1.6,enter(pop(i),4))
   }
   if(route)chosen.slice(1).forEach((v,i)=>line(...loc(chosen[i]),...loc(v),mint,5,enter(i,4)));
   seq(16,i=>{
     const active=route?chosen.includes(i):[1,2].includes(pop(i));
     const name=seq(4,j=>(i>>j)&1?'ABCD'[j]:'').join('')||'∅';
     box(...loc(i),name,active?(pop(i)===1?amber:mint):steel,77,40,20)
   });
   foot(route?'一例　$A\\to B\\to C\\to D$ の順に加える':'下の層は4点、上の層は6点',route?'One order adds $A,B,C,D$ successively':'Four lower and six upper vertices');break}
 case 'search':
   heading('順序の数と、一つの順序の切れ目','Orders versus cuts in one order');
   [4,6,8,10,12].forEach((v,i)=>{
     const y=103+i*57,count=seq(v,k=>k+1).reduce((a,b)=>a*b);
     label('d = '+v,88,y);label(v-1,201,y,mint);
     line(251,y,251+Math.log10(count)*26*enter(i,5),y,amber,12);
     label(count.toLocaleString('en-US'),576,y,amber,22)
   });
   label(say('切れ目','Cuts'),199,400,mint);label(say('順序数（棒は対数）','Orders (log scale)'),487,400,amber);break;
 case 'blocks':
   heading('幅4の場合の分岐候補の上限','Bounding the candidate set at width four');
   matrix(265,209,11,16,19,(i,j)=>[mint,.12+.71*enter(i*16+j,176)]);
   matrix(559,209,2,3,30,(i,j)=>[amber,.2+.8*enter(15+i,17)]);
   label('+',462,209);label('176',268,348,mint,29);label('2 × 3',559,348,amber,29);
   foot('代表の上限と追加の証拠を合わせて182','Representatives plus witnesses give a bound of 182');break;
 case 'reduce':
   heading('等しい和の3個組からの帰着','Reduction from equal-sum triples');
   [say('3分割問題','3-Partition'),say('与えた幅','Input width'),say('目標幅','Target width')].forEach((v,i)=>{
     const x=141+i*218;label(v,x,117,colors[i]);
     reveal(enter(i,3),()=>{if(i)box(x,220,i===1?'b + 1':'b',colors[i],143,96,36);
      else matrix(x,220,3,3,33,(a,b)=>[colors[a],.84]);
      if(i<2)arrow(x+80,220,x+140,220,steel,enter(i+1,3))
     })
   });
   label(say('分割が存在','Partition exists'),162,332,mint,21);label('⇔',354,332,white,35);label(say('順序が存在','Order exists'),533,332,lilac,21);
   foot('インスタンスの対応の模式図','Schematic correspondence of instances',steel);break;
 case 'divide':
   heading('固定した目標幅ごとの判定問題','Decision problem for each fixed width');
   seq(8,i=>reveal(enter(i,8),()=>box(91+77*i,172,i===7?'…':i+1,i<4?mint:amber,61,77,29)));
   line(360,106,360,325,rose,2,p);label('P',204,265,mint,36);label('NP-complete',519,265,amber,27);
   foot('有理数体または固定した有限体上の厳密表現','Exact representations over $\\mathbb Q$ or a fixed finite field');break;
 case 'harmonic':
   heading('成分を1の個数でまとめる','Grouping entries by the number of ones');
   line(90,231,654,231,steel,1);
   seq(9,i=>{
     const x=112+65*i,v=[1,0,-1,0][i%4],y=231-v*97*enter(i,9),col=v===1?mint:v?amber:steel;
     label(i,x,88,ice);line(x,231,x,y,col,16);point(x,y,8,col);label(v===-1?'−1':v,x,y+(v<0?32:-29),col,22)
   });label('m',53,88);foot('実部は4項ごとに繰り返す','The real part repeats every four entries');break;
 case 'product':
   heading('1項の積から一つの成分を求める','One entry of a product tensor');
   [[1,2],[3,4],[5,6]].forEach((v,i)=>{
     const x=169+i*190,chosen=i===1?0:1;
     v.forEach((z,j)=>reveal(j===chosen?enter(i,3):.04,()=>box(x,133+j*90,z,colors[i],114,65,29)));
     label('ijk'[i]+' = '+chosen,x,294,colors[i]);
     if(i!==2)label('×',x+95,177)
   });foot('2 × 3 × 6 = 36','2 × 3 × 6 = 36');break;
 case 'field':
   heading('厳密な表現に要る積の最小項数','Minimum number of products for exact representation');
   grid(101,334,525,240);[2,4,6,8].forEach((d,i)=>{
     const x=181+i*124;
     bars(x-47,334,94,236,[2,d],8,j=>j?amber:mint,false);
     label('d = '+d,x,362,white,20);label(d,65,334-29.5*d,steel,18)
   });
   label(say('複素数','Complex'),255,407,mint);label(say('実数','Real'),461,407,amber);break;
 case 'norm':{
   heading('残差を二乗して足し合わせる','Squaring and adding the residuals');
   const v=[-2,1,0,1,1,-1,2,0,1];
   seq(9,i=>{
     const x=124+(i%3)*64,y=150+Math.floor(i/3)*66;
     box(x,y,v[i],v[i]<0?rose:mint,57,57);
     reveal(enter(i,9),()=>box(x+337,y,v[i]**2,amber,57,57))
   });
   arrow(304,215,413,215,steel,p);
   label(say('残差の例','Sample residual'),189,91,ice);label(say('各成分の二乗','Squared entries'),524,91,amber);
   foot('二乗和は 13　　元の表の二乗和で割る','Divide this sum of 13 by the squared norm of the target');break}
 case 'orthogonal':{
   heading('直交する二方向への縮約','Contractions along orthogonal directions');
   const a=-.27-.31*p,x=212,y=268,pt=(r,v)=>[x+r*cos(v),y+r*sin(v)];
   line(61,y,359,y,'#365569',1);line(x,81,x,355,'#365569',1);
   arrow(x,y,...pt(145,a),mint);arrow(x,y,...pt(145,a-tau/4),amber);
   label('u',...pt(173,a),mint,25);label('u⊥',...pt(170,a-tau/4),amber,24);
   path(c,[pt(22,a),pt(22*Math.SQRT2,a-tau/8),pt(22,a-tau/4)],white,2);
   seq(2,i=>{const yy=141+134*i;label(i?'k − 1':'k',527,yy-42,colors[i]);
     seq(5,j=>cell(441+43*j,yy+14,35,68,colors[i],i&&j===4?1-.96*p:.83))
   });foot('下段では一つの因子が直交し、寄与が消える','One product vanishes in the lower contraction');break}
 case 'pascal':
   heading('左右の部分問題の重複を数える','Counting repeated subproblems');
   seq(6,i=>seq(i+1,j=>{
     const x=360+(j-i/2)*81,y=89+i*53,f=enter(i,6);
     if(i){if(j)line(x-40.5,y-53,x,y,ice+'88',2,f);if(j<i)line(x+40.5,y-53,x,y,amber+'88',2,f)}
     reveal(f,()=>box(x,y,Math.round(choose(i,j)),j>=3?amber:mint,61,38,20))
   }));foot('各数は一つ上の隣接する数の和','Each entry adds its two parents');break;
 case 'closure':
   heading('積の曲線上で4点を近づける例','Four coalescing points on a product curve');
   path(c,seq(201,i=>[82+2.8*i,306-.021*(i-100)**2]),steel,2);
   seq(4,i=>{
     const z=(i-1.5)*(55-51*p),x=362+2.8*z,y=306-.021*z*z;
     point(x,y,6,colors[i]);line(x,y-9,x,144-i*16,colors[i]+'85',1.3);
     label('t'+(i+1),164+i*132,367,colors[i])
   });foot('点の間隔を0に近づける極限の模式図','Schematic limit as the spacing tends to zero');break;
 case 'attain':
   heading('下限を達成する項数　8階の例','Attainment for an order-eight example');
   seq(10,i=>{
     const x=81+i*62,col=(i<2||i>=8)?mint:amber;
     reveal(enter(i,10),()=>{
       box(x,153,i,col,51,58);line(x,198,x,280,col,2);
       ball(c,x,290,10,col);if(i>=2&&i<8)ball(c,x,290,7,'#0c2131')
     })
   });label('k',36,153);
   label(say('達成','Attained'),112,349,mint);label(say('下限だけ','Infimum only'),356,349,amber);label(say('達成','Attained'),609,349,mint);
   foot('零でない実二元調和テンソル','Nonzero real binary harmonic tensor',steel);break;


 case 'forbidden':
 case 'exclude':{
   const few=id==='forbidden',N=few?3:5,letters='ABCDE'.slice(0,N);
   heading('上の点に含まれる下の点を全て列挙','All lower neighbors of the intermediate vertex');
   seq(N,i=>{
     const x=105+i*510/(N-1),col=i===0||i===N-1?mint:rose,f=enter(i===N-1?1:i===0?0:i+1,N);
     line(360,126,x,288,col,i&&i<N-1?2:4,f);
     const name=letters.replace(letters[N-1-i],'');
     reveal(f,()=>{box(x,288,name,col,111);label(col===rose?say('除外','Exclude'):say('隣接','Use'),x,350,col,19)})
   });
   box(360,115,letters,ice,151,58);
   foot(few?'中央の点を選ぶと赤の余分な辺ができる':'5個の隣接点のうち3個を経路から除く',few?'Keeping the middle vertex adds a chord':'Three of five neighbors must be omitted from the path');break}
 case 'visits':
   heading('座標の役割を区間ごとに比較','Coordinate roles during a transition');
   [say('固定部','Block'),say('残りの座標','Tail'),say('識別部','Marker')].forEach((v,i)=>label(v,[248,448,608][i],95,colors[i],19));
   seq(5,i=>{
     let y=146+44*i;
     label([say('区間1','Visit 1'),'',say('遷移','Transition'),say('区間2','Visit 2'),''][i],81,y,i===2?lilac:steel,18);
     reveal(enter(i,5),()=>seq(11,j=>{
       const col=j<4?mint:j<9?(i===2?lilac:amber):lilac;
       const on=j<4?j===(i<3?0:2)||j===3:j<9?(i===2||j-4===i):i===2;
       cell(191+j*40,y,38,34,col,on?.93:.14)
     }))
   });
   foot('紫の識別情報は遷移の区間に配置（模式図）','Purple marks transition information (schematic)');break;
 case 'density':
   heading('中央の層にある集合の数','Number of subsets in the middle layer');
   [4,8,12,16,20].forEach((d,i)=>{
     const v=Math.round(choose(d,d/2)),x=135+114*i,h=45*Math.log10(v)*enter(i,5);
     tile(x,334-h/2,64,h,mint,.75);
     label(v,x,308-h,white,19);label('d = '+d,x,360,ice,19)
   });
   foot('棒の高さは対数　　下の層の要素数は次元の半分','Log scale with subset size half the dimension');break;
 case 'lengths':
   heading('下の層を通る点数の保証範囲（模式図）','Guaranteed lower-vertex counts (schematic)');
   line(78,211,643,211,steel,2);
   line(170,211,551,211,mint,5,p);
   seq(12,i=>{
     const x=83+i*42.5;
     reveal(enter(i,12),()=>point(x,211,7,i<2?steel:mint));
     if(i<6)label(i+1,x,254,i<2?steel:mint)
   });
   label('…',470,254,steel,29);label('3',168,160,mint,30);
   label(say('保証される上端','Guaranteed endpoint'),552,152,amber,18);
   line(551,179,551,235,amber,2);
   label(say('閉路の辺数','Edges in the cycle'),358,322,ice);
   label('$6,8,10,12,\\ldots$',358,365,white,28);break;
 case 'complement':
 case 'clique':{
   const cover=id==='clique';
   heading(cover?'6頂点の補グラフを5個のクリークで覆う':'6頂点の閉路とその補グラフ',cover?'A five-clique cover for six vertices':'A six-cycle and its complement');
   const poly=(cx,r,i)=>[cx+r*sin(i*tau/6),224-r*cos(i*tau/6)];
   const graph=(cx,r,b)=>{
     for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
       const delta=Math.min(j-i,6-j+i);
       if((delta>1)!==b)continue;
       const s=delta===3?i+2:i%2,col=b?(delta===3?lilac:colors[i%2]):ice;
       line(...poly(cx,r,i),...poly(cx,r,j),col,3,enter(cover?s:j,cover?5:6))
     }
     seq(6,i=>{point(...poly(cx,r,i),7,white);label(i+1,...poly(cx,r+24,i),ice,19)})
   };
   if(cover)graph(360,130,true);else{graph(178,110,false);arrow(313,222,410,222,steel,p);graph(542,110,true)}
   foot('二つの三角形と向かい合う3組','Two triangles and three opposite pairs');break}
 case 'failure':
   heading('有限小数を繰り返し3乗して整数部分を取る','Prime tests for the finite decimal');
   [2,11,1361,'2,521,339,684'].forEach((v,i)=>{
     const x=[82,213,362,565][i],f=enter(i,4);
     reveal(f,()=>{label('n = '+(i+1),x,130,ice);box(x,218,v,i===3?rose:mint,i===3?211:103,68,25);label(i===3?say('合成数','Composite'):say('素数','Prime'),x,301,i===3?rose:mint)})
   });foot('4個目は2より大きい偶数','The fourth integer is even and exceeds two',rose);break;
 case 'indices':case 'skipping':{
   const odd=id==='skipping';
   heading('上段の入力の添字を出力へ対応させる','Matching input indices to output indices');
   seq(8,i=>{
     let x=91+77*i,active=i%2===Number(!odd);
     box(x,148,i+1,active?mint:steel,57);
     if(active){
       const j=i>>1,X=133+154*j;
       arrow(x,185,X,268,mint,enter(j,4));reveal(enter(j,4),()=>box(X,308,j+1,amber,78))
     }
   });
   label(say('入力','Input'),86,85,mint,20);label(say('出力','Output'),92,367,amber,20);
   foot(odd?'入力の奇数番目を使う':'入力の偶数番目を使う',odd?'Use the odd input indices':'Use the even input indices');break}
 case 'inputtree':{
   heading('一つの親から続く複数の素数経路','Several prime paths through a single parent');
   let nodes=[[81,221]];
   [3,4,2].forEach((k,j)=>{
     const next=seq(nodes.length*k,i=>[245+184*j,78+290*(i+.5)/(nodes.length*k)]);
     next.forEach(([x,y],i)=>{const f=enter(j,3);line(...nodes[Math.floor(i/k)],x,y,colors[j]+'99',1.8,f);reveal(f,()=>point(x,y,j===2?4:6,colors[j]))});
     nodes=next
   });box(81,221,'p',mint,67);foot('分岐数は模式的　　各点が素数の候補','Schematic branching with a prime at each node');break}
 case 'gap':
   heading('入力の隣接する二段階の間','The gap between successive input levels');
   tile(354,203,317,155,rose,.12,5);label(say('除外される内部','Excluded interior'),354,149,rose,20);
   line(60,240,663,240,steel);
   [107,603].forEach((x,i)=>{line(x,111,x,288,mint,3);label(i?'R':'P',x,78,mint,27)});
   {const x=350-221*smooth((u-.36)*2.2);point(x,240,11,amber);label('Q',x,206,amber,28);
    line(108,301,x,301,ice,4);line(x,301,602,301,lilac,4);
    label(say('出力側の素数を数える','Count output primes'),186,348,ice,19);label(say('出力ごとの子を数える','Count children per output'),507,348,lilac,19)}
   foot('両端に残る領域の幅は模式的','Widths near the two ends are schematic');break;
 case 'select':
   heading('対数座標における局所の一致と延長','A local identity extends in log coordinates');
   grid(119,353,492,262);
   {const a=smooth(2*u),b=smooth(2.6*(u-.34));
   line(311,257,311+88*a,257-44*a,mint,6);
   line(311,257,119,353,ice,3,b);line(399,213,611,107,ice,3,b);
   point(311,257,6,mint);label('log f(x)',115,62);label('log x',622,383);
   label(say('局所','Local'),362,276,mint);label(say('解析接続','Continuation'),453,114,ice)}
   foot('非定数の場合に許される傾きは離散的','Only discrete slopes are permitted');break;
 case 'classify':
   heading('非定数の場合は一つの入力を選ぶ','Nonconstant case with one selected coordinate');
   seq(3,i=>{
     const y=130+92*i;
     box(114,y,'x'+'₁₂₃'[i],i===1?mint:steel,100);
     if(i===1)arrow(172,y,285,y,mint,p);
     else line(179,y,219,y,steel+'66',2)
   });box(366,222,say('べき乗','Power'),mint,142,74);
   arrow(448,222,550,222,mint,enter(2,3));reveal(enter(2,3),()=>box(613,222,'F(x)',amber,109,74));
   foot('3変数で第2座標を選んだ場合','Example with the second of three inputs');break;
 case 'between':
   heading('2の累乗に3は現れない','Three is missing from the powers of two');
   seq(5,i=>{
     const x=80+i*137;
     reveal(enter(i,5),()=>{box(x,160,2**(i+1),ice,89);label('s = '+(i+1),x,95,steel,18);if(i)arrow(x-89,160,x-55,160,steel)})
   });
   line(150,214,150,280,amber,2,p);box(150,323,'3',amber,93);
   label(say('条件を満たす正整数がない','No matching positive integer'),432,323,white,22);
   foot('全ての入力で成り立つ写像は定数のみ','Only constant maps work for every input');break;
 default:throw Error('Missing diagram '+id)
 }
 c.restore()
}

