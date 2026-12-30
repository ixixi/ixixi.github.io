// Each route moves between mathematical objects, tests and conclusions.
// SVG carries geometry only. All labels pass through the shared math engine.
(()=>{
 const {add,t,F,R,A,round,note,eq,label,side,cell,grid,mat,tap,choose,sea,gold,rose,ice,blue,dim,fog,rect,L,dot,curve,fig,at,ring,plot,sum,rank}=Figures;
 const range=n=>Array.from({length:n},(_,i)=>i),join=xs=>xs.join('');
 const nth=(axis,i,name,values,render=x=>'$'+x+'$')=>choose(axis,i,name,values.map(render),values);
 const bin=(n,k)=>k<0||k>n?0:range(k).reduce((a,i)=>a*(n-i)/(i+1),1);
 const circle=(x,y,r,n,i,offset=-Math.PI/2)=>[x+r*Math.cos(offset+i*2*Math.PI/n),y+r*Math.sin(offset+i*2*Math.PI/n)];
 function arrow(a,b,c){
   const len=Math.hypot(b[0]-a[0],b[1]-a[1]),x=(b[0]-a[0])/len,y=(b[1]-a[1])/len;
   const p=(s,d)=>[a[0]+s*x-d*y,a[1]+s*y+d*x];
   return L(...p(17,0),...p(len-21,0),c,2.6)+curve([p(len-30,-5),p(len-20,0),p(len-30,5)],c,2.6);
 }
 // Monic polynomials, coefficients in descending order. At degree five a
 // reducible polynomial has a monic divisor of degree one or two.
 function quotient(a,b,p){
   let w=a.slice(),q=[];
   while(w.length>=b.length){
     const f=w[0];q.push(f);
     b.forEach((v,i)=>w[i]=((w[i]-v*f)%p+p)%p);
     w.shift()
   }
   return w.some(Boolean)?null:q
 }
 function factor(a,p){
   for(let d=1;2*d<=a.length-1;d++)for(let i=0;i<p**d;i++){
     const b=[1,...range(d).map(j=>Math.floor(i/p**j)%p)],q=quotient(a,b,p);
     if(q)return [...factor(b,p),...factor(q,p)]
   }
   return [a]
 }
 const polyTex=a=>join(a.map((v,i)=>{
    const n=a.length-1-i;
    return v===0?'':(i?'+':'')+(v===1&&n?'':v)+(n?'x'+(n===1?'':'^'+n):'')
 }));
 const primes={1:[2,5],5:[11,5],12:[13,3],38:[3,5]};
 function witness(m,index){
   const p=primes[m][index],a=range(6).map(i=>{
     const n=BigInt(m*i);return Number((3n**n/2n**n)%BigInt(p))
   });
   return {p,a,parts:factor(a,p)}
 }
 Figures.quinticWitness=witness;
 add('hilbert',()=>[
  t('五次式の因数分解から根の置換を読む','From factors modulo primes to permutations of five roots'),
  t('まず丸める前の五つの根を見ます。切り捨て後は、二つの素数を法として因数分解します。重根がなければ、既約因子の次数がガロア群に含まれる置換の巡回の長さを与えます。','Start with the five roots before rounding. Then factor the rounded polynomial modulo two primes. For a squarefree reduction the degrees of the irreducible factors give the cycle lengths of a permutation in the Galois group.'),
  t('図は選んだ四つの指数で、整数係数を正確に計算し有限体上で因数分解します。各巡回図は置換の型を表します。一般の指数で例外が有限になる理由は、普遍ヒルベルト性の証明にあります。','For each of four exponents the figure computes the integer coefficients exactly and factors over finite fields. The diagrams show cycle types. Finiteness of the exceptional indices comes from the universal Hilbert theorem.')
 ],[[[0,1,1],'丸める前','Before rounding'],[[1,1,1],'五次因子','Degree five'],[[2,1,1],'二次と三次','Two plus three'],[[3,1,1],'互換を取り出す','Extract a swap'],[[4,1,1],'全置換を生成','Generate the group']],([step,m,dist])=>{
  const w=witness(m,step===1?0:1);
  const controls=choose(0,step,t('根に対する作用','Action on the roots'),['$C_2$','$5$','$2+3$',R`$\sigma^3$`,'$S_5$'])+
   nth(1,m,t('指数 $m$','Exponent $m$'),[1,5,12,38])+
   (step===4?nth(2,dist,t('五巡回に沿った互換の間隔','Distance around the cycle'),[1,2]):'');
  let graphic='',body,head;
  if(step===0){
   const z=i=>circle(250,124,102,6,i,0);
   graphic=L(72,124,428,124,fog)+L(250,6,250,242,fog)+ring(250,124,102,fog,2)+ring(...z(0),7,dim,2)+
    [1,2].map(i=>L(...z(i),...z(6-i),sea,2.5,'6 4')).join('')+A(5,i=>dot(...z(i+1),9,i===2?gold:sea))+
    at(395,124,'q',dim,19,50)+at(106,124,'-q',gold,19,64);
   head=t('複素共役は二対を同時に入れ替える','Conjugation swaps two pairs at once');
   body=t('白抜きの $q$ を除いた五点が根です。金色の $-q$ は有理数なので固定されます。残る二対は同じ二次体に属するため、独立には入れ替えられません。','Remove the open point $q$. The gold root $-q$ is rational and fixed. Both conjugate pairs lie in the same quadratic field, so they cannot be swapped independently.');
   return [eq(R`q=(3/2)^{${m}},\quad f(x)=\frac{x^6-q^6}{x-q}`)+fig(graphic,250)+note(t('複素平面上の根。破線が共役対です。','Roots in the complex plane. Dashed lines join conjugates.')),controls,head,body]
  }
  const five=step===1||step===4;
  const P=i=>five?circle(250,126,99,5,i):i<2?[68+115*i,126]:circle(358,130,92,3,i-2);
  if(five){
    graphic+=A(5,i=>step===1?arrow(P(i),P((i+1)%5),sea):L(...P(i),...P((i+dist)%5),i===0?gold:sea,3.5));
    graphic+=at(250,134,step===1?R`\tau`:'S_5',ice,24,68)
  }else{
    graphic+=L(...P(0),...P(1),gold,3)+at(125,92,'(1\\;2)',gold,19);
    if(step===2)graphic+=A(3,i=>arrow(P(i+2),P((i+1)%3+2),sea));
    else graphic+=A(3,i=>ring(...P(i+2),24,fog,2))
  }
  graphic+=A(5,i=>dot(...P(i),16,!five&&i<2?gold:step===3?dim:ice)+at(...P(i),i+1,ink,18,32));
  let cap;
  if(step<=2){
   cap=label(t('切り捨て後の既約因子','Irreducible factors after rounding')+R` $\,(\bmod\;${w.p})$`)+w.parts.map(a=>eq(polyTex(a))).join('');
   head=step===1?t('既約な五次式は五巡回を与える','An irreducible quintic gives a five-cycle'):t('三乗すると二点だけが入れ替わる','Cubing leaves only one swap');
   body=step===1?t('この素数では一次・二次のモニック因子が一つもありません。五次式が可約ならそのどちらかがあるはずです。五巡回だけでは全置換が得られるとは限りません。','No monic linear or quadratic polynomial divides the reduction. A reducible quintic would have one. A five-cycle by itself still does not force the whole group.'):t('別の素数では、互いに素な二次と三次の因子が現れます。対応する置換を三回行うと三巡回は消え、互換が一つだけ残ります。','At a second prime we obtain coprime factors of degrees two and three. Apply that permutation three times. The three-cycle disappears and the transposition survives.')
  }else if(step===3){
   cap=eq(R`\sigma=(1\;2)(3\;4\;5),\qquad \sigma^3=(1\;2)`);
   head=t('二つの素数から得た情報を合わせる','Combine evidence from both primes');
   body=t('番号は巡回型を表すために振り直しています。互換が五巡回のどの二点を入れ替えるかは、因子の次数だけでは分かりません。次の図では両方の可能性を試せます。','Labels here illustrate the cycle type. The factor degrees do not identify which pair is exchanged relative to the five-cycle. Both possible distances are available in the next view.')
  }else{
   cap=eq(R`\tau^i(1\;${dist+1})\tau^{-i}\quad (0\le i<5)`);
   head=t('どちらの間隔でも全五点がつながる','Both distances connect all five vertices');
   body=t('金色の互換を五巡回で共役すると、青緑の辺の互換も得られます。五角形でも星形でも連結なので、経路に沿う互換の積で任意の二点を交換できます。従って群は $S_5$ です。','Conjugating the gold swap by the five-cycle supplies all teal swaps. Both the pentagon and the star are connected. Swaps along a path generate the swap of its endpoints, giving all of $S_5$.')
  }
  return [cap+fig(graphic,254)+note(step===4?t('辺は群に属する互換を示します。','Each edge represents a transposition in the group.'):t('点は根のラベルです。平面上の位置に意味はありません。','Each vertex labels a root. Positions are schematic.')),controls,head,body]
 });
// Exact matching model for the three rows of the 30-point construction.
 const splits=[[[4,4],[3,5]],[[5,5],[3,7]],[[6,6],[5,7]]];
 const countSplits=(q,counts)=>[3,4,5,6,7].map((k,i)=>{
   const target=[1,1,2,1,1][i]*q;
   const have=sum(splits.map(([a,b],r)=>a.filter(x=>x===k).length*(q-counts[r])+b.filter(x=>x===k).length*counts[r]));
   return [have,target]
 });
 Figures.splitCounts=countSplits;
 add('cancel',()=>[
  t('30点の配置で回路の長さを揃える','Matching circuit lengths on 30 points'),
  t('各行のブロックを二通りに分けられます。右側の選択肢は、不等分割を使うコピーの数です。五種類の回路を一つも余らせずにすべて揃えられるか試してください。','Each row has two allowed splits. Choose how many copies use the unequal split in each row. Can you match all five target counts with no surplus?'),
  t('これは退化の存在と同値な分割問題です。長さ四の個数に注目すれば、全ての奇数次元を一度に除外できます。偶数次元では二コピーの構成を繰り返せます。','This matching problem is equivalent to existence of a degeneration. The count of fours excludes every odd dimension. Repeating the two-copy solution covers every even dimension.')
 ],[[[1,0,0,0],'一コピー','One copy'],[[2,0,0,0],'等分割のみ','All equal'],[[2,1,1,1],'全て一致','Exact match'],[[3,1,1,1],'奇数の障害','Odd obstruction']],([q,...raw])=>{
  const c=raw.map(n=>Math.min(n,q)),rows=countSplits(q,c),ok=rows.every(([a,b])=>a===b);
  const bands=label(t('回路の長さ','Circuit length'))+grid(5,A(5,i=>cell(F(i+3),i===1?'gold':'')))+
   label(t('分割後の個数 / 目標個数','Supplied / required'))+grid(5,rows.map(([a,b])=>cell(F(a+'/'+b),a===b?'sea':'rose')).join(''))+
   fig(A(5,i=>{
     const [a,b]=rows[i],x=50+i*100;
     return A(Math.max(a,b),j=>dot(x,147-j*18,6,j<Math.min(a,b)?sea:j<a?rose:fog)+(j>=a?ring(x,147-j*18,6,gold,1.8):''))
   }),166)+note(t('青緑は一致、赤は余り、金の輪は不足です。','Teal marks matched circuits, red marks surplus and open gold rings mark shortages.'));
  return [bands,nth(0,q,t('コピー数 $q$','Copies $q$'),[1,2,3,4])+join(splits.map(([a,b],i)=>nth(i+1,c[i],'$'+a.join('+')+'\\to '+b.join('+')+'$ · '+t('不等分割の数','unequal splits'),range(q+1)))),
   ok?t('すべての長さを過不足なく供給','Every length matches'):q%2?t('長さ四は必ず偶数個','Fours must come in pairs'):t('三行それぞれで半数ずつを変更','Change half the copies in every row'),
   ok?t('各行で二種類の分割を同数ずつ選びました。長さの一致から対応する局所写像の極限を組み立てられます。','Equal and unequal splits occur equally often in each row. The matching gives the local limits realizing the degeneration.'):t('長さ四を作れるのは最初の行の $4+4$ だけです。目標には各コピーに一つ必要です。ほかの行を変えても四の過不足は変わりません。','Only the first row produces fours, through $4+4$. The target needs one per copy. Adjusting either other row cannot change the mismatch in fours.')]
 });

 function corners(mask){
  const e=(i,j)=>mask>>(3*i+j)&1,paths=[];
  for(const i of range(3))for(const j of range(3))if(!e(i,j))
   for(const a of range(3))for(const b of range(3))if(e(i,b)&&e(a,b)&&e(a,j))paths.push([i,j,a,b]);
  return paths
 }
 Figures.missingCorners=corners;
 add('prices',()=>[
  t('完全二部成分を壊す一辺','A single edge can break equality'),
  t('左と右の各三頂点の間にある辺を、下の隣接行列で追加・削除できます。赤の破線を補うか、青緑の道の一辺を消して、長さ三の誘導道が残るか見てください。','Toggle entries of the adjacency matrix below the diagram. Fill the dashed corner or remove an edge of the highlighted path. Does another induced three-edge path remain?'),
  t('全ての二行二列を走査し、等号を妨げる具体的な四頂点を探します。価格そのものの数値計算は行いません。','The figure searches every two-by-two submatrix for a four-vertex obstruction to equality. It does not estimate the spectral price.')
 ],[[[283],'二つの成分','Two components'],[[315],'橋を加える','Join them'],[[511],'全て補う','Fill all edges'],[[495],'一辺を除く','Delete one edge']],([mask])=>{
  const paths=corners(mask),w=paths[0],focus=w?[3*w[0]+w[3],3*w[2]+w[3],3*w[2]+w[1]]:[],hole=w?3*w[0]+w[1]:-1;
  const y=i=>32+77*i;
  return [fig(A(9,k=>{const a=y(Math.floor(k/3)),b=y(k%3);return k===hole?L(105,a,395,b,rose,3,'9 6'):mask>>k&1?L(105,a,395,b,focus.includes(k)?sea:w?fog:blue,focus.includes(k)?4:2):''})+
   A(3,i=>dot(105,y(i),9,ice)+dot(395,y(i),9,ice)+at(61,y(i),'x_'+(i+1),ice,20,62)+at(439,y(i),'z_'+(i+1),ice,20,62)),220)+
   grid(3,A(9,k=>tap(0,mask^(1<<k),mask>>k&1,F('x_'+(1+Math.floor(k/3))+'z_'+(1+k%3)),hole===k?'rose':focus.includes(k)?'sea':mask>>k&1?'blue':'',t('辺','Edge')+' '+(1+Math.floor(k/3))+' / '+(1+k%3))))+note(t('枠のあるマスが辺です。','Outlined cells are present edges.')),
   choose(0,mask,t('辺の配置','Edge support'),[t('分離','Separate'),t('連結','Join'),t('完全','Complete')],[283,315,511]),
   mask===0?t('辺を一つ以上選択','Select at least one edge'):w?t('等号を妨げる誘導道が $'+paths.length+'$ 本','Induced paths obstructing equality · $'+paths.length+'$'):t('各成分で等号が成立','Equality on every component'),
   !mask?t('辺がないと確率分布を置けません。','The empty graph has no edge probability law.'):w?t('赤の位置だけが欠けた長方形が見つかりました。最適分布は三辺すべてに正の確率を与えるため、局所的な超過分は最適化しても残ります。','The red pair is the missing fourth corner. An optimal law charges all three edges, so the local excess survives optimization.'):t('同じ成分の左右の頂点は全て結ばれています。成分が複数あっても、それだけでは超過分は生まれません。','Every opposite pair in the same component is joined. Disconnectedness by itself creates no excess.')]
 });

 // F_A(v(t)^⊗5) has a Vandermonde factor on either side. Repeated
 // Hamming-weight rows and columns have been removed without changing rank.
 add('centers',()=>[
  t('個々の差にない第三の方向','A third direction in the span of differences'),
  t('五つの脚をもつ $x(t)=D+(1,t)^{\\otimes5}$ の三点を取ります。まず一つの差、次に二つの差の結合を選び、同じテンソルを異なる位置で行列化してください。','Take three points of $x(t)=D+(1,t)^{\\otimes5}$. Compare one difference with a combination of two, then flatten the same tensor at a different cut.'),
  t('行と列の添字をそれぞれ $1$ の個数でまとめ、重複を除いた行列を示します。この族では一本の脚で切ると、中心が実際に存在しても検出できません。','Rows and columns with the same number of ones coincide, so only one of each is shown. A singleton cut misses the center even though it exists.')
 ],[[[0,2,2],'二点差','One difference'],[[1,2,2],'二つの差','Combine'],[[1,1,2],'一脚で切る','Singleton cut'],[[1,2,1],'点を重ねる','Coincide']],([mode,k,b])=>{
  const xs=[0,1,b],weights=mode?[1,-2,1]:[1,-1,0];
  const a=range(k+1).map(i=>range(6-k).map(j=>sum(xs.map((x,l)=>weights[l]*x**(i+j)))));
  const r=rank(a);
  return [eq(mode?'x(0)-2x(1)+x('+b+')':'x(0)-x(1)')+
   fig(A(3,i=>{const x=95+i*155;return L(x,42,250,126,weights[i]?i===1?gold:sea:fog,Math.abs(weights[i])*2+1)+dot(x,42,7,weights[i]?ice:fog)+at(x,17,'t='+xs[i],weights[i]?ice:dim,17)+at(x,81,weights[i],weights[i]?ice:dim,20)})+dot(250,126,7,ice),146)+mat(a)+eq(R`\operatorname{rank} F_A=${r}`),
  choose(0,mode,t('差の取り方','Combination'),[t('二点','Pair'),t('三点','Triple')])+nth(1,k,t('行に置く脚数','Legs on the row side'),[1,2,3,4])+nth(2,b,t('第三点の $t$','Third parameter $t$'),[1,2,3]),
  r===3?t('両側に三つの独立な列が残る','Three independent vectors survive on each side'):t('この選択では検出できない','This choice cannot detect the center'),
  !mode?t('差は二つの外積だけなのでランク三に達しません。','One difference contains only two outer products.'):b===1?t('二つの点が同じになり、三点結合が二点差に戻ります。','Two points coincide, reducing the combination to a single difference.'):r<3?t('一脚側の空間は二次元です。二脚対三脚に切り替えると検出できます。','A singleton side has dimension two. Switch to a two-versus-three cut.'):t('異なる三つの値に対して両側のべきベクトルは独立です。係数の和は零で未知の中心 $D$ が消え、ランク三が残ります。','Distinct parameters give independent power vectors on both sides. The coefficients sum to zero, canceling the unknown center $D$ while retaining rank three.')]
 });
// Orbit sums on words with a single one. Restricting all positions
 // simultaneously leaves exactly two orbits: equal and distinct positions.
 add('invariant',()=>[
  t('同じ積をどの入力まで共有できるか','Which product terms can be shared?'),
  t('二文字の語のうち $1$ をちょうど一つ含むものを、行と列の添字にします。同じ位置に $1$ がある成分だけを変えると、全成分一定の行列から対角行列まで動かせます。','Rows and columns are binary words with a single one. Changing entries where the ones occupy the same position moves from a constant matrix to a diagonal matrix.'),
  t('固定した出現回数をもつ有限行列の例です。不変空間の次元と、必要なランク一生成元の数を区別できます。論文は多脚での一様な接頭部分評価を与えます。','This fixed-content matrix example separates the dimension of the invariant space from the cost in rank-one terms. The paper gives a uniform prefix estimate for many legs.')
 ],[[[0,0,5],'定数行列','Constant'],[[1,0,5],'対角を加える','Add diagonal'],[[1,1,5],'一項を抜く','Omit one term'],[[2,0,5],'対角のみ','Diagonal only']],([mode,omit,n])=>{
  const a=+(mode!==2),b=+(mode!==0);
  const matrix=range(n).map(i=>range(n).map(j=>a+b*(i===j))),right=matrix.map(r=>r.slice());
  if(omit===1)right[1][1]-=b;
  if(omit===2)right.forEach(r=>r.forEach((x,j)=>r[j]=x-a));
  const residual=matrix.map((r,i)=>r.map((x,j)=>x-right[i][j]));
  const hits=sum(residual.flat());
  return [eq(R`X=${a}\,\mathbf1\mathbf1^\top+${b}\sum_{i=1}^{${n}} e_i e_i^\top`)+
   side(label(t('目標','Target'))+mat(matrix,(x,i,j)=>i===j&&b?'gold':x?'sea':''),label(t('再構成の残差','Residual'))+mat(residual,x=>x?'rose':''))+
   eq(R`\operatorname{rank}X=${rank(matrix)}`),
   choose(0,mode,t('不変行列','Invariant matrix'),[R`$\mathbf1\mathbf1^\top$`,R`$\mathbf1\mathbf1^\top+I$`,'$I$'])+
   choose(1,omit,t('共通の展開から外す項','Omit from the shared expansion'),[t('なし','None'),'$e_2e_2^\\top$',R`$\mathbf1\mathbf1^\top$`])+nth(2,n,t('語の長さ','Word length'),[3,4,5]),
   hits?t('取り除いた項の寄与が現れる','Where the omitted term matters'):t('残した項で完全に復元できる','The retained terms suffice'),
   t('位置の同時置換が区別するのは一致と不一致の二種類だけです。しかし単位行列はフルランクです。定数行列を先頭にし、各対角成分の積を続けると、最初の一項だけで済む入力もあります。','A common permutation distinguishes only equal and unequal positions. Yet the identity has full rank. Put the constant matrix first, followed by diagonal products. Some inputs then use the first term alone.')]
 });

 // In the three-binary case, the integer baseline on [4,5) is six.
 const gain=(x,y,z)=>z?Math.max(0,(x+y)*z-x*y)**2/(4*x*y*z):0;
 function triangles(s){
  const list=[];
  for(let x=1;x<=4;x++)for(let y=1;y<=x;y++)for(let z=1;z<=y;z++){
   const g=gain(x,y,z),cost=x+y+g;
   if(cost<5)list.push({x,y,z,cost,ok:cost<=s,value:2+Math.floor(s-g)+gain(x+1,y+1,z)})
  }
  return list
 }
 Figures.triangles=triangles;
 add('generator',()=>[
  t('整数の基準値を超える三角形を探す','Which triangle beats the integer baseline?'),
  t('三つの二文字アルファベットで、各対が共有する添字の個数を辺の本数で示します。候補を選び、費用の上限をまたいだとき、既存の最大値 $6$ を改善するものを探してください。','Each edge counts an index shared by a pair of binary legs. Choose a candidate and move across the input budget. Which triangle can improve the existing exponent of six?'),
  t('三脚の有限最大化公式で $4\\le s<5$ を調べます。辺のない退化した型は整数の基準値に含め、正の三辺は全列挙します。','This enumerates all positive triples relevant on $4\\le s<5$ in the finite maximum theorem. The integer baseline covers boundary types.')
 ],[[[16,0],'一重の辺','Single edges'],[[16,3],'予算の外','Over budget'],[[18,3],'新しい最大値','New optimum']],([s,pick])=>{
  const list=triangles(s/4),w=list[pick],P=i=>circle(250,135,108,3,i);
  const graph=A(3,i=>{const a=P(i),b=P((i+1)%3),n=[w.x,w.y,w.z][i];return A(n,j=>{const offset=(j-(n-1)/2)*19;return curve([a,[(a[0]+b[0])/2+offset*(a[1]-b[1])/180,(a[1]+b[1])/2+offset*(b[0]-a[0])/180],b],w.ok?sea:rose,3)})})+
   A(3,i=>dot(...P(i),16,ice)+at(...P(i),'ABC'[i],ink,19,32));
  const val=Math.max(6,...list.filter(x=>x.ok).map(x=>x.value));
  return [fig(graph,226)+side(label(t('必要予算','Input cost'))+eq(w.cost+ (w.ok?'\\le':'>' )+s/4),label(t('許容型の最大値','Best feasible'))+eq(val>6?'49/8':'6'))+
   note(t('辺の本数を変えると、入力する側の費用と星を加えた後の費用の双方が変わります。','Edge counts affect both the input cost and the cost after adjoining the star.')),
   nth(1,pick,t('三辺の本数','Edge multiplicities'),range(list.length),i=>'$('+[list[i].x,list[i].y,list[i].z].join(',')+')$')+
   nth(0,s,t('入力予算 $s$','Input budget $s$'),[16,17,18,19],v=>'$'+v/4+'$'),
   !w.ok?t('この型はまだ使えない','This type is outside the budget'):w.value>6?t('二重三角形が $1/8$ 改善','The doubled triangle gains $1/8$'):t('この型では基準値を超えない','This type cannot improve six'),
   w.z===2?t('辺がすべて二重なら、入力には $4+1/2$ 必要です。星を加えた後は $(3,3,2)$ の三角形の増分 $1/8$ が残り、指数 $6$ を初めて超えます。','Doubling every edge costs $4+1/2$. After the star is added the $(3,3,2)$ triangle retains a gain of $1/8$, the first improvement over six.'):t('一重の辺が残る型では星を加えても整数予算で既に得られる値を超えません。最短辺も二重にした候補と比べてください。','A single edge on the shortest side leaves the augmented cost within the integer baseline. Compare the candidate with all three sides doubled.')]
 });

 add('flags',()=>[
  t('交差の型を見分ける三つの集合','Reading intersection types from three sets'),
  t('$N=12,t=4$ で各列が一点、各行が一つの集合です。三集合の交差を変え、どの基底形式に対応するかを確認してから、その点のラベルを一斉に置換してください。','For $N=12,t=4$, each column is a point and each row a set. Change the intersection pattern, then permute the labels simultaneously. Which basis form sees the same triple?'),
  t('図は調和空間へ制限する前の基底の和に含まれる項を示します。制限後の各非零形式では一脚の行列化はすべて同じランク $275$ です。','The diagram shows a summand before harmonic restriction. After restriction every nonzero invariant has the same one-leg flattening rank of $275$.')
 ],[[[0,0],'三重の交差','Triple overlap'],[[1,0],'対ごとに共有','Pairwise sharing'],[[1,1],'同時置換','Permute together'],[[2,1],'最後の層','Last layer']],([j,mix])=>{
   const cols=[...Array(4-2*j).fill(7),...Array(j).fill(3),...Array(j).fill(6),...Array(j).fill(5),...Array(8-j).fill(0)];
   const data=range(12).map(i=>cols[mix?(i*5+3)%12:i]);
   const pic=A(12,i=>{const x=61+36*i,c=data[i];return (c?rect(x-14,20,28,153,c===7?sea:gold,9,.11):'')+
    A(3,r=>dot(x,45+r*51,10,c>>r&1?c===7?sea:gold:fog))+at(x,199,(mix?(i*5+3)%12:i)+1,dim,15,31)})+
    A(3,i=>at(22,45+i*51,'ABC'[i],ice,19,36));
   return [fig(pic,218)+eq(R`F_{${j}}\quad |A\cap B\cap C|=${4-2*j}`)+note(t('青緑は三集合の共通点、金色は二集合だけに属する点です。','Teal points belong to all three sets, gold to exactly two.')),
    nth(0,j,t('各対だけに属する点の数','Points in each pair alone'),[0,1,2])+choose(1,mix,t('列の順序','Column order'),[t('交差型ごと','Grouped'),t('同時置換','Permuted')]),
    mix?t('基底はラベルの順序を忘れる','The basis ignores label order'):t('各集合の大きさは四のまま','Each set still has four points'),
    t('各対に一点ずつ増やすと三重共通点が二つ減り、使われる点は合計で一つ増えます。係数の最後の非零位置は、この対ごとの共有をどこまで許したかを記録します。','Adding one point to each pair removes two triple points, increasing the union by one. The final nonzero index records how far this pairwise sharing extends in the expansion.')]
 });

 add('specht',()=>[
  t('同じ最終添字でも消去式は変わる','Same last index, different annihilators'),
  t('七つの係数から長さ四の窓を並べます。列の線形関係は全ての窓に共通する漸化式です。係数列を切り替え、中央の値だけを壊すとどの関係が消えるか見てください。','Slide a length-four window across seven coefficients. A column relation gives a recurrence valid in every window. Switch the sequence or perturb only the middle term to see which relations survive.'),
  t('行列は係数の消去条件だけを表します。これ自体のランクはテンソルランクではありません。論文では根の場所と重複度に、さらにスペクトル点ごとの費用を割り当てます。','This matrix tests only the coefficient recurrence. Its rank is distinct from tensor rank. The variational formula prices the locations and multiplicities of roots at each spectral point.')
 ],[[[0,0],'一つの根','One root'],[[1,0],'異なる二根','Two roots'],[[2,0],'重根','Double root'],[[2,1],'一箇所を摂動','Perturb one term']],([kind,bad])=>{
   const a=range(7).map(j=>[2**j,1+2**j,1+j][kind]+(bad&&j===3?1:0));
   const H=range(4).map(i=>a.slice(i,i+4)),g=[[-2,1],[2,-3,1],[1,-2,1]][kind];
   const residual=range(8-g.length).map(i=>sum(g.map((x,k)=>x*a[i+k])));
   return [grid(7,a.map((v,i)=>cell(F(v),i===3&&bad?'rose':'sea')).join(''))+mat(H,(_,i,j)=>i+j===3?'gold':'')+
    eq(['G(z)=z-2','G(z)=(z-1)(z-2)','G(z)=(z-1)^2'][kind])+
    label(t('各位置での消去式の残差','Recurrence residual in each window'))+
    grid(residual.length,residual.map(x=>cell(F(x),x?'rose':'sea')).join('')),
    choose(0,kind,t('係数 $c_j$','Coefficients $c_j$'),['$2^j$','$1+2^j$','$1+j$'])+
    choose(1,bad,t('中央の係数','Middle coefficient'),[t('そのまま','Original'),'$c_3+1$']),
    t('窓の行列のランクは $'+rank(H)+'$','Window matrix rank · $'+rank(H)+'$'),
    bad?t('同じ係数が反対角線の全体に現れます。摂動後は四列が独立になるため、三次以下の消去式は存在しません。','One coefficient occupies the whole antidiagonal. After the perturbation all four columns are independent, ruling out every recurrence of degree at most three.'):kind===0?t('列が順に二倍になるため、一つの点での値だけで表せます。','Successive columns double. One evaluation suffices.'):kind===1?t('二つの等比列が混ざっています。消去式には異なる二根があり、二点の値を使う展開が得られます。','Two geometric progressions give two distinct roots, hence evaluations at two centers.'):t('二階差分が消えます。一次式の二乗が必要なので、一点での値と一階微分を使います。','Second differences vanish. The squared factor calls for the value and the first derivative at a single center.')]
 });
add('osculating',()=>[
  t('七階差分が消える直線と残る直線','Which line makes a seventh difference invisible?'),
  t('八点 $z=0,\\ldots,7$ の値を並べ、下の行では右隣との差を取ります。剪断では全テストの次数が六以下に制限されます。対角方向には七次のテストもあります。','Evaluate at eight points $z=0,\\ldots,7$. Each new row subtracts the left neighbor from the right. All tests along a shear have degree at most six. The diagonal line also admits a degree-seven test.'),
  t('長さ十、ランク上限75の場合です。剪断側の七階差分は全テストを消しますが、十重クロネッカーべき自体に同じ係数を使うとランク342の行列が残ります。','At length ten and rank cap 75 the seventh difference kills all tests on the shear. Applied to the Kronecker powers themselves the same weights leave a matrix of rank 342.')
 ],[[[0,1],'剪断方向','Shear'],[[1,1],'対角方向','Diagonal'],[[1,0],'六次まで','Stop at six']],([shape,top])=>{
  const D=shape&&top?7:6;
  const delta=k=>sum(range(8).map(i=>(i%2?1:-1)*bin(7,i)*((i+(shape?1:0))**k)));
  const rows=[range(8).map(i=>(i+shape)**D)];
  while(rows.length<8){const r=rows[rows.length-1];rows.push(r.slice(1).map((v,i)=>v-r[i]))}
  const vmax= Math.max(...rows.flat());
  return [eq(shape?R`Y(z)=\operatorname{diag}(1+z,1,1)`:R`X(z)=I_3+z E_{13}`)+
   label(t('絶対値の対数で濃淡を表示','Intensity follows the log magnitude'))+
   fig(join(rows.map((r,i)=>at(31,24+i*35,'\\Delta^'+i,dim,15,53)+join(r.map((v,j)=>{
      const x=80+(i/2+j)*54,y=24+i*35;
      return (i?L(x-27,y-35,x,y,fog)+L(x+27,y-35,x,y,fog):'')+rect(x-20,y-12,40,24,!v?fog:i===7?rose:sea,4,!v||i===7?1:.17+.8*Math.log(1+v)/Math.log(1+vmax))+
       (!v||i===7?at(x,y,v,!v?ice:ink,14,52):'')
   })))),293)+eq(R`\Delta^7 ${'('+(shape?'1+z':'z')+')^'+D}\big|_{z=0}=${delta(D)}`),
   choose(0,shape,t('直線','Line'),[t('剪断','Shear'),t('対角','Diagonal')])+(shape?choose(1,top,t('比較する次数','Test degree'),['$6$','$7$']):''),
   D===7?t('線形テストに検出される','A linear test detects the combination'):shape?t('六次だけでは見落とす','Degree six alone misses it'):t('七階差分はすべてのテストを消す','Every test vanishes under the seventh difference'),
   t('剪断上では各小行列式が高々一次で、最高の有効幅は六です。対角上では行列式も変化します。分割 $(7,2,1)$ が与える $(1+z)^7$ を試すと差が現れます。','On a shear each minor is at most linear and the largest effective width is six. Along the diagonal the determinant varies too. The test $(1+z)^7$ from partition $(7,2,1)$ exposes the difference.')]
 });

 // D = 4 and e = 0. Rows are [eigenvalue, sorted zeros]. Obtained by
 // diagonalizing equation (1) on 1,X,…,X^4 and solving the monic eigenvectors.
 const spectra=[[[2.8177246, 4.4475424, 9.8095271, 42.5103264, 524.4148796], [195.4968843, 0.041314, 5.2753824, 25.0671102, 358.1193091], [304.2693502, 0.0272995, 0.7506603, 14.9291289, 264.0235611], [398.72432, 0.0210957, 0.4815655, 2.8129517, 181.9600672], [578.6917209, 0.0147252, 0.289075, 1.4614157, 3.5430632]], [[223.2385624, 15.1668839, 60.7534886, 311.3210598, 3909.5200053], [815.8225541, 3.4791289, 45.1078398, 257.3157057, 3398.2747715], [1785.9060473, 2.4039348, 3.7801507, 167.4479664, 2560.4619009], [3025.931031, 1.7505915, 2.9961651, 3.8737024, 1485.44851], [4509.1018053, 1.3344474, 2.3416017, 3.3058285, 3.9163171]], [[203.4505161, 16.73763, 65.5626383, 332.1630232, 4142.0861923], [885.7138058, 3.1679275, 47.5952692, 270.0176437, 3553.5053537], [1912.5912252, 2.211406, 3.6059553, 174.9171701, 2666.6742433], [3208.7176699, 1.6287064, 2.8263858, 3.7639099, 1543.0633279], [4749.5267829, 1.2519166, 2.2126063, 3.1685042, 3.84019]]];
 Figures.spectra=spectra;
 add('zeros',()=>[
  t('五つの固有多項式を零点の位置で比較する','Locate the roots of five eigenpolynomials'),
  t('次数 $D=4$、$e=0$ に固定します。各行は一つの固有多項式です。行を選んで実際の零点を読み、作用素の係数を変えても、中央の $4$ より左の個数がどう保たれるか見てください。','Fix degree $D=4$ and $e=0$. Each row is an eigenpolynomial. Select one to read its roots, then change the operator parameters. Watch the count to the left of four stay fixed.'),
  t('論文の式 (1) を五次元の多項式空間で対角化した数値例です。有限次数の個数定理を図示しています。臨界領域の極限は下の証明で扱います。','The data come from numerical diagonalization of equation (1) on a five-dimensional polynomial space. The figure illustrates the finite count theorem. The proof below treats the critical limit.')
 ],[[[0,2],'中央の固有値','Middle level'],[[1,2],'係数を変更','Change parameters'],[[2,2],'変形を加える','Deform'],[[2,4],'最大固有値','Highest level']],([which,j])=>{
  const rows=spectra[which],r=rows[j],x=v=>65+408*v/(v+4);
  const picture=rect(52,26+j*37,435,34,blue,5,.13)+L(269,19,269,206,gold,2,'6 4')+A(5,i=>{
   const y=43+37*i;
   return at(24,y,'f_{4,'+i+'}',j===i?ice:dim,15,49)+L(65,y,473,y,fog)+join(rows[i].slice(1).map(v=>dot(x(v),y,j===i?7:5,v<4?sea:gold)))
  })+at(65,219,'0',dim,17)+at(269,219,'4',gold,17)+at(473,219,'\\infty',dim,17,47);
  return [fig(picture,240)+note(t('横座標は $X/(X+4)$。零点の値を下に示します。','The axis uses $X/(X+4)$. Actual root values are given below.'))+
   grid(2,r.slice(1).map(v=>cell(F(round(v,4)),v<4?'sea':'gold')).join(''))+eq(R`\lambda_{${j}}\approx ${round(r[0],3)}`),
   choose(0,which,t('パラメータ $(m,t)$','Parameters $(m,t)$'),['$(0,0)$','$(24,0)$','$(24,60)$'])+nth(1,j,t('固有値の順序 $j$','Eigenvalue index $j$'),range(5)),
   t('左に $'+j+'$ 個、右に $'+(4-j)+'$ 個','$'+j+'$ below four and $'+(4-j)+'$ above'),
   t('零点同士が衝突したり、端点を横切ったりしない限り、各区間の個数は変わりません。大きな変形で二群を分けて数え、元に戻す証明の要点です。','The count cannot change unless roots collide or cross an endpoint. This is why the proof can separate and count the two groups at large deformation, then continue them back.')]
 });
})();
