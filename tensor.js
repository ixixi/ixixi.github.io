// A single worked example used by the reader and the introduction to the film.
// The small matrices are evaluated from the same bits as the entry grid.
const TensorStudy=(()=>{
 const words=['ABCABC','ABABCC','AABBCC'];
 function axes(order){return Array.from(order,(x,i)=>x+'_'+(order.indexOf(x)===i?'1':'2'))}
 function ranks(word){
   return [1,2,3,4,5].map(k=>2**[...'ABC'].filter(a=>word.indexOf(a)<k&&k<=word.lastIndexOf(a)).length)
 }
 function costs(word){
   const profile=ranks(word),r=[1,...profile,1];
   return {profile,width:Math.max(...profile),slots:word.split('').reduce((n,_,i)=>n+2*r[i]*r[i+1],0)}
 }
 const binary=(i,length)=>i.toString(2).padStart(length,'0');
 function slice(word,cut){
   const rows=2**cut,cols=64/rows;
   const values=Array.from({length:rows},(_,i)=>Array.from({length:cols},(_,j)=>{
     const bits=binary(i,cut)+binary(j,6-cut);
     return +[...'ABC'].every(x=>bits[word.indexOf(x)]===bits[word.lastIndexOf(x)])
   }));
   const distinct=[...new Set(values.map(row=>row.join('')).filter(s=>s.includes('1')))];
   return {rows,cols,values,distinct}
 }
 const mtx=(rows)=>'\\begin{pmatrix}'+rows.map(row=>row.join('&')).join('\\\\')+'\\end{pmatrix}';
 const rule=(i,j,k)=>(i===k?j+1:0);
 function product(i,j,k){
   const row=[[1-i,i]],matrix=[[1+j,0],[0,1+j]],col=[[1-k],[k]];
   const left=[matrix[0].map((_,v)=>row[0].reduce((s,x,t)=>s+x*matrix[t][v],0))];
   const value=left[0].reduce((s,x,t)=>s+x*col[t][0],0);
   return {row,matrix,col,left,value}
 }
 const t=(ja,en)=>tr(en,ja);
 const para=(j,e)=>'<p>'+mathText(t(j,e))+'</p>';
 const title=(n,j,e)=>'<h4><small>'+n+'</small>'+t(j,e)+'</h4>';
 function structure(){
   return '<div class="tt-study">'+
   title('01','成分の表を、積で表す','Representing an array by products')+
   para('ここではテンソルを、複数の添字で成分を指定する数の配列として扱います。行列では行と列の二つの添字を使います。添字を $d$ 個に増やし、それぞれが0か1を取ると、配列には $2^d$ 個の成分があります。例えば30軸なら約10億個です。規則性があるときに、必要な成分だけを小さな行列の積で計算できれば、全成分を保存する必要がなくなります。','Here a tensor is an array of numbers. In a matrix two indices specify a row and a column. An array with $d$ binary indices has $2^d$ entries. At thirty indices that is over a billion numbers. When entries share structure, small matrices can encode those dependencies and let us compute an individual entry on demand.')+
   para('まず、三つの添字 $i,j,k$ を持つ配列で積の仕組みを見ます。$i=k$ のときに限り値が $1+j$ で、残りは0です。$j=0$ の成分を左、$j=1$ の成分を右に分けます。行は上から $i=0,1$、列は左から $k=0,1$ です。','Take three binary indices $i,j,k$. Let an entry equal $1+j$ when $i=k$ and zero otherwise. The two slices fix $j=0$ and $j=1$ respectively. Rows run from $i=0$ to $1$ and columns from $k=0$ to $1$.')+

   para('等号 $i=k$ を行列の積で表してみます。$i=0$ なら行ベクトル $(1,0)$、$i=1$ なら $(0,1)$ を選びます。これに $j=0$ なら単位行列、$j=1$ ならその2倍を掛けます。最後に $k$ が指定した座標だけを取り出すと、$i$ と $k$ が異なる場合は必ず0になります。','To encode $i=k$, start with row $(1,0)$ for $i=0$ or $(0,1)$ for $i=1$. Multiply it by the identity matrix for $j=0$ or twice the identity for $j=1$. Reading coordinate $k$ of the result gives zero whenever $i$ and $k$ differ.')+
   '<div class="tt-example"><div class="study-label">'+t('成分の計算','Compute one entry')+'</div>'+
   para('初期状態は $i=j=k=1$ です。濃いマスが選んだ成分です。まず $k$ だけを0に変えて、最後の列ベクトルと積を見比べてください。次に $i$ も0にすると、非零の成分に戻ります。','The dark cell marks the selected entry, initially $i=j=k=1$. First set only $k$ to zero and compare the final column vector with the product. Then set $i$ to zero as well to recover a nonzero entry.')+
   '<div class="tt-target"></div><div class="tt-bits">'+['i','j','k'].map((v,a)=>'<div role="group" aria-label="'+v+'">'+formula(v)+[0,1].map(b=>'<button type="button" data-bit="'+a+'" data-value="'+b+'">'+formula(String(b))+'</button>').join('')+'</div>').join('')+'</div>'+
   '<div class="tt-calc" aria-live="polite"></div></div>'+
   title('02','テンソルトレインと中間次元','Tensor trains and bond dimensions')+
   para('先ほどの例では、行ベクトル、正方行列、列ベクトルを、それぞれ $G_1(i), G_2(j), G_3(k)$ と書きます。各位置で添字の値ごとに1枚ずつ行列を持ち、同じ行列を複数の成分の計算に再利用します。この行列の集合を各位置のコアと呼びます。','Call the row, square matrix and column above $G_1(i),G_2(j),G_3(k)$. At each position we keep a matrix for each possible index value. This family of matrices is a core. The same core is reused to compute many different entries.')+
   mathBlock('T_{i_1\\ldots i_d}=G_1(i_1)\\cdots G_d(i_d)')+
   mathBlock('G_j(i_j)\\in K^{r_{j-1}\\times r_j},\\qquad r_0=r_d=1')+
   para('これが体 $K$ 上のテンソルトレイン（TT）です。左から $j$ 枚を掛けた段階では、積は $r_j$ 個の成分を持つ行ベクトルです。続く行列の行数も $r_j$ なので積が定義できます。最後は $1\\times 1$ 行列になります。途中の次元 $r_j$ の最大値を幅と呼びます。','This is a tensor train (TT) over a field $K$. The product of the first $j$ matrices is a row vector with $r_j$ entries. The next matrix has $r_j$ rows, so the dimensions match. The last product is a $1\\times1$ matrix. The largest internal dimension $r_j$ is the width.')+
   para('上の例で中間次元はどちらも2です。コアを密に保存すれば16個の数が要り、元の8成分より大きくなります。小さい例でも積の規則は同じですが、保存量の利点は軸が多く、途中の次元が小さいときに現れます。','Both internal dimensions above are two. Dense storage of those cores takes 16 scalars for just eight original entries. The storage advantage appears when many axes can be represented with small intermediate dimensions.')+
   title('03','行列ランクが必要な幅を決める理由','Why matrix rank constrains the width')+
   para('先ほどの8成分をもう一度使います。最初の添字 $i$ で行を決め、残りの組 $(j,k)$ を $00,01,10,11$ の順に並べて列を決めます。2枚の行列を横に連結した $M$ の成分は $M_{i,(j,k)}=T_{ijk}$ です。','Return to the eight entries above. Let $i$ index rows and use the pairs $(j,k)$ in the order $00,01,10,11$ for columns. Placing the slices side by side gives $M_{i,(j,k)}=T_{ijk}$.')+
   mathBlock('M=\\begin{pmatrix}1&0&2&0\\\\0&1&0&2\\end{pmatrix}')+
   para('この2行は互いの定数倍になっていないので、行列のランクは2です。仮に最初の中間次元を1にできれば、$G_1(i)$ は一つの数になり、どちらの行も同じ行ベクトルにその数を掛けたものになります。この行列では不可能です。','These rows are independent, so the matrix has rank two. If the first bond had dimension one, $G_1(i)$ would be a scalar. Each row would then be a multiple of the same vector of remaining products. Our two rows rule that out.')+
   para('一般に、最初の $j$ 個の添字の組を $L$、残りの組を $R$ とします。行番号を $L$、列番号を $R$ として成分を並べた行列を $M$ と書きます。これがこの位置での行列化です。','Group the first $j$ indices into a tuple $L$ and the others into $R$. Arrange every entry in a matrix $M$ whose row is $L$ and whose column is $R$. This is the flattening at that cut.')+
   para('左の行列積を $L$ ごとに一行ずつ並べて $U$ とし、右の行列積を $R$ ごとに一列ずつ並べて $V$ とします。もとの成分はこの行と列の内積なので、次の分解が同時に全成分について成り立ちます。','Stack the left products, one row per $L$, to form $U$. Place the right products side by side, one column per $R$, to form $V$. Every entry of $M$ is the dot product of that row and column.')+
   mathBlock('M=UV,\\qquad M_{L,R}=\\sum_{a=1}^{r_j}U_{L,a}V_{a,R}')+
   para('従って $M$ のすべての行は $V$ の $r_j$ 行の線形結合です。独立な行が8本あれば、中間次元を7以下にはできません。逆に、最初の切れ目から順にランク分解し、独立な列を基底に残りの部分を表し直せば、非零のテンソルでは全ての切れ目でこの下限を同時に達成できます。','Every row of $M$ is therefore a linear combination of the $r_j$ rows of $V$. Eight independent rows force a bond dimension of at least eight. Conversely, successive rank factorizations from the left, expressing the remaining array in a basis of independent columns, attain these lower bounds simultaneously for a nonzero tensor.')+
   title('04','同じ64成分を、異なる軸順序で読む','Reordering the same 64 entries')+
   para('今度は二値の軸が6本です。$A,B,C$ の各ペアが一致するときだけ値を1にします。角括弧は条件の真偽を1と0で表します。値が1になるのは8成分です。','Now use six binary axes. An entry is one precisely when both bits agree within each of the three pairs $A,B,C$. Each bracket is one for a true equality and zero otherwise. Exactly eight entries are one.')+
   mathBlock('T=[A_1=A_2][B_1=B_2][C_1=C_2]')+
   '<div class="tt-example"><div class="study-label">'+t('行列化の比較','Compare the flattenings')+'</div>'+
   para('まず切れ目を3に固定して「ペアを隣接」に切り替えます。下の行列で、値が1の成分の配置と、異なる色で示した独立な行の数に注目してください。','Keep the cut at three and choose “Adjacent pairs”. Compare the locations of the ones in the matrix below. Different colors identify independent row patterns.')+
   '<div class="tt-order">'+words.map((w,n)=>'<button type="button" data-order="'+n+'">'+[t('全ペアを分離','Separate all'),t('一部を隣接','One adjacent pair'),t('ペアを隣接','Adjacent pairs')][n]+formula(axes(w).join('\\,'))+'</button>').join('')+'</div>'+
   '<div class="tt-axis"></div><div class="study-label">'+t('各切れ目のランクを選んで行列化を表示','Select a cut rank to inspect its matrix')+'</div>'+
   '<div class="tt-ranks">'+Array.from({length:5},(_,i)=>'<button type="button" data-cut="'+(i+1)+'"><small>'+t('切れ目 ','Cut ')+(i+1)+'</small><b></b></button>').join('')+'</div>'+
   '<div class="tt-inspect" aria-live="polite"></div></div>'+
   para('ペアを一組分けると、一方の値が0か1かによって、他方で非零になる列が二つに分かれます。分けたペアが $s$ 組なら、これらの組合せは $2^s$ 通りです。異なる組合せの行には、1が現れる列に重なりがありません。従って行は独立です。同じ側に収まるペアは、行や列の重複とゼロを生むだけです。','Splitting a pair separates the possible nonzero columns according to whether its left bit is zero or one. For $s$ split pairs there are $2^s$ such patterns. Distinct patterns have disjoint nonzero columns, so those rows are independent. Pairs wholly on one side introduce only repetition or zeros.')+
   title('05','論文で扱う探索問題','The search problem in the paper')+
   para('この例ではペアを見て順序を選べます。一般の入力として与えられるのは、ある順序で既に書かれたTTです。その成分表を全て展開するだけで入力長に対して指数時間かかることもあります。','The pair structure suggests a good order in this example. In general the input is a TT already written in some order. Merely expanding its entry table may take exponential time in the input length.')+
   para('論文が分類するのは、指定した上限 $b$ 以下の幅で同じテンソルを厳密に表せる順序が存在するかを、入力されたTTから判定する問題です。幅4と5の境界はこの探索の計算量に現れます。','The paper classifies the cost of deciding, from that input, whether some ordering represents the same tensor exactly with width at most a fixed bound $b$. The boundary between four and five concerns the complexity of that search.')+
   '</div>'
 }
 function entryDisplay(i,j,k){
   const {row,matrix,col,left,value}=product(i,j,k);
   const factors=[row,matrix,col].map((m,z)=>'<div><small>'+formula('G_'+(z+1)+'('+[i,j,k][z]+')')+'</small>'+formula(mtx(m))+'</div>').join('<b>·</b>');
   return '<div class="tt-factors">'+factors+'</div>'+
     mathBlock('T_{'+i+j+k+'}='+mtx(left)+mtx(col)+'='+value)+
     para('左の2枚を掛けると、'+(i?'第2':'第1')+'座標だけに $'+(1+j)+'$ が残ります。最後の列は'+(k?'第2':'第1')+'座標を取り出すので、成分の値は $'+value+'$ です。',
       'The first two matrices leave $'+(1+j)+'$ in coordinate '+(i?2:1)+' only. The final column selects coordinate '+(k?2:1)+', giving $'+value+'$.')
 }
 function target(i,j,k){
   return [0,1].map(b=>'<div class="tt-slice'+(b===j?' current':'')+'">'+formula('j='+b)+'<div>'+[0,1,2,3].map(v=>'<span'+(v===2*i+k&&j===b?' class="chosen"':'')+'>'+formula(String(rule(v>>1,b,v%2)))+'</span>').join('')+'</div></div>').join('')
 }
 function compare(n,k){
   const word=words[n],names=axes(word),info=costs(word),{rows,cols,values,distinct}=slice(word,k);
   const open=[...'ABC'].filter(a=>word.indexOf(a)<k&&word.lastIndexOf(a)>=k);
   const axis=names.map((s,i)=>(i===k?'<i></i>':'')+'<span class="'+(open.includes(s[0])?'split':'')+'">'+formula(s)+'</span>').join('');
   const caption=t('行','Rows')+'　'+formula(names.slice(0,k).join('\\,'))+'　　 '+t('列','Columns')+'　'+formula(names.slice(k).join('\\,'));
   const ink=['#076860','#a04920','#5840a7','#205ea2','#804778','#526c19','#853645','#355267'];
   const pixels=values.map((row,r)=>{
      const color=ink[distinct.indexOf(row.join(''))]||'';
      return row.map((x,j)=>'<span style="--entry:'+(x?color:'#e4eae6')+'" title="'+binary(r,k)+' | '+binary(j,6-k)+' = '+x+'">'+(cols<=8&&rows<=8?formula(String(x)):'')+'</span>').join('')
   }).join('');
   const count=info.profile[k-1],name=mathText('$'+rows+'\\times '+cols+'$');
   const statement=t('切れ目をまたぐペアは'+open.length+'組です。非零の行を重複なく数えると $'+count+'$ 通りで、この例では互いに独立です。','There are '+open.length+' split pairs and $'+count+'$ distinct nonzero row patterns. In this example these patterns are independent.');
   const explain=k!==3?statement:k===3&&n===0?t('行の3ビットと列の3ビットが一致するときだけ1になります。8次の単位行列なので、8行すべてが独立です。','An entry is one precisely when the three row bits equal the three column bits. The matrix is the identity of size eight, with eight independent rows.'):n===2?t('左側で $A_1\\ne A_2$ ならその行はゼロです。一致する行は $B_1$ だけで2種類に分かれ、$B_2$ が一致する列にだけ1が現れます。従ってランクは2です。','Rows with $A_1\\ne A_2$ vanish. The rest have two patterns determined by $B_1$, supported on columns where $B_2$ matches. Their rank is two.'):statement;
   const view='<div class="tt-coords">'+caption+'</div><div class="tt-reading"><div><div class="tt-grid" role="img" aria-label="'+t('行列のランク ','Matrix rank ')+count+'" style="--cols:'+cols+';--rows:'+rows+'">'+pixels+'</div><div class="tt-axis-label">'+name+'　'+formula('\\operatorname{rank} M='+count)+'</div></div><div>'+
     para(explain,explain)+para('有色のマスが1、灰色は0です。行と列はそれぞれビット列の昇順です。','Colored cells are ones. Gray cells are zeros. Rows and columns follow increasing binary order.')+'</div></div>'+
     '<div class="tt-totals"><div>'+t('全切れ目の最大値（幅）','Maximum cut rank (width)')+'<strong>'+formula(''+info.width)+'</strong></div><div>'+t('密なコアの保存数','Scalars in dense cores')+'<strong>'+formula(''+info.slots)+'</strong></div></div>'+
     para('保存数は各コアの2枚の行列を合計した $\\sum_{j=1}^{6} 2r_{j-1}r_j$ です。元の配列は64成分です。3組を分けた順序では168個、すべて隣接させると24個になります。','Each core stores two matrices, for a total of $\\sum_{j=1}^{6} 2r_{j-1}r_j$ scalars. The original array has 64 entries. Separating all pairs takes 168 scalars and placing them side by side takes 24.');
   return {view,axis,info}
 }
 function mount(host,state={bits:[1,1,1],order:0,cut:3}){
   host.innerHTML=structure();
   const q=s=>host.querySelector(s),all=s=>Array.from(host.querySelectorAll(s));
   function redrawBits(){
      q('.tt-target').innerHTML=target(...state.bits);
      all('[data-bit]').forEach(b=>b.setAttribute('aria-pressed',state.bits[+b.dataset.bit]===+b.dataset.value));
      q('.tt-calc').innerHTML=entryDisplay(...state.bits)
   }
   function redrawCut(){
      const {view,axis,info}=compare(state.order,state.cut);
      q('.tt-axis').innerHTML=axis;
      all('[data-order]').forEach(b=>b.setAttribute('aria-pressed',state.order===+b.dataset.order));
      all('[data-cut]').forEach((b,j)=>{b.setAttribute('aria-pressed',j+1===state.cut);b.querySelector('b').innerHTML=formula(String(info.profile[j]))});
      q('.tt-inspect').innerHTML=view
   }
   all('[data-bit]').forEach(b=>b.onclick=()=>{state.bits[+b.dataset.bit]=+b.dataset.value;redrawBits()});
   all('[data-order]').forEach(b=>b.onclick=()=>{state.order=+b.dataset.order;redrawCut()});
   all('[data-cut]').forEach(b=>b.onclick=()=>{state.cut=+b.dataset.cut;redrawCut()});
   redrawBits();redrawCut();host.study=state
 }
 return {mount,product,rule,words,costs,slice,compare,structure,entryDisplay}
})();

