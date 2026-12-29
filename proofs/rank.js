// Paired Japanese and English paragraphs. A leading = sets a display equation.
Proofs.add('tests','ef6d607575fd0ea1e1c28d7d903607fe034b3424',{"tests": "paper/main.tex"},String.raw`
検査を通るテンソルの分類と、最短の検査族の構成をつなぐのは、二組の軸を同じ列で分離できるかという条件である。64軸の下界では最小距離を限界まで詰めても、なおこの条件が必要になる。
A single separation condition connects the tensor argument to the shortest test lists. At 64 axes even a sharp distance bound leaves room for a putative code. Its projections supply the contradiction.

290 二種類の障害を取り出す / Extract two minimal obstructions
軸を行、検査を列とし、二行が異なる列集合を $D_{ij}$ と書く。独立な二組の軸に対角テンソルを置くと、両組を分断したときだけランクが4に上がる。従って互いに素な組には次が必要である。
Index rows by axes and columns by tests. Write $D_{ij}$ for the coordinates where two rows disagree. The product of two diagonal pairs has rank four precisely when both pairs are split. Thus disjoint pairs require
=D_{ij}\cap D_{rs}\ne\varnothing.
端点 $i$ を共有する場合、局所次元が3以上なら、その軸だけを分けたときにランク3となる三軸の例が同じ条件を強制する。
For pairs sharing $i$ the analogous condition is forced when its dimension is at least three. A three-axis witness has rank three only on the cut isolating that axis.

595 交差する二分割から残りを生成する / Generate new cuts at a crossing
単軸ランク1の因子を除く。二つの合格分割が有効軸上で交差すると、四つの交わりをそれぞれ切り出すランクは少なくとも2になる。二次のピボットを固定し、三次小行列式の消滅から各ブロックを双線形積 $g(P_b,Q_c)$ で復元する。この二次元の積には両側単位元がある。単位元を含む基底で見れば可換なので、因子を逆順にして第三の分割も得られる。
Remove factors of one-axis rank one. Where two passing cuts cross on the active axes, each of the four regions has cut rank at least two. A pivot of order two and vanishing minors of order three recover each block as a bilinear product $g(P_b,Q_c)$. This two-dimensional product has a two-sided unit, hence is commutative by inspection in a basis containing the unit. Reversing the factors yields the third pairing.
四領域の任意の和集合が合格する。分離条件とこの閉性から、指定した二点を含み別の二点を除く側を作り、共通部分で二点集合を、和で全分割を作る。三軸以下の例外は共有端点の条件で閉じる。
Every union of regions now passes. Separation and closure give a side including two prescribed points and excluding two others. Intersections isolate pairs and unions generate arbitrary sides. The shared-endpoint condition handles the cases with at most three active axes.

812 二度の多数決で15列を作る / Two strict majorities give fifteen columns
$D_{ij}$ 上への射影で残る $d-2$ 行は相異なる。逆に軸を二進ベクトルで符号化すれば、一つの線形形式が未処理の差ベクトル対の少なくとも四分の一を覆える。これで対数オーダーが両側から決まる。64行には四元の $[5,3,3]$ 符号と二元の $[3,2,2]$ 符号を連接する。二組の差の台は外符号でも内符号でも過半数だから必ず交わる。
Projection onto $D_{ij}$ distinguishes the other $d-2$ rows. Conversely, on binary labels one linear form covers at least a quarter of the remaining pairs of differences. This gives logarithmic bounds in both directions. For 64 rows concatenate a quaternary $[5,3,3]$ code with a binary $[3,2,2]$ code. Two difference supports must intersect first in the outer code and again in the inner code.

1424 距離分布が許しても射影が許さない / The projection rules out the extremal distribution
14列64行では正定値核の不等式の等号条件から、各行の距離6の相手が42行、距離8の相手が7行に固定される。距離6の組 $i,j$ を取り、前者から $j$ と $j$ までの距離が8の行を除く。残る34行以上は $D_{ij}$ 上で $i$ と1か3箇所だけ異なる。単射性に反する。
At 14 columns and 64 rows, equality in the positive-kernel bound forces each row to have 42 neighbors at distance six and seven at distance eight. Fix a distance-six pair $i,j$. Discard $j$ and the distance-eight neighbors of $j$ from the first set around $i$. At least 34 rows remain, differing from $i$ in one or three positions on $D_{ij}$. Injectivity is impossible.
=\binom61+\binom63=26<34
15列65行では距離6の順序対数 $N$ に対し、列ごとの多数決と局所充填から $N\le65\cdot15$、正定値核から $384N\ge65\cdot6360$ を得る。ここでも両者は両立しない。
For 65 rows of length 15, column majorities and a local packing give at most $65\cdot15$ ordered distance-six pairs. A positive kernel forces their count $N$ to satisfy $384N\ge65\cdot6360$, again impossible.
`);

Proofs.add('gaps','0dee4021e2a9b56798786ddeab12afed00b866f0',{"gaps": "paper/main.tex"},String.raw`
平坦化の制約は、すべての軸で共通の二次元代数を強制する。階数の欠落は、この代数が体になる場合にだけ生じる。
The cut constraints force all sites to use the same two-dimensional algebra. Gaps in the spectrum arise precisely from the field case.

275 二本の列から積を復元する / Recovering multiplication from two columns
能動軸 $i$ に独立な二列を取る。スライスの加算と二次の小行列式の恒等式により、二列の添字がただ一つの軸 $j$ で異なる場合に帰着する。独立性を検出する二行でこの小行列を単位行列に正規化する。
Choose two independent columns at an active site $i$. Slice additions and a two-by-two determinant identity reduce their indices to a pair differing only at $j$. Normalize the minor on two witnessing rows to the identity.
残りの添字を動かすと、切断 $\{i,j\}$ の階数制約から行列は $\langle I,H\rangle$ に入る。切断 $\{i,k\}$ を使うと、軸 $k$ の変更が全列に同じ行列で作用する。Cayley–Hamilton と巡回ベクトルにより、次の積表示を得る。
Varying the remaining indices gives matrices in $\langle I,H\rangle$ by the cut at $\{i,j\}$. The cut at $\{i,k\}$ makes each change at $k$ act by the same matrix on every column. Cayley–Hamilton and a cyclic vector give
=T(x)=L\left(\prod_i f_i(x_i)\right),\qquad f_i(x_i)\in F[H].

399 二次代数の三つの型 / Three quadratic algebras
能動軸が $s$ 本なら各軸の値は代数を張る。線形切断で引き戻せるので積形式そのものと階数が等しい。分裂型は階数 $2$。双対数では根基を一度だけ使う項への展開で上界 $s$ を得る。逆に単元 $1+c\varepsilon$ を代入して一項消しても $L(\varepsilon)\ne0$ が保たれ、帰納法で下界が一致する。
The values on each of the $s$ active sites span the algebra. Linear sections pull the form back, so its rank is unchanged. The split form has rank two. For dual numbers, expanding with one radical input gives $s$ terms. Conversely a unit $1+c\varepsilon$ eliminates a summand while preserving $L(\varepsilon)\ne0$, giving the matching induction.
既約型では非退化な積対を通じて二次拡大の乗算階数 $R_s$ を得る。各型に実現例があり、スペクトルは次の集合になる。
In the irreducible case a perfect product pairing gives the multiplication rank $R_s$ of a quadratic extension. Realizing each type yields
=\{0,\ldots,d\}\cup\{R_s:3\le s\le d\}.

496 射影直線を使い切った直後 / Beyond the last projective point
射影補間で $s\le q+1$ なら $R_s=s$。次の因子を基底展開すれば $R_{q+2}\le2(q+1)$。下界には二次拡大の倍増定理を使う。長さ $N$ の分解の各形式を定数倍を除き $x+z_i(j)x^q$ と書き、$U$ 内の部分集合に対応する $z_i$ の成分積の張る次元を $h(U)$ とする。
Projective interpolation gives $R_s=s$ through $q+1$. Expanding one further factor gives $R_{q+2}\le2(q+1)$. For the reverse inequality use the quadratic doubling theorem. Write each form in a length-$N$ decomposition as a multiple of $x+z_i(j)x^q$. Let $h(U)$ count the dimension spanned by coordinatewise products of the $z_i$ over subsets of $U$.
混合項の消滅から両側で生成元を一つずつ除くと重み付き直交性が成り立つ。一方、倍増定理が与える分割では両側とも次元が軸数の二倍以上になる。
Vanishing of mixed terms gives weighted orthogonality after deleting one generator on each side. The splitting lemma supplies a partition with at least twice as many dimensions as sites on each side.
=2s\le h(U)+h(U^c)\le N+2.
これで最初の飛び幅が決まり、以後は $R_{s+1}\ge R_s+\lceil R_s/q\rceil$ により最大階数の直下に欠落が残る。
This pins down the first jump. The recurrence $R_{s+1}\ge R_s+\lceil R_s/q\rceil$ keeps a gap just below the maximum thereafter.
`);

Proofs.add('fields','9ea73e0757b1caac142fdf2a64d5896d59601478',{"fields": "paper/main.tex"},String.raw`
最短の乗算公式から、一項だけを残す代入をすべて取り出す。残す項を交換したときの整合性が、補間点の射影直線を逆に決める。
Isolate one surviving summand in a shortest multiplication formula. Consistency as the survivor changes recovers the projective line of interpolation points from the formula itself.

741 等号条件から交換則へ / An exchange law at equality
各入力の非零値で任意の $d-1$ 行を消せる。全行が消えれば体内の非零積に矛盾するので、長さは $s=1+n(d-1)$ 以上。等号なら $d-1$ 行 $S$ を消す方向 $X_i(S)$ は一意で、他の行は消えない。
A nonzero input can kill any $d-1$ rows. Killing every row would contradict a nonzero product in the field, so the length is at least $s=1+n(d-1)$. At equality the direction $X_i(S)$ killing $d-1$ rows $S$ is unique and kills no others.
出力 $v_j$ の逆方向を $b_j=[v_j^{-1}]$ とする。$d$ 行 $T$ の外を他の入力で消すと $X_i(T\setminus\{j\})b_j$ は残す行 $j$ に依存しない。一点交換を繰り返して
Write $b_j=[v_j^{-1}]$ for the reciprocal output directions. Kill the complement of a $d$-set $T$ with the other inputs. Then $X_i(T\setminus\{j\})b_j$ is independent of the survivor $j$. Successive exchanges yield
=X_i(S)=g_i\prod_{j\in S}b_j\quad\text{in }K^\times/F^\times.

846 逆方向が生成直線に乗る理由 / Why the reciprocal outputs generate a line
$d-2$ 行を固定すると、共通因子を掛けた残りの方向は二次元の共通核に入る。任意の三点を避けて固定行を選べるため、全点が一つの直線 $\mathbb P\langle e,f\rangle$ に乗る。さらに $d$ 点から一点ずつ除いた積は、対応する行での評価が対角行列になるので基底をなす。共通因子で割るとこの基底が $F(f/e)$ に入るから $K=F(f/e)$ である。
Fix $d-2$ rows. After a common rescaling the remaining directions lie in their two-dimensional joint kernel. The fixed rows can avoid any three points, so all points lie on one line $\mathbb P\langle e,f\rangle$. Products omitting one of $d$ points at a time give a basis by diagonal evaluation on those rows. Dividing by a common factor puts the basis in $F(f/e)$, forcing $K=F(f/e)$.

919 公式を再構成する / Reconstructing the formula
逆に生成元 $\theta=f/e$ を取り、各入力を定数倍を除いて $P_i(\theta)$ と書く。積の次数は $n(d-1)=s-1$ 以下であり、無限遠を許す相異なる $s$ 点で補間できる。従って必要十分な体の大きさは $|F|\ge s-1$。零点の指定が入力形式を比例まで決め、一行を残す代入が出力の係数を決めるので、行の置換と尺度を除く分類も得られる。
Conversely write each input, up to a fixed scale, as $P_i(\theta)$ with $\theta=f/e$. The product has degree at most $n(d-1)=s-1$, so interpolation at $s$ distinct points, possibly including infinity, suffices. Thus the size condition is $|F|\ge s-1$. The prescribed kernels determine each input form up to scale and the single-survivor substitutions fix the outputs, giving classification up to rescaling and permutation.

1757 二次拡大での倍増を強制する分割 / The split that forces doubling in degree two
最後に $K=\mathbb F_{q^2}$ とし、出力も双対化した $t\ge q+2$ 軸の最短分解を考える。各形式を定数倍を除いて $x+z_i(j)x^q$ と書く。軸集合 $I$ 上の部分積の張る次元を $h(I)$ とすると、混合 Frobenius 項の消滅による直交性から長さ $N$ に対し
Finally take $K=\mathbb F_{q^2}$ and a shortest decomposition on $t\ge q+2$ axes including the paired output. Write each form up to scale as $x+z_i(j)x^q$. For $h(I)$ the dimension spanned by partial products on $I$, orthogonality from vanishing mixed Frobenius terms bounds the length $N$ by
=h(I)+h(I^c)\le N+2.
二軸を加える候補が非比例なら、余りが三軸以上ある限り少なくとも一方で次元が二つ以上増える。比例類が繰り返される場合は一軸の核方向で行を分ける。全ブロックを相異なる定値軸に割り当てると $q+1<t$ 個の核で全行を消せてしまう。Hall の定理により、あるブロック族では利用できる軸の数がブロック数未満となる。
With at least three axes left, one of any two nonproportional choices raises dimension by at least two. For a repeated proportionality class, group rows by kernel direction on one axis. Assigning every block a distinct axis constant there would kill all rows with $q+1<t$ kernels. Hall’s theorem therefore gives a subfamily with fewer available axes than blocks.
その外の軸で各ブロックの二行を分離し、ブロック間では Vandermonde 行列を使う。これが比例類だけ残った側にも一軸を添えて次元を倍にする。各類の代表を残してからこの一軸を選べば両側で $h(I)\ge2|I|$ を確保でき、$N\ge2t-2$。$t=q+2$ では最後の一因子を二項に展開する上界と一致する。
An outside axis separates two rows per block. Vandermonde interpolation across blocks then doubles the dimension even for a set of proportional axes augmented by this one axis. Retaining every class before choosing that companion gives a partition with $h(I)\ge2|I|$ on both sides. Hence $N\ge2t-2$, matching expansion of the final input into two terms at $t=q+2$.
`);

Proofs.add('paths','ff1264ad5fbb6cb88645344b943f5ffb5937d4d4',{"paths": "paper/flattenings.tex"},String.raw`
最大階数の小行列を左右に分けて保持すると、中央の行列積を旗に沿う経路で展開できる。各経路の同じ差分式から、極限と補間の二通りで階数を評価する。
Keep the two ends of a maximal minor separate. The intervening matrix product expands along paths in a flag, and one finite difference per path gives both a limiting decomposition and an exact one.

361 最大階数を保つ縮約 / A contraction preserving maximal rank
最大切断階数を $q$ とする。両側それぞれ高々 $q-1$ 軸を残し、他を積汎関数で縮約して可逆な $q$ 次小行列を得る。軸を切断の反対側に移しても同じ小行列が基底を与えるので、残りの各軸の変更を左右どちらからでも挿入できる。従って
Let $q$ be the maximum cut rank. Contract by product functionals down to at most $q-1$ sites on each side while retaining an invertible minor of size $q$. It still supplies bases as a site crosses the cut. A change there can thus be inserted from either side, giving
=X(a)=u(a_P)^{\mathsf T}\Bigl(\prod_{i\notin P\cup Q}T_i(a_i)\Bigr)v(a_Q).
異なる軸の作用は可換だが、同じ軸の選択肢には可換性を仮定できない。
Operators at distinct sites commute. Two choices at a single site need not commute.

701 分裂と共通旗 / Splitting and the common flag
ある軸の代数に冪零でない特異作用素があれば、その高冪の核と像を他の全軸が保つ。この軸だけをブロック展開し、次元で帰納する。複素数体上で分裂が止まると、各代数の特異元は冪零イデアルをなし、共通不変部分空間上で帰納して全作用素をスカラーと狭義上三角部の和にする。
If a site algebra contains a singular nonnilpotent operator, the kernel and image of a high power are preserved at all other sites. Expand that one site in blocks and induct on dimension. When splitting stops over the complex numbers, singular elements form nilpotent ideals. Induction on common invariant subspaces puts every operator in scalar plus strictly upper triangular form.

595 経路ごとの係数抽出 / Coefficient extraction on each path
$h$ 歩の経路には $h+1$ 個の頂点を選ぶ。偏極後、各辺を含むかどうかの交代和により次数 $h$ 未満が消え、$h$ 次係数が経路の寄与になる。各経路の両端は階数一なので、境界の展開費用を別に計上できる。
Choose $h+1$ vertices for an $h$-step path. After polarization, inclusion–exclusion over edges cancels degrees below $h$ and leaves the path contribution in degree $h$. Each path has a rank-one endpoint matrix, so the two boundary expansions cost separately.
=\sum_{h=0}^{q-1}\binom q{h+1}2^h=\frac{3^q-1}{2}.
共通パラメータを零に送れば境界階数の上界、有限個の値から補間すれば通常階数の上界を得る。実数体では非実固有値の対もまとめて処理する。
Taking a common parameter to zero bounds border rank. Interpolation at finitely many values bounds ordinary rank, with nonreal conjugate eigenvalues handled together over the reals.

1132 重み三の台に残る自由度 / Free coordinates at weight three
逆に $d=r-2$ 本の二値軸で重み三以下の成分を自由にする。どの切断でも重み一以下の行と列、計 $d+2$ 本で台を覆える。一方、一つの積の自由度は $d+1$ なので、閉包を取っても次の比を下回る項数では全成分を埋められない。
Conversely free the entries of weight at most three on $d=r-2$ binary sites. In any cut, $d+2$ rows and columns of weight at most one cover the support. One product has only $d+1$ parameters. Even after closure, the number of products needed to cover the family is at least
=\left\lceil\frac{\sum_{j=0}^3\binom dj}{d+1}\right\rceil||=\left\lceil\frac{r^2-5r+12}{6}\right\rceil.
`);

Proofs.add('minima','45fa5d0daea015bf181fb7d77b6f3b3655ba6073',{"minima": "papers/A/tensor-minima-sharp-recovery-of-principal-blocks-and-planar-price-gaps.tex"},String.raw`
主分割の密度を指数和の底として読む。標本数の鋭さを示すには、標本点で消える指数和を実在する二つのマトロイドの差にまで持ち上げる必要がある。
Principal densities become the bases of an exponential sum. Sharpness requires lifting a sum that vanishes at prescribed samples to the difference of two realizable matroid profiles.

292 最適な基底分布の水準 / Levels of an optimal distribution on bases
基底多面体上で $\sum_j u_j^{1-\alpha}$ を最大化する。正の重みを持つ基底からの交換で高い負荷を低い負荷に移せれば、狭義凹性に反する。この交換制約が基底表示を水準ごとに三角化し、飽和集合の差から水準 $t$ の重複度 $m(t)$ と階数増分 $tm(t)$ を得る。
Maximize $\sum_j u_j^{1-\alpha}$ on the base polytope. A basis exchange in the support that transferred load from a higher to a lower coordinate would violate strict concavity. This restriction triangularizes the basis representation by level. Differences of tight sets give multiplicity $m(t)$ and rank increment $tm(t)$.

601 同じ三角形から上下界を得る / Two bounds from one triangular support
等水準だけを残す退化で直和に移る。基底の混合を有理近似し、列の各コピーをそれを含む別々の基底に割り当てると、各基底で独立な列を復号でき、全汎関数に共通の下界が出る。逆向きには同じ台上のエントロピー上界を量子汎関数に適用する。両者が一致した式に $s=1-\alpha$ を代入すると
Degenerate to the direct sum of equal-level blocks. Approximate the basis mixture rationally and allocate copies of each column to distinct bases containing it. Decoding independent columns within each basis gives a lower bound for every functional. The entropy bound on the same support gives equality for the quantum functional. Setting $s=1-\alpha$ yields
=G_Z(s)=\sum_{t>0}m(t)t^s.

734 零点数と実現可能性 / Counting zeros and realizing collisions
二つの曲線の差には高々 $2k$ 項しかない。一項の指数関数で割って微分すれば項が一つ減るので、Rolle の定理により相異なる $2k$ 点での一致は恒等的一致を強制する。
Two profiles differ by at most $2k$ terms. Divide by one exponential and differentiate to remove it. Rolle’s theorem then forces identity from agreement at $2k$ distinct points.

787 所定の有理標本で一致する二例 / Matching any prescribed rational samples
逆に $2k-1$ 個の非負有理標本の分母を $D$ で払う。次の多項式の偶数次項と奇数次項を分けると、各側にちょうど $k$ 水準が残る。
Conversely clear the denominators of $2k-1$ nonnegative rational samples with $D$. Splitting the even and odd powers in the following polynomial leaves exactly $k$ levels per side.
=P(X)=\prod_j(1-2^{Ds_j}X),\qquad X=2^{-Ds}.
係数の絶対値に共通の二冪を掛ければ、水準 $2^{-Di}$ でサイズも階数増分も整数になる。一様マトロイドの直和で両側を実現すれば、全指定点で一致しながら一方だけが水準 $1$ を持つ。
Scaling the absolute coefficients by a common power of two makes both sizes and rank increments integral at every level $2^{-Di}$. Direct sums of uniform matroids realize both sides. They agree at all prescribed positions, yet only one has level one.

1619 同じ向き付けを保つ摂動での分離 / Separation under an orientation-preserving perturbation
論文後半では平面上の評価則と較正公式のもとで、同じ向き付けを持つ実現の間に評価の差を作る。まず疎な $S$ と $A=PS$ を使う。各小行列式に対するマッチングで非消滅を確保しながら、疎性で $A$ の評価を一様に抑える。
The second part uses the planar evaluation rules and calibration formula to separate realizations of the same orientation. Factor $A=PS$ with sparse $S$. Matchings certify nonvanishing of each maximal minor while sparsity bounds the evaluation of $A$ uniformly.
二つの基底のリスト $U$ を二枚貼り合わせた Gram 行列の非対角ブロックには Walsh 表が現れる。長方形上の下界から反対側の三角形での上界を引けば、$k=64$ で $0.18088$ ビットを超える余剰が残る。$V=U^{\otimes a}$ としてこれを増幅し、非零の $\lambda$ に対し劣加法性を逆向きに使う。
Pair two copies of a two-basis list $U$. Its Gram matrix exposes Walsh tables off the diagonal. Subtracting an opposite-triangle upper bound from the rectangle lower bound leaves an excess above $0.18088$ bits at $k=64$. Amplify it with $V=U^{\otimes a}$ and apply subadditivity backwards for $\lambda\ne0$.
=v_f(A+\lambda V)\ge v_f(V)-v_f(A).
下界は $\lambda$ の大きさに依存しない。十分小さい有理摂動で全小行列式の符号を保ちつつ、評価の差をいくらでも大きくできる。
The bound is independent of the magnitude of $\lambda$. A sufficiently small rational perturbation preserves all maximal-minor signs while allowing arbitrarily large separation.
`);

Proofs.add('digits','45fa5d0daea015bf181fb7d77b6f3b3655ba6073',{"digits": "papers/DE/a-four-digit-threshold-for-two-term-transformations-and-exact-scheduling-on-projective-lines.tex"},String.raw`
四桁の構成では片方の項で余るラベルを他方と共用する。五桁では両項に同じ縮約を掛けるだけで、ラベル写像の選び方によらず階数が不足する。
At four digits the construction pools spare labels from the two summands. At five, a single contraction shared by both terms forces a rank deficit for every choice of label maps.

1111 六方向の直線上で補間する / Interpolation on six directions
射影変換で二つの入力像を $P=0124,\ Q=0135$、目標を $T=0123$ とする。三桁を固定すれば残る一桁では、二方向から一方向を線形補間でき、三方向から任意の独立な二方向を二次の斉次補間で同時に作れる。これでラベルの消費と生成を語ごとの整数で記録できる。
Choose projective images $P=0124,\ Q=0135$ of the source with target $T=0123$. Fix three coordinates. On the remaining line two directions produce one by linear interpolation, and three produce any independent pair by homogeneous quadratic interpolation. Label use and production can now be recorded by integer counts at words.

1236 二部と三部の構成を合成する / Combining schedules for two and three copies
各段階で語 $w$ の使用数 $U_t(w)$ が直前の在庫以下であることを検査する。生成数を $V_t(w)$ とすれば
At each stage the use $U_t(w)$ of a word must fit its incoming multiplicity. With production $V_t(w)$ the update is
=N_t(w)=N_{t-1}(w)-U_t(w)+V_t(w).
この検査を通る $q=2,3$ の手順がそれぞれ七段と五段で $q(P^4+Q^4)$ から $qT^4$ を作る。直和で $q\ge2$ のすべてを得る。この論法では一部だけの場合は決まらない。
Certified schedules convert $q(P^4+Q^4)$ to $qT^4$ in seven stages for $q=2$ and five for $q=3$. Direct sums cover every $q\ge2$, leaving the single-copy case undecided.

411 五桁を三桁と二桁に分配する / Allocating five digits between two terms
可逆な桁写像なら、射影非同値性により目標の四文字をすべて保ったまま入力の一文字を消せる。第一項に三桁、第二項に二桁を割り当てて積縮約する。触媒の最大切片階数と残りの桁の共通因子を消去すると
For invertible digit maps, projective inequivalence lets a covector kill a source letter while retaining all four target letters. Use three digits against the first summand and two against the second in the same product contraction. Cancel the maximal slice rank of the catalyst and the common factors from unused digits to obtain
=4^5p\le(3^3\,4^2+4^3\,3^2)q=1008q.

521 特異な写像の処理 / Singular maps
特異な桁では像全体を消しても目標は三文字以上残る。他の各桁を残る項に使えば生存数の比は高々 $3/4$。従って $p/q\le(3/4)^{n-2}$ となり、五桁以上で共通の上界 $63/64$ が従う。
At a singular digit annihilate the entire image, retaining at least three target letters. Each other digit cuts the surviving term to a ratio of at most $3/4$. Thus $p/q\le(3/4)^{n-2}$, giving the common bound $63/64$ from five digits onward.
`);
