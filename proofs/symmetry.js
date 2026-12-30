
Proofs.add('specht','9b5a815bbb2b3c144828558a3858c325069e719d',{"specht":"paper/main.tex"},String.raw`
有限漸化式を接触空間の和に翻訳します。逆方向にはブロック制限から安価な漸化式を再構成し、有限近似でスペクトル全体に一様化します。
Recurrences give sums of osculating spaces. The reverse direction recovers cheap recurrences from block restrictions. A finite approximation then makes the estimates uniform over the spectrum.

1 275 消去式とジェット / Recurrences and jets
係数列を二変数斉次形式上の線形汎関数と見る。$G$ の倍数の零化空間を根ごとの評価と高階微分に分解し、交差基底の独立性を使う。
View the coefficient list as a functional on binary forms. Decompose the annihilator of multiples of $G$ into evaluations and derivatives at the roots and use independence of the intersection basis.
=\sum_{i=0}^{a}g_i c_{i+j}=0\qquad(0\le j\le D-a)
消去式は積写像 $H\mapsto GH$ の像で汎関数が消えるという条件である。従って商空間の双対に移り、各根の局所環の双対を取ればよい。重複度 $a$ の点では次数 $0$ から $a-1$ までの係数が残る。斉次化しておくので無限遠の根も失わない。
The functional vanishes on the image of multiplication $H\mapsto GH$. Dualize the quotient and split it into the duals of the local rings at the roots. A point of multiplicity $a$ contributes coefficients of orders zero through $a-1$. Working homogeneously retains the point at infinity.

2 936 有限逆定理 / Finite inverse theorem
調和ブロックへの制限から積の測定を得る。ある根で必要な位数が大きすぎれば、因子を順に置換することで仮定した上界に反する測定を作れる。
Restrictions to harmonic blocks give product measurements. If a required order at a root is too large, successive factor replacements produce a measurement exceeding the bound.
有限逆定理には、全中心で測定値がすでに小さい場合がある。この場合を先に分けないと、中央係数だけが非零の列にも短い漸化式を要求してしまう。残る場合だけ、高価な点で許す重複度を測定から逆算する。
There is a necessary alternative in the finite inverse theorem. Every center may already have cheap measurements. Demanding a short recurrence even then would fail on a list supported only at the middle coefficient. Only in the remaining case must one infer multiplicity bounds at expensive points.

3 1133 極限費用 / Limiting cost
小さいブロックの積を大きい調和模型に移し、次数と重複度の端数を評価する。短い初期部分も別に比較して割合が零の場合を含める。
Transfer products of small blocks into larger harmonic models and control rounding in the degree and order. Separate estimates for short prefixes cover vanishing relative length.

4:1,2,3 1404 スペクトル点ごとの最小化 / Minimization at one point
張る側では多項式個の項の和を最大値で抑える。逆向きは有限逆定理を適用し、根の重複度を極限プロファイルへ変換する。
For the upper bound replace a sum of polynomially many terms by its maximum on the exponential scale. Apply the inverse theorem and pass from root multiplicities to profiles for the reverse bound.
上界では一つの消去式の各根に必要なジェットを足し、指数尺度で最大費用を取る。下界で復元する消去式はスペクトル点に依存する。従って先に各点で最小化し、最後に上限を取る順序が必要になる。
For the upper bound sum the required jets of one annihilator. On the exponential scale the largest cost survives. The annihilator recovered for the lower bound depends on the spectral point. This dependence puts the minimum inside the supremum.

5:4 1568 スペクトル全体への移行 / Passing to the spectrum
有限個の配列の評価を片側から近似し、コンパクト性で有限個のスペクトル点に帰着する。漸近ランクに対する最大値の達成と一様なランク比較を合わせる。
Approximate evaluations of finitely many arrays from one side and use compactness to reduce to finitely many spectral points. Combine attainment for asymptotic rank with uniform rank comparison.

6:5 1840 打ち切り和 / Truncated sums
上昇階乗比の消去式に関する制限を用いて、安価なテイラー展開だけでは打ち切り位置の近くを覆えないことを示す。
Use constraints on annihilators of rising-factorial ratios to show that cheap Taylor expansions alone cannot cover the region near the cutoff.
`,{
  "1":["$G$ が係数列を消去することと、指定されたテイラー係数が $T$ を張ることは同値である。","A polynomial $G$ annihilates the list exactly when its prescribed jets span $T$.",[["annihilates_iff_spechtJets","https://github.com/ixixi/specht-rank-exponents/blob/9b5a815bbb2b3c144828558a3858c325069e719d/SpechtRankExponents/SpechtJets.lean#L60"]]],
  "2":["ブロック測定のスペクトル値の上界は許容される根と重複度をもつ消去式を強制する。","Upper bounds on spectral values of block measurements force an annihilator with controlled roots and multiplicities.",[["finite_inverse","https://github.com/ixixi/specht-rank-exponents/blob/9b5a815bbb2b3c144828558a3858c325069e719d/SpechtRankExponents/FiniteInverse.lean#L17"],["monomial_price","https://github.com/ixixi/specht-rank-exponents/blob/9b5a815bbb2b3c144828558a3858c325069e719d/SpechtRankExponents/BlockTest.lean#L21"]]],
  "3":["固定した点のテイラー係数の先頭部分には、境界密度を含めて極限費用が存在する。","Taylor prefixes at a fixed center have a limiting cost even at the endpoint density.",[["jet_profile","https://github.com/ixixi/specht-rank-exponents/blob/9b5a815bbb2b3c144828558a3858c325069e719d/SpechtRankExponents/LimitComplete.lean#L24"]]],
  "4":["固定した $\\phi$ の費用は漸化式の根ごとの最大費用を最小化して得られる。","At fixed $\\phi$ the cost is the minimum over recurrences of the largest root cost.",[["Sizes.fixed_variation","https://github.com/ixixi/specht-rank-exponents/blob/9b5a815bbb2b3c144828558a3858c325069e719d/SpechtRankExponents/FixedConclusions.lean#L18"]]],
  "5":["点ごとの最小値の上限が三種のランク指数を一様な $o(1)$ で与える。","The supremum of the pointwise minima gives all three rank exponents up to a uniform $o(1)$.",[["variational","https://github.com/ixixi/specht-rank-exponents/blob/9b5a815bbb2b3c144828558a3858c325069e719d/SpechtRankExponents/Variational.lean#L29"],["rank_variational","https://github.com/ixixi/specht-rank-exponents/blob/9b5a815bbb2b3c144828558a3858c325069e719d/SpechtRankExponents/Variational.lean#L45"],["border_variational","https://github.com/ixixi/specht-rank-exponents/blob/9b5a815bbb2b3c144828558a3858c325069e719d/SpechtRankExponents/Variational.lean#L53"]]],
  "6":["逆数係数の初期和は打ち切り位置までの最大指数を達成する。","Reciprocal-weighted prefixes attain the maximum exponent up to the cutoff.",[["Cut.rising_rank","https://github.com/ixixi/specht-rank-exponents/blob/9b5a815bbb2b3c144828558a3858c325069e719d/SpechtRankExponents/TruncProfile.lean#L58"],["Sizes.moving_rank","https://github.com/ixixi/specht-rank-exponents/blob/9b5a815bbb2b3c144828558a3858c325069e719d/SpechtRankExponents/TruncMoving.lean#L21"]]]
});
Proofs.highlight('specht',[
  ["6","打ち切った係数列での消去式","Annihilators of a truncated sequence","次数 $D$ の係数を $j\\le J$ で $1/(j+1)$、以降は零とします。次数 $k$ の非零二元形式 $G$ について、$G(1,x)$ の $0,1$ 以外の相異なる根の数を $r$ とします。$D-k\\ge2r+1$ なら消去式となる必要十分条件は、零での位数が $J$ を超えることです。","Take $c_j=1/(j+1)$ through $J$ and zero thereafter, up to degree $D$. For a nonzero binary form $G$ of degree $k$, let $r$ count distinct roots of $G(1,x)$ other than $0,1$. If $D-k\\ge2r+1$, annihilation is equivalent to vanishing to order greater than $J$ at zero."]
]);

Proofs.add('generator','6c4af235b90525c9192c1080edbb9b179cc03366',{"generator":"paper/main.tex"},String.raw`
出現条件から共有添字のグラフを作り、入力と共通生成の指数を別々に評価します。三脚では三角形の辺の重複度だけで最適化できます。
Pass from incidence constraints to graphs of shared indices. Price the input and its simultaneous generator separately, then optimize three edge multiplicities.

1 456 閉じた閾値での線形包 / The closed-threshold span
局所展開で現れる極大な共有指定を抽出し、その費用を入力で抑える。逆向きには許された指定を実現する入力を構成し、境界での等号も含める。
Extract maximal shared requests from the local expansion and bound their cost by the input. Realize the allowed requests in the reverse direction, retaining equality at the threshold.
閾値を満たすテンソル同士の和は閾値を超えてよい。生成元が覆うべきものはその線形包だからである。そこで型の係数を一つずつ取り出し、許される型の集合がちょうどどの基底ベクトルを残すかを判定する。
Two eligible tensors can sum to a tensor above the threshold. A common generating set must nevertheless span that sum. Extracting the type coefficients one at a time identifies exactly which basis vectors survive passage to the span.

2 646 全出現回数の同時復元 / Simultaneous recovery
上界では中心から各脚へ文字数を配り、下界では独立に選べる切片を取り出す。同じ星を両側に出すことで指数の差を消す。
Broadcast counts from the center to obtain the upper bound. For the reverse bound select independent slices, recovering the same star structure on the exponent scale.
文字数の選択ごとに補助脚に独立なラベルを置く。ラベルで縮約すれば各入力を復元でき、一つの分解が共通生成系を与える。逆向きには共通生成系の係数をラベルのベクトルとしてまとめ、同じ数の項で補助脚付きテンソルを復元する。
Give each content choice an independent label on an auxiliary leg. Contraction recovers the individual inputs, so one decomposition supplies common generators. Conversely collect the coefficients of each generator into a vector of labels to reconstruct the augmented tensor with the same number of terms.

3:1,2 1558 指数の上包絡線 / The exponent envelope
共有添字を参加する脚の集合ごとに分類する。固定予算で必要な型を有限化し、整数の基準値と三角形を含む型の改善分を比較する。
Group shared indices by participating legs. A fixed budget leaves finitely many relevant types. Compare the integer baseline to the gain from configurations containing a triangle.

4 1979 三辺の最適化 / Optimizing the three sides
辺の重複度を $x\ge y\ge z$ とする。三角形の価格から $x+y$ を引いた増分を $g$ とすれば、残りの予算は三脚共有の整数個に割り当てられる。
Order the edge multiplicities as $x\ge y\ge z$. Subtract $x+y$ from the triangle price to obtain the gain $g$. The remaining budget buys an integral number of three-way indices.
=g(x,y,z)=\frac{\max\{0,(x+y)z-xy\}^2}{4xyz}\quad(z>0)

5:3,4 1785 二重三角形 / The doubled triangle
最短辺が一重以下なら整数基準値を超えない。予算が $5$ 未満で全辺を二重以上にするには $(2,2,2)$ しかない。星を加えた上界には三角形へのグループ化で到達する。
A shortest side of at most one cannot improve the baseline. Below five, the only feasible triangle with all edges doubled or more is $(2,2,2)$. Grouping attains the upper bound after adding spokes.
=4+g(2,2,2)=9/2,\qquad 6+g(3,3,2)=49/8
`,{
  "1":["多項式閾値以下の入力が張る空間は許容された出現条件の線形包と一致する。","At polynomial thresholds the span of eligible inputs equals the span of admissible incidence tensors.",[["polynomial_span_eq","https://github.com/ixixi/common-generator-thresholds/blob/6c4af235b90525c9192c1080edbb9b179cc03366/CommonGeneratorThresholds/Span.lean#L149"],["polynomial_hull","https://github.com/ixixi/common-generator-thresholds/blob/6c4af235b90525c9192c1080edbb9b179cc03366/CommonGeneratorThresholds/Hull.lean#L156"]]],
  "2":["出現回数を同時に動かす費用は中心から各脚へ添字を配る星形の拡張で捉えられる。","Adding a star of shared indices accounts for simultaneous variation of the contents.",[["star_slices_upper","https://github.com/ixixi/common-generator-thresholds/blob/6c4af235b90525c9192c1080edbb9b179cc03366/CommonGeneratorThresholds/Upper.lean#L84"],["star_slices_lower","https://github.com/ixixi/common-generator-thresholds/blob/6c4af235b90525c9192c1080edbb9b179cc03366/CommonGeneratorThresholds/Lower.lean#L136"]]],
  "3":["指数は入力費用が予算内の型を星で拡張した費用の最大値である。","The exponent maximizes the augmented cost over types within the input budget.",[["simultaneous_rate","https://github.com/ixixi/common-generator-thresholds/blob/6c4af235b90525c9192c1080edbb9b179cc03366/CommonGeneratorThresholds/Compare.lean#L153"],["phi_envelope","https://github.com/ixixi/common-generator-thresholds/blob/6c4af235b90525c9192c1080edbb9b179cc03366/CommonGeneratorThresholds/VerifiedSpectrum.lean#L235"]]],
  "4":["三脚の指数は整数三つの有限最大値で決まり、跳びの位置も値も有理数になる。","On three legs a finite maximum over integer triples gives rational values and jump locations.",[["three_maximum","https://github.com/ixixi/common-generator-thresholds/blob/6c4af235b90525c9192c1080edbb9b179cc03366/CommonGeneratorThresholds/VerifiedSpectrum.lean#L259"],["three_thresholds","https://github.com/ixixi/common-generator-thresholds/blob/6c4af235b90525c9192c1080edbb9b179cc03366/CommonGeneratorThresholds/VerifiedThresholds.lean#L148"]]],
  "5":["三つの二文字アルファベットでは二重三角形が $s=9/2$ で初めて整数基準値を超える。","With three binary alphabets the doubled triangle first beats the integer baseline at $s=9/2$.",[["phase_binary","https://github.com/ixixi/common-generator-thresholds/blob/6c4af235b90525c9192c1080edbb9b179cc03366/CommonGeneratorThresholds/VerifiedSpectrum.lean#L300"]]]
});
Proofs.highlight('generator',[
  ["3","任意の固定した多項式閾値での費用","The common cost at every polynomial threshold","有限個の許容型 $H$ に共通の係数脚を付加した型を $H^+$ とします。全入力を生成する費用は、実際の幅 $N$ での付加後の通常ランクの最大値と定数倍の範囲で一致します。","For a fixed exponent $s$, augment each admissible incidence type $H$ by a common coefficient leg. The cost of spanning the entire sublevel set is within constant factors of the largest ordinary rank of these augmented tensors at width $N$.","M_N(N^s)\\asymp\\max_{H\\in\\mathcal H_s}R(G_{H^+}(N))"]
]);

Proofs.add('invariant','da7dbd3d8ccd418fb438140959ef6945a01b24f9',{"invariant":"paper/main.tex"},String.raw`
小さいランクから局所性を引き出し、共有添字を抽出して相対誤差を制御します。その後で閾値ごとの有理空間を一列に並べます。
Locality and shared-index extraction control the relative loss. Rational spaces for successive thresholds then fit into one ordered basis.

1 794 一様な絶対評価 / Uniform absolute control
ブロック座標で積の次数損失を抑え、増加率を有限格子に離散化する。有限個の型の誤差を同時に吸収して長さに関する一様評価を得る。
Control degree loss in products in block coordinates and discretize growth rates on a finite grid. Absorb the finitely many errors at one common length scale.

2 1374 出現条件への展開 / Expansion in incidence tensors
頻出文字を各脚の基準にする。局所性から少数の位置の条件で書き、位置を同時置換して指定の型ごとに和をまとめる。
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
各文字数型の指示関数を脚ごとに取り、その外積を作ると、台が互いに素な $L_N$ 個の不変な純テンソルになる。これが下界である。上界で有理数上の座標を固定するのは、体を拡大するたびに基底の順序を選び直す自由を排除するためである。
Tensor together the indicators of a content class on each leg. This gives $L_N$ invariant pure tensors with disjoint supports, proving necessity. Fixing rational coordinate forms in the upper bound prevents the order of the basis from depending on a later extension of scalars.
`,{
  "1":["固定文字集合なら $R(X)\\le 2^{o(N)}\\alpha_K(X)$ が不変入力全体で成立する。","For fixed alphabets, $R(X)\\le 2^{o(N)}\\alpha_K(X)$ holds uniformly on invariant inputs.",[["uniform","https://github.com/ixixi/invariant-tensor-rank/blob/da7dbd3d8ccd418fb438140959ef6945a01b24f9/InvariantTensorRank/Uniform.lean#L47"],["polynomial_expansion","https://github.com/ixixi/invariant-tensor-rank/blob/da7dbd3d8ccd418fb438140959ef6945a01b24f9/InvariantTensorRank/FiniteRates.lean#L122"]]],
  "2":["漸近ランクが $2^j$ 未満なら必要な文字指定の重複度は $O(j)$ に抑えられる。","Below asymptotic rank $2^j$ the multiplicities of letter requests are $O(j)$.",[["locality","https://github.com/ixixi/invariant-tensor-rank/blob/da7dbd3d8ccd418fb438140959ef6945a01b24f9/InvariantTensorRank/Locality.lean#L99"],["expansion","https://github.com/ixixi/invariant-tensor-rank/blob/da7dbd3d8ccd418fb438140959ef6945a01b24f9/InvariantTensorRank/Multiplicity.lean#L89"]]],
  "3":["極大な指定型の共有添字テンソルが符号付き局所和から復元できる。","Signed local sums recover the shared-index tensor of a maximal request type.",[["unlabelled_lower","https://github.com/ixixi/invariant-tensor-rank/blob/da7dbd3d8ccd418fb438140959ef6945a01b24f9/InvariantTensorRank/Unlabelled.lean#L183"]]],
  "4":["出現回数を固定すると $R_K(X)\\le\\alpha_K(X)^{1+o(1)}$ となる。","At fixed contents, $R_K(X)\\le\\alpha_K(X)^{1+o(1)}$.",[["relative","https://github.com/ixixi/invariant-tensor-rank/blob/da7dbd3d8ccd418fb438140959ef6945a01b24f9/InvariantTensorRank/Relative.lean#L16"],["relative_via_profile","https://github.com/ixixi/invariant-tensor-rank/blob/da7dbd3d8ccd418fb438140959ef6945a01b24f9/InvariantTensorRank/ProfileRelative.lean#L32"]]],
  "5":["一つの有理ランク一基底が全標数零体で同じ接頭部分の評価を満たす。","One rational rank-one basis satisfies the prefix bound over all characteristic-zero fields.",[["ordered_content","https://github.com/ixixi/invariant-tensor-rank/blob/da7dbd3d8ccd418fb438140959ef6945a01b24f9/InvariantTensorRank/Ordered.lean#L78"],["prefix_coordinates","https://github.com/ixixi/invariant-tensor-rank/blob/da7dbd3d8ccd418fb438140959ef6945a01b24f9/InvariantTensorRank/Coordinates.lean#L16"]]]
});
Proofs.highlight('invariant',[
  ["5","文字数を固定しない場合の最適な係数","The sharp overhead for unrestricted words","各脚の文字数を自由にすると、接頭部分の長さの上界に係数 $L_N$ が付きます。漸近ランクが1以下の入力だけでも、同時に張るには少なくともこの個数が必要です。","For unrestricted words the prefix bound acquires a factor $L_N$. Even just the inputs of asymptotic rank at most one require at least this many simultaneous generators.","L_N=\\prod_i\\binom{N+d_i-1}{N}"],
  ["1","体に一様なランク比較","A rank comparison uniform over fields","アルファベットを固定すると、任意の $\\epsilon>0$ に対して十分大きい $N$ で、標数零の全ての体と全ての置換不変入力に同じ比較が成立します。","Fix the alphabets and $\\epsilon>0$. For sufficiently large $N$ the same inequality holds for every characteristic-zero field and every invariant input.","R_K(X)\\le 2^{\\epsilon N}\\alpha_K(X)"]
]);

Proofs.add('flags','9ba80dc70100aa580b4528f15f623ac992f1f717',{"flags":"paper/main.tex"},String.raw`
上界は軌道の大きさから出ます。下界では最後の座標を分離した上で、残った点から次元に相当する対角成分を回収します。
Orbit size controls the upper bound. For the lower bound isolate the last coordinate and recover a large diagonal from the remaining points.

1 188 軌道による上界 / Orbit upper bound
各交差型の和を対称な積の軌道で張る。最後に必要となる集合のサイズで軌道を数え、二項係数の比を評価する。
Span the intersection sums with orbits of symmetric products. Count the orbit at the required support size and bound the resulting binomial ratio.

2 380 最後の交差型の抽出 / Isolating the last pattern
各脚に次数 $2J$ の能動部分を設ける。対ごとの条件を同時に満たすためには最上位の型が必要であり、残る共有添字を一つのスペクトル点で評価する。
Allocate degree $2J$ on each leg. The pair conditions can hold simultaneously only in the top pattern. Evaluate the surviving shared indices at a single spectral point.
最終添字を固定する目的は、下位の係数がどれほど大きくても相殺に関与できない制限を作ることにある。各対に $J$ 個の交わりを強制する局所条件を同時に課す。下位の項では少なくとも一対で条件が不足する。
The last index specifies a restriction in which smaller coefficients cannot participate in cancellation, regardless of size. Impose the local conditions requiring $J$ common positions for each pair simultaneously. Every lower term then fails at least one pair constraint.

3 654 対角部分の確保 / Retaining a large diagonal
使わない位置から調和条件を満たす座標を選び、対角テンソルへ退化させる。多項式因子の損失すら避けることで、小さい $J$ でも比較が有効になる。
Choose harmonic coordinates on unused positions and degenerate to a diagonal. Avoiding even a polynomial loss matters when $J$ is small.
残余部分に多項式因子の損を許すと、対数で $O(\log N)$ が引かれる。$J$ が小さく $t$ が $N$ に比例する列では、これだけで本来検出したい増分が消える。このため残余対角の大きさを定数倍で保つ。
A polynomial loss on the residual block would subtract $O(\log N)$ on the log scale. With small $J$ and $t$ proportional to $N$ that alone can erase the entire gain being measured. The constant fraction in the residual diagonal is essential.

4:1,2,3 870 一様な比較 / Uniform comparison
能動部分の利得と残りの次元の損失を対数で比較する。共通のスペクトル点で積を評価してからランク間の不等式を用い、有限個の小さい場合を定数に吸収する。
Compare the active gain with the residual dimension loss on a log scale. Evaluate products at one spectral point, use the rank inequalities and absorb small sizes in the constant.
=\frac{5}{72}J\log_2(N/t)-C\le\log_2(R(T)/d)

5:2,3 945 境界密度での指数 / Endpoint exponents
最初の層では次元と軌道が指数的に一致する。最後の層は均衡分割の評価を組み合わせ、下界の損失を $O(\sqrt{N\log N})$ に抑える。
Dimension and orbit agree exponentially on the first layer. For the last layer the balanced partition estimate reduces the logarithmic deficit to $O(\sqrt{N\log N})$.
`,{
  "1":["対称ランクは $2d(N/t)^J$ 以下である。","Symmetric rank is at most $2d(N/t)^J$.",[["rank_bounds","https://github.com/ixixi/specht-rank-separation/blob/9ba80dc70100aa580b4528f15f623ac992f1f717/SpechtRankSeparation/Rank.lean#L120"],["orbit_spanning","https://github.com/ixixi/specht-rank-separation/blob/9ba80dc70100aa580b4528f15f623ac992f1f717/SpechtRankSeparation/RankOrbit.lean#L201"]]],
  "2":["局所制限で $j<J$ の項を同時に消し、各対に $J$ 個の点をもつ成分を残せる。","Local restrictions kill the terms with $j<J$ while retaining a component with $J$ points per pair.",[["isolated","https://github.com/ixixi/specht-rank-separation/blob/9ba80dc70100aa580b4528f15f623ac992f1f717/SpechtRankSeparation/StrongStandalone.lean#L18"],["credit","https://github.com/ixixi/specht-rank-separation/blob/9ba80dc70100aa580b4528f15f623ac992f1f717/SpechtRankSeparation/SpectralCredit.lean#L96"]]],
  "3":["余った点の対角成分は必要な二項係数の定数割合を保つ。","The residual diagonal retains a constant fraction of the required binomial scale.",[["extend_minor","https://github.com/ixixi/specht-rank-separation/blob/9ba80dc70100aa580b4528f15f623ac992f1f717/SpechtRankSeparation/OutsideMinor.lean#L40"]]],
  "4":["三つのランク比の対数は同じ $L$ の上下の一次式で挟まれる。","The logarithms of all three rank ratios lie between affine bounds in the same $L$.",[["separation","https://github.com/ixixi/specht-rank-separation/blob/9ba80dc70100aa580b4528f15f623ac992f1f717/SpechtRankSeparation/Paper.lean#L23"],["ratio_scales","https://github.com/ixixi/specht-rank-separation/blob/9ba80dc70100aa580b4528f15f623ac992f1f717/SpechtRankSeparation/Paper.lean#L67"]]],
  "5":["$N=6J,\\ t=2J$ では最初の層の指数は $h_2(1/3)$、最後は $1$ となる。","For $N=6J$ and $t=2J$ the first exponent is $h_2(1/3)$ and the last is one.",[["first_exponent","https://github.com/ixixi/specht-rank-separation/blob/9ba80dc70100aa580b4528f15f623ac992f1f717/SpechtRankSeparation/Sharp.lean#L85"],["sharp","https://github.com/ixixi/specht-rank-separation/blob/9ba80dc70100aa580b4528f15f623ac992f1f717/SpechtRankSeparation/Paper.lean#L102"]]]
});
Proofs.highlight('flags',[
  ["5","同じ加群上で指数が両端に分かれる","Distinct endpoint exponents on the same module","平衡分割に関する追加評価の下で $N=6J,\\ t=2J$ とします。$F_0$ のランク指数は二進エントロピー $h_2(1/3)$ ですが、最終係数 $c_J$ が非零なら指数は1です。通常・対称・漸近ランクに共通します。","Assume the additional balanced-partition estimate and set $N=6J$, $t=2J$. The exponent for $F_0$ is the binary entropy $h_2(1/3)$. Every form with $c_J\\ne0$ has exponent one, for ordinary, symmetric and asymptotic rank alike."]
]);

Proofs.add('osculating','d2609a03e5bcebbd7f4c7a541e76a4558529aaf7',{"osculating":"paper/main.tex"},String.raw`
合同精度を交差条件に還元し、双対側で分割の幅から補間次数を読むと、剪断に沿う次数の不足が境界を決めます。
The intersection criterion converts congruence precision into interpolation. Partition width controls the dual system, whose degree along shears determines the cutoff.

1 255 線形包との交差 / Intersection criterion
行フルランクの点と線形包の外の点を仮定する。交差が低ランクなら有理射影の分母で損失を抑える。逆に高ランク点が残れば、そこへの摂動で線形テストだけを高い精度で満たせる。
Assume a full-row-rank point and a point outside the span. Rational projection bounds the loss by fixed denominators in the low-rank case. A perturbation near a higher-rank intersection makes the linear precision grow without corresponding low-rank precision.
$W\cap L_T$ の補空間への射影 $P$ を、$L_T$ を消すよう周囲へ延長する。分母を一度だけ払えば $DP$ の各成分は整数係数の検査式になる。$Y-PY$ は交わりに属するので、交差条件がここで初めてランクを保証する。
Extend a projection $P$ onto a complement of $W\cap L_T$ so that it kills $L_T$. Clearing denominators once makes every entry of $DP$ an integral test. It is exactly the intersection hypothesis that bounds the rank of the remainder $Y-PY$.

2 415 双対多項式系 / Dual polynomial system
Schur分解でランク制約が許すブロックを除く。残る係数をべき写像で引き戻し、その評価写像の余核と交差を双対にする。
Remove the blocks allowed by the rank bound using the Schur decomposition. Pull the remaining coefficients back along the power map and dualize the evaluation cokernel.

3:2 1360 幅からの補間 / Interpolation from width
旗小行列式の積を使い、幅を保ちながら必要な局所係数を作る。フック長公式で分割の次元を比較し、複数中心での補間に必要な形を確保する。
Use products of flag minors to realize local coefficients while preserving width. Hook-length comparisons supply the partitions needed for interpolation across centers.

4 1563 剪断の次数障害 / Degree obstruction on a shear
階数一の方向では各小行列式が一次以下で、正方部分の行列式は一定である。寄与する列だけを数えると幅が残り、長さ $K+2$ の独立指定が不可能になる。
Each minor is at most linear along the rank-one direction and the determinant of the shear is constant. Counting contributing columns leaves the width, too small for $K+2$ independent conditions.
=Z(z)=(I+zR)Z_0,\quad R^2=0,\quad\operatorname{rank}R=1
$I+uR$ に制限すると、$R$ のランクが1なので、小行列式で摂動を二列以上から選ぶ項は全て消える。積では有効な列の個数が次数を制限する。従って次数 $K$ 以下の一変数多項式に $K+2$ 個の独立な条件を課すことはできない。
On $I+uR$ every term of a minor choosing the perturbation in two columns vanishes by rank one. In a product the number of effective factors bounds the degree. Polynomials of degree at most $K$ in one variable cannot carry $K+2$ independent conditions.

5:1,3,4 1563 最初の例外配置 / First exceptional configurations
隣接する分割から得たテストを加え、幅だけで分離できない場合の方向を制約する。射影的に異なる中心を同じ剪断上に置く条件が残り、交差判定に戻せる。
Additional tests from neighboring partitions constrain the remaining directions beyond the width bound. Their exceptional centers lie on a common shear, allowing the intersection criterion to be applied.
`,{
  "1":["適切な有理部分空間 $W$ で損失が有界であることは $W\\cap L_T$ の全行列のランクが $T$ 以下であることと同値である。","On an admissible rational space $W$, bounded loss is equivalent to rank at most $T$ throughout $W\\cap L_T$.",[["criterion","https://github.com/ixixi/osculating-space-congruences/blob/d2609a03e5bcebbd7f4c7a541e76a4558529aaf7/OsculatingCongruences/RepresentationDescent.lean#L128"]]],
  "2":["交差の消滅は高次元Specht成分の多項式によるジェット分離に帰着する。","Trivial intersection reduces to jet separation by polynomials in the high Specht components.",[["high_iff","https://github.com/ixixi/osculating-space-congruences/blob/d2609a03e5bcebbd7f4c7a541e76a4558529aaf7/OsculatingCongruences/SchurExpansion.lean#L54"],["intersection","https://github.com/ixixi/osculating-space-congruences/blob/d2609a03e5bcebbd7f4c7a541e76a4558529aaf7/OsculatingCongruences/MultiJet.lean#L78"]]],
  "3":["許された指数範囲で十分大きな $N$ なら総長 $K+1$ までジェットを分離できる。","For large $N$ in the admissible exponential range the tests separate jets through total length $K+1$.",[["uniform","https://github.com/ixixi/osculating-space-congruences/blob/d2609a03e5bcebbd7f4c7a541e76a4558529aaf7/OsculatingCongruences/SchurConclusion.lean#L45"],["high_onto","https://github.com/ixixi/osculating-space-congruences/blob/d2609a03e5bcebbd7f4c7a541e76a4558529aaf7/OsculatingCongruences/MultiDual.lean#L132"]]],
  "4":["剪断直線では許された小行列式の積の次数が $K$ 以下に落ちる。","Along a shear the allowed products of minors have degree at most $K$.",[["obstruction","https://github.com/ixixi/osculating-space-congruences/blob/d2609a03e5bcebbd7f4c7a541e76a4558529aaf7/OsculatingCongruences/SchurConclusion.lean#L25"],["adjacent","https://github.com/ixixi/osculating-space-congruences/blob/d2609a03e5bcebbd7f4c7a541e76a4558529aaf7/OsculatingCongruences/SchurConclusion.lean#L64"]]],
  "5":["内点の指数領域では、複数中心の最初の分離失敗を剪断直線が尽くす。","In the interior exponential regime shear lines exhaust the first multicenter failures.",[["varying","https://github.com/ixixi/osculating-space-congruences/blob/d2609a03e5bcebbd7f4c7a541e76a4558529aaf7/OsculatingCongruences/SchurConclusion.lean#L84"]]]
});
Proofs.highlight('osculating',[
  ["1","有界な損失の交差判定","A precise test for bounded loss","有理部分空間 $W$ が行フルランクの点と $L_T$ の外の点を含むとします。低ランク行列の線形包 $L_T$ を使う検査で損失が有界となる必要十分条件は、$W\\cap L_T$ の全行列のランクが $T$ 以下であることです。","Suppose the rational space $W$ contains a full-row-rank point and a point outside the span $L_T$ of low-rank matrices. The linear tests have bounded loss exactly when every matrix in $W\\cap L_T$ has rank at most $T$."]
]);
