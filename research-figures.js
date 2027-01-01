// Each route moves between mathematical objects, tests and conclusions.
// SVG carries geometry only. All labels pass through the shared math engine.
(()=>{
 const {add,t,F,R,A,round,note,eq,label,side,cell,grid,mat,tap,choose,sea,gold,rose,ice,blue,dim,fog,rect,L,dot,curve,fig,at,ring,plot,sum,rank}=Figures;
 const range=n=>Array.from({length:n},(_,i)=>i),join=xs=>xs.join('');
 const nth=(axis,i,name,values,render=x=>'$'+x+'$')=>choose(axis,i,name,values.map(render),values);
 const bin=(n,k)=>k<0||k>n?0:range(k).reduce((a,i)=>a*(n-i)/(i+1),1);
 const circle=(x,y,r,n,i,offset=-Math.PI/2)=>[x+r*Math.cos(offset+i*2*Math.PI/n),y+r*Math.sin(offset+i*2*Math.PI/n)];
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

 const certificates=new Map();
 // Search in order, keeping the first squarefree witness of each shape.
 function witness(m,index){
   if(![1,5,12,38].includes(m))throw Error('Unsupported exponent');
   if(!certificates.has(m)){
     const coefficients=range(6).map(j=>{
       const n=BigInt(m*j);
       return 3n**n/2n**n
     });
     const witnesses=[null,null];
     for(let p=2;p<300&&witnesses.includes(null);p++){
       let prime=true;
       for(let j=2;j*j<=p;j++)if(p%j===0){prime=false;break}
       if(!prime)continue;
       const a=coefficients.map(x=>Number(x%BigInt(p))),parts=factor(a,p);
       if(new Set(parts.map(String)).size!==parts.length)continue;
       const shape=parts.map(x=>x.length-1).join(',');
       const type=['5','2,3'].indexOf(shape);
       if(type>=0&&!witnesses[type])witnesses[type]={p,a,parts}
     }
     if(witnesses.includes(null))throw Error('Modular certificate not found');
     certificates.set(m,witnesses)
   }
   return certificates.get(m)[index]
 }
 Figures.quinticWitness=witness;
 Figures.polyTex=polyTex;
// Exact matching model for the three rows of the 30-point construction.
 const splits=[[[4,4],[3,5]],[[5,5],[3,7]],[[6,6],[5,7]]];
 const countSplits=(q,counts)=>[3,4,5,6,7].map((k,i)=>{
   const target=[1,1,2,1,1][i]*q;
   const have=sum(splits.map(([a,b],r)=>a.filter(x=>x===k).length*(q-counts[r])+b.filter(x=>x===k).length*counts[r]));
   return [have,target]
 });
 Figures.splitCounts=countSplits;
 add('cancel',()=>[
  t('30点の配置で極小従属集合の大きさを揃える','Matching circuit lengths on 30 points'),
  t('各行のブロックを二通りに分けられます。右側の選択肢は、不等分割を使うコピーの数です。大きさが異なる5種類の極小従属集合を余らせずにすべて揃えられるか試してください。','Each row has two allowed splits. Choose how many copies use the unequal split in each row. Can you match all five target counts with no surplus?'),
  t('これは退化の存在と同値な分割問題です。長さ四の個数に注目すれば、全ての奇数次元を一度に除外できます。偶数次元では二コピーの構成を繰り返せます。','This matching problem is equivalent to existence of a degeneration. The count of fours excludes every odd dimension. Repeating the two-copy solution covers every even dimension.')
 ],[[[1,0,0,0],'一コピー','One copy'],[[2,0,0,0],'等分割のみ','All equal'],[[2,1,1,1],'全て一致','Exact match'],[[3,1,1,1],'奇数の障害','Odd obstruction']],([q,...raw])=>{
  const c=raw.map(n=>Math.min(n,q)),rows=countSplits(q,c),ok=rows.every(([a,b])=>a===b);
  const bands=label(t('集合の大きさ','Circuit length'))+grid(5,A(5,i=>cell(F(i+3),i===1?'gold':'')))+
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
  t('完全二部グラフをなす連結成分を壊す一辺','A single edge can break equality'),
  t('左と右の各三頂点の間にある辺を、下の隣接行列で追加・削除できます。赤の破線を補うか、青緑の道の一辺を消して、長さ三の誘導道が残るか見てください。','Toggle entries of the adjacency matrix below the diagram. Fill the dashed corner or remove an edge of the highlighted path. Does another induced three-edge path remain?'),
  t('全ての二行二列を走査し、等号を妨げる具体的な四頂点を探します。tensor price そのものの数値計算は行いません。','The figure searches every two-by-two submatrix for a four-vertex obstruction to equality. It does not estimate the spectral price.')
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
  t('5本の軸をもつ $x(t)=D+(1,t)^{\\otimes5}$ の三点を取ります。まず一つの差、次に二つの差の結合を選び、同じテンソルを異なる位置で行列化してください。','Take three points of $x(t)=D+(1,t)^{\\otimes5}$. Compare one difference with a combination of two, then flatten the same tensor at a different cut.'),
  t('行と列の添字をそれぞれ $1$ の個数でまとめ、重複を除いた行列を示します。この族では1本の軸で切ると、中心が実際に存在しても検出できません。','Rows and columns with the same number of ones coincide, so only one of each is shown. A singleton cut misses the center even though it exists.')
 ],[[[0,2,2],'二点差','One difference'],[[1,2,2],'二つの差','Combine'],[[1,1,2],'1軸を分ける','Singleton cut'],[[1,2,1],'点を重ねる','Coincide']],([mode,k,b])=>{
  const xs=[0,1,b],weights=mode?[1,-2,1]:[1,-1,0];
  const a=range(k+1).map(i=>range(6-k).map(j=>sum(xs.map((x,l)=>weights[l]*x**(i+j)))));
  const r=rank(a);
  return [eq(mode?'x(0)-2x(1)+x('+b+')':'x(0)-x(1)')+
   fig(A(3,i=>{const x=95+i*155;return L(x,42,250,126,weights[i]?i===1?gold:sea:fog,Math.abs(weights[i])*2+1)+dot(x,42,7,weights[i]?ice:fog)+at(x,17,'t='+xs[i],weights[i]?ice:dim,17)+at(x,81,weights[i],weights[i]?ice:dim,20)})+dot(250,126,7,ice),146)+mat(a)+eq(R`\operatorname{rank} F_A=${r}`),
  choose(0,mode,t('差の取り方','Combination'),[t('二点','Pair'),t('三点','Triple')])+nth(1,k,t('行に置く軸の数','Legs on the row side'),[1,2,3,4])+nth(2,b,t('第三点の $t$','Third parameter $t$'),[1,2,3]),
  r===3?t('両側に三つの独立な列が残る','Three independent vectors survive on each side'):t('この選択では検出できない','This choice cannot detect the center'),
  !mode?t('差は二つの外積だけなのでランク三に達しません。','One difference contains only two outer products.'):b===1?t('二つの点が同じになり、三点結合が二点差に戻ります。','Two points coincide, reducing the combination to a single difference.'):r<3?t('1軸側の空間は二次元です。2軸と3軸に切り替えると検出できます。','A singleton side has dimension two. Switch to a two-versus-three cut.'):t('異なる三つの値に対して両側のべきベクトルは独立です。係数の和は零で未知の中心 $D$ が消え、ランク三が残ります。','Distinct parameters give independent power vectors on both sides. The coefficients sum to zero, canceling the unknown center $D$ while retaining rank three.')]
 });
// Orbit sums on words with a single one. Restricting all positions
 // simultaneously leaves exactly two orbits: equal and distinct positions.
 add('invariant',()=>[
  t('同じ積をどの入力まで共有できるか','Which product terms can be shared?'),
  t('二文字の語のうち $1$ をちょうど一つ含むものを、行と列の添字にします。同じ位置に $1$ がある成分だけを変えると、全成分一定の行列から対角行列まで動かせます。','Rows and columns are binary words with a single one. Changing entries where the ones occupy the same position moves from a constant matrix to a diagonal matrix.'),
  t('固定した出現回数をもつ有限行列の例です。不変空間の次元と、必要なランク一生成元の数を区別できます。論文は多軸での一様な接頭部分評価を与えます。','This fixed-content matrix example separates the dimension of the invariant space from the cost in rank-one terms. The paper gives a uniform prefix estimate for many legs.')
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
  t('各軸で使える文字は2種類です。三角形の各頂点が一つの軸に対応し、二つの軸が共有する添字の個数を辺の本数で示します。候補を選び、費用の上限をまたいだとき、既存の最大値 $6$ を改善するものを探してください。','Each edge counts an index shared by a pair of binary legs. Choose a candidate and move across the input budget. Which triangle can improve the existing exponent of six?'),
  t('3軸の場合の有限集合上での最大化公式で $4\\le s<5$ を調べます。辺のない退化した型は整数の基準値に含め、正の三辺は全列挙します。','This enumerates all positive triples relevant on $4\\le s<5$ in the finite maximum theorem. The integer baseline covers boundary types.')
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
  t('図は調和空間へ制限する前の基底の和に含まれる項を示します。制限後の各非零形式では1軸の行列化はすべて同じランク $275$ です。','The diagram shows a summand before harmonic restriction. After restriction every nonzero invariant has the same one-leg flattening rank of $275$.')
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

 // Theorem 18.1 with D=8, e=f=0 and G=(v²-u²)². A mask specifies
 // support only. Construct a witness separately in each residue class.
 const splitProgression=mask=>{
   const values=range(9).map(()=>0);
   const rows=[0,1].map(parity=>{
     const indices=range(5-parity).map(i=>2*i+parity);
     const zeros=indices.filter(i=>!(mask>>i&1)),active=indices.length-zeros.length;
     const conflict=!!active&&zeros.length>=2;
     if(!conflict&&active)for(const i of indices)values[i]=zeros.length?(i-zeros[0])/2:1;
     return {indices,zeros,active,conflict}
   });
   return {values,rows,weight:sum(rows.map(r=>r.active)),ok:!rows.some(r=>r.conflict)}
 };
 Figures.splitProgression=splitProgression;
 const supports=range(10).map(()=>({count:0,possible:[]}));
 for(let mask=0;mask<512;mask++){
   const {weight,ok}=splitProgression(mask),row=supports[weight];
   row.count++;if(ok)row.possible.push(mask)
 }
 const progressionPlot=({indices,zeros,active,conflict},values,parity)=>{
   const x=j=>43+j*406/(indices.length-1);
   const max=Math.max(0,...indices.map(i=>values[i])),min=Math.min(0,...indices.map(i=>values[i]));
   const y=v=>max===min?78:110-65*(v-min)/(max-min);
   const color=parity?gold:sea,zero=y(0);
   let s=rect(3,2,494,156,'#081e30',13,.86);
   s+=L(23,zero,478,zero,dim,1.2,'3 5');
   indices.forEach((i,j)=>{s+=L(x(j),17,x(j),127,fog,1,'3 5')});
   const yy=j=>y(values[indices[j]]);
   s+=L(x(0),yy(0),x(indices.length-1),yy(indices.length-1),conflict?rose:active?color:dim,3);
   indices.forEach((i,j)=>{
     const u=x(j),v=yy(j),bad=conflict&&!zeros.includes(i);
     s+=at(u,140,'c_{'+i+'}',bad?rose:color,21,58);
     if(bad){
       s+=dot(u,v,15,'#6a3034')+L(u-6,v-6,u+6,v+6,rose,3)+L(u-6,v+6,u+6,v-6,rose,3);
       s+=at(u,v-35,'\\ne 0',rose,21,70)
     }else{
       const c=values[i]?color:ice;
       s+=dot(u,v,12,values[i]?'#264858':fog)+dot(u,v,7,c)+dot(u,v,values[i]?2:5,'#081e30');
       s+=at(u,v-24,values[i],c,20,50)
     }
   });
   return s
 };
 add('specht',()=>[
   t('九つの係数のうち、何個を零にできるか','How many of nine coefficients can vanish?'),
   t('定理18.1の有限次元の例です。消去式 $G=(v^2-u^2)^2$ は、偶数番と奇数番の係数がそれぞれ等差数列になることを要求します。非零にしたい位置を選ぶと、条件を満たす具体的な係数を探します。','This finite case of Theorem 18.1 uses the annihilator $G=(v^2-u^2)^2$. Its recurrence forces the even and odd coefficients to form two separate arithmetic progressions. Choose which coefficients must be nonzero. The diagram tries to construct values with exactly that support.'),
   t('ここでは $D=8$、消去式の次数 $k=4$、零と無限遠を除く根は $1,-1$ の二つです。従って $w>0$ なら $2w>5$ で、三項の例はこの整数下界を達成します。論文では任意の中心と重複度に対して下界を証明し、疎な和の指数を両端の展開から求めます。','Here $D=8$ and $k=4$. The two roots away from zero and infinity are $1,-1$. Thus a positive support size $w$ must satisfy $2w>5$. Three terms attain the integer bound. The paper proves the bound for arbitrary centres and multiplicities, then uses it to reduce sparse rank exponents to the endpoint profiles.')
 ],[[[136],'二項で試す','Two entries'],[[168],'三項が残る','Three survive'],[[145],'一項を移す','Move one'],[[162],'別の三項','Another triple']],([mask])=>{
   const {rows,values,weight:w,ok}=splitProgression(mask);
   const {count,possible}=supports[w];
   const buttons=grid(9,A(9,i=>tap(0,mask^(1<<i),!!(mask>>i&1),F('c_'+i),mask>>i&1?(i%2?'gold':'sea'):'',t('係数 '+i+' の非零指定','Require coefficient '+i+' to be nonzero'))));
   const plot=fig(progressionPlot(rows[0],values,0)+'<g transform="translate(0 164)">'+progressionPlot(rows[1],values,1)+'</g>',325);
   const n=possible.length;
   const topic=w===0?t('すべての係数が零です','All coefficients vanish'):ok?t('指定した位置だけを非零にできます','This support is possible'):t('指定した非零項が零に強制されます','A required entry is forced to zero');
   const conflict=rows.find(r=>r.conflict);
   const example=conflict?'$c_{'+conflict.zeros[0]+'}=c_{'+conflict.zeros[1]+'}=0$':'';
   const txt=w===0?t('零列はどの消去式にも従います。非零の列を作るには、まず奇数番を三つ選んでみてください。','The zero list passes every test. Try choosing three odd positions to obtain a nonzero list.'):
    ok?t('白い丸が零で、色付きの点が非零です。各列で零が一つだけなら、その位置を通る傾きのある直線を取れます。零がなければ定数列を使えます。','Open dots are zero and filled dots are nonzero. With one prescribed zero in a row, a line of nonzero slope through it works. With no zeros, a nonzero constant works.'):
    t(example+' の二点を通る直線は横軸に重なります。同じ列の赤い印では非零を要求しているので、値をどう選んでも両立しません。',example+' fixes the line in that row at zero. Every red cross requires a nonzero entry on the same line, so no choice of values works.');
   const census=t('非零項が $'+w+'$ 個の全 $'+count+'$ 配置のうち、可能なのは $'+n+'$ 通りです。','Of the $'+count+'$ supports of size $'+w+'$, exactly $'+n+'$ are possible.');
   const alternatives=n>1&&n<=6?choose(0,mask,t('同じ項数で実現できる台','Possible supports of this size'),possible.map(m=>'$\\{'+range(9).filter(i=>m>>i&1).join(',')+'\\}$'),possible):choose(0,mask,t('配置を選ぶ','Choose a pattern'),[t('三項の例','A triple'),t('全項','All'),t('全解除','Clear')],[168,511,0]);
   return [eq('c_{i+4}-2c_{i+2}+c_i=0\\quad(0\\le i\\le4)')+label(t('非零にする位置を選択','Select nonzero positions'))+buttons+plot+note(t('上段は偶数番、下段は奇数番です。赤い印は矛盾を表します。','Even indices above, odd below. Red crosses mark conflicts.')),alternatives,topic,txt+' '+census]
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


 // Count the images of the kth roots of unity under z -> z^m.
 // Coincident powers share one marker whose size reflects multiplicity.
 const starPowers=(k,m)=>{
   const counts=range(k).map(()=>0);
   for(let j=0;j<k;j++)counts[j*m%k]++;
   return counts
 };
 Figures.starPowers=starPowers;
 add('hst',()=>[
   t('星形の枝と複素数のべき平均','Star-shaped spectra and averages of powers'),
   t('左は最高次係数が $Q(z)=z^{k+1}-z$ のときの極限の木です。各枝の先端を $m$ 乗した位置を右に示します。枝の本数と指数を変えて、方向の平均が残る場合を調べてください。','On the left is the limiting tree for $Q(z)=z^{k+1}-z$. The right panel raises each tip to the power $m$. Change the number of arms and the exponent to see when the directions cancel.'),
   t('極限測度では各枝の質量が同じで、半径の分布も共通です。図の平均は方向だけの平均です。正則モーメントはこれに半径の $m$ 乗の平均を掛けた値です。','Each arm has the same mass and radial law. The figure averages directions alone. Multiply by the mean of the radius to the power $m$ to recover the holomorphic moment.')
 ],[[[3,1],'三方向の平均','Three directions'],[[3,3],'三乗で重なる','Cube the tips'],[[6,2],'二つずつ重なる','Directions in pairs'],[[6,6],'全て一致する','All tips coincide']],([k,m])=>{
   const counts=starPowers(k,m),n=counts.filter(Boolean).length,avg=n===1?1:0;
   const pt=(x,j)=>circle(x,108,81,k,-j,0);
   const plane=x=>L(x-103,108,x+103,108,fog)+L(x,8,x,208,fog)+ring(x,108,81,fog,1.6);
   const star=A(k,j=>L(118,108,...pt(118,j),sea,3.3))+dot(118,108,4,ice)+A(k,j=>dot(...pt(118,j),5.7,sea));
   const powers=A(k,j=>counts[j]?L(382,108,...pt(382,j),gold,1.6,'4 3')+dot(...pt(382,j),5+Math.sqrt(counts[j])*2,gold):'');
   const picture=plane(118)+plane(382)+star+powers+ring(382+81*avg,108,13,rose,3)+
     at(118,225,'T_Q',sea,19,106)+at(382,225,R`\zeta\mapsto\zeta^{${m}}`,gold,18,130)+
     L(230,108,264,108,dim,2)+L(254,99,264,108,dim,2)+L(254,117,264,108,dim,2);
   return [fig(picture,248)+note(t('左は極限の木。右はべき乗した先端の位置で、赤い輪がその平均です。','The left shows the tree. On the right, the red ring marks the mean of the powered tips.'))+
      eq(R`\frac{1}{${k}}\sum_{\zeta^{${k}}=1}\zeta^{${m}}=${avg}`),
     nth(0,k,t('枝の本数 $k$','Arms $k$'),[3,4,5,6,7,8])+nth(1,m,t('指数 $m$','Power $m$'),[1,2,3,4,5,6,7,8]),
     t('$'+n+'$ 方向に各 $'+k/n+'$ 点、平均は $'+avg+'$。',n===1?'All $'+k+'$ tips land at $1$.':'There are $'+n+'$ directions with $'+k/n+'$ tips each. Their mean is zero.'),
     avg?t('$m$ が $k$ の倍数なので、各先端の $m$ 乗は全て $1$ になります。極限分布の正則モーメントには半径の寄与が残ります。','Since $k$ divides $m$, every powered tip equals one. The holomorphic moment of the limiting law is the radial moment.'):
        t('等比数列の和が $0$ になります。半径が各枝にどう分布していても、各枝で同じ分布ならこの次数の正則モーメントは消えます。','The geometric sum is zero. This moment vanishes for any common radial law with equal mass on the arms.')];
 });

 // D = 4 and e = 0. Rows are [eigenvalue, sorted zeros]. Obtained by
 // diagonalizing equation (1) on 1,X,…,X^4 and solving the monic eigenvectors.
 const spectra=[[[2.8177246, 4.4475424, 9.8095271, 42.5103264, 524.4148796], [195.4968843, 0.041314, 5.2753824, 25.0671102, 358.1193091], [304.2693502, 0.0272995, 0.7506603, 14.9291289, 264.0235611], [398.72432, 0.0210957, 0.4815655, 2.8129517, 181.9600672], [578.6917209, 0.0147252, 0.289075, 1.4614157, 3.5430632]], [[223.2385624, 15.1668839, 60.7534886, 311.3210598, 3909.5200053], [815.8225541, 3.4791289, 45.1078398, 257.3157057, 3398.2747715], [1785.9060473, 2.4039348, 3.7801507, 167.4479664, 2560.4619009], [3025.931031, 1.7505915, 2.9961651, 3.8737024, 1485.44851], [4509.1018053, 1.3344474, 2.3416017, 3.3058285, 3.9163171]], [[203.4505161, 16.73763, 65.5626383, 332.1630232, 4142.0861923], [885.7138058, 3.1679275, 47.5952692, 270.0176437, 3553.5053537], [1912.5912252, 2.211406, 3.6059553, 174.9171701, 2666.6742433], [3208.7176699, 1.6287064, 2.8263858, 3.7639099, 1543.0633279], [4749.5267829, 1.2519166, 2.2126063, 3.1685042, 3.84019]]];
 Figures.spectra=spectra;
 add('zeros',()=>[
  t('五つの多項式固有関数を零点の位置で比較する','Locate the roots of five eigenpolynomials'),
  t('次数 $D=4$、$e=0$ に固定します。各行は一つの多項式固有関数です。行を選んで実際の零点を読み、作用素の係数を変えても、中央の $4$ より左の個数がどう保たれるか見てください。','Fix degree $D=4$ and $e=0$. Each row is an eigenpolynomial. Select one to read its roots, then change the operator parameters. Watch the count to the left of four stay fixed.'),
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
// Companion studies. The controls isolate a precise step of each argument.
(()=>{
 const {add,t,F,A,note,eq,label,choose,sea,gold,rose,ice,dim,fog,rect,L,dot,fig,at,ring}=Figures;
 add('champer',()=>[
  t('チャンパーノウン定数の級数展開で、減衰率が一致しても極がずれる理由','Equal decay rates, different poles'),
  t('チャンパーノウン定数を作るときの、2進法と4進法の桁の区間を比較します。まず両方が同じ整数で終わることを確認し、次に四進の項と同じ分母を持つ二進の項を探します。','Compare binary and base-four blocks. Start at their common final integer, then find the first binary term whose denominator matches the base-four one.'),
  t('論文第4節の二つの底の例です。大きい重みの項ほど速く減衰します。実際の証明では、他の底が同じ極に到達する前に主部を取り出し、仮定した多項式関係を排除します。','This is the two-base calculation in Section 4. Larger weights mean faster decay. In the proof the principal part can be extracted before contributions from smaller bases reach the same pole.')
 ],[[[0],'桁の区間','Blocks'],[[1],'同じ重み','Equal weight'],[[2],'最初の一致','First match'],[[3],'もう一つの一致','Second match']],([m])=>{
   const buttons=choose(0,m,t('比較する箇所','Compare'),[t('桁数','Digits'),'$s=2t$','$s=2t+1$','$s=2t+2$']);
   if(!m){
     const row=(b,y)=>at(32,y,'C_'+b)+A(15,i=>{
       const n=i+1,c=n>=(b===4?4:8)?(b===4?gold:sea):dim;
       return rect(57+28*i,y-18,25,36,c,3,.16)+at(70+28*i,y,String(n),c,16,26)
     });
     return [label(t('各マスは整数の十進表記。色は最後の桁数区間。','Cells show integers in decimal. Color marks the final block.'))+
       fig(row(4,62)+row(2,146)+L(477,24,477,182,ice,1.5,'4 3')+at(325,22,'4^1\\le n<4^2',gold,17,220)+at(385,187,'2^3\\le n<2^4',sea,17,188),214)+
       eq('4^j-1=2^{2j}-1'),buttons,t('末尾は同じでも先頭は異なる','Same endpoint, different beginnings'),
       t('ここでは $j=2$ です。四進で二桁の整数は4から15、二進で四桁の整数は8から15です。この共通の末尾に合わせると、両方の展開に同じ変数 $Z$ が現れます。','Here $j=2$. Two-digit base-four integers run from 4 to 15, and four-bit integers from 8 to 15. Aligning the endpoints gives a common variable $Z$ in the two expansions.')];
   }
   const x=[109,217,433],i=m-1,c=i?gold:rose;
   return [label(t('横軸は重み。金色は分母が一致する位置。','Horizontal axis shows weight. Gold marks a denominator match.'))+
     fig(A(3,k=>L(x[k],36,x[k],183,fog,1)+at(x[k],18,['\\lambda','2\\lambda','4\\lambda'][k],ice,18,78))+
       at(33,66,'C_4',gold)+at(33,156,'C_2',sea)+L(85,66,464,66,fog)+L(85,156,464,156,fog)+
       L(109,66,x[i],156,c,2.6,'6 4')+dot(109,66,7,gold)+at(134,62,'t',gold,18,35)+
       A(3,k=>dot(x[k],156,6,k===i?c:dim)+at(x[k],195,['2t','2t+1','2t+2'][k],k===i?c:dim,17,90))+
       ring(x[i],156,13,c,2),218)+eq('4^{t+1}Z-1'+['\\ne 2^{2t+1}Z-1','=2^{(2t+1)+1}Z-1','=2^{2t+2}Z-1'][i]),buttons,
       [t('同じ重みでは分母が一致しない','A tie in weight misses the pole'),t('一段遅れて初めて極が一致','The first match comes one step later'),t('もう一方の分母では二段遅れる','The other denominator lags by two steps')][i],
       t('二進の分母の候補は $2^sZ-1$ と $2^{s+1}Z-1$。四進の極に届くには指数が $2t+2$ でなければなりません。','The binary denominators are $2^sZ-1$ and $2^{s+1}Z-1$. To reach the base-four pole their exponent must equal $2t+2$.')+
       [t('重みが同じときは、どちらの指数も足りません。',' At equal weight both exponents fall short.'),t('後者が初めて一致する重みは2倍です。',' The second denominator first matches at twice the weight.'),t('前者が一致する重みは4倍です。',' The first denominator matches at four times the weight.')][i]]
 });
 add('tails',()=>[
  t('隣接差を、互いに異なる端点へ戻す','Replacing differences by distinct endpoints'),
  t('一列の連続する五つの対数を $Y_0,\\ldots,Y_4$ と略記します。差 $D_r=Y_r-Y_{r+1}$ ごとに左右どちらか一つを選び、四つの別々の対数に対応させます。','Write five successive logarithms in one row as $Y_0,\\ldots,Y_4$. For each difference $D_r=Y_r-Y_{r+1}$ choose its left or right endpoint. Try to cover four distinct logarithms.'),
  t('ここで見ているのは第5節の選択補題の組合せ部分です。重複がないことだけでは代数的独立性は従いません。証明では独立性を保てる端点を選んでから、コンパクト性で無限の列に移ります。','This models the combinatorial part of the selection lemma in Section 5. Distinctness alone does not imply independence. The proof chooses replacements preserving independence and uses compactness to pass to infinitely many rows.')
 ],[[[0],'左に揃える','All left'],[[2],'衝突','Collision'],[[14],'衝突を解消','Repair'],[[12],'空きの移動','Move gap']],([bits])=>{
   const dest=Array.from({length:4},(_,i)=>i+(bits>>i&1)),cnt=Array.from({length:5},(_,i)=>dest.filter(j=>j===i).length);
   const x=i=>50+i*100,hi=i=>cnt[i]===2?rose:cnt[i]?sea:gold,ok=!cnt.includes(2);
   const links=A(4,i=>L(x(i+.5),60,x(i),169,fog,1,'4 4')+L(x(i+.5),60,x(i+1),169,fog,1,'4 4')+
     L(x(i+.5),60,x(dest[i]),169,hi(dest[i]),3)+dot(x(i+.5),60,5,ice)+at(x(i+.5),29,'D_'+i,ice,18,72));
   const points=A(5,i=>ring(x(i),169,13,hi(i),2)+dot(x(i),169,7,cnt[i]?hi(i):fog)+at(x(i),205,'Y_'+i,hi(i),18,69));
   const tools=label(t('差を選ぶと接続先が反転します','Choose a difference to flip its endpoint'))+'<div class="w-choices">'+A(4,i=>Figures.tap(0,bits^(1<<i),bits>>i&1,F('D_'+i+(bits>>i&1?'\\to':'\\gets'))))+'</div>';
   return [eq('D_r=\\log a_{d5^r}')+fig(links+points,234)+note(t('緑は一度、赤は二度選ばれた点。金の輪は未選択。','Green is used once, red twice. Gold rings are unused.')),tools,
    ok?t('選ばれなかったのは $Y_'+cnt.indexOf(0)+'$ だけ','Only $Y_'+cnt.indexOf(0)+'$ is unused'):t('二つの差が同じ端点を使っています','Two differences share an endpoint'),
    ok?t('右を選んだ直後に左を選ぶと衝突します。したがって、重複のない並びは左から右への切り替えが高々一度で、その境目の対数だけが残ります。','A right choice followed by a left choice would collide. Every collision-free pattern switches from left to right at most once. Only the logarithm at that cut is missed.'):
    t('赤い点の右側にある差を反転し、衝突がなくなるまで続けてください。同じ対数を二回選んでも、独立な二つの差の代わりにはなりません。','Flip the difference immediately to the right of a red endpoint. Repeat until the collision disappears. The same logarithm twice cannot replace two independent differences.')]
 });
 add('relative',()=>[
  t('実数の検査で見えない複素直線','A complex line invisible to real tests'),
  t('論文の例で $X=xI+x^2J$ と書くと、$J$ は直角回転です。$u=(1,z)$ とし、二列 $Xu,-u$ が同一直線上にくるか、$z$ を実数から複素数に変えて調べます。','In the paper’s example $X=xI+x^2J$ with $J$ a quarter turn. Set $u=(1,z)$. Can the columns $Xu,-u$ become collinear? Move the slope $z$ off the real line.'),
  t('例8.3の反例を構成する二列です。この族だけで実平面の検査を尽くすことはできません。全実平面での非消滅は、証明の構造にある小行列式の関係式から従います。','These two columns witness the obstruction in Example 8.3. They sample only one family of planes. The proof for all real planes uses the relation between minors in the proof tree.')
 ],[[[0],'実数の傾き','Real slope'],[[1],'実軸上の最小値','Real minimum'],[[2],'虚軸へ','Imaginary axis'],[[3],'固有方向','Eigenline']],([i])=>{
   const z=['1','0','i/2','i','-i'],v=['2','1','3/4','0','0'],u=[1,0,0,0,0][i],w=[0,0,.5,1,-1][i],f=1+u*u-w*w;
   const axes=x=>L(x-96,115,x+96,115,dim)+L(x,25,x,206,dim)+ring(x,115,x===113?68:44,fog,1)+dot(x,115,3,dim);
   return [eq('\\det[Xu,-u]=x^2(1+z^2)')+fig(axes(113)+axes(374)+at(113,13,'z',sea)+at(374,13,'1+z^2',gold)+
     at(113,226,z[i],sea)+at(374,226,v[i],gold)+at(242,114,'\\mapsto',ice,23,47)+
     ring(113,47,10,rose,1.5)+ring(113,183,10,rose,1.5)+
     L(113,115,113+68*u,115-68*w,sea,3)+dot(113+68*u,115-68*w,6,sea)+
     L(374,115,374+44*f,115,gold,3)+dot(374+44*f,115,7,gold),247)+
     note(t('左右とも横軸が実部、縦軸が虚部。赤い輪は零点の位置です。','Real parts run horizontally, imaginary parts vertically. Red rings mark the two zeros.')),
     choose(0,i,t('傾き','Slope'),z.map(s=>'$z='+s+'$')),
     f===0?t('二列が同じ複素直線に入る','Both columns lie on a single complex line'):i<2?t('実軸上で零にはならない','No zero on the real axis'):t('虚数の二乗が符号を変える','Squaring changes the sign'),
     f===0?t('$Ju=-zu$ なので $Xu=(x-zx^2)u$。独立な二列 $(u,0),(0,u)$ が写像 $[X,-I]$ の下で従属になります。','Since $Ju=-zu$, we have $Xu=(x-zx^2)u$. The independent columns $(u,0),(0,u)$ become dependent under $[X,-I]$.'):
     i<2?t('実数なら $1+z^2\\ge1$ です。複素数に拡張して $z=i$ を選ぶと何が起こるでしょうか。','For real slopes $1+z^2\\ge1$. Extend scalars and try the slope $z=i$.'):t('$z=i/2$ では二乗が負になり、像は原点へ近づきます。','At $z=i/2$ the square is negative and the image moves toward zero.')]
 });
})();

