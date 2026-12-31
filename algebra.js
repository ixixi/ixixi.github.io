(({add,t,M,F,R,A,round,note,eq,label,side,cell,grid,mat,tap,choose,sea,gold,rose,ice,blue,dim,fog,rect,L,dot,curve,fig,at,ring,vec,plot,sum,mul,bits,pop,rank,perms,same})=>{

// Every distinct arrangement of AA BB CC. Widths below are computed by row
// elimination on the actual 64 entries, independently of the split-pair rule.
let orders,trainRanks;
function enumerate(){
 if(orders)return;
 orders=[...new Set(['ABCABC','ABABCC','AABBCC',...perms([0,1,2,3,4,5]).map(a=>a.map(i=>'ABC'[i%3]).join(''))])];
 trainRanks=orders.map(w=>seq(5,i=>rank(TensorStudy.slice(w,i+1).values)))
}
add('tt',()=>[
 t('6本の軸を交換して、必要な幅を下げる','Reduce the width by swapping neighboring axes'),
 t('同じ文字の添字が二つとも一致するペアが3組そろうときだけ値が1の配列です。軸の間の矢印で隣を交換し、弧を何本またぐ切れ目が残るか見てください。各切れ目のランクは、配列の64成分から行列を作り計算します。','An entry equals one when both bits agree in each of the three pairs, and zero otherwise. Swap adjacent axes with the arrows and look for the cuts crossed by the most arcs. Each rank is computed by eliminating rows in a flattening of the 64 entries.'),
 t('分断したペアごとに左右で一致させるビットが一つ増え、独立な行の数は2倍になります。この例では同じペア内の区別を省くと90通りです。論文は順序を全列挙できない大きな入力も含めた判定問題を分類します。','Each split pair adds a bit to be matched across the cut, doubling the independent row patterns. Ignoring exchanges within a pair leaves 90 orders here. The paper classifies the decision problem including inputs far beyond enumeration.')
],[[[0,3],'全ペアを分断','All split'],[[1,3],'一組を閉じる','Close one pair'],[[2,3],'全て隣接','All adjacent']],([id,cut])=>{
 enumerate();const w=orders[id],r=trainRanks[id],width=Math.max(...r),hist=[2,4,8].map(v=>trainRanks.filter(a=>Math.max(...a)===v).length);
 const x=i=>52+79*i,edge=x(cut-.5);
 const {rows,cols,values,distinct}=TensorStudy.slice(w,cut),storage=TensorStudy.costs(w).slots;
 const body=grid(cols,values.map(row=>{
  const k=distinct.indexOf(row.join(''));
  return row.map(v=>cell('',v?'bit pattern-'+k:'')).join('')
 }).join(''),'unfold u'+cut);
 const preview=label(t('今の分割の行列　色つきのマスが1','Current matrix · filled cells are ones'))+body+
 note(t('同じ模様の行を同じ色にしました。異なる非零の行は1の位置が重ならないので、互いに独立です。','Equal rows share a color. Distinct nonzero rows occupy disjoint columns, so they are linearly independent.'));
 const g=fig(['A','B','C'].map((l,i)=>{
  const a=w.indexOf(l),b=w.lastIndexOf(l),k=[sea,gold,blue][i];
  return path('M'+x(a)+' 128C'+x(a)+' '+(5+29*i)+' '+x(b)+' '+(5+29*i)+' '+x(b)+' 128',k,3)+
  [a,b].map(j=>dot(x(j),128,6,k)+at(x(j),154,l,k,21)).join('')
 }).join('')+L(edge,14,edge,169,rose,2,'5 4'),177);
 const swap=A(5,i=>{
  const a=[...w];[a[i],a[i+1]]=[a[i+1],a[i]];
  return a[i]===a[i+1]?cell('·','mute'):tap(0,orders.indexOf(a.join('')),false,'⇄','swap',t((i+1)+'番目と隣を交換','Swap positions '+(i+1)+' and '+(i+2)))
 });
 return [g+grid(5,swap)+label(t('行列ランクを選ぶと切れ目が移動します','Choose a rank to move the dashed cut'))+grid(5,r.map((v,i)=>tap(1,i+1,cut===i+1,F(v),v===width?'gold':'')).join(''))+note(t('全90順序のうち、幅が $2,4,8$ となる順序の数','Counts among all 90 arrangements at widths $2,4,8$'))+
 grid(3,hist.map((n,i)=>cell(F('w='+2**(i+1))+'<b>'+F(n)+'</b>',width===2**(i+1)?'sea':'')).join('')),
 choose(0,id,t('配置を選ぶか、図の矢印で編集','Select an order or edit the diagram'),['$ABCABC$','$ABABCC$','$AABBCC$'])+preview,
 t('この切れ目はランク','Rank at cut: ')+' $'+r[cut-1]+'$ · '+t('全体の幅','width')+' $'+width+'$',
 t('弧が $'+Math.log2(r[cut-1])+'$ 本またぐので、この $'+rows+'\\times'+cols+'$ 行列には非零の行が $'+distinct.length+'$ 種類あります。全ての切れ目を使って各コアを密に格納すると、元の64成分に対して $'+storage+'$ 成分です。','With $'+Math.log2(r[cut-1])+'$ arcs across this cut, the $'+rows+'\\times'+cols+'$ matrix has $'+distinct.length+'$ distinct nonzero rows. Using all five cut ranks, dense cores store $'+storage+'$ entries against the original 64.')]
});
const witnesses=[];
function witness(cut){
 if(witnesses[cut])return witnesses[cut];
 const byMask=new Map();
 cuts64.forEach((r,i)=>{for(let j=0;j<i;j++){
  const m=sum(r.map((b,k)=>(b^cuts64[j][k])<<k));
  if(m&(1<<cut)){
    if(!byMask.has(m))byMask.set(m,[]);
    byMask.get(m).push([j,i])
  }
 }});
 for(const [m,[a]] of byMask)for(const [n,ps] of byMask)if((m&n)===(1<<cut)){
   const b=ps.find(pair=>pair.every(i=>!a.includes(i)));
   if(b)return witnesses[cut]=[a,b]
 }
}
add('tests',()=>[
 t('15回の検査から1回だけ外すと何が通り抜けるか','Remove one of the fifteen tests'),
 t('1列が64軸を二分する検査です。どれかを外すと、残りの検査が同時には分けられない二つのペアを探します。同じ列でペアの上下が異なる色なら、そのペアは切れ目をまたぎます。全列で行列ランクが2以下かどうかを調べます。','Each column partitions 64 axes. Omit one test. The search finds two pairs no remaining test can split simultaneously. Within each pair of rows, opposite colors in a column mean the cut separates the endpoints. Each test requires matrix rank at most two.'),
 t('各ペアの一致を要求する二つの因子を掛け、他の軸には固定ベクトルを置きます。二組とも切ればランク4です。この反例は掲載した検査族からの削除を扱います。どんな14回でも足りないことには論文の下界が必要です。','Multiply two equality factors and fix vectors on the other axes. Splitting both pairs gives rank four. These counterexamples show that no test can be dropped from this family. Ruling out every possible family of fourteen needs the paper’s lower bound.')
],[[[0,0],'1列を外す','Drop one'],[[0,1],'復元','Restore'],[[7,0],'別の列を外す','Another cut']],([cut,restore])=>{
 const pairs=witness(cut),rows=pairs.flat(),r=seq(15,k=>2**pairs.filter(([a,b])=>cuts64[a][k]!==cuts64[b][k]).length);
 return [label(t('列を選ぶと、その列だけが見つける反例を探索','Choose the column that alone detects the witness'))+
  [0,8].map(start=>{const n=start?7:8;return grid(n+1,cell(F('i'),'axis')+A(n,i=>tap(0,i+start,cut===i+start,F(start+i+1)))+
   rows.map((v,l)=>cell(F(v+1),'axis '+(l<2?'':'gold'))+A(n,i=>cell(F(cuts64[v][i+start]),(cuts64[v][i+start]?'sea':'blue')+(cut===i+start?' outlined':'')))).join('')+cell(F('r'),'axis')+A(n,i=>cell(F(r[i+start]),cut===i+start?(restore?'rose':'cancel'):'sea')),'compact')}).join('')+
   note(t('左列は軸の番号。上2行と下2行がそれぞれペア。最下行は行列ランクです。','Left labels identify axes. The first two rows form one pair and the next two the other. Final row shows the cut ranks.')),
  choose(1,restore,t('選んだ検査','Selected test'),[t('除く','Exclude'),t('戻す','Include')])+eq(pairs.map(([a,b])=>'[i_{'+(a+1)+'}=i_{'+(b+1)+'}]').join('')),
  restore?t('ランク4を検出','Rank four detected'):t('14回とも通過','All fourteen pass'),
  t('一つのペアだけが分かれると独立な行は2通りです。検査 $'+(cut+1)+'$ だけが両方を分け、別々に選べる2ビットで4通りの行を作ります。','One separated pair gives two independent rows. Only test $'+(cut+1)+'$ splits both chosen pairs. The two bits then vary independently, producing four rows.')]
});

// Exact tensor-rank census over F₂. A BFS step adds one of the 3^4 nonzero
// simple tensors. Every 16-bit word is reached, in nondecreasing rank.
let census;
function classify(){
 if(census)return census;
 const basis=seq(81,k=>seq(4,j=>1+Math.floor(k/3**j)%3));
 const terms=basis.map(w=>sum(seq(16,i=>w.every((v,j)=>v&(1<<((i>>(3-j))&1)))?1<<i:0)));
 const dist=new Int8Array(65536).fill(-1),last=new Int8Array(65536),queue=[0];dist[0]=0;
 for(let i=0;i<queue.length;i++){
  const v=queue[i];terms.forEach((z,j)=>{const y=z^v;if(dist[y]<0){dist[y]=dist[v]+1;last[y]=j;queue.push(y)}})
 }
 // For each matrix position, undo the grouping to find its source entry.
 const cuts=['0123','0213','0312'].map(s=>seq(16,i=>parseInt(seq(4,j=>bits(i,4)[s.indexOf(j)]).join(''),2)));
 const matrix=(v,k)=>seq(4,i=>seq(4,j=>(v>>cuts[k][4*i+j])&1));
 const allowed=seq(7,()=>[]),other=seq(7,()=>[]);
 for(const v of queue)(cuts.every((_,k)=>rank(matrix(v,k),2)<=2)?allowed:other)[dist[v]].push(v);
 return census={dist,allowed,other,matrix,last,terms,queue,basis}
}
add('gaps',()=>[
 t('全65,536個のテンソルからランク5を探す','Search all 65,536 tensors for rank five'),
 t('2値4軸の16成分を $\\mathbb F_2$ 上で調べます。ゼロから出発し、81種の非零の単純テンソルを一つずつ足して初めて届く手数が通常ランクです。次に、どの2軸を行にしても行列ランクが2以下という条件を課します。','For four binary axes over $\\mathbb F_2$, start at zero and add any of 81 nonzero simple tensors. The first step at which a 16-bit array is reached gives its ordinary rank. Now require matrix rank at most two for every way of grouping the axes in pairs.'),
 t('1軸対3軸のランクは自動的に2以下です。残る3通りを調べれば、このサイズでのランク5の欠落が全数検査で確認できます。一般の体と軸数で何が起きるかは論文の分類によります。','Single-axis cuts already have rank at most two. Checking all three balanced cuts settles the missing rank in this size. The general classification covers other fields and numbers of axes.')
],[[[5,0,0],'ランク5を探す','Find rank five'],[[5,1,0],'全検査を課す','Filter all cuts'],[[6,1,0],'6は残る','Six survives'],[[6,1,2],'別の分割','Recut']],([k,filter,cut])=>{
 const {allowed:a,other:o,matrix,last,terms}=classify(),list=a[k],pool=filter&&list.length||!o[k].length?list:o[k],v=pool[0],rs=seq(3,i=>rank(matrix(v,i),2));
 let z=v;const pieces=[];while(z){pieces.push(terms[last[z]]);z^=pieces.at(-1)}
 const table=grid(8,cell(F('r'),'axis')+A(7,i=>tap(0,i,i===k,F(i)))+['T','T_*'].map((s,j)=>cell(F(s),'axis')+A(7,i=>cell(F(a[i].length+(j?0:o[i].length)),filter===j?(a[i].length||!j?'sea':'rose'):'mute'))).join(''),'census');
 return [label(t('通常ランク別の個数　全体と全検査を通る部分集合','Ordinary rank · all arrays and those passing every test'))+table+
   note(t('ランクを選択。下は選んだ階級の'+(pool===o[k]?'不合格例です。':'合格例です。'),'Choose a rank. Below is a '+(pool===o[k]?'rejected':'passing')+' representative.'))+
   side(mat(matrix(v,cut)),label(t('3通りの行列ランク','The three cut ranks'))+rs.map((r,i)=>tap(2,i,cut===i,F(['12\\mid34','13\\mid24','14\\mid23'][i]+'\\;:\\;'+r),r>2?'rose':'sea')).join(''))+
   (pieces.length?label(t('最短分解　青緑を1、他を0として法2で足す','Shortest decomposition · green is one, add modulo two'))+'<div class="w-pieces">'+pieces.map(x=>grid(4,matrix(x,cut).flat().map(b=>cell('',b?'sea':'')).join(''))).join('')+'</div>':''),
  choose(1,filter,t('数える範囲','Count'),[t('全体','All')+' $T$',t('合格のみ','Pass')+' $T_*$']),
  '$r='+k+'$ · $'+(list.length+(filter?0:o[k].length))+'$'+t('個',' arrays'),
  t('全体からはランク5も見つかりますが、どれも少なくとも一分割で落ちます。ランク6には3通りすべてでランク2以下のものが残ります。選んだ例は','Rank five occurs before filtering, but every such array fails at least one cut. Some rank-six tensors pass all three. This representative ')+(Math.max(...rs)>2?t('不合格です。','fails.'):t('合格です。','passes.'))]
});

add('fields',()=>[
 t('すべての評価点でゼロでも積が残る','A product invisible at every evaluation point'),
 t('一次式を3本掛けた結果を、各点での値から復元したいとします。無限遠で読むのは三次の係数です。各行で消える因子を探し、積を既約二次式で割った余りと比べてください。','Try to reconstruct a product of three linear polynomials from point evaluations. Infinity reads the cubic coefficient. Compare the zero factors in each row with the remainder modulo an irreducible quadratic.'),
 t('これは評価補間法が失敗する機構です。論文は最短の乗算公式を分類し、別の構成を許しても射影直線の点数が不足すると下限に到達できないことを示します。','This illustrates failure of interpolation. The classification of shortest multiplication algorithms shows that too few projective points preclude equality even for other algorithms.')
],[[[2,0],'3本の積','Three factors'],[[2,1],'ゼロと照合','Zero product'],[[3,0],'点を一つ増やす','Another point']],([p,zero])=>{
 const rows=[...seq(p,i=>i),null].map(a=>{const v=a===null?[0,1,1]:[1,a,(a+p-1)%p];if(zero)v[0]=0;return [a===null?'\\infty':a,...v,mul(v)%p]});
 return [eq((zero?'0':'1')+'\\cdot X\\cdot (X-1)')+grid(5,['a',zero?'0':'1','X','X-1','P'].map(s=>cell(F(s),'axis')).join('')+rows.map(row=>row.map((v,j)=>cell(F(v),!j?'axis':v?(j===4?'gold':''):'sea')).join('')).join(''),'large')+
  note(t('青緑は0。無限遠では各因子の一次係数を掛けます。','Green means zero. At infinity multiply the linear coefficients.'))+
  eq('P\\bmod ('+(p===2?'X^2+X+1':'X^2+1')+')='+(zero?'0':p===2?'1':'2X+2')),
  choose(0,p,t('基礎体','Base field'),['$\\mathbb F_2$','$\\mathbb F_3$'],[2,3])+choose(1,zero,t('第1因子','First factor'),['$1$','$0$']),
  p===2?t('3点では区別不能','Three identical readings'):t('4点目が区別する','A fourth point distinguishes them'),
  t('基礎体が2元なら、積の列はどちらも全て0なのに、拡大体では一方が1、他方が0です。3元では $X=2$ の列値が二つの積を区別し、4点で三次以下の多項式を復元できます。','Over the two-element field both product columns vanish, but the extension values are one and zero. Over the three-element field the extra input $X=2$ separates them. Four readings recover any polynomial of degree at most three.')]
});

function match(edges){
 const owner=Array(edges[0].length).fill(-1);
 function assign(i,seen){
  for(let j=0;j<owner.length;j++)if(edges[i][j]&&!seen.has(j)){
    seen.add(j);if(owner[j]===-1||assign(owner[j],seen)){owner[j]=i;return true}
  }return false
 }
 edges.forEach((_,i)=>assign(i,new Set()));return owner
}
add('paths',()=>[
 t('成分が増えても行列ランクを制限する帯','A dense support with a small row and column cover'),
 t('二値7軸を行と列に分け、1が合計3個までの添字にだけ非零成分を許します。行も列も1が少ない順です。左上の帯を覆いに使い、帯の外に許されるマスが残るか見てください。','Split seven binary axes between rows and columns. Allow a nonzero entry only if the index contains at most three ones. Sort both sides by the number of ones. Cover all rows or columns with at most one one. What lies outside those strips?'),
 t('帯の行数と列数の和は軸数に2を足した数です。金の点だけを1にすれば独立な行と列が得られます。これは一分割の達成例です。論文では全分割を同時に最大にするテンソルと、border rank の二次の下界を得ます。','The strips cost the axis count plus two. Setting just the gold cells to one realizes the matching size on this cut. The paper attains all cut maxima simultaneously and obtains a quadratic border-rank lower bound.')
],[[[3,3],'3対4','3 vs 4'],[[2,3],'切り直す','Move cut'],[[3,4],'1を四つ許す','Allow four ones']],([k,d])=>{
 const order=m=>seq(1<<m,i=>i).sort((a,b)=>pop(a)-pop(b));
 const a=order(k),b=order(7-k),edges=a.map(i=>b.map(j=>pop(i)+pop(j)<=d)),pick=match(edges);
 let miss=0;
 const g=grid(b.length,edges.map((row,i)=>row.map((yes,j)=>{
   const cover=pop(a[i])<=1||pop(b[j])<=1;if(!cover&&yes)miss++;
   return cell(pick[j]===i?'●':'',pick[j]===i?'pin '+(!cover?'rose':'sea'):yes?cover?'sea':'rose':'')
 }).join('')).join(''),'support');
 return [label(t('青緑は帯内、赤は帯外の候補、金は別々の行と列に置いた点','Green inside the cover · red outside · gold in distinct rows and columns'))+g+eq('2^{'+k+'}\\times 2^{'+(7-k)+'}\\qquad '+(1+k)+'+'+(8-k)+'=9'),
  choose(0,k,t('行に回す軸','Row axes'),['$2$','$3$','$4$'],[2,3,4])+choose(1,d,t('許す1の総数','Maximum Hamming weight'),['$3$','$4$'],[3,4]),
  t('帯の外 ','Uncovered ')+'$'+miss+'$ · '+t('最大マッチング ','matching ')+'$'+pick.filter(i=>i>=0).length+'$',
  miss?t('行にも列にも1が二つある成分が入り、帯だけで全成分を覆う議論が崩れます。','Two ones on each side now fit. The strips no longer supply a cover.'):t('両側に二つずつ1があれば合計4以上になるため、どの切り方でも帯の外はゼロです。行数が少ないときは行数の方が強い制約です。','Two ones on each side would require at least four in total. Every cut therefore has zeros off the strips. A small row count may impose a sharper bound.')]
});
add('digits',()=>[
 t('各桁で三つずつ合う二つの写像が、語全体を取りこぼす','Two maps cover every symbol but miss whole words'),
 t('射影直線上の $\\infty,0,1,2$ を $\\infty,0,1,3$ に合わせます。写像Aは恒等写像、Bは $x\\mapsto 3x/2$ です。対応する3点ずつを合わせたとき、語の全ての桁に同じ写像が成功するか調べます。','Match $\\infty,0,1,2$ to $\\infty,0,1,3$ on a projective line. Map A is the identity, B sends $x$ to $3x/2$. Each matches three positions. Does one map work on every digit of a word?'),
 t('これは固定した対応を桁ごとに合わせる素朴な方法の限界です。論文の写像はラベルを語全体で混合できます。その自由度を使うと4桁・複数コピーで実現でき、5桁では同数コピーの変換は不可能です。','This tests a restricted alignment strategy with fixed labels. The paper allows label mixing across entire words. With this freedom four digits work with multiple copies, while five digits rule out equal multiplicities.')
],[[[1,2],'一文字','One digit'],[[2,11],'混ざった語','Mixed word'],[[2,10],'同じ文字','Repeat'],[[3,11],'さらに一桁','Add a digit']],([d,index])=>{
 const rows=seq(4**d,i=>i.toString(4).padStart(d,'0')),which=w=>(w.includes('3')?0:1)+(w.includes('2')?0:2),q=index%rows.length,word=rows[q];
 return [label(t('青緑はA、金はB、青は両方、赤は両方失敗','Green A · gold B · blue both · red neither'))+
 grid(5,['X','\\infty',0,1,2,'Y','\\infty',0,1,3,'A','\\infty',0,1,2,'B','\\infty',0,'3/2',3].map((v,i)=>cell(F(v),i<10||i%5===0?'axis':i===14||i===18?'rose':i<15?'sea':'gold')).join(''))+
 label(t('語を選択。表示は変換前の文字です。','Select a word · entries show source letters.'))+
 grid(d===3?8:4,rows.map((w,i)=>tap(1,i,q===i,F([...w].map(v=>['\\infty',0,1,2][v]).join('\\,')),['rose','sea','gold','blue'][which(w)])).join(''),'words'),
 choose(0,d,t('語の長さ','Word length'),['$1$','$2$','$3$'],[1,2,3]),
 t('漏れる語は ','Missed words: ')+'$'+rows.filter(w=>!which(w)).length+'/'+rows.length+'$',
 [t('文字2にはBが、文字1にはAが必要です。桁によって別の写像が必要になり、どちらか一方では語全体を運べません。','The symbol 2 needs B while the symbol 1 needs A. Neither map alone handles the entire word.'),t('Aで全桁が合います。Bは文字1で失敗します。','A works throughout. B fails on the symbol 1.'),t('Bで全桁が合います。Aは文字2で失敗します。','B works throughout. A fails on the symbol 2.'),t('両方の写像で合います。文字1と2を同時に含む語も調べてください。','Both maps work. Try a word containing both 1 and 2.')][which(word)]]
});

add('minima',()=>[
 t('別のブロック構造が同じ標本値を返す','Different blocks, identical samples'),
 t('大きさ $m$、ランク増分 $r$ のブロックは曲線に $m(r/m)^s$ を加えます。二つの候補の差を描き、測定点でどちらかを排除できるかを調べます。金の点は現在の測定、白い点は一致する位置です。','A block of size $m$ and rank increment $r$ contributes $m(r/m)^s$. Plot the difference of two candidate curves. Can a measurement rule one out? Gold marks the probe and white marks coincidences.'),
 t('二つの候補はそれぞれ一様マトロイドの直和で実現できます。例は特定の標本位置での衝突です。論文は高々 $k$ ブロックを任意の異なる $2k$ 点から復元し、あらかじめ指定した非負有理数の $2k-1$ 点での反例も構成します。','Direct sums of uniform matroids realize these data. This example exhibits specific collisions. The paper proves recovery at any $2k$ distinct interior points for up to $k$ blocks and constructs collisions at prescribed nonnegative rational samples of size $2k-1$.')
],[[[1,4],'1ブロック','One block'],[[2,2],'2ブロック','Two blocks'],[[2,6],'3点目も一致','Third tie'],[[2,5],'別の点で測る','Break the tie']],([k,n])=>{
 const pair=k===1?[[[4,1]],[[2,2]]]:[[[4096,1],[896,56]],[[3584,14],[64,64]]];
 const f=(r,s)=>sum(r.map(([m,v])=>m*(v/m)**s)),diff=s=>f(pair[0],s)-f(pair[1],s),p=n/8;
 const x=s=>35+434*s,y=s=>117-81*Math.asinh(diff(s)/(k===1?.12:1))/(k===1?3.6:8.2);
 return [side(...pair.map((r,i)=>label((i?'B':'A')+' · $(m,r)$')+eq(r.map(a=>'('+a.join(',')+')').join(',\\;'))))+
 fig(L(35,117,469,117,dim)+L(35,12,35,211,dim)+curve(plot(s=>[x(s),y(s)]))+
 A(7,i=>at(x((i+1)/8),225,(i+1)+'/8',i+1===n?gold:dim,15,54))+
 (k===1?[.5]:[.25,.5,.75]).map(s=>dot(x(s),117,4,ice)).join('')+L(x(p),y(p),x(p),210,gold,1.3,'3 3')+ring(x(p),y(p),8,gold,3)+at(16,117,'0',ice,14),247)+
 note(t('横軸 $s$。縦は差を逆双曲線正弦で圧縮し、ゼロの位置を保ちます。','Horizontal axis $s$. An inverse hyperbolic sine compresses differences while preserving zero.'))+
 eq('G_A(s)\\approx '+round(f(pair[0],p),4)+',\\quad G_B(s)\\approx '+round(f(pair[1],p),4)),
 choose(0,k,t('ブロック数','Blocks'),['$1$','$2$'],[1,2])+choose(1,n,t('測定点を選ぶ','Sample at'),seq(7,i=>'$'+(i+1)+'/8$'),[1,2,3,4,5,6,7]),
 Math.abs(diff(p))<1e-7?t('この点では区別不能','Both survive this probe'):t('二つの値が分かれる','The readings separate'),
 k===1?t('一方は $4(1/4)^s$、他方は定数2です。半分の位置だけでは一致し、別の位置なら区別できます。','Compare $4(1/4)^s$ with the constant two. They tie at the midpoint and nowhere else.'):t('$u=16^{-s}$ とすると差は $64(2u-1)(4u-1)(8u-1)$ です。異なる3点で完全に一致し、4点目で必ず分かれます。','Set $u=16^{-s}$. The difference is $64(2u-1)(4u-1)(8u-1)$. Three exact ties are possible. Every fourth distinct point separates the curves.')]
});
Object.assign(Figures,{classify,witness,enumerateOrders(){enumerate();return {orders,trainRanks}}});
})(Figures);

