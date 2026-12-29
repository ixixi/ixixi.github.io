(({add,t,M,F,R,A,round,note,eq,label,side,cell,grid,mat,tap,choose,sea,gold,rose,ice,blue,dim,fog,rect,L,dot,curve,fig,at,ring,vec,plot,sum,mul,bits,pop,rank,perms,same})=>{

// Cantor, (random) and the simultaneous law. This displays a finite prefix for
// τ=3 and n₁=6. The enumeration starts with 00, a prefix of x alone.
const data='101011101101001101110101';
add('cantor',()=>[
 t('和と差では、消える桁の位置が入れ替わる','Where the sum vanishes, the difference survives'),
 t('無理数度は、分母に対してどれほど小さな誤差で有理数近似を繰り返せるかを測ります。論文の構成で $\\tau=3$ とし、3点 $x,y,z$ を同じビット列から作ります。第7〜18桁だけ $x$ の符号を逆にします。列を選んで元のビットを反転し、和のどの零が残るか確かめてください。','The irrationality exponent measures how small an error can recur relative to a rational approximation’s denominator. Set $\\tau=3$ in the construction. Three points $x,y,z$ share a bit stream, with the sign of $x$ reversed at positions 7–18. Pick a column and flip its source bit. Which zeros in the sum survive?'),
 t('各点には無限の二進列を割り当て、指定した語で始まる点だけで符号を反転します。図では最初の語 $00$ に $x$ だけが該当します。分母 $2^n$ で打ち切ったあと第 $L$ 桁まで相殺すれば、尾の絶対値は $(\\sum_i |c_i|)2^{-L}$ 以下です。論文では $n_{t+1}=n_t^3$ とし、各点が単独で反転する機会を無限に作ります。図で追えるのは良い近似が生じる仕組みです。無理数度の上限や代数的独立性には別の証明が要ります。','Each point has an infinite binary address. Only addresses with a chosen prefix change signs in its block. Here only $x$ begins with the first word $00$. If we truncate over denominator $2^n$ and terms cancel through $L$, the tail has size at most $(\\sum_i |c_i|)2^{-L}$. In the paper, $n_{t+1}=n_t^3$ and each path is singled out infinitely often. The picture explains good approximations. Upper bounds on the exponents and algebraic independence need further arguments.')
],[[[0,6,0],'和の相殺','Sum'],[[5,6,0],'1桁変える','Break one bit'],[[1,18,0],'差の相殺','Difference'],[[2,6,0],'3点にする','Third point'],[[3,6,0],'重みを変える','Reweight']],([mode,pick,edits])=>{
 const broken=mode===5,m=broken?0:mode;
 const c=[[1,1,0],[1,-1,0],[1,1,1],[2,1,1],[1,0,0]][m],names=['x+y','x-y','x+y+z','2x+y+z','x'],S=sum(c),B=S-2*c[0];
 const flipped=i=>i>=6&&i<18,source=i=>+data[i]^((edits>>i)&1);
 const digit=(i,k)=>(source(i)^+(broken&&i===6&&k===1))*(k===0&&flipped(i)?-1:1);
 const value=i=>sum(c.map((w,k)=>w*digit(i,k)));
 const overview='<div class="w-bandline" aria-hidden="true">'+A(24,i=>'<i class="'+(broken&&i===6?'bad':(flipped(i)?B:S)?'':'absent')+(pick===i?' here':'')+'"></i>')+'</div>';
 const tape=(start,len)=>{
   const strip=(name,fn,out=false)=>'<div class="w-strip">'+cell(F(name),'axis')+A(len,j=>{
     let i=start+j,n=fn(i),color=broken&&i===6&&(out||name==='y')?'rose':out&&!(flipped(i)?B:S)?'cancel':!n?'mute':n<0?'gold':'sea';
     return tap(1,i,i===pick,F(n),color+(flipped(i)?' inblock':''),t(name+' の第'+(i+1)+'桁、値'+n,name+' at position '+(i+1)+', value '+n))
   })+'</div>';
   return '<div class="w-tape" style="--digits:'+len+'">'+
    '<div class="w-strip w-index">'+cell(F('j'),'axis')+A(len,j=>cell(F(start+j+1),flipped(start+j)?'gold':'mute'))+'</div>'+
    ['x','y','z'].map((name,k)=>strip(name,i=>digit(i,k))).join('')+
    strip('a_j',value,true)+'</div>'
 };
 const summary=R`S=${S},\qquad S-2c_x=${B}`;
 const g=label(t('各行は $2^{-j}$ の係数。細帯の空白と表の斜線は必ず消える桁、金の線は符号の反転区間です。','Coefficients of $2^{-j}$. Empty segments and hatched cells mark forced zeros. Gold marks reversed signs.'))+
     eq(names[m]+'=\\sum_{j\\ge1}a_j2^{-j}')+overview+tape(0,12)+tape(12,12)+
     eq('a_{'+(pick+1)+'}='+c.flatMap((v,k)=>v?[v+'\\cdot('+digit(pick,k)+')']:[]).join('+').replaceAll('+-','-')+'='+value(pick))+
     '<div class="w-bands">'+[[S,'1\\!:\\!6'],[B,'7\\!:\\!18'],[S,'19\\!:\\!216']].map(([s,n],i)=>cell(F(n)+'<b>'+F(broken&&i===1?'a_7='+value(6):'a_j='+(s?s===1?'b_j':s+'b_j':'0'))+'</b>',broken&&i===1?'rose':s?'':'cancel')).join('')+'</div>'+
     note(t('最後の帯は、次の反転区間の直前までの198桁を表します。','The last band covers all 198 positions before the next sign block.'));
 const why=[
 t('第6桁で切ると分母は $64$。第7〜18桁で $-b_j+b_j=0$ なので、残る誤差は $2\\cdot2^{-18}$ 以下です。次に $y$ の第7桁だけを変え、同じ近似がどこまで崩れるか比べてください。','The first six digits give a fraction over $64$. Since $-b_j+b_j=0$ through position 18, the error is at most $2\\cdot2^{-18}$. Change just the seventh bit of $y$ and compare the same approximation.'),
 t('反転区間の外では同じ桁を引きます。第18桁で切れば、次の反転まで198桁が消え、誤差は $2\\cdot2^{-216}$ 以下。反転区間の開始位置を毎回3乗していくと、相殺が続く桁数と打ち切り位置の比が際限なく大きくなります。','Subtraction cancels the shared entries outside the block. Truncate at 18 and the next 198 positions vanish. The error is at most $2\\cdot2^{-216}$. Cubic spacing makes the ratio of gap length to cutoff grow without bound.'),
 t('同じビットを持つ $z$ を加えると、反転区間にも1個分が残ります。どの1点を反転しても同じです。$x$ の重みを2にすると再び相殺が起こります。','Adding $z$ leaves one copy inside the block. Flipping any one of three equally weighted paths has the same effect. Double the weight of $x$ to restore cancellation.'),
 t('点は同じまま、$x$ の重みを2にしました。反転区間では $-2+1+1=0$。一つの重みが総和の半分になると、その経路だけを反転する区間で相殺が起きます。','The points stay fixed. Doubling the weight of $x$ gives $-2+1+1=0$ in its block. When one weight is half the total, reversing that path restores cancellation.'),
 t('符号が変わるだけです。元のビットが1なら係数が零になることはありません。和で起きた相殺は、二つの経路の関係から生じています。','A single path only changes sign. Wherever the shared bit equals one, its contribution survives. The extra zeros in the sum come from the relation between paths.'),
 t('構成から一度だけ外し、$y$ の第7桁を逆にしました。第6桁までの近似は同じでも、誤差は少なくとも $2^{-7}-2^{-17}$。元の上界の1023倍です。ただし1桁の変更は有理数の加算なので、無理数度は変わりません。','This comparison breaks sharing at position seven alone. The six-digit approximation stays fixed, but the error is at least $2^{-7}-2^{-17}$, or 1,023 times the original upper bound. A single edit adds a rational number, so the irrationality exponent itself is unchanged.')
 ];
 return [g,choose(0,m,t('同じ3点のどの組合せを取るか','Combine the same three paths'),names.map(x=>'$'+x+'$'))+
  '<div class="w-choices">'+tap(2,edits^(1<<pick),!!(edits>>pick&1),M(t('共有ビットを反転 ','Flip source bit ')+'$b_{'+(pick+1)+'}\\colon '+source(pick)+'\\to '+(1-source(pick))+'$'))+(edits?tap(2,0,false,t('元の列に戻す','Reset digits')):'')+'</div>'+
  (m===0?choose(0,mode,t('和を比較するための条件','Compare two sums'),[t('全て共有','All shared'),t('$y$ の第7桁だけ逆にする','Invert just bit 7 of $y$')],[0,5]):'')+
  (broken?note(t('赤いマスだけ共有を外した比較例です。','Red marks the one exception to sharing.')):note(t('重みの総和を $S$ とします。区間外と区間内でビットに掛かる係数はそれぞれ','With total weight $S$, the multipliers outside and inside the block are'))+eq(summary)),
  broken?t('この近似は崩れても、無理数度は同じ','One approximation lost, same exponent'):!S?t('差は区間の外側で消える','Cancellation outside the block'):!B?t('反転した区間が消える','The flipped block vanishes'):t('どちらにもビットが残る','Bits survive in both regions'),why[mode]]
});


// Nonzero positions, not values of the coefficients. Ratios use arbitrary precision.
add('series',()=>[
 t('項を一度だけ抜く場合と、繰り返し抜く場合','A missing term once, or a recurring gap?'),
 t('級数の第 $j$ 項は $c_j/\\lfloor A^{3^j}\\rfloor$ です。色のついた位置で $c_j=1$、空欄で $0$ とします。残した各項で部分和を打ち切り、次の項までの空白と、それまでに使った分母の大きさを比べます。','Term $j$ is $c_j/\\lfloor A^{3^j}\\rfloor$. A filled position means $c_j=1$, a gap means zero. At each retained term, compare the next omitted term with the accumulated cost of the denominators in the partial sum.'),
 t('各点は次の指数を、それまでの指数の和で割った比です。定理は非整数の有理数 $A>1$ について、この比の上極限が無理数度そのものになると示します。有限個の例外は上極限に残りません。','Each point divides the next exponent by the sum so far. For nonintegral rational $A>1$ the theorem identifies the limsup with the irrationality exponent. Finite exceptions disappear from this limit.')
],[[[15,1],'一度抜く','One omission'],[[13,0],'同じ穴を反復','Repeat a gap'],[[5,0],'交互に残す','Alternate'],[[15,0],'全項','All terms']],([mask,once])=>{
 const keep=j=>!(once&&j===6)&&!!(mask&(1<<((j-1)%4)));
 const js=seq(68,i=>i+1).filter(keep),points=[];let total=0n;
 js.slice(0,-1).forEach((j,i)=>{total+=3n**BigInt(j);points.push([j,Number(3n**BigInt(js[i+1])*10000n/total)/1e4])});
 const hi=Math.max(4,...points.map(a=>a[1])),x=j=>23+6.8*j,y=v=>180-v*152/hi;
 const late=points.slice(-8),top=Math.max(...late.map(p=>p[1]));
 const w=label(t('最初の24項　色つきが部分和に入る項','First 24 positions · filled terms contribute'))+
  grid(12,A(24,i=>cell(F(i+1),keep(i+1)?'sea':'mute')),'compact')+
  fig(L(25,182,488,182)+L(25,18,25,182)+rect(x(51),14,113,167,sea,4,.085)+
   L(25,y(top),485,y(top),gold,1,'4 4')+curve(points.map(([j,v])=>[x(j),y(v)]),blue,1.4)+points.map(([j,v])=>dot(x(j),y(v),3.1,v>=top-.0002?gold:sea)).join('')+
   [1,16,32,48,64].map(j=>at(x(j),201,j)).join('')+at(57,12,'\\approx '+round(hi,2),gold,14),216)+
   note(t('横は打ち切り位置、縦は近似の比。金の破線は末尾8点の最大値です。','Horizontal axis: cutoff index. Height: approximation ratio. Gold dashes mark the maximum of the last eight samples.'))+eq('3^{j_{\\ell+1}}/\\!\\sum_{a\\le\\ell}3^{j_a}');
 return [w,'<fieldset><legend>'+t('4項の反復パターンを編集','Edit a repeating four-term pattern')+'</legend><div class="w-choices">'+A(4,i=>tap(0,(mask^(1<<i))||mask,mask&(1<<i),F('c_{'+(i+1)+'}='+((mask>>i)&1))))+'</div></fieldset>'+choose(1,once,t('第6項だけ例外を入れる','Exception at the sixth term'),[t('なし','None'),t('除く','Omit')]),
 t('末尾の山は約 ','Late peaks near ')+'$'+round(top,3)+'$',t('第6項を除くときは、反復パターンでもその項が残っているかに注目してください。一度だけ大きな山が出ても、後の山は元に戻ります。パターン自体に穴を開けると、遠くでも山が繰り返されます。','Check whether the pattern includes position six. Deleting it once can make an early spike, yet later peaks return to their previous level. Deleting a position in the pattern keeps creating long gaps far out in the series.')]
});

add('returns',()=>[
 t('どの項が小さな倍率を退けるか','Which coordinate rules out a smaller multiplier?'),
 t('各マスは $q(2/3)^{2^i}$ と最近整数との距離です。金枠の列までを検査し、許容誤差以内のマスを青緑、超えたマスを赤で示します。先頭の数項だけを調べると、どの倍率を誤って採用するでしょうか。','Each cell measures the distance of $q(2/3)^{2^i}$ to its nearest integer. Tested columns are green within tolerance and red outside it. Which multipliers would pass if we stopped after the first few columns?'),
 t('最初に値が $1/2$ 以下になった後は距離が単調に減るので、この例の全項判定は有限で十分です。論文の極限の周期性には、精度を際限なく上げたときの解析が必要です。','Once a product falls to $1/2$ or below, later distances decrease. This makes the full test finite here. The periodic limiting law requires analysis as the precision tends to infinity.')
],[[[33,2,9],'先頭2項','First two'],[[33,4,9],'第4項で失敗','Fourth term'],[[34,0,4],'全項で比較','All terms'],[[33,0,45],'わずかに厳しく','Tighten']],([tol,k,pick])=>{
 const passes=r=>r.n*100n<=BigInt(tol)*r.d;
 const full=ReturnModel.first(tol).q;
 const list=seq(Math.max(full,45,pick),i=>ReturnModel.at(i+1)),ok=r=>r.row.slice(0,k||undefined).every(passes),first=list.find(ok).q;
 const qs=[...new Set([1,2,4,9,18,27,36,45,full,pick,first])].sort((a,b)=>a-b);
 const sel=list[pick-1],bad=sel.row.findIndex(z=>!passes(z));
 const head=cell(F('q'),'axis')+A(6,j=>cell(F('2^{'+j+'}'),k===j+1?'gold':'axis'));
 return [label(t('行を選ぶと最初の違反を追えます。列見出しは指数です。','Select a row to trace the first failure. Column headings give the powers.'))+
  grid(7,head+qs.map(q=>{const row=list[q-1].row;return tap(2,q,q===pick,F(q),ok(list[q-1])?'sea':'')+A(6,j=>{
   let v=row[j];return cell(F(!v?'\\cdots':v.n?round(v.error,3)||'{<}.001':0),(k&&j>=k)?'mute':!v?'':' '+(passes(v)?'sea':'rose')+(k===j+1?' edge':''))
  })}).join(''),'residuals')+note(t('比較に必要な行を抜粋。判定は丸める前の分数で行います。点線の先はすでに減少しています。','Rows are sampled. Decisions use exact fractions before rounding. Dots indicate a decreasing tail.')),
  choose(1,k,t('検査する範囲','Check'),['$2$'+t('項',' terms'),'$3$'+t('項',' terms'),'$4$'+t('項',' terms'),t('全項','All')],[2,3,4,0])+choose(0,tol,t('許容誤差','Tolerance'),[34,33,24,22].map(x=>'$'+x/100+'$'),[34,33,24,22]),
  t('最初の通過は ','First passing row ')+'$q='+first+'$',
  t('全候補を小さい順に検査しました。','Every smaller candidate was tested. ')+(bad<0?t('$q='+pick+'$ は残りもすべて通ります。','$q='+pick+'$ passes every remaining test.'):t('$q='+pick+'$ は第'+(bad+1)+'項で初めて失敗します。距離は約 ','$q='+pick+'$ first fails in term '+(bad+1)+', at distance about ')+'$'+round(sel.row[bad].error,5)+'$. ')+t('全項で最初に通るのは ','The first full pass is ')+'$q='+full+'$.']
});

// Small-denominator search performed on the rational truncations themselves.
function quotient(j,remove){
 const f=k=>3n**(3n**BigInt(k))/2n**(3n**BigInt(k));
 let n=f(j),d=1n;for(let i=1;i<j;i++)d*=f(i)**2n;
 return remove?[27n,8n]:[n,d]
}
add('products',()=>[
 t('有限段階で消えた式を、次の段階に持ち越す','Does an exact relation survive the next floor?'),
 t('底を $A=3/2$ に固定します。横軸は係数 $a$、縦軸は $a\\theta_j$ から最近整数 $b$ を引いた残りです。中央の線に乗った点は整数関係を表します。同じ点を選んだまま床の有無と段階を変えてください。','Fix $A=3/2$. At each horizontal coordinate $a$, subtract the nearest integer $b$ from $a\\theta_j$. A point on the central line gives an exact integer relation. Follow a fixed coefficient as floors and stages change.'),
 t('ここで探すのは一次式だけです。有限段階の有理数には必ず整数関係があります。論文では係数の大きさを制限した一様評価を導き、極限で任意の次数の多項式による近似を扱います。','The search here uses only linear polynomials. Rational stages always have integer relations. Uniform estimates with size bounds on coefficients lead to the result for polynomial approximation of every degree at the limit.')
],[[[0,8],'床なし','No floors'],[[2,9],'2段目','Second stage'],[[3,9],'同じ係数','Carry it forward'],[[4,8],'さらに進む','One more floor']],([j,a])=>{
 const [n,d]=quotient(j,!j),rows=seq(16,i=>{const m=BigInt(i+1)*n,b=(2n*m+d)/(2n*d);return {b:Number(b),r:Number(m-b*d)/Number(d)}});
 const {b,r}=rows[a-1],x=i=>42+i*29,y=z=>110-z*172;
 return [eq(R`\theta_j=\frac{\lfloor A^{3^j}\rfloor}{\prod_{1\le i<j}\lfloor A^{3^i}\rfloor^2}`)+eq((j?'\\theta_'+j:'A^3')+'\\approx '+round(Number(n)/Number(d),7))+
 fig(L(25,110,494,110,sea)+[-.5,.5].map(v=>L(25,y(v),494,y(v),fog,1,'3 4')+at(16,y(v),v,dim,13)).join('')+rows.map(({r},i)=>L(x(i),110,x(i),y(r),i===a-1?gold:fog,2)+dot(x(i),y(r),i===a-1?6:4,r===0?sea:i===a-1?gold:blue)+at(x(i),220,i+1,i===a-1?gold:ice,14,26)).join(''))+
 eq(a+'\\cdot '+(j?'\\theta_'+j:'A^3')+'-'+b+(r?'\\approx '+round(r,6):'=0')),
 choose(0,j,t('丸める段階','Stage'),[t('床なし','None'),'$j=2$','$j=3$','$j=4$'],[0,2,3,4])+label(t('係数を選択','Choose a coefficient'))+grid(8,A(16,i=>tap(1,i+1,a===i+1,F(i+1),!rows[i].r?'sea':''))),
 r===0?t('係数 $'+a+'$ で整数関係が成立','An exact relation at $a='+a+'$'):t('係数 $'+a+'$ では中心の線から外れる','Off the line at $a='+a+'$'),
 t('床なしでは $8A^3-27=0$。第2段階では $9\\theta_2-38=0$ です。今の値で後者の左辺は ','Without rounding, $8A^3-27=0$. At stage two, $9\\theta_2-38=0$. With the present value, the latter residual is ')+'$'+round(9*Number(n)/Number(d)-38,6)+'$. '+t('点の高さは各段階で整数を選び直した残りです。','The plotted points allow a fresh choice of integer at each stage.')]
});
add('transfer',()=>[
 t('同じ合同式が小さな指数でだけ成立する例','When a small exponent gives an accidental congruence'),
 t('各列で $X=(3/2)^m$、$P=\\lfloor X\\rfloor$、$Q=\\lfloor X^2\\rfloor$ とします。$Q-c$ が $P$ で割り切れる列を探し、その列で床の誤差を残した式までゼロになるか調べます。','In each column take $X=(3/2)^m$, $P=\\lfloor X\\rfloor$, and $Q=\\lfloor X^2\\rfloor$. Look for a column where $P$ divides $Q-c$, then test whether the corrected expression vanishes too.'),
 t('定理の「十分大きな指数」という条件が効く例です。$P=0$ と置くのは、各床をべきと丸め誤差の差に書き換えた後です。小さい指数で残る例外の個数はこの表からは決まりません。','This shows why the theorem needs sufficiently large exponents. Set $P$ to zero only after writing each floor as a power minus its rounding error. A finite search does not determine the full exceptional set.')
],[[[0,4],'余りゼロ','Zero residue'],[[-1,11],'1を足す','Add one'],[[-1,12],'次の指数','Next exponent'],[[1,5],'1を引く','Subtract one']],([c,m])=>{
 const row=j=>{
  const a=3**j,b=2**j,P=Math.floor(a/b),Q=Math.floor(a*a/(b*b)),r=(Q-c)%P,h=Q-c-P*P;
  return {P,Q,r,u:((a%b)**2-a*a%(b*b))/(b*b)-c,h}
 };
 const {P,Q,r,u}=row(m);
 return [label(t('各列を選択　青緑は割り切れる列','Choose a column · green means divisible'))+
 grid(6,cell(F('m'),'axis')+A(5,i=>tap(1,i+4,m===i+4,F(i+4)))+['P','Q','r'].map(k=>cell(F(k),'axis')+A(5,i=>cell(F(row(i+4)[k]),m===i+4?'gold':!row(i+4).r?'sea':''))).join(''),'compact')+
 grid(6,cell(F('m'),'axis')+A(5,i=>tap(1,i+9,m===i+9,F(i+9)))+['P','Q','r'].map(k=>cell(F(k),'axis')+A(5,i=>cell(F(row(i+9)[k]),m===i+9?'gold':!row(i+9).r?'sea':''))).join(''),'compact')+
 note(t('最下行は ','Bottom row: ')+'$r=(Q-c)\\bmod P$')+
 eq('Q-c=P(P+2\\theta)+\\underbrace{\\theta^2-\\theta_2-c}_{D}')+eq('D'+(u?'\\approx '+round(u,6):'=0')),
 choose(0,c,t('差し引く定数','Subtract a constant'),['$-1$','$0$','$1$','$2$'],[-1,0,1,2])+note(t('指数は表の上段で選べます。$\\theta=X-P$、$\\theta_2=X^2-Q$ です。','Choose the exponent in a header row. Here $\\theta=X-P$ and $\\theta_2=X^2-Q$.')),
 r?t('合同式が崩れる','The congruence fails'):t('割り切れても補正項が残る','Divisibility with a surviving correction'),
 '$'+(Q-c)+'='+Math.floor((Q-c)/P)+'\\cdot '+P+'+'+r+'$. '+t('整数の余りと、$P$ を含む項を除いた有理数 $D$ は別に計算しています。$m=11, c=-1$ では余りはゼロでも $D$ は非零です。','The integer remainder and the rational residual $D$ are evaluated separately. At $m=11,c=-1$ the remainder vanishes but $D$ survives.')]
});
})(Figures);

