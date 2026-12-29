// Paired Japanese and English paragraphs. A leading = sets a display equation.
Proofs.add('error','ff1264ad5fbb6cb88645344b943f5ffb5937d4d4',{"error": "paper/approximation.tex"},String.raw`
一つの積を消す直交縮約で生じる Pascal の漸化式を、回転した基底の重み層でちょうど実現する。境界でのみ等号が成り立つ理由も同じ縮約から読める。
An orthogonal contraction that kills one product yields Pascal’s recurrence. Weight layers in a rotated basis realize it exactly, and the same contraction detects when equality requires passage to the closure.

247 振幅を保存する二分割 / Splitting without losing amplitude
一項の第一因子に沿う単位ベクトル $u$ を取る。$u,u^\perp$ による縮約で目標の次数は一つ下がり、振幅の絶対値は変わらない。近似側に残る項はそれぞれ高々 $k,k-1$ 個で、誤差の二乗は直交加法的である。振幅一での最小二乗誤差の下限を $B$ とすれば
Take a unit vector $u$ along the first factor of a summand. Contracting along $u,u^\perp$ lowers the target order by one without changing the amplitude modulus. The two approximants retain at most $k$ and $k-1$ terms. Orthogonal additivity gives the unit-amplitude infimum $B$ the bound
=B_{d,k}\ge B_{d-1,k}+B_{d-1,k-1}||\ge\sum_{j=k}^{d-1}\binom{d-1}{j}.

278 一つだけ余る係数を消す / Cancelling the unpaired coefficient
各軸に回転枠 $(u_i,w_i)$ を置く。$\bigotimes_i(u_i+tw_i)$ の次数 $k-1$ までの係数の線形結合は、合流する $k$ 点での補間の極限である。重み $k$ 未満をこれで再現する。残りを第一軸で対にすると各対の二乗和は $|c|^2$。対から外れる重み $k$ の係数だけを全位相の選択で零にすれば下界に一致する。
Use rotated frames $(u_i,w_i)$. Any linear combination of the coefficients through degree $k-1$ in $\bigotimes_i(u_i+tw_i)$ is a limit of interpolation at $k$ coalescing points. Match all weights below $k$ this way. Pair the discarded entries along the first slot. Each complete pair contributes $|c|^2$, and a choice of total phase kills the sole unpaired coefficient at weight $k$.

367 等号が有限和を排除する / Equality rules out a finite sum
$k\ge2$ では漸化式により $d=k+1$ だけを調べればよい。等号ならどの項の第一因子 $x$ についても誤差 $E$ は $C_xE=0$ を満たす。従って誤差の非零列 $h$ は近似の全項を消す。ところが $h$ による目標の縮約の二乗ノルムは $2^{d-2}\|h\|^2|c|^2$ で、誤差全体から許される $\|h\|^2|c|^2$ を超える。
For $k\ge2$ the recurrence reduces strictness to $d=k+1$. Equality forces $C_xE=0$ for the error and every first factor $x$. A nonzero error column $h$ therefore kills the entire approximant. Yet the target contracted by $h$ has squared norm $2^{d-2}\|h\|^2|c|^2$, exceeding the available $\|h\|^2|c|^2$.
`);

Proofs.add('nodes','ff1264ad5fbb6cb88645344b943f5ffb5937d4d4',{"nodes": "paper/nodes.tex"},String.raw`
端点の制約には余裕がある。そこで両端で消え、内点では正になる乗数を作る。偶数個の節点で必要な Jacobi パラメータは、両端の条件を一つの積分にまとめると現れる。
The endpoint constraints have slack. Seek multipliers vanishing at both ends and positive inside. For an even number of nodes the two endpoint conditions collapse to an integral that selects the Jacobi parameter.

220 導関数の制約に対する双対証明 / A dual certificate for derivative bounds
$D_i=\prod_{j\ne i}(x_i-x_j)$ とする。平行移動と斉次性により、降順の節点で $|D_i|\ge1$ のもと二乗和を最小化すればよい。対数の凹性と目的関数の狭義凸性から、非負の乗数が次式を満たせば唯一の最小点を得る。
Write $D_i=\prod_{j\ne i}(x_i-x_j)$. Translation and homogeneity reduce the problem to minimizing the squared norm on decreasing nodes with $|D_i|\ge1$. Concavity of the log gaps and strict convexity of the objective give a unique minimum whenever nonnegative multipliers satisfy
=\mu_i\log|D_i|=0,\qquad\sum_{j\ne i}\frac{\mu_i+\mu_j}{x_i-x_j}=\rho x_i,\quad\rho>0.

294 偶奇性が現れる箇所 / Where parity enters
$n=k-1$ と置く。Chebyshev 極値 $x_i=\cos(i\pi/n)$ では内点の導関数の絶対値が揃う。$n>2$ が偶数なら $\mu_i=1-x_i^2-2(1-(-1)^i)/n^2$ が両端で消え、補間多項式を微分すると停留条件が従う。奇数の $n$ では左端の乗数が消えない。小次数は直接求める。
Set $n=k-1$. At the Chebyshev extrema $x_i=\cos(i\pi/n)$ the interior derivative magnitudes agree. For even $n>2$, $\mu_i=1-x_i^2-2(1-(-1)^i)/n^2$ vanishes at both endpoints. Differentiating an interpolant verifies stationarity. For odd $n$ the left endpoint fails. The smallest degrees are computed directly.

390 反射した二因子と積分条件 / Reflected factors and a balance integral
$n=2m+1$ とし、Jacobi 多項式 $P_m^{(-a,a)}$ をモニックに正規化したものを $f_a$ とする。反射した二因子の Wronskian が内点の導関数の絶対値を揃える。そこで
For $n=2m+1$ use the monic normalization $f_a$ of $P_m^{(-a,a)}$. The Wronskian of the reflected factors equalizes the interior derivative magnitudes. Set
=H(x)=(x^2-1)(-1)^m f_a(x)f_a(-x),\qquad I(x)=\int_x^1H(t)\,dt.
Chebyshev 展開による比較で $I(-1)=0$ となる $0<a<1/2$ がただ一つあり、極値点での $I$ の交代符号から $H$ の根が分離する。
Comparison in the Chebyshev expansion gives a unique $0<a<1/2$ with $I(-1)=0$. Alternating signs of $I$ at the Chebyshev extrema separate the roots of $H$.

630 原始関数が乗数を与える / The primitive supplies the multipliers
根で $\mu_i=(n+2)I(x_i)/H'(x_i)$ と置く。両端で零、内点では分子と分母の符号が一致する。$B=xH+(n+2)I$ は次数が $n$ 以下に落ち、$B'(x_i)/H'(x_i)=x_i$ が補間によって上の停留条件を与える。最後に内点で制約が等号になるよう拡大縮小する。
At the roots put $\mu_i=(n+2)I(x_i)/H'(x_i)$. Both endpoint values vanish and the signs agree in the interior. The degree of $B=xH+(n+2)I$ drops to at most $n$. Interpolation converts $B'(x_i)/H'(x_i)=x_i$ into stationarity. Rescale to make the interior constraints tight.
`);

Proofs.add('symmetry','ff1264ad5fbb6cb88645344b943f5ffb5937d4d4',{"symmetry": "paper/symmetry.tex"},String.raw`
上限のもとでの対称性と、上限を外した後の分解の一意性は別々の議論を要する。前者の鍵は低次モーメントを保存した平均化、後者の鍵は直交縮約に使える軸の数にある。
Symmetry under a cap and identifiability after removing it require different arguments. The first turns on averaging while preserving low moments, the second on how many slots are available for perpendicular tests.

426 二項なら位相差だけを残せる / Reducing two terms to a single phase
符号を係数に移して二項の差を考える。相対位相の積を $Z$ とすると、目標との最大相関は係数と $\operatorname{Re}Z$ で決まる。各角度を $\theta=|\arg Z|/d$ に揃えると、余弦の対数の凹性によって積どうしの内積は増大し得るだけで、差のノルムは増えない。共通回転で最大相関を実現すれば、任意の上限で対称冪が最適値に達する。
Absorb signs and write a difference of products. If $Z$ is the product of the relative phases, the maximal target correlation depends only on the coefficients and $\operatorname{Re}Z$. Replacing every angle by $\theta=|\arg Z|/d$ can only increase the product overlap by log-concavity of cosine. The difference norm cannot increase, and a common rotation attains the maximal correlation. This works at every cap.

1073 漸近的な一致から厳密な一致へ / From asymptotic to exact alignment
一般の $k$ では $t=A^{-1/(k-1)}$ で傾きを拡大表示する。混合モーメントの極限から各軸に共通の相異なる節点と逆 Vandermonde 重みを得る。有限の $A$ で単純に平均すると係数上限を破り得るため、平均節点をわずかに拡大し、次数 $k-1$ までの平均モーメントを補間で復元する。
For general $k$ measure slopes in units of $t=A^{-1/(k-1)}$. Limiting mixed moments recover common distinct nodes and inverse Vandermonde weights. At finite $A$, direct averaging may violate the cap. Dilate the averaged nodes slightly and interpolate to restore the mean moments through degree $k-1$.
=\delta_{\rm new}-\delta_{\rm old}\le -w^2+O(tw^2).
ここで $w^2$ は平均化で除かれる分散である。高次層の損失がそれより小さいため、十分大きな上限で最適なら $w=0$。回転を除き全軸の傾きが一致する。
Here $w^2$ is the variance removed by averaging. The higher layers cost less than this gain, so optimality at sufficiently large caps forces $w=0$. All slopes agree up to rotations.

1596 一意性の境界 / The identifiability threshold
競合する $k$ 項を一軸ずつ使って消し、さらに元の一項を除く $k-1$ 項も消す。$d\ge2k-1$ ならこれが可能で、残した項も消えるには競合側のどれかと因子直線が一致する必要がある。割当てを変えると全軸に共通の置換が決まり、最後に係数を回収できる。
Kill each competing term in its own slot and kill all but one original term in another $k-1$ slots. For $d\ge2k-1$ this is possible. The survivor must vanish too, forcing a matching factor line on the competing side. Varying the assignment forces a single permutation across slots, after which the coefficients follow.

1640 二組の節点による非一意性 / Nonuniqueness from two node sets
逆に $d\le2k-2$ では元の節点 $x_j$ と重み $\beta_j$ に対し、$\beta_jD_j(x)\prod_h(x_j-\xi_h)=\tau$ を解く。$\xi=x$ でのヤコビ行列は可逆な対角行列で、微小な非零 $\tau$ に対して別の節点列を得る。両列を合わせた $2k$ 点の補間で最高次係数が消えるため、次数 $d$ までの全モーメントを別の重みで再現できる。
For $d\le2k-2$ solve $\beta_jD_j(x)\prod_h(x_j-\xi_h)=\tau$ for a second list of nodes. At $\xi=x$ the Jacobian is diagonal and invertible. Small nonzero $\tau$ gives a disjoint list. The top coefficient in interpolation on the combined $2k$ nodes vanishes through degree $d$, giving alternative weights with all the same moments.
`);

Proofs.add('breaking','ff1264ad5fbb6cb88645344b943f5ffb5937d4d4',{"breaking": "paper/breaking.tex"},String.raw`
三項の和を小さくしながら各項と目標の相関を保つには、一軸にだけ大きな角を置くとよい。この構成に対抗できないことを、対称な出力の分解そのものにまで遡って示す。
Concentrating a large angle in one slot keeps each product maximally correlated with the target while shrinking the sum. To rule out symmetric outputs one must also examine their nonsymmetric decompositions.

272 一軸に角度を集中させる / Concentrating the angle in one slot
位相と振幅を正規化し、$n=d-1$、$u(x)=(\cos x,\sin x)$ とする。$P(x)$ の角度の和は零なので、三項 $P(0),P(x),P(-x)$ はすべて目標と相関一を持つ。
Normalize phase and amplitude. Write $n=d-1$ and $u(x)=(\cos x,\sin x)$. Since the angles in $P(x)$ sum to zero, each of $P(0),P(x),P(-x)$ has correlation one with the target.
=P(x)=u(x)\otimes u(-x/n)^{\otimes n}.
$x=3\pi/4$ では後二項が直交する。和の二乗ノルムは $3-2\sqrt2\cos^n(x/n)$ となり、$d\ge18$ で正規化コストの上界 $0.599$ を厳密に下回る。
At $x=3\pi/4$ the last two terms are orthogonal. The squared norm of the sum is $3-2\sqrt2\cos^n(x/n)$, giving normalized cost strictly below $0.599$ for $d\ge18$.

335 三つの対称冪の下界 / A lower bound for three powers
係数の絶対値を一に揃えた三冪の二乗ノルムを最小化する。内点では二つの角とその和に対して $\sin x\cos^{d-1}x$ が同じ値を取る。この関数の単峰性から二角は等しく、一変数の最小値 $m_d$ に帰着する。境界も比較し、次数の単調性と $d=18$ での根の隔離から $m_d>0.60915$ を得る。
Minimize the squared norm of three powers with unit coefficient magnitudes. At an interior critical point $\sin x\cos^{d-1}x$ agrees at the two angles and their sum. Unimodality forces equal angles, reducing the bound to a one-variable minimum $m_d$. Boundary comparison, monotonicity in degree and root isolation at $d=18$ give $m_d>0.60915$.
係数を短くした総量は相関の損失以下なので、$As\le1$ のもと平方完成できる。$s=10/13$ とすれば
The total shortening of the coefficients is bounded by lost correlation. Completing the square for $As\le1$ and taking $s=10/13$ gives
=e_d^{\rm sym}(A)\ge2s\sqrt{m_d}-s^2>0.609.

419 出力だけが対称な場合を除く / Excluding symmetry of the sum itself
どの二項も四軸以上で直線が異なれば、任意の二軸を残し他の二項を直交縮約で消せる。出力の対称性から残った二因子は平行となり、全項が対称冪になる。逆にある二項が三軸を除き一致すれば、共通直線に垂直な縮約で第三項を分離できる。共通因子を持つ対称テンソルは一冪なので、残る場合は高々二冪に帰着し、相関の評価からコストは $2s-s^2$ 以上になる。両方が構成例に負ける。
If each pair differs in at least four slots, reserve any two slots and eliminate both rivals by perpendicular contractions elsewhere. Symmetry forces the two surviving factors to be parallel, so every term is a power. Otherwise two terms agree outside at most three slots. A perpendicular to a common line isolates the third when possible. A symmetric tensor with a common factor in one slot is a power, reducing the remaining case to at most two powers. Correlation then bounds cost below by $2s-s^2$. Both cases exceed the witness.
`);

Proofs.add('joint','f176d22e891fd5780c7e74f8e1c880db96df3aee',{"joint": "paper/main.tex"},String.raw`
切断ごとに異なる近似を、一つの多項式系の近似解に集約する。次数が増えても未知数を増やさずに済む理由は、同じ行列代数の生成元を互いに素な軸集合で何度も読み出せることにある。
The separate cut approximations become an approximate solution to one polynomial system. Its size stays fixed as the order grows because the same matrix generators can be read repeatedly on disjoint sets of sites.

132 冪評価の失敗を列に移す / Turning failure of a power law into a sequence
一様な指数が存在しないと仮定する。$\rho\to0$ に沿って $d\rho\le1$、最悪切断の誤差は $\rho$ の任意の冪より小さいが、共通近似の二乗誤差は $\rho$ より大きい列を選べる。固定個の多項式なら、変数が逆冪程度の増大に収まる限り、半代数的距離評価でこの微小な剰余を微小な変位で零にできる。
If no uniform exponent works, take $\rho\to0$ with $d\rho\le1$, cut errors smaller than every power of $\rho$, yet squared joint distance greater than $\rho$. For a fixed polynomial system and variables of at most inverse-power growth, a semialgebraic distance bound converts such residuals to exact zeros by changes smaller than every power.

219 繰り返し現れる生成元 / Repeated generators
安定な階数 $r\le n$ の切断から各軸のスライスを $r$ 次行列で表す。行列を列に並べ、互いに素な台に十分多数の大きな小行列式が取れなければ、極大族の台を例外軸に移し次数を一つ下げる。停止時には各族で同じ空間を余因子展開により補間できる。別の族で片方を置き換えると、異なる軸間の可換性が生成元間にも移る。
Represent slices by matrices on a stable cut of rank $r\le n$. Vectorize them. If too few large minors have disjoint supports, move a maximal family’s supports to the exceptional sites and decrease the minor size. At termination cofactor interpolation recovers the same span on each family. Replacing one generator by its expression on another family transfers cross-site commutation to the generators.

275 長い積で誤差を増幅させない / Controlling long products
同時一般化固有空間ごとにスカラー部分を正規化する。狭義上三角部分を $r$ 個以上選ぶ積は消えるので、残る項数は $d$ の多項式で抑えられる。従って生成元を修正しても、長い積の Frobenius ノルムでの変化は依然として任意の冪より小さい。
Normalize the scalar part on each joint generalized eigenspace. Products with at least $r$ strictly upper triangular factors vanish. Only polynomially many choices in $d$ remain, so correcting the generators perturbs even the long products by less than every power in Frobenius norm.

351 全切断を有限個の小行列式で修復する / Repairing every cut with finitely many minors
可換性だけでは切断階数は従わない。両側から長さ $r^2$ 以下の語 $w,v$ を読み、残余の可逆な縮約を $C^\natural$ に吸収する。例外部分の各切断 $S$ について
Commutation alone does not control cut rank. Read words $w,v$ of length at most $r^2$ on opposite sides and absorb an invertible residual contraction into $C^\natural$. For each cut $S$ of the bounded core form
=K_S[(x_S,w),(x_{\bar S},v)]||=C^\natural(e,:)T_wT_vL(p,:)^{\mathsf T}.
これらの $r+1$ 次小行列式と代数関係を同時に零にする。任意の長い語は短い語の線形結合なので、再構成した一つのテンソルの全切断がこの階数制約を継承し、反例列に矛盾する。
Repair all minors of size $r+1$ together with the algebra relations. Every longer word lies in the span of the short words. Hence all cuts of a single reconstructed tensor inherit the rank bound, contradicting the sequence.
`);
