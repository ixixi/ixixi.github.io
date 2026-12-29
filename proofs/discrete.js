// Paired Japanese and English paragraphs. A leading = sets a display equation.
Proofs.add('cycles','45fa5d0daea015bf181fb7d77b6f3b3655ba6073',{"cycles": "papers/B/dense-induced-paths-in-the-boolean-lattice-the-second-term-for-clique-covers-and-optimal-cycle-filtering.tex"},String.raw`
集合の重みが異なる再帰呼出しでも、共通の標識で頂点と辺の和集合を区別する。この再利用と、再帰のたびに一定割合を失わない数え方がともに必要になる。
The same markers distinguish vertices from edge unions even in recursive calls of different weights. Reusing coordinates solves only half the problem. The count must also avoid losing a constant fraction at every depth.

226 部分経路をつなぐ三つの交換列 / Three exchange runs between subpaths
先頭ブロック $B$ との交わり $A$ を固定して残りを再帰的に巡る。$A$ から $A'$ へは、まず $A$ を固定して別の座標集合 $C$ に固有の等重み符号 $D_A$ を書き、次に $D_A$ を固定して $A'$ へ移り、最後に $A'$ を保って符号を消す。どの段階でも重みは交換によって保存する。
Recurse on the tail at fixed intersection $A$ with the first block $B$. To move from $A$ to $A'$, keep $A$ fixed while installing its constant-weight code $D_A$ on coordinates $C$. Hold the code fixed while changing the prefix, then keep $A'$ fixed while clearing the code. Every run uses exchanges preserving weight.

301 余計な包含関係を排除する / Excluding unintended containments
深さの偶奇と次ブロックの占有数が親の遷移と子の記録を分ける。別の子に属する頂点が辺の和集合に含まれるなら、先頭ブロックで一つ増え、残りは完全に一致するしかない。同じ末尾が一方では頂点、他方では辺の和集合と判定される矛盾である。遷移の途中では等重み符号の包含が一致を強制し、同じ交換列内の検査に戻る。
Depth parity and occupancy of the next block distinguish parent transitions from child records. Containment across different children would add one element in the prefix and leave identical tails. The shared test would have to classify that tail as both a vertex and an edge union. Within transitions, containment of equal-weight codes forces equality and reduces the check to one run.

348 密度を保つ帰納量 / A density bound stable under recursion
$B$ の全集合にわたる畳み込みで二つの二項係数がそれぞれ正確に分割される。そこで定数倍を除いて次の量を下界に使う。
Both binomial terms below split exactly under convolution over all subsets of $B$. Up to a constant use the lower bound
=\binom{d-2}{k-1}-\left(\frac{16}{h}-\frac{Q}{d}\right)\binom dk.
親子の補正項の差が $|A|<2$ の枝を捨てる損失を吸収する。中央域で第一項の比は $k(d-k)/(d(d-1))$ だから、$h$ を十分大きく固定すれば正の密度が残る。定数個の座標で折り返して所定長の閉路も得る。
The change in the correction term pays for discarding $|A|<2$. The first term has relative size $k(d-k)/(d(d-1))$, so a sufficiently large fixed $h$ leaves positive density in the central range. Folding with a constant number of coordinates gives cycles of prescribed lengths.

693 補グラフのクリーク被覆へ / From crowns to clique covers
交互の側のラベルを補集合に替えると、包含は非交差に変わる。同じ側の交差を保証する二座標を足せば各座標が補グラフのクリークになる。逆向きはクリークの所属集合をラベルにする。Sperner の上界と中央層の構成が定数倍で一致するので、$2^t/\sqrt t$ を反転した $\log_2N+\tfrac12\log_2\log_2N+O(1)$ が従う。
Complement the labels on alternate vertices to turn containment into disjointness. Add two coordinates for within-side intersections. Each coordinate now indexes a clique in the complement. Conversely label vertices by clique membership. Sperner’s bound and the central-layer construction agree up to constants, so inverting $2^t/\sqrt t$ gives $\log_2N+\tfrac12\log_2\log_2N+O(1)$.
`);

Proofs.add('arrays','c11465394a782c1ad30cc51e9a8a8f83e8f7b899',{"arrays": "paper/main.tex"},String.raw`
三点の像で置換を識別する際、二列に共通する出力は同時には使えない。この重複分を残して数えると、上界とその等号条件を同時に取り出せる。
Three images identify a permutation. An output shared by two columns cannot be used in both. Keeping that overlap in the count produces the bound and its equality cases together.

298 最も小さい三列 / The three smallest columns
占有数の小さい三列を $a\le b\le c$ とし、最初の二列の像集合の共通部分の大きさを $j$ とする。異なる三点で一致する二置換はないので
Let $a\le b\le c$ be the three smallest column sizes and $j$ the overlap of the first two image sets. No two permutations agree at three distinct inputs, hence
=q+1+h\ge a+b+(q-1)c,\qquad t\le\min\{abc,(q-1)(ab-j)\}.
第二の項では異なる二つの出力を指定した後、第三の像には高々 $q-1$ 通りしか残らない。
The second count first specifies two distinct outputs, leaving at most $q-1$ possibilities for the third.

319 端点以外での厳密性 / Strictness away from the endpoints
$q\ge3$ で $H=h-q+1$ とする。$b\le2$ では列の大きさを直接比較して $t-2\le(q-1)H$。目標の直線の傾きは $q-1$ より大きい。$b\ge3$ なら $j\ge a+b-q-1$ と $c\ge b$ を代入すると、次の差は $b-a$ と $q+1-b$ の正係数の線形結合で下から抑えられる。
For $q\ge3$ put $H=h-q+1$. If $b\le2$, direct comparison gives $t-2\le(q-1)H$, with slope strictly below the claimed one. If $b\ge3$, substitute $j\ge a+b-q-1$ and $c\ge b$. The following slack is bounded below by a positive linear combination of $b-a$ and $q+1-b$.
=(q^3-q-2)H-(q^2+1)(t-2).
従って等号は最小の二置換か全盤面に限る。三文字は別に数える。射影直線の鋭い三重推移性により有限体上で両端が実現する。
Equality thus requires a minimal pair or the full board. Three symbols are counted separately. Sharp triple transitivity on the projective line realizes the endpoints over finite fields.

646 禁止セルからテンソル族を復元する / Recovering tensor families from forbidden cells
共通ブロックの可逆行列 $M$ ごとに、単純点との両立を妨げる方向対は $y^{\mathsf T}\operatorname{adj}(M)x=0$ を満たし、射影直線間の全単射のグラフになる。行列をスカラー倍してもグラフは同じで、逆も成り立つ。許される単純点と同じラベルの全行列を加えて完備化すると、個数は置換数と禁止セル数だけで決まる。単集合を含む評価を代入すれば欠損の下界を得て、真部分族では必ず不等号が厳密になる。
For an invertible block $M$, forbidden direction pairs for the exceptional simple points satisfy $y^{\mathsf T}\operatorname{adj}(M)x=0$. They form the graph of a projective bijection that determines $M$ up to scalar. Complete the family by adding all compatible simple points and every matrix with an existing label. Its size depends only on the numbers of permutations and forbidden cells. Substitution of the incidence bound including singletons yields the deficit inequality, strict for every proper subfamily of the completion.
`);

Proofs.add('signs','269a1188291952941327b063b30d6e4db5afec4a',{"signs": "paper/main.tex"},String.raw`
偶数長では、自由な持ち上げが偶数重みの層ごとに一次元ずつ節約できる。不変性を課したときにこの節約が消える理由は、定数成分と一次調和成分を同時に調べると見えてくる。
For even length, unrestricted lifts save one dimension at each interior even weight. To see why invariance can remove this saving, track the constant and first harmonic components simultaneously.

589 交差数に関するアフィン表示 / Affine dependence on intersection size
$a=|X|$, $b=|Z|$, $u=|X\cap Z|$ とする。二階差分条件により、固定した重み対の符号列は法四で $p_{ab}+q_{ab}u$ と書け、傾きは偶数である。$u$ を平均 $ab/N$ と中心化した内積に分けると、定数成分の重み表は高々 $N+1$ 次、残りは $N-1$ 次の表の $N-1$ 重複となる。
Write $a=|X|$, $b=|Z|$, $u=|X\cap Z|$. The second-difference condition gives an affine lift $p_{ab}+q_{ab}u$ modulo four at fixed weights, with even slope. Splitting $u$ into its mean $ab/N$ and a centered inner product leaves a constant table of size at most $N+1$ and $N-1$ copies of a table of size $N-1$.
=M_N=(N+1)+(N-1)^2=N(N-1)+2.

785 偶数層で失う一次元 / One dimension lost on even layers
下界の例は同じ正の重みの対で $(-1)^{a-1+u}$、他で一とする。空集合の行を引いて二で割ると法二で各層を独立に読める。一点交換で $z_i-z_j$ が得られ、元の行から $a-1+az_j$ も得る。定数と座標差を圧縮して各内部層から $N$ 次、$N,a$ がともに偶数のときだけ $N-1$ 次の単位行列を取り出す。両端を加えれば任意の持ち上げへの下界になる。
Use $(-1)^{a-1+u}$ on equal positive weights and one elsewhere. Subtract the empty row and divide by two to read the layers independently modulo two. Exchanging one element gives $z_i-z_j$, and an original row then supplies $a-1+az_j$. Compression extracts an identity of size $N$ on each interior layer, reduced to $N-1$ only when both $N$ and $a$ are even. Adding the endpoints gives a bound for every lift.

864 二座標を特別扱いする構成 / Singling out two coordinates
偶数の $N$ で異なる $k,l$ を選び、次の恒等式を傾きに掛ける。
For even $N$ distinguish $k\ne l$ and multiply the slope by the identity
=u=az_l+x_kb-Nx_kz_l||+\sum_{i\ne k,l}(x_i-x_k)(z_i-z_l).
法四では第三項を捨て、第二項の $b$ を偶奇だけにできる。必要な階数は合計 $(N+1)+(N-1)(N-2)+N/2$ で先の下界に一致する。
Modulo four the third term drops out and only the parity of $b$ matters in the second. The cost $(N+1)+(N-1)(N-2)+N/2$ matches the preceding lower bound.

925 不変な持ち上げの障害 / The obstruction for invariant lifts
別の符号表で一次係数を二で割った表と平均成分 $C_0+(ab/N)C_1$ の双方を正則にする。分母 $N$ の二冪を行と列に分配し、空集合に対応する行を利用して差を二で割ると、法二で正則性が見える。高次調和成分で低次の階数を減らしても重複度の費用で相殺される。$N=4,6$ は各ブロックを直接比較する。
A second sign pattern forces full rank simultaneously in the halved slope table and the mean component $C_0+(ab/N)C_1$. Split the powers of two in the denominator between rows and columns, subtract multiples of the weight-zero row and halve to detect invertibility modulo two. Higher harmonic blocks cost enough in multiplicity to offset any lower-block saving. The cases $N=4,6$ require direct block comparisons.
`);

Proofs.add('degree','dc03f90c743abf6036d9606d13a0e03be66a79ef',{"degree": "paper/main.tex"},String.raw`
素数刻みの差分は割り切れても零とは限らない。近接する多数の刻みを同時に扱うと、商を消去しながら漸化式の長さを刻みの大きさから切り離せる。
A prime-stride difference may be divisible by its stride and still be large. Eliminating the quotients for many nearby strides makes the recurrence length depend on the spread of the strides.

277 大きなシフトを行列の外に置く / Moving long shifts outside the matrix
次数 $k$ の整数値標本列 $c$ では、素数 $r$ と $rd>k$ に対して $\Delta_r^dc$ は $r$ の倍数になる。実際、法 $r$ で $(E^r-1)^d=(E-1)^{rd}$ である。$r=p+h_i$ と分け、$E^{pj}$ は列に作用させておく。商の消去に使う多項式行列は
For integral samples $c$ of a degree-$k$ polynomial, $\Delta_r^dc$ is divisible by a prime $r$ when $rd>k$, since $(E^r-1)^d=(E-1)^{rd}$ modulo $r$. Write $r=p+h_i$ and apply $E^{pj}$ to the sequence first. Elimination uses
=U_{i,(j,u)}(X)=h_i^uX^{jh_i},\qquad 0\le j\le d,\quad 0\le u\le\ell.
行列式 $f$ の最高次では同じ $j$ の群ごとに Vandermonde 行列式が残るため零にならない。
The top degree of $f=\det U$ groups equal $j$ together and leaves nonzero Vandermonde factors.

393 余因子行列を二度使う / Two passes with the adjugate
商の列を $z_i=\Delta_{p+h_i}^dc/(p+h_i)$ とする。$h_i^u$ を掛けた各式に余因子行列を作用させると、最上層への寄与は層を進めるたびに $-p$ 倍される。一方で絶対値は高さと短いシフトだけで抑えられる。整数性から最上層は零になり、もう一度余因子行列を使って下層まで消去すると $f(E)^2c=0$ を得る。
Set $z_i=\Delta_{p+h_i}^dc/(p+h_i)$. Apply the adjugate to the equations multiplied by $h_i^u$. The top-layer component picks up a factor $-p$ with each successive layer, while its size is controlled by the height and short shifts. Integrality forces that component to vanish. A second adjugate pass eliminates the lower layers and yields $f(E)^2c=0$.

498 有限区間から次数を拘束する / From a finite window to a degree bound
シフトした有効区間が連続して最初の $k+1$ 点を覆うので、漸化式は多項式恒等式になる。従って $k<2\deg f$。高次数域の外では、短区間に集まった素数を選んでこの上界を $(\log N)^6$ 以下にできる。最後に $h=\lfloor N/k\rfloor$ で最高次差分を取り、$h^k\le2^kB$ から $B=O(N^\gamma)$ なら $k\le\lfloor\gamma\rfloor$ を得る。
The translated windows cover the first $k+1$ starts, making the recurrence a polynomial identity. Thus $k<2\deg f$. Outside the high-degree regime a cluster of primes makes this bound at most $(\log N)^6$. For $k>0$ take the top difference at $h=\lfloor N/k\rfloor$. Then $h^k\le2^kB$ forces $k\le\lfloor\gamma\rfloor$ when $B=O(N^\gamma)$.

761 周期性の鋭い閾値 / The sharp periodicity threshold
刻み $s$ の高階差分が消えると各剰余類で Newton 補間が使える。次数に線形の余裕があれば高次数域は排除され、閾値付近では各列はアフィンになる。高さ $B$ の非定数整数等差列は高々 $2B+1$ 項。最短の剰余類に $2B+2$ 項あれば周期性が従い、一項足りなければそこに $j-B$ を置ける。
Vanishing higher stride-$s$ differences give Newton polynomials on residue classes. Linear slack excludes the high-degree regime, leaving affine sequences near the threshold. A nonconstant integer progression of height $B$ has at most $2B+1$ entries. Having $2B+2$ on the shortest class forces periodicity. One sample short, put $j-B$ there.
`);
