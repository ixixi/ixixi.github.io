(({add,t,M,F,R,A,round,note,eq,label,side,cell,grid,mat,tap,choose,sea,gold,rose,ice,blue,dim,fog,rect,L,dot,curve,fig,at,ring,vec,plot,sum,mul,bits,pop,rank,perms,same})=>{

// Exact instruction menus from section 1. Compare substrings, not just prefix lengths.
const Aprog='+1 +2 +3 E R -3 W2 R W3 R +4 W4'.split(' ');
const Bprog=['+1 +2 E R W2 R +3 W3'.split(' '),Aprog.slice(0,9)];
function shared(a,b){
 let best=[0,0,0];
 a.forEach((_,i)=>b.forEach((_,j)=>{
   let h=0;while(i+h<a.length&&a[i+h]===b[j+h])h++;
   if(h>best[2])best=[i,j,h]
 }));return best
}
add('circuits',()=>[
 t('計算を一つ増やすと、どこを共有できるか','What does one extra addition buy?'),
 t('別々の入力から部分和 $s_j=x_0+\\cdots+x_j$ を作ります。A は $s_2,s_3,s_4$、B は $s_2,s_3$ を出力します。各手順で途中の和を一つ保存し、各出力はそこから加減算1回以内で作ります。','On separate inputs A outputs prefix sums $s_2,s_3,s_4$ and B outputs $s_2,s_3$, where $s_j=x_0+\\cdots+x_j$. Each saves one prefix. Each output needs at most one arithmetic correction from it.'),
 t('論文冒頭の命令列を照合しています。定義には元の命令数、呼び出しには1命令を課します。木上の最適回路や複数の命令を同時に選ぶ場合には、より一般の議論が必要です。','These are the actual streams in the opening example. A definition costs its full length, each call one token. Optimal tree circuits and joint selection of multiple instructions require the more general results.')
],[[[0,0],'加算を優先','Fewer gates'],[[1,0],'保存先を変更','Change saved sum'],[[1,1],'共通列を定義','Extract a call'],[[0,1],'元に戻して比較','Compare']],([plan,pack])=>{
 const B=Bprog[plan],[a,b,h]=shared(Aprog,B),orig=12+B.length,gates=8+plan;
 const stream=(s,offset)=>'<div class="w-code">'+s.map((tok,i)=>i>=offset&&i<offset+h?(pack?(i===offset?cell('CALL','gold'):''):cell(tok,'sea')):cell(tok)).join('')+'</div>';
 const cost=orig-(pack?h-2:0);
 return [label('A · $s_3$')+stream(Aprog,a)+label('B · $s_'+(2+plan)+'$')+stream(B,b)+
  label(t('最長の共通命令列','Longest shared sequence')+' · $h='+h+'$')+'<div class="w-code">'+B.slice(b,b+h).map(x=>cell(x,pack?'gold':'sea')).join('')+'</div>'+
  note(t('E は保存、R は再読込、W は書出し。符号の後の数字は入力の番号です。','E saves, R reloads, W writes. A signed index specifies the input to add or subtract.'))+
  eq(String(gates)+'+'+cost+'='+(gates+cost)),
  choose(0,plan,t('B で保存する和','Prefix saved in B'),['$s_2$','$s_3$'])+choose(1,pack,t('共通部分をどう書くか','Encode the match'),[t('そのまま','Inline'),t('定義して呼ぶ','Use calls')]),
  t('演算 ','Gates ')+'$'+gates+'$ · '+t('命令 ','Tokens ')+'$'+cost+'$',
  t('重なる命令は青緑、定義と呼び出しは金です。長さ $'+h+'$ を2回書く代わりに定義1回と呼び出し2回で済み、節約は $'+(h-2)+'$ 命令です。','Green marks matching instructions. Gold marks a definition and its calls. Replacing two copies of length $'+h+'$ with one definition and two calls saves $'+(h-2)+'$ tokens. ')+t('B に $s_3$ を保存すると、B 全体が A の先頭と一致します。','Saving $s_3$ in B makes the entire stream a prefix of A.')]
});

add('cycles',()=>[
 t('一周できても、誘導閉路とは限らない','A closed walk can hide a chord'),
 t('小さい点は2元集合、大きい点は3元集合です。包含関係があれば必ず辺を引きます。隣り合う小さい集合の和集合を間に置いて閉路を作り、一つの集合を取り替えてください。','Small vertices are pairs, large ones triples. Join a pair to every triple containing it. Insert the union between neighboring pairs to close a cycle. Replace a pair and inspect the other containments.'),
 t('ここでの成否は、選んだ頂点間の全ての辺を調べて決まります。論文はさらに、大きなブール格子の隣接2層で、層の大きさに比例する長さまで誘導閉路を作ります。','Checking all edges settles this particular cycle. The paper constructs induced cycles up to a positive fraction of a level in large Boolean lattices in the stated density range.')
],[[[0,0],'余分な辺なし','Induced'],[[1,0],'一組入れ替え','Replace a pair'],[[1,1],'全辺を照合','Check all edges'],[[0,1],'弦を消す','Remove chord']],([replace,matrix])=>{
 const a=['12','13','14',replace?'24':'45','25'],b=a.map((s,i)=>[...new Set(s+a[(i+1)%5])].sort().join(''));
 const has=(i,j)=>[...a[i]].every(x=>b[j].includes(x)),adj=(i,j)=>i===j||i===(j+1)%5;
 const extra=[];a.forEach((_,i)=>b.forEach((_,j)=>{if(has(i,j)&&!adj(i,j))extra.push([i,j])}));
 const pt=i=>[250+185*Math.sin(i*Math.PI/5),147-115*Math.cos(i*Math.PI/5)];
 const g=matrix?grid(6,cell(F('\\subset'),'axis')+b.map(x=>cell(F(x),'axis')).join('')+a.map((s,i)=>cell(F(s),'axis')+A(5,j=>cell(has(i,j)?'●':'·',adj(i,j)?'sea':has(i,j)?'rose':'mute'))).join(''),'incidence'):
 fig(A(10,i=>L(...pt(i),...pt(i+1),sea,2))+extra.map(([i,j])=>L(...pt(2*i),...pt(2*j+1),rose,4,'6 4')).join('')+A(10,i=>{
   const [x,y]=pt(i),v=(i%2?b:a)[i>>1],c=i===6?gold:i%2?blue:ice;
   return dot(x,y,i%2?26:21,'#102d43')+ring(x,y,i%2?26:21,c,2)+at(x,y,v,c,18,58)
 }),295);
 return [g+note(t('数字は集合の要素です。例えば $124$ は $\\{1,2,4\\}$。赤は一周する経路に含まれない辺です。','Digits list members, so $124$ means $\\{1,2,4\\}$. Red marks edges outside the chosen route.')),
 choose(0,replace,t('金色の位置に置く集合','Pair at the gold position'),['$\\{4,5\\}$','$\\{2,4\\}$'])+choose(1,matrix,t('調べ方','Inspect'),[t('閉路','Cycle'),t('包含行列','Incidence')]),
 extra.length?t('余分な辺が1本','One chord'):t('全ての次数が2','Every degree is two'),
 extra.length?t('$\\{1,2\\}$ が $\\{1,2,4\\}$ にも含まれます。一周する10本は残りますが、11本目の辺が誘導性を壊します。','$\\{1,2\\}$ also lies inside $\\{1,2,4\\}$. All ten route edges survive, yet the eleventh edge breaks inducedness.'):t('各行・各列にちょうど二つの印があります。これは、選んだ頂点間に一周する辺以外の辺がないことを確かめる方法です。','Every row and column contains exactly two marks. These account for the two neighbors along the route and exhaust the induced edges.')]
});

const permutations=perms([0,1,2,3,4]),identity=permutations[0];
const agree=(p,q)=>p.filter((v,i)=>q[i]===v).length;
function candidates(fam){
 const used=new Set(fam.flatMap(p=>p.map((v,i)=>5*i+v)));
 return permutations.filter(p=>!fam.includes(p)).map(p=>({p,h:p.filter((v,i)=>!used.has(5*i+v)).length,a:Math.max(...fam.map(q=>agree(p,q)))}))
}
add('arrays',()=>[
 t('既に使ったマスをどこまで再利用できるか','How much of a permutation can be reused?'),
 t('行ごとに一つ、列ごとに一つのマスを選ぶと置換になります。置換を追加するとき、以前のどの1本とも一致が2か所以内という条件を守ります。すでに使ったマス全体との重なりには同じ制限があるでしょうか。','A permutation occupies one cell per row and column. Each new permutation may agree with each earlier one in at most two rows. Is its overlap with the entire union limited in the same way?'),
 t('5記号上の置換120個から毎回全候補を調べます。選んだ履歴を固定した次の一手の最小値と、論文が扱う族全体の不等式は区別してください。','All 120 permutations are checked at each step. The best next move for a fixed history is local. The theorem constrains the entire family.')
],[[[1,0],'1本と比較','One predecessor'],[[1,2],'禁止される候補','Forbidden overlap'],[[3,0],'異なる相手から共有','Reuse across pairs'],[[5,1],'広げる','Spread out']],([size,policy])=>{
 const fam=[identity];
 for(let i=1;i<size;i++)fam.push(candidates(fam).filter(v=>v.a<=2).sort((x,y)=>x.h-y.h)[0].p);
 const options=candidates(fam),allowed=options.filter(v=>v.a<=2).sort((x,y)=>x.h-y.h);
 const q=policy===2?options.find(v=>v.a>2):policy===1?allowed.at(-1):allowed[0];
 const counts=seq(5,i=>seq(5,j=>fam.filter(p=>p[i]===j).length));
 return [label(t('数字は既存の使用回数。枠は追加候補。金は新しいマス。','Counts show prior uses. Outlines mark the candidate. Gold means new.'))+
  grid(5,counts.map((r,i)=>r.map((v,j)=>cell(F(v||'\\cdot'),(q.p[i]===j?'outlined ':'')+(v?'sea':q.p[i]===j?'gold':'mute'))).join('')).join(''),'large')+
  label(t('既存の各置換との一致数','Agreements with each predecessor'))+grid(size,fam.map(p=>cell(F(agree(p,q.p)),agree(p,q.p)>2?'rose':'sea')).join('')),
  choose(0,size,t('既存の置換を何本重ねるか','Earlier permutations'),['$1$','$2$','$3$','$4$','$5$'],[1,2,3,4,5])+choose(1,policy,t('次の候補','Next move'),[t('再利用を最大に','Most reuse'),t('最小に','Least reuse'),t('条件を破る','Violate the rule')]),
  q.a>2?t('一致数が上限を超える','An agreement exceeds two'):t('新しいマスは ','New cells: ')+'$'+q.h+'$',
  t('許される候補は $'+allowed.length+'$ 本で、新しいマスは最少 $'+allowed[0].h+'$ 個。複数の置換から別々の行を再利用すれば、どの1本との一致数よりも多くのマスを共有できます。','There are $'+allowed.length+'$ legal choices. The minimum number of new cells is $'+allowed[0].h+'$. Reusing different rows from different predecessors can exceed the overlap allowed with any single one.')]
});

const sets=['12','13','14','23','24','34'];
add('signs',()=>[
 t('一つのマスを直すか、同じ交わりの全てを直すか','Edit one entry or its entire orbit?'),
 t('行と列は4要素から選ぶ2元集合です。交わりの大きさが1のときだけ成分を負にします。符号を法4で保つため4の倍数を足しても、行列の有理数体上のランクは変わり得ます。','Rows and columns are pairs from four elements. An entry is negative exactly when the intersection has size one. Adding multiples of four preserves the residues but may change the rational rank.'),
 t('固定した重みのブロックで二階差分が消える仕組みです。全ブール格子での最悪値の節約には、別の重みのブロックも含めた議論が必要です。','This is the second-difference mechanism inside a single weight block. The worst-case savings for the whole Boolean lattice require the other blocks as well.')
],[[[0,0],'元の符号','Original'],[[1,0],'1マス変更','One edit'],[[2,0],'全対角を変更','Whole diagonal'],[[2,1],'差分の検査','Test vector']],([mode,show])=>{
 const rows=sets.map((s,i)=>sets.map((v,j)=>1-2*Number([...v].filter(a=>s.includes(a)).length===1)-4*Number(i===j&&(mode===2||mode===1&&!i))));
 const u=[1,-1,0,0,-1,1],r=rows.map(row=>sum(row.map((v,i)=>v*u[i])));
 return [label(t('青緑は正、金は負、赤は4を引いた位置','Green positive · gold negative · red edited'))+grid(7,cell('')+sets.map(s=>cell(F(s),'axis')).join('')+rows.map((row,i)=>cell(F(sets[i]),'axis')+row.map(v=>cell(F(v),v===-3?'rose':v>0?'sea':'gold')).join('')).join(''))+
  (show?eq('v=('+u.join(',')+')^{\\mathsf T}')+eq('Mv=('+r.join(',')+')^{\\mathsf T}'):eq('\\operatorname{rank}_{\\mathbb Q} M='+rank(rows))),
  choose(0,mode,t('どこから4を引くか','Subtract four from'),[t('変更なし','No entry'),'$(12,12)$',t('対角全体','Diagonal')])+choose(1,show,t('調べる量','Inspect'),[t('ランク','Rank'),t('交代ベクトル','Alternating vector')]),
  mode===1?t('同時置換で値が変わる','Relabelling changes an entry'):t('二階差分 ','Second difference ')+'$'+(mode?'-3-2(-1)+1=0':'1-2(-1)+1=4')+'$',
  t('各記号を含む座標で $v$ を足すと0です。対角全体を変えると、成分が交わりの大きさの一次式になり、$Mv=0$ となります。1マスだけならこの相殺は起きません。現在のランクは ','For each symbol, the coordinates of $v$ containing it sum to zero. Editing the full diagonal makes the entries affine in intersection size, killing $v$. A single edit fails this test. Current rank: ')+'$'+rank(rows)+'$.']
});

function triangle(row){
 const rows=[row];while(row.length>1){row=row.slice(1).map((x,j)=>x-row[j]);rows.push(row)}
 return rows
}
const degreeSets={};
function scan(n){
 if(degreeSets[n])return degreeSets[n];
 const a=seq(n+1,()=>[]),x=new Array(n+1);
 for(let i=0;i<3**(n+1);i++){
  let u=i;for(let j=0;j<=n;j++){x[j]=u%3-1;u=Math.floor(u/3)}
  let d=0;
  for(let h=1;h<=n;h++){for(let j=0;j<=n-h;j++)x[j]=x[j+1]-x[j];if(x[0])d=h}
  a[d].push(i)
 }return degreeSets[n]=a
}
function unpack(i,n){return seq(n+1,j=>Math.floor(i/3**j)%3-1)}
add('degree',()=>[
 t('一つの値を変えると、どの階の差分まで残るか','How far does one changed value propagate?'),
 t('各点で $-1,0,1$ のどれかを取る表を全列挙しました。上段の値を押すと順に切り替わります。下の各マスは右上から左上を引いた値です。どこで非零の行が途切れるかを追ってください。','Enumerate all tables with values in $\\{-1,0,1\\}$. Click any top entry to cycle its value. Each lower cell subtracts its upper left neighbor from the upper right. Find the last row containing a nonzero difference.'),
 t('補間多項式の次数は非零差分が現れる最高の階です。定数には零多項式も含めました。ここでの欠落は有限の場合の全数調査です。論文は値の上限を多項式的に増やしても残る漸近的な空白を扱います。','The last nonzero difference gives the interpolation degree. Constants here include the zero polynomial. These gaps come from finite enumeration. The theorem treats asymptotic gaps even as the height budget grows polynomially.')
],[[[8,-1],'最小の非定数','First nonconstant'],[[8,-2],'1点だけ変更','Perturb one value'],[[10,-1],'区間を延ばす','Longer interval']],([n,code])=>{
 const bins=scan(n),low=bins.findIndex((v,i)=>i&&v.length),origin=bins[low][0];
 const pos=Math.floor(n/2),step=(v,j)=>v+(unpack(v,n)[j]===1?-2:1)*3**j;
 const id=code===-1?origin:code===-2?step(origin,pos):code%3**(n+1),x=unpack(id,n),rows=triangle(x),d=rows.findLastIndex(r=>r.some(Boolean)),deg=Math.max(0,d);
 return [label(t('次数を押すと、その次数の表を呼び出します。斜線は該当なし。','Choose a degree for an example. Hatching means no such table.'))+
  grid(n+1,bins.map((b,i)=>b.length?tap(1,b[0],i===deg,F(i)):cell(F(i),'cancel')).join(''),'compact')+
  '<div class="w-triangle">'+rows.map((r,i)=>'<div style="width:'+r.length/(n+1)*100+'%">'+r.map((v,j)=>i?cell(F(v),i===deg?'gold':v?'sea':'mute'):tap(1,step(id,j),v!==0,F(v))).join('')+'</div>').join('')+'</div>',
 choose(0,n,t('区間を変更','Sample interval'),['$0\\ldots6$','$0\\ldots8$','$0\\ldots10$'],[6,8,10])+choose(1,code,t('起点にする表','Start from'),[t('低い次数','Lowest nonconstant'),t('中央を変更','Change center')],[-1,-2]),
 t('次数 ','Degree ')+'$'+deg+'$',
 t('$'+3**(n+1)+'$ 通り中、この次数は $'+bins[deg].length+'$ 通りです。非定数の最小次数は $'+low+'$。上段の1点を変えると、打ち消し合っていた差分が下段まで広がります。','Of $'+3**(n+1)+'$ tables, $'+bins[deg].length+'$ have this degree. The smallest nonconstant degree is $'+low+'$. A single edit can break the cancellations all the way down the triangle.')]
});
Object.assign(Figures,{scan,shared});
})(Figures);

