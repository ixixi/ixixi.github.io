// Paired Japanese and English paragraphs. Heading format: key[:premises] [source:]line JA / EN. Use = for a display.
Proofs.add('tests','c06b1acdf0c2c352ce9c27f6d76e99e409579624',{"tests": "paper/main.tex"},String.raw`
検査を通るテンソルの分類と、最短の検査族の構成をつなぐのは、二組の軸を同じ列で分離できるかという条件である。64軸の下界では最小距離を限界まで詰めても、なおこの条件が必要になる。
A single separation condition connects the tensor argument to the shortest test lists. At 64 axes even a sharp distance bound leaves room for a putative code. Its projections supply the contradiction.

1 290 二種類の障害を取り出す / Extract two minimal obstructions
軸を行、検査を列とし、二行が異なる列集合を $D_{ij}$ と書く。独立な二組の軸に対角テンソルを置くと、両組を分断したときだけランクが4に上がる。従って互いに素な組には次が必要である。
Index rows by axes and columns by tests. Write $D_{ij}$ for the coordinates where two rows disagree. The product of two diagonal pairs has rank four precisely when both pairs are split. Thus disjoint pairs require
=D_{ij}\cap D_{rs}\ne\varnothing.
端点 $i$ を共有する場合、局所次元が3以上なら、その軸だけを分けたときにランク3となる三軸の例が同じ条件を強制する。
For pairs sharing $i$ the analogous condition is forced when its dimension is at least three. A three-axis witness has rank three only on the cut isolating that axis.

2 595 交差する二分割から残りを生成する / Generate new cuts at a crossing
その軸だけを行側に取った行列化のランクが1になる因子を除く。検査を通る二つの分割が有効な軸上で交差すると、四つの交わりをそれぞれ切り出すランクは少なくとも2になる。二次のピボットを固定し、三次小行列式の消滅から各ブロックを双線形積 $g(P_b,Q_c)$ で復元する。この二次元の積には両側単位元がある。単位元を含む基底で見れば可換なので、因子を逆順にして第三の分割も得られる。
Remove factors of one-axis rank one. Where two passing cuts cross on the active axes, each of the four regions has cut rank at least two. A pivot of order two and vanishing minors of order three recover each block as a bilinear product $g(P_b,Q_c)$. This two-dimensional product has a two-sided unit, hence is commutative by inspection in a basis containing the unit. Reversing the factors yields the third pairing.
四領域の任意の和集合が合格する。分離条件とこの閉性から、指定した二点を含み別の二点を除く側を作り、共通部分で二点集合を、和で全分割を作る。三軸以下の例外は共有端点の条件で閉じる。
Every union of regions now passes. Separation and closure give a side including two prescribed points and excluding two others. Intersections isolate pairs and unions generate arbitrary sides. The shared-endpoint condition handles the cases with at most three active axes.

5:1 368 差の台への射影は単射 / Project injectively onto a difference support
$i,j$ を除く二行が $D_{ij}$ 上で一致すれば、その二行の差の台は $D_{ij}$ と交わらない。従って残る $d-2$ 行の射影は単射である。
If two other rows agree on $D_{ij}$, their difference support is disjoint from $D_{ij}$. Projection must therefore distinguish the other $d-2$ rows.
=2^{|D_{ij}|}\ge d-2.
特に64行でも65行でも距離は六以上である。距離六での射影には二進六桁のほぼ全語が必要になる。
At both 64 and 65 rows the minimum distance is at least six. A pair at distance six must accommodate almost all six-bit words in its projection.
行 $i,j$ がすでに一致する列では第一の対を分けられない。異なる列に限ったとき他の二行が一致すれば、その二行を第二の対として同時分離が破れる。従って距離によって残りの行を符号化できるビット数が決まる。
A column on which rows $i,j$ agree cannot separate the first pair. If two other rows coincide on the remaining columns, they form a second pair that can never be separated simultaneously. Thus the distance of the first pair bounds the bits available to encode all other rows.

6:2,5 822 線形形式で対数本の検査を選ぶ / Select logarithmically many linear tests
軸を異なる二進ベクトルで表す。分離したい二組の差が同じなら一様な線形形式は確率 $1/2$ で両者を検出し、異なれば独立なので確率 $1/4$ で検出する。従って毎回少なくとも四分の一を除ける。組の組は $O(d^4)$ 個であり、射影の下界と合わせて対数オーダーになる。
Label the axes by distinct binary vectors. A uniform linear form detects both differences with probability $1/2$ when they coincide and $1/4$ when they differ, since distinct nonzero binary vectors are independent. Remove at least a quarter at every round. There are $O(d^4)$ pairs of pairs, matching the logarithmic order forced by projection.

3:2 1037 二度の多数決で15列を作る / Two strict majorities give fifteen columns
四元の $[5,3,3]$ 符号の $4^3=64$ 語を使い、各文字を二元の $[3,2,2]$ 符号の語で置き換える。二組の差はそれぞれ五座標中三つ以上に台を持つので、共通の座標がある。その中で今度は三列中二つ以上が変化し、共通に分離する一列が残る。この議論は端点を共有しても成り立つ。
Take the $4^3=64$ words of a quaternary $[5,3,3]$ code and replace each symbol by a word of a binary $[3,2,2]$ code. Two differences each occupy at least three of five positions. In a common position each then changes at least two of three bits. A shared separating column remains even for pairs with one endpoint in common.

7:5 1367 正定値核の等号から各行の分布を固定する / Equality fixes every row distribution
14列では距離核の全和が非負で、上から $64(120960-63\cdot1920)=0$ と抑えられる。従って距離は $6,8,10$ に限られ、核を構成する一次と二次の正半定値行列は各々定数ベクトルを消す。全体の平均から各行ごとの等式に移れるのが要点である。
For fourteen columns the distance kernel has nonnegative total, bounded above by $64(120960-63\cdot1920)=0$. Distances are confined to $6,8,10$. The positive semidefinite linear and quadratic constituents separately annihilate the constant vector, converting an average constraint into one for each row.
=u+v+w=63,\qquad 2u-2v-6w=-14,\qquad -10u-10v+22w=-182.
従って各距離の個数は $(42,7,14)$ である。
This fixes the three counts at $(42,7,14)$.

4:7,5 1424 距離分布が許しても射影が許さない / The projection excludes the extremal distribution
距離六の組 $i,j$ を固定する。$i$ から距離六の42行から $j$ と、$j$ から距離八の高々七行を除く。残る34行以上は $j$ から距離六または十である。従って $D_{ij}$ 上で $i$ と異なる位置は三つまたは一つしかない。次の個数では射影の単射性に反する。
Fix a distance-six pair $i,j$. From the 42 neighbors of $i$ at distance six discard $j$ and at most seven rows at distance eight from $j$. At least 34 remain, at distance six or ten from $j$. They differ from $i$ on exactly three or one positions of $D_{ij}$. There are too few projections for injectivity.
=\binom61+\binom63=26<34.

8:4,3 174 64軸での最小値 / The optimum on 64 axes
短い検査族には同じ列を繰り返して14列まで足せるので、14列での矛盾はそれ以下をすべて排除する。一方、連接符号は共有端点を含む強い条件を満たしている。従って局所次元がすべて二の場合も、三以上の軸を含む場合も最小値は15である。
A shorter family could be padded to fourteen by repeating columns, so the contradiction excludes all smaller sizes. The concatenated code satisfies even the stronger condition for shared endpoints. The minimum is fifteen both for binary sites and when some sites have larger dimensions.

9:5 1162 65行での局所的な充填上界 / A local packing bound for 65 rows
距離六の組 $i,j$ と $a\in D_{ij}$ を固定する。列 $a,b$ の二ビットが一致するかについて行 $i$ の判定が多数派になる列 $b$ の集合を $W_i(a)$ とする。$b\in D_{ij}$ で反対票は五ビットへの射影で区別できるので高々32票。外では両端点の票が逆になる。
Fix a distance-six pair $i,j$ and $a\in D_{ij}$. Let $W_i(a)$ collect columns $b$ where row $i$ has the majority vote on whether bits $a,b$ agree. For $b\in D_{ij}$ opposing votes inject into five bits and number at most 32. Outside the support the endpoints vote oppositely.
従って15列なら両集合の濃度の和は21で、片側は10以下である。その側で $a$ を含む六元の差集合は、二つの和集合が九元以上になることから三組までである。距離六の順序対数を $N$ とすれば $6N\le2\cdot65\cdot15\cdot3$。
Thus with fifteen columns the two sizes sum to 21 and one is at most ten. On that side at most three six-subsets containing $a$ fit, since pairwise unions have size at least nine. The ordered distance-six count satisfies $6N\le2\cdot65\cdot15\cdot3$.

10:5 1305 距離六の組を下から数える / Force many pairs at distance six
$z=15-2t$ とし、距離 $t$ の偶奇ごとに異なる三次式を使う。指標の積に展開した係数が非負になるよう選ぶことで核の全和は非負となる。他の非対角項を $-216$ 以下に抑え、距離六だけに余分な $384$ を許すと、対角項を含めた総和から
Set $z=15-2t$ and use separate cubics for even and odd distances $t$. Nonnegative coefficients in the character expansion ensure a nonnegative total. The off-diagonal bound is $-216$ with an additional allowance of $384$ only at distance six. Including the diagonal yields
=384N\ge65\cdot6360.
距離分布の非負性に加え、二値立方体の各次数の指標和を二乗して足すと、行の順序対に対する非負な線形結合を得る。局所上界と同じ統計量を取り出すことが目的なので、対角の65項を別に計上する。
In addition to nonnegative distance counts, sum squared character sums at each degree of the binary cube. Expanding the squares gives inequalities linear in ordered-pair counts. Isolate the 65 diagonal terms before extracting the same statistic as in the local bound.

11:9,10 1242 65行では15列が足りない / Fifteen columns fail at 65 rows
局所的な上界は一行あたり平均15個までしか距離六の相手を許さない。大域的な下界が要求する平均は $6360/384>15$。同じ順序対に対する矛盾であり、15列での検査族は存在しない。
Local packing permits at most fifteen distance-six neighbors per row on average. The global lower bound requires an average of $6360/384>15$. The same ordered pairs cannot meet both requirements, excluding fifteen tests.
`,{
  "1":["万能なランク2検査族では、互いに素な二組の軸を同時に分ける検査が必ずある。共有端点の次元が3以上ならその場合も同様である。","Universal rank-two tests must split each two disjoint pairs simultaneously. The same holds for pairs sharing an axis of dimension at least three.",[["Detects.four","https://github.com/ixixi/tensor-flattening-tests/blob/c06b1acdf0c2c352ce9c27f6d76e99e409579624/TensorFlatteningTests/Obstructions.lean#L96"],["Detects.triple","https://github.com/ixixi/tensor-flattening-tests/blob/c06b1acdf0c2c352ce9c27f6d76e99e409579624/TensorFlatteningTests/Triple.lean#L74"]]],
  "2":["有効な軸上で交差する二分割のランクがともに2以下なら、四領域の任意の和集合による分割もランク2以下となる。","If two crossing cuts of the active axes have rank at most two, so does every cut formed by a union of the four regions.",[["combine_four","https://github.com/ixixi/tensor-flattening-tests/blob/c06b1acdf0c2c352ce9c27f6d76e99e409579624/TensorFlatteningTests/Crossing.lean#L115"],["all_cuts","https://github.com/ixixi/tensor-flattening-tests/blob/c06b1acdf0c2c352ce9c27f6d76e99e409579624/TensorFlatteningTests/Closure.lean#L143"]]],
  "5":["二行の差の台 $D_{ij}$ への射影は残りの全行を区別する。従って $2^{|D_{ij}|}\\ge d-2$ である。","Projection onto the differing columns $D_{ij}$ separates all other rows, so $2^{|D_{ij}|}\\ge d-2$.",[["Four.project","https://github.com/ixixi/tensor-flattening-tests/blob/c06b1acdf0c2c352ce9c27f6d76e99e409579624/TensorFlatteningTests/Labels.lean#L73"]]],
  "6":["2元体上の線形形式を貪欲に選ぶことで必要な分割が得られ、万能検査の最小個数は $\\Theta(\\log d)$ となる。","Greedy binary linear tests achieve the required separations. The minimum number of universal tests is $\\Theta(\\log d)$.",[["parity_cover","https://github.com/ixixi/tensor-flattening-tests/blob/c06b1acdf0c2c352ce9c27f6d76e99e409579624/TensorFlatteningTests/Parity.lean#L114"],["minimum_theta","https://github.com/ixixi/tensor-flattening-tests/blob/c06b1acdf0c2c352ce9c27f6d76e99e409579624/TensorFlatteningTests/Growth.lean#L92"]]],
  "3":["5座標の外符号と3ビットの内符号を連接すると、64軸上の任意の二組を同時に分ける15列が得られる。","Concatenating a five-coordinate outer code and a three-bit inner code gives fifteen columns simultaneously separating any two pairs on 64 axes.",[["example_strong","https://github.com/ixixi/tensor-flattening-tests/blob/c06b1acdf0c2c352ce9c27f6d76e99e409579624/TensorFlatteningTests/Construction.lean#L73"]]],
  "7":["64行を14列で分離できるなら、各行から距離 $6,8,10$ にある行数はそれぞれ $42,7,14$ に限られる。","For 64 rows separated by fourteen columns, every row would have exactly $42,7,14$ neighbors at distances $6,8,10$ respectively.",[["distribution","https://github.com/ixixi/tensor-flattening-tests/blob/c06b1acdf0c2c352ce9c27f6d76e99e409579624/TensorFlatteningTests/Equality.lean#L163"]]],
  "4":["距離6の組を固定すると、少なくとも34行が26通りの射影に入るため、14列で64行を分離することはできない。","A distance-six pair forces at least 34 rows into 26 possible projections, ruling out fourteen columns for 64 rows.",[["Four.impossible14","https://github.com/ixixi/tensor-flattening-tests/blob/c06b1acdf0c2c352ce9c27f6d76e99e409579624/TensorFlatteningTests/Capacity.lean#L15"]]],
  "8":["64軸の各局所次元が2以上なら、ランク2の万能検査に必要な分割はちょうど15個である。","For 64 axes of local dimensions at least two, exactly fifteen cuts are necessary and sufficient to test the rank-two condition.",[["Four.max_rows14","https://github.com/ixixi/tensor-flattening-tests/blob/c06b1acdf0c2c352ce9c27f6d76e99e409579624/TensorFlatteningTests/Capacity.lean#L71"],["uniform_fifteen","https://github.com/ixixi/tensor-flattening-tests/blob/c06b1acdf0c2c352ce9c27f6d76e99e409579624/TensorFlatteningTests/Complete.lean#L106"]]],
  "9":["65行を15列で分離できるなら、距離6の順序対の数 $N$ は $N\\le65\\cdot15$ を満たす。","Local packing bounds the number $N$ of ordered distance-six pairs in a separating 65-row, 15-column array by $65\\cdot15$.",[["Four.edge_bound","https://github.com/ixixi/tensor-flattening-tests/blob/c06b1acdf0c2c352ce9c27f6d76e99e409579624/TensorFlatteningTests/Packing.lean#L136"]]],
  "10":["同じ65行に距離の正定値核を適用すると、距離6の順序対は $384N\\ge65\\cdot6360$ を満たす。","A positive semidefinite distance kernel on those 65 rows forces $384N\\ge65\\cdot6360$ for the same ordered pairs.",[["edge_lower","https://github.com/ixixi/tensor-flattening-tests/blob/c06b1acdf0c2c352ce9c27f6d76e99e409579624/TensorFlatteningTests/Kernel.lean#L156"]]],
  "11":["距離6の対の上下界は両立せず、15列で分離できるのは最大64行である。","The distance-six bounds are incompatible at 65 rows. Fifteen columns separate at most 64 rows, and this is sharp.",[["Four.max_rows","https://github.com/ixixi/tensor-flattening-tests/blob/c06b1acdf0c2c352ce9c27f6d76e99e409579624/TensorFlatteningTests/Kernel.lean#L177"],["fifteen_iff","https://github.com/ixixi/tensor-flattening-tests/blob/c06b1acdf0c2c352ce9c27f6d76e99e409579624/TensorFlatteningTests/Construction.lean#L86"]]]
});
Proofs.highlight('tests',[
  ["2","任意の検査族の必要十分条件","Which lists of cuts work","$d\\ge4$、各次元が2以上とします。どの四軸にも三つの均等分割のうち二つ以上が現れ、さらに各三軸では次元3以上の各軸を残りから分離できることが、ランク2以下の普遍的な検査族となる必要十分条件です。","For $d\\ge4$ and local dimensions at least two, a list is universal exactly if it induces at least two of the three balanced splits on every four axes and isolates each axis of dimension at least three from any other two."],
  ["11","15検査で扱える軸数の上限","The capacity of fifteen tests","15列では64行が限界です。65行を仮定すると、距離6の順序対の数 $N$ に対する局所的上界と正半定値性からの下界が矛盾します。","Fifteen columns accommodate exactly 64 rows at most. On 65 rows local packing and positivity would give incompatible bounds for the ordered distance-six count $N$.","65\\cdot6360\\le384N\\le384\\cdot65\\cdot15"]
]);

Proofs.add('gaps','30250872a39bf98fc88adcb81e2f552fc9d042ad',{"gaps": "paper/main.tex"},String.raw`
行列化の制約は、すべての軸で共通の二次元代数を強制する。階数の欠落は、この代数が体になる場合にだけ生じる。
The cut constraints force all sites to use the same two-dimensional algebra. Gaps in the spectrum arise precisely from the field case.

1 275 二本の列から積を復元する / Recovering multiplication from two columns
有効な軸 $i$ に独立な二列を取る。スライスの加算と二次の小行列式の恒等式により、二列の添字がただ一つの軸 $j$ で異なる場合に帰着する。独立性を検出する二行でこの小行列を単位行列に正規化する。
Choose two independent columns at an active site $i$. Slice additions and a two-by-two determinant identity reduce their indices to a pair differing only at $j$. Normalize the minor on two witnessing rows to the identity.
残りの添字を動かすと、カット $\{i,j\}$ の階数制約から行列は $\langle I,H\rangle$ に入る。カット $\{i,k\}$ を使うと、軸 $k$ の変更が全列に同じ行列で作用する。Cayley–Hamilton と巡回ベクトルにより、次の積表示を得る。
Varying the remaining indices gives matrices in $\langle I,H\rangle$ by the cut at $\{i,j\}$. The cut at $\{i,k\}$ makes each change at $k$ act by the same matrix on every column. Cayley–Hamilton and a cyclic vector give
=T(x)=L\left(\prod_i f_i(x_i)\right),\qquad f_i(x_i)\in F[H].
あるカットにランク2の小行列を固定し、それを単位行列に正規化する。他の軸を一つずつ変えた行列は、このカットの左右への配置を入れ替えても同じ成分を与える。積の順序を交換できることが二次代数の出所である。
Normalize a rank-two pivot to the identity. Varying the remaining axes one at a time gives matrices whose products compute the same entries when the axes are reassigned between sides. This interchangeability of products is the source of the quadratic algebra.

2:1 399 二次代数の三つの型 / Three quadratic algebras
有効な軸が $s$ 本なら各軸の値は代数を張る。線形な右逆写像で引き戻せるので積形式そのものと階数が等しい。分裂型は階数 $2$。双対数では根基を一度だけ使う項への展開で上界 $s$ を得る。逆に単元 $1+c\varepsilon$ を代入して一項消しても $L(\varepsilon)\ne0$ が保たれ、帰納法で下界が一致する。
The values on each of the $s$ active sites span the algebra. Linear sections pull the form back, so its rank is unchanged. The split form has rank two. For dual numbers, expanding with one radical input gives $s$ terms. Conversely a unit $1+c\varepsilon$ eliminates a summand while preserving $L(\varepsilon)\ne0$, giving the matching induction.
既約型では非退化な積対を通じて二次拡大の乗算階数 $R_s$ を得る。各型に実現例があり、スペクトルは次の集合になる。
In the irreducible case a perfect product pairing gives the multiplication rank $R_s$ of a quadratic extension. Realizing each type yields
=\{0,\ldots,d\}\cup\{R_s:3\le s\le d\}.

4 496 射影補間と非零代入による下界 / Interpolation and substitution bounds
二次拡大の乗算で $s-1$ 入力を一次式と見れば積の次数は $s-1$ 以下。最高次係数を無限遠での一評価にすれば、$s\le q+1$ で長さ $s$ が達成できる。非零代入によって入力一つにつき一項を消せることが逆向きの下界になる。
For $s-1$ inputs in a quadratic extension, the product of the corresponding linear polynomials has degree at most $s-1$. Count its leading coefficient as evaluation at infinity. This realizes length $s$ for $s\le q+1$. Killing one term per input by nonzero substitutions gives the converse.
さらに長さ $N$ の分解で一軸を固定すると、$q+1$ 個の核方向のいずれかが少なくとも $\lceil N/(q+1)\rceil$ 項を消す。残りは一軸少ない積を与えるので、整数に丸めれば成長不等式を得る。
In a length-$N$ decomposition some kernel direction among $q+1$ kills at least $\lceil N/(q+1)\rceil$ terms. The surviving product has one fewer site. Rearranging and rounding gives the growth inequality.
局所的に一次元の軸を除いても、非零のベクトルとのテンソル積はランクを変えない。従って次元 $d$ のスペクトルを決めるには、有効な軸の数 $s$ が小さい拡大体の例も全て残す必要がある。
Removing a locally one-dimensional axis preserves rank, since tensoring with a nonzero vector has a left inverse by contraction. This is why the order-$d$ spectrum must retain extension examples from smaller active arities $s$.

3:4 496 射影直線を使い切った直後 / Beyond the last projective point
射影補間で $s\le q+1$ なら $R_s=s$。次の因子を基底展開すれば $R_{q+2}\le2(q+1)$。下界には二次拡大の倍増定理を使う。長さ $N$ の分解の各形式を定数倍を除き $x+z_i(j)x^q$ と書き、$U$ 内の部分集合に対応する $z_i$ の成分積の張る次元を $h(U)$ とする。
Projective interpolation gives $R_s=s$ through $q+1$. Expanding one further factor gives $R_{q+2}\le2(q+1)$. For the reverse inequality use the quadratic doubling theorem. Write each form in a length-$N$ decomposition as a multiple of $x+z_i(j)x^q$. Let $h(U)$ count the dimension spanned by coordinatewise products of the $z_i$ over subsets of $U$.
混合項の消滅から両側で生成元を一つずつ除くと重み付き直交性が成り立つ。一方、倍増定理が与える分割では両側とも次元が軸数の二倍以上になる。
Vanishing of mixed terms gives weighted orthogonality after deleting one generator on each side. The splitting lemma supplies a partition with at least twice as many dimensions as sites on each side.
=2s\le h(U)+h(U^c)\le N+2.
これで最初の飛び幅が決まり、以後は $R_{s+1}\ge R_s+\lceil R_s/q\rceil$ により最大階数の直下に欠落が残る。
This pins down the first jump. The recurrence $R_{s+1}\ge R_s+\lceil R_s/q\rceil$ keeps a gap just below the maximum thereafter.

5:2,3 483 スペクトルの最初の欠落とその後 / The first gap and its persistence
$d=q+2$ では三つの代数の型のうち二つではランクは $d$ 以下になる。残る型でも有効な軸が $d$ 本未満ならランクは $d$ 以下であり、$d$ を超える値は $2q+2$ に限られる。以後 $R_{s+1}-R_s\ge2$ となり、有効な軸の本数を減らしても代数の型を変えても $R_d-1$ は実現できない。一方で $d\le q+1$ なら全ての項が既存の整数区間内に入る。
At $d=q+2$ two algebra types and all smaller active sets give ranks at most $d$, leaving just $2q+2$ above it. Subsequent increments satisfy $R_{s+1}-R_s\ge2$. Neither fewer active sites nor another algebra type can realize $R_d-1$. Through $d=q+1$ all contributions stay inside the integer interval.
`,{
  "1":["全行列化のランクが2以下なら、テンソルは二次元代数での積に線形形式を施して表せる。","A tensor with every flattening of rank at most two is a linear functional of a product in a two-dimensional algebra.",[["model_iff","https://github.com/ixixi/flattening-rank-spectrum/blob/30250872a39bf98fc88adcb81e2f552fc9d042ad/FlatteningRankSpectrum/Consequences.lean#L158"],["plane_model","https://github.com/ixixi/flattening-rank-spectrum/blob/30250872a39bf98fc88adcb81e2f552fc9d042ad/FlatteningRankSpectrum/Algebra.lean#L39"]]],
  "2":["$d$ 軸で生じるランクは $0$ から $d$ までの整数と、存在する二次拡大の乗算ランク $R_s$ に尽きる。","In order $d$, the ranks are precisely $0$ through $d$ and the ranks $R_s$ from quadratic extensions for $3\\le s\\le d$.",[["spectrum","https://github.com/ixixi/flattening-rank-spectrum/blob/30250872a39bf98fc88adcb81e2f552fc9d042ad/FlatteningRankSpectrum/Spectrum.lean#L89"],["fixed_axes_iff","https://github.com/ixixi/flattening-rank-spectrum/blob/30250872a39bf98fc88adcb81e2f552fc9d042ad/FlatteningRankSpectrum/Spectrum.lean#L59"]]],
  "4":["$\\mathbb F_q$ 上では $s\\le q+1$ で $R_s=s$ となり、以後は $R_{s+1}\\ge R_s+\\lceil R_s/q\\rceil$ で増える。","Over $\\mathbb F_q$, $R_s=s$ through $s=q+1$. Thereafter $R_{s+1}\\ge R_s+\\lceil R_s/q\\rceil$.",[["small_R","https://github.com/ixixi/flattening-rank-spectrum/blob/30250872a39bf98fc88adcb81e2f552fc9d042ad/FlatteningRankSpectrum/Spectrum.lean#L82"],["R_spacing","https://github.com/ixixi/flattening-rank-spectrum/blob/30250872a39bf98fc88adcb81e2f552fc9d042ad/FlatteningRankSpectrum/Consequences.lean#L32"]]],
  "3":["射影直線の全点を使い切った次の段では、乗算ランクは $R_{q+2}=2(q+1)$ に倍増する。","At the first step beyond the projective interpolation range, the multiplication rank doubles to $R_{q+2}=2(q+1)$.",[["R_jump","https://github.com/ixixi/flattening-rank-spectrum/blob/30250872a39bf98fc88adcb81e2f552fc9d042ad/FlatteningRankSpectrum/Spectrum.lean#L131"],["rank_doubling","https://github.com/ixixi/quadratic-multiplication-rank/blob/6b2c45cecfb71a55528dbf92656bd296eb4e3332/QuadraticMultiplication/Doubling.lean#L60"]]],
  "5":["$\\mathbb F_q$ 上のランク集合に欠落が生じるのは $d\\ge q+2$ のときに限り、最大値の一つ下は必ず欠ける。","Over $\\mathbb F_q$ the rank spectrum has a gap exactly when $d\\ge q+2$. Then the integer just below its maximum is missing.",[["gap","https://github.com/ixixi/flattening-rank-spectrum/blob/30250872a39bf98fc88adcb81e2f552fc9d042ad/FlatteningRankSpectrum/Spectrum.lean#L134"],["interval_iff","https://github.com/ixixi/flattening-rank-spectrum/blob/30250872a39bf98fc88adcb81e2f552fc9d042ad/FlatteningRankSpectrum/Consequences.lean#L72"]]]
});
Proofs.highlight('gaps',[
  ["2","無限体と有限体での全スペクトル","The complete rank spectrum","$d\\ge2$、各局所次元が2以上なら、無限体では $0$ から $d$ までの整数が全てです。有限体ではこれに二次拡大上の $s-1$ 入力乗算ランク $R_s$ がちょうど加わります。","For $d\\ge2$ and local dimensions at least two the infinite-field spectrum is exactly the integers from zero through $d$. Over a finite field the only additional candidates are ranks $R_s$ of multiplication of $s-1$ inputs in the quadratic extension, and each occurs.","\\{0,\\ldots,d\\}\\cup\\{R_s:3\\le s\\le d\\}"]
]);

Proofs.add('fields','6b2c45cecfb71a55528dbf92656bd296eb4e3332',{"fields": "paper/main.tex"},String.raw`
最短の乗算公式から、一項だけを残す代入をすべて取り出す。残す項を交換したときの整合性が、補間点の射影直線を逆に決める。
Isolate one surviving summand in a shortest multiplication formula. Consistency as the survivor changes recovers the projective line of interpolation points from the formula itself.

5 507 積の非退化性が与える長さ / The rank bound from nonvanishing products
$d$ 次拡大で $n$ 入力の乗算を考える。$n(d-1)$ 行までなら各入力に高々 $d-1$ 行ずつ割り当て、対応する線形形式の共通核で非零元を選べる。全行が消えると積が非零であることに反する。
Consider multiplication of $n$ inputs in a degree-$d$ extension. Assign up to $n(d-1)$ rows to the inputs, at most $d-1$ per input. Choose a nonzero vector in each common kernel. Killing all rows would contradict nonvanishing of the product.
=N\ge s=1+n(d-1).
長さがこの下限に一致すると、同じ入力の任意の $d$ 行は独立である。従属ならそこへ一行余分に割り当てられる。
At the lower bound every $d$ rows on the same input are independent. Dependence would let that input absorb one extra row.

1:5 741 等号条件から交換則へ / An exchange law at equality
等号のとき、 $d-1$ 行 $S$ を消す方向 $X_i(S)$ は一意で、他の行は消えない。
At equality the direction $X_i(S)$ killing $d-1$ rows $S$ is unique and kills no others.
出力 $v_j$ の逆方向を $b_j=[v_j^{-1}]$ とする。$d$ 行 $T$ の外を他の入力で消すと $X_i(T\setminus\{j\})b_j$ は残す行 $j$ に依存しない。一点交換を繰り返して
Write $b_j=[v_j^{-1}]$ for the reciprocal output directions. Kill the complement of a $d$-set $T$ with the other inputs. Then $X_i(T\setminus\{j\})b_j$ is independent of the survivor $j$. Successive exchanges yield
=X_i(S)=g_i\prod_{j\in S}b_j\quad\text{in }K^\times/F^\times.

2:1 846 逆方向が生成直線に乗る理由 / Why the reciprocal outputs generate a line
$d-2$ 行を固定すると、共通因子を掛けた残りの方向は二次元の共通核に入る。任意の三点を避けて固定行を選べるため、全点が一つの直線 $\mathbb P\langle e,f\rangle$ に乗る。さらに $d$ 点から一点ずつ除いた積は、対応する行での評価が対角行列になるので基底をなす。共通因子で割るとこの基底が $F(f/e)$ に入るから $K=F(f/e)$ である。
Fix $d-2$ rows. After a common rescaling the remaining directions lie in their two-dimensional joint kernel. The fixed rows can avoid any three points, so all points lie on one line $\mathbb P\langle e,f\rangle$. Products omitting one of $d$ points at a time give a basis by diagonal evaluation on those rows. Dividing by a common factor puts the basis in $F(f/e)$, forcing $K=F(f/e)$.

6 893 無限遠点を含む補間公式 / Interpolation including infinity
$K=F(\theta)$ とし各入力を次数 $d-1$ 以下の多項式で表す。斉次化すると積は次数 $s-1$ の二元形式であり、射影直線上の相異なる $s$ 点での値から一意に復元できる。無限遠での値は最高次係数である。この一座標があるため有限体でも $q=s-1$ まで届く。
For $K=F(\theta)$ represent each input by a polynomial of degree at most $d-1$. Homogenization makes their product a binary form of degree $s-1$, determined by its values at $s$ distinct projective points. Evaluation at infinity returns the leading coefficient. This extra coordinate permits $q=s-1$ over a finite field.
原始元で次数 $d-1$ 以下の多項式として各入力を表すと、積を最小多項式で割る前の次数は高々 $n(d-1)$ である。無限遠での評価を最高次係数に取れば、射影直線上の一点も無駄にならない。
Write each input as a polynomial of degree at most $d-1$ in a primitive element. The unreduced product has degree at most $n(d-1)$. Reading the leading coefficient as evaluation at infinity makes every point of the projective line available.

3:2,6 919 公式を再構成する / Reconstructing the formula
逆に生成元 $\theta=f/e$ を取り、各入力を定数倍を除いて $P_i(\theta)$ と書く。積の次数は $n(d-1)=s-1$ 以下であり、無限遠を許す相異なる $s$ 点で補間できる。従って必要十分な体の大きさは $|F|\ge s-1$。零点の指定が入力形式を比例まで決め、一行を残す代入が出力の係数を決めるので、行の置換と尺度を除く分類も得られる。
Conversely write each input, up to a fixed scale, as $P_i(\theta)$ with $\theta=f/e$. The product has degree at most $n(d-1)=s-1$, so interpolation at $s$ distinct points, possibly including infinity, suffices. Thus the size condition is $|F|\ge s-1$. The prescribed kernels determine each input form up to scale and the single-survivor substitutions fix the outputs, giving classification up to rescaling and permutation.

7:3 1064 最短公式の同値類を数える / Count classes at the linear bound
生成直線の順序付き基底 $(e,f)$ は $e\ne0$ と次数 $d$ の元 $f/e$ で指定できる。後者の個数を $D_d(q)$ とすれば、基底の取り方で割り、順序を忘れた節点集合と独立な $n-1$ 個の射影的な倍率を選べばよい。
An ordered basis $(e,f)$ of a generating line amounts to $e\ne0$ and a degree-$d$ element $f/e$. Write $D_d(q)$ for the number of such elements. Divide by the number of bases, then choose an unordered node set and $n-1$ free projective shifts.
=\frac{(q^d-1)D_d(q)}{(q^2-1)(q^2-q)}\binom{q+1}{s}||\left(\frac{q^d-1}{q-1}\right)^{n-1}.

8 1551 二次拡大での相補的な直交性 / Complementary spaces in degree two
出力を双対化し、$t\ge q+2$ 軸の最短分解の各形式を倍率を除いて $x+z_i(j)x^q$ と書く。$I$ の部分集合に対応する積ベクトルの張る空間を $V_I$、その次元を $h(I)$ とする。全積を除いた張りを $A_I$、空積を除いた張りを $B_I$ と置く。
Pair the output and normalize each form of a shortest decomposition on $t\ge q+2$ axes to $x+z_i(j)x^q$. Let $V_I$ be the span of product vectors indexed by subsets of $I$, of dimension $h(I)$. Omit the full product to get $A_I$ and the empty product to get $B_I$.
混合 Frobenius 項が消えるので、行の重みを使う非退化な対で $A_I\perp B_{I^c}$。両端の係数は消えず、空でない真部分集合では両空間がそれぞれの張りの中で余次元一になる。従って長さ $N$ に対し
All mixed Frobenius coefficients vanish, so $A_I\perp B_{I^c}$ under the nondegenerate pairing given by the row weights. The surviving endpoints give codimension one in each respective span for a nontrivial split. Hence for length $N$
=h(I)+h(I^c)\le N+2.

13:8 1651 二つの空間を保つ対角作用は定数 / A diagonal preserving both spaces is scalar
$A_I,B_I$ を保つ対角作用 $D$ から重み付き平均を引く。残りの $u$ は $A_I$ に属し、$w\cdot u=0$ より $B_I$ にも属する。非零の座標 $a$ があれば、$p=u$ から出発し、$p_j\ne p_a$ の行ごとに
Subtract the weighted mean from a diagonal $D$ preserving $A_I,B_I$. The remainder $u$ belongs to $A_I$ and, since $w\cdot u=0$, also to $B_I$. Choose a nonzero coordinate $a$ if one exists. Start with $p=u$ and, for each row with $p_j\ne p_a$, apply
=p\longmapsto p^2-p_jp.
$a$ を消さずに、台上で一定の $p\in B_I$ が得られる。真部分集合 $J$ の積を $I$ とその補集合に分けると、少なくとも一方で全積が欠ける。相補的な直交性から $(pw)\cdot z_J=0$。特に空積を取ると台上で重みの和が零になり、共役を取れば全積に対しても消える。
This leaves $p\in B_I$ constant on its support and nonzero at $a$. Split each proper product $z_J$ between $I$ and its complement. At least one side omits a factor, so complementary orthogonality gives $(pw)\cdot z_J=0$. The empty product gives zero total weight on the support. Conjugation then gives vanishing at the full product as well.
全積を含む積ベクトルが行空間全体を張るため $pw=0$。これは $p_aw_a\ne0$ に反する。
The product vectors now span the full coordinate space, forcing $pw=0$ despite $p_aw_a\ne0$.

9:13 1698 二軸とも単位増加なら比例する / Two unit increments force proportionality
一軸 $i$ を加えると空積側の部分空間に $V_I$ が入り、次元は少なくとも一つ増える。増分一なら $z_i A_I=B_I$。二候補で等号なら $z_i/z_k$ の対角作用が両空間を保つ。
Adding axis $i$ puts $V_I$ into the new space omitting the full product, forcing at least unit growth. Equality gives $z_i A_I=B_I$. With equality for two choices, diagonal multiplication by $z_i/z_k$ preserves both spaces.
従って比は定数である。対偶を取ると、非比例な二候補の一方では次元が少なくとも二つ増える。
The ratio must therefore be constant. Contrapositively, one of any two nonproportional choices increases dimension by at least two.

10:8 1757 核方向に対する Hall の障害 / A Hall obstruction for kernel directions
一軸の核方向で行を高々 $q+1$ ブロックに分け、各ブロックにその上で核方向が一定の軸を対応させる。相異なる軸を全ブロックに割り当てられれば、対応する非零の入力で全行を消せる。まだ一軸は自由なので対の非退化性に反する。
Partition rows into at most $q+1$ blocks by the kernel direction of one axis. For each block list the axes with constant kernel there. A distinct representative for each block would kill all rows by nonzero substitutions while leaving at least one input free, contradicting nondegeneracy.
従ってあるブロック族の隣接軸数はその濃度より小さい。隣接しない一軸はこの族のどのブロックでも二行を分離できる。
By Hall’s theorem some family of blocks has fewer neighboring axes than blocks. An axis outside that neighborhood separates two rows in every block of the family.

11:10 1785 同じ比例類に一軸を添える / Double a repeated class with one companion
一つの比例類から $b$ 軸を選ぶ。これらはすべて先の隣接軸なので $b+1$ ブロックを選べる。各ブロックで分離した二行上の評価を引けば、補助軸を含む部分の係数を取り出せる。ブロック間の値は相異なるから、次数 $b$ 以下の多項式に対する Vandermonde 行列が可逆である。
Take $b$ axes of one class. All belong to the neighborhood, so choose $b+1$ blocks. Subtract evaluations on the two separated rows in each block to isolate terms containing the companion. The distinct block values give an invertible Vandermonde matrix for polynomials of degree at most $b$.
残る部分にも同じ議論を使えば $2(b+1)$ 列が独立になる。補助軸はその比例類のどの代表にも取り替えられる。
Apply the same argument to the remaining terms. All $2(b+1)$ columns are independent and any representative of the companion class works.

4:9,11 1809 両側が倍増する分割を作る / Split the axes to double both sides
一方に軸を移すたびに二次元以上増やしたいが、最後に一つの比例類だけが残ると二候補の議論が止まる。そこで各類の代表を少なくとも一つ温存する段階を先に置く。残る類が決まってから、その類の補助軸を反対側へ使い切らないように代表を選び直す。
We seek growth of at least two per axis moved to one side. The two-choice argument stops if the remainder is a single class. First retain a representative of every class. Once the residual class is known, choose representatives so that its companion cannot be exhausted on the opposite side.
この分割で両側の次元が軸数の二倍以上となる。相補的な直交性を合わせると $2t\le N+2$ を得る。
Both sides then have dimension at least twice their size. Complementary orthogonality now gives $2t\le N+2$.

12:4,6 1929 補間点を使い切った直後の倍増 / Exact doubling just past interpolation
$q$ 入力では射影直線の $q+1$ 点をちょうど使い切る。入力を一つ増やし、最後の因子だけを体の基底二項に展開すれば長さは高々 $2(q+1)$。他方、出力を含めて $t=q+2$ と置いた下界がこの値と一致する。
At $q$ inputs interpolation uses every one of the $q+1$ projective points. Expand just the extra factor of the next product in a two-element field basis. This gives length at most $2(q+1)$, exactly the lower bound with $t=q+2$ including the output.
=M_q=q+1,\qquad M_{q+1}=2(q+1).
評価点が一つ不足するだけでは、補間以外の分解がどれだけ高価になるかは分からない。出力も双対化して $t=q+2$ 軸と見たとき、相補的な積空間の次元下界が $2t-2$ 項を強制し、初めて倍増まで決まる。
Running out of evaluation points rules out equality but does not price other decompositions. Dualizing the output gives $t=q+2$ axes. The lower bounds for complementary product spaces now force $2t-2$ terms, accounting for the full doubling.
`,{
  "5":["$d$ 次拡大での $n$ 入力乗算には $1+n(d-1)$ 項以上が必要で、等号なら各入力の任意の $d$ 行が独立となる。","Multiplication of $n$ inputs in degree $d$ needs at least $1+n(d-1)$ terms. At equality any $d$ rows on one input are independent.",[["rank_lower","https://github.com/ixixi/quadratic-multiplication-rank/blob/6b2c45cecfb71a55528dbf92656bd296eb4e3332/QuadraticMultiplication/Contraction.lean#L102"],["independent_of_minimal_length","https://github.com/ixixi/quadratic-multiplication-rank/blob/6b2c45cecfb71a55528dbf92656bd296eb4e3332/QuadraticMultiplication/Arcs.lean#L70"]]],
  "1":["等号のとき、$d-1$ 行を消す入力方向は、それらの行の逆出力方向の積で、共通倍率を除いて決まる。","At equality, the input direction killing any $d-1$ rows is the product of their reciprocal output directions up to a fixed multiplier.",[["reserve","https://github.com/ixixi/quadratic-multiplication-rank/blob/6b2c45cecfb71a55528dbf92656bd296eb4e3332/QuadraticMultiplication/Formula.lean#L190"],["extract","https://github.com/ixixi/quadratic-multiplication-rank/blob/6b2c45cecfb71a55528dbf92656bd296eb4e3332/QuadraticMultiplication/FormulaData.lean#L119"]]],
  "2":["逆出力方向は一本の射影直線上にあり、その基底の比は拡大体を生成する。","All reciprocal output directions lie on one projective line, and the ratio of its basis elements generates the extension.",[["Matches.collinear","https://github.com/ixixi/quadratic-multiplication-rank/blob/6b2c45cecfb71a55528dbf92656bd296eb4e3332/QuadraticMultiplication/FormulaPlane.lean#L90"],["Matches.generates","https://github.com/ixixi/quadratic-multiplication-rank/blob/6b2c45cecfb71a55528dbf92656bd296eb4e3332/QuadraticMultiplication/FormulaPlane.lean#L134"]]],
  "6":["単純拡大では、無限遠点を許した $1+n(d-1)$ 個の射影的な評価点から積を復元できる。","In a simple extension, $1+n(d-1)$ distinct projective evaluations, possibly including infinity, recover the product.",[["interpolate","https://github.com/ixixi/quadratic-multiplication-rank/blob/6b2c45cecfb71a55528dbf92656bd296eb4e3332/QuadraticMultiplication/LineInterpolation.lean#L96"],["multDecomposes_of_powerBasis","https://github.com/ixixi/quadratic-multiplication-rank/blob/6b2c45cecfb71a55528dbf92656bd296eb4e3332/QuadraticMultiplication/GeneralNodes.lean#L79"]]],
  "3":["下限を達成できるのは拡大が単純で $|F|\\ge n(d-1)$ の場合に限り、すべての等号公式が補間から得られる。","Equality holds precisely for simple extensions with $|F|\\ge n(d-1)$. Every equality formula arises by interpolation.",[["reconstruct","https://github.com/ixixi/quadratic-multiplication-rank/blob/6b2c45cecfb71a55528dbf92656bd296eb4e3332/QuadraticMultiplication/Reconstruct.lean#L149"],["multiplication_simple_iff","https://github.com/ixixi/quadratic-multiplication-rank/blob/6b2c45cecfb71a55528dbf92656bd296eb4e3332/QuadraticMultiplication/FormulaCount.lean#L25"]]],
  "7":["有限体上の等号公式の同値類は、生成直線、順序を忘れた節点集合、$n-1$ 個の射影的倍率で一意に定まる。","Over a finite field, a generating line, an unordered node set and $n-1$ projective shifts classify the equality formulas.",[["Formula.count","https://github.com/ixixi/quadratic-multiplication-rank/blob/6b2c45cecfb71a55528dbf92656bd296eb4e3332/QuadraticMultiplication/FormulaCount.lean#L106"],["Represents.unique","https://github.com/ixixi/quadratic-multiplication-rank/blob/6b2c45cecfb71a55528dbf92656bd296eb4e3332/QuadraticMultiplication/FormulaClasses.lean#L139"]]],
  "8":["二次拡大の長さ $N$ の最短分解では、相補的な部分積空間の次元は $h(I)+h(I^c)\\le N+2$ を満たす。","For a shortest quadratic decomposition of length $N$, complementary product spaces satisfy $h(I)+h(I^c)\\le N+2$.",[["endpoints_of_shortest","https://github.com/ixixi/quadratic-multiplication-rank/blob/6b2c45cecfb71a55528dbf92656bd296eb4e3332/QuadraticMultiplication/EndpointsSpan.lean#L213"],["EndpointData.cap","https://github.com/ixixi/quadratic-multiplication-rank/blob/6b2c45cecfb71a55528dbf92656bd296eb4e3332/QuadraticMultiplication/EndpointsDim.lean#L152"]]],
  "13":["空積を除いた空間と全積を除いた空間をともに保つ対角作用はスカラーである。","A diagonal action preserving both spans, one omitting the empty product and one the full product, is scalar.",[["diagonal_scalar","https://github.com/ixixi/quadratic-multiplication-rank/blob/6b2c45cecfb71a55528dbf92656bd296eb4e3332/QuadraticMultiplication/RigidityGrowthScalar.lean#L129"]]],
  "9":["非比例な二軸のうち少なくとも一方は、追加すると部分積空間の次元を2以上増やす。","Of two nonproportional axes, at least one raises the product-space dimension by two or more.",[["proportional_of_unit_growth","https://github.com/ixixi/quadratic-multiplication-rank/blob/6b2c45cecfb71a55528dbf92656bd296eb4e3332/QuadraticMultiplication/RigidityGrowth.lean#L138"],["growth_step","https://github.com/ixixi/quadratic-multiplication-rank/blob/6b2c45cecfb71a55528dbf92656bd296eb4e3332/QuadraticMultiplication/RigidityGrowth.lean#L170"]]],
  "10":["核方向で分けたブロックのある部分族では、いずれかのブロック上で方向が一定の軸の総数がブロック数より少ない。","Some family of kernel blocks has fewer neighboring axes than blocks, where an axis is a neighbor if its direction is constant on a block.",[["deficient_blocks","https://github.com/ixixi/quadratic-multiplication-rank/blob/6b2c45cecfb71a55528dbf92656bd296eb4e3332/QuadraticMultiplication/DoublingBlocks.lean#L43"]]],
  "11":["同じ比例類の $b$ 軸に適切な一軸を添えると、$2(b+1)$ 個の独立な積ベクトルが得られる。","Adjoining a suitable companion to $b$ proportional axes produces $2(b+1)$ independent product vectors.",[["companion","https://github.com/ixixi/quadratic-multiplication-rank/blob/6b2c45cecfb71a55528dbf92656bd296eb4e3332/QuadraticMultiplication/DoublingBlocks.lean#L103"],["paired_dimension","https://github.com/ixixi/quadratic-multiplication-rank/blob/6b2c45cecfb71a55528dbf92656bd296eb4e3332/QuadraticMultiplication/DoublingPairs.lean#L81"]]],
  "4":["$t\\ge q+2$ なら、両側で次元が軸数の2倍以上になる分割があり、分解長は $N\\ge2t-2$ を満たす。","For $t\\ge q+2$ some split gives dimension at least twice the number of axes on each side, forcing $N\\ge2t-2$.",[["split_axes","https://github.com/ixixi/quadratic-multiplication-rank/blob/6b2c45cecfb71a55528dbf92656bd296eb4e3332/QuadraticMultiplication/DoublingSelection.lean#L90"],["rank_after_threshold","https://github.com/ixixi/quadratic-multiplication-rank/blob/6b2c45cecfb71a55528dbf92656bd296eb4e3332/QuadraticMultiplication/Doubling.lean#L50"]]],
  "12":["$\\mathbb F_{q^2}$ の $\\mathbb F_q$ 上の乗算ランクは入力数を $q$ から $q+1$ に増やすと $q+1$ から $2(q+1)$ に倍増する。","For $\\mathbb F_{q^2}$ over $\\mathbb F_q$, moving from $q$ inputs to $q+1$ doubles the multiplication rank from $q+1$ to $2(q+1)$.",[["multiplication_doubling","https://github.com/ixixi/quadratic-multiplication-rank/blob/6b2c45cecfb71a55528dbf92656bd296eb4e3332/QuadraticMultiplication/Doubling.lean#L67"],["multiplication_threshold","https://github.com/ixixi/quadratic-multiplication-rank/blob/6b2c45cecfb71a55528dbf92656bd296eb4e3332/QuadraticMultiplication/Threshold.lean#L105"]]]
});
Proofs.highlight('fields',[
  ["12","二次拡大の乗算ランクが倍になる点","A doubling in quadratic multiplication","$\\mathbb F_{q^2}$ の乗算を $\\mathbb F_q$ 上で行うとき、入力が $q$ 個から $q+1$ 個に増えると必要な項数は $q+1$ から $2(q+1)$ へ増加します。","For multiplication in $\\mathbb F_{q^2}$ over $\\mathbb F_q$, increasing the number of inputs from $q$ to $q+1$ doubles the number of terms from $q+1$ to $2(q+1)$."]
]);

Proofs.add('paths','35b13103f81ef0d0e91d815babeb885705ec0601',{"paths": "paper/flattenings.tex"},String.raw`
最大階数の小行列を左右に分けて保持すると、中央の行列積を旗に沿う経路で展開できる。各経路の同じ差分式から、極限と補間の二通りで階数を評価する。
Keep the two ends of a maximal minor separate. The intervening matrix product expands along paths in a flag, and one finite difference per path gives both a limiting decomposition and an exact one.

5 405 用いる軸を重み付き消去で選ぶ / Select sites by weighted elimination
カットの片側の $q$ 次元の台に、座標ごとの重みの和が互いに異なる順序を入れる。消去後の先頭語は $q$ 個あり、二語がまだ区別できないたびに違いのある軸を一つ加えれば、高々 $q-1$ 軸で全語を区別できる。
Order coordinates on one side by distinct additive weights. Elimination in its $q$-dimensional support gives $q$ leading words. Each time two words remain indistinguishable, add one site separating them. At most $q-1$ sites suffice.
残る軸を重みに応じた $\tau$ の冪で縮約する。行と列を先頭項で規格化すると、定数項は単位行列で他の項には正の冪が付く。十分小さい非零の $\tau$ で階数は落ちない。反対側も同様に処理できる。
Contract the remaining sites against powers of $\tau$ dictated by the weights. Normalize rows and columns at their leading terms. The constant matrix is the identity and all other terms carry positive powers. Small nonzero $\tau$ preserves rank. Repeat on the opposite side.

1:5 361 最大階数を保つ縮約 / A contraction preserving maximal rank
行列化の最大ランクを $q$ とする。両側それぞれ高々 $q-1$ 軸を残し、他を積汎関数で縮約して可逆な $q$ 次小行列を得る。軸をカットの反対側に移しても同じ小行列が基底を与えるので、残りの各軸の変更を左右どちらからでも挿入できる。従って
Let $q$ be the maximum cut rank. Contract by product functionals down to at most $q-1$ sites on each side while retaining an invertible minor of size $q$. It still supplies bases as a site crosses the cut. A change there can thus be inserted from either side, giving
=X(a)=u(a_P)^{\mathsf T}\Bigl(\prod_{i\notin P\cup Q}T_i(a_i)\Bigr)v(a_Q).
異なる軸の作用は可換だが、同じ軸の選択肢には可換性を仮定できない。
Operators at distinct sites commute. Two choices at a single site need not commute.
具体的には、基点での小行列を $C=T(w)_{u,v}$ とし、残る軸を二分する。片側だけを変えた評価を $z^1,z^2$ と書く。行と列を一本ずつ追加した小行列の行列式が零なので
More precisely let $C=T(w)_{u,v}$ at the base point and bipartition the remaining sites. Write $z^1,z^2$ for varying one part at a time. The determinant after adjoining one row and one column vanishes, giving
=T(z)_{p,c}=T(z^1)_{p,v}\, C^{-1} T(z^2)_{u,c}.

6:1 701 非冪零な特異元がある場合 / Split at a nonnilpotent singular element
安定核と安定像の次元を $a,b$ とする。分裂を与えた軸を除くと積は対角ブロック $U,V$ に分かれる。除いた軸の非対角ブロックにも $B_{12}V=UB_{12}$ が成り立つので、二つの非対角項に小さい側の展開を共用できる。従って二つの部分問題を独立に全成分へ展開する費用はかからない。
Let the stable kernel and image have dimensions $a,b$. Omit the splitting site. The remaining product is block diagonal with blocks $U,V$. The missing site satisfies $B_{12}V=UB_{12}$ off the diagonal, so both off-diagonal terms can use the expansion of the smaller side. This avoids expanding both subproblems entry by entry.

2:1 661 分裂しない場合の共通旗 / A common flag in the unsplit case
各軸の代数で特異元がすべて冪零なら、それらは両側イデアルをなす。特異元 $D,E$ の和に逆元 $R$ があれば、$RE=1-RD$ が可逆となってしまう。複素数体上では固有値を引くことで各作用素をこのイデアルへ移せる。
If all singular elements at a site are nilpotent, they form a two-sided ideal. An inverse $R$ for a sum of singular elements $D,E$ would make $RE=1-RD$ invertible. Over the complex numbers subtract an eigenvalue from each operator to put it in this ideal.
共通不変部分空間の単純な商で、一軸のイデアルが消す部分空間を考える。他軸との可換性でこれは共通不変になり、商全体に広がる。従って旗の各商で非スカラー部分は消え、狭義上三角行列だけが残る。
On a simple common subquotient consider the nonzero space annihilated by the ideal at one site. Commutation with the other sites makes it common invariant and hence the entire subquotient. Thus all nonscalar parts are strictly upper triangular along one flag.

3:2 595 経路ごとの係数抽出 / Coefficient extraction on each path
$h$ 歩の経路には $h+1$ 個の頂点を選ぶ。偏極後、各辺を含むかどうかの交代和により次数 $h$ 未満が消え、$h$ 次係数が経路の寄与になる。各経路の両端はランク1なので、境界の展開費用を別に計上できる。
Choose $h+1$ vertices for an $h$-step path. After polarization, inclusion–exclusion over edges cancels degrees below $h$ and leaves the path contribution in degree $h$. Each path has a rank-one endpoint matrix, so the two boundary expansions cost separately.
=\sum_{h=0}^{q-1}\binom q{h+1}2^h=\frac{3^q-1}{2}.
共通パラメータを零に送れば border rank の上界、有限個の値から補間すれば通常階数の上界を得る。実数体では非実固有値の対もまとめて処理する。
Taking a common parameter to zero bounds border rank. Interpolation at finitely many values bounds ordinary rank, with nonreal conjugate eigenvalues handled together over the reals.
長さ $h$ の経路は、旗に沿う $h$ 回の厳密な移動を指定する。どれかの移動を使わない積は、その移動を有効にした項と無効にした項の差で消える。経路が通る $h+1$ 個の添字を選んで総和を取る。
A path of length $h$ specifies $h$ strict advances along the flag. A product omitting any required advance cancels between its enabled and disabled versions. Sum over the choices of the $h+1$ visited indices.
=\sum_{h=0}^{q-1}\binom q{h+1}2^h=(3^q-1)/2

9:6,3 761 二つの帰納段階を同じ上界で閉じる / Close both branches of the induction
旗が取れる場合の経路数を重み付きで $A(q)=(3^q-1)/2$ と置く。分裂する場合は小さい方の展開の各項を二つの非対角ブロックで $b$ 座標ずつ使う。従って帰納法に必要な不等式は
Set $A(q)=(3^q-1)/2$, the weighted count for the flag case. With a split, each term from the smaller expansion pays for $b$ coordinates in each off-diagonal block. The induction thus requires
=A(a)+A(b)+2bA(a)||\le A(a+b).
右辺を展開すると交差項が $2A(a)A(b)$ になるので、$A(b)\ge b$ だけで足りる。
Expanding the right side gives the cross term $2A(a)A(b)$, so $A(b)\ge b$ suffices.

7:9 780 境界の積と補間点の個数 / Count boundary products and samples
局所階数を $\ell$ 以下とし、両端を合わせて $t=\min(d,2r-2)$ 軸まで取る。各端では最後の一軸をベクトルのまま残せる。従って展開費用は $\ell^{t-2}$。中央の $d-t$ 軸で共通パラメータを使うので、極限なら一回の展開、通常階数には $d-t+1$ 回の評価で足りる。
Bound local ranks by $\ell$ and take $t=\min(d,2r-2)$ boundary sites in total. Leave one factor at each end unexpanded, paying $\ell^{t-2}$. The $d-t$ central sites share a parameter, so the limit needs one expansion and exact interpolation takes $d-t+1$ evaluations.
=A(r)=\frac{3^r-1}{2},\qquad \underline R_{\mathbb C}\le\ell^{t-2}A(r),\qquad R_{\mathbb C}\le(d-t+1)\ell^{t-2}A(r).
極限では求める最低次の項を一度に取り出せる。厳密な分解では同じ多項式族の係数を補間で取り出すので、自由に残した軸の数に一を足した係数が現れる。
A degeneration extracts the desired leading term in one limit. An exact decomposition extracts a coefficient of the same polynomial family by interpolation, introducing one more sample than the number of remaining free sites.

8:9 810 実数体では非実点でのジェットを移す / Transfer the jet at a nonreal point
分裂せず実固有値が取れない場合、一軸から $J^2=-I$ を取り出す。他軸は $J$ と可換なので複素次元は半分になる。経路の次数 $h$ に対して、各複素因子を実多項式の $i$ での $h$ 次ジェットとして表す。
In the unsplit case without a real eigenvalue, extract $J^2=-I$ from one site. Other sites commute with $J$, halving the dimension over the complex numbers. For a path of order $h$ realize each complex factor as the order-$h$ jet of a real polynomial at $i$.
第 $j$ 係数を $(a+bZ)(Z^2+1)^j$ で直せば低次の係数は動かない。次数は $2h+1$ 以下となり、実点での補間に必要な追加費用を半分の次元での経路数の減少が吸収する。
Correct coefficient $j$ by $(a+bZ)(Z^2+1)^j$ without disturbing lower coefficients. Degree at most $2h+1$ suffices. The smaller path count in half the dimension absorbs the extra real samples.

4 1132 重み三の台に残る自由度 / Free coordinates at weight three
逆に $d=r-2$ 本の二値軸で重み三以下の成分を自由にする。どのカットでも重み一以下の行と列、計 $d+2$ 本で台を覆える。一方、一つの積の自由度は $d+1$ なので、閉包を取っても次の比を下回る項数では全成分を埋められない。
Conversely free the entries of weight at most three on $d=r-2$ binary sites. In any cut, $d+2$ rows and columns of weight at most one cover the support. One product has only $d+1$ parameters. Even after closure, the number of products needed to cover the family is at least
=\left\lceil\frac{\sum_{j=0}^3\binom dj}{d+1}\right\rceil||=\left\lceil\frac{r^2-5r+12}{6}\right\rceil.
`,{
  "5":["ランク $q$ のカットでは、左右それぞれ高々 $q-1$ 軸を残す積縮約でランクを保てる。","A rank-$q$ cut retains its rank after suitable product contractions leaving at most $q-1$ sites on either side.",[["compress","https://github.com/ixixi/flattening-border-rank/blob/35b13103f81ef0d0e91d815babeb885705ec0601/FlatteningBorderRank/Support.lean#L105"],["shrink_pivot","https://github.com/ixixi/flattening-border-rank/blob/35b13103f81ef0d0e91d815babeb885705ec0601/FlatteningBorderRank/Pivot.lean#L108"]]],
  "1":["行列化の最大ランク $q$ のピボットから、異なる軸の作用が可換な $q$ 次行列の積表示が得られる。","A pivot of maximal cut rank $q$ yields a product of $q$-dimensional matrices commuting across distinct sites.",[["exists_pivot","https://github.com/ixixi/flattening-border-rank/blob/35b13103f81ef0d0e91d815babeb885705ec0601/FlatteningBorderRank/Pivot.lean#L150"],["presentation","https://github.com/ixixi/flattening-border-rank/blob/35b13103f81ef0d0e91d815babeb885705ec0601/FlatteningBorderRank/Upstream.lean#L126"]]],
  "6":["非冪零な特異元があれば安定核と安定像に分裂し、両方の非対角項に同じ展開を使える。","A nonnilpotent singular operator gives a stable kernel–image split in which both off-diagonal terms use one common expansion.",[["fitting_split","https://github.com/ixixi/flattening-border-rank/blob/35b13103f81ef0d0e91d815babeb885705ec0601/FlatteningBorderRank/PathSplit.lean#L127"],["blocks","https://github.com/ixixi/flattening-border-rank/blob/35b13103f81ef0d0e91d815babeb885705ec0601/FlatteningBorderRank/PathSplit.lean#L96"]]],
  "2":["複素数体上で分裂が起きなければ、各軸のすべての作用が一つの旗に沿って三角化される。","Over the complex numbers, if no split is possible, all choices at all sites are triangular along one flag.",[["local_triangular","https://github.com/ixixi/flattening-border-rank/blob/35b13103f81ef0d0e91d815babeb885705ec0601/FlatteningBorderRank/PathFlag.lean#L177"]]],
  "3":["$h$ 辺の経路は $2^h$ 項の差分で抽出でき、全経路の重みの和は $(3^q-1)/2$ となる。","A path of length $h$ is extracted by a $2^h$-term difference. Summing the weights over all paths gives $(3^q-1)/2$.",[["triangular","https://github.com/ixixi/flattening-border-rank/blob/35b13103f81ef0d0e91d815babeb885705ec0601/FlatteningBorderRank/PathTriangle.lean#L96"],["total_paths","https://github.com/ixixi/flattening-border-rank/blob/35b13103f81ef0d0e91d815babeb885705ec0601/FlatteningBorderRank/PathCount.lean#L52"]]],
  "9":["二ブロックに分裂する場合も、展開の重みは旗がある場合と同じ $A(q)=(3^q-1)/2$ 以下である。","The split case obeys the same weight bound $A(q)=(3^q-1)/2$ as the common-flag case.",[["paths_split","https://github.com/ixixi/flattening-border-rank/blob/35b13103f81ef0d0e91d815babeb885705ec0601/FlatteningBorderRank/PathCount.lean#L42"],["complex_matrix","https://github.com/ixixi/flattening-border-rank/blob/35b13103f81ef0d0e91d815babeb885705ec0601/FlatteningBorderRank/PathMatrix.lean#L61"]]],
  "7":["局所ランクが $\\ell$ 以下なら複素数体上の border rank は $\\ell^{t-2}A(r)$ 以下で、通常ランクの上界にはさらに $d-t+1$ を掛ければよい。","With local ranks at most $\\ell$, complex border rank is at most $\\ell^{t-2}A(r)$. Ordinary rank needs at most a further factor $d-t+1$.",[["path_border","https://github.com/ixixi/flattening-border-rank/blob/35b13103f81ef0d0e91d815babeb885705ec0601/FlatteningBorderRank/PathRanks.lean#L54"],["path_complex","https://github.com/ixixi/flattening-border-rank/blob/35b13103f81ef0d0e91d815babeb885705ec0601/FlatteningBorderRank/PathRanks.lean#L67"]]],
  "8":["非実固有値から得る半次元の複素表示では、次数 $h$ のジェットを次数 $2h+1$ 以下の実多項式で再現できる。","In the half-dimensional complex representation, a real polynomial of degree at most $2h+1$ realizes each order-$h$ jet at a nonreal point.",[["real_from_complex","https://github.com/ixixi/flattening-border-rank/blob/35b13103f81ef0d0e91d815babeb885705ec0601/FlatteningBorderRank/PathReal.lean#L79"],["interpolate_jet","https://github.com/ixixi/flattening-border-rank/blob/35b13103f81ef0d0e91d815babeb885705ec0601/FlatteningBorderRank/Interpolation/Lifting.lean#L101"]]],
  "4":["すべてのカットのランクが $r$ 以下でも、複素数体上の border rank は $(r^2-5r+12)/6$ 以上になり得る。","Even with all cut ranks bounded by $r$, complex border rank can reach at least $(r^2-5r+12)/6$.",[["quadratic","https://github.com/ixixi/flattening-border-rank/blob/35b13103f81ef0d0e91d815babeb885705ec0601/FlatteningBorderRank/LocalLower.lean#L304"]]]
});
Proofs.highlight('paths',[
  ["7","軸数に依存しない border rank の上界","An order-independent border-rank bound","$d\\ge2$、すべての行列化のランクが $r$ 以下、各単軸ランクが $\\ell$ 以下で $r,\\ell\\ge2$ とします。$t=\\min(d,2r-2)$、$A=(3^r-1)/2$ とおくと、複素数体上の border rank と通常ランクには次の上界があります。","For $d\\ge2$ bound every cut rank by $r$ and each local rank by $\\ell$, with $r,\\ell\\ge2$. Put $t=\\min(d,2r-2)$ and $A=(3^r-1)/2$. The complex border and ordinary ranks satisfy","\\underline R_{\\mathbb C}(X)\\le\\ell^{t-2}A\\qquad R(X)\\le(d-t+1)\\ell^{t-2}A"]
]);

Proofs.add('minima','f60347423bb98d2a23165f07a0997c9caa6f720b',{"minima": "papers/A/tensor-minima-sharp-recovery-of-principal-blocks-and-planar-price-gaps.tex"},String.raw`
principal partition の密度を指数和の底として読む。標本数の鋭さを示すには、標本点で消える指数和を実在する二つのマトロイドの差にまで持ち上げる必要がある。
Principal densities become the bases of an exponential sum. Sharpness requires lifting a sum that vanishes at prescribed samples to the difference of two realizable matroid profiles.

1 311 最適な基底分布の水準 / Levels of an optimal distribution on bases
基底多面体上で $\sum_j u_j^{1-\alpha}$ を最大化する。正の重みを持つ基底からの交換で高い負荷を低い負荷に移せれば、狭義凹性に反する。この交換制約が基底表示を水準ごとに三角化し、飽和集合の差から水準 $t$ の重複度 $m(t)$ と階数増分 $tm(t)$ を得る。
Maximize $\sum_j u_j^{1-\alpha}$ on the base polytope. A basis exchange in the support that transferred load from a higher to a lower coordinate would violate strict concavity. This restriction triangularizes the basis representation by level. Differences of tight sets give multiplicity $m(t)$ and rank increment $tm(t)$.

2:1 620 同じ三角形から上下界を得る / Two bounds from one triangular support
等水準だけを残す退化で直和に移る。基底の混合を有理近似し、列の各コピーをそれを含む別々の基底に割り当てると、各基底で独立な列を復号でき、全汎関数に共通の下界が出る。逆向きには同じ台上のエントロピー上界を量子汎関数に適用する。両者が一致した式に $s=1-\alpha$ を代入すると
Degenerate to the direct sum of equal-level blocks. Approximate the basis mixture rationally and allocate copies of each column to distinct bases containing it. Decoding independent columns within each basis gives a lower bound for every functional. The entropy bound on the same support gives equality for the quantum functional. Setting $s=1-\alpha$ yields
=G_Z(s)=\sum_{t>0}m(t)t^s.

3 754 指数和の零点数 / Zeros of the difference of two profiles
二つの曲線の差には高々 $2k$ 項しかない。一項の指数関数で割って微分すれば項が一つ減るので、Rolle の定理により相異なる $2k$ 点での一致は恒等的一致を強制する。
Two profiles differ by at most $2k$ terms. Divide by one exponential and differentiate to remove it. Rolle’s theorem then forces identity from agreement at $2k$ distinct points.
二つの候補の差で同じ指数を先に併合する。一番小さい指数の指数関数で割って微分すると項数が一つ減る。相異なる零点を一つ失うだけなので、ロルの定理の反復で非零の差が持てる零点数が決まる。
Merge equal exponents in the difference of two candidates. Divide by the exponential of the least exponent and differentiate. This eliminates one term while Rolle's theorem loses at most one distinct zero. Induction bounds the zero count of a nonzero difference.

6 784 有理水準を列配置で実現する / Realize rational levels by column lists
水準 $r/m$ を重複度 $m$ で実現したい。別々の行空間に有理数体上の一様な $r\times m$ 行列を置く。直和の基底は各部分からちょうど $r$ 列を選び、逆にそのような選択はすべて基底になる。
To realize level $r/m$ with multiplicity $m$, put uniform rational $r\times m$ matrices in separate row spaces. Every basis of the direct sum selects exactly $r$ columns in each part, and every such choice works.
基底を一様に混合すれば各列の負荷は $r/m$。ブロックごとの総負荷は変えられないので、狭義凹性からこの負荷が最適である。
Uniform mixing gives each column load $r/m$. The total load of each block is fixed, so strict concavity makes these loads optimal.

4:6 807 所定の有理標本で一致する二例 / Matching any prescribed rational samples
逆に $2k-1$ 個の非負有理標本の分母を $D$ で払う。次の多項式の偶数次項と奇数次項を分けると、各側にちょうど $k$ 水準が残る。
Conversely clear the denominators of $2k-1$ nonnegative rational samples with $D$. Splitting the even and odd powers in the following polynomial leaves exactly $k$ levels per side.
=P(X)=\prod_j(1-2^{Ds_j}X),\qquad X=2^{-Ds}.
係数の絶対値に共通の二冪を掛ければ、水準 $2^{-Di}$ でサイズも階数増分も整数になる。一様マトロイドの直和で両側を実現すれば、全指定点で一致しながら一方だけが水準 $1$ を持つ。
Scaling the absolute coefficients by a common power of two makes both sizes and rank increments integral at every level $2^{-Di}$. Direct sums of uniform matroids realize both sides. They agree at all prescribed positions, yet only one has level one.
線形従属だけでは正の重複度をもつ二つの principal partition にはならない。符号を両辺に振り分けた後、分母を同時に払い、各水準の列数とランク増分を整数化する。一様マトロイドの直和による実現がこの算術条件を使う。
A linear dependence alone need not produce two principal partitions with positive multiplicities. Separate the signs and clear denominators simultaneously so that column counts and rank increments at each level are integers. This arithmetic step permits realization by direct sums of uniform matroids.

7:3,4 153 標本数の必要十分性と仮定の範囲 / Sharp recovery and its hypotheses
恒等的に一致した二つの指数和で、最大の底の冪で割り $s\to\infty$ とすれば、その底と重複度が一致する。これを除いて繰り返す。逆向きの二例があるので、所定の非負有理位置では一標本も減らせない。
For identical exponential sums divide by the largest base to the power $s$ and let $s\to\infty$. The base and its multiplicity agree. Remove that term and repeat. The two realizations show that no sample can be dropped for prescribed nonnegative rational positions.
復元の議論は主分割から定めた曲線に適用する。最小値の公式により、区間の内部で曲線を測る操作はテンソルの最小値を測る操作と一致する。
Apply recovery to the principal partition profile. The minimum theorem identifies its interior samples with the tensor minima.

8 1156 小行列式の符号が安定な始点 / Construct a stable starting realization
疎な $S$ の各列の台を、対象の列集合ごとに相異なる行を割り当てられるように選ぶ。各割当ては $PS$ の対応する小行列式を非零にできることを個別に保証する。有限個の非零多項式の積を避けて有理特殊化すれば、すべての非消滅と疎性が両立する。
Choose sparse column supports of $S$ admitting a matching to distinct rows for every required column set. Each matching separately shows a minor of $PS$ can be nonzero. Avoid the product of these finitely many nonzero polynomials in a rational specialization. This preserves sparsity and makes all the minors nonzero at once.

9 1701 二基底の貼り合わせに生じる超過 / Excess from two coupled bases
二基底を並べた $U$ とその転置を貼る。Gram 行列の非対角ブロックに Walsh 表が現れる。長方形上の評価の下界からもう一方の三角形の上界を引くと、$k=64$ で $0.18088$ ビットを超える余剰が得られる。テンソル冪ではこの差を加算できる。
Glue the two-basis list $U$ to its transpose. The off-diagonal Gram block contains a Walsh table. Subtracting the opposite triangle’s upper bound from the rectangle’s lower bound leaves more than $0.18088$ bits of excess at $k=64$. Tensor powers add these gains.

5:8,9 239 同じ向き付けのまま評価を分離する / Separate values within one orientation
$A=PS$ に対し、必要な差が出るまで先に $V=U^{\otimes a}$ の冪を選ぶ。非零の $\lambda$ なら斉次性と劣加法性から
For $A=PS$, first choose the exponent in $V=U^{\otimes a}$ large enough for the desired separation. For every nonzero $\lambda$, homogeneity and subadditivity give
=v_f(A+\lambda V)\ge v_f(V)-v_f(A).
右辺は $\lambda$ の大きさを含まない。そこで初めて $\lambda$ を十分小さい有理数に選べば、最大次数の小行列式の符号をすべて保ったまま、所望の近さを達成できる。
The right side is independent of the size of $\lambda$. Only now choose a sufficiently small rational $\lambda$ to preserve the signs of all maximal minors and meet the prescribed proximity.
`,{
  "1":["最適な基底分布の各水準 $t$ では、階数の増分がその水準の列数 $m(t)$ の $t$ 倍になる。","At each level $t$ of an optimal basis distribution, the rank increment is $t$ times the column count $m(t)$.",[["triangular","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/A/Principal.lean#L153"],["principal_value","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/A/Flag.lean#L142"]]],
  "2":["ラベルの重みが $0<α<1$ のとき、複素列配置のテンソルの最小値は主分割の各ブロックの列数と階数増分で決まり、量子汎関数で達成される。","For label weight $0<α<1$, the block sizes and rank increments of the principal partition determine the tensor minimum of a complex column configuration, and a quantum functional attains it.",[["column_minimum","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/A/Minimum.lean#L19"],["full_curve","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/A/Recovery.lean#L165"],["tensor_minimum","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/A/Minimum.lean#L39"]]],
  "3":["二つの $k$ 項以下の指数和が異なるなら、一致する実数点は高々 $2k-1$ 個である。","Two distinct exponential sums of at most $k$ terms each agree at no more than $2k-1$ real points.",[["distinct_zeros","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/A/Probes.lean#L45"]]],
  "6":["水準 $r/m$ を重複度 $m$ で指定した有限リストは、有理数体上の一様マトロイドの直和で実現できる。","A finite list of levels $r/m$ with multiplicities $m$ is realized by a direct sum of uniform matroids over the rationals.",[["realize_blocks","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/A/BlockLists.lean#L149"]]],
  "4":["任意に指定した $2k-1$ 個の非負有理点で一致する、異なる二つの $k$ 水準の曲線が存在する。","At any prescribed $2k-1$ nonnegative rational positions, two different $k$-level curves can have identical samples.",[["rational_collision","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/A/RationalCollision.lean#L105"],["prescribed_polynomial","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/A/ProbePolynomial.lean#L85"]]],
  "7":["高々 $k$ 水準の復元には任意の相異なる実数 $2k$ 点で十分で、非負有理点を指定する場合には $2k$ 点が必要でもある。","Any $2k$ distinct real samples recover up to $k$ levels. For prescribed nonnegative rational positions, $2k$ are also necessary.",[["real_positions","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/A/SharpRecovery.lean#L24"],["rational_positions","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/A/SharpRecovery.lean#L30"]]],
  "8":["台が必要な Hall 条件を満たせば、疎性を保った有理特殊化で指定した小行列式をすべて非零にできる。","The prescribed Hall conditions on the support allow a sparse rational specialization making all required minors nonzero.",[["sparse_realization","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/A/Sparse.lean#L82"],["sparse_support","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/A/Sampling.lean#L168"]]],
  "9":["両立する平面スペクトル系では、$k=64$ の二基底構成の評価は $97$ ビットを $0.18088$ ビットより大きく上回る。","For compatible planar systems, the two-basis construction at $k=64$ exceeds 97 bits by more than 0.18088 bits.",[["twoBases64_comparison","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/A/Comparison.lean#L77"],["excess64_bound","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/A/Excess.lean#L45"],["rectangle_exact","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/A/Planar/Rays.lean#L115"]]],
  "5":["有向マトロイドを保つ任意に小さな有理摂動で、前後の平面スペクトル系と正三角形の配置を独立に選んでも、価格差をいくらでも大きくできる。","Arbitrarily small rational perturbations preserving the oriented matroid can force arbitrarily large price gaps even with independent choices of planar system and triangle before and after perturbation.",[["unbounded_gap","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/A/Separation.lean#L153"],["close_pencil","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/A/Separation.lean#L125"],["uniform_separation","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/checks/A/ATG/A/Planar/Existence.lean#L26"],["rational_realizations","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/checks/A/ATG/A/Planar/Existence.lean#L43"]]]
});
Proofs.highlight('minima',[
  ["5","向きが同じでも費用差は有界でない","An unbounded gap at fixed orientation","最大次数の小行列式の符号をすべて保ちながら、有理行列をいくらでも小さく摂動し、費用差をいくらでも大きくできます。摂動の前後で、平面上のスペクトル系と単位正三角形の配置を別々に選んでも成り立ちます。","Arbitrarily close rational matrices can have the same signs for all maximal minors yet differ in price by an arbitrarily large amount. The planar spectral system and unit equilateral triangle can be chosen independently for each matrix."]
]);

Proofs.add('digits','f60347423bb98d2a23165f07a0997c9caa6f720b',{"digits": "papers/DE/a-four-digit-threshold-for-two-term-transformations-and-exact-scheduling-on-projective-lines.tex"},String.raw`
四桁の構成では片方の項で余るラベルを他方と共用する。五桁では両項に同じ縮約を掛けるだけで、ラベル写像の選び方によらず階数が不足する。
At four digits the construction pools spare labels from the two summands. At five, a single contraction shared by both terms forces a rank deficit for every choice of label maps.

1 1111 六方向の直線上で補間する / Interpolation on six directions
射影変換で二つの入力像を $P=0124,\ Q=0135$、目標を $T=0123$ とする。三桁を固定すれば残る一桁では、二方向から一方向を線形補間でき、三方向から任意の独立な二方向を二次の斉次補間で同時に作れる。これでラベルの消費と生成を語ごとの整数で記録できる。
Choose projective images $P=0124,\ Q=0135$ of the source with target $T=0123$. Fix three coordinates. On the remaining line two directions produce one by linear interpolation, and three produce any independent pair by homogeneous quadratic interpolation. Label use and production can now be recorded by integer counts at words.

5:1 1156 混ぜたラベルから二項を回収する / Recover two terms after mixing labels
同じ方向を表す語でも出所が異なれば別のラベルを付けておく。合成された左右のラベル写像を元のリストに従って $[A_1\mid A_2],[B_1\mid B_2]$ と分割する。対角ラベルの各入力は同じ列どうしだけを対にするので、$A_1$ と $B_2$ のような交差項は生じない。
Give coincident words separate labels according to their source. Split the composite left and right maps by the original lists as $[A_1\mid A_2],[B_1\mid B_2]$. Each diagonal input pairs a column only with itself. No cross term involving $A_1$ and $B_2$ can occur.
これにより中間では両リストの余剰を共有でき、最後の写像はなお所定の二項に分かれる。
The intermediate moves may pool surplus labels across lists, yet the resulting map still splits into the required two terms.

6:1 628 三入力から二出力を同時に作る / Produce two outputs from three inputs
相異なる三方向 $a,b,c$ の二次補間で、$a$ に対応する基底は $Q_a(t)=[t,b][t,c]/([a,b][a,c])$ である。ここで角括弧は二次の行列式を表す。一次形式どうしの積を補間し、一方を目標の双対座標に取ると、他方の成分を復元しながら不要な出力座標を零にできる。
For three distinct directions $a,b,c$, the quadratic cardinal polynomial at $a$ is $Q_a(t)=[t,b][t,c]/([a,b][a,c])$, with brackets denoting determinants. Interpolate a product of linear forms, taking one to be a dual coordinate of the target pair. It kills the unwanted output coordinate while the other form recovers the desired component.

2:5,6 1236 二部と三部の構成を合成する / Combining schedules for two and three copies
各段階で語 $w$ の使用数 $U_t(w)$ が直前の在庫以下であることを検査する。生成数を $V_t(w)$ とすれば
At each stage the use $U_t(w)$ of a word must fit its incoming multiplicity. With production $V_t(w)$ the update is
=N_t(w)=N_{t-1}(w)-U_t(w)+V_t(w).
この検査を通る $q=2,3$ の手順がそれぞれ七段と五段で $q(P^4+Q^4)$ から $qT^4$ を作る。直和で $q\ge2$ のすべてを得る。この論法では一部だけの場合は決まらない。
Certified schedules convert $q(P^4+Q^4)$ to $qT^4$ in seven stages for $q=2$ and five for $q=3$. Direct sums cover every $q\ge2$, leaving the single-copy case undecided.
二コピー用と三コピー用の構成は、対角ラベルの互いに素な部分で同時に走らせる。各構成の第一項同士、第二項同士を合わせ、ラベルが異なる交差項が零になることを使う。整数 $q\ge2$ は全て $2a+3b$ と書ける。
Run the two-copy and three-copy constructions on disjoint groups of diagonal labels. Combine their first terms and their second terms separately. Mixed labels contribute zero. This covers every $q\ge2$ because each is $2a+3b$ for nonnegative integers $a,b$.

7 318 共通の縮約が残すブロック / Count surviving diagonal blocks
出力と各入力に同じ積汎関数 $z$ を掛け、非零の語の数を $N_z$ とする。対角ラベルの直和では各生存語が独立なブロックを一つずつ与える。左右からラベル写像を掛けてもランクは増えず、二項を足すときは劣加法性を使える。
Apply the same product covector $z$ to the output and each input and let $N_z$ count surviving words. The diagonal label sum contributes one independent block per survivor. Left and right label maps cannot increase rank, and the sum of the two terms is subadditive.

8:7 385 触媒を最大階数の切片で相殺する / Cancel the catalyst on a maximal slice
返却される非零触媒の切片階数が最大の $\omega$ を一つ選び、その階数を $s>0$ とする。入力側では各項が $\omega$ を別々に引き戻してよいが、どの切片も階数は $s$ 以下である。出力では各生存語がちょうど $s$ を寄与するので
Choose $\omega$ attaining maximal slice rank $s>0$ of the returned catalyst. Each input term may pull $\omega$ back differently, but no slice has rank above $s$. Every surviving output word contributes exactly $s$, hence
=sN_z(y)\le s\sum_i N_z(v_i).
この一つの不等式から触媒の次元とラベル写像の両方が消える。
Division removes the catalyst dimension and all label maps from the inequality.
触媒全体のランクの乗法性を仮定する必要はない。同じ触媒の最大ランクの切片を選べば、残る語ごとにその行列が独立な対角ブロックとして現れる。両辺に共通な正の切片ランクだけを約分できる。
No multiplicativity of tensor rank for the catalyst is needed. Choose a maximal-rank slice of the same catalyst. Each surviving word carries a separate diagonal matrix block. The common positive slice rank, rather than the tensor rank, cancels.

3:8 411 五桁を三桁と二桁に分配する / Allocating five digits between two terms
可逆な桁写像なら、射影非同値性により目標の四文字をすべて保ったまま入力の一文字を消せる。第一項に三桁、第二項に二桁を割り当てて積縮約する。触媒の最大切片階数と残りの桁の共通因子を消去すると
For invertible digit maps, projective inequivalence lets a covector kill a source letter while retaining all four target letters. Use three digits against the first summand and two against the second in the same product contraction. Cancel the maximal slice rank of the catalyst and the common factors from unused digits to obtain
=4^5p\le(3^3\,4^2+4^3\,3^2)q=1008q.

4:8 521 特異な写像の処理 / Singular maps
特異な桁では像全体を消しても目標は三文字以上残る。他の各桁を残る項に使えば生存数の比は高々 $3/4$。従って $p/q\le(3/4)^{n-2}$ となり、五桁以上で共通の上界 $63/64$ が従う。
At a singular digit annihilate the entire image, retaining at least three target letters. Each other digit cuts the surviving term to a ratio of at most $3/4$. Thus $p/q\le(3/4)^{n-2}$, giving the common bound $63/64$ from five digits onward.

9:3,4 526 五桁以上で必ず生じる損失 / Unavoidable loss from the fifth digit
可逆な場合の五桁の上界は $1008/1024$。特異な場合の上界は既に五桁で $27/64$ まで下がる。余分な桁では前者の共通因子を消すことができ、後者はさらに小さくなる。従っていずれも $64p\le63q$ である。四桁での構成が一コピーで可能かはこの不等式からは決まらない。
The invertible case gives $1008/1024$ at five digits. A singular digit already gives $27/64$. Further digits cancel in the first comparison and strengthen the second. Thus $64p\le63q$ in either case. The one-copy question at four digits lies outside this obstruction.
`,{
  "1":["射影非同値な二つの四点配置は六方向の共通の文字集合に移せ、二方向から一方向を補間できる。","Two inequivalent projective quadruples can be aligned on a common six-letter alphabet where two distinct directions interpolate one.",[["alphabet_six","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/E/Frames.lean#L145"],["moves_pair","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/E/Pencil.lean#L52"]]],
  "5":["中間段で二つの入力のラベルを混ぜても、最終的な対角ラベル写像は交差項のない二項に分解できる。","Even after mixing labels from both inputs, the final diagonal-label transformation splits into two terms without cross terms.",[["Moves.split","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/E/Labels.lean#L79"],["Realizes.of_moves","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/E/Labels.lean#L113"]]],
  "6":["相異なる三方向の入力から、二次の斉次補間により指定した独立な二方向を同時に復元できる。","Three distinct input directions yield two prescribed independent outputs simultaneously by homogeneous quadratic interpolation.",[["moves_triple","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/E/Pencil.lean#L71"],["resolve_triple","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/E/Pencil.lean#L41"]]],
  "2":["四桁では2コピーと3コピーの手順の直和により、任意の $q\\ge2$ で $q$ コピーを損失なく変換できる。","At four digits, the two- and three-copy schedules combine to transform all $q$ copies without loss for every $q\\ge2$.",[["all_exact","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/E/AllLabels.lean#L47"],["all_depth","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/E/AllLabels.lean#L34"]]],
  "7":["積汎関数で縮約した対角テンソルのランクは、生き残った語の数に等しい。","The rank of the contracted diagonal tensor equals the number of words surviving the product functional.",[["probe_diagonal","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/D/RankTest.lean#L82"],["count_bound","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/D/RankTest.lean#L189"]]],
  "8":["返却される非零触媒の最大ランクの切片を選べば、生存語数に対する上界から触媒の因子が消える。","Choosing a maximal-rank slice of the returned nonzero catalyst cancels its contribution from the bound on surviving words.",[["cancel_slice","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/D/Catalyst.lean#L98"],["assignment_return","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/E/Catalyst.lean#L39"]]],
  "3":["桁写像がすべて可逆なら、五桁を二項に3対2で振り分けると $1024p\\le1008q$ が従う。","For invertible digit maps, assigning three digits to one term and two to the other forces $1024p\\le1008q$.",[["five_return","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/E/Catalyst.lean#L115"],["five_numbers","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/E/Singular.lean#L239"]]],
  "4":["特異な桁写像が一つでもあれば、出力と入力のコピー数の比は $p/q\\le(3/4)^{n-2}$ となる。","One singular digit map bounds the output-to-input copy ratio by $p/q\\le(3/4)^{n-2}$.",[["singular_return_rate","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/E/Multiplicity.lean#L97"]]],
  "9":["射影非同値な四点配置の二項変換では、五桁以上なら触媒を返しても $64p\\le63q$ である。","For two-term transformations of inequivalent quadruples on five or more digits, even a returned catalyst leaves $64p\\le63q$.",[["return_split","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/E/Multiplicity.lean#L107"],["five_rate","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/E/Multiplicity.lean#L134"]]]
});
Proofs.highlight('digits',[
  ["4","特異な一桁が強制する指数的損失","Exponential loss from a singular digit","射影的に同値でない四点組の二項変換で、一つでも桁の写像が特異なら、$n$ 桁での出力対入力の比は次の指数的上界を満たします。","In the two-term transformation between inequivalent projective quadruples, even one singular digit map imposes the following bound on the output-to-input ratio at $n$ digits.","p/q\\le (3/4)^{n-2}"]
]);

Proofs.add('centers','b80cc10026bb5f53851d6da9854b36c107a3c014',{"centers":"paper/main.tex"},String.raw`
一つのカットで行列の中心を調べ、テンソルの中心に持ち上がらない場合の軸の数を制限します。逆向きは既約性で三点を同時に選びます。
Analyze matrix centers on a detecting cut and bound the number of legs when a tensor center fails to lift. In the converse direction irreducibility supplies three points simultaneously.

1 395 行列中心がない場合 / Absence of a matrix center
差の行列の列空間と行空間を比較する。共通中心を与える場合を除くと両側とも小さい空間に入り、検出性が下から三を要求する。
Compare row and column spaces of the difference matrices. Excluding the common-center case bounds both supports from above, while detection forces dimension at least three.

2 499 軸の削除と分解 / Deleting an axis
有効な一軸を他方に移しても大きな支持が残れば、隣接カットの因子分解を照合できる。持ち上げの失敗は削除後の支持が小さくなる型に限られる。
If a support stays large on moving a leg across the cut, compare the factorizations on neighboring cuts. Failure to lift forces the small-support cases after deletion.
行列中心があるとき、カットの各側では中心を引いた行列を一列と一行の積に書ける。軸を反対側へ移したカットでも同じ成分を与える必要がある。両側の台が十分に残れば、この整合性が一つの軸の因子を切り離し、中心の整合性を強制する。
With a matrix center, the translated matrix factors as a column times a row. Moving a leg to the other side gives a second factorization of the same entries. Whenever enough support survives, compatibility separates the factor on the moved leg and forces agreement of centers.

3:1,2 699 例外の消滅 / Eliminating exceptions
中心がなければ先の二場合のいずれでも有効な軸の総数は四以下になる。中心が二つある可能性も、異なる軸での分解の整合性により除かれる。
In either case the lack of a center bounds the total number of active legs by four. Compatibility of the decompositions on different legs excludes two distinct centers.

4 718 三点の同時選択 / Choosing three points
中心を引いた純テンソルの左右の三つの因子がそれぞれ独立となる開条件を既約性で同時に満たす。係数がすべて非零なら三つの外積の和のランクは三になる。
Irreducibility intersects the open conditions for independence of the three factors on each side after translation. Three outer products with these independent factors and nonzero coefficients have rank three.
=w=(x_1-x_2)-\lambda(x_3-x_2),\qquad\lambda\ne0,1
必要な三点を各カット条件について別々に選ぶだけでは、一つの検出証拠にならない。小行列式の非消滅で書ける各条件が空でない開集合を定めるので、既約性により有限個の条件を同時に満たせる。
Choosing separate triples for separate cut conditions would not give one witness. Each nonvanishing minor defines an open condition. Once each open is nonempty, irreducibility allows all finitely many conditions to hold for one triple.

5:3,4 718 三点判定と復元 / Three-point test and recovery
三点の結合は差の線形包に入るので検出性を与える。存在を確認すれば、一般の三点と有効な軸を1本だけ行側に取るカットから線形方程式で中心を復元できる。
The combination lies in the difference span, hence detects. Once existence holds, a general triple gives linear equations recovering the center on an active singleton cut.
`,{
  "1":["detecting cut に行列中心がなければ両側の支持次元は三に制限される。","Without a matrix center on a detecting cut both support dimensions are three.",[["no_cut_case","https://github.com/ixixi/irreducible-tensor-centers/blob/b80cc10026bb5f53851d6da9854b36c107a3c014/IrreducibleTensorCenters/Exception.lean#L17"]]],
  "2":["行列中心があってもテンソル中心がなければ、detecting cut の両側に残る有効な軸はそれぞれ2本以下である。","A matrix center without a tensor center leaves at most two active legs on either side of the detecting cut.",[["with_cut_case","https://github.com/ixixi/irreducible-tensor-centers/blob/b80cc10026bb5f53851d6da9854b36c107a3c014/IrreducibleTensorCenters/Exception.lean#L31"]]],
  "3":["detecting cut をもち有効な軸が5本以上なら共通中心は一意に存在する。","Detection with at least five active legs forces a unique center.",[["exceptional","https://github.com/ixixi/irreducible-tensor-centers/blob/b80cc10026bb5f53851d6da9854b36c107a3c014/IrreducibleTensorCenters/Exception.lean#L50"],["common_center","https://github.com/ixixi/irreducible-tensor-centers/blob/b80cc10026bb5f53851d6da9854b36c107a3c014/IrreducibleTensorCenters/Exception.lean#L69"]]],
  "4":["中心があれば、両側に有効な軸が2本以上あるカットで三点からランク三を得られる。","With a center, three points witness rank three on a cut with two active legs on each side.",[["three_point_detect","https://github.com/ixixi/irreducible-tensor-centers/blob/b80cc10026bb5f53851d6da9854b36c107a3c014/IrreducibleTensorCenters/CenterFrame.lean#L129"]]],
  "5":["指定したカットでランク三以上を示す三点の存在は共通中心の存在と同値になる。","The existence of a successful triple on the specified cut is equivalent to the existence of a common center.",[["center_iff_three_point","https://github.com/ixixi/irreducible-tensor-centers/blob/b80cc10026bb5f53851d6da9854b36c107a3c014/IrreducibleTensorCenters/CenterFrame.lean#L184"],["triple_recover","https://github.com/ixixi/irreducible-tensor-centers/blob/b80cc10026bb5f53851d6da9854b36c107a3c014/IrreducibleTensorCenters/CenterFrame.lean#L200"]]]
});
Proofs.highlight('centers',[
  ["3","有効な軸が3本あれば中心は高々一つ","Three active legs suffice for uniqueness","どの2点の差もすべての行列化でランクが2以下になるザリスキー既約族で、有効な軸が3本以上あれば、存在する中心は一意です。存在判定で用いる「有効な軸が5本以上」という仮定とは異なります。","In a Zariski irreducible family whose pairwise differences have all flattening ranks at most two, three active legs already imply uniqueness whenever a center exists. The five-leg condition concerns detection of existence."]
]);

Proofs.add('cancel','f60347423bb98d2a23165f07a0997c9caa6f720b',{"cancel":"papers/Cancellation/projective-cancellation.tex"},String.raw`
混合された軸から列の極限を取り戻すと、退化は最小従属集合の分割問題になります。必要性と十分性の両方を同じ離散的な重みで証明します。
Recovering column limits from mixed legs reduces degeneration to matching circuit splits. The same discrete weight gives both directions of the divisibility criterion.

1 377 可逆変換での相殺 / Cancellation for isomorphisms
中心射影で分離した部分空間に入射条件を課す。座標を混ぜた後でも射影点の重複度を復元できるので、可逆な場合には触媒を消去できる。
Apply incidence tests to subspaces separated by central projections. The projective multiplicities can be recovered even after mixing coordinates, allowing cancellation in the invertible case.
中心射影が与える成分に分けた上で、部分空間に属する列の個数を比較する。点の重複度はこの入射データの一部である。同じ補助因子から来る寄与を除いた後にも重複度が残るので、単なる台の一致より強い復元ができる。
Split the record using central projections and compare the counts of columns incident with subspaces. Point multiplicities are encoded in this incidence data. Removing the contribution of the same auxiliary factor preserves the multiplicities, recovering more than just the underlying point sets.

2 875 列への還元 / Recovery of columns
中心の次元とフレームを追跡し、部分列でラベルを固定する。軸の混合を最初から禁止せずに、必要な列ごとの制約を極限から導く。
Track the center dimension and frames and fix the labels on a subsequence. This recovers column constraints in the limit while permitting arbitrary mixing of the original legs.

3:2 1028 分割の対応 / Matching splits
最小従属集合を各ブロックに割り当てて可能な二分割を得る。逆に長さが合えば各ブロックで対応する極限を作り、目標の列順に並べ直す。
Assign minimal dependent sets to blocks to obtain the allowed splits. Conversely realize each split by a local limit and permute the resulting columns into target order.

4:3 1153 重みの保存 / A weight obstruction
長さ $k_j$ に折れ線状の重みを与える。等分割からの変化は中央以外では零で、中央だけが $2m$ を失う。目標の損失は一コピーごとに二である。
Weight each length by a piecewise linear function. Relative to equal splits, unequal splits away from the center preserve weight. The central split loses $2m$, while the target loses two per copy.
=h_j=\min(j,2m-j)
折れ線重みが線形な場所では左右に一単位ずらしても重みの和は変わらない。折れ目をまたぐ分割だけが差を生むので、全長の照合から中央の分割数だけを抽出できる。この段階で $m$ が $q$ を割る必要性が出る。
Along a linear stretch of the weight, moving one unit in opposite directions leaves the total unchanged. Only a split across the corner contributes. Summing the length equations thus isolates the number of central splits and forces $m$ to divide $q$.

5:3 1164 分割の構成 / Constructing the matching
中央では $r$ 回、他の行では $r(m-h_j)$ 回を不等分割にする。任意の長さの指示関数を取り、二階差分を重み側に移すと供給と需要が一致する。
Use $r$ unequal splits centrally and $r(m-h_j)$ elsewhere. Transfer the second difference of each length indicator to the weights to verify every multiplicity.

6:4,5 1187 固定配置での整除則 / A fixed pair for each divisor
ブロックを直和して二配置を固定する。$m=2$ では4列からなる極小従属集合を二つずつしか作れないのに目標は各コピーに一つを要求し、偶奇条件になる。
Take direct sums of the blocks to fix the two configurations. When $m=2$, length-four circuits are produced in pairs but demanded once per copy, giving the parity condition.
`,{
  "1":["共通の非零触媒を掛けた記録が同型なら元の記録も同型である。","Isomorphic records after adjoining the same nonzero catalyst were already isomorphic.",[["cancel_local","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/Cancellation/Isomorphism.lean#L28"]]],
  "2":["構成した配置では混合された退化からラベル付きの列の極限が得られる。","For the constructed configurations a mixed degeneration yields a labeled limit of columns.",[["mixed_iff_labelled_of_central","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/Cancellation/GhzBoundary.lean#L75"],["labelled_of_frames","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/Cancellation/GhzRecover.lean#L63"]]],
  "3":["退化の存在は $q$ コピーの分割後の長さが目標と重複度込みで一致することと同値になる。","Degeneration is equivalent to matching the multiset of target lengths by splitting the source blocks in $q$ copies.",[["packing_of_deg","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/Cancellation/GhzNecessity.lean#L111"],["deg_of_packing","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/Cancellation/GhzSufficiency.lean#L105"]]],
  "4":["中央での不等分割の個数を $u$ とすると $2q=2mu$ となる。","If there are $u$ unequal central splits, matching requires $2q=2mu$.",[["packing_iff","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/Cancellation/GhzPacking.lean#L157"]]],
  "5":["$q=mr$ なら全ての長さの必要個数を同時に満たせる。","For $q=mr$ all length multiplicities can be supplied simultaneously.",[["packing_iff","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/Cancellation/GhzPacking.lean#L157"],["thirty_supplied","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/Cancellation/GhzCounting.lean#L102"]]],
  "6":["$8m^2-2$ 点の固定配置対が全次元で整除条件を実現する。","A fixed pair of $8m^2-2$ points realizes the divisibility test in every dimension.",[["standard_divisor","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/Cancellation/GhzDivisor.lean#L94"],["thirty","https://github.com/ixixi/atg-papers/blob/f60347423bb98d2a23165f07a0997c9caa6f720b/ATG/Cancellation/GhzThirty.lean#L27"]]]
});
Proofs.highlight('cancel',[
  ["1","可逆な局所変換では触媒を消去できる","Cancellation under invertible local maps","可逆な局所写像による同型では、任意の体で同じ非零触媒を両側から消去できます。点の重複も許されます。","For isomorphism under invertible local maps, any common nonzero catalyst cancels over any field. The statement allows repeated points."]
]);
