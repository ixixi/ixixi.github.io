// Paired Japanese and English paragraphs. Heading format: key[:premises] [source:]line JA / EN. Use = for a display.
Proofs.add('error','ff1264ad5fbb6cb88645344b943f5ffb5937d4d4',{"error": "paper/approximation.tex"},String.raw`
一つの積を消す直交縮約で生じる Pascal の漸化式を、回転した基底の重み層でちょうど実現する。境界でのみ等号が成り立つ理由も同じ縮約から読める。
An orthogonal contraction that kills one product yields Pascal’s recurrence. Weight layers in a rotated basis realize it exactly, and the same contraction detects when equality requires passage to the closure.

1 247 振幅を保存する二分割 / Splitting without losing amplitude
一項の第一因子に沿う単位ベクトル $u$ を取る。$u,u^\perp$ による縮約で目標の次数は一つ下がり、振幅の絶対値は変わらない。近似側に残る項はそれぞれ高々 $k,k-1$ 個で、誤差の二乗は直交加法的である。振幅一での最小二乗誤差の下限を $B$ とすれば
Take a unit vector $u$ along the first factor of a summand. Contracting along $u,u^\perp$ lowers the target order by one without changing the amplitude modulus. The two approximants retain at most $k$ and $k-1$ terms. Orthogonal additivity gives the unit-amplitude infimum $B$ the bound
=B_{d,k}\ge B_{d-1,k}+B_{d-1,k-1}||\ge\sum_{j=k}^{d-1}\binom{d-1}{j}.

4 278 合流極限で低次層を同時に実現する / Realize the low layers by coalescence
積曲線 $P(t)=\bigotimes_i(u_i+tw_i)$ の $j$ 次係数には、$w_i$ をちょうど $j$ 個含む基底語がすべて同じ係数で現れる。異なる $k$ 点 $\varepsilon s_i$ での評価に逆 Vandermonde 行列を掛け、$j$ 行目を $\varepsilon^{-j}$ 倍する。次数 $k$ 以上の項には正の冪だけが残る。
The coefficient of degree $j$ in $P(t)=\bigotimes_i(u_i+tw_i)$ collects all basis words with exactly $j$ occurrences of $w_i$. Apply inverse Vandermonde interpolation at $k$ distinct scaled points $\varepsilon s_i$, dividing row $j$ by $\varepsilon^j$. Terms of degree at least $k$ retain only positive powers of $\varepsilon$.
同じ $k$ 個の積の係数を選び直すだけで、低次層の任意の線形結合に収束できる。
Reweighting the same $k$ products therefore approximates any linear combination of the lower layers.

2:4 278 一つだけ余る係数を消す / Cancelling the unpaired coefficient
各軸に回転枠 $(u_i,w_i)$ を置く。$\bigotimes_i(u_i+tw_i)$ の次数 $k-1$ までの係数の線形結合は、合流する $k$ 点での補間の極限である。重み $k$ 未満をこれで再現する。残りを第一軸で対にすると各対の二乗和は $|c|^2$。対から外れる重み $k$ の係数だけを全位相の選択で零にすれば下界に一致する。
Use rotated frames $(u_i,w_i)$. Any linear combination of the coefficients through degree $k-1$ in $\bigotimes_i(u_i+tw_i)$ is a limit of interpolation at $k$ coalescing points. Match all weights below $k$ this way. Pair the discarded entries along the first slot. Each complete pair contributes $|c|^2$, and a choice of total phase kills the sole unpaired coefficient at weight $k$.

5:1,2 318 二つの評価が一致する誤差 / Match the two bounds and normalize
第一軸を除いた語のうち重み $j\ge k$ のものはすべて完全な対を作り、各対の寄与が $|c|^2$。直交縮約の下界と一致する。目標の二乗ノルム $2^{d-1}|c|^2$ で割れば
Each word of weight $j\ge k$ on the last $d-1$ sites gives a complete pair contributing $|c|^2$. This attains the orthogonal lower bound in the closure. Divide by the target squared norm $2^{d-1}|c|^2$ to obtain
=\frac{1}{2^{d-1}}\sum_{j=k}^{d-1}\binom{d-1}j.
有限の積和でこの値を取れるかを調べるには、下界の各縮約でいつ等号が起きるかを追う必要がある。
Attainment by a finite sum now requires equality at every contraction used for the lower bound.

3:5 367 等号が有限和を排除する / Equality rules out a finite sum
$k\ge2$ では漸化式により $d=k+1$ だけを調べればよい。等号ならどの項の第一因子 $x$ についても誤差 $E$ は $C_xE=0$ を満たす。従って誤差の非零列 $h$ は近似の全項を消す。ところが $h$ による目標の縮約の二乗ノルムは $2^{d-2}\|h\|^2|c|^2$ で、誤差全体から許される $\|h\|^2|c|^2$ を超える。
For $k\ge2$ the recurrence reduces strictness to $d=k+1$. Equality forces $C_xE=0$ for the error and every first factor $x$. A nonzero error column $h$ therefore kills the entire approximant. Yet the target contracted by $h$ has squared norm $2^{d-2}\|h\|^2|c|^2$, exceeding the available $\|h\|^2|c|^2$.

6:5 416 残差が各軸で直線を選ぶ / A line determined by the residual
残差を1軸で縮約した二乗ノルムは二次形式である。等号条件がその核に極限因子を入れ、残差は非零なので核は一次元になる。重みが $k$ 以上の語では、異なる軸を各項に割り当てて一つずつ消去できる。従って極限は選ばれた座標での打ち切りに限られる。
The squared norm of a one-slot contraction of the residual is a quadratic form. Equality puts the limiting factors in its kernel, a line since the residual is nonzero. For a word of weight at least $k$, assign a different slot to annihilate each term before passing to the limit. Only the truncation in the selected frame remains.

7:6 416 最良近似の全体を数える / The locus of nearest tensors
各軸の単位方向を複素数で書き、二乗して符号の曖昧さを消す。等号の位相条件は二乗した方向の積を一つ指定する。最初の $d-1$ 個を選べば最後が決まる。対称性があれば直線の一意性から全方向が等しく、積の条件は一つの $d$ 乗方程式になる。
Square each complex unit direction to remove its sign ambiguity. The phase condition fixes the product of these squares. Choose the first $d-1$ freely and the last is forced. For a symmetric tensor uniqueness makes all lines coincide, leaving a single equation of degree $d$ on the circle.

8:3 690 一項だけ残して係数を下から抑える / Isolating each coefficient
誤差の超過を振幅の二乗で割った量を $\delta$ とする。各軸の二次形式から、任意の二項の方向の正弦は $O(\sqrt\delta)$ となる。調べたい一項を除く $k-1$ 項を別々の軸で消すと、その一項もこの小因子を $k-1$ 回受ける。一方、目標の縮約は振幅を保つので係数は少なくとも $\delta^{-(k-1)/2}$ のオーダーで増える。
Let $\delta$ be excess squared error divided by squared amplitude. The slot quadratic forms bound each pairwise sine by $O(\sqrt\delta)$. Kill the other $k-1$ terms in different slots. The term under inspection picks up this small factor $k-1$ times, whereas the contracted target retains its amplitude. Its coefficient must grow at least on the scale $\delta^{-(k-1)/2}$.
`,{
  "1":["一項を消す直交縮約とその補縮約で振幅は保たれ、二乗誤差の下限はパスカル型の不等式を満たす。","Two orthogonal contractions preserve amplitude and one kills a summand, so the squared error obeys a Pascal lower bound.",[["lower","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/RealTail.lean#L98"],["error_split","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/RealTail.lean#L91"]]],
  "4":["積曲線の次数 $k$ 未満の係数の任意の線形結合は、同じ $k$ 点を合流させた評価和の極限になる。","Every combination of the first $k$ coefficients of the product curve is a limit of weighted evaluations at the same $k$ coalescing nodes.",[["border_trunc","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/RealTruncation.lean#L218"]]],
  "2":["総位相を選んで重み $k$ の対を持たない成分を消すと、低次層への切り詰めで下界に達する。","A phase choice kills the unpaired entries of weight $k$, so truncation to the lower layers realizes the bound in the limit.",[["exists_phase","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/RealOptimal.lean#L31"],["best_closure","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/RealOptimal.lean#L46"]]],
  "5":["相対二乗誤差の下限は、成功確率 $1/2$ の $d-1$ 回の試行で $k$ 回以上成功する確率に等しい。","The infimum of relative squared error is the probability of at least $k$ successes in $d-1$ fair Bernoulli trials.",[["optimal_minimum","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/RealOptimal.lean#L56"],["optimal_glb","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/RealOptimal.lean#L83"]]],
  "3":["振幅が非零で $2\\le k<d$ なら、有限の係数を持つ $k$ 項の和は誤差の下限を達成しない。","For nonzero amplitude and $2\\le k<d$, no sum of $k$ products with finite coefficients attains the infimum.",[["strict_lower","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/RealTail.lean#L151"],["optimal_attained_iff","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/RealOptimal.lean#L94"]]],
  "6":["最良な border rank 近似では、各軸の極限方向が符号を除いて決まる。","A nearest border-rank approximant determines one limiting line in every slot.",[["unique_line","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/RealLines.lean#L75"],["trunc_eq_iff","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/RealMinimizers.lean#L115"]]],
  "7":["$1\\le k<d$ で最良な実数体上の border rank 近似は $(S^1)^{d-1}$ をなし、そのうち対称なものはちょうど $d$ 個である。","For $1\\le k<d$ the nearest real border-rank approximants form a $(d-1)$-torus with exactly $d$ symmetric points.",[["torus","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/RealTorus.lean#L209"],["symmetric_nearest_card","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/RealTorus.lean#L176"]]],
  "8":["$2\\le k<d$ の最小化列では、単位因子に正規化した全係数の絶対値が発散する。","For $2\\le k<d$ every coefficient magnitude diverges in every minimizing sequence with unit factors.",[["individual_weight_lower","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/GapWeights.lean#L241"],["all_weights_escape","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/GapWeights.lean#L263"]]]
});
Proofs.highlight('error',[
  ["7","最良な極限の幾何","Geometry of the nearest limits","$1\\le k<d$ で実数体上の border rank $k$ 以下の集合への最近点全体は $(d-1)$ 次元トーラスと同相です。この中に対称なテンソルはちょうど $d$ 個あります。","For $1\\le k<d$, all nearest tensors of real border rank at most $k$ form a space homeomorphic to a $(d-1)$-torus. Exactly $d$ points in it are symmetric tensors."],
  ["8","どの係数も発散する","Every coefficient diverges","$2\\le k<d$ で各因子を単位長とすると、最小化列では最も小さい係数の絶対値さえ無限大に向かいます。","For $2\\le k<d$ normalize the factors to unit length. Along every minimizing sequence even the smallest coefficient magnitude tends to infinity."]
]);

Proofs.add('nodes','ff1264ad5fbb6cb88645344b943f5ffb5937d4d4',{"nodes": "paper/nodes.tex"},String.raw`
端点の制約には余裕がある。そこで両端で消え、内点では正になる乗数を作る。偶数個の節点で必要な Jacobi パラメータは、両端の条件を一つの積分にまとめると現れる。
The endpoint constraints have slack. Seek multipliers vanishing at both ends and positive inside. For an even number of nodes the two endpoint conditions collapse to an integral that selects the Jacobi parameter.

1 220 導関数の制約に対する双対証明 / A dual certificate for derivative bounds
$D_i=\prod_{j\ne i}(x_i-x_j)$ とする。平行移動と斉次性により、降順の節点で $|D_i|\ge1$ のもと二乗和を最小化すればよい。対数の凹性と目的関数の狭義凸性から、非負の乗数が次式を満たせば唯一の最小点を得る。
Write $D_i=\prod_{j\ne i}(x_i-x_j)$. Translation and homogeneity reduce the problem to minimizing the squared norm on decreasing nodes with $|D_i|\ge1$. Concavity of the log gaps and strict convexity of the objective give a unique minimum whenever nonnegative multipliers satisfy
=\mu_i\log|D_i|=0,\qquad\sum_{j\ne i}\frac{\mu_i+\mu_j}{x_i-x_j}=\rho x_i,\quad\rho>0.
候補の相異なる根を昇順に並べると、各対数制約は正の線形差の対数の和になる。凹性から候補での接平面は許容領域を片側に含む。この半空間の法線を非負係数で足して目的関数の勾配に一致させると、二乗ノルムの狭義凸性が一意性を与える。
Order the distinct roots. Each logarithmic constraint is a sum of logarithms of positive linear gaps. Concavity puts the feasible region on one side of the tangent plane at an active constraint. Combining the normals with nonnegative weights to match the objective gradient lets strict convexity of the squared norm enforce uniqueness.

2:1 294 偶奇性が現れる箇所 / Where parity enters
$n=k-1$ と置く。Chebyshev 極値 $x_i=\cos(i\pi/n)$ では内点の導関数の絶対値が揃う。$n>2$ が偶数なら $\mu_i=1-x_i^2-2(1-(-1)^i)/n^2$ が両端で消え、補間多項式を微分すると停留条件が従う。奇数の $n$ では左端の乗数が消えない。小次数は直接求める。
Set $n=k-1$. At the Chebyshev extrema $x_i=\cos(i\pi/n)$ the interior derivative magnitudes agree. For even $n>2$, $\mu_i=1-x_i^2-2(1-(-1)^i)/n^2$ vanishes at both endpoints. Differentiating an interpolant verifies stationarity. For odd $n$ the left endpoint fails. The smallest degrees are computed directly.

3 390 反射した二因子と積分条件 / Reflected factors and a balance integral
$n=2m+1$ とし、Jacobi 多項式 $P_m^{(-a,a)}$ をモニックに正規化したものを $f_a$ とする。反射した二因子の Wronskian が内点の導関数の絶対値を揃える。そこで
For $n=2m+1$ use the monic normalization $f_a$ of $P_m^{(-a,a)}$. The Wronskian of the reflected factors equalizes the interior derivative magnitudes. Set
=H(x)=(x^2-1)(-1)^m f_a(x)f_a(-x),\qquad I(x)=\int_x^1H(t)\,dt.
Chebyshev 展開による比較で $I(-1)=0$ となる $0<a<1/2$ がただ一つあり、極値点での $I$ の交代符号から $H$ の根が分離する。
Comparison in the Chebyshev expansion gives a unique $0<a<1/2$ with $I(-1)=0$. Alternating signs of $I$ at the Chebyshev extrema separate the roots of $H$.

5:3 513 符号を変える基底で単調性を示す / Monotonicity in a sign-changing basis
反射積を第二種 Chebyshev 多項式に展開する。一つずつの $U_{2i}$ は符号を変えるが、和には望む符号がある。
Expand the reflected product in Chebyshev polynomials of the second kind. Individual $U_{2i}$ change sign, yet their partial sums have the required sign.
=2(1-x^2)\sum_{i=0}^{r-1} U_{2i}(x)=1-T_{2r}(x).
パラメータを二つ選ぶと三角漸化式から展開係数の差は正で次数とともに減少する。部分和変換と最初の和 $U_0=1$ から内部での狭義の比較が出る。$a$ を増やすと反射積は減少し、$x^2-1$ を掛けた $H_a$ は増加する。
For two parameter values the triangular recurrence gives positive, decreasing coefficient differences in the appropriate order. Summation by parts and $U_0=1$ make the comparison strict inside the interval. Increasing $a$ decreases the reflected product and thus increases $H_a$ after multiplication by $x^2-1$.

6:5 538 積分の零点と根の分離 / Locate the balance point and separate the roots
$a=0$ では $H_0$ が平方と $x^2-1$ の積なので全積分は負である。$a=1/2$ では展開が最高周波数だけとなり、直接積分して $I_{1/2}(-1)=2^{1-n}4/(n(n^2-4))>0$。狭義単調性から積分が零になるパラメータが一意に決まる。
At $a=0$ a square times $x^2-1$ has negative integral. At $a=1/2$ only the highest frequency remains, yielding $I_{1/2}(-1)=2^{1-n}4/(n(n^2-4))>0$. Strict monotonicity gives one balancing parameter.
その値で Chebyshev 極値点における原始関数の交代符号を使う。原始関数の零点の間に Rolle の定理で $H$ の根が入り、内点で必要な $I(x_i)$ と $H'(x_i)$ の符号の一致も同時に得られる。
Use the alternating signs of the primitive at the Chebyshev extrema there. Rolle’s theorem places roots of $H$ between zeros of the primitive, also giving the agreement of signs of $I(x_i)$ and $H'(x_i)$ at interior nodes.

4:1,6 630 原始関数が乗数を与える / The primitive supplies the multipliers
根で $\mu_i=(n+2)I(x_i)/H'(x_i)$ と置く。両端で零、内点では分子と分母の符号が一致する。$B=xH+(n+2)I$ は次数が $n$ 以下に落ち、$B'(x_i)/H'(x_i)=x_i$ が補間によって上の停留条件を与える。最後に内点で制約が等号になるよう拡大縮小する。
At the roots put $\mu_i=(n+2)I(x_i)/H'(x_i)$. Both endpoint values vanish and the signs agree in the interior. The degree of $B=xH+(n+2)I$ drops to at most $n$. Interpolation converts $B'(x_i)/H'(x_i)=x_i$ into stationarity. Rescale to make the interior constraints tight.

7:4 735 端点比の三次補正 / The cubic correction
$u=1-4a_n^2$ と置く。釣り合いの漸化式の末項を分離すると $1/(n(n^2-4)u)$ は、奇数 $j<n$ についての $-1/(j^2(j^2-4))$ の和と零に収束する誤差で挟める。部分分数に分けると端の項と奇数の逆二乗和が残り、極限は $\pi^2/32$ になる。
Set $u=1-4a_n^2$. Isolate the last term in the balance recurrence. The quotient $1/(n(n^2-4)u)$ is squeezed within a vanishing error of the sum of $-1/(j^2(j^2-4))$ over odd $j<n$. Partial fractions leave endpoint terms and the odd reciprocal squares, giving the limit $\pi^2/32$.
=n^3(1-4a_n^2)\to32/\pi^2,\qquad n^3(1/2-a_n)\to8/\pi^2
`,{
  "1":["$|D_i|\\ge1$ のもとで停留条件と相補性を満たす非負乗数があれば、その順序付き節点列が二乗和を一意に最小化する。","Under $|D_i|\\ge1$, nonnegative multipliers satisfying stationarity and complementary slackness certify the unique ordered minimizer of the sum of squares.",[["nodeSlope_optimal","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/GapCertificate.lean#L60"],["optNodes_unique","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/GapNodes.lean#L252"]]],
  "2":["節点数 $k\\ge2$ で正規化した Chebyshev 極値が最適になるのは、$k$ が奇数のときに限る。","For $k\\ge2$, the normalized Chebyshev extrema give the optimal configuration exactly when $k$ is odd.",[["V_odd","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/GapOdd.lean#L137"],["V_eq_cheb_iff","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/GapEven.lean#L76"]]],
  "3":["モニックな Jacobi 多項式とその反射の積に $x^2-1$ を掛けると、内点の根で導関数の絶対値が揃う。","Multiplying a monic Jacobi polynomial and its reflection by $x^2-1$ equalizes derivative magnitudes at the interior roots.",[["jacW","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/JacobiBasic.lean#L99"],["jacNodes_abs_den","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/GapJacobi.lean#L92"]]],
  "5":["$-1<x<1$ を固定すると、反射積から作った $H_a(x)$ は $0\\le a\\le1/2$ で狭義単調増加する。","At each $-1<x<1$, the reflected product polynomial $H_a(x)$ is strictly increasing over $0\\le a\\le1/2$.",[["jacC_diff_strict","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/JacobiCoefficients.lean#L127"],["jacH_strict","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/JacobiOrder.lean#L78"]]],
  "6":["$H_a$ の全積分が消える $0<a<1/2$ は一意で、その原始関数は内点の根で交互に符号を変える。","A unique $0<a<1/2$ makes the integral over $[-1,1]$ vanish. The primitive then alternates in sign at the interior roots.",[["jacA_unique","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/JacobiBalance.lean#L33"],["jacI_sign","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/JacobiBalance.lean#L60"]]],
  "4":["原始関数と導関数の比から非負乗数が得られ、偶数個の最適節点は $H_a$ の根の拡大縮小で与えられる。","Ratios of the primitive to the derivative give nonnegative multipliers, so scaling the roots of $H_a$ produces the even-size optimum.",[["balance_optimal","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/GapBalance.lean#L120"],["optNodes_even","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/GapEven.lean#L31"]]],
  "7":["偶数 $k$ で $n=k-1$ とすると、最適な内点と端点での導関数の絶対値の比 $a_n$ は三次の速さで $1/2$ に近づく。","For even $k$ and $n=k-1$, the optimal interior-to-endpoint derivative ratio $a_n$ approaches one half at cubic rate.",[["jacTail_squeeze","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/JacobiEstimate.lean#L148"],["jacA_asymptotic","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/JacobiLimit.lean#L132"]]]
});
Proofs.highlight('nodes',[
  ["7","偶数次に残る三次のずれ","The cubic discrepancy in even degree","内点での導関数の絶対値を端点での値で割った比は、奇数次では $1/2$ です。偶数次 $k\\ge4$ では $a_{k-1}<1/2$ となり、その差の主要項まで決まります。","The ratio of interior to endpoint derivative magnitudes is one half in odd degree. In even degree $k\\ge4$ it is $a_{k-1}<1/2$ with an explicit leading correction.","(k-1)^3(1/2-a_{k-1})\\longrightarrow8/\\pi^2"]
]);

Proofs.add('symmetry','ff1264ad5fbb6cb88645344b943f5ffb5937d4d4',{"symmetry": "paper/symmetry.tex"},String.raw`
上限のもとでの対称性と、上限を外した後の分解の一意性は別々の議論を要する。前者の鍵は低次モーメントを保存した平均化、後者の鍵は直交縮約に使える軸の数にある。
Symmetry under a cap and identifiability after removing it require different arguments. The first turns on averaging while preserving low moments, the second on how many slots are available for perpendicular tests.

1 426 二項なら位相差だけを残せる / Reducing two terms to a single phase
符号を係数に移して二項の差を考える。相対位相の積を $Z$ とすると、目標との最大相関は係数と $\operatorname{Re}Z$ で決まる。各角度を $\theta=|\arg Z|/d$ に揃えると、余弦の対数の凹性によって積どうしの内積は増大し得るだけで、差のノルムは増えない。共通回転で最大相関を実現すれば、任意の上限で対称冪が最適値に達する。
Absorb signs and write a difference of products. If $Z$ is the product of the relative phases, the maximal target correlation depends only on the coefficients and $\operatorname{Re}Z$. Replacing every angle by $\theta=|\arg Z|/d$ can only increase the product overlap by log-concavity of cosine. The difference norm cannot increase, and a common rotation attains the maximal correlation. This works at every cap.

5 746 補間で実現する極限の節点 / Construct the limiting nodes by interpolation
$n=k-1$、$t=A^{-1/n}$ とし、中心化した相異なる節点 $y_j$ で $D_j=\prod_{\ell\ne j}(y_j-y_\ell)$ と置く。逆数を重みに選ぶと、補間の最高次係数を比較して
Put $n=k-1$, $t=A^{-1/n}$ and $D_j=\prod_{\ell\ne j}(y_j-y_\ell)$ at distinct centered nodes. Comparing the leading coefficients in interpolation gives
=\sum_j\frac{y_j^m}{D_j}=\begin{cases}0&m<n,\\1&m=n.\end{cases}
傾き $ty_j$ を使えば、低い層の発散を打ち消して所定の層だけを残せる。正規化を含めた係数上限は極限で $|D_j|\ge1$ に帰着し、節点の二乗和の最小化が現れる。
Slopes $ty_j$ cancel the divergent lower layers and retain the prescribed one. In the limit the normalized coefficient cap becomes $|D_j|\ge1$, leading to minimization of the squared norm of the node tuple.

6:5 892 項と軸の割当てを交換する / Exchange assignments of terms to slots
一般の最小列で拡大した傾きを $x_{ij}$、重みを $b_j$ とする。極限の次数 $n$ 未満の混合モーメントは零なので、次数 $n$ の積で各変数から任意の定数を引ける。残したい項 $j$ 以外を別々の軸 $f(\ell)$ で消すと
Let $x_{ij}$ be the scaled slopes and $b_j$ the weights along arbitrary minimizers. Since lower mixed moments vanish in the limit, each factor of a degree-$n$ moment can be shifted by a constant. Kill every term except $j$ in distinct slots $f(\ell)$ to obtain
=b_j\prod_{\ell\ne j}(x_{f(\ell),j}-x_{f(\ell),\ell})=\sigma.
未使用の軸と一軸を交換すると一因子だけが変わる。従って節点の差は軸によらず、中心化後は節点そのものが一致する。
Exchanging one assigned slot with an unused one changes a single factor. Node differences are thus independent of the slot, and centering identifies the nodes themselves.

9:6 1102 層内の分散で軸間のずれを抑える / Control slot differences by within-layer variance
近似テンソルの成分 $Y_S$ を同じ次数の平均 $\overline Y_m$ に置き換えれば、目標が各層で一定なので、二乗誤差は正確に次の量だけ減る。
Replacing each approximant entry $Y_S$ by its layer mean $\overline Y_m$ would decrease squared error by exactly the following amount, since the target is constant on each layer.
=w^2=\sum_S(Y_S-\overline Y_{|S|})^2.
二軸の差を $\Delta_j=x_{ij}-x_{rj}$ と置く。今度は $j,a$ の二項だけを残し、他の $k-2$ 項を別々の軸で消す。展開すると次数 $n$ 以下の同一層内のモーメント差しか現れないので
Put $\Delta_j=x_{ij}-x_{rj}$. This time retain two terms $j,a$ and kill the other $k-2$ in distinct slots. Expanding gives only moment differences within layers of order at most $n$. Hence
=C_a\Delta_j-D'_a\Delta_a=O(w),\qquad C_a,D'_a\to\sigma.
中心化の二式の差は $\sum_a L_a\Delta_a=0$ で $L_a\to1$。上式に $L_a/D'_a$ を掛けて和を取ると第二項は消え、第一項の係数は $k$ に収束する。こうして各軸で $\Delta_j=O(w)$ が従う。
Subtracting the two centering equations gives $\sum_a L_a\Delta_a=0$ with $L_a\to1$. Multiply by $L_a/D'_a$ and sum over $a$. The second term cancels and the first coefficient tends to $k$, giving $\Delta_j=O(w)$ in every slot.

7:9 1142 低次モーメントを固定して上限を回復する / Repair the cap at fixed low moments
軸平均からのずれの一次項は平均を取ると消える。しかし低次の層には $t^{m-n}$ が掛かるため、二次のずれもそのままでは無視できない。平均節点を $\rho=1+(K+1)w^2$ 倍し、次数 $n$ までの平均モーメントを厳密に保つよう重みを解き直す。
Linear deviations from the slot averages cancel, but a layer of degree $m<n$ carries the factor $t^{m-n}$, so even quadratic deviations matter. Dilate the mean nodes by $\rho=1+(K+1)w^2$ and solve for weights preserving all mean moments through degree $n$ exactly.
補間後の重みに現れる $\rho^{-n}$ が上限違反を吸収する。残りの倍率変化には低次モーメントか $t^2$ が付くため $o(w^2)$ である。
The factor $\rho^{-n}$ in the interpolated weights absorbs the cap violation. Every other change carries a vanishing lower moment or $t^2$ and is $o(w^2)$.
低次モーメントの誤差を補正するとき、一次の変化は各層の平均を取った段階で既に消えている。残る二次の大きさだけ節点を外に広げれば、逆 Vandermonde 重みが一様に縮み、上限を回復できる。
Layer averaging has already canceled the first-order variation. After repairing the lower moments, a dilation of just the residual quadratic size shrinks the inverse Vandermonde weights together and restores the cap.

2:7 1073 漸近的な一致から厳密な一致へ / From asymptotic to exact alignment
一般の $k$ では $t=A^{-1/(k-1)}$ で傾きを拡大表示する。混合モーメントの極限から各軸に共通の相異なる節点と逆 Vandermonde 重みを得る。有限の $A$ で単純に平均すると係数上限を破り得るため、平均節点をわずかに拡大し、次数 $k-1$ までの平均モーメントを補間で復元する。
For general $k$ measure slopes in units of $t=A^{-1/(k-1)}$. Limiting mixed moments recover common distinct nodes and inverse Vandermonde weights. At finite $A$, direct averaging may violate the cap. Dilate the averaged nodes slightly and interpolate to restore the mean moments through degree $k-1$.
=\delta_{\rm new}-\delta_{\rm old}\le -w^2+O(tw^2).
ここで $w^2$ は平均化で除かれる分散である。高次層の損失がそれより小さいため、十分大きな上限で最適なら $w=0$。回転を除き全軸の傾きが一致する。
Here $w^2$ is the variance removed by averaging. The higher layers cost less than this gain, so optimality at sufficiently large caps forces $w=0$. All slopes agree up to rotations.

8:2 1390 共通節点から一つの最適軌道へ / From aligned nodes to a single orbit
節点と低次モーメントを独立な局所座標にする。極限で等号が成立する内点の制約と停留条件を連立すると、線形化の核ではまず正定値なモーメントの二次形式がモーメント変動を消す。次に接空間上のラグランジアンの正定値性が節点変動を消し、制約勾配の独立性が乗数変動を消す。
Use nodes and low moments as independent local coordinates. Linearize the active constraints and stationarity equations. The positive moment quadratic form first kills the moment variation in the kernel. Positivity of the Lagrangian on the tangent space then kills the node variation, and independence of the constraint gradients kills the multiplier variation.
陰関数定理で局所枝が一つに定まる。すべての最小列がこの近傍に入るので、対称性による移動を戻せば最小解は一軌道になる。残る問題は係数上限を外した後も同じテンソルの分解が一意かどうかである。
The implicit function theorem gives a single local branch. Every minimizing sequence enters this neighborhood, so restoring the symmetry action gives one orbit. It remains to classify representations of a fixed tensor when the cap is removed.

3:8 1596 一意性の境界 / The identifiability threshold
競合する $k$ 項を一軸ずつ使って消し、さらに元の一項を除く $k-1$ 項も消す。$d\ge2k-1$ ならこれが可能で、残した項も消えるには競合側のどれかと因子直線が一致する必要がある。割当てを変えると全軸に共通の置換が決まり、最後に係数を回収できる。
Kill each competing term in its own slot and kill all but one original term in another $k-1$ slots. For $d\ge2k-1$ this is possible. The survivor must vanish too, forcing a matching factor line on the competing side. Varying the assignment forces a single permutation across slots, after which the coefficients follow.

4:8 1640 二組の節点による非一意性 / Nonuniqueness from two node sets
逆に $d\le2k-2$ では元の節点 $x_j$ と重み $\beta_j$ に対し、$\beta_jD_j(x)\prod_h(x_j-\xi_h)=\tau$ を解く。$\xi=x$ でのヤコビ行列は可逆な対角行列で、微小な非零 $\tau$ に対して別の節点列を得る。両列を合わせた $2k$ 点の補間で最高次係数が消えるため、次数 $d$ までの全モーメントを別の重みで再現できる。
For $d\le2k-2$ solve $\beta_jD_j(x)\prod_h(x_j-\xi_h)=\tau$ for a second list of nodes. At $\xi=x$ the Jacobian is diagonal and invertible. Small nonzero $\tau$ gives a disjoint list. The top coefficient in interpolation on the combined $2k$ nodes vanishes through degree $d$, giving alternative weights with all the same moments.

10 137 係数が飽和する範囲 / When every coefficient saturates
一項を外して他の $k-1$ 項を固定する。別々の軸でそれぞれの因子と直交させ、残る軸で目標との相関を最大にする。こうして残差との相関が少なくとも振幅に達する候補を得る。係数についての二次式を最小化すると、元の係数がこの下限を下回る余地はない。
Remove one term and hold the other $k-1$ fixed. In distinct slots choose factors perpendicular to them. Use a remaining slot to maximize correlation with the target. The resulting candidate correlates with the residual by at least the amplitude. Minimizing the scalar quadratic rules out any smaller magnitude in the original optimum.
`,{
  "1":["二項近似では係数上限をどう選んでも、二つの対称冪で最小誤差を達成できる。","For every coefficient cap, two symmetric powers attain the two-term minimum error.",[["gap_pair_symmetry","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/CapPair.lean#L140"],["capCos_signed","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/CapAngles.lean#L107"]]],
  "5":["相異なる $k$ 節点で逆 Vandermonde 重みを使うと、$k-1$ 次未満のモーメントは零、$k-1$ 次は一になる。","On $k$ distinct nodes, inverse Vandermonde weights annihilate all moments below degree $k-1$ and give one at degree $k-1$.",[["nodeMoment_lt","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/GapNodes.lean#L150"],["nodeBasis_top","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/GapNodes.lean#L145"]]],
  "6":["最小列の混合モーメント条件により、極限ではすべての軸の中心化した節点が一致する。","The limiting mixed moments of a minimizing sequence force the same centered nodes in every slot.",[["Matches.difference","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/GapMatch.lean#L66"],["Matches.nodes","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/GapMatch.lean#L91"]]],
  "9":["各層内の偏差の二乗和が $w^2$ なら、軸ごとの節点のずれは $O(w)$ に抑えられる。","If the squared deviations within layers sum to $w^2$, the node discrepancies across slots are $O(w)$.",[["capSpread_decomposition","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/CapVariance.lean#L54"],["capSlotCongr","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/CapPenalty.lean#L136"]]],
  "7":["軸平均後に低次モーメントを復元すると、$O(w^2)$ の拡大で係数制約も回復できる。","After slot averaging and low-moment correction, a dilation of order $w^2$ restores the coefficient cap.",[["capDilationMoments","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/CapDilation.lean#L154"],["capRepair","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/CapRepair.lean#L55"]]],
  "2":["上限が十分大きいと層内分散を除く利得が補正費用を上回り、最小解の傾きは回転後に全軸で揃う。","For large caps, removing within-layer variance saves more than the correction costs, so all minimizing slopes align after rotation.",[["capEqual","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/CapComparison.lean#L151"],["capAligned_eventually","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/CapSymmetry.lean#L129"]]],
  "8":["十分大きな係数上限のもとで、最小化テンソルは一つの回転軌道をなす。","At sufficiently large caps, the minimizing tensors form a single rotation orbit.",[["global_minimum","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/CapGlobal.lean#L22"],["CapBranch.orbit","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/CapReference.lean#L122"]]],
  "3":["$k<d$ かつ $d\\ge2k-1$ なら、大きな上限での最小化テンソルの $k$ 項表示は順列と符号を除き一意である。","For $k<d$ and $d\\ge2k-1$, the large-cap minimizing tensor has a unique $k$-term representation up to permutation and signs.",[["capMinimum_unique","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/CapIdentification.lean#L74"]]],
  "4":["$k<d\\le2k-2$ なら、上限をわずかに緩めると同じ最小化テンソルに無限個の表示がある。","For $k<d\\le2k-2$, any slight relaxation of the large cap admits infinitely many decompositions of the same minimizing tensor.",[["capMinimum_many","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/CapIdentification.lean#L46"],["capMovingPowers","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/CapMovingPowers.lean#L66"]]],
  "10":["任意の最適な分解で各係数の絶対値は $\\min(A,1)|c|$ 以上である。","Every coefficient in every optimal decomposition has magnitude at least $\\min(A,1)|c|$.",[["gap_weight_lower","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/CapSmall.lean#L100"],["gap_small_saturation","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/CapSmall.lean#L148"]]]
});
Proofs.highlight('symmetry',[
  ["10","全ての項で上限に達する条件","Simultaneous saturation of coefficients","$1\\le k\\le d$ でどの最適分解にも次の下限が成り立ちます。特に $A\\le1$ なら全ての係数が同時に上限へ達します。","For $1\\le k\\le d$ every optimal decomposition obeys the following bounds. In particular, every coefficient saturates its cap when $A\\le1$.","\\min(A,1)|c|\\le|\\lambda_j|\\le A|c|"]
]);

Proofs.add('breaking','ff1264ad5fbb6cb88645344b943f5ffb5937d4d4',{"breaking": "paper/breaking.tex"},String.raw`
三項の和を小さくしながら各項と目標の相関を保つには、一軸にだけ大きな角を置くとよい。この構成に対抗できないことを、対称な出力の分解そのものにまで遡って示す。
Concentrating a large angle in one slot keeps each product maximally correlated with the target while shrinking the sum. To rule out symmetric outputs one must also examine their nonsymmetric decompositions.

1 272 一軸に角度を集中させる / Concentrating the angle in one slot
位相と振幅を正規化し、$n=d-1$、$u(x)=(\cos x,\sin x)$ とする。$P(x)$ の角度の和は零なので、三項 $P(0),P(x),P(-x)$ はすべて目標と相関一を持つ。
Normalize phase and amplitude. Write $n=d-1$ and $u(x)=(\cos x,\sin x)$. Since the angles in $P(x)$ sum to zero, each of $P(0),P(x),P(-x)$ has correlation one with the target.
=P(x)=u(x)\otimes u(-x/n)^{\otimes n}.
$x=3\pi/4$ では後二項が直交する。和の二乗ノルムは $3-2\sqrt2\cos^n(x/n)$ となり、$d\ge18$ で正規化コストの上界 $0.599$ を厳密に下回る。
At $x=3\pi/4$ the last two terms are orthogonal. The squared norm of the sum is $3-2\sqrt2\cos^n(x/n)$, giving normalized cost strictly below $0.599$ for $d\ge18$.

2 335 三つの対称冪の下界 / A lower bound for three powers
係数の絶対値を一に揃えた三冪の二乗ノルムを最小化する。内点では二つの角とその和に対して $\sin x\cos^{d-1}x$ が同じ値を取る。この関数の単峰性から二角は等しく、一変数の最小値 $m_d$ に帰着する。境界も比較し、次数の単調性と $d=18$ での根の隔離から $m_d>0.60915$ を得る。
Minimize the squared norm of three powers with unit coefficient magnitudes. At an interior critical point $\sin x\cos^{d-1}x$ agrees at the two angles and their sum. Unimodality forces equal angles, reducing the bound to a one-variable minimum $m_d$. Boundary comparison, monotonicity in degree and root isolation at $d=18$ give $m_d>0.60915$.
係数を短くした総量は相関の損失以下なので、$As\le1$ のもと平方完成できる。$s=10/13$ とすれば
The total shortening of the coefficients is bounded by lost correlation. Completing the square for $As\le1$ and taking $s=10/13$ gives
=e_d^{\rm sym}(A)\ge2s\sqrt{m_d}-s^2>0.609.

4:2 399 係数を縮めたときの代償 / Charge the loss from shortening a coefficient
正規化した係数を $b_j$ とし $L=\sum_j(1-|b_j|)$ と置く。三つの絶対値を一に戻す操作で和 $Z$ のノルムは高々 $L$ しか変わらない。一方、目標との相関には少なくとも同じ量の不足がある。
For normalized weights $b_j$ put $L=\sum_j(1-|b_j|)$. Restoring unit magnitudes changes the norm of the sum $Z$ by at most $L$. Its correlation with the target falls short by at least the same amount.
=\|Z\|_F+L\ge\sqrt{m_d},\qquad 3-\langle T,Z\rangle\ge L.
$As\le1$ なら相関の不足で $2sL$ を負担できる。残る二次式に $\|Z\|_F^2\ge2s\|Z\|_F-s^2$ を使えば、係数を縮めても同じ下界が得られる。
For $As\le1$ the correlation deficit pays for $2sL$. Apply $\|Z\|_F^2\ge2s\|Z\|_F-s^2$ to retain the lower bound even with shortened coefficients.

5 424 対称な出力から一冪を分離する / Isolate a power in a symmetric output
二項が多くの軸で共通直線を持つとする。その一軸で共通直線に垂直な縮約を施すと、第三項だけが残るか全体が消える。前者では残った積の対称性が残りの全因子を平行にする。縮約軸を変えて同じ議論を繰り返せる。
Suppose two products have a common line in many slots. Contract perpendicularly in one of them. Either only the third term survives or the whole contraction vanishes. In the former case symmetry of a single product makes all remaining factors parallel. Repeat with another contraction slot.
また対称テンソルが一軸である直線に台を持てば、置換で同じことが全軸に及ぶ。これが共通因子を持つ残差を一冪に限定する。
A symmetric tensor supported on a line in one slot has that same support in all slots by permutation. This confines the residual with a common factor to a single power.

3:5 419 出力だけが対称な場合を除く / Excluding symmetry of the sum itself
どの二項も四軸以上で直線が異なれば、任意の二軸を残し他の二項を直交縮約で消せる。出力の対称性から残った二因子は平行となり、全項が対称冪になる。逆にある二項が三軸を除き一致すれば、共通直線に垂直な縮約で第三項を分離できる。共通因子を持つ対称テンソルは一冪なので、残る場合は高々二冪に帰着し、相関の評価からコストは $2s-s^2$ 以上になる。両方が構成例に負ける。
If each pair differs in at least four slots, reserve any two slots and eliminate both rivals by perpendicular contractions elsewhere. Symmetry forces the two surviving factors to be parallel, so every term is a power. Otherwise two terms agree outside at most three slots. A perpendicular to a common line isolates the third when possible. A symmetric tensor with a common factor in one slot is a power, reducing the remaining case to at most two powers. Correlation then bounds cost below by $2s-s^2$. Both cases exceed the witness.

6:1,4,3 464 二つの下界と非対称な構成の比較 / Compare both obstructions with the construction
$d\ge18$、$0<A\le13/10$ で $s=10/13$ を選べば $As\le1$。対称な最小解に残る二つの可能性はいずれも、明示した非対称な三項の費用を厳密に上回る。
For $d\ge18$ and $0<A\le13/10$ take $s=10/13$, so $As\le1$. Both possibilities for a symmetric minimizing tensor cost strictly more than the explicit asymmetric three-term sum.
=e_d(A)<0.599<0.609\qquad <\min\{e_d^{\rm sym}(A),2s-s^2\}.
従ってどの最小解でも対称性が破れる。排除したのは出力テンソル自体の対称性である。
Every minimizer therefore breaks symmetry at the level of the output tensor itself.

7:1 667 線形に増える上限の極限 / The linear-cap limit
1軸に重み付き方向 $z_0+z_1+z_2=0$ を配置し、他の $d-1$ 軸には必要な位相を均等配分する。内積の余弦べきを展開すると一次の費用が残る。逆向きには、費用が小さければ例外となる1軸を除き方向が揃うことから、同じ三角形による下界を得る。
Place weighted directions summing to zero in one slot and distribute the phases evenly over the other $d-1$ slots. Expanding the cosine powers retains a first-order cost. Conversely, small cost forces alignment away from one exceptional slot and supplies the matching lower bound by a triangle.
=d\,e_d(A_d)\to H(a)

8:7 715 主要項が一致する臨界比 / The critical cap ratio
正三角形の試行で得る比と、全ての三角形への相関上界を一致させる。対称冪の費用には別に $d\,e_d^{\rm sym}(A_d)\to2/a$ を使う。主要項の一致だけで有限次数の最適解の対称性までは従わない。
Match the equilateral trial ratio with the correlation bound for arbitrary triangles. Independently the power cost satisfies $d\,e_d^{\rm sym}(A_d)\to2/a$. Equality of leading terms alone does not imply symmetry of an optimizer in finite degree.
=a_*=\max_{\pi/3\le t\le2\pi/3}\frac{2(\sqrt3\sin t-1-\cos t)}{3t^2}
`,{
  "1":["$d\\ge18$ では角度を一軸に集中させた三項の正規化コストが $0.599$ を下回る。","For $d\\ge18$, concentrating the angle in one slot gives a three-term trial of normalized cost below $0.599$.",[["tripleTrial","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/TripleWitness.lean#L34"],["tripleMin_finite","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/TripleWitness.lean#L85"]]],
  "2":["$d\\ge18$ では単位対称冪三つの符号付き和の二乗ノルムは $0.60915$ を超える。","For $d\\ge18$, every signed sum of three unit symmetric powers has squared norm above $0.60915$.",[["tripleNorm_signed","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/TripleGram.lean#L92"],["tripleM_numeric","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/TripleMean.lean#L66"]]],
  "4":["$d\\ge18$、$0<A\\le13/10$ では係数を縮めても対称三冪の正規化コストは $0.609$ を超える。","For $d\\ge18$ and $0<A\\le13/10$, shortening the coefficients still leaves the cost of three symmetric powers above $0.609$.",[["triplePenalty","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/TriplePenalty.lean#L65"],["tripleSymMin_finite","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/TriplePenalty.lean#L80"]]],
  "5":["二項の共通直線に垂直な縮約で第三項だけが残れば、出力の対称性から残った積は対称冪になる。","If contraction perpendicular to a shared line isolates the third term, symmetry of the output forces the surviving product to be a symmetric power up to scale.",[["tripleShared_line","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/TripleLines.lean#L97"],["tripleOutside","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/TripleDecompose.lean#L74"]]],
  "3":["対称な三項出力は三つの対称冪で表せるか、二冪近似の下界に従う。","A symmetric three-term output either admits a three-power representation or obeys the two-power lower bound.",[["tripleDecompose","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/TripleDecompose.lean#L87"],["tripleSymmetric_cost","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/TripleBreak.lean#L45"]]],
  "6":["$d\\ge18$、$0<A\\le13/10$ の三項最良近似では、どの最小化テンソルも対称性を失う。","For $d\\ge18$ and $0<A\\le13/10$, every optimal three-term approximation has a nonsymmetric output tensor.",[["gap_three_asymmetric","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/TripleBreak.lean#L112"]]],
  "7":["$A_d/d\\to a>0$ で、積三項の正規化費用の極限は平面上の三角形の最小化に帰着する。","When $A_d/d\\to a>0$, the limiting scaled cost of three products reduces to a planar triangle minimization.",[["tripleSpread_limit","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/TripleSpread.lean#L24"]]],
  "8":["$H(a)<2/a$ となるのは $0<a<a_*$ の場合に限り、$a_*$ 以上では主要項が一致する。","The strict inequality $H(a)<2/a$ holds precisely for $0<a<a_*$, with agreement at leading order above it.",[["tripleH_lt_iff","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/TripleCritical.lean#L71"],["tripleH_eq_iff","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/TripleCritical.lean#L88"],["tripleSym_asymptotic","https://github.com/ixixi/flattening-border-rank/blob/ff1264ad5fbb6cb88645344b943f5ffb5937d4d4/FlatteningBorderRank/Algebra/TripleFrontier.lean#L25"]]]
});
Proofs.highlight('breaking',[
  ["8","上限を次数と共に増やしたときの臨界比","A critical ratio for growing caps","$A_d/d\\to a>0$ のとき、論文の正規化で対称冪の費用は $d$ 倍すると $2/a$ に収束します。一般の積でこの主要項を真に下げられるのは $0<a<a_*\\approx0.198050094$ のときに限ります。","If $A_d/d\\to a>0$, the normalized power cost multiplied by $d$ tends to $2/a$. Unrestricted products improve on this leading term precisely for $0<a<a_*\\approx0.198050094$."]
]);

Proofs.add('joint','f176d22e891fd5780c7e74f8e1c880db96df3aee',{"joint": "paper/main.tex"},String.raw`
カットごとに異なる近似を、一つの多項式系の近似解に集約する。次数が増えても未知数を増やさずに済む理由は、同じ行列代数の生成元を互いに素な軸集合で何度も読み出せることにある。
The separate cut approximations become an approximate solution to one polynomial system. Its size stays fixed as the order grows because the same matrix generators can be read repeatedly on disjoint sets of sites.

1 132 冪評価の失敗を列に移す / Turning failure of a power law into a sequence
一様な指数が存在しないと仮定する。$\rho\to0$ に沿って $d\rho\le1$、すべてのカットにわたる誤差の最大値は $\rho$ の任意の冪より小さいが、共通近似の二乗誤差は $\rho$ より大きい列を選べる。固定個の多項式なら、変数が逆冪程度の増大に収まる限り、半代数的距離評価でこの微小な剰余を微小な変位で零にできる。
If no uniform exponent works, take $\rho\to0$ with $d\rho\le1$, cut errors smaller than every power of $\rho$, yet squared joint distance greater than $\rho$. For a fixed polynomial system and variables of at most inverse-power growth, a semialgebraic distance bound converts such residuals to exact zeros by changes smaller than every power.

5:1 179 小さい側で安定な階数を確保する / Find stable rank on a small side
各軸を上位 $n$ 特異方向に射影する。射影は可換であり、誤差の二乗は各軸の尾の二乗和以下になる。階数を順に下げて、誤差が最大のカットでの特異値の尾部が無視できる最後の $r$ を取る。一段下の尾は $\rho$ のある冪以上なので、高々 $r-1$ 軸の側ですでに安定な第 $r$ 特異値が見える。
Project each site onto its leading $n$ singular directions. The projections commute and squared error is bounded by the sum of squared tails. Decrease the rank to the last $r$ with negligible worst tail. The next tail has a power lower bound in $\rho$, witnessed on a side of at most $r-1$ sites, giving a stable $r$th singular value.
一軸または二軸で安定な縮約がない集合を例外とする。互いに素な例外を $r$ 個は取れず、極大族の和集合は高々 $2(r-1)$ 軸ですべての例外と交わる。
Call a one- or two-site set exceptional if it lacks a stable contraction. There cannot be $r$ disjoint such sets, so at most $2(r-1)$ sites in a maximal disjoint family meet every exception.

2:5 219 繰り返し現れる生成元 / Repeated generators
安定な階数 $r\le n$ のカットから各軸のスライスを $r$ 次行列で表す。行列を列に並べ、互いに素な台に十分多数の大きな小行列式が取れなければ、極大族の台を例外軸に移し次数を一つ下げる。停止時には各族で同じ空間を余因子展開により補間できる。別の族で片方を置き換えると、異なる軸間の可換性が生成元間にも移る。
Represent slices by matrices on a stable cut of rank $r\le n$. Vectorize them. If too few large minors have disjoint supports, move a maximal family’s supports to the exceptional sites and decrease the minor size. At termination cofactor interpolation recovers the same span on each family. Replacing one generator by its expression on another family transfers cross-site commutation to the generators.

3:2 275 長い積で誤差を増幅させない / Controlling long products
同時一般化固有空間ごとにスカラー部分を正規化する。狭義上三角部分を $r$ 個以上選ぶ積は消えるので、残る項数は $d$ の多項式で抑えられる。従って生成元を修正しても、長い積の Frobenius ノルムでの変化は依然として任意の冪より小さい。
Normalize the scalar part on each joint generalized eigenspace. Products with at least $r$ strictly upper triangular factors vanish. Only polynomially many choices in $d$ remain, so correcting the generators perturbs even the long products by less than every power in Frobenius norm.

6:2 344 すべての対角成分を同時に残す縮約 / Preserve all diagonal entries in one contraction
残余軸の同時三角化で現れる対角方向を正規化する。各方向から長い方の実部または虚部を取り、符号付き和のノルムが最大になるように符号を選ぶ。一つだけ符号を反転しても長くならないことから、この和はすべての選択方向に対して内積の絶対値が一以上になる。
Normalize the diagonal directions from triangularization of the remaining sites. Take a longer real or imaginary part from each and maximize the norm of a signed sum. Flipping any one sign cannot increase it, so the absolute inner product of the sum with every selected direction is at least one.
正規化しても対角値は一様に零から離れる。縮約行列は可逆で、余因子公式と積の有界性から逆行列の増大も冪の範囲に収まる。
Even after normalization all diagonal evaluations stay away from zero. The contraction is invertible and its inverse has at most power growth by the product bound and the adjugate formula.

7:6,3 358 短い語をカットの両側で読み出す / Read short words on both sides of a cut
生成元の語の張る空間は長さを一つ増やしても変わらなければ以後一定で、行列空間の次元 $r^2$ までに安定する。左右で必要な語を互いに素な軸集合から取り出し、使わない軸を共通に縮約する。得た有限行列は一つの元のカットからの左右の線形操作である。
The span of words stabilizes at its first unchanged length, hence by $r^2$ in the matrix space. Read words on the two sides from disjoint copies of the generators and contract unused sites jointly. The resulting finite matrix comes from left and right linear operations on a single original cut.
そのため全小行列式の小ささを元のカットごとの誤差から引き継げる。列ごとに独立の縮約を選んでしまうと、この推論は使えない。
Its minors inherit smallness from the original cut error. Separate unrelated contractions for each column would lose this implication.
積の長さに上限を置く根拠は行列空間の次元である。長さを一つ増やしても線形包が広がらなければ、その空間は全生成元の乗法で閉じ、以後も広がらない。短い語への条件を一つのカット上で同時に読むことが、別々の近似を貼り合わせる困難を避ける。
Word length is controlled by the dimension of the matrix space. Once increasing length fails to enlarge the span, multiplication by every generator preserves that span forever. Reading the short-word conditions on one cut avoids the need to glue independently selected approximations.

4:7,1 373 すべてのカットを有限個の小行列式で修復する / Repairing every cut with finitely many minors
可換性だけでは行列化のランクは従わない。両側から長さ $r^2$ 以下の語 $w,v$ を読み、残余の可逆な縮約を $C^\natural$ に吸収する。例外部分の各カット $S$ について
Commutation alone does not control cut rank. Read words $w,v$ of length at most $r^2$ on opposite sides and absorb an invertible residual contraction into $C^\natural$. For each cut $S$ of the bounded core form
=K_S[(x_S,w),(x_{\bar S},v)]||=C^\natural(e,:)T_wT_vL(p,:)^{\mathsf T}.
これらの $r+1$ 次小行列式と代数関係を同時に零にする。任意の長い語は短い語の線形結合なので、再構成した一つのテンソルのすべてのカットがこの階数制約を継承し、反例列に矛盾する。
Repair all minors of size $r+1$ together with the algebra relations. Every longer word lies in the span of the short words. Hence all cuts of a single reconstructed tensor inherit the rank bound, contradicting the sequence.

8 113 小さい側のカットだけを検査する / Reduction to small sides
大きい側を $n+1$ 個のほぼ等しいブロックに分け、それぞれの上位 $n$ 特異方向へ射影する。射影は可換で誤差の二乗を足せる。まだ第 $n+1$ 特異値が大きければ、一ブロックを縮約しても一定割合が残るので、小さいカットに戻せる。繰り返す段数は対数的である。
Split a large side into $n+1$ nearly equal blocks and project each onto its first $n$ singular directions. The projections commute, so squared errors add as an upper bound. If the next singular value remains large, a one-block contraction preserves a fixed fraction of it on a smaller cut. Only logarithmically many reductions are needed.
=\max_A E_n(A;X)\le c_n d^{a_n}\max_{|A|\le n} E_n(A;X)
`,{
  "1":["一様な冪評価が破れれば、$d\\rho\\le1$ で各カットの誤差が $\\rho$ の任意の冪より小さく、共通二乗誤差は $\\rho$ より大きい列がある。","Failure of a uniform power law gives a sequence with $d\\rho\\le1$, cut errors below every power of $\\rho$ and common squared error above $\\rho$.",[["simultaneous_iff_sequential","https://github.com/ixixi/simultaneous-flattening-approximation/blob/f176d22e891fd5780c7e74f8e1c880db96df3aee/SimApprox/Scale/Reduction.lean#L136"]]],
  "5":["安定な階数 $r$ を選ぶと、高々 $r-1$ 軸からなる側ですでに第 $r$ 特異値の冪下界が得られる。","For the selected stable rank $r$, a side with at most $r-1$ axes already witnesses a power lower bound on the $r$th singular value.",[["uniform_block","https://github.com/ixixi/simultaneous-flattening-approximation/blob/f176d22e891fd5780c7e74f8e1c880db96df3aee/SimApprox/Cut/UniformBlock.lean#L148"],["SequentialClaim.gap","https://github.com/ixixi/simultaneous-flattening-approximation/blob/f176d22e891fd5780c7e74f8e1c880db96df3aee/SimApprox/Extract/Gap.lean#L102"]]],
  "2":["互いに素な台が同じ行列空間を生成すれば、無視できる摂動で生成元を厳密に可換にできる。","Disjoint supports spanning the same matrix space allow a negligible perturbation to exactly commuting generators.",[["reference_repeated_spans","https://github.com/ixixi/simultaneous-flattening-approximation/blob/f176d22e891fd5780c7e74f8e1c880db96df3aee/SimApprox/Extract/SliceGenerators.lean#L65"],["generator_commutator","https://github.com/ixixi/simultaneous-flattening-approximation/blob/f176d22e891fd5780c7e74f8e1c880db96df3aee/SimApprox/Extract/SliceGenerators.lean#L47"]]],
  "3":["狭義上三角因子を $r$ 個含む項は消えるため、正規化した長い積でも超多項式的に小さい摂動は無視できる。","Terms with $r$ strictly upper triangular factors vanish, so superpolynomially small perturbations remain negligible in long normalized products.",[["uniform_products","https://github.com/ixixi/simultaneous-flattening-approximation/blob/f176d22e891fd5780c7e74f8e1c880db96df3aee/SimApprox/Products/Uniform.lean#L125"],["uniform_products_change","https://github.com/ixixi/simultaneous-flattening-approximation/blob/f176d22e891fd5780c7e74f8e1c880db96df3aee/SimApprox/Products/Uniform.lean#L135"]]],
  "6":["一つの縮約で全対角方向を同時に零から離し、逆数を多項式で抑えられる。","One contraction keeps all diagonal directions simultaneously away from zero with polynomially bounded reciprocals.",[["joint_contraction","https://github.com/ixixi/simultaneous-flattening-approximation/blob/f176d22e891fd5780c7e74f8e1c880db96df3aee/SimApprox/Products/JointBounds.lean#L110"]]],
  "7":["長さ $r^2$ 以下の語が全生成代数を張り、左右の語を元の一つのカットから同時に読み出せる。","Words of length at most $r^2$ span the algebra, and one original cut realizes the words on both sides simultaneously.",[["exists_word_expansion","https://github.com/ixixi/simultaneous-flattening-approximation/blob/f176d22e891fd5780c7e74f8e1c880db96df3aee/SimApprox/Core/Words.lean#L125"],["normalized_joint_readout","https://github.com/ixixi/simultaneous-flattening-approximation/blob/f176d22e891fd5780c7e74f8e1c880db96df3aee/SimApprox/Core/JointReadout.lean#L91"]]],
  "4":["有限個の語行列の $r+1$ 次小行列式を一斉に消せば、再構成した一つのテンソルのすべてのカットが階数 $r$ 以下になる。","Simultaneously killing the minors of order $r+1$ in finitely many word matrices gives one reconstruction of rank at most $r$ across every cut.",[["exact_rank","https://github.com/ixixi/simultaneous-flattening-approximation/blob/f176d22e891fd5780c7e74f8e1c880db96df3aee/SimApprox/Core/ExactRank.lean#L211"],["reconstruct_after_repair","https://github.com/ixixi/simultaneous-flattening-approximation/blob/f176d22e891fd5780c7e74f8e1c880db96df3aee/SimApprox/Finish/RepairedProduct.lean#L61"]]],
  "8":["片側が高々 $n$ 軸のカットの最大誤差だけで、すべてのカットの最大誤差が軸数の多項式倍まで抑えられる。","The worst error over cuts with at most $n$ axes on one side controls the worst error over all cuts up to a polynomial factor in the order.",[["small_sides_distance","https://github.com/ixixi/simultaneous-flattening-approximation/blob/f176d22e891fd5780c7e74f8e1c880db96df3aee/SimApprox/Distance.lean#L164"]]]
});
Proofs.highlight('joint',[
  ["8","少数の軸のカットからの誤差保証","Controlling every cut by small sides","ランク上限 $n$ を固定します。片側が $n$ 軸以下のすべてのカットで誤差が $\\epsilon$ 以下なら、任意のカットの誤差も $\\epsilon$ に軸数の多項式を掛けた値で抑えられます。次数は各軸の次元に依存しません。","Fix a rank bound $n$. If every cut with at most $n$ axes on one side has error at most $\\epsilon$, then every cut has error at most a polynomial in the number of axes times $\\epsilon$. Its degree is independent of the local dimensions."]
]);
