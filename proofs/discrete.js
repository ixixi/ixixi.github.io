// Paired Japanese and English paragraphs. Heading format: key[:premises] [source:]line JA / EN. Use = for a display.
Proofs.add('cycles','f60347423bb98d2a23165f07a0997c9caa6f720b',{"cycles": "papers/B/dense-induced-paths-in-the-boolean-lattice-the-second-term-for-clique-covers-and-optimal-cycle-filtering.tex"},String.raw`
集合の重みが異なる再帰呼出しでも、共通の標識で頂点と辺の和集合を区別する。この再利用と、再帰のたびに一定割合を失わない数え方がともに必要になる。
The same markers distinguish vertices from edge unions even in recursive calls of different weights. Reusing coordinates solves only half the problem. The count must also avoid losing a constant fraction at every depth.

1 226 部分経路をつなぐ三つの交換列 / Three exchange runs between subpaths
先頭ブロック $B$ との交わり $A$ を固定して残りを再帰的に巡る。$A$ から $A'$ へは、まず $A$ を固定して別の座標集合 $C$ に固有の等重み符号 $D_A$ を書き、次に $D_A$ を固定して $A'$ へ移り、最後に $A'$ を保って符号を消す。どの段階でも重みは交換によって保存する。
Recurse on the tail at fixed intersection $A$ with the first block $B$. To move from $A$ to $A'$, keep $A$ fixed while installing its constant-weight code $D_A$ on coordinates $C$. Hold the code fixed while changing the prefix, then keep $A'$ fixed while clearing the code. Every run uses exchanges preserving weight.

2:1 301 余計な包含関係を排除する / Excluding unintended containments
深さの偶奇と次ブロックの占有数が親の遷移と子の記録を分ける。別の子に属する頂点が辺の和集合に含まれるなら、先頭ブロックで一つ増え、残りは完全に一致するしかない。同じ末尾が一方では頂点、他方では辺の和集合と判定される矛盾である。遷移の途中では等重み符号の包含が一致を強制し、同じ交換列内の検査に戻る。
Depth parity and occupancy of the next block distinguish parent transitions from child records. Containment across different children would add one element in the prefix and leave identical tails. The shared test would have to classify that tail as both a vertex and an edge union. Within transitions, containment of equal-weight codes forces equality and reduces the check to one run.
連続する二つの下層頂点の和集合は、上層で両方を含む唯一の候補である。従って余分な辺ができる必要十分条件は、その和集合に第三の下層頂点が含まれることである。この言い換えにより、上層を構築する前に接頭部と遷移符号だけで弦を排除できる。
The union of consecutive lower vertices is their only possible common upper neighbor. An extra edge exists exactly when such a union contains a third lower vertex. This translates the inducedness test entirely into the prefixes and transition codes before inserting upper vertices.

5 385 小さい接頭集合を捨てる費用 / Bound the loss from small prefixes
$b=\lfloor d/h\rfloor$、$t=d-b$ とする。接頭集合の大きさが0か1の項を合計しても、失うのは高々 $W=\binom tk+b\binom t{k-1}$ である。帰納量が自明な下界を超える範囲では $k\ge2b$ となり、二項係数の隣接比を二回使える。
Write $b=\lfloor d/h\rfloor$ and $t=d-b$. Discarding prefixes of size zero or one costs at most $W=\binom tk+b\binom t{k-1}$. Where the inductive bound is nontrivial, $k\ge2b$ allows two successive comparisons of adjacent binomial coefficients.
=bW\le24h^2\binom dk.
大きさ二の全接頭集合に対応する $\binom b2\binom t{k-2}$ をまとめて比較するため、全体に対する損失には $1/b$ が付く。
The comparison pools all size-two prefixes, contributing $\binom b2\binom t{k-2}$. This leaves a factor $1/b$ in the relative loss.

3:5,2 348 密度を保つ帰納量 / A density bound stable under recursion
$B$ の全集合にわたる畳み込みで二つの二項係数がそれぞれ正確に分割される。そこで定数倍を除いて次の量を下界に使う。
Both binomial terms below split exactly under convolution over all subsets of $B$. Up to a constant use the lower bound
=\binom{d-2}{k-1}-\left(\frac{16}{h}-\frac{Q}{d}\right)\binom dk.
親子の補正項の差が $|A|<2$ の枝を捨てる損失を吸収する。中央域で第一項の比は $k(d-k)/(d(d-1))$ だから、$h$ を十分大きく固定すれば正の密度が残る。
The change in the correction term pays for discarding $|A|<2$. The first term has relative size $k(d-k)/(d(d-1))$, so a sufficiently large fixed $h$ leaves positive density in the central range.

6:3 410 所定の長さで誘導路を閉じる / Close a path at any prescribed length
$n$ 個の下側頂点が必要なら、$a=\lfloor n/2\rfloor$ 個の接頭部を順方向と逆方向に一度ずつ読み、それぞれ別の標識を一つ加える。奇数なら始点に第三の標識を付けたものを挟む。折返しの和集合には同じデータの両端点しか入らず、各列の内部では元の非包含性が使える。
For $n$ lower vertices read a prefix of $a=\lfloor n/2\rfloor$ vertices forward and backward with distinct markers. For odd $n$ insert the starting set with a third marker. At each turn the union contains only the two copies with identical data. Within a run the original noncontainments apply.
再帰用と合わせて予約する27座標は固定個数なので、中央域の二項係数に対する正の割合は保たれる。
The 27 reserved coordinates, including those for recursion, cost only a constant factor on central layers.

7 570 逆向きの制約は反鎖から得る / Bound the labels by an antichain
下側のラベル $S_i$ が別の $S_j$ に含まれるなら、$S_j$ の両隣にある二つの上側ラベルがともに $S_i$ を含む。誘導閉路ではその二つに共通の下側の隣接点は $S_j$ だけである。従って下側は反鎖をなし、$t$ 座標での個数は $\binom{t}{\lfloor t/2\rfloor}$ 以下である。
If $S_i\subseteq S_j$, both upper neighbors of $S_j$ contain $S_i$. An induced cycle has just one lower vertex adjacent to both, namely $S_j$. Thus the lower labels form an antichain, of size at most $\binom{t}{\lfloor t/2\rfloor}$ on $t$ coordinates.
座標数を $t$ とすると中央二項係数は定数倍を除き $2^t/\sqrt t$ である。反鎖条件を逆に解けば、単純なビット数下界に $\tfrac12\log_2\log_2 N$ が加わる理由が見える。
The central binomial coefficient on $t$ coordinates has order $2^t/\sqrt t$. Inverting the antichain bound exposes the extra $\tfrac12\log_2\log_2 N$ beyond the elementary bit count.

4:6,7 693 補グラフのクリーク被覆へ / From crowns to clique covers
交互の側のラベルを補集合に替えると、包含は非交差に変わる。同じ側の交差を保証する二座標を足せば各座標が補グラフのクリークになる。逆向きはクリークの所属集合をラベルにする。Sperner の上界と中央層の構成が定数倍で一致するので、$2^t/\sqrt t$ を反転した $\log_2N+\tfrac12\log_2\log_2N+O(1)$ が従う。
Complement the labels on alternate vertices to turn containment into disjointness. Add two coordinates for within-side intersections. Each coordinate now indexes a clique in the complement. Conversely label vertices by clique membership. Sperner’s bound and the central-layer construction agree up to constants, so inverting $2^t/\sqrt t$ gives $\log_2N+\tfrac12\log_2\log_2N+O(1)$.

8:4 705 道と奇閉路に移す / Pass to paths and odd cycles
閉路の頂点を一つ除けば道になる。逆に道の両端を結ぶと、補グラフから一辺を消す必要がある。その両端が共に入るクリークを扱う代わりに、片端をいったん除き、その頂点からの必要な辺を一定個のクリークで補える。道の偶奇を変える一頂点の追加にも同じ操作を使える。
Deleting a vertex from a cycle leaves a path. Closing a path removes one edge from its complement. Omit one endpoint first, then restore its required incident edges with a bounded number of cliques. The same operation changes the parity of a path by adding one vertex.
実際、復元する頂点の隣接先を元の道の偶奇で二分すれば、各部は補グラフでクリークになる。従っていずれの移行でも定数項しか変わらない。
Indeed, split its required neighbors by parity along the remaining path. Each part is a clique in the complement. These transitions affect only the bounded term.
`,{
  "1":["等重み符号を書き、接頭部を替え、符号を消す三つの交換列で、重みを保って部分路を接続できる。","Three exchange runs connect the subpaths at constant weight by writing a code, changing the prefix and erasing the code.",[["transit","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/B/Transit.lean#L78"],["connect","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/B/Itinerary.lean#L43"]]],
  "2":["接頭部と遷移符号を分離すれば、隣り合う二頂点の和集合に第三の下側頂点は含まれない。","Separating prefixes from transition codes ensures that the union of consecutive vertices contains no third lower vertex.",[["separate","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/B/Portals.lean#L101"],["traversal","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/B/Visits.lean#L103"]]],
  "5":["帰納法で接頭部の大きさが2未満の枝を除く損失 $W$ は $bW\\le24h^2\\binom dk$ を満たす。","Discarding prefixes of size below two in the recurrence costs at most $W$ with $bW\\le24h^2\\binom dk$.",[["low_mass","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/B/Weights.lean#L69"]]],
  "3":["中央域の隣接する二層には、下側の層の一定割合を通る誘導路が存在する。","Two adjacent levels in the central range admit an induced path visiting a positive fraction of the lower level.",[["recurrence","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/B/Mass.lean#L45"],["path_bound","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/B/PathBound.lean#L11"]]],
  "6":["中央域の十分大きい二層では、$3\\le n\\le c\\binom dk$ の各 $n$ に対し長さ $2n$ の誘導閉路が存在する。","In sufficiently large central levels, every $3\\le n\\le c\\binom dk$ occurs as half the length of an induced cycle.",[["fold_cycle","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/B/Fold.lean#L89"],["layers","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/B/Density.lean#L68"]]],
  "7":["$t$ 座標の誘導閉路の下側ラベルは反鎖をなし、個数は $\\binom{t}{\\lfloor t/2\\rfloor}$ 以下である。","Lower labels in a crown on $t$ coordinates form an antichain of size at most $\\binom{t}{\\lfloor t/2\\rfloor}$.",[["left_le","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/B/Crown.lean#L76"],["middle","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/B/ChainLimit.lean#L35"]]],
  "4":["偶閉路の補グラフを辺被覆するクリークの最小数は $\\log_2 N+\\tfrac12\\log_2\\log_2 N+O(1)$ となる。","The edge clique cover number of the complement of an even cycle is $\\log_2 N+\\tfrac12\\log_2\\log_2 N+O(1)$.",[["even","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/B/Covers.lean#L70"],["clique_counts","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/B/SecondTerm.lean#L91"]]],
  "8":["道と奇閉路の補グラフでも、辺クリーク被覆数は偶閉路の場合と加法定数の範囲で一致する。","Passing to complements of paths or odd cycles changes the edge clique cover number by only a bounded additive term.",[["compare_all","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/B/Complete.lean#L100"],["odd_cycles","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/B/Odd.lean#L82"]]]
});
Proofs.highlight('cycles',[
  ["6","密な範囲での全ての偶数長","All even lengths in a dense range","$k/d$ が0と1から一定以上離れた十分大きい次元では、隣接する二層の包含グラフに、長さ $2n$ の誘導閉路が次の範囲の全ての整数 $n$ で存在します。定数 $c>0$ は中央域の取り方に依存します。","For sufficiently large $d$ with $k/d$ bounded away from zero and one, the inclusion graph on adjacent levels has an induced cycle of length $2n$ for every integer in the range below. The positive constant depends on that central range.","3\\le n\\le c\\binom dk"]
]);

Proofs.add('arrays','931c0888f01246aa9e72aae9f575775fb6c2113a',{"arrays": "paper/main.tex"},String.raw`
三点の像で置換を識別する際、二列に共通する出力は同時には使えない。この重複分を残して数えると、上界とその等号条件を同時に取り出せる。
Three images identify a permutation. An output shared by two columns cannot be used in both. Keeping that overlap in the count produces the bound and its equality cases together.

1 298 最も小さい三列 / The three smallest columns
占有数の小さい三列を $a\le b\le c$ とし、最初の二列の像集合の共通部分の大きさを $j$ とする。異なる三点で一致する二置換はないので
Let $a\le b\le c$ be the three smallest column sizes and $j$ the overlap of the first two image sets. No two permutations agree at three distinct inputs, hence
=q+1+h\ge a+b+(q-1)c,\qquad t\le\min\{abc,(q-1)(ab-j)\}.
第二の項では異なる二つの出力を指定した後、第三の像には高々 $q-1$ 通りしか残らない。
The second count first specifies two distinct outputs, leaving at most $q-1$ possibilities for the third.
三列の像を固定すれば置換は高々一つである。最初の二列の像は異なる必要があるので、単に列サイズを掛けると重複する像の分だけ緩くなる。共通セルが多い範囲ほどこの補正が効く。
Three images uniquely determine a permutation in the family. The first two images must be distinct. A product of column sizes therefore overcounts by allowing the same image twice. Correcting this is most effective when the image sets overlap heavily.

2:1 319 端点以外での厳密性 / Strictness away from the endpoints
$q\ge3$ で $H=h-q+1$ とする。$b\le2$ では列の大きさを直接比較して $t-2\le(q-1)H$。目標の直線の傾きは $q-1$ より大きい。$b\ge3$ なら $j\ge a+b-q-1$ と $c\ge b$ を代入すると、次の差は $b-a$ と $q+1-b$ の正係数の線形結合で下から抑えられる。
For $q\ge3$ put $H=h-q+1$. If $b\le2$, direct comparison gives $t-2\le(q-1)H$, with slope strictly below the claimed one. If $b\ge3$, substitute $j\ge a+b-q-1$ and $c\ge b$. The following slack is bounded below by a positive linear combination of $b-a$ and $q+1-b$.
=(q^3-q-2)H-(q^2+1)(t-2).
従って等号は最小の二置換か全盤面に限る。三文字は別に数える。射影直線の鋭い三重推移性により有限体上で両端が実現する。
Equality thus requires a minimal pair or the full board. Three symbols are counted separately. Sharp triple transitivity on the projective line realizes the endpoints over finite fields.

4:2 101 単一の置換を含めて上界を引き直す / Include the singleton endpoint
$t=1$ では余分なセルがない。$Q=q(q+1)$ とし、全盤面とこの一点を結ぶと
At $t=1$ there are no extra cells. With $Q=q(q+1)$ the line joining this point to the full board is
=Q(t-1)\le(q^3-q-1)h.
二置換の端点がこの直線の下にあるので先の評価から従う。両端以外では不等号が厳しくなる。以後はこの形で、ラベルを一つ増やす利得と失う単純点の個数を比較する。
The two-permutation endpoint lies strictly below this line. The preceding estimate therefore yields strictness away from the new endpoints. This version compares gains from extra labels with losses of simple tensors.
一つの置換しかないときは余剰セルが零である。この点から二つの等号候補へ引いた直線の傾きを比較すると、置換を一つ含む場合まで延長した上界でどちらの端点が効くかが決まる。
A singleton permutation has no excess cells. Compare the slopes of lines from this point to the two equality candidates. The larger slope determines the bound that also applies to singleton families.

5 572 共通ブロックを外れる因子の制約 / Restrict factors outside the common block
可逆な二次ブロックを固定し、単純点との差の行列化を考える。ブロックの外に独立な行方向と列方向が同時に現れると、可逆な二次小行列に一行一列を足して非零の三次小行列ができる。同じ検査を残りの因子にも使うと、基底切片から外れる場合は一因子だけが動き、最初の二因子はそれぞれ指定平面内にある。
Fix an invertible two-dimensional block and flatten its difference with a simple point. Independent row and column directions outside the block extend its pivot to a nonzero minor of order three. Applying the same test to the remaining factors leaves only one varying factor off the base slice, with the first two directions in the designated planes.

6:5 604 二切片から体上の分解を取り出す / Recover a decomposition over the field
二つの単純項からなる差の非零切片を基底切片から適当な倍率で引けば、一項を必ず消せる。そのためにはある $\ell$ について次の式が零にならなければならない。
Subtract a suitable multiple of a nonzero slice from the base slice of a two-term decomposition. One term cancels, so for some $\ell$ we need
=\det(M-\ell xy^{\mathsf T})||=\det M-\ell y^{\mathsf T}\operatorname{adj}(M)x.
逆に一次係数が非零なら、基礎体内で $\ell$ を選べる。残ったランク1の行列と $xy^{\mathsf T}$ にそれぞれ残りの因子を付ければ分解になる。
Conversely, a nonzero linear coefficient determines $\ell$ in the ground field. Attach the remaining factors to the residual rank-one matrix and to $xy^{\mathsf T}$ to recover the decomposition.

3:6,4 646 禁止セルからテンソル族を復元する / Recovering tensor families from forbidden cells
共通ブロックの可逆行列 $M$ ごとに、単純点との両立を妨げる方向対は $y^{\mathsf T}\operatorname{adj}(M)x=0$ を満たし、射影直線間の全単射のグラフになる。行列をスカラー倍してもグラフは同じで、逆も成り立つ。許される単純点と同じラベルの全行列を加えて完備化すると、個数は置換数と禁止セル数だけで決まる。単集合を含む評価を代入すれば欠損の下界を得て、真部分族では必ず不等号が厳密になる。
For an invertible block $M$, forbidden direction pairs for the exceptional simple points satisfy $y^{\mathsf T}\operatorname{adj}(M)x=0$. They form the graph of a projective bijection that determines $M$ up to scalar. Complete the family by adding all compatible simple points and every matrix with an existing label. Its size depends only on the numbers of permutations and forbidden cells. Substitution of the incidence bound including singletons yields the deficit inequality, strict for every proper subfamily of the completion.

7:3,4 802 欠損の等号を決める二条件 / The two conditions for equality in the deficit
一ラベルの完備族の大きさを $E$、一セル当たり失う点数を $B$ とする。禁止セルが $h$ 個増える一方で、ラベル一つからは $q-1$ 個の非零スカラー倍を得る。従って
Write $E$ for the one-label completion size and $B$ for the number of points lost per cell. The $h$ additional forbidden cells cost $Bh$, while each new label adds $q-1$ scalar multiples. Hence
=|\mathcal C(G)|=E-Bh+(q-1)(t-1).
ここで置換の不等式を使う。欠損の等号には完備化で新たな点が増えず、かつラベルが単一または射影変換全体であることが必要十分になる。
Insert the permutation inequality. Equality in the deficit requires and suffices that completion add nothing and that the labels be a singleton or the full projective group.
`,{
  "1":["三点で決まる置換の個数は、占有数が最小の三列の積と、最小二列で異なる像を選ぶ数の $q-1$ 倍の両方で抑えられる。","For permutations determined by three values, the count is at most the product of the three smallest column sizes and at most $q-1$ times the number of distinct-image choices in the first two.",[["least_three","https://github.com/ixixi/finite-field-tensor-extrema/blob/931c0888f01246aa9e72aae9f575775fb6c2113a/FiniteFieldTensorExtrema/SecondColumns.lean#L38"],["triple_count","https://github.com/ixixi/finite-field-tensor-extrema/blob/931c0888f01246aa9e72aae9f575775fb6c2113a/FiniteFieldTensorExtrema/SecondColumns.lean#L66"],["pair_count","https://github.com/ixixi/finite-field-tensor-extrema/blob/931c0888f01246aa9e72aae9f575775fb6c2113a/FiniteFieldTensorExtrema/SecondColumns.lean#L79"]]],
  "2":["二置換以上の族で個数の上界に達するのは、最小の和集合を持つ二置換か、全盤面を埋める最大族に限る。","Among families of at least two permutations, only a minimum-union pair and a maximum family covering the board attain the linear bound.",[["second_line","https://github.com/ixixi/finite-field-tensor-extrema/blob/931c0888f01246aa9e72aae9f575775fb6c2113a/FiniteFieldTensorExtrema/Second.lean#L16"],["multiple_line","https://github.com/ixixi/finite-field-tensor-extrema/blob/931c0888f01246aa9e72aae9f575775fb6c2113a/FiniteFieldTensorExtrema/Multiple.lean#L17"]]],
  "4":["一置換から始めて余分なセルを $h$ 個使うと、追加できる置換は高々 $h(q^3-q-1)/(q^2+q)$ 個である。","Starting from a single permutation, each extra cell allows at most $(q^3-q-1)/(q^2+q)$ additional permutations on average.",[["sharp_graph","https://github.com/ixixi/finite-field-tensor-extrema/blob/931c0888f01246aa9e72aae9f575775fb6c2113a/FiniteFieldTensorExtrema/Incidence.lean#L162"],["compare_lines","https://github.com/ixixi/finite-field-tensor-extrema/blob/931c0888f01246aa9e72aae9f575775fb6c2113a/FiniteFieldTensorExtrema/PairBounds.lean#L69"]]],
  "5":["可逆ブロックと両立する単純点が基底切片を外れるなら、外側で動く因子は一つだけで、最初の二因子は指定平面に属する。","A compatible simple point off the base slice varies in only one outer factor, and its first two factors lie in the specified planes.",[["single_tail","https://github.com/ixixi/finite-field-tensor-extrema/blob/931c0888f01246aa9e72aae9f575775fb6c2113a/FiniteFieldTensorExtrema/Forms.lean#L58"],["leaf_form","https://github.com/ixixi/finite-field-tensor-extrema/blob/931c0888f01246aa9e72aae9f575775fb6c2113a/FiniteFieldTensorExtrema/Forms.lean#L80"]]],
  "6":["基底切片を外れた差が基礎体上で二項に分解できるのは、行列式の一次係数が非零のときに限る。","Off the base slice, the difference splits into two terms over the ground field exactly when the linear coefficient of the determinant is nonzero.",[["cross_ne","https://github.com/ixixi/finite-field-tensor-extrema/blob/931c0888f01246aa9e72aae9f575775fb6c2113a/FiniteFieldTensorExtrema/Pencil.lean#L56"],["leaf_two","https://github.com/ixixi/finite-field-tensor-extrema/blob/931c0888f01246aa9e72aae9f575775fb6c2113a/FiniteFieldTensorExtrema/Pencil.lean#L96"]]],
  "3":["可逆ブロックの禁止方向対は射影変換のグラフをなし、完備族の大きさはラベル数と禁止セル数で決まる。","The forbidden direction pairs of an invertible block form the graph of a projectivity. The label and forbidden-cell counts determine the completed family size.",[["compatible_iff","https://github.com/ixixi/finite-field-tensor-extrema/blob/931c0888f01246aa9e72aae9f575775fb6c2113a/FiniteFieldTensorExtrema/Completion.lean#L69"],["count_completion","https://github.com/ixixi/finite-field-tensor-extrema/blob/931c0888f01246aa9e72aae9f575775fb6c2113a/FiniteFieldTensorExtrema/Counting.lean#L45"]]],
  "7":["欠損の下界で等号が成り立つのは、族が完備で、ラベルが一個または射影変換全体のときに限る。","The deficit bound is sharp exactly for complete families whose labels are a singleton or the full projectivity group.",[["deficit","https://github.com/ixixi/finite-field-tensor-extrema/blob/931c0888f01246aa9e72aae9f575775fb6c2113a/FiniteFieldTensorExtrema/Rigidity.lean#L87"],["local_extrema","https://github.com/ixixi/finite-field-tensor-extrema/blob/931c0888f01246aa9e72aae9f575775fb6c2113a/FiniteFieldTensorExtrema/Local.lean#L103"]]]
});
Proofs.highlight('arrays',[
  ["2","二つの端点だけが等号を与える","Only the endpoints attain equality","$q\\ge2$、$t\\ge2$ とし、どの二置換も一致する位置は高々二つとします。$\\mu=\\max(2,q-1)$ とすると、等号は $(h,t)=(\\mu,2)$ と $(q(q+1),q^3-q)$ に限られます。","Let $q,t\\ge2$ and let any two permutations agree in at most two positions. With $\\mu=\\max(2,q-1)$, equality below occurs exactly at $(h,t)=(\\mu,2)$ and $(q(q+1),q^3-q)$.","[q(q+1)-\\mu](t-2)\\le(q^3-q-2)(h-\\mu)"]
]);

Proofs.add('signs','4b2f175c75c8c95d31003e93c133a4d468a00f14',{"signs": "paper/main.tex"},String.raw`
偶数長では、自由な持ち上げが偶数重みの層ごとに一次元ずつ節約できる。不変性を課したときにこの節約が消える理由は、定数成分と一次調和成分を同時に調べると見えてくる。
For even length, unrestricted lifts save one dimension at each interior even weight. To see why invariance can remove this saving, track the constant and first harmonic components simultaneously.

1 589 交差数に関するアフィン表示 / Affine dependence on intersection size
$a=|X|$, $b=|Z|$, $u=|X\cap Z|$ とする。二階差分条件により、固定した重み対の符号列は法 4 で $p_{ab}+q_{ab}u$ と書け、傾きは偶数である。$u$ を平均 $ab/N$ と中心化した内積に分けると、定数成分の重み表は高々 $N+1$ 次、残りは $N-1$ 次の表の $N-1$ 重複となる。
Write $a=|X|$, $b=|Z|$, $u=|X\cap Z|$. The second-difference condition gives an affine lift $p_{ab}+q_{ab}u$ modulo four at fixed weights, with even slope. Splitting $u$ into its mean $ab/N$ and a centered inner product leaves a constant table of size at most $N+1$ and $N-1$ copies of a table of size $N-1$.
=M_N=(N+1)+(N-1)^2||=N(N-1)+2.
各重み対で交差数の取り得る範囲は整数区間である。その左端でニュートン展開すると、法の下で $m$ 階以上の差分が消える場合は二項係数基底の最初の $m$ 項で表せる。二項係数を使うため、法の下で階乗を割る必要がない。
For a fixed weight pair the attainable intersections form an integer interval. Newton expansion at its left endpoint uses only the first $m$ binomial terms modulo the modulus once the $m$th differences vanish. This basis avoids dividing by factorials in the residue ring.

5 711 法 2 の小行列を有理ランクに移す / Lift a binary minor to rational rank
すべてが法 4 で一になる行を基準にし、他の行から引いて二で割る。こうして得た整数行列の法 2 での値は、各成分にどの四の倍数を加えたかに依存しない。二進の行列を左右から掛けて単位行列を得られれば、同じ積を整数で取った行列式は奇数である。
Subtract a reference row congruent to one modulo four from the other rows and halve them. The resulting integer rows modulo two are independent of every choice of lift. If binary left and right multipliers give an identity, the determinant of the corresponding integer product is odd.
従って層ごとの独立性をすべての整数持ち上げに共通する有理ランクの下界にできる。
Thus independence on each layer gives a rational rank bound uniform over integer lifts.
二で割る前の差は法 2 では零になる。符号が一致する剰余構造を先に取り除けば、法 4 で変えられない情報が二元体の小行列式として残る。その行列式が奇数なら、どの整数代表でも有理数上で消えない。
Before halving, the differences vanish modulo two. Removing that common factor exposes the information fixed modulo four as a binary minor. An odd determinant is nonzero over the rationals for every integral representative.

2:5 785 偶数層で失う一次元 / One dimension lost on even layers
下界の例は同じ正の重みの対で $(-1)^{a-1+u}$、他で一とする。空集合の行を引いて二で割ると法 2 で各層を独立に読める。一点交換で $z_i-z_j$ が得られ、元の行から $a-1+az_j$ も得る。定数と座標差を圧縮して各内部層から $N$ 次、$N,a$ がともに偶数のときだけ $N-1$ 次の単位行列を取り出す。両端を加えれば任意の持ち上げへの下界になる。
Use $(-1)^{a-1+u}$ on equal positive weights and one elsewhere. Subtract the empty row and divide by two to read the layers independently modulo two. Exchanging one element gives $z_i-z_j$, and an original row then supplies $a-1+az_j$. Compression extracts an identity of size $N$ on each interior layer, reduced to $N-1$ only when both $N$ and $a$ are even. Adding the endpoints gives a bound for every lift.

3:1 864 二座標を特別扱いする構成 / Singling out two coordinates
偶数の $N$ で異なる $k,l$ を選び、次の恒等式を傾きに掛ける。
For even $N$ distinguish $k\ne l$ and multiply the slope by the identity
=u=az_l+x_kb-Nx_kz_l||+\sum_{i\ne k,l}(x_i-x_k)(z_i-z_l).
法 4 では第三項を捨て、第二項の $b$ を偶奇だけにできる。必要な階数は合計 $(N+1)+(N-1)(N-2)+N/2$ で先の下界に一致する。
Modulo four the third term drops out and only the parity of $b$ matters in the second. The cost $(N+1)+(N-1)(N-2)+N/2$ matches the preceding lower bound.

6:2,3 866 対称性を課さない最適値 / The unrestricted optimum
偶数長では節約できる層は $2,4,\ldots,N-2$ のちょうど $N/2-1$ 層で、二座標を選ぶ構成の費用と一致する。奇数長では欠落がなく、アフィン表示で既に下界に届く。
For even length precisely the $N/2-1$ layers $2,4,\ldots,N-2$ allow a saving, matching the two-coordinate construction. At odd length no layer is deficient and the affine representation already attains the bound.
=R_{\rm free}=M_N-\begin{cases}0&N\text{ odd},\\N/2-1&N\text{ even}.\end{cases}

7 553 高次成分の重複度と低次の損失 / Charge low-degree losses to multiplicity
調和次数 $j$ のブロックのランクを $r_j$、重複度を $g_j$ とする。高次を取り除くとき、定数と一次の二つのブロックのランク増加を重複度込みで高々 $N\sum_{j\ge2}r_j$ と評価できる。$N\ge8$ では $g_j\ge N$ だから
Write $r_j$ for harmonic block ranks and $g_j$ for their multiplicities. Truncating higher terms increases the total cost of the constant and linear blocks by at most $N\sum_{j\ge2}r_j$. For $N\ge8$ the multiplicities satisfy $g_j\ge N$, giving
=\operatorname{rank}A_{\rm aff}+\sum_{j\ge2}(g_j-N)r_j\qquad\le\operatorname{rank}A.
従って対称な下界を示すには、この範囲ではアフィンな持ち上げの二つのブロックを同時に調べれば足りる。
It suffices in this range to force both affine blocks at once.

4:7,1 925 不変な持ち上げの障害 / The obstruction for invariant lifts
別の符号表で一次係数を二で割った表と平均成分 $C_0+(ab/N)C_1$ の双方を正則にする。分母 $N$ の二冪を行と列に分配し、空集合に対応する行を利用して差を二で割ると、法 2 で正則性が見える。高次調和成分で低次の階数を減らしても重複度の費用で相殺される。$N=4,6$ は各ブロックを直接比較する。
A second sign pattern forces full rank simultaneously in the halved slope table and the mean component $C_0+(ab/N)C_1$. Split the powers of two in the denominator between rows and columns, subtract multiples of the weight-zero row and halve to detect invertibility modulo two. Higher harmonic blocks cost enough in multiplicity to offset any lower-block saving. The cases $N=4,6$ require direct block comparisons.

8:4,2 945 不変な持ち上げの最適値 / The invariant optimum
偶数長の例では定数部分が $N+1$、一次部分が重複度込みで $(N-1)^2$ を要する。小さい偶数長では重複度の一律な評価が使えず、$N=4$ では二次ブロックを、$N=6$ では二次と三次を分けて損失を補う。奇数長では自由な持ち上げへの下界が既に $M_N$ である。
The even witness costs $N+1$ in the constant block and $(N-1)^2$ with multiplicity in the linear block. Small even lengths require separate accounting, using degree two for $N=4$ and degrees two and three for $N=6$. At odd length the unrestricted lower bound already gives $M_N$.
`,{
  "1":["二階差分条件から法 4 で交差サイズのアフィン表示が得られ、そのランクは高々 $N(N-1)+2$ である。","The second-difference condition gives a lift affine in the intersection size modulo four with rank at most $N(N-1)+2$.",[["affine_lift_reduction","https://github.com/ixixi/sign-matrix-thresholds/blob/4b2f175c75c8c95d31003e93c133a4d468a00f14/SignMatrixThresholds/Interpolation.lean#L156"],["shared_affine_rank","https://github.com/ixixi/sign-matrix-thresholds/blob/4b2f175c75c8c95d31003e93c133a4d468a00f14/SignMatrixThresholds/FreeLift.lean#L46"]]],
  "5":["行差を二で割った行列の法 2 での独立性は、すべての整数持ち上げに共通の有理ランク下界を与える。","Binary independence of the halved row differences gives a rational rank lower bound valid for every integral lift.",[["extend_lower","https://github.com/ixixi/sign-matrix-thresholds/blob/4b2f175c75c8c95d31003e93c133a4d468a00f14/SignMatrixThresholds/Packing.lean#L66"],["identity_obstruction","https://github.com/ixixi/sign-matrix-thresholds/blob/4b2f175c75c8c95d31003e93c133a4d468a00f14/SignMatrixThresholds/Diagonal.lean#L14"]]],
  "2":["各内部重み層 $a$ から得る次元は通常 $N$ で、$N$ と $a$ がともに偶数のときだけ $N-1$ になる。","Each interior weight layer $a$ supplies $N$ dimensions except when both $N$ and $a$ are even, when it supplies $N-1$.",[["augmented_rank","https://github.com/ixixi/sign-matrix-thresholds/blob/4b2f175c75c8c95d31003e93c133a4d468a00f14/SignMatrixThresholds/BinaryRank.lean#L102"],["layer_sum","https://github.com/ixixi/sign-matrix-thresholds/blob/4b2f175c75c8c95d31003e93c133a4d468a00f14/SignMatrixThresholds/Packing.lean#L121"]]],
  "3":["偶数長では二座標を区別すると、第一成分の残りを $N-2$ 個の座標差と偶奇の項で表せる。","For even length, distinguishing two coordinates reduces the interaction modulo four to $N-2$ coordinate differences and lower-rank parity terms.",[["centered_product","https://github.com/ixixi/sign-matrix-thresholds/blob/4b2f175c75c8c95d31003e93c133a4d468a00f14/SignMatrixThresholds/FreeLift.lean#L19"],["free_affine_lift","https://github.com/ixixi/sign-matrix-thresholds/blob/4b2f175c75c8c95d31003e93c133a4d468a00f14/SignMatrixThresholds/FreeLift.lean#L104"]]],
  "6":["$N\\ge4$ で自由な持ち上げの最適ランクは、奇数長で $M_N$、偶数長で $M_N-N/2+1$ になる。","For $N\\ge4$, the optimal unrestricted rank is $M_N$ at odd lengths and $M_N-N/2+1$ at even lengths.",[["packed_staircase","https://github.com/ixixi/sign-matrix-thresholds/blob/4b2f175c75c8c95d31003e93c133a4d468a00f14/SignMatrixThresholds/Packing.lean#L132"],["order_two_exact","https://github.com/ixixi/sign-matrix-thresholds/blob/4b2f175c75c8c95d31003e93c133a4d468a00f14/SignMatrixThresholds/SymmetryCost.lean#L48"]]],
  "7":["$N\\ge8$ では高次の調和成分を除くとき、低次ブロックのランク増加を高次の重複度で相殺できる。","For $N\\ge8$, higher harmonic multiplicities cover the possible increase in the low-degree ranks under affine truncation.",[["high_mult","https://github.com/ixixi/sign-matrix-thresholds/blob/4b2f175c75c8c95d31003e93c133a4d468a00f14/SignMatrixThresholds/TruncationRank.lean#L39"],["truncation_rank","https://github.com/ixixi/sign-matrix-thresholds/blob/4b2f175c75c8c95d31003e93c133a4d468a00f14/SignMatrixThresholds/TruncationRank.lean#L101"]]],
  "4":["同一の符号表で、対称なアフィン持ち上げの平均ブロックと傾きブロックがともに正則になる。","One sign table forces both the mean and slope blocks to be nonsingular in every invariant affine lift.",[["mean_full","https://github.com/ixixi/sign-matrix-thresholds/blob/4b2f175c75c8c95d31003e93c133a4d468a00f14/SignMatrixThresholds/MeanRank.lean#L125"],["affine_forced","https://github.com/ixixi/sign-matrix-thresholds/blob/4b2f175c75c8c95d31003e93c133a4d468a00f14/SignMatrixThresholds/SlopeRank.lean#L82"]]],
  "8":["$N\\ge4$ では対称性を保つ最適ランクは常に $N(N-1)+2$ であり、偶数長でも節約は生じない。","For every $N\\ge4$, the optimal invariant rank is $N(N-1)+2$, including at even lengths.",[["invariant_forced","https://github.com/ixixi/sign-matrix-thresholds/blob/4b2f175c75c8c95d31003e93c133a4d468a00f14/SignMatrixThresholds/ShortLengths.lean#L130"],["order_two_exact","https://github.com/ixixi/sign-matrix-thresholds/blob/4b2f175c75c8c95d31003e93c133a4d468a00f14/SignMatrixThresholds/SymmetryCost.lean#L48"]]]
});
Proofs.highlight('signs',[
  ["1","高次調和ブロックを消す合同条件","Eliminating higher harmonic blocks","重みを固定して交差数に関する連続 $m$ 階差分を取ります。全ての差分が法で割り切れることが、次数 $m$ 以上の調和ブロックを一斉に消す不変な持ち上げの存在と同値です。","At each pair of fixed weights take consecutive order-$m$ differences in the intersection size. Divisibility of all of them by the modulus is equivalent to existence of an invariant lift eliminating every harmonic block of degree at least $m$."]
]);

Proofs.add('degree','46523b82ad3c72ede0f441c503b6c83483ebb2fd',{"degree": "paper/main.tex"},String.raw`
素数刻みの差分は割り切れても零とは限らない。近接する多数の刻みを同時に扱うと、商を消去しながら漸化式の長さを刻みの大きさから切り離せる。
A prime-stride difference may be divisible by its stride and still be large. Eliminating the quotients for many nearby strides makes the recurrence length depend on the spread of the strides.

1 277 大きなシフトを行列の外に置く / Moving long shifts outside the matrix
次数 $k$ の整数値標本列 $c$ では、素数 $r$ と $rd>k$ に対して $\Delta_r^dc$ は $r$ の倍数になる。実際、法 $r$ で $(E^r-1)^d=(E-1)^{rd}$ である。$r=p+h_i$ と分け、$E^{pj}$ は列に作用させておく。商の消去に使う多項式行列は
For integral samples $c$ of a degree-$k$ polynomial, $\Delta_r^dc$ is divisible by a prime $r$ when $rd>k$, since $(E^r-1)^d=(E-1)^{rd}$ modulo $r$. Write $r=p+h_i$ and apply $E^{pj}$ to the sequence first. Elimination uses
=U_{i,(j,u)}(X)=h_i^uX^{jh_i},\qquad 0\le j\le d,\quad 0\le u\le\ell.
行列式 $f$ の最高次では同じ $j$ の群ごとに Vandermonde 行列式が残るため零にならない。
The top degree of $f=\det U$ groups equal $j$ together and leaves nonzero Vandermonde factors.

2:1 393 余因子行列を二度使う / Two passes with the adjugate
商の列を $z_i=\Delta_{p+h_i}^dc/(p+h_i)$ とする。$h_i^u$ を掛けた各式に余因子行列を作用させると、最上層への寄与は層を進めるたびに $-p$ 倍される。一方で絶対値は高さと短いシフトだけで抑えられる。整数性から最上層は零になり、もう一度余因子行列を使って下層まで消去すると $f(E)^2c=0$ を得る。
Set $z_i=\Delta_{p+h_i}^dc/(p+h_i)$. Apply the adjugate to the equations multiplied by $h_i^u$. The top-layer component picks up a factor $-p$ with each successive layer, while its size is controlled by the height and short shifts. Integrality forces that component to vanish. A second adjugate pass eliminates the lower layers and yields $f(E)^2c=0$.

5 535 狭い区間に必要な本数の素数を確保する / Supply enough nearby prime strides
素数の重み付き個数の上下界を引き算して $(x,64x]$ の素数を数え、短い区間に分けて平均を取る。密な一つの区間の最初の素数を $p$ とすれば、その後の素数との差 $h_i$ は全て小さい。必要本数は行列の列数 $(d+1)(\ell+1)$ である。
Subtract bounds for weighted prime counts on $(x,64x]$ and average over short intervals. Take the first prime $p$ in a dense interval. All offsets $h_i$ to the other chosen primes are small. The required count is the column number $(d+1)(\ell+1)$.
$p$ は $dp>k$ と商の整除性に、区間幅 $H$ は行列式の次数と有効区間の損失に効く。この二つを別の尺度で選べるため、標本長のほぼ全域に及ぶ次数を除外できる。
The large scale $p$ controls $dp>k$ and divisibility, while the window width $H$ controls determinant degree and the lost part of the sample. Their separate scales yield the wide forbidden interval.

6 248 最高次差分の高さは刻みの冪で増える / The leading difference scales with the stride
刻み一の $k$ 階差分は最高次係数の $k!$ 倍で、零でない整数である。刻みを $h$ にすると $h^k$ 倍になる。標本がすべて絶対値 $B$ 以下なら二項展開から
The unit-stride difference of order $k$ equals $k!$ times the leading coefficient, a nonzero integer. Stride $h$ multiplies this by $h^k$. Expanding with all samples bounded by $B$ gives
=h^k\le|\Delta_h^k c_0|\le2^kB\qquad (kh\le N).
これは漸化式を使わない評価で、次数が既に小さくなった段階で正確な整数の境界を与える。
This estimate is independent of the recurrence. Once the degree is small it supplies the exact integer endpoint.
$k$ 階差分は刻み1で非零の整数であり、刻みを $h$ に変えると $h^k$ 倍になる。一方、絶対値で評価した二項係数の総和は $2^k$ である。固定した低次数の候補に $h=\lfloor N/k\rfloor$ を使えば成長率を直接比較できる。
The top difference at unit stride is a nonzero integer. At stride $h$ it scales by $h^k$, while the absolute binomial weights sum to $2^k$. For a fixed positive low-degree candidate set $h=\lfloor N/k\rfloor$ and compare growth rates directly.

3:2,5,6 498 有限区間から次数を拘束する / From a finite window to a degree bound
シフトした有効区間が連続して最初の $k+1$ 点を覆うので、漸化式は多項式恒等式になる。従って $k<2\deg f$。高次数域の外では、短区間に集まった素数を選んでこの上界を $(\log N)^6$ 以下にできる。最後に $h=\lfloor N/k\rfloor$ で最高次差分を取り、$h^k\le2^kB$ から $B=O(N^\gamma)$ なら $k\le\lfloor\gamma\rfloor$ を得る。
The translated windows cover the first $k+1$ starts, making the recurrence a polynomial identity. Thus $k<2\deg f$. Outside the high-degree regime a cluster of primes makes this bound at most $(\log N)^6$. For $k>0$ take the top difference at $h=\lfloor N/k\rfloor$. Then $h^k\le2^kB$ forces $k\le\lfloor\gamma\rfloor$ when $B=O(N^\gamma)$.

4:3 761 周期性の鋭い閾値 / The sharp periodicity threshold
刻み $s$ の高階差分が消えると各剰余類で Newton 補間が使える。次数に線形の余裕があれば高次数域は排除され、閾値付近では各列はアフィンになる。高さ $B$ の非定数整数等差列は高々 $2B+1$ 項。最短の剰余類に $2B+2$ 項あれば周期性が従い、一項足りなければそこに $j-B$ を置ける。
Vanishing higher stride-$s$ differences give Newton polynomials on residue classes. Linear slack excludes the high-degree regime, leaving affine sequences near the threshold. A nonconstant integer progression of height $B$ has at most $2B+1$ entries. Having $2B+2$ on the shortest class forces periodicity. One sample short, put $j-B$ there.
各剰余類では列は次数 $a-1$ 以下の多項式になる。長さが足りない方向の鋭さは、最短の剰余類だけで $-B$ から一ずつ増える一次列を使い、他を定数にすれば分かる。逆方向では線形の余裕が高次数の選択肢を消す。
On each residue class the samples form a polynomial of degree at most $a-1$. For sharpness below the threshold, let only the shortest class increase by ones starting at $-B$ and keep all others constant. Conversely the fixed linear margin excludes the high-degree alternative.
`,{
  "1":["素数刻み $r$ で $rd>k$ なら $d$ 階差分は $r$ で割り切れ、近接する刻みの商を短いシフトの行列にまとめられる。","For prime strides $r$ with $rd>k$, the $d$th differences are divisible by $r$. Nearby strides give a system involving only short shifts.",[["Samples.stride_dvd","https://github.com/ixixi/polynomial-degree-gaps/blob/46523b82ad3c72ede0f441c503b6c83483ebb2fd/PolynomialDegreeGaps/Window.lean#L92"],["rows_pack","https://github.com/ixixi/polynomial-degree-gaps/blob/46523b82ad3c72ede0f441c503b6c83483ebb2fd/PolynomialDegreeGaps/Recurrence.lean#L27"]]],
  "2":["高さの制約で最上層が零になると、余因子行列をもう一度作用させて $f(E)^2c=0$ を得る。","Once the height bound forces the top layer to vanish, a second adjugate pass yields the recurrence $f(E)^2c=0$.",[["Rows.top_zero","https://github.com/ixixi/polynomial-degree-gaps/blob/46523b82ad3c72ede0f441c503b6c83483ebb2fd/PolynomialDegreeGaps/Lift.lean#L92"],["Rows.eliminate","https://github.com/ixixi/polynomial-degree-gaps/blob/46523b82ad3c72ede0f441c503b6c83483ebb2fd/PolynomialDegreeGaps/Elimination.lean#L67"]]],
  "5":["大きな基準素数の近くに、消去行列の列数を満たすだけの素数刻みを短い区間内で選べる。","A short interval near a large base prime supplies enough distinct prime strides to fill the elimination matrix.",[["prime_window","https://github.com/ixixi/polynomial-degree-gaps/blob/46523b82ad3c72ede0f441c503b6c83483ebb2fd/PolynomialDegreeGaps/Parameters/Primes.lean#L45"],["parameters","https://github.com/ixixi/polynomial-degree-gaps/blob/46523b82ad3c72ede0f441c503b6c83483ebb2fd/PolynomialDegreeGaps/Parameters/Selection.lean#L57"]]],
  "6":["次数 $k$、高さ $B$ の整数値標本では、$kh\\le N$ のとき最高次差分から $h^k\\le2^kB$ が従う。","For integer samples of degree $k$ and height $B$, the top difference implies $h^k\\le2^kB$ whenever $kh\\le N$.",[["Samples.highest_ne","https://github.com/ixixi/polynomial-degree-gaps/blob/46523b82ad3c72ede0f441c503b6c83483ebb2fd/PolynomialDegreeGaps/Window.lean#L154"],["Samples.height_bound","https://github.com/ixixi/polynomial-degree-gaps/blob/46523b82ad3c72ede0f441c503b6c83483ebb2fd/PolynomialDegreeGaps/Window.lean#L162"]]],
  "3":["高さが $O(N^\\gamma)$ で標本長が十分大きければ、高次数域を外れた次数は $\\lfloor\\gamma\\rfloor$ 以下である。","At height $O(N^\\gamma)$ and sufficiently large sample size, every degree outside the high range is at most $\\lfloor\\gamma\\rfloor$.",[["recurrence_degree","https://github.com/ixixi/polynomial-degree-gaps/blob/46523b82ad3c72ede0f441c503b6c83483ebb2fd/PolynomialDegreeGaps/Transfer.lean#L81"],["degree_dichotomy","https://github.com/ixixi/polynomial-degree-gaps/blob/46523b82ad3c72ede0f441c503b6c83483ebb2fd/PolynomialDegreeGaps/Parameters/Dichotomy.lean#L34"]]],
  "4":["線形の余裕があり $N/s$ が十分大きければ、二階以上の差分の消滅が周期性を強制する閾値は最短剰余類の $2B+2$ 項である。","With a fixed linear margin and large $N/s$, vanishing differences of order at least two force periodicity exactly when the shortest class has at least $2B+2$ samples.",[["period_obstruction","https://github.com/ixixi/polynomial-degree-gaps/blob/46523b82ad3c72ede0f441c503b6c83483ebb2fd/PolynomialDegreeGaps/Periodicity.lean#L16"],["forced_period_iff","https://github.com/ixixi/polynomial-degree-gaps/blob/46523b82ad3c72ede0f441c503b6c83483ebb2fd/PolynomialDegreeGaps/Periodicity.lean#L53"]]]
});
Proofs.highlight('degree',[
  ["4","周期を強制する最短の剰余類","The shortest progression that forces periodicity","$0<\\rho<1$ を固定し、$a\\ge2,\\ sa\\le(1-\\rho)N$、$N/s$ は十分大きいとします。絶対値が整数 $B$ 以下の全整数列で $\\Delta_s^a c=0$ から周期 $s$ が従う必要十分条件は次の通りです。","Fix $0<\\rho<1$, take $a\\ge2$, $sa\\le(1-\\rho)N$ and $N/s$ sufficiently large. For all integer sequences bounded by an integer $B\\ge0$, vanishing order-$a$ differences of stride $s$ force period $s$ exactly when","N+1\\ge s(2B+2)"]
]);

Proofs.add('prices','f60347423bb98d2a23165f07a0997c9caa6f720b',{"prices":"papers/Graphs/graph-prices.tex"},String.raw`
等号判定では最適分布で三辺の寄与を拾います。一方、最良係数の証明は一側の情報開示と型クラスを経て、全分布を同じ三辺の極限へ帰着します。
For equality, expose three edges under the optimizing law. For the sharp coefficient, one-sided disclosure and type classes reduce arbitrary laws to the same three-edge limit.

1 810 完全二部グラフをなす連結成分 / Complete bipartite components
同じ成分内の隣接しない左右の頂点を結ぶ最短路を取る。先頭三辺に短絡があれば最短性に反する。完全な成分では積分布と成分の混合で等号を実現する。
Take a shortest path between nonadjacent opposite vertices of one component. A shortcut across its first three edges contradicts minimality. Products within complete components and a mixture across them attain equality.

2 748 長方形内の超過分 / Excess inside a rectangle
長い語の出現回数を固定し、長方形内の座標を分ける。局所的な符号化で三辺上の利得を残したまま外側のエントロピー項を回収する。
Fix counts in long words and separate the positions inside the rectangle. Local encodings retain the three-edge gain while recovering exterior entropy terms.

3:1,2 810 最適化後の差 / Strictness after optimization
最適分布は全辺で正で、辺と両周辺の確率の積が一定になる。誘導道の三辺に共通な質量を取り出すと利得が消えない。次数に関する評価で差を辺数だけで抑える。
The maximizing law is positive on all edges and equalizes the product of edge and marginal probabilities. Extracting common mass on the induced path preserves a gain. Degree estimates bound it in terms of edge count alone.
=P_*(i,j)P_{*,X}(i)P_{*,Z}(j)=e^{-2\max D}
非完全成分に三辺の誘導道があっても、最適化する分布がその辺を捨てれば局所的な差を直接使えない。そこで辺の質量が小さい場合のエントロピー改善と、十分大きい場合の長方形内の差を分けて見積もる。
The presence of an induced three-edge path would be insufficient if the maximizing law could discard those edges. Separate the entropy gain available at a very small edge mass from the local excess estimate when all relevant masses are appreciable.

4 1154 三辺極限 / The three-edge limit
左右の希少事象を分離し、独立な積で同じ型を反復する。三辺上での規格化した利得の極限を相互情報量の主要項と照合する。
Separate the two rare endpoint events and repeat the type in independent products. Compare the normalized gain limit on the path with the leading mutual information term.

5:4 1261 一般の分布への上界 / The bound for arbitrary laws
片側の観測を低確率で開示して禁止された列の寄与を評価し、型クラスへの適用で相互情報量を回収する。三辺の極限が係数を下からも固定する。
Reveal one observation with small probability to price the forbidden columns. Type classes recover mutual information, and the three-edge limit supplies the matching lower bound.
=\Delta(P)\le\alpha_H\bigl(I(X;Z)-S(C)\bigr)
成分ラベルはどちらの端点からも復元できる。相互情報量の連鎖則を使うと、成分のラベル自体が持つ情報と、各成分内の依存性とに分かれる。後者にだけ成分ごとの評価を使い、確率で重み付けして足す。
Either endpoint determines the component label. The chain rule separates the information in that label from the dependence within each component. Apply the component estimate only to the latter and sum with the component probabilities.
=I(X;Z)=S(C)+\sum_c P(C=c)\,I(X;Z\mid C=c)
`,{
  "1":["三辺の誘導道がないことは辺をもつ全成分が完全二部であることと同値である。","Absence of an induced three-edge path is equivalent to completeness of every nontrivial bipartite component.",[["no_path_iff","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/Graphs/Components.lean#L35"],["biclique_exact","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/Graphs/Classification.lean#L23"]]],
  "2":["長方形内で辺の重みが一様なら、その局所的超過分を質量に比例して全体に加えられる。","For equal edge weights inside a rectangle the local excess lifts in proportion to its mass.",[["rectangle_gain","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/Graphs/Rectangle.lean#L86"],["path_gap","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/Graphs/Path.lean#L130"]]],
  "3":["辺数 $M>0$ の二部グラフに完全二部でない有辺成分があれば、価格とエントロピー下界の差は $1/(12500M^{7/3})$ より大きい。","For a bipartite graph with $M>0$ edges, an incomplete component with edges forces a price gap greater than $1/(12500M^{7/3})$.",[["graph_classification","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/Graphs/Classification.lean#L51"],["graph_number","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/Graphs/PathNumber.lean#L51"],["placed_classification","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/checks/Graphs/ATG/Graphs/Realized/Results.lean#L27"]]],
  "4":["辺の質量を $(u,1-2u,u)$ とすると超過分と相互情報量の比が $u\\downarrow0$ で最良係数に近づく。","For masses $(u,1-2u,u)$ the excess to mutual information ratio approaches the optimal coefficient as $u$ decreases to zero.",[["balanced_limit","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/Graphs/Alpha.lean#L90"],["balanced_sharp","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/Graphs/Alpha.lean#L118"]]],
  "5":["成分変数 $C$ の情報を除いた相互情報量で全有限分布の超過分を鋭く抑えられる。","After subtracting the component entropy, mutual information sharply controls the excess of every finite law.",[["adjusted_disclosure","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/Graphs/Disclosure.lean#L90"],["universal_coefficient","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/Graphs/Sharp.lean#L58"],["simultaneous_results","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/checks/Graphs/ATG/Graphs/Realized/Results.lean#L73"]]]
});
Proofs.highlight('prices',[
  ["5","成分の情報を差し引いた鋭い上界","A sharp bound after removing the component label","同じ平面スペクトル系を固定し、任意の有限同時分布の台の連結成分を $C$ とします。超過分 $\\Delta(P)$ は次の上界をもち、二値変数同士でも係数を改善できません。零になるのは $C$ の下で条件付き独立な場合に限ります。","Fix the same planar spectral system. For any finite joint law let $C$ label its support component. The excess $\\Delta(P)$ satisfies the bound below, with a coefficient sharp even on two bits. It vanishes exactly under conditional independence given $C$.","\\Delta(P)\\le\\alpha_H\\bigl(I(X;Z)-S(C)\\bigr)"]
]);
