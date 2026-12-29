(({add,t,M,F,R,A,round,note,eq,label,side,cell,grid,mat,tap,choose,sea,gold,rose,ice,blue,dim,fog,rect,L,dot,curve,fig,at,ring,vec,plot,sum,mul,bits,pop,rank,perms,same})=>{

// A common coordinate convention for real tensors in (R^2)^{⊗d}.
const factor=a=>[Math.cos(a),Math.sin(a)],product=(angles,i)=>mul(angles.map((v,j)=>factor(v)[(i>>j)&1]));
const norm2=a=>sum(a.map(x=>x*x));
const paint=v=>v>0?'sea':v<0?'gold':'mute';
const split=(v,j)=>[0,1].map(b=>v.filter((_,i)=>((i>>j)&1)===b));
const fixed=(v,k=3)=>v.map(r=>r.map(x=>round(x,k)));
add('error',()=>[
 t('近似が収束するとき、二つの項はどこへ行くか','A convergent approximation with two diverging terms'),
 t('3階の実テンソル $T$ は、添字のうち1の個数が一つなら $1$、三つなら $-1$、残りは零です。二つのベクトル $v_\\pm=(1,\\pm h)$ の3重積を引き、$2h$ で割ります。両方の項を重ねたまま方向を近づけ、片方だけを隠してみてください。','The real order-three tensor $T$ has entry $1$ at indices with one bit set and $-1$ at the all-ones index. The rest vanish. Take $v_\\pm=(1,\\pm h)$ and subtract their tensor cubes, dividing by $2h$. Bring the two directions together, then hide one term.'),
 t('極限で残る三つの成分はランク3のテンソルを作ります。論文では、この例の相対誤差の下限 $1/2$ を実2項では達成できず、近づくときは単位ベクトルに付く係数が両方とも発散することを一般の定理から導けます。','The three surviving entries form a rank-three tensor in the limit. The theorem implies that no two real products attain the relative error infimum $1/2$ here. Both coefficients of unit products must diverge along any minimizing sequence.')
],[[[0,0],'方向を離す','Separated'],[[2,0],'ほぼ重ねる','Nearly parallel'],[[2,1],'一項だけ見る','Isolate a term'],[[2,2],'残差を取る','Inspect residual']],([step,mode])=>{
 const h=[.5,.125,.015625][step],theta=Math.atan(h),T=seq(8,i=>[0,1,0,-1][pop(i)]),a=T.map((_,i)=>h**pop(i)/(2*h)),b=a.map((x,i)=>pop(i)%2?x:-x),Y=a.map((v,i)=>v+b[i]),V=[Y,a,T.map((x,i)=>x-Y[i]),b][mode],m=split(V,2);
 const scale=130;
 return [fig(L(42,80,193,80,fog)+ring(42,80,55,fog)+vec(42,80,scale,theta,sea)+vec(42,80,scale,-theta,gold)+at(200,66-100*h,'v_+',sea,19)+at(200,94+100*h,'v_-',gold,19)+at(373,42,R`Y_+=\frac{v_+^{\otimes 3}}{2h}`,sea,20,180)+at(373,118,R`Y_-=-\frac{v_-^{\otimes 3}}{2h}`,gold,20,180),160)+
 label(t('目標の成分','Target entries')+' $T$')+mat(split(T,2),paint)+label(['$Y_++Y_-$','$Y_+$','$T-Y_+-Y_-$','$Y_-$'][mode])+mat(fixed(m,5),paint)+
 note(t('上段と下段は最初の添字で区別。各列は残りの組 $00,01,10,11$。','Rows fix the first bit. Columns run through $00,01,10,11$.')),
 choose(0,step,t('二方向の開き','Directional separation'),['$h=1/2$','$h=1/8$','$h=1/64$'])+choose(1,mode,t('成分を比較','Inspect entries'),[t('和','Sum'),'$Y_+$',t('残差','Residual'),'$Y_-$']),
 mode===1||mode===3?t('左上の大きさは $'+a[0]+'$ です','The top left entry has magnitude $'+a[0]+'$'):t('相対誤差は $'+round(Math.sqrt(norm2(Y.map((x,i)=>x-T[i])))/2,5)+'$','Relative error $'+round(Math.sqrt(norm2(Y.map((x,i)=>x-T[i])))/2,5)+'$'),
 mode===1||mode===3?t('もう一項の左上はちょうど逆符号です。向きが重なるほど、この成分の大きさは増します。二項の和を見ると、この発散は完全に隠れます。','The other term has exactly the opposite leading entry. This entry grows as the directions merge. Summing the terms hides its entire divergence.'):t('左上は相殺し、1が一つだけの成分は正確に一致します。右下だけが $h^2$ で、目標の $-1$ に届きません。方向を完全に重ねると分母も零になります。','The leading terms cancel. All three single-bit entries match exactly. The last entry is $h^2$, leaving a discrepancy from $-1$. At coincidence the denominator vanishes too.')]
});
add('nodes',()=>[
 t('根の間隔を変えて、最も緩い接線を探す','Which root limits the minimum slope?'),
 t('最高次係数が1の多項式に対し、根での傾きの絶対値は、他の全ての根までの距離の積です。対称な根 $\\pm a,\\pm b$ を動かします。5次なら原点も根です。根の二乗和を1に保つので、内側の間隔を広げると外側が狭まります。','A monic polynomial has absolute slope at each root equal to the product of its distances to every other root. Move the symmetric pairs $\\pm a,\\pm b$ with total squared distance from zero fixed at one. Degree five adds a root at zero. Widening the inner gap squeezes the outer ones.'),
 t('最大にしたいのは全ての根での傾きの絶対値の最小値です。図では対称な配置だけを動かします。全ての実根配置を含めた一意性と対称性は論文の主張です。奇数次ではチェビシェフ多項式の極値点を用い、偶数次では別の配置が必要です。','The objective is the smallest absolute slope among the roots. The diagram varies symmetric configurations. The paper proves uniqueness and symmetry among all real-root configurations. Chebyshev extrema work for odd degrees. Even degrees require different nodes.')
],[[[4,0],'4次の等間隔','Equally spaced'],[[4,1],'4次の極値点','Chebyshev'],[[4,2],'4次の最適配置','Quartic optimum'],[[5,2],'5次に移る','Quintic']],([n,mode])=>{
 const r=[1/(n===4?3:2),Math.cos(Math.PI/(n-1)),1/Math.sqrt(n===4?5:2),.82,.22][mode],b=Math.sqrt(.5/(1+r*r)),a=b*r,X=n===4?[-b,-a,a,b]:[-b,-a,0,a,b],slopes=X.map((v,i)=>mul(X.map((u,j)=>i===j?1:v-u))),least=Math.min(...slopes.map(Math.abs)),P=x=>mul(X.map(v=>x-v));
 const x=v=>250+297*v,y=v=>142-(n===4?1280:3000)*v,C=i=>Math.abs(slopes[i])<least+1e-8?gold:blue;
 const field=fig(A(5,i=>L(22,42+50*i,478,42+50*i,fog,1,'2 6'))+L(14,142,486,142)+L(250,12,250,261,fog)+curve(plot(t=>{const u=1.5*t-.75;return[x(u),y(P(u))]},330),sea,3)+X.map((v,i)=>{
 const k=Math.min(.095,(n===4?.075:.03)/Math.abs(slopes[i]));return L(x(v-k),y(-k*slopes[i]),x(v+k),y(k*slopes[i]),C(i),3)+dot(x(v),142,5,C(i))+at(x(v),247,['-b','-a',...(n===5?['0']:[]),'a','b'][i],C(i),19)
 }).join(''),270);
 const optimal=mode===2||n===5&&mode===1;
 return [field+label(t('各根での $|P^{\\prime}|$　金色が最小','Absolute slopes $|P^{\\prime}|$ · minimum in gold'))+grid(n,slopes.map((s,i)=>cell(F(Math.abs(s).toFixed(4)),C(i)===gold?'gold':'blue')).join(''),'compact')+eq(R`a=${round(a,4)},\quad b=${round(b,4)}`),
 choose(0,n,t('次数','Degree'),['$4$','$5$'],[4,5])+choose(1,mode,t('内外の根の比を選ぶ','Place the root pairs'),[t('等間隔','Equal spacing'),t('チェビシェフ極値点','Chebyshev extrema'),t('最適配置','Optimum'),t('外側を狭める','Crowd outer roots'),t('中心に寄せる','Crowd the center')]),
 optimal?t(n===5?'内側の3本が同じ傾きの大きさに':'チェビシェフ配置より内側を少し狭く',n===5?'Three inner slopes tie in magnitude':'Inside the Chebyshev pair'):t('最小の傾きの大きさは $'+round(least,5)+'$','Minimum absolute slope $'+round(least,5)+'$'),
 n===5?t('中心では $a^2b^2$、その両隣では $2a^2(b^2-a^2)$ です。片方だけを急にしても、もう片方が先に最小値を決めます。両者は $b^2=2a^2$ で一致します。','The center gives $a^2b^2$ and its neighbors give $2a^2(b^2-a^2)$. Improving just one can leave the other as the limiting slope. They tie at $b^2=2a^2$.'):t('内側の傾きの大きさは $2a(b^2-a^2)$。中央の距離と外側への距離の積が最大になる比は $a/b=1/\\sqrt5$ です。チェビシェフ極値点の比 $1/2$ とは少し違います。','The inner slope has magnitude $2a(b^2-a^2)$. The competing distances give a maximum at $a/b=1/\\sqrt5$, slightly below the Chebyshev ratio $1/2$.')]
});


const pi=Math.PI;
function wheels(sets){
 const k=sets.length;
 return fig(A(k,i=>{
  const x=500*(i+.5)/k,r=198/k;
  return ring(x,70,r,dim,1.3)+L(x-r,70,x+r,70,fog)+L(x,70-r,x,70+r,fog)+sets[i].map((a,j)=>vec(x,70,r,a,[sea,gold,blue][j])).join('')
 }),145)
}
add('symmetry',()=>[
 t('最小誤差を保ったまま対称性を崩せるか','Rotations that preserve a minimum'),
 t('各円は一つの軸です。緑の単位ベクトル4本のテンソル積から金の4本の積を引き、対称な $T=\\operatorname{Re}(e_0+i e_1)^{\\otimes4}$ を近似します。係数の上限を1とし、論文で求めた最適配置から始めます。初めの2軸を回すと、成分と誤差はどう変わるでしょうか。','Each circle represents one slot. Subtract the product of the four gold unit vectors from that of the four green ones to approximate the symmetric target $T=\\operatorname{Re}(e_0+i e_1)^{\\otimes4}$. Start at a proven minimum with coefficients capped at one. Rotate the first two slots and compare the entries and error.'),
 t('色の違う二つのベクトルの角度差は各軸で一定です。論文では軸ごとの回転角の総和が零となる操作、符号と順序の変更で、2項の最適分解を全て記述します。ここではその一方向を追いました。','The angle between the two colors stays fixed in every slot. Together with signs and permutations, rotations whose angles sum to zero generate all minimizing two-term decompositions in this setting. This slice follows one such motion.')
],[[[0,0],'対称な解','Symmetric'],[[1,0],'逆向きに回転','Opposite rotations'],[[2,0],'同じ向きに回転','Same direction'],[[1,1],'入れ替えの差','Swap difference']],([mode,swap])=>{
 let l=0,h=pi/4;
 for(let i=0;i<50;i++){const x=(l+h)/2;if(Math.sin(x)*Math.cos(x)**3>Math.cos(2*x))h=x;else l=x}
 const a=pi/8-h/2,delta=pi/6,turn=[[0,0],[delta,-delta],[delta,delta],[delta,0]][mode].concat([0,0]),g=turn.map(x=>x+a),b=g.map(x=>x+h);
 const Y=seq(16,i=>product(g,i)-product(b,i)),target=Y.map((_,i)=>[1,0,-1,0,1][pop(i)]),D=Y.map((v,i)=>v-Y[(i&12)|((i&1)<<1)|((i&2)>>1)]),error=norm2(Y.map((v,i)=>v-target[i]));
 return [wheels(g.map((x,i)=>[x,b[i]]))+label(t('左から第1〜4軸、各軸で二色を一緒に回転','Slots 1–4 from left to right · rotate both colors together'))+
 eq(swap?'Y-\\sigma_{12}Y':'Y')+mat(fixed(seq(4,i=>(swap?D:Y).slice(i*4,i*4+4))),paint)+
 note(t('行は後半2軸、列は前半2軸。緑は正、金は負です。','Rows index the last two slots, columns the first two. Green is positive and gold negative.'))+
 eq(R`\|T-Y\|_F^2\approx ${round(error,5)}`),
 choose(0,mode,t('回転の組','Rotate by'),['$(0,0)$','$(30^\\circ,-30^\\circ)$','$(30^\\circ,30^\\circ)$','$(30^\\circ,0)$'])+
 choose(1,swap,t('表示するテンソル','Inspect'),[t('近似','Approximation'),t('第1・2軸を交換したときの差','Change under a swap')]),
 mode===1?t('対称性は消え、誤差は同じ','The swap changes entries at the same error'):mode?t('二つの積の間隔は同じでも誤差が増える','Same separation, larger error'):t('軸を交換しても全成分が一致','Swapping slots preserves every entry'),
 t('各積と目標の内積は、4本の角度の和の余弦です。回転を逆向きにすればその和は保たれます。積どうしの内積も変わらないので、二乗誤差の全ての項が残ります。','The inner product of a product term with the target is the cosine of the sum of its four angles. Opposite rotations preserve that sum. Since the mutual inner product is fixed too, every term in the squared error stays the same.')]
});
add('breaking',()=>[
 t('18軸のうち1軸だけで三つの方向を開く','Spread three directions in just one of 18 slots'),
 t('目標は $T=\\operatorname{Re}(e_0+i e_1)^{\\otimes18}$。係数が全て1の三つの単位積を足して $Y$ を作ります。各色が一つの積で、左の円は第1軸、中央は残る17軸の各々、右は各色の角度の総和です。第1軸で3方向を等分し、残りの軸で回転を補ってください。','Approximate $T=\\operatorname{Re}(e_0+i e_1)^{\\otimes18}$ by the sum $Y$ of three unit products with coefficient one. A color represents one term. The circles show the first slot, each of the other 17, and the total angle of each term. Spread the directions in the first slot, then compensate in the other slots.'),
 t('比較したのは三つの候補です。全ての対称な候補に対する厳密な差は論文で証明します。次数が18以上、規格化した係数上限が $0<A\\le13/10$ のとき、最適な和そのものが置換対称性を持ちません。','These are three candidates. Ruling out all symmetric competitors requires the proof in the paper. For orders at least 18 and normalized cap $0<A\\le13/10$, even the optimal sum itself cannot be invariant under all permutations.')
],[[[0],'各軸で同じ','Symmetric'],[[1],'1軸だけ開く','Spread one slot'],[[2],'17軸で補う','Compensate']],([m])=>{
 const a=[pi/9,2*pi/3,2*pi/3][m],b=[pi/9,0,-2*pi/51][m],angles=x=>[0,x,-x],v=angles(a),w=angles(b),s=angles(a+17*b);
 const G=v.map((x,i)=>v.map((y,j)=>Math.cos(x-y)*Math.cos(w[i]-w[j])**17)),overlap=sum(s.map(Math.cos)),gain=2*overlap-sum(G.flat());
 return [wheels([v,w,s])+grid(3,[t('第1軸','First slot'),t('第2〜18軸','Slots 2–18'),t('角度の和','Total phase')].map(x=>cell(x,'axis')).join(''))+
 label(t('三つの積の内積行列　負の成分は金色','Gram matrix of the three products · negative entries in gold'))+
 mat(fixed(G),paint)+eq(R`\langle T,Y\rangle=${round(overlap)},\quad\|Y\|^2=${round(sum(G.flat()))}`)+
 note(t('右の円で方向が重なると色も重なります。','Coincident directions overlap in the right circle.')),
 choose(0,m,t('第1軸と残りの各軸での開き','Spread in first and remaining slots'),['$20^\\circ,20^\\circ$','$120^\\circ,0^\\circ$','$120^\\circ,-120^\\circ/17$']),
 t('零近似からの二乗誤差の減少量','Squared error saved over zero')+' $'+round(gain,4)+'$',
 [t('各色の回転は18回で整数周になり、目標との内積は最大です。ただし積どうしの内積が正で、和のノルムが大きくなります。','Every phase completes a whole number of turns, maximizing overlap with the target. Positive cross terms increase the norm of the sum.'),t('三つの積は完全に相殺しました。その代わり目標との内積も失われます。第1軸の開きは保ったまま、残りの17軸に逆回転を分けてみてください。','The products now cancel exactly. All overlap with the target vanishes too. Keep that spread and distribute the reverse rotation among the 17 remaining slots.'),t('目標との内積は3に戻り、積どうしの内積は負のままです。誤差を小さくする二つの条件を別の軸で両立させました。','Overlap returns to three while the cross terms stay negative. Different slots satisfy the two competing demands on the approximation.')][m]]
});
add('joint',()=>[
 t('各行列を別々に近似すると、同じテンソルに戻せるか','Can three separate matrix fits be folded into one tensor?'),
 t('三つの2値添字 $A,B,C$ のうち一つだけが1のとき値が1となるテンソルを考えます。行をどの添字にするかで3枚の行列になります。まず1枚をランク1に近似し、その成分を残りの2枚にも反映します。次に全ての制約を満たす積と比べてください。','Start with the binary tensor equal to one exactly when one of $A,B,C$ is set. Choosing the row index gives three matrix views of its entries. Fit one matrix by rank one and carry the entries over to the other two. Then compare a single product meeting all constraints.'),
 t('図は規格化前の3階の例です。論文の対象は単位テンソルで、各切り方に個別の低ランク近似があるとき、全制約を満たす一つのテンソルまでの距離を評価します。ここでの積はそのような候補の一つです。','The example uses an unnormalized order-three tensor. The theorem bounds the distance from a unit tensor to one simultaneous approximant given good individual matrix fits. The product here is one feasible choice.')
],[[[3],'元の配列','Original'],[[0],'最初の行列','Fit A'],[[1],'別の行列','Fit B'],[[4],'共通の積','One product']],([mode])=>{
 const T=seq(8,i=>+(pop(i)===1)),Y=T.map((v,i)=>mode===3?v:mode===4?2/Math.sqrt(3)*Math.sqrt(2/3)**(3-pop(i))*Math.sqrt(1/3)**pop(i):i===1<<mode?0:v);
 const matrices=seq(3,i=>split(Y,i)),ranks=matrices.map(a=>rank(a));
 return [A(3,j=>{const name='ABC'[j];return label('$'+name+'\\mid '+('ABC'.replace(name,''))+'\\quad\\operatorname{rank}='+ranks[j]+'$')+
 mat(fixed(matrices[j]),(v,i,k)=>mode<3&&v!==split(T,j)[i][k]?'rose':v?'sea':'mute')})+note(t('赤色は取り除いた同じ1成分。列順は $00,01,10,11$。','Red tracks the same deleted entry in all three views. Columns run $00,01,10,11$.')),
 choose(0,mode,t('どの制約を課すか','Impose a rank-one constraint'),[t('元の配列','Original'),'$A\\mid BC$','$B\\mid AC$','$C\\mid AB$',t('全て同時','All three')],[3,0,1,2,4]),
 t('ランク1の行列は '+ranks.filter(x=>x===1).length+' 枚','Rank-one views out of three · '+ranks.filter(x=>x===1).length)+'　$\\|T-Y\\|_F^2='+['1','1','1','0','5/3'][mode]+'$',
 mode===3?t('どの行列も2行が直交し、長さは $\\sqrt2$ と1です。短い方の行を消せばその行列にとって最良のランク1近似になります。','In every matrix the rows are orthogonal with lengths $\\sqrt2$ and one. Dropping the shorter row gives the best rank-one fit for that view.'):mode===4?t('$u=(\\sqrt{2/3},\\sqrt{1/3})$ とし、$2u^{\\otimes3}/\\sqrt3$ で近似しました。一部を零にする代わりに、元が零の成分にも誤差を分散させています。','Take $u=(\\sqrt{2/3},\\sqrt{1/3})$ and use $2u^{\\otimes3}/\\sqrt3$. The price of satisfying all three constraints is visible in entries that were originally zero.'):t('消した成分は、他の2枚では長い行の一部です。どちらにも別の列に1が二つ残るので、ランクは2のままです。','The deleted entry belonged to the longer row in each of the other matrices. Each still has ones in different rows and columns, so both ranks remain two.')]
});

})(Figures);

