
Proofs.add('specht','6413b69e39e62f45ceb38f2d85478657ce981330',{"specht":"paper/main.tex"},String.raw`
消去式の根から展開を作る向きよりも、ランクの上界から消去式を復元する向きが難しい。前半でこの逆向きを示し、後半では一つの窓検査を、台の大きさと有理数体上の線形関係という二つの観点から調べる。
The difficult direction recovers a recurrence from a bound on rank. Once that inverse theorem is in place, the same window test yields two different obstructions to cancellation, one from support size and one from rational linear relations.

1 307 係数列の消去とテイラー展開 / Annihilators and Taylor spans
次数 $D$ の二元形式の空間 $S_D$ で $\ell(u^{D-i}v^i)=c_i$ と置く。次数 $k$ の $G$ に対する下式は $\ell(G S_{D-k})=0$ と同値である。商の双対を各根の局所環の双対に分解し、交差基底の独立性でテンソルに戻す。重複度 $l_p$ の点では $V(u,v)=\sum_i u^{D-i}v^iF_i$ の局所展開の次数 $0,\ldots,l_p-1$ を使う。無限遠では変数を入れ替える。
On binary forms of degree $D$ set $\ell(u^{D-i}v^i)=c_i$. The windows below say precisely that $\ell$ vanishes on $G S_{D-k}$. Split the dual of the quotient into local duals and use independence of the intersection basis. A root of multiplicity $l_p$ contributes orders $0,\ldots,l_p-1$ of $V(u,v)=\sum_i u^{D-i}v^iF_i$ in a local coordinate. Exchange the variables at infinity.
=\sum_{i=0}^k g_i c_{i+j}=0\qquad 0\le j\le D-k

2:1 472 極小消去式の個数 / Counting minimal annihilators
根の個数を固定し、割り切り関係で極小なものに絞る。二つの消去式の最小公倍式の次数が $D+1$ 以下なら、両者の倍数空間の和は最大公約式の倍数空間を尽くす。多数の場合には、各根の重複度を割り当ててこの次元計算を拡張し、極小性に反する部分族を得る。
Pass to minimal divisors. If the least common multiple of two annihilators has degree at most $D+1$, the sum of their spaces of multiples fills the space of multiples of the gcd. For a larger family the proof allocates root multiplicities across the forms and applies a rank bound to extract a subfamily contradicting minimality.

3 714 積の係数の位置 / Locating a coefficient of a power
$P=\sum a_i z^i$ で $H=\sum_b i_b$ を指定する。付値で重み付けした係数の上側の面を取り、その両端を使って平均次数 $H/m$ を挟む。積の中央の一係数は相殺し得るが、面上の剰余多項式のべきには長い空白を作れない。
Fix $H=\sum_b i_b$ for $P=\sum a_i z^i$. Choose a supporting face of the weighted coefficients bracketing $H/m$. The coefficient at the exact target can cancel. Passing to the residue polynomial on the face bounds the length of the gap and supplies a nearby coefficient.
=\exists h,\quad |h-H|\le d,\quad v([z^h]P^m)\ge\prod_b v(a_{i_b})

4:2,3 789 剰余体への還元 / Reduction to the residue field
正規化した $d$ 次式 $f$ に対し $\ell(f^m Q)$ を余次数の全単項式 $Q$ で調べる。還元後はすべて零なので極小因子が存在する。その根の近くで係数の窓を使うと、どの低次テイラー係数が小さくなければならないかまで分かる。
Test $\ell(f^m Q)$ against every monomial of complementary degree for normalized $f$ of degree $d$. All tests vanish after reduction. Extract a minimal factor, then use the coefficient window near its roots to control the low Taylor orders needed there.

5:4 1005 有限逆定理の二つの結論 / The two alternatives in the finite inverse theorem
$md\le(1-\rho)D$ とし、積の測定 $B_Q$ の対数評価の最大を $M$ とする。両結論が偽なら各候補から上界を破る係数を一つ選べる。付値ごとの判定を一因子ずつ置換する積の評価に移すと、少なくとも一つは下の上界を満たし矛盾する。第二の場合に必要な次数は各根で $i<d\,m_p(G)/D$ である。
Let $md\le(1-\rho)D$ and let $M$ be the largest log value of a product measurement $B_Q$. If both alternatives fail, choose a violating coefficient for each candidate. The valuation criterion and a one-factor replacement bound force at least one chosen coefficient below the bound. In the second alternative only orders $i<d\,m_p(G)/D$ are required.
=B_*=\frac{M}{m}+\lfloor1/\rho\rfloor\log_2(d+1)

6 1152 調和模型のブロック制限 / Harmonic block restrictions
台を小さい調和ブロックと余りに分け、各軸をブロックごとの積に制限する。交差数が加法的なので、余りの交差型を指定して係数列をずらした測定を取り出せる。逆向きの評価では異なる次数を混ぜた小ブロックの積を、大きな模型の近傍の係数で抑える。
Split the ground set into harmonic blocks and a remainder. Restrict all three legs to products across blocks. Intersection indices add, so choosing a type on the remainder extracts a shifted measurement. In the other direction, bound a mixed product of small-block orders by coefficients in a nearby window of the larger model.
=\phi(B_Q)\le\phi(T)

7:3,6 1415 極限関数と凹性 / Limits and concavity
次数 $\lfloor sD\rfloor$ までの最大値を取る。正の割合では、ほぼ最適な有限ブロックを反復して下極限を引き上げる。割合が零に近い部分は評価値と短い展開を別に比較する。二つの次数を任意の有理比で混ぜると、窓の幅の損失は反復回数で割って消え、凹性が従う。
Take the maximum through order $\lfloor sD\rfloor$. Repeating a nearly optimal finite block raises the lower limit at positive fractions. Compare evaluations separately with short prefixes near zero. Mixing two orders in rational proportions and dividing out the bounded window loss gives concavity.
=b_\phi(\alpha,p,s)=\lim\frac1N\log_2\max_{i\le sD}\phi(X_{p,i})

8:1,5,6,7 1512 一点での変分原理 / Optimization at a fixed spectral point
上界は初期テイラー係数の張る空間から従う。高々 $D$ 項の和による損失は対数を $N$ で割ると消える。下界では有限逆定理を調和ブロックに適用する。全係数が小さければ共通の終値で十分であり、そうでなければ復元した消去式の重複度を極限関数に移す。
The span gives the upper bound, since summing at most $D$ terms costs a vanishing normalized logarithm. For the lower bound apply the finite inverse theorem to harmonic blocks. If all orders are small the common terminal value suffices. Otherwise transfer the recovered multiplicities to the limiting profiles.
=E_{\phi,D}(c)=\min_{G}\max_{p:G(p)=0} b_\phi(\alpha,p,m_p(G)/D)

9 1572 有限個のスペクトル点での近似 / A finite spectral approximation
固定した点の近傍で、有限配列の評価の連続性を長い語の不変配列に対する片側不等式に持ち上げる。コンパクト性で有限部分被覆を取る。比較する点を選ぶと、入力とすべての中心のテイラー係数に同じ点が使える。
Lift continuity on finite arrays to a one-sided inequality for long invariant arrays on words. Compactness gives a finite subcover. Once a comparison point has been chosen, it controls both the input and all Taylor coefficients at every centre.

10:8,9 1701 三種のランクの指数 / The exponent for three ranks
有限集合上では点ごとの誤差の最大も零に収束する。両側の上限をこの集合に移し、漸近ランクのスペクトル表示と不変形式のランク比較を適用する。復元した消去式は点によって変わるので、上限を取るのは最小化の後である。
On the finite comparison set the largest pointwise error still tends to zero. Transfer both suprema to that set, then apply spectral attainment of asymptotic rank and the invariant rank comparison. The recovered annihilator may depend on the point, so minimization precedes the supremum.
=\frac{\log_2 r(T)}{N}=\mathcal E_D(c)+o(1)\qquad\mathcal E_D(c)=\sup_\phi E_{\phi,D}(c)

11:1,7,8 1762 閾値を一つの消去式に変える / One test at a fixed threshold
$y<g_\phi$ に対して $b_p(s)=b_\phi(\alpha,p,s)\le y$ を満たす最大の $s$ を $\sigma_p$ とし、該当する有限個の中心を集める。総和が一以上なら各長さに一を足した展開が全空間を張り、終値が $y$ を超えることに反する。各中心で許す最大重複度を一つの積に集めれば、許される消去式はすべてその約数である。
At each eligible centre take the largest fraction $\sigma_p$ with $b_\phi(\alpha,p,s)\le y$. There are finitely many. If their sum reached one, adding one coefficient per centre would span the whole space below the terminal value. Collect the maximum allowed multiplicities in a product. Every admissible annihilator divides it, and the product itself is admissible when its degree is positive.
=C=\prod_p L_p^{\lfloor D\sigma_p\rfloor}\qquad E_{\phi,D}(c)\le y\iff\ell(C S_{D-\deg C})=0

12:1 1911 一つの添字の消去 / Eliminating a single index
$g(x)=G(1,x)$ とし、非零根に対応する相異なる一次因子の積を $A$ とする。新しい列に $gA$ の窓を作用させると、旧列を下の多項式で試すことになる。各根の重複度から $g\mid xAg'$ であり、商の次数の増加は高々 $r$。零と無限遠の重複度を保ったまま添字 $a$ だけを消せる。
Write $g(x)=G(1,x)$ and let $A$ be the product of the distinct linear factors at nonzero roots. Testing the new list against $gA$ tests the original against the polynomial below. Root multiplicities give $g\mid xAg'$, with at most $r$ extra degrees. This deletes index $a$ while preserving the orders at zero and infinity.
=x^j\bigl(x(gA)' +(j-a)gA\bigr)

13:12 1930 最後の一点と係数の空白 / The last surviving entry
両端の長さを $e,f$ とし、$e\le i\le D-f$ の非零項を一つ残す。残りを消すと $H=gA^{w-1}$ の形式次数は $k'=k+(w-1)r$。窓条件は残した添字を末尾とする $D+1-k'$ 個の連続した係数の消滅を強いる。これが $r$ 以上なら $H\mid AxH'$ と $A(0)\ne0$ から、その先も零になり、$\deg H=k'-f$ と矛盾する。
Let the endpoint lengths be $e,f$ and retain one occupied $i$ in $[e,D-f]$. Eliminating the others gives $H=gA^{w-1}$ of formal degree $k'=k+(w-1)r$. The windows force a run of $D+1-k'$ zeros ending at coefficient $i$, with negative indices counted as zero. If its length is at least $r$, the relation $H\mid AxH'$ and $A(0)\ne0$ propagate the gap, contradicting $\deg H=k'-f$.

14:13 1970 整数下界に達する例 / Attaining the integer bound
両端を除いた長さを $n\ge rm+1$ とする。内部の添字を零から数え、$ra+r-1$ にだけ $\binom{a}{m-1}$ を置く。$G=v^eu^f(v^r-u^r)^m$ の窓は刻み $r$ の $m$ 階差分であり、パスカルの恒等式で消える。最初の $m-1$ 個を除く指定位置がすべて非零である。
Number the $n\ge rm+1$ interior positions from zero. Put $\binom{a}{m-1}$ at $ra+r-1$ and zero elsewhere. The windows of $G=v^eu^f(v^r-u^r)^m$ take the order-$m$ difference with stride $r$, which vanishes by Pascal’s identity. All designated positions after the first $m-1$ are occupied.

15:11,13 2004 疎な台を両端に閉じ込める / Forcing support into the endpoints
終値より低い閾値を固定すると、許容中心数には一様な上限があり、総長 $k$ は $(1-\eta)D$ 以下になる。従って $|S|$ が十分小さい割合なら $k+r|S|\le D$ である。実際の費用を閾値に選ぶと内部に一点も置けず、逆に両端が台を覆えば各座標をそのまま取れる。
Fix a threshold below the top. The number of eligible centres stays bounded and the total length satisfies $k\le(1-\eta)D$. For a sufficiently small support fraction this gives $k+r|S|\le D$. At the actual cost threshold no interior entry can remain. Conversely the two endpoint spans contain each covered coordinate separately.

16:10,15 2038 疎な和の指数 / The sparse rank law
両端での必要次数を $D$ で割る際のずれは高々 $1/D$。連続性で吸収し、終値付近では許した誤差の範囲で比較する。有限近似に用いる各点で許容台の割合を決め、その最小値を取る。最後に同じ評価を単一項にも適用して極限関数を消去する。
Passing to relative order at either endpoint incurs at most $1/D$ of rounding, absorbed by continuity. Near the top use the prescribed tolerance. Take the smallest permissible support fraction over the finite comparison set. Applying the same estimate to individual basis elements eliminates the profiles.
=L(s)=\sup_\phi\min\{b_\phi(\alpha,0,s),b_\phi(\alpha,\infty,1-s)\}
=\frac1N\log_2 R(T)=\max_{i\in S}L(i/D)+o(1)

17:7,11,16 2091 単一項の極大区間 / The plateau of a single term
各関数が終値に達する最初の割合を $\tau_p$ とする。長さの評価から $\tau_0+\tau_\infty\le1$ なので、両方が終値に達する区間が存在する。左側では零での展開が、右側では無限遠での逆順の展開が最小値を与える。凹性の主張は上限を取る前の関数についてである。
Write $\tau_p$ for first attainment of the terminal value. The length estimate gives $\tau_0+\tau_\infty\le1$, so the two plateaux overlap. On the left the expansion at zero controls the minimum. On the right it is the reversed expansion at infinity. Concavity here is asserted before taking the supremum.

18:2,10,11 2118 代数的中心への制限 / Restriction to algebraic centres
通常ランクは $\overline{\mathbb Q}$ を固定する体自己同型で不変である。共役した入力すべてに同じ閾値検査を適用して元に戻すと、検査式の全共役が消去式になる。極小因子の有限リストに現れる超越根を避けて共役を選ぶと、リスト中のある因子は代数的な根だけをもつ。
Ordinary rank is invariant under automorphisms fixing $\overline{\mathbb Q}$. Apply one threshold test to every conjugate input and transport back. Every conjugate test annihilates the original input. Move transcendental roots away from the finite list of minimal divisors. A divisor on that list must then use algebraic roots alone.

19:9,11 2290 すべての入力に共通の最大化点 / Common maximizers for all inputs
零を加えた sublevel set は窓検査の核の共通部分なので、異なる非零の水準は次元とともに増える。現在の部分空間で最大費用 $\beta$ の入力を選び、上半連続性とコンパクト性で最大化点を取る。その点で費用が $\beta$ 未満の部分空間に降りると次元は真に減り、除いた入力はすべて今の点で最大化される。
After adjoining zero, sublevels are intersections of kernels. Strictly increasing attained levels force dimension growth. Choose an input of maximal cost $\beta$ in the current subspace and attain it by upper semicontinuity and compactness. Restrict to the strict sublevel at this point. Dimension drops and the recorded point maximizes every discarded input.

20:19 2305 有理数体への降下 / Descent of the flag to the rationals
自己同型で係数とスペクトル点を同時に移す。点全体が共役で閉じるので、上限と各 sublevel set は不変になる。行簡約形の一意性からその成分は有理数であり、入れ子の部分空間に沿って基底を延長する。有限次数で厳密なのはこの変分値の等式である。
Transport coefficients and spectral points together. Closure of the full family under conjugation makes the supremum and every sublevel invariant. Uniqueness of reduced row echelon form forces rational entries. Extend a basis along the nested spaces. The finite-degree equality is exact for the variational value.
=\mathcal E_D\left(\sum_j a_jv_j\right)=\max_{j:a_j\ne0}\lambda_j

21:10,20 2356 密な台でも相殺を抑える条件 / A dense family without exponent loss
各非零係数を一つだけ取り出す $\mathbb Q$ 線形汎関数を座標ごとに作用させる。有理基底をもつ sublevel set はこの操作で保たれるので、入力を含めば各座標ベクトルも含む。逆方向は線形性で、変分公式がこれを三種のランクへ移す。
Apply a rational linear functional coordinatewise to isolate any one occupied coefficient. A subspace with rational generators is stable under this operation. Membership of the input forces membership of every occupied coordinate vector. Linearity gives the converse and the variational estimate transfers the equality to all three ranks.

22:1 617 打ち切り位置での障害 / The obstruction at a cutoff
$c_j=\lambda^j(a)_j/(b)_j$ を $J$ まで使い、その後は零とする。$\lambda(a)_{J+1}(b)_J(b-a)_J\ne0$ とする。隣接する係数の比から窓条件を変形し、$0,\lambda$ 以外の相異なる有限根を $r$ 個とすると、$D-k\ge2r+1$ で零点の位数が $J$ 以下の消去式を排除できる。逆向きは台から直ちに従う。
Use $c_j=\lambda^j(a)_j/(b)_j$ through $J$ and zero thereafter, assuming $\lambda(a)_{J+1}(b)_J(b-a)_J\ne0$. The adjacent coefficient ratio transforms the window equations. With $r$ distinct finite roots outside $0,\lambda$, the gap $D-k\ge2r+1$ rules out annihilators of order at most $J$ at zero. The converse follows from support.

23:10,11,22 2441 逆数とカタラン数の和 / Reciprocal and Catalan sums
終値に近ければ誤差内で十分である。それ以外では共通検査式の次数には線形の余裕があり、根の個数は有界なので上の障害が効く。従って零での初期展開だけで全区間を覆う必要がある。$(a,b,\lambda)=(1,2,1)$ と $(1/2,2,4)$ を代入し、点ごとの評価を一様化する。
Close to the terminal value the tolerance suffices. Otherwise the common test has linear degree slack and boundedly many distinct roots, so the cutoff obstruction applies. The initial segment at zero must cover the entire prefix. Substitute $(a,b,\lambda)=(1,2,1)$ and $(1/2,2,4)$ and pass to the uniform estimate.
`,{
  "1":["$G$ が係数列を消去することと、根の重複度に等しい個数の初期テイラー係数が $T$ を張ることは同値である。","A form $G$ annihilates the list exactly when the initial Taylor segments prescribed by its root multiplicities span $T$.",[["annihilates_iff_spechtJets","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/SpechtJets.lean#L60"],["spechtJets_independent","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/SpechtJets.lean#L48"]]],
  "2":["次数が $(1-\\rho)D$ 以下で相異なる根が高々 $d$ 個の極小消去式は、大きな $D$ で正規化を除き高々 $\\lfloor1/\\rho\\rfloor$ 個である。","For large $D$, at most $\\lfloor1/\\rho\\rfloor$ normalized minimal annihilators have degree at most $(1-\\rho)D$ and at most $d$ distinct roots.",[["minimal_card","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/MinimalBound.lean#L102"],["minimal_list","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/MinimalBound.lean#L123"]]],
  "3":["次数 $d$ の多項式の $m$ 乗には、選んだ $m$ 個の次数の和から距離 $d$ 以内に、積の評価値を下回らない係数がある。","In the power $P^m$, a coefficient within $d$ of the chosen sum of orders has valuation size at least the product of the chosen sizes.",[["mixed_window","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/MixedWindow.lean#L68"],["mixed_coefficient_window_residue","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/MixedWindow.lean#L123"]]],
  "4":["全単項式測定が付値の単位未満なら、還元した $\\bar f^m$ は候補リストの極小消去式を因子にもつ。","If all monomial measurements are below the valuation unit, the reduction $\\bar f^m$ has a minimal annihilator from the finite list as a divisor.",[["minimal_valuation_list","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/ResidueList.lean#L14"]]],
  "5":["全テイラー係数が上界を満たすか、必要な係数だけがその上界を満たす短い消去式が存在する。","Either every Taylor coefficient meets the bound or a short annihilator selects only coefficients meeting it.",[["product_log","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/ProductLog.lean#L23"],["finite_inverse","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/FiniteInverse.lean#L17"]]],
  "6":["積の各測定のスペクトル値は元の不変形式の値以下である。","Every product measurement has spectral value at most that of the original invariant form.",[["monomial_price","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/BlockTest.lean#L21"],["mixed_coefficient_transfer","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/MixedPrice.lean#L68"]]],
  "7":["固定した中心とスペクトル点で、初期テイラー係数の最大値の指数は連続な凹関数に収束する。","At each centre and spectral point the exponent of the largest Taylor value in a prefix converges to a continuous concave profile.",[["jet_profile","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/LimitComplete.lean#L24"],["envelope_concave","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/ProfileConcavity.lean#L85"]]],
  "8":["固定した $\\phi$ での指数は、各消去式の各根に対するコストの最大値を最小化した値に一様に近づく。","For fixed $\\phi$ the exponent approaches the minimum, over annihilators, of the largest root cost, uniformly in the list.",[["Sizes.fixed_variation","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/FixedConclusions.lean#L18"]]],
  "9":["有限アルファベットを固定すると、十分長い全置換不変配列の評価を有限個の点で片側から一様近似できる。","For a fixed alphabet, finitely many points approximate spectral evaluations from above within tolerance for all sufficiently long permutation-invariant arrays.",[["finite_approximation","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/Variational.lean#L17"],["one_sided","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/Net.lean#L51"],["spectral_maximum","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/FullSpectrum.lean#L30"]]],
  "10":["変分値 $\\mathcal E_D(c)$ は漸近ランクから通常ランクまでの全量の正規化対数を一様に近似する。","The variational value $\\mathcal E_D(c)$ uniformly approximates normalized log values from asymptotic rank through ordinary rank.",[["variational","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/Variational.lean#L29"],["rank_variational","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/Variational.lean#L45"],["border_variational","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/Variational.lean#L53"],["asymptotic_variational","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/Variational.lean#L61"]]],
  "11":["終値 $g_\\phi$ 未満の閾値では、一つの窓検査の核が費用の sublevel set を与える。","Below the terminal value $g_\\phi$, the kernel of a single window test gives the cost sublevel with zero adjoined.",[["threshold_window","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/FixedConclusions.lean#L41"],["shares","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/FixedConclusions.lean#L29"],["shares_le","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/QuantitativeShares.lean#L60"]]],
  "12":["$c_i$ を $(i-a)c_i$ に置き換えると、消去式の次数を相異なる非零有限根の数 $r$ だけ増やせばよい。","Replacing $c_i$ by $(i-a)c_i$ increases the required annihilator degree by at most the number $r$ of distinct finite nonzero roots.",[["Annihilates.shifted_euler","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/SparseFiniteEuler.lean#L34"],["interior_of_window_term","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/SparseFiniteEuler.lean#L54"]]],
  "13":["全長 $k$ の展開で、両端の区間を除いた非零項数 $w$ は零か、$rw>D+1-k$ を満たす。","For total Taylor length $k$, the number $w$ of occupied interior indices is zero or satisfies $rw>D+1-k$.",[["interior_singleton_gap","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/SparseFiniteEuler.lean#L68"],["interior_obstruction","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/SparseFiniteEuler.lean#L88"],["sparse_span_bound","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/SparseFinite.lean#L119"]]],
  "14":["単位根を中心に選ぶと、正の内部台の最小値 $\\lfloor(D+1-k)/r\\rfloor+1$ が実現する。","Centres at roots of unity attain the positive support bound $\\lfloor(D+1-k)/r\\rfloor+1$.",[["sparse_integer_bound","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/SparseFiniteSharp.lean#L208"],["sparsePower_sharp","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/SparseFiniteSharp.lean#L215"]]],
  "15":["固定した点で終値から一定幅だけ低く、台の割合が十分小さければ、費用は両端の展開だけで決まる。","At fixed spectral point, sufficiently sparse inputs a fixed distance below the top have cost determined solely by the endpoints.",[["sparse_cost_eq","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/SparseCost.lean#L30"],["sparse_cost_alternative","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/SparseCost.lean#L54"]]],
  "16":["非零項数が $o(D)$ なら、三種のランクで和と最大項の正規化対数の差が一様に零へ収束する。","For $o(D)$ occupied indices, the normalized log rank of the sum differs uniformly from that of its largest term by a vanishing amount for all three ranks.",[["sparse_rank","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/SparseLimit.lean#L71"],["sparse_border","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/SparseLimit.lean#L76"],["sparse_asymptotic","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/SparseLimit.lean#L81"]]],
  "17":["固定した $\\phi$ で両端の関数の最小値は凹で、極大区間は $[\\tau_0,1-\\tau_\\infty]$ である。","At fixed $\\phi$ the minimum of the two endpoint profiles is concave with maximum interval $[\\tau_0,1-\\tau_\\infty]$.",[["endpointProfile_top_iff","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/ProfileConcavityEndpoints.lean#L30"],["endpointProfile_concave","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/ProfileConcavityEndpoints.lean#L81"],["endpointProfile_strictMonoOn","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/ProfileConcavityEndpoints.lean#L67"],["endpointProfile_strictAntiOn","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/ProfileConcavityEndpoints.lean#L73"]]],
  "18":["消去式の根を代数的な点に限っても、スペクトル全体での上限の変化は一様な $o(1)$ である。","Restricting roots to algebraic centres changes the supremum over spectral points by a uniform $o(1)$.",[["algebraic_rank","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/Algebraic.lean#L44"],["algebraic_dominating_quantitative","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/QuantitativeSharesAlgebraic.lean#L58"]]],
  "19":["次数 $D$ を固定すると、高々 $D+1$ 個の共通の点で全入力の変分値を実現できる。","At fixed degree at most $D+1$ common spectral points attain the variational value for every input.",[["cost_flag","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/FiniteCostCompression.lean#L16"],["common_maximizers","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/FiniteCostCompression.lean#L47"],["exact_compression","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/FiniteCostCompression.lean#L58"]]],
  "20":["変分値の sublevel set は有理数体上で定義され、適合基底での最大の非零座標重みが変分値に等しい。","The variational subspaces are rational, and in an adapted basis the largest occupied weight equals the variational value.",[["fullCost_conjugate","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/RationalFlagCost.lean#L25"],["rational_costSpace","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/RationalFlagCost.lean#L58"],["finite_weighted_flag","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/FiniteCostFlag.lean#L37"]]],
  "21":["非零係数が有理数体上で一次独立なら、台の大きさによらず最大項の指数が残る。","Rationally independent nonzero coefficients retain the largest occupied exponent with no restriction on support size.",[["independent_cost","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/IndependentApplications.lean#L18"],["independent_ranks","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/IndependentApplications.lean#L67"],["geometric_ranks","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/IndependentApplications.lean#L55"]]],
  "22":["上昇階乗比を $J$ で打ち切ると、所定の次数条件の下で消去式は零に $J+1$ 重以上の根をもつ。","For truncated rising-factorial ratios, under the degree condition an annihilator must vanish at zero to order at least $J+1$.",[["rising_annihilates_iff","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/Truncated.lean#L17"],["rising_mem_spechtJets_iff","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/Truncated.lean#L27"]]],
  "23":["逆数係数でもカタラン係数でも、打ち切り位置までの最大のランク指数が一様に実現する。","Reciprocal and Catalan coefficients attain the largest rank exponent through the cutoff uniformly in that cutoff.",[["cost_prefix_exact","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/TruncProfile.lean#L24"],["Cut.rising_rank","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/TruncProfile.lean#L58"],["Sizes.moving_rank","https://github.com/ixixi/specht-rank-exponents/blob/6413b69e39e62f45ceb38f2d85478657ce981330/SpechtRankExponents/TruncMoving.lean#L21"]]]
});
Proofs.highlight('specht',[
  ["10","全係数列に対する変分公式 · 定理16.2","A variational formula for arbitrary lists · Theorem 16.2","係数列を消去する斉次多項式 $G$ を選びます。根 $p$ の重複度 $m_p$ は、基底から作る曲線をその点で何項まで展開するかを表します。スペクトル点 $\\phi$ ごとに展開の指数 $b_\\phi$ の最大値を最小化します。点ごとに異なる $G$ を選べます。","Choose a homogeneous recurrence polynomial $G$ for the list. The root multiplicity $m_p$ specifies how many Taylor terms to use at $p$ on the curve of basis forms. Minimize the largest prefix exponent $b_\\phi$ separately for each spectral point $\\phi$. The minimizing recurrence can vary with the point.","\\frac{\\log_2 R(T)}N=\\sup_\\phi\\min_G\\max_{p:G(p)=0} b_\\phi(\\alpha,p,m_p/D)+o(1)"],
  ["13","疎な台の鋭い下界 · 定理18.1","A sharp finite support bound · Theorem 18.1","展開の総長を $k$、零と無限遠以外の中心数を $r$ とします。両端の展開で覆われない区間に非零係数が一つでもあれば、その個数 $w$ には下界があります。下の図は等号に最も近い整数値を実現する例です。","Let $k$ be the total Taylor length and $r$ the number of centres other than zero and infinity. Count the occupied positions outside the endpoint intervals. A single such position forces a minimum population $w$. The figure below attains the integer bound.","w>0\\quad\\Longrightarrow\\quad rw>D+1-k"],
  ["20","共通のスペクトル点と有理数体上の旗 · 定理20.1","Common spectral points and a rational flag · Theorem 20.1","固定した $D$ では、全入力に対し高々 $D+1$ 個の共通の点で変分値を実現できます。変分値が閾値以下の入力に零を加えると、有理数体上で定義される入れ子の部分空間が得られます。この等式は変分値について厳密で、実際のランク指数との間には $o(1)$ の誤差があります。","At fixed $D$, at most $D+1$ common points suffice for all inputs. Adjoin zero to each sublevel of the variational value. The resulting nested subspaces admit a rational basis adapted to the whole chain. This statement is exact for the variational value. The rank comparison retains an $o(1)$ error."],
  ["21","係数が有理数体上で一次独立な場合 · 系20.2","Rationally independent coefficients · Corollary 20.2","非零係数が有理数体上で一次独立なら、台の大きさを制限せずに最大項の指数を保てます。例えば超越数 $z$ のべき $1,z,\\ldots,z^J$ を係数に取れます。","When the occupied coefficients are linearly independent over the rationals, even a full list retains the largest occupied exponent. One example uses $1,z,\\ldots,z^J$ for a transcendental $z$."],
  ["23","逆数係数とカタラン係数 · 定理21.2","Reciprocal and Catalan coefficients · Theorem 21.2","打ち切り位置 $J$ を自由に動かしても、その範囲の最大の指数に達します。比 $J/D$ が収束する必要もありません。","Both families attain the largest exponent in the prefix, uniformly over the cutoff $J$. Even the ratio $J/D$ need not converge.","c_j=\\frac1{j+1}\\qquad c_j=\\frac1{j+1}\\binom{2j}{j}"]
]);

Proofs.add('generator','bd3daad0859b33d92f8407037dd1f129b24d930e',{"generator":"paper/main.tex"},String.raw`
出現条件から共有添字のグラフを作り、入力と共通生成の指数を別々に評価します。3軸では三角形の辺の重複度だけで最適化できます。
Pass from incidence constraints to graphs of shared indices. Price the input and its simultaneous generator separately, then optimize three edge multiplicities.

1 456 閉じた閾値での線形包 / The closed-threshold span
局所展開で現れる極大な共有指定を抽出し、その費用を入力で抑える。逆向きには許された指定を実現する入力を構成し、境界での等号も含める。
Extract maximal shared requests from the local expansion and bound their cost by the input. Realize the allowed requests in the reverse direction, retaining equality at the threshold.
閾値を満たすテンソル同士の和は閾値を超えてよい。生成元が覆うべきものはその線形包だからである。そこで型の係数を一つずつ取り出し、許される型の集合がちょうどどの基底ベクトルを残すかを判定する。
Two eligible tensors can sum to a tensor above the threshold. A common generating set must nevertheless span that sum. Extracting the type coefficients one at a time identifies exactly which basis vectors survive passage to the span.

2 646 全出現回数の同時復元 / Simultaneous recovery
上界では中心から各軸へ文字数を配り、下界では独立に選べる切片を取り出す。同じ星を両側に出すことで指数の差を消す。
Broadcast counts from the center to obtain the upper bound. For the reverse bound select independent slices, recovering the same star structure on the exponent scale.
文字数の選択ごとに補助軸に独立なラベルを置く。ラベルで縮約すれば各入力を復元でき、一つの分解が共通生成系を与える。逆向きには共通生成系の係数をラベルのベクトルとしてまとめ、同じ数の項で補助軸付きテンソルを復元する。
Give each content choice an independent label on an auxiliary leg. Contraction recovers the individual inputs, so one decomposition supplies common generators. Conversely collect the coefficients of each generator into a vector of labels to reconstruct the augmented tensor with the same number of terms.

3:1,2 1558 指数の上包絡線 / The exponent envelope
共有添字を参加する軸の集合ごとに分類する。固定予算で必要な型を有限化し、整数の基準値と三角形を含む型の改善分を比較する。
Group shared indices by participating legs. A fixed budget leaves finitely many relevant types. Compare the integer baseline to the gain from configurations containing a triangle.

4 1979 三辺の最適化 / Optimizing the three sides
辺の重複度を $x\ge y\ge z$ とする。三角形の price から $x+y$ を引いた増分を $g$ とすれば、残りの予算は3軸すべてで共有する添字の個数に割り当てられる。
Order the edge multiplicities as $x\ge y\ge z$. Subtract $x+y$ from the triangle price to obtain the gain $g$. The remaining budget buys an integral number of three-way indices.
=g(x,y,z)=\frac{\max\{0,(x+y)z-xy\}^2}{4xyz}\quad(z>0)

5:3,4 1786 二重三角形 / The doubled triangle
最短辺が一重以下なら整数基準値を超えない。予算が $5$ 未満で全辺を二重以上にするには $(2,2,2)$ しかない。星を加えた上界には三角形へのグループ化で到達する。
A shortest side of at most one cannot improve the baseline. Below five, the only feasible triangle with all edges doubled or more is $(2,2,2)$. Grouping attains the upper bound after adding spokes.
=4+g(2,2,2)=9/2,\qquad 6+g(3,3,2)=49/8
`,{
  "1":["多項式閾値以下の入力が張る空間は許容された出現条件の線形包と一致する。","At polynomial thresholds the span of eligible inputs equals the span of admissible incidence tensors.",[["polynomial_span_eq","https://github.com/ixixi/common-generator-thresholds/blob/bd3daad0859b33d92f8407037dd1f129b24d930e/CommonGeneratorThresholds/Span.lean#L149"],["polynomial_hull","https://github.com/ixixi/common-generator-thresholds/blob/bd3daad0859b33d92f8407037dd1f129b24d930e/CommonGeneratorThresholds/Hull.lean#L156"]]],
  "2":["出現回数を同時に動かす費用は中心から各軸へ添字を配る星形の拡張で捉えられる。","Adding a star of shared indices accounts for simultaneous variation of the contents.",[["star_slices_upper","https://github.com/ixixi/common-generator-thresholds/blob/bd3daad0859b33d92f8407037dd1f129b24d930e/CommonGeneratorThresholds/Upper.lean#L84"],["star_slices_lower","https://github.com/ixixi/common-generator-thresholds/blob/bd3daad0859b33d92f8407037dd1f129b24d930e/CommonGeneratorThresholds/Lower.lean#L136"]]],
  "3":["指数は入力費用が予算内の型を星で拡張した費用の最大値である。","The exponent maximizes the augmented cost over types within the input budget.",[["simultaneous_rate","https://github.com/ixixi/common-generator-thresholds/blob/bd3daad0859b33d92f8407037dd1f129b24d930e/CommonGeneratorThresholds/Compare.lean#L153"],["phi_envelope","https://github.com/ixixi/common-generator-thresholds/blob/bd3daad0859b33d92f8407037dd1f129b24d930e/CommonGeneratorThresholds/VerifiedSpectrum.lean#L235"]]],
  "4":["3軸の指数は整数三つの有限最大値で決まり、跳びの位置も値も有理数になる。","On three legs a finite maximum over integer triples gives rational values and jump locations.",[["three_maximum","https://github.com/ixixi/common-generator-thresholds/blob/bd3daad0859b33d92f8407037dd1f129b24d930e/CommonGeneratorThresholds/VerifiedSpectrum.lean#L259"],["three_thresholds","https://github.com/ixixi/common-generator-thresholds/blob/bd3daad0859b33d92f8407037dd1f129b24d930e/CommonGeneratorThresholds/VerifiedThresholds.lean#L148"]]],
  "5":["3本の軸でそれぞれ2種類の文字を使う場合、二重三角形が $s=9/2$ で初めて整数基準値を超える。","With three binary alphabets the doubled triangle first beats the integer baseline at $s=9/2$.",[["phase_binary","https://github.com/ixixi/common-generator-thresholds/blob/bd3daad0859b33d92f8407037dd1f129b24d930e/CommonGeneratorThresholds/VerifiedSpectrum.lean#L300"]]]
});
Proofs.highlight('generator',[
  ["3","任意の固定した多項式閾値での費用","The common cost at every polynomial threshold","有限個の許容型 $H$ に共通の係数軸を付加した型を $H^+$ とします。全入力を生成する費用は、実際の幅 $N$ での付加後の通常ランクの最大値と定数倍の範囲で一致します。","For a fixed exponent $s$, augment each admissible incidence type $H$ by a common coefficient leg. The cost of spanning the entire sublevel set is within constant factors of the largest ordinary rank of these augmented tensors at width $N$.","M_N(N^s)\\asymp\\max_{H\\in\\mathcal H_s}R(G_{H^+}(N))"]
]);

Proofs.add('invariant','05f5f02b7e08c25cb0798458796f7d1939894f92',{"invariant":"paper/main.tex"},String.raw`
小さいランクから局所性を引き出し、共有添字を抽出して相対誤差を制御します。その後で閾値ごとの有理空間を一列に並べます。
Locality and shared-index extraction control the relative loss. Rational spaces for successive thresholds then fit into one ordered basis.

1 794 一様な絶対評価 / Uniform absolute control
ブロック座標で積の次数損失を抑え、増加率を有限格子に離散化する。有限個の型の誤差を同時に吸収して長さに関する一様評価を得る。
Control degree loss in products in block coordinates and discretize growth rates on a finite grid. Absorb the finitely many errors at one common length scale.

2 1374 出現条件への展開 / Expansion in incidence tensors
頻出文字を各軸の基準にする。局所性から少数の位置の条件で書き、位置を同時置換して指定の型ごとに和をまとめる。
Choose a frequent reference letter on each leg. Locality reduces entries to tests on a few positions. Symmetrizing those positions collects terms by request type.

3:2 1556 共有添字を取り出す / Extracting shared indices
基準文字を置ける余地を確保し、指定の有無を差分で検出する。要求を欠く項が消えるので、重なった台から極大項を分離して下界を得る。
Reserve positions for the reference letters and take differences that detect each request. Terms missing a request vanish, isolating a maximal term despite overlaps of supports.
極大な要求を一つ固定し、その各位置で文字を指定した評価と指定しない評価の差を取る。指定に依存しない項は対になって消える。より大きい要求は極大性で存在しないので、残る共有添字のテンソルを元の入力から制限で取り出せる。
Fix a maximal request. At each requested position difference the evaluations with and without the letter constraint. Terms independent of the constraint cancel in pairs. Maximality rules out larger surviving requests, exposing the shared-index tensor as a restriction of the input.

4:1,3 1806 相対評価 / Relative comparison
大きい増加率には絶対評価が効く。小さい領域では展開のコストと抽出下界を同じ型で照合し、損失を長さから対数ランクの尺度に移す。
The absolute estimate suffices at large growth rates. At smaller rates match the expansion cost to the extraction lower bound for the same profiles, measuring loss on the log-rank scale.

5:2,4 1853 有理降下と順序付け / Rational descent and ordering
二進閾値ごとに指定型の数は対数閾値の多項式で抑えられる。有理降下後に各層の生成系から独立な項だけを順に残し、最後に基底へ延長する。有界な閾値は共通の一項で処理する。
At dyadic thresholds the number of request types is polynomial in the log threshold. Descend to rational generators, retain independent terms in layer order and complete the basis. Bounded thresholds eventually need just one term.
=j>\lfloor\alpha_K(X)^{1+\delta_N}\rfloor\ \Longrightarrow\ \ell_j(X)=0
各文字数型の指示関数を軸ごとに取り、その外積を作ると、台が互いに素な $L_N$ 個の不変な純テンソルになる。これが下界である。上界で有理数上の座標を固定するのは、体を拡大するたびに基底の順序を選び直す自由を排除するためである。
Tensor together the indicators of a content class on each leg. This gives $L_N$ invariant pure tensors with disjoint supports, proving necessity. Fixing rational coordinate forms in the upper bound prevents the order of the basis from depending on a later extension of scalars.
`,{
  "1":["固定文字集合なら $R(X)\\le 2^{o(N)}\\alpha_K(X)$ が不変入力全体で成立する。","For fixed alphabets, $R(X)\\le 2^{o(N)}\\alpha_K(X)$ holds uniformly on invariant inputs.",[["uniform","https://github.com/ixixi/invariant-tensor-rank/blob/05f5f02b7e08c25cb0798458796f7d1939894f92/InvariantTensorRank/Uniform.lean#L47"],["polynomial_expansion","https://github.com/ixixi/invariant-tensor-rank/blob/05f5f02b7e08c25cb0798458796f7d1939894f92/InvariantTensorRank/FiniteRates.lean#L122"]]],
  "2":["漸近ランクが $2^j$ 未満なら必要な文字指定の重複度は $O(j)$ に抑えられる。","Below asymptotic rank $2^j$ the multiplicities of letter requests are $O(j)$.",[["locality","https://github.com/ixixi/invariant-tensor-rank/blob/05f5f02b7e08c25cb0798458796f7d1939894f92/InvariantTensorRank/Locality.lean#L99"],["expansion","https://github.com/ixixi/invariant-tensor-rank/blob/05f5f02b7e08c25cb0798458796f7d1939894f92/InvariantTensorRank/Multiplicity.lean#L89"]]],
  "3":["極大な指定型の共有添字テンソルが符号付き局所和から復元できる。","Signed local sums recover the shared-index tensor of a maximal request type.",[["unlabelled_lower","https://github.com/ixixi/invariant-tensor-rank/blob/05f5f02b7e08c25cb0798458796f7d1939894f92/InvariantTensorRank/Unlabelled.lean#L183"]]],
  "4":["出現回数を固定すると $R_K(X)\\le\\alpha_K(X)^{1+o(1)}$ となる。","At fixed contents, $R_K(X)\\le\\alpha_K(X)^{1+o(1)}$.",[["relative","https://github.com/ixixi/invariant-tensor-rank/blob/05f5f02b7e08c25cb0798458796f7d1939894f92/InvariantTensorRank/Relative.lean#L16"],["relative_via_profile","https://github.com/ixixi/invariant-tensor-rank/blob/05f5f02b7e08c25cb0798458796f7d1939894f92/InvariantTensorRank/ProfileRelative.lean#L32"]]],
  "5":["有理数上のランク1テンソルからなる一つの基底が任意の標数零の体で同じ接頭部分の評価を満たす。","One rational rank-one basis satisfies the prefix bound over all characteristic-zero fields.",[["ordered_content","https://github.com/ixixi/invariant-tensor-rank/blob/05f5f02b7e08c25cb0798458796f7d1939894f92/InvariantTensorRank/Ordered.lean#L78"],["prefix_coordinates","https://github.com/ixixi/invariant-tensor-rank/blob/05f5f02b7e08c25cb0798458796f7d1939894f92/InvariantTensorRank/Coordinates.lean#L16"]]]
});
Proofs.highlight('invariant',[
  ["5","文字数を固定しない場合の最適な係数","The sharp overhead for unrestricted words","各軸の文字数を自由にすると、接頭部分の長さの上界に係数 $L_N$ が付きます。漸近ランクが1以下の入力だけでも、同時に張るには少なくともこの個数が必要です。","For unrestricted words the prefix bound acquires a factor $L_N$. Even just the inputs of asymptotic rank at most one require at least this many simultaneous generators.","L_N=\\prod_i\\binom{N+d_i-1}{N}"],
  ["1","体に一様なランク比較","A rank comparison uniform over fields","アルファベットを固定すると、任意の $\\epsilon>0$ に対して十分大きい $N$ で、標数零の全ての体と全ての置換不変入力に同じ比較が成立します。","Fix the alphabets and $\\epsilon>0$. For sufficiently large $N$ the same inequality holds for every characteristic-zero field and every invariant input.","R_K(X)\\le 2^{\\epsilon N}\\alpha_K(X)"]
]);

Proofs.add('flags','19fcd37d1d841d16ec8c4f426b28366a34202f38',{"flags":"paper/main.tex"},String.raw`
上界は軌道の大きさから出ます。下界では最後の座標を分離した上で、残った点から次元に相当する対角成分を回収します。
Orbit size controls the upper bound. For the lower bound isolate the last coordinate and recover a large diagonal from the remaining points.

1 190 軌道による上界 / Orbit upper bound
各交差型の和を対称な積の軌道で張る。最後に必要となる集合のサイズで軌道を数え、二項係数の比を評価する。
Span the intersection sums with orbits of symmetric products. Count the orbit at the required support size and bound the resulting binomial ratio.

2 436 最後の交差型の抽出 / Isolating the last pattern
各軸に次数 $2J$ の能動部分を設ける。対ごとの条件を同時に満たすためには最上位の型が必要であり、残る共有添字を一つのスペクトル点で評価する。
Allocate degree $2J$ on each leg. The pair conditions can hold simultaneously only in the top pattern. Evaluate the surviving shared indices at a single spectral point.
最終添字を固定する目的は、下位の係数がどれほど大きくても相殺に関与できない制限を作ることにある。各対に $J$ 個の交わりを強制する局所条件を同時に課す。下位の項では少なくとも一対で条件が不足する。
The last index specifies a restriction in which smaller coefficients cannot participate in cancellation, regardless of size. Impose the local conditions requiring $J$ common positions for each pair simultaneously. Every lower term then fails at least one pair constraint.

3 710 対角部分の確保 / Retaining a large diagonal
使わない位置から調和条件を満たす座標を選び、対角テンソルへ退化させる。多項式因子の損失すら避けることで、小さい $J$ でも比較が有効になる。
Choose harmonic coordinates on unused positions and degenerate to a diagonal. Avoiding even a polynomial loss matters when $J$ is small.
残余部分に多項式因子の損を許すと、対数で $O(\log N)$ が引かれる。$J$ が小さく $t$ が $N$ に比例する列では、これだけで本来検出したい増分が消える。このため残余対角の大きさを定数倍で保つ。
A polynomial loss on the residual block would subtract $O(\log N)$ on the log scale. With small $J$ and $t$ proportional to $N$ that alone can erase the entire gain being measured. The constant fraction in the residual diagonal is essential.

4:1,2,3 926 一様な比較 / Uniform comparison
能動部分の利得と残りの次元の損失を対数で比較する。共通のスペクトル点で積を評価してからランク間の不等式を用い、有限個の小さい場合を定数に吸収する。
Compare the active gain with the residual dimension loss on a log scale. Evaluate products at one spectral point, use the rank inequalities and absorb small sizes in the constant.
=\frac{5}{72}J\log_2(N/t)-C\le\log_2(R(T)/d)

5:2,3 1003 境界密度での指数 / Endpoint exponents
最初の層では次元と軌道が指数的に一致する。最後の層は均衡分割の評価を組み合わせ、下界の損失を $O(\sqrt{N\log N})$ に抑える。
Dimension and orbit agree exponentially on the first layer. For the last layer the balanced partition estimate reduces the logarithmic deficit to $O(\sqrt{N\log N})$.
`,{
  "1":["対称ランクは $2d(N/t)^J$ 以下である。","Symmetric rank is at most $2d(N/t)^J$.",[["rank_bounds","https://github.com/ixixi/specht-rank-separation/blob/19fcd37d1d841d16ec8c4f426b28366a34202f38/SpechtRankSeparation/Rank.lean#L120"],["orbit_spanning","https://github.com/ixixi/specht-rank-separation/blob/19fcd37d1d841d16ec8c4f426b28366a34202f38/SpechtRankSeparation/RankOrbit.lean#L201"]]],
  "2":["局所制限で $j<J$ の項を同時に消し、各対に $J$ 個の点をもつ成分を残せる。","Local restrictions kill the terms with $j<J$ while retaining a component with $J$ points per pair.",[["isolated","https://github.com/ixixi/specht-rank-separation/blob/19fcd37d1d841d16ec8c4f426b28366a34202f38/SpechtRankSeparation/StrongStandalone.lean#L18"],["credit","https://github.com/ixixi/specht-rank-separation/blob/19fcd37d1d841d16ec8c4f426b28366a34202f38/SpechtRankSeparation/SpectralCredit.lean#L96"]]],
  "3":["余った点の対角成分は必要な二項係数の定数割合を保つ。","The residual diagonal retains a constant fraction of the required binomial scale.",[["extend_minor","https://github.com/ixixi/specht-rank-separation/blob/19fcd37d1d841d16ec8c4f426b28366a34202f38/SpechtRankSeparation/OutsideMinor.lean#L40"]]],
  "4":["三つのランク比の対数は同じ $L$ の上下の一次式で挟まれる。","The logarithms of all three rank ratios lie between affine bounds in the same $L$.",[["separation","https://github.com/ixixi/specht-rank-separation/blob/19fcd37d1d841d16ec8c4f426b28366a34202f38/SpechtRankSeparation/Paper.lean#L22"],["ratio_scales","https://github.com/ixixi/specht-rank-separation/blob/19fcd37d1d841d16ec8c4f426b28366a34202f38/SpechtRankSeparation/Paper.lean#L66"],["uniform_invariant","https://github.com/ixixi/specht-rank-separation/blob/19fcd37d1d841d16ec8c4f426b28366a34202f38/SpechtRankSeparation/MatrixResults.lean#L33"]]],
  "5":["$N=6J,\\ t=2J$ では最初の層の指数は $h_2(1/3)$、最後は $1$ となる。","For $N=6J$ and $t=2J$ the first exponent is $h_2(1/3)$ and the last is one.",[["first_exponent","https://github.com/ixixi/specht-rank-separation/blob/19fcd37d1d841d16ec8c4f426b28366a34202f38/SpechtRankSeparation/Sharp.lean#L85"],["sharp","https://github.com/ixixi/specht-rank-separation/blob/19fcd37d1d841d16ec8c4f426b28366a34202f38/SpechtRankSeparation/Paper.lean#L101"],["exponential_gap","https://github.com/ixixi/specht-rank-separation/blob/19fcd37d1d841d16ec8c4f426b28366a34202f38/SpechtRankSeparation/EndpointResults.lean#L25"]]]
});
Proofs.highlight('flags',[
  ["5","同じ加群上で指数が両端に分かれる","Distinct endpoint exponents on the same module","平衡分割に関する追加評価の下で $N=6J,\\ t=2J$ とします。$F_0$ のランク指数は二進エントロピー $h_2(1/3)$ ですが、最終係数 $c_J$ が非零なら指数は1です。通常・対称・漸近ランクに共通します。","Assume the additional balanced-partition estimate and set $N=6J$, $t=2J$. The exponent for $F_0$ is the binary entropy $h_2(1/3)$. Every form with $c_J\\ne0$ has exponent one, for ordinary, symmetric and asymptotic rank alike."]
]);

Proofs.add('osculating','066c81c776d331510f1353b0af6e59d17d201faf',{"osculating":"paper/main.tex"},String.raw`
合同精度を交差条件に還元し、双対側で分割の幅から補間次数を読むと、剪断に沿う次数の不足が境界を決めます。
The intersection criterion converts congruence precision into interpolation. Partition width controls the dual system, whose degree along shears determines the cutoff.

1 255 線形包との交差 / Intersection criterion
行フルランクの点と線形包の外の点を仮定する。交差が低ランクなら有理射影の分母で損失を抑える。逆に高ランク点が残れば、そこへの摂動で線形テストだけを高い精度で満たせる。
Assume a full-row-rank point and a point outside the span. Rational projection bounds the loss by fixed denominators in the low-rank case. A perturbation near a higher-rank intersection makes the linear precision grow without corresponding low-rank precision.
$W\cap L_T$ の補空間への射影 $P$ を、$L_T$ を消すよう周囲へ延長する。分母を一度だけ払えば $DP$ の各成分は整数係数の検査式になる。$Y-PY$ は交わりに属するので、交差条件がここで初めてランクを保証する。
Extend a projection $P$ onto a complement of $W\cap L_T$ so that it kills $L_T$. Clearing denominators once makes every entry of $DP$ an integral test. It is exactly the intersection hypothesis that bounds the rank of the remainder $Y-PY$.

2 415 双対多項式系 / Dual polynomial system
Schur 分解でランク制約が許すブロックを除く。残る係数をべき写像で引き戻し、その評価写像の余核と交差を双対にする。
Remove the blocks allowed by the rank bound using the Schur decomposition. Pull the remaining coefficients back along the power map and dualize the evaluation cokernel.

3:2 1362 幅からの補間 / Interpolation from width
旗小行列式の積を使い、幅を保ちながら必要な局所係数を作る。フック長公式で分割の次元を比較し、複数中心での補間に必要な形を確保する。
Use products of flag minors to realize local coefficients while preserving width. Hook-length comparisons supply the partitions needed for interpolation across centers.

4 1565 剪断の次数障害 / Degree obstruction on a shear
ランク1の方向では各小行列式が一次以下で、正方部分の行列式は一定である。寄与する列だけを数えると幅が残り、長さ $K+2$ の独立指定が不可能になる。
Each minor is at most linear along the rank-one direction and the determinant of the shear is constant. Counting contributing columns leaves the width, too small for $K+2$ independent conditions.
=Z(z)=(I+zR)Z_0,\quad R^2=0,\quad\operatorname{rank}R=1
$I+uR$ に制限すると、$R$ のランクが1なので、小行列式で摂動を二列以上から選ぶ項は全て消える。積では有効な列の個数が次数を制限する。従って次数 $K$ 以下の一変数多項式に $K+2$ 個の独立な条件を課すことはできない。
On $I+uR$ every term of a minor choosing the perturbation in two columns vanishes by rank one. In a product the number of effective factors bounds the degree. Polynomials of degree at most $K$ in one variable cannot carry $K+2$ independent conditions.

5:1,3,4 1565 最初の例外配置 / First exceptional configurations
隣接する分割から得たテストを加え、幅だけで分離できない場合の方向を制約する。射影的に異なる中心を同じ剪断上に置く条件が残り、交差判定に戻せる。
Additional tests from neighboring partitions constrain the remaining directions beyond the width bound. Their exceptional centers lie on a common shear, allowing the intersection criterion to be applied.
`,{
  "1":["適切な有理部分空間 $W$ で損失が有界であることは $W\\cap L_T$ の全行列のランクが $T$ 以下であることと同値である。","On an admissible rational space $W$, bounded loss is equivalent to rank at most $T$ throughout $W\\cap L_T$.",[["criterion","https://github.com/ixixi/osculating-space-congruences/blob/066c81c776d331510f1353b0af6e59d17d201faf/OsculatingCongruences/RepresentationDescent.lean#L128"]]],
  "2":["交差の消滅は高次元 Specht 成分の多項式によるジェット分離に帰着する。","Trivial intersection reduces to jet separation by polynomials in the high Specht components.",[["high_iff","https://github.com/ixixi/osculating-space-congruences/blob/066c81c776d331510f1353b0af6e59d17d201faf/OsculatingCongruences/SchurExpansion.lean#L54"],["intersection","https://github.com/ixixi/osculating-space-congruences/blob/066c81c776d331510f1353b0af6e59d17d201faf/OsculatingCongruences/MultiJet.lean#L78"]]],
  "3":["許された指数範囲で十分大きな $N$ なら総長 $K+1$ までジェットを分離できる。","For large $N$ in the admissible exponential range the tests separate jets through total length $K+1$.",[["uniform","https://github.com/ixixi/osculating-space-congruences/blob/066c81c776d331510f1353b0af6e59d17d201faf/OsculatingCongruences/SchurConclusion.lean#L43"],["high_onto","https://github.com/ixixi/osculating-space-congruences/blob/066c81c776d331510f1353b0af6e59d17d201faf/OsculatingCongruences/MultiDual.lean#L132"],["spechtTheorem","https://github.com/ixixi/osculating-space-congruences/blob/066c81c776d331510f1353b0af6e59d17d201faf/OsculatingCongruences/SchurExistence.lean#L84"]]],
  "4":["剪断直線では許された小行列式の積の次数が $K$ 以下に落ちる。","Along a shear the allowed products of minors have degree at most $K$.",[["obstruction","https://github.com/ixixi/osculating-space-congruences/blob/066c81c776d331510f1353b0af6e59d17d201faf/OsculatingCongruences/SchurConclusion.lean#L23"],["adjacent","https://github.com/ixixi/osculating-space-congruences/blob/066c81c776d331510f1353b0af6e59d17d201faf/OsculatingCongruences/SchurConclusion.lean#L62"]]],
  "5":["内点の指数領域では、複数中心の最初の分離失敗を剪断直線が尽くす。","In the interior exponential regime shear lines exhaust the first multicenter failures.",[["varying","https://github.com/ixixi/osculating-space-congruences/blob/066c81c776d331510f1353b0af6e59d17d201faf/OsculatingCongruences/SchurConclusion.lean#L82"]]]
});
Proofs.highlight('osculating',[
  ["1","有界な損失の交差判定","A precise test for bounded loss","有理部分空間 $W$ が行フルランクの点と $L_T$ の外の点を含むとします。低ランク行列の線形包 $L_T$ を使う検査で損失が有界となる必要十分条件は、$W\\cap L_T$ の全行列のランクが $T$ 以下であることです。","Suppose the rational space $W$ contains a full-row-rank point and a point outside the span $L_T$ of low-rank matrices. The linear tests have bounded loss exactly when every matrix in $W\\cap L_T$ has rank at most $T$."]
]);
