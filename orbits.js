(({add,t,M,F,R,A,round,note,eq,label,side,cell,grid,mat,tap,choose,sea,gold,rose,ice,blue,dim,fog,rect,L,dot,curve,fig,at,ring,vec,plot,sum,mul,bits,pop,rank,perms,same})=>{

const primes=[2,3,5,11,13],colors=[blue,gold,sea,rose,'#c6acff'];
// In units of 7^(-7), all floor discontinuities are integral.
function partition(base,mask){
 const D=7**7,lo=base*D,hi=lo+D;
 let active=[[lo,hi]];
 return seq(7,i=>{
   const step=5**(i+1)*7**(6-i),segments=[],pass=[];
   for(const [a,b] of active)for(let k=Math.floor(a/step);k*step<b;k++){
     const l=Math.max(a,k*step),r=Math.min(b,(k+1)*step),p=primes.findIndex((q,j)=>(mask>>j&1)&&k%q===0);
     segments.push([l,r,p,k]);
     if(p<0)pass.push([l,r])
   }
   active=pass;
   return {segments,pass,width:sum(pass.map(([a,b])=>b-a))/D}
 })
}
add('floors',()=>[
 t('どの初期値なら、七段の整除条件をくぐり抜けるか','Which starting intervals survive seven divisibility tests?'),
 t('横幅は初期値 $\\xi$ が動く単位区間です。上から順に $\\lfloor\\xi(7/5)^n\\rfloor$ が選んだ素数で割り切れる部分を除きます。除いた場所にはその素数の色が一度だけ付き、白い部分だけが次へ残ります。素数を外して、それまで消えていた区間を追ってください。','The horizontal axis spans a whole unit interval of starting values $\\xi$. In each row remove the parts where $\\lfloor\\xi(7/5)^n\\rfloor$ is divisible by a selected prime. The first divisor colors the removed portion. Only white intervals pass to the next row. Disable a prime to trace newly surviving intervals.'),
 t('七段目までの全ての切れ目が $7^{-7}$ の整数倍なので、有限区間を丸めずに判定できます。論文は全ての正の初期値で無限回の整除を示します。その証明では取り得る剰余と繰り上がりの遷移を有限グラフで検証します。','All boundaries through row seven are multiples of $7^{-7}$, so every interval here is tested exactly. The paper proves infinitely many hits for every positive start by certifying a finite graph of possible residues and carries.')
],[[[781,31],'最後の区間','Last interval'],[[781,30],'2を外す','Remove 2'],[[284,31],'別の初期区間','Another interval']],([b,mask])=>{
 const rows=partition(b,mask),hit=rows.findIndex(x=>!x.pass.length),end=hit<0?6:Math.max(0,hit-1),last=rows[end],D=7**7;
 const x=u=>46+(u/D-b)*420;
 let g=at(46,16,String(b))+at(466,16,String(b+1))+at(17,16,'n',dim);
 rows.forEach(({segments},i)=>{
  const y=33+34*i;
  g+=rect(46,y,420,25,'#061421')+at(17,y+12,i+1,dim)+segments.map(([a,c,p,k])=>rect(x(a),y,x(c)-x(a),25,p<0?ice:colors[p],0)+
    (x(c)-x(a)>44?at((x(c)+x(a))/2,y+13,k,'#0a2334',14,55):'')).join('')
 });
 const chosen=last.pass.toSorted(([a,b],[c,d])=>d-c-b+a)[0],s=chosen?chosen[0]:0;
 if(chosen)g+=L(x(s),27,x(s),59+34*end,rose,1.5,'3 3');
 return [grid(5,primes.map((p,i)=>tap(1,mask^(1<<i),mask>>i&1,'<i style="background:'+colors[i]+'"></i>'+F(p),'sieve')).join(''))+
  fig(g,273)+note(t('数字はその区間の床の値。細い区間では表示を省いています。','Each number is the floor on that interval. Narrow segments omit labels.'))+
  (chosen?label(t('破線の初期値における床の列','Floors at the start marked by the dashed line'))+grid(7,A(7,i=>cell(F(Math.floor(s/(5**(i+1)*7**(6-i)))),i===hit?'rose':'sea')),'compact'):''),
 choose(0,b,t('初期区間を選び、図の素数を切り替える','Choose an interval and toggle primes in the diagram'),[22,284,781].map(v=>'$['+v+','+(v+1)+')$'),[22,284,781])+choose(1,mask,t('整除に使う素数','Divisor set'),[t('全て','All'),t('2と3のみ','Only 2 and 3'),t('全て外す','None')],[31,3,0]),
 hit<0?t('七段後も初期区間の $'+round(rows[6].width*100,3)+'\\%$ が残る','$'+round(rows[6].width*100,3)+'\\%$ of the original interval survives'):t('第'+(hit+1)+'段で最後の区間が消える','The last interval vanishes in row '+(hit+1)),
 hit<0?t('ここで白く残った初期値が、この先も合成数を避けるとは限りません。選んだ素数以外で既に割り切れている可能性もあります。','Survival at this depth says nothing about future terms. Even an earlier term may already be composite through a different prime.'):t('消える一段前に残った区間の幅の合計は $'+Math.round(last.width*D)+'/7^7$。次の段でそれを除いた色の素数を外すと、以前の段階での分岐も変わります。','Combined width before elimination was $'+Math.round(last.width*D)+'/7^7$. Disabling a prime responsible for that last removal can also change branching much earlier.')]
});
const alpha=1.324717957244746,angle=Math.acos(-(alpha**1.5)/2);
const traces=[3,0,2];
for(let k=3;k<=3**8;k++)traces.push((traces[k-2]+traces[k-3])%9);
add('pisot',()=>[
 t('整数に近づく向きだけで床が変わる','Approaching an integer from opposite sides'),
 t('方程式 $X^3=X+1$ の実根 $\\alpha$ と、非実根 $\\beta,\\bar\\beta$ を使います。三つの $n$ 乗の和は整数 $T_n$ です。$\\beta^n$ の向きが右半円なら $\\alpha^n$ は整数の左、左半円なら右に来ます。三乗を重ねて実部の符号と床の剰余を追います。','For the real root $\\alpha$ of $X^3=X+1$ and conjugates $\\beta,\\bar\\beta$, the sum of the three powers is an integer $T_n$. A direction in the right semicircle for $\\beta^n$ puts $\\alpha^n$ just below that integer. Cube repeatedly and track which side and residue occur.'),
 t('図ではトレースの剰余を $T_n=T_{n-2}+T_{n-3}$ で計算し、角度は数値で示します。論文では最大絶対値の非実共役がある Pisot 数について、補正がいずれの向きにも無限に現れることを合成数の証明に用います。','The residue uses $T_n=T_{n-2}+T_{n-3}$, and angles are numerical. For Pisot numbers with a dominant nonreal conjugate among the other roots, the paper uses both signs recurring infinitely often to force infinitely many composite floors.')
],[[[2],'整数の右','Above'],[[5],'実部が小さい段階','Near the axis'],[[6],'整数の左','Below'],[[7],'再び反転','Back again']],([j])=>{
 const n=3**j,v=n*angle,c=Math.cos(v),t0=traces[n],r=t0-+(c>0),col=c>0?gold:sea,E=Math.log10(2*Math.abs(c))-n*Math.log10(alpha)/2,p=Math.floor(E);
 const g=fig(A(2,i=>{
   const x=124+252*i,a=v*(i?1:1/3);
   return ring(x,106,78,dim)+L(x-82,106,x+82,106,fog)+L(x,23,x,189,dim,1,'4 5')+vec(x,106,78,a,Math.cos(a)>0?gold:sea)+L(x+78*Math.cos(a),106-78*Math.sin(a),x+78*Math.cos(a),106,ice,1.2,'3 4')+at(x,207,R`\beta^{${i?n:n/3}}`,ice,19)
 })+at(250,105,R`\mapsto`,dim,27)+
 L(50,266,450,266,dim,1.5)+L(250,254,250,278,ice,2)+dot(250-165*c,266,6,col)+at(250,293,'T_n',ice,19)+at(250-165*c,240,R`\alpha^n`,col,19),316);
 return [g+note(t('円は方向のみ。下の線では整数からの距離を $2|\\beta|^n$ で割っています。','Directions only. The line below measures displacement in units of $2|\\beta|^n$.'))+
 eq(R`\alpha^n-T_n\approx ${c>0?'-':''}${round(10**(E-p))}\times 10^{${p}}`)+grid(7,A(7,i=>tap(0,i+2,j===i+2,F('3^{'+(i+2)+'}'),Math.cos(3**(i+2)*angle)>0?'gold':'sea'))),
 choose(0,j,t('同じ整数の側が続く区間と、その後','Choose an exponent'),[2,5,6,7].map(i=>'$n='+3**i+'$'),[2,5,6,7]),
 t('床は法9で','Floor modulo nine')+' $'+r+'$',
 t('トレースは法9で $'+t0+'$。','The trace is $'+t0+'$ modulo nine. ')+(c>0?t('わずかでも整数を下回れば床は1小さくなります。この剰余だけでは合成数とは言えません。','An arbitrarily small displacement below an integer lowers the floor by one. This residue alone does not establish compositeness.'):t('整数をわずかに上回るため床はトレースと同じです。値は3より大きく、3で割れるので合成数です。','The power sits just above the integer, so its floor equals the trace. It exceeds three and is divisible by three, hence composite.'))]
});


const prime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(!(n%i))return false;return true};
const children=p=>seq((p+1)**3-p**3,i=>p**3+i).filter(prime);
add('mills',()=>[
 t('三乗で保たれる素数の枝を、二乗でたどる','Follow the same prime branches under squaring and cubing'),
 t('最初の二つの条件を $y=x^3$ で書くと、$\\lfloor y\\rfloor$ と $\\lfloor y^3\\rfloor$ が素数です。上段はこの条件を通る区間です。下段では $x$ を $x^2$ または $x^3$ に移した後、最初の条件が通る部分を緑で示します。枝を選んで拡大してください。','Write $y=x^3$. The first two conditions require primes $\\lfloor y\\rfloor$ and $\\lfloor y^3\\rfloor$. The top strip shows the surviving intervals. The bottom tests the first condition after replacing $x$ by $x^2$ or $x^3$. Choose a branch to magnify it.'),
 t('三乗すると条件列の先頭を一つ落とすため、どの深さでも残りがそのまま使えます。二段を通った区間が無限に延びる保証はありません。論文で実解析的な自己写像を分類するには、無限に残る枝についての議論が必要です。','Cubing drops the first condition and keeps the entire remaining sequence. Passing two levels does not ensure an infinite extension. The classification of real analytic self-maps needs control of branches surviving at all depths.')
],[[[2,3,0],'三乗で移す','Cube'],[[2,2,0],'同じ枝を二乗','Square'],[[2,2,2],'枝ごと失う','Whole branch lost'],[[2,3,2],'三乗に戻す','Restore cube']],([p,e,idx])=>{
 const ps=children(p),i=Math.min(idx,ps.length-1),k=ps[i],edges=q=>[Math.cbrt(q),Math.cbrt(q+1)];
 function parts(q){
  const [l,r]=edges(q);
  if(e===3)return [[l,r,q]];
  const out=[];
  for(let v=Math.floor(l*l+1e-10);v<r*r-1e-10;v++)out.push([Math.max(l,Math.sqrt(v)),Math.min(r,Math.sqrt(v+1)),v]);
  return out
 }
 const [a,b]=edges(k),x=u=>30+(u-p)*440,z=u=>30+(u-a)/(b-a)*440;
 const pieces=parts(k),ok=pieces.filter(s=>prime(s[2])).length,full=ps.filter(q=>parts(q).every(s=>prime(s[2]))).length;
 const top=ps.map(q=>{const [l,r]=edges(q);return rect(x(l),35,x(r)-x(l),26,q===k?gold:blue,1)+parts(q).map(([s,t,v])=>rect(x(s),79,x(t)-x(s),26,prime(v)?sea:rose,1)).join('')}).join('');
 return [fig(at(26,16,p)+at(472,16,p+1)+rect(30,35,440,26,fog)+rect(30,79,440,26,fog)+top+L(x(a),108,30,171,gold,1.4)+L(x(b),108,470,171,gold,1.4)+at(250,152,R`\lfloor y^3\rfloor=${k}`,gold,19,240)+pieces.map(([s,t,v])=>rect(z(s),171,z(t)-z(s),42,prime(v)?sea:rose,1)+at((z(s)+z(t))/2,192,v,'#061829',21)).join('')+
 at(250,239,R`\lfloor y^{${e}}\rfloor`,ice,20),258)+label(t('第2段の素数を選ぶ　緑は全て通過、金は一部分、赤は消滅','Choose a second prime · green survives, gold splits, red disappears'))+
 grid(Math.min(ps.length,6),ps.map((q,j)=>{const v=parts(q).map(s=>prime(s[2]));return tap(2,j,i===j,F(q),v.every(Boolean)?'sea':v.some(Boolean)?'gold':'rose')}).join('')),
 choose(0,p,t('最初の素数','Initial prime'),['$2$','$3$'],[2,3])+choose(1,e,t('変換','Map'),['$x\\mapsto x^2$','$x\\mapsto x^3$'],[2,3]),
 t(ps.length+' 本中 '+full+' 本が全区間を保つ',full+' of '+ps.length+' branches survive intact'),
 e===3?t('変換後の最初の床は、もとの第2段の素数 $'+k+'$ そのものです。別の枝に移っても二段の境界が重なります。','The first floor after cubing is the old second prime $'+k+'$. The two sets of boundaries coincide on every branch.'):ok===pieces.length?t('ここでは二乗でも区間全体が残りました。赤や金の枝ではどの値が出るか比べてください。','Squaring happens to keep this entire interval. Compare the values on a red or gold branch.'):t('二乗すると別の位置に整数の境界が来ます。この枝の中で現れる合成数は $'+pieces.filter(s=>!prime(s[2])).map(s=>s[2]).join(',')+'$ です。','Squaring moves the integer boundaries. The composite values on this branch are $'+pieces.filter(s=>!prime(s[2])).map(s=>s[2]).join(',')+'$.')]
});
function section(p,d){
 let list=[p];for(let j=1;j<d;j++)list=list.flatMap(children);
 const interval=(k,n)=>[(k+1)**(-1/3**n),k**(-1/3**n)], [a,b]=interval(p,1);
 const parts=list.map(k=>{
   const [l,r]=interval(k,d),L=-Math.log(r-l);
   return {l,r,x:(l+r)/2,w:(r-l)*Math.sqrt(L)*Math.exp(Math.log(L)**2/(2*Math.log(3)))}
 });
 return {parts,a,b}
}
add('fourier',()=>[
 t('素数条件を通る区間から、フーリエ和を組み立てる','From prime intervals to a Fourier sum'),
 t('素数条件を満たす $A$ の逆数 $x=1/A$ を考えます。上の帯は最初の素数を2に固定したときの候補区間です。各区間の中点 $x$ を位相 $-2\\pi f x$ の方向に写し、その方向へ区間の重みだけ進みます。深さを変え、折れ線の終点がどこに残るか見てください。','Take reciprocals $x=1/A$ of numbers satisfying the prime conditions. Fix the first prime at two. The strip shows intervals still allowed. Each midpoint $x$ contributes a step with angle $-2\\pi f x$ and length given by its interval weight. Change the depth and follow the endpoint of the path.'),
 t('長さ $r$ に対する論文のゲージ $h(r)$ で重み付けし、合計を1に規格化した有限和です。図だけでは極限測度の減衰率は分かりません。論文の減衰評価には素数分布に関する外部の結果を使います。','This is a finite midpoint sum normalized to total mass one, using the gauge $h(r)$ from the paper. Its cancellation does not establish decay of the limiting measure. The proof uses external estimates for the distribution of primes.')
],[[[2,0,0],'位相をそろえる','Aligned'],[[2,15,0],'位相を分ける','Different phases'],[[3,15,0],'区間を細分','Refine'],[[3,60,0],'高い周波数','Higher frequency']],([d,f,weight])=>{
 const {a,b,parts}=section(2,d),map=x=>24+452*(x-a)/(b-a),W=s=>weight===0?s.w:weight===1?s.r-s.l:1,total=sum(parts.map(W)),points=[[361,183]];
 let X=0,Y=0;
 const mapPhase=parts.map(({x,l,r},i)=>{
   const theta=-2*Math.PI*f*x,c=Math.cos(theta),s=Math.sin(theta),w=W(parts[i])/total,col=colors[Math.min(4,Math.floor((x-a)*5/(b-a)))];
   X+=w*c;Y+=w*s;points.push([361+91*X,183-91*Y]);
   return rect(map(l),14,Math.max(.65,map(r)-map(l)),21,col,.3)+dot(132+90*c,183-90*s,d===3?2:5,col)
 }).join('');
 const g=fig(rect(24,14,452,21,fog)+at(47,54,round(a,4),dim)+at(451,54,round(b,4),dim)+[132,361].map(x=>ring(x,183,90,dim)+L(x-96,183,x+96,183,fog)+L(x,87,x,279,fog)).join('')+mapPhase+L(361,183,...points.at(-1),gold,2,'5 4')+curve(points,sea,2.4)+dot(361,183,3,ice)+dot(...points.at(-1),5,gold),288);
 return [g+grid(2,cell(t('中点の位相','Midpoint phases'),'axis')+cell(t('重み付き和の軌跡','Cumulative sum'),'axis'))+eq(R`\left|\sum_j w_j e^{-2\pi i f x_j}\right|\approx ${round(Math.hypot(X,Y),4)}`)+note(t('白点が始点、金の点が終点です。両者の距離が規格化した和の絶対値です。','White marks the start and gold the end. Their separation gives the magnitude of the normalized sum.')),
 choose(0,d,t('課す素数条件の段数','Prime conditions'),['$2$','$3$'],[2,3])+choose(1,f,t('周波数','Frequency'),[0,5,15,30,60,140].map(x=>'$'+x+'$'),[0,5,15,30,60,140])+choose(2,weight,t('重み','Weight'),[t('論文のゲージ','Gauge'),t('区間長','Length'),t('等分','Uniform')]),
 t(parts.length+' 本の区間からの寄与',parts.length+' interval contributions'),
 f===0?t('周波数が零なら全ての向きが一致します。周波数を上げ、細分化する前と後で相殺がどれだけ変わるかを比べてください。','At frequency zero all directions agree. Raise the frequency, then compare cancellation before and after refinement.'):t('左の円上の点は位置だけで決まり、重みを変えても動きません。右の各辺の長さは変わるので、同じ区間でもどの測度を置くかで相殺の度合いが変わります。','Changing weights leaves every direction on the left fixed. The step lengths on the right change, so the very same intervals can exhibit different degrees of cancellation.')]
});
Object.assign(Figures,{partition,children,section});

})(Figures);

