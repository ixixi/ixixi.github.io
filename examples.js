// Worked examples use exact integer arithmetic where rounding changes the example.
function binTail(d,k){
  let mass=2**(1-d),s=0;for(let i=0;i<d;i++){if(i>=k)s+=mass;mass*= (d-1-i)/(i+1)}return s
}
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
const fmt=n=>Number.isInteger(n)?String(n):Number(n.toPrecision(5)).toString();
const pct=n=>n===0?'0%':n<.0001?(n*100).toExponential(2)+'%':(n*100).toFixed(2)+'%';
function plot(values,focus=values.length-1,labels=[],roof=0,bars=false){
 const L=46,B=177,W=414,H=147,max=Math.max(roof,...values)||1;
 const xy=values.map((y,i)=>[L+W*(i+(bars?.5:0))/(values.length-(bars?0:1)),B-H*y/max]);
 let s=arr(5,i=>line(L,B-i*H/4,L+W,B-i*H/4,'#d9dbd7',.8));
 s+=label(22,34,fmt(max),ink,11)+label(22,B+4,'0',ink,11)+line(L,B,L+W,B,ink,1);
 if(bars)s+=xy.map(([x,y],i)=>line(x,B,x,y,i===focus?red:ink,Math.min(W/values.length*.63,26),'style="stroke-linecap:butt"')).join('');
 else s+=poly([...xy,[L+W,B],[L,B]],'none',0,'#496d8016')+poly(xy,ink,2);
 const [x,y]=xy[focus];
 if(!bars)s+=line(x,B,x,y,red,1.4,'stroke-dasharray="4 3"')+disc(x,y,5.4,red,cream,1.6);
 const ticks=labels.length?labels:seq(values.length,i=>i);
 s+=arr(ticks.length,i=>ticks[i]!==null&&(i===focus||Math.abs(x-xy[i][0])>26)?label(xy[i][0],201,ticks[i],i===focus?red:ink,11):'');
 return s
}
function rangeSample(host,id){
 const range=(key,lo,hi,v,step=1)=>[key,lo,hi,v,step];
 const spec=comparisons[id];
 function demo(controls,render){
   if(!lang)controls.forEach((c,i)=>c[0]=figuresJA[id][i+2]);
   if(id==='fields')controls[2][0]=tr('Field size $q$','体の元の数 $q$');
   if(id==='floors')controls[0][0]=tr('Ratio $r$','倍率 $r$');
   if(id==='arrays')controls[0][0]=tr('Permutations $t$','置換数 $t$');
   controls.forEach((c,i)=>c[3]=spec.values[0][i]);
   host.innerHTML='<p class="eyebrow rule">'+tr('Figure · ','図解 · ')+demoKind(id)+'</p>'+
      '<h3>'+mathText(spec.title[lang])+'</h3><p>'+mathText(spec.reading[lang])+'</p>'+
      '<div class="examples-toggle" role="group" aria-label="'+tr('Compare settings','条件を選んで比較')+'">'+
      spec.labels.map((label,i)=>'<button type="button" data-case="'+i+'">'+formula(label)+'</button>').join('')+'</div>'+
      (id==='returns'?'<div class="fixed-check"></div>':'')+
      '<div class="demoGraph"></div>'+
      '<div class="demoInputs">'+controls.map(([k,lo,hi,v,step],i)=>'<label><span>'+prose(k)+'</span><input type="range" min="'+lo+'" max="'+hi+'" step="'+step+'" value="'+v+'"><output></output></label>').join('')+'</div>'+
      '<div class="demo-actions"><button id="previewDemo" type="button"></button><button id="resetDemo" type="button">'+tr('Reset','初期値に戻す')+'</button></div>'+
      '<div class="readout" role="status"></div>'+
      '<div class="compare-note"><h4>'+tr('Reading the comparison','二つの条件から分かること')+'</h4><p>'+mathText(spec.lesson[lang])+'</p></div>';
   const update=()=>{
     const args=[...host.querySelectorAll('input')].map((el,j)=>{
       const n=+el.value,shown=id==='fields'&&j===2?powers[n-1]:id==='floors'?['7/5','5/2','5/3'][n-1]:n;
       el.nextElementSibling.innerHTML=formula(String(shown));
       el.setAttribute?.('aria-valuetext',String(shown));
       return n
     });
     if(host.nodeType===1)host.querySelectorAll('[data-case]').forEach((btn,i)=>{
       btn.setAttribute('aria-pressed',spec.values[i].every((v,j)=>v===args[j]))
     });
     const [s,result]=render(...args);
     if(id==='returns'&&host.nodeType===1){
       const pass=Math.round(args[0]*100)*3>=100;
       const test=host.querySelector('.fixed-check');
       test.dataset.pass=pass;
       test.innerHTML='<div><div><small>'+tr('Check the same candidate first','まず同じ倍率を検査')+'</small>'+
        formula('E_{3/2}(4)=\\tfrac{1}{3}'+(pass?'\\le':'>')+args[0].toFixed(2))+'</div><b>'+
        (pass?tr('Within tolerance','条件を満たす'):tr('Outside tolerance','条件を外れる'))+'</b></div>'+
        '<small>'+tr('Bars below use the least admissible multiplier for this tolerance.','下の棒グラフには、この許容誤差で条件を満たす最小の倍率を使います。')+'</small>'
     }
     host.querySelector('.demoGraph').innerHTML=svg(s,484,218);
     host.querySelector('.readout').innerHTML=proseMarkup(result)
   };
   host.oninput=update;update();
   if(host.nodeType===1)demoPlayback(host,id,controls,update)
 }
 const bars=(v,focus,labels)=>plot(v,focus,labels,0,true);
 const powers=[2,3,4,5,7,8,9,11,13,16,17,19,23,25,27,29,31,32];
 const example=(s,t)=>[s,'<strong>'+tr('Example','計算例')+'</strong> '+t];
 const prime=n=>{if(n<2)return false;for(let t=2;t*t<=n;t++)if(n%t===0)return false;return true};
 const dots=(values,kind,cols=8,mark=n=>n)=>{
   const w=440/cols,h=181/Math.ceil(values.length/cols);
   return values.map((v,i)=>{
     const x=22+(i%cols+.5)*w,y=18+(Math.floor(i/cols)+.5)*h,c=kind(v,i);
     return disc(x,y,Math.min(w,h)*.42,c,c===cream?pale:c,.9)+label(x,y+4,mark(v,i),c===cream?ink:cream,Math.min(13,Math.min(w,h)*.31));
   }).join('')
 };
 switch(id){
 case 'circuits':return demo([range('Gate cost',1,10,1)],c=>{
   let v=[8*c+20,9*c+14];return [bars(v,v[0]<v[1]?0:1,['Local plan','Shared code']),tr('<b>'+v.join(' vs. ')+'</b> '+(c===6?'A tie.':c<6?'Sharing wins.':'Fewer operations win.')+' Six saved instructions pay for one more gate.','<b>'+v.join(' 対 ')+'</b>　'+(c===6?'同じコストです。':c<6?'共有すると得です。':'計算回数を減らす方が得です。')+'命令6個の節約とゲート1個の増加を比べています。')]
 });
 // Binary axes, g = 0. Small-count table (Prop. 7.2) and Theorems 1.3–1.4.
 case 'tests':return demo([range('Axes',4,65,64)],d=>{
   const m=Math.ceil(Math.log2(d)),exact=d<=8?[2,4,4,6,6][d-4]:d===64?15:null;
   const low=exact??(d===65?16:Math.max(6,m+Math.ceil(Math.log2(d-2))-1));
   const high=exact??(d===65?5*m-2:Math.min(15,5*m-2));
   const width=Math.min(25,402/high);
   const cuts=(2n**BigInt(d-1)-1n).toLocaleString('en-US');
   const count=exact?exact+tr(' tests · exact minimum','回が最小'):low+'–'+high+tr(' tests · bounds on the minimum','回が最小値の範囲');
   const s=label(242,49,cuts,ink,24)+label(242,73,'nontrivial cuts',ink,13)+
    arr(high,i=>{const x=242+(i-(high-1)/2)*width;return line(x,105,x,147,red,8)+(i>=low?line(x,105,x,147,cream,5):'')})+
    label(242,188,exact?'$\\tau='+exact+'$':'$'+low+'\\le\\tau\\le '+high+'$',red,17);
   const msg=!lang?(d===64?'15通りを適切に選べばすべてを判定できます。14通りでは足りません。':d===65?'軸を一つ増やすと、どう15通りを選んでも足りません。一般の構成なら33通りで十分です。':d<=8?'各軸が二値の場合の正確な最小値です。軸の次元が異なると、必要な検査数も変わる場合があります。':'64軸までは15通りで十分です。表示した範囲は最小値の下限と上限です。'):d===64?'Fifteen well-chosen cuts certify all the others. Fourteen cannot suffice.':
    d===65?'One more axis rules out every list of fifteen tests. The general construction uses 33.':
    d<=8?'These are the exact counts for binary axes. Larger dimensions can change the minimum count.':
    'A list of fifteen always suffices through 64 axes. The two ends of this range are lower and upper bounds.';
   return [s,'<b>'+count+tr('.','。')+'</b> '+msg]
 });
 case 'gaps':return demo([range('Field size q',2,5,3)],q=>[dots(seq(2*q+3,i=>i),v=>v<=q+2?ink:v===2*q+2?red:cream,7),tr('<b>'+q+' elements · '+(q+2)+' axes.</b> The maximum jumps from the continuous range 0–'+(q+2)+' to '+(2*q+2)+'.','<b>要素数 '+q+'、軸の数 '+(q+2)+'。</b>　0から'+(q+2)+'までの次に実現できるのは'+(2*q+2)+'です。')]);
 case 'fields':return demo([range('Inputs n',2,6,3),range('Degree d',2,5,3),range('Field index',1,10,4)],(n,d,a)=>{
   let q=powers[a-1],s=1+n*(d-1);
   return [bars([q+1,s],1,['Available','Needed']),tr('<b>q = '+q+'.</b> '+(s>q+1?'Too few directions for equality.':'The lower bound is attained.')+' The formula needs '+s+' directions and the line offers '+(q+1)+'.','<b>q = '+q+'。</b>　必要な方向は'+s+'個、使える方向は'+(q+1)+'個です。'+(s>q+1?'等号成立には足りません。':'下限を達成できます。'))]
 });
 case 'paths':return demo([range('Rank cap r',3,48,21)],r=>{
   let v=seq(46,i=>Math.ceil(((i+3)**2-5*(i+3)+12)/6));
   return [plot(v,r-3,seq(46,i=>i%9===0||i===r-3?i+3:null)),tr('<b>At least '+v[r-3]+'.</b> A witness exists on '+(r-2)+' binary axes. This bound describes the worst case.','<b>少なくとも '+v[r-3]+'。</b>　二値の軸'+(r-2)+'本でこの例が作れます。最悪の場合についての下限です。')]
 });
 case 'minima':return demo([range('Blocks k',1,9,4)],k=>{
   let s=line(30,110,454,110,ink,1.3)+arr(2*k,i=>disc(30+424*(i+.5)/(2*k),110,6,red)+line(30+424*(i+.5)/(2*k),82,30+424*(i+.5)/(2*k),138,red,1));
   return [s+label(242,50,'$2k='+2*k+'$',ink,17),tr('<b>'+2*k+' positions.</b> Removing one cannot guarantee recovery for arbitrary lists using fixed rational positions.','<b>測定は'+2*k+'か所。</b>　有理数の位置を先に固定する場合、1か所減らすと任意のリストの復元を保証できません。')]
 });
 case 'digits':return demo([range('Input q',2,200,65)],q=>{
   let p=Math.floor(63*q/64);
   return [bars([q,p],1,['4 digits','5+ ceiling']),tr('<b>At least '+(q-p)+' lost.</b> Integer rounding makes p ≤ '+p+' compulsory from five digits on. The ceiling need not be achievable.','<b>少なくとも'+(q-p)+'の損失。</b>　5桁以上で整数の条件を入れると、出力は p ≤ '+p+' です。この上限は達成できるとは限りません。')]
 });
 case 'error':return demo([range('Terms k',0,64,42)],k=>{
   let v=seq(65,i=>Math.sqrt(binTail(64,i)));
   return [plot(v,k,seq(65,i=>i%16===0||i===k?i:null),1)+line(46,162.3,460,162.3,red,1,'stroke-dasharray="5 4"')+label(65,155,'10%',red,11),tr('<b>'+pct(v[k])+' error infimum.</b> '+(k>=42?'A 10% target is feasible.':'A 10% target is out of reach.')+(k>1&&k<64?' The infimum itself is not attained.':' This value is attained.'),'<b>誤差の下限 '+pct(v[k])+'。</b>　'+(k>=42?'目標の10%を達成できます。':'目標の10%には届きません。')+(k>1&&k<64?'下限そのものは達成できません。':'この下限は達成できます。'))]
 });
 case 'nodes':return demo([range('Middle root',-0.56,0.56,0,.02)],a=>{
   let z=Math.sqrt(2*(1-a*a)),r=[-z/2,a,z/2],p=x=>r.reduce((b,y)=>b*(x-y),1);
   let v=r.map((x,i)=>r.reduce((b,y,j)=>i===j?b:b*Math.abs(x-y),1));
   let j=v.indexOf(Math.min(...v));
   let s=line(22,109,462,109,pale)+poly(seq(151,i=>[22+440*i/150,109-102*p(i/75-1)]),ink,2)+arr(3,i=>disc(242+220*r[i],109,6,j===i?red:ink,cream,1));
   s+=label(466,123,'x',ink,14)+label(44,30,'$\\omega(x)$',ink,14);
   return [s,tr('<b>Smallest slope '+fmt(v[j])+'.</b> In this three-root family, centering the middle root gives the optimum 0.5.','<b>傾きの絶対値の最小値は'+fmt(v[j])+'。</b>　中央の根を原点に置くと、最適値0.5を達成します。')]
 });
 case 'symmetry':return demo([range('Terms k',2,11,8)],k=>{
   let q=Math.max(0,2*k-13);
   return [bars(seq(10,i=>Math.max(0,2*(i+2)-13)),k-2,seq(10,i=>i+2)),tr('<b>'+q+' free parameters.</b> '+(q?'A continuous family appears as soon as the cap is relaxed.':'The representation remains unique up to order and compensating signs.'),'<b>自由に動かせる変数は'+q+'個。</b>　'+(q?'係数の上限を緩めると、連続的な分解の族が生じます。':'順序や相殺する符号を除けば、表現は一意です。'))]
 });
 case 'breaking':return demo([range('Cap A',.05,1.3,1,.05)],a=>[plot(seq(26,i=>((i+1)/20)**2/100),Math.round(20*a)-1,seq(26,i=>i%5===0||i===Math.round(20*a)-1?fmt((i+1)/20):null),.02),tr('<b>Gap > '+fmt(a*a/100)+'.</b> Every optimal unrestricted three-term output breaks symmetry in this range.','<b>差は'+fmt(a*a/100)+'より大きくなります。</b>　この範囲では、3項の最適解はすべて対称性を破ります。')]);
 case 'joint':return demo([range('Axes d',2,100,36)],d=>[plot(seq(99,i=>Math.sqrt((i+2)/4)),d-2,seq(99,i=>(i+2)%20===0||i===d-2?i+2:null)), tr('<b>'+fmt(Math.sqrt(d/4))+'× the bound at four axes.</b> This is a ratio of theoretical bounds. The constants in the theorem are existential.','<b>4軸のときの'+fmt(Math.sqrt(d/4))+'倍。</b>　理論的な上限の比です。定理が保証するのは定数の存在です。')]);
 case 'cycles':return demo([range('Items',3,7,5)],n=>{
   let pos=i=>[242+173*Math.cos(Math.PI*i/n),109+89*Math.sin(Math.PI*i/n)];
   return [poly(seq(2*n+1,pos),red,2.5)+arr(2*n,i=>{let [x,y]=pos(i);return disc(x,y,16,i%2?ink:cream,ink,1)+label(x,y+4,'$\\{'+(i%2?Math.ceil(i/2)+','+(Math.ceil(i/2)%n+1):i/2+1)+'\\}$',i%2?cream:ink,10)}),tr('<b>'+2*n+' vertices.</b> This small example illustrates the rule. The challenge is to visit a positive fraction of a middle level.','<b>頂点は'+2*n+'個。</b>　この例は小さな輪です。論文の課題は中央の層の一定割合を通る道を作ることです。')]
 });
 case 'arrays':return demo([range('Boards',1,6,3)],n=>{
   let s=arr(36,i=>{let x=i%6,y=Math.floor(i/6),c=(x-y+6)%6;return disc(162+x*32,28+y*32,11,c>=n?cream:c===n-1?red:ink,pale,.7)});
   return example(s,tr('These '+n+' boards occupy '+6*n+' cells. The last board adds the dots in orange.',n+'枚で'+6*n+'マスを使います。最後の盤面で加わった点が橙色です。'))
 });
 case 'signs':return demo([range('Size N',4,22,12)],n=>{
   let v=n*(n-1)+2,w=v-(n%2?0:n/2-1);
   return [bars([v,w],1,['Invariant','Unrestricted']),tr('<b>'+v+' vs. '+w+'.</b> Allowing symmetry breaking saves '+(v-w)+' rank units.','<b>'+v+' 対 '+w+'。</b>　対称性を外すとランクを'+(v-w)+'だけ節約できます。')]
 });
 case 'degree':return demo([range('Bound B',1,8,4)],b=>{
   let s=arr(2*b+2,i=>disc(38+i*408/(2*b+1),179-141*i/(2*b+1),10,i===2*b+1?red:ink)+label(38+i*408/(2*b+1),182-141*i/(2*b+1),i-b,cream,10));
   return example(s,tr('There are '+(2*b+1)+' legal samples. The next value exceeds the bound. The theorem includes a sufficiently long sequence condition.','範囲に収まるのは'+(2*b+1)+'項です。次は上限を超えます。定理には数列が十分長いという条件があります。'))
 });
 case 'floors':return demo([range('Ratio index',1,3,1)],k=>{
   let [a,b]=[[7,5],[5,2],[5,3]][k-1];
   const v=seq(12,i=>Number(BigInt(a)**BigInt(i+1)/BigInt(b)**BigInt(i+1)));
   return example(dots(v,t=>t===1?cream:prime(t)?ink:red,4), tr('First 12 terms for '+a+'/'+b+'. A finite sample illustrates the pattern. The graph certificate handles infinitely many indices and every positive starting value.',a+'/'+b+'の最初の12項です。ここで見ているのは有限の例です。グラフによる証明は任意の正の初期値で無限に多くの項を扱います。'))
 });
 case 'pisot':return demo([range('Exponent',1,35,19)],n=>{
   let a=1.324717957244746,x=a**n,nearest=Math.round(x),signed=fmt(x-nearest),v=seq(35,i=>Math.abs(Math.round(a**(i+1))-a**(i+1)));
   return example(plot(v,n-1,seq(35,i=>i%5===0||i===n-1?i+1:null),.5),tr('Nearest integer ','最近整数は ')+'$m='+nearest+'$'+tr('. Signed difference ','。差は ')+'$a^{'+n+'}-m\\approx '+signed+'$'+tr('. The floor is ','。床は ')+'$'+Math.floor(x)+'$'+tr('.','。'))
 });
 case 'mills':return demo([range('Cubings k',0,3,1)],k=>{
   let s=arr(6,i=>disc(51+76*i,86,26,i<k?cream:ink,ink,1)+label(51+76*i,91,'p'+(i+1),i<k?ink:cream,15));
   return [s+label(51+76*k,149,'↑',red,25)+label(51+76*k,178,'first',red,13),tr('<b>First surviving index '+(k+1)+'.</b> The transformed input is x raised to '+3**k+'. Each dot stands for one prime test.','<b>最初に残るのは'+(k+1)+'番目。</b>　新しい出発点は x の'+3**k+'乗です。点はそれぞれ1回の素数判定を表します。')]
 });
 case 'fourier':return demo([range('Scale L',1,100,47)],L=>{
   const a=seq(100,i=>(.5*Math.log(i+1)+Math.log(i+1)**2/(2*Math.log(3)))/Math.log(10));
   return [plot(a,L-1,seq(100,i=>(i+1)%20===0||i===L-1?i+1:null)),tr('<b>h(r) / r ≈ '+fmt(10**a[L-1])+'.</b> The correction grows as the covering intervals get shorter.','<b>h(r) / r ≈ '+fmt(10**a[L-1])+'。</b>　覆いに使う区間を短くすると、補正は大きくなります。')]
 });
 case 'transfer':return demo([range('Fraction θ',.05,.95,.45,.05)],t=>{
   const a=3*45,b=45*t;
   const rect=(x,y,w,h,c)=>path('M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z',cream,1,c);
   let s=rect(155,20,a,a,ink)+rect(155+a,20,b,a,red)+rect(155,20+a,a,b,red)+path('M290 155h'+b+'v'+b+'h-'+b+'Z',ink,1,cream)+label(222,93,'P²',cream,18);
   return example(s,tr('X² − θ² = '+fmt((3+t)**2-t*t)+' = 3 × '+fmt(3+2*t)+'. This illustrates the elementary direction of transfer.','X² − θ² = '+fmt((3+t)**2-t*t)+' = 3 × '+fmt(3+2*t)+'。移し替えの基本的な向きを表しています。'))
 });
 case 'products':return demo([range('Stage j',1,6,3)],k=>{
   let den=1n,v=seq(6,i=>{let n=3n**BigInt(i+1),a=3n**n/2n**n,r=Number(100000000n*a/(den*den))/1e8;den*=a;return r});
   return example(plot(v,k-1,[1,2,3,4,5,6]),tr('Stage '+k+' gives '+fmt(v[k-1])+'. Rounded for display. Integer arithmetic keeps the very large numerator and denominator exact.','第'+k+'段階の比は'+fmt(v[k-1])+'です。分子と分母には整数演算を使い、表示用に丸めています。'))
 });
 case 'returns':return demo([range('Tolerance ε',.02,.45,.34,.01)],eps=>{
   const h=Math.round(100*eps),r=ReturnModel.first(h),X=d=>109+d*580;
   const H=162/r.row.length;
   let s=label(243,20,'$q='+r.q+'\\qquad E(q)\\approx '+r.error.toFixed(5)+'$',ink,15);
   const peak=r.error;
   r.row.forEach(({error},j)=>{
     const y=27+(j+.5)*H,color=peak===error?red:teal;
     s+=label(51,y+4,'i = '+j,ink,13)+line(109,y,399,y,'#d5dcda',2)+line(109,y,X(error),y,color,6)+disc(X(error),y,4,color)+label(445,y+4,Number(error.toFixed(5)),color,12)
   });
   s+=line(X(eps),27,X(eps),188,ink,1.4,'stroke-dasharray="4 3"')+label(X(eps),206,'ε = '+eps,ink,13);
   return [s,tr('<b>Least q = '+r.q+'.</b> The maximum occurs at i = '+r.row.findIndex(d=>d.error===peak)+'. Every smaller q fails. The last row is at or below 1/2 before rounding, so all later distances decrease.','<b>最小の q は '+r.q+'。</b>　最大誤差は i = '+r.row.findIndex(d=>d.error===peak)+' で生じます。より小さな正整数はすべて条件を外れます。最終行では丸める前の値が 1/2 以下なので、以降の距離は減り続けます。')]
 });
 case 'series':return demo([range('Spacing m',1,5,2)],m=>[dots(seq(30,i=>i+1),x=>x%m?cream:red,10),tr('<b>Exponent '+(3**m-1)+'.</b> Orange positions are retained. This periodic choice is one of many possible supports.','<b>無理数度は'+(3**m-1)+'。</b>　橙色の位置だけを残しています。周期的な配置は多くの選び方の一例です。')]);
 case 'cantor':return demo([range('Exponent τ',2,20,8,.5)],t=>{
   let s=arr(4,i=>{let v=[2,2,t,Infinity][i];return label(71,42+i*45,['x','y','x + y','x − y'][i],ink,15)+line(126,37+i*45,126+(isFinite(v)?v:20)*14,37+i*45,i===2?red:ink,12,i===3?'stroke-dasharray="2 15"':'')+label(447,43+i*45,i===3?'∞':v,ink,17)});
   return [s,tr('<b>μ(x + y) = '+t+'.</b> Each setting chooses a corresponding set. The dashed line denotes an infinite exponent.','<b>μ(x + y) = '+t+'。</b>　設定ごとに対応する集合が変わります。点線は無理数度が無限大であることを示します。')]
 });
 }
}

// The paper readers keep the user's example until the play button is pressed.
// Sample paths dwell on thresholds instead of scanning every intermediate value.
let demoStop=()=>{};
function demoPlayback(host,id,controls,draw){
  const inputs=Array.from(host.querySelectorAll('input'));
  const play=host.querySelector('#previewDemo'),reset=host.querySelector('#resetDemo');
  const examples=comparisons[id].values;
  host.querySelectorAll('[data-case]').forEach((button,j)=>{
    button.onclick=()=>{stop();i=0;put(examples[j])}
  });
  let interval=0,i=0;
  function caption(){
    play.innerHTML=ic(interval?'pause':'play')+ (interval?tr('Pause','一時停止'):tr('Play both cases','2条件を順に表示'));
    play.setAttribute('aria-pressed',!!interval)
  }
  function stop(){clearInterval(interval);interval=0;caption()}
  function put(values){[values].flat().forEach((x,j)=>inputs[j].value=x);draw()}
  function advance(){
    if(document.hidden)return;
    if(!host.isConnected||!host.closest('dialog[open]')){stop();return}
    put(examples[i++]);if(i>=examples.length){i=0;stop()}
  }
  play.onclick=()=>{if(interval){stop();return}interval=setInterval(advance,5200);caption();advance()};
  reset.onclick=()=>{stop();i=0;put(controls.map(a=>a[3]))};
  host.oninput=()=>{stop();i=0;draw()};
  host.onpointerdown=e=>{if(e.target.matches('input'))stop()};
  demoStop=stop;caption()
}

