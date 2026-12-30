// Each note separates the scope of the Lean statements from imported results
// and from the contribution described in the manuscript. [Japanese, English].
// Sources are relative to the paper's own GitHub project unless given as a URL.
const methods={
tt:{
 source:'README.md#guide-to-the-formal-statements',
 formal:['固定した目標幅での判定、幅4以下での順序と最小ボンドの構成、幅5以上のNP完全性を形式化しています。入力の符号化、実行時間、入力を制限した場合の帰着も証明の対象です。','The development covers the decision problem at fixed width, construction of an order and a train with minimal bonds through width four, and NP-completeness from five onward. It includes the input encoding, running-time proofs and a reduction for the restricted inputs.'],
 external:['計算量はCSLibの多テープ機械で定義します。有理数体には指定の二進符号を使い、固定有限体では係数の符号と読み取り器を与えます。NP完全性の証明には $\\mathrm P\\ne\\mathrm{NP}$ を仮定しません。','The machine model comes from CSLib. The rational case uses the specified binary code. Each fixed finite field comes with a coefficient code and reader. The NP-completeness proof is independent of whether $\\mathrm P=\\mathrm{NP}$.'],
 novelty:['順序を指定したときのランク計算から、すべての順序にわたる存在判定へ進み、幅4と5の間に境界を特定しました。二値の軸だけで内部状態を6から5に減らす場合にも困難さが残ります。','The paper locates the transition between widths four and five when the order itself must be found. Hardness persists for binary axes even when the question is whether six internal states can be reduced to five.']
},
circuits:{
 source:'FORMALIZATION.md',
 formal:['木上の二段階回路の実現条件、最適値、命令ライブラリと手順の同時最適化を扱います。表の項目数と候補数には上界があります。ポインタの物理的な記憶量や実装の実行時間は証明の範囲外です。','The proofs cover two-stage feasibility and optimality on trees, joint optimization of a library and its programs, and bounds on table entries and candidates. Physical storage of backpointers and elapsed time for an implementation fall outside these statements.'],
 external:['木状の台などの条件は対象とする行列の制約です。別に、第8節で将来の課題に対する保証を導く際には、課題を独立同分布と仮定します。記録された15行列からその仮定は導けません。','The tree condition restricts the supports in the circuit theorem. The generalization analysis in Section 8 separately assumes independent, identically distributed tasks. The fifteen recorded matrices cannot establish that assumption.'],
 novelty:['中間値の構築費用と再利用の費用を同じ最適化に入れ、命令の選択に応じて手順そのものを変更できるようにしました。固定した手順への命令追加との違いが現れます。','The optimization charges both construction and reuse. Programs can change when the shared instruction set changes, which captures savings missed by selecting instructions for a fixed stream.']
},
tests:{
 source:'README.md#verification',hex:'2612.08203',
 formal:['検査族が十分であるための必要十分条件、検査数の対数上下界、64軸と65軸の境界を形式化しています。64軸の上界は、15個の分割を明示した有限構成を含みます。','Lean covers the criterion for a test family to suffice, logarithmic upper and lower bounds, and the boundary between 64 and 65 axes. An explicit family of fifteen cuts supplies the upper bound for 64.'],
 external:['体は任意で各軸の次元は2以上です。有限部分はLeanカーネルで計算し、探索プログラムや外部ソルバーの報告を前提にしません。','The field is arbitrary and every axis has dimension at least two. The Lean kernel evaluates the finite checks without relying on a search program or an external solver certificate.'],
 novelty:['ある検査族を通過したテンソルが全分割でランク2以下になる条件を軸の分離規則に帰着し、どの検査族にも通用する下界と具体的な最小例を得ました。','A separation rule on axes characterizes which lists of cuts force the rank-two condition on every cut. This yields lower bounds for every test family as well as exact finite optima.']
},
gaps:{
 source:'README.md#verification',hex:'2612.08196v2',
 formal:['全行列化のランクが2以下という条件の下で、通常ランクの候補を有効な軸の数ごとに分類します。ランクが連続する条件と、最初の空白が現れる $d=q+2$ の場合を含みます。','The proofs classify ordinary ranks by the number of active axes when all flattenings have rank at most two. They include the interval criterion and the first gap at $d=q+2$.'],
 external:['分割の検査と二次拡大の乗算については、関連する二つの研究のLeanモジュールを同梱しています。乗算ランクの比較は二次体拡大に対するものです。','The project includes Lean modules from the companion papers on cut tests and multiplication in extensions. The comparison with scalar multiplication rank uses a quadratic field extension.'],
 novelty:['各行列のランクには同じ上限を課しても、通常のテンソルランクには有限体の大きさに応じて欠ける値が生じます。どの軸数で最初の空白が開くかを特定しました。','The result locates the first missing ordinary ranks as a function of field size. This separates the finite-field spectrum from what the uniform matrix-rank bound alone might suggest.']
},
fields:{
 source:'FORMALIZATION.md',hex:'2612.08207',
 formal:['多重線形乗算の線形下限の等号条件と最短公式の分類、有限体上の再帰下界と倍増を扱います。対応表では本文と補遺の各命題からLeanの宣言をたどれます。','The library proves the equality criterion for the linear lower bound, the classification of shortest formulas, and the finite-field recurrence and doubling results. The proof index maps numbered results in the paper and supplements to declarations.'],
 external:['有限次の体拡大と入力数 $n\\ge2$ が設定です。単拡大であることと基礎体の元数の条件は、等号成立からも導かれます。有限体に特有な再帰と区別しています。','The equality theorem starts with a finite-degree field extension and $n\\ge2$ inputs. Simplicity and the required size of the base field are also deduced from equality. The recurrence has the additional finite-field setting.'],
 novelty:['下限を達成できる拡大を特徴づけた上で、出力ベクトルの逆数から射影直線を復元し、項の入れ替えとスカラー倍を除いた最短公式をパラメータ化します。','Beyond deciding attainability, the proof recovers a projective line from reciprocal outputs and parametrizes the shortest formulas up to term permutations and compatible rescalings.']
},
paths:{
 source:'FORMALIZATION.md#cuts',
 formal:['経路展開による通常ランクと境界ランクの上界を証明しています。二値の軸で複素境界ランクが二次以上になる例の構成は、証明索引のL06にある別の下界です。','The path expansion bounds ordinary and border ranks. The quadratic lower bound for complex border rank on binary sites is a separate construction, indexed as L06 in the proof guide.'],
 external:['展開は全分割についての行列ランク上限から直接導きます。Calaの既存の上界との数値比較には引用先の式を使いますが、展開の証明はその式に依存しません。','The expansion is derived directly from the cut-rank hypothesis. The numerical comparison uses Cala’s published expression. The proof of the path bound is independent of that expression.'],
 novelty:['低ランクの分割を経路に沿って展開することで上界を改善する範囲を見つけました。逆方向では各軸が二値でも、一般の上界に少なくとも二次の増大が必要だと示します。','The expansion improves the earlier bound in a range of cut ranks. In the other direction, even binary sites force at least quadratic growth in any uniform upper bound.']
},
minima:{
 source:'FORMALIZATION.md#L7',
 formal:['異なる実数位置での数値的な復元、指定した非負有理数位置での鋭さ、標本数の閾値を証明します。テンソル評価の下界と、量子汎関数の条件を明示した達成定理は別の宣言です。','The numerical recovery theorem, sharpness at prescribed nonnegative rational positions, and the sample threshold have Lean proofs. Separate declarations give a tensor lower bound and attainment under explicit quantum-functional hypotheses.'],
 external:['復元の数値的部分は独立です。内部の標本値をテンソルの最小値と同一視する際は、Christandl・Vrana・Zuiddamによる量子汎関数の存在と性質を仮定します。式 (5) にはスペクトルの法則とガウス評価式も必要です。','Numerical recovery is independent. Identifying interior samples with tensor minima uses existence and properties of singleton quantum functionals from Christandl, Vrana and Zuiddam. Equation (5) also takes spectral laws and the calibrated Gaussian formula as inputs.'],
 novelty:['最小値の曲線全体が分かる場合から、有限個の値しか観測できない場合へ進みました。正の主ブロックが高々 $k$ 個なら任意の異なる $2k$ 点で十分であり、固定した有理数位置には鋭い下界もあります。','The recovery problem is reduced from an entire curve to finitely many samples. Any $2k$ distinct positions suffice for at most $k$ positive principal blocks, with a matching obstruction for prescribed rational positions.']
},
digits:{
 source:'FORMALIZATION.md#L214',
 formal:['4桁での構成、共有添字との同値性、触媒の有無に応じた多重度の上界を形式化しています。固定した方向の線上でのスケジューリングは別の定理群です。','The development covers the four-digit construction, the shared-index equivalence, and multiplicity bounds with and without a returned catalyst. Separate theorems address scheduling with fixed directions.'],
 external:['射影直線上の同値でない二つの4点配置を扱います。桁ごとの写像と触媒上の写像は分離します。4桁・1コピー・触媒なしで等号を実現できるかは未解決です。','The configurations are inequivalent four-point sets on a projective line. Digit maps act separately from the catalyst map. Equality with four digits, one copy and no catalyst remains open.'],
 novelty:['4桁では共有次元が2以上なら損失なしに変換できます。5桁以上では、触媒を借りて元通り返す操作を許しても、出力と入力の比が $63/64$ 以下になります。','The paper separates lossless conversion at four digits with shared dimension at least two from a uniform rate bound of $63/64$ at five or more digits, even with a returned catalyst.']
},
error:{
 source:'FORMALIZATION.md#error',
 formal:['実積の個数ごとの最良二乗誤差の下限と、有限和での達成条件を証明しています。閉包内の最適点の記述と、実際の和で最小値を取れるかを区別します。','The proofs give the infimum of squared error at each real term count and an attainment criterion. They distinguish minimizers in the closure from minimizers representable by an actual sum.'],
 external:['零でない実二元調和テンソルとフロベニウスノルムを使います。各積の因子は軸ごとに異なってよく、対称な近似が最適だとは仮定しません。','The target is a nonzero real binary harmonic tensor, with Frobenius error. Factors may differ from slot to slot. No optimality assumption for symmetric approximants is used.'],
 novelty:['厳密なランクと1項近似に関する既知の結果から、全項数での誤差曲線へ進みました。二項分布の上側確率が現れ、中間の項数ではその値に到達できないことも分かります。','The result extends exact-rank and one-term analyses to the entire error curve. A binomial tail gives the sharp value, and the intermediate ranks exhibit nonattainment.']
},
nodes:{
 source:'FORMALIZATION.md#nodes',
 formal:['根の二乗和を固定した極値定理と等号の場合の剛性を扱います。導関数の絶対値の下限を1に固定する別の正規化から、スケール変換で元の問題に戻します。','Lean covers the extremal value and rigidity at equality. The proof also treats the normalization in which the derivatives have magnitude at least one and rescales it to the problem with fixed sum of squares.'],
 external:['最高次係数が1で、すべての根が実数という条件の下での定理です。根の対称性や単純性は結論です。複素平面に描いた等高線は証明の仮定には入りません。','The hypotheses specify a monic polynomial with real roots. Symmetry and simplicity of the optimizing roots are conclusions. The complex-plane contours in the visualization play no role in the proof.'],
 novelty:['最大値と、それを与える唯一の多項式を決定します。奇数次のチェビシェフ極値点に対し、偶数次では反転で対応するヤコビ多項式と一つの積分条件が現れます。','The paper determines the optimum and the unique extremizing polynomial. The Chebyshev extrema in odd degree give way to a reflected pair of Jacobi polynomials and an integral condition in even degree.']
},
symmetry:{
 source:'FORMALIZATION.md#symmetry',
 formal:['2項での係数上限ごとの最適解と、多項で上限が十分大きい場合の整列を扱います。リンク先は $d\\ge 2k-1$ で最適テンソルの分解が本質的に一意であることを示す宣言です。','The proof index covers two terms at every cap and alignment for sufficiently large caps with more terms. The linked declaration establishes essential uniqueness of the decomposition of an optimum for $d\\ge 2k-1$.'],
 external:['実二元調和テンソル、単位長の因子、各係数の絶対値の上限を指定します。多項の場合の「十分大きい」は階数と項数を固定した上での条件です。','The theorem specifies a real binary harmonic target, unit factors and an individual bound on each coefficient. In the many-term result, sufficiently large means at fixed order and term count.'],
 novelty:['対称な最適解の存在、最適なテンソル全体の分類、一つのテンソルの分解の一意性という三つの性質を分け、どの段階で $d=2k-1$ が境界になるかを決定します。','The paper separates existence of a symmetric optimum, classification of the optimal tensors, and uniqueness of a decomposition of a given optimum. It locates the threshold $d=2k-1$ for the last property.']
},
breaking:{
 source:'FORMALIZATION.md#breaking',
 formal:['対称冪に制限したときの最小二乗誤差の差と、一般の最適和がすべて非対称であることを別々に証明します。前者は同じファイルの gap_three_break に対応します。','Two statements distinguish the gap in minimum squared errors from asymmetry of every optimal output. The former appears as gap_three_break in the same file.'],
 external:['明示した差の評価は $d\\ge18$、$0<A\\le13/10$、各係数の絶対値が $A|c|$ 以下の場合です。数値的な最小化の結果や、対称性が回復する境界の予想値は使いません。','The explicit gap holds for $d\\ge18$ and $0<A\\le13/10$ with coefficient magnitudes bounded by $A|c|$. The result requires neither a numerical optimizer nor a conjectured threshold for the return of symmetry.'],
 novelty:['2項では対称な最適和が存在する一方、3項では対称性を課すことで正の損失が生じる範囲があります。損失の下界に加えて、出力テンソル自体が対称になり得ないことまで示しました。','In contrast to the two-term case, three terms have a regime with a strictly positive cost for symmetry. Even the output tensor of any optimum must break symmetry, a stronger conclusion than a penalty for using symmetric terms.']
},
joint:{
 source:'FORMALIZATION.md',hex:'2612.09302',
 formal:['各分割に異なる近似を許す仮定から、一つの共通テンソルへの距離を評価します。実数体と複素数体について、本文の12命題と補遺の5命題にLeanの証明が対応しています。','The distance theorem starts with separate witnesses for the cuts and produces a single nearby tensor. The index lists Lean proofs for the twelve numbered results in the paper and five in the supplement, including the real and complex cases.'],
 external:['単位テンソルとフロベニウス距離を使い、ランク上限を固定します。Calaによる平均二乗誤差の評価は先行結果との比較で、主定理の仮定ではありません。','The metric theorem uses a unit tensor, Frobenius distance and a fixed rank cap. Cala’s result on root mean square cut error is a point of comparison and is independent of the proof here.'],
 novelty:['複素数上の平均二乗誤差に関する定性的な安定性と比較すると、ここでは実数・複素数の両方で最大誤差のべきによる評価を与えます。その代わり軸数 $d$ に依存する $\\sqrt d$ が付きます。','Relative to qualitative stability for root mean square cut error over the complex field, this theorem gives a power of the maximum error over both fields. The estimate incurs a factor of $\\sqrt d$ in the number of axes.']
},
cycles:{
 source:'FORMALIZATION.md#L92',
 formal:['比較用の宣言は誘導路と閉路の構成、互いに素な集合を結ぶグラフでの評価、辺クリーク被覆の第2項までを含みます。フィルタリングの解析は、より広い証明ライブラリのB6とT6で扱います。','The comparison file covers induced paths and cycles, disjointness bounds and the second term for edge clique covers. The larger proof library also treats filtering, including the B6 and T6 results in the guide.'],
 external:['組合せ論の評価は素数に関する仮定を使いません。フィルタリングでは観測者が独立の私的乱数を使います。別の素数上の比較に現れる追加仮定は閉路の評価とは独立です。','The combinatorial bounds require no assumptions about primes. The filtering model gives the observers independent private randomness. Extra hypotheses in the separate comparisons over primes do not enter the cycle estimates.'],
 novelty:['ブール格子の隣接する2層で、片方の層の一定割合を通る誘導閉路を構成しました。道と閉路の補グラフの辺クリーク被覆では、第2項の係数の上界を既知の下界 $1/2$ に一致させました。','The construction visits a positive fraction of one of two adjacent Boolean levels in an induced cycle. For edge clique covers of path and cycle complements, the upper bound matches the known lower coefficient $1/2$ in the second term.']
},
arrays:{
 source:'README.md#comparing-statements-and-proofs',hex:'2612.08204v1',
 formal:['置換のグラフの和集合の上界と下界の関係、等号の両端、有限体テンソル族の最大化と安定性を扱います。リンク先は空でない置換族の占有数の不等式です。','The proofs cover occupancy inequalities and their endpoints, then tensor-family maxima and stability over finite fields. The linked statement is the graph-union bound for a nonempty family of permutations.'],
 external:['異なる二つの置換の一致は高々2か所とします。テンソルへの応用では非単純な点が指定された一つの行列ブロックに入るという制約があります。外部での全列挙やソルバーに依存しません。','Distinct permutations may agree at most twice. In the tensor application all nonsimple points must lie in a prescribed matrix block. The proofs use no external enumeration or solver certificates.'],
 novelty:['置換を何個選べるかを、それらが占めるマスの総数と結びつけます。極値を達成する族に加え、どの最大族にも含まれない場合の大きさも制御できます。','The paper relates the number of permutations to the cells occupied by their graphs. This controls both the extremizers and the sizes of families that lie in no maximizing family in the tensor application.']
},
signs:{
 source:'README.md#lean-verification',hex:'2612.08202v1',
 formal:['調和ブロックを消去する条件、差分次数2での二つの最小ランクの比較、高階の具体的な境界を形式化しています。次数4・長さ8については、対称性を外したときの上界を証明します。','The formalization covers harmonic-block elimination, the two rank thresholds at order two and higher-order examples. At order four and length eight it proves an upper bound for unrestricted lifts.'],
 external:['符号行列の極値差分条件、4を法とする合同、有理数体上のランクという設定です。長さ8の制約なしの最小値を正確に知る必要はありません。','The threshold results use the extremal difference condition on sign matrices, congruence modulo four and rank over the rationals. The separation at length eight does not require the exact unrestricted optimum.'],
 novelty:['入力の置換対称性を整数リフトにも要求する費用を数値化しました。次数2では長さが偶数のときにのみ節約が生じ、次数4では長さ8ですでに差が付きます。','The paper quantifies the cost of preserving the input symmetry in an integer lift. At order two only even lengths permit a saving, and at order four a gap already appears at length eight.']
},
degree:{
 source:'README.md#L68',hex:'2612.08199v1',
 formal:['整数点での値の上限に応じた次数の評価、固定したべきでの空白、その両側の実現例、有限差分方程式が周期性を強制するための同値条件を含みます。','The formal statements cover a height-dependent degree bound, the gap at a fixed growth exponent, examples on both sides and both directions of the periodicity test for finite differences.'],
 external:['標本点は $0,\\ldots,N$、値は整数、次数は高々 $N$ です。漸近評価では増大率とその定数を固定します。ライブラリの監査が報告するのは標準的な基礎公理のみです。','The samples at $0,\\ldots,N$ are integral and the degree is at most $N$. The growth exponent and multiplier are fixed in the asymptotic claim. The library audit reports only standard foundational axioms.'],
 novelty:['値が二種類という既存の設定から、標本の絶対値が $N$ の固定べき程度まで増える場合に対象を広げ、実現しない中間次数の範囲と周期性の閾値を求めました。','The result moves beyond two-valued polynomials to samples whose magnitudes can grow as a fixed power of $N$. The excluded range of intermediate degrees yields a sharp periodicity criterion.']
},
floors:{
 source:'supplement/FORMALIZATION.md#scope-and-trust',hex:'2611.01039v1',registry:'PALOMAR-2026-11-26-000026',
 formal:['各正実数 $\\xi$ に対し、三つの倍率すべてで整除と合成数の無限出現を扱います。Palomarの掲載対象はこのうち $7/5$ の一段階証明に基づく合成数の命題です。','Divisibility and infinitely many composite terms are formalized for all three multipliers and every positive real $\\xi$. The Palomar entry covers the compositeness statement for $7/5$ via the one-step proof.'],
 external:['$7/5$ の一段階証明では有限証明書もカーネルで検査します。$5/2$ と $5/3$、別証明の $7/5$ では有限評価に native_decide を使うため、Leanのコンパイラとネイティブ実行系も信頼する必要があります。','The one-step $7/5$ certificate is evaluated in the kernel. For $5/2$, $5/3$ and the alternative $7/5$ proof, finite evaluation uses native_decide, adding the Lean compiler and native execution to the trusted components.'],
 novelty:['任意の実数初期値にわたる無限の主張を、有限グラフ上で避け続けることのできない剰余条件に帰着しました。複数ステップを一つの辺にまとめるときにも途中の整除条件を保持します。','Finite graphs certify that every orbit must repeatedly hit specified residue conditions for these multipliers. The word construction checks intermediate divisibility constraints even when several steps are contracted into one edge.']
},
pisot:{
 source:'README.md#L54',
 formal:['主定理は共役の条件から合成数が無限回現れることを示します。増大する法での整除性や剰余の二つの選択肢についても別の宣言があります。出現密度には踏み込みません。','The main theorem proves infinitely many composite floors under a conjugate condition. Additional statements treat growing moduli and two possible residue classes. No density conclusion is claimed.'],
 external:['真の共役のうち絶対値が最大のものに非実数が含まれることが仮定です。より小さな実共役は許されます。論文の監査では標準的な基礎公理だけが報告されています。','A nonreal root must occur among the proper conjugates of maximum modulus. Smaller real conjugates are allowed. The project reports only standard foundational axioms for its audited declarations.'],
 novelty:['Laviによる非実共役対を持つ3次ピゾ数の結果を、支配的な共役についての条件の下で次数の制限なく拡張しました。すべての共役が実数の場合は引き続き対象外です。','The result extends Lavi’s cubic case with a nonreal pair to arbitrary degree under a dominance hypothesis. Totally real Pisot numbers remain outside its scope.']
},
mills:{
 source:'README.md#L11',extra:'https://github.com/ixixi/mills-hausdorff-fourier/blob/main/README.md#L64',
 formal:['改訂稿の多入力分類と1変数の系を、すべての底が1より大きい場合に扱います。局所的な分類条件は本体に、素数の分布と組み合わせた最終定理は関連プロジェクトにあります。','The revised classification of analytic maps on finite products and the one-variable corollary cover all bases greater than one. The local criterion lives in this repository. The companion development combines it with the arithmetic estimates.'],
 external:['$1<c\\le2$ で例外的な親を数える証明は、関連プロジェクトが固定した grh-lean のリーマン予想の宣言と平滑化された明示公式を使用します。最終宣言には追加の素数分布仮定が残りません。別証明で使う区間評価とは区別が必要です。','For $1<c\\le2$ the exceptional-parent estimate uses the Riemann-hypothesis declaration imported from the pinned grh-lean project and a smoothed explicit formula. The final statement takes no further prime-distribution hypothesis. An alternative proof has separate interval-estimate inputs.'],
 novelty:['ミルズ数の集合の大きさから、その上で素数条件を保つ写像の分類へ問いを広げます。有限個の入力があっても、非定数の実解析写像は一つの座標だけを使い、可能な指数も制限されます。','The paper classifies analytic maps preserving the prime condition across Mills sets. For a finite product, a nonconstant map can use only one coordinate, with an explicit constraint on the allowable powers.']
},
fourier:{
 source:'README.md#L50',
 formal:['正確なハウスドルフゲージ、フーリエ減衰と次元下界、3重和集合が開区間を含むことを証明しています。集合全体と、先頭の素数を有限個固定した空でない部分とを扱います。','The declarations establish the exact Hausdorff gauge, Fourier decay and dimension lower bound, and an interval in the triple sumset. They cover the full set and nonempty sections with a prescribed finite prime prefix.'],
 external:['Leanでの素数評価は、固定した grh-lean からのリーマン予想の宣言を SchoenfeldRH の条件付き評価に適用して得ます。非空性には MillsUncond を使います。各依存先とバージョンは証明資料に記載されています。','The Lean proof feeds the Riemann-hypothesis declaration from the pinned grh-lean dependency into the conditional estimate in SchoenfeldRH. Nonemptiness uses MillsUncond. The proof notes identify the exact dependencies and revisions.'],
 novelty:['次元が1という既知の結果を、逆数集合で測度が正かつ有限になるゲージまで精密化しました。さらに周波数側の減衰から、三つの逆数の和が区間を埋めることを導きます。','The exact gauge sharpens the known dimension-one result to positive finite measure for the reciprocal set. Fourier decay also implies that sums of three reciprocals fill an interval.']
},
transfer:{
 source:'README.md#L24',
 formal:['分母を払った整除条件と補正後の等式の同値性を、許された係数全体で一様に証明します。重み $1,3,9$ の3段階の排除と、異なる尺度での独立性も形式化しています。','The formalization proves uniform equivalence of cleared divisibility and the corrected identity over the allowed coefficients. It also covers the three-stage exclusion at weights $1,3,9$ and independence across scales.'],
 external:['Ralf Stephanの Subspace-Theorems から形式化された部分空間定理を用います。非整数の有理数を底とし、係数の積に正の指数余裕 $\\varepsilon$ を設けます。最終宣言に未証明のディオファントス近似の仮定は残りません。','The proof uses the formalized Subspace Theorem from Ralf Stephan’s Subspace-Theorems. The base is rational and nonintegral, and the coefficient budget has a positive margin $\\varepsilon$. The final statement has no outstanding Diophantine hypothesis.'],
 novelty:['複数の尺度の整数部分を同時に扱い、係数が増大しても合同を厳密な等式に移せる領域を特定します。指数余裕をゼロにすると定数式だけで反例が生じます。','The result identifies a regime where congruences involving floors on several scales lift to exact equalities even for growing coefficients. At zero exponent margin a constant form already gives a counterexample.']
},
products:{
 source:'README.md#L41',
 formal:['有限段階の係数領域と逆向きの構成、極限の超越性、すべての次数での近似指数、異なるべきによる回転の分布評価を扱います。リンク先は極限に関する宣言です。','The combined development covers the finite coefficient region and converse construction, transcendence of the limit, exponents in all degrees, and distribution estimates for rotations by distinct powers. The linked declaration concerns the limit.'],
 external:['部分空間定理のLeanライブラリと、有理数のべきの整数部分に関する関連プロジェクトを使います。直接評価の底は1より大きい非整数の有理数です。逆向きの構成はより広い仮定で成り立ちます。','The adelic package uses the Subspace-Theorems library and the companion formalization of rational-power floor rigidity. The direct estimates require a nonintegral rational base above one. The converse construction has broader hypotheses.'],
 novelty:['関連する無限積の超越性からさらに進み、各次数 $d$ の多項式でどの程度近似できるかを $w_d(\\Theta)=d$ と決定します。有限段階でも整係数の許される範囲に鋭い境界を与えます。','The result goes beyond transcendence for related infinite products by determining $w_d(\\Theta)=d$ in every degree. It also identifies a sharp region for the finite-stage integer coefficients.']
},
returns:{
 source:'README.md#statements-and-proof',
 formal:['許容誤差ごとの最小の正整数、位相を固定した極限、集積値の集合、二つの近似指数を形式化しています。最小性と集積値の両方向を含む宣言です。','Lean treats the least positive multiplier at each tolerance, the fixed-phase limits, the cluster set and both approximation exponents. The statement includes minimality and both directions of the cluster-point characterization.'],
 external:['一般の有理数の底には、有限個の素点を扱う部分空間定理の形式化を使います。整数の底については初等的な独立の証明もあります。指数の比 $g$ は2以上の整数です。','The general rational-base proof imports a formalized finite-place Subspace Theorem. Integer bases also have an independent elementary proof. The exponent ratio $g$ is an integer at least two.'],
 novelty:['最小倍率の増大率の上下極限を求めるだけでなく、位相ごとの極限とその切り替わりを求めました。底と指数比で区間の位置は変わっても、集積値の区間の長さは常に1です。','The phase limits identify where the growth rate switches branches. The base and exponent ratio move the endpoints of the cluster interval, yet its length is always one.']
},
series:{
 source:'README.md#L119',extra:'https://github.com/ixixi/reciprocal-floor-series/blob/main/README.md#L143',
 formal:['非整数有理数を底とする無理数度の公式、実現可能な値の集合とその空白、ベクトル級数の代数的独立性の判定を扱います。整数の底については独立性を別の桁の議論で扱います。','The proofs cover the irrationality exponent for nonintegral rational bases, the attainable spectrum and gaps, and an algebraic-independence criterion for vector series. Integer bases use a separate digit argument for independence.'],
 external:['非整数有理数の場合の証明は Subspace-Theorems にある重み付き多項式空間などの結果を使います。係数は有限個の有理数から選び、指数公式には非零項が無限個必要です。','The nonintegral rational case uses tools including weighted polynomial spaces from Subspace-Theorems. The coefficients range over a finite rational alphabet and the exponent formula requires infinitely many nonzero terms.'],
 novelty:['係数の符号や非零値が変わっても、非零項の位置だけで無理数度が決まります。実現する値の間の空白も記述でき、たとえば $13/2$ と $54/7$ は実現しますが、その間の $7$ は実現しません。','The support alone determines the exponent despite changes of sign and nonzero coefficient values. The spectrum has explicit gaps. For example, $13/2$ and $54/7$ occur, while $7$ between them cannot occur.']
},
cantor:{
 source:'README.md#scope-of-the-verification',
 formal:['任意の有限な $\\tau\\ge2$ に対する集合の存在、代数的独立性、有理係数の有限線形結合すべての無理数度を一緒に扱います。$\\tau=6$ などの明示構成には別の宣言があります。','The existence theorem covers every finite $\\tau\\ge2$, algebraic independence and the exponents of all finite rational linear combinations on the same set. Separate declarations give explicit constructions, including $\\tau=6$.'],
 external:['一般の存在証明は二進展開と確率評価によるものです。床の逆数級数を用いた明示構成では、関連する級数の証明と部分空間定理のライブラリも読み込みます。','The general existence proof uses binary expansions and probability estimates. The explicit reciprocal-floor construction additionally imports the companion series library and the Subspace Theorem development.'],
 novelty:['一つの集合の中で、各点の無理数度を2、異なる2点の和を指定値、差を無限大にそろえ、同時に代数的独立性を保ちます。多点の場合は有理係数の関係だけで値が決まります。','A single algebraically independent set simultaneously prescribes exponent two for individual points, a chosen exponent for pair sums and infinity for differences. With more points the pattern depends only on relations among the rational coefficients.']
}
};
Object.assign(methods,{
  "hilbert":{"source":"README.md","formal":["Lean 4の最終宣言は閾値、局所判定、多項式中心、素因子の評価を扱います。五次式の有限検査は別に $1\\le m\\le 10{,}000$ を覆います。","The four Lean 4 entry points cover the threshold, the local criterion, polynomial centers and prime estimates. A separate finite verification treats the quintic for $1\\le m\\le 10{,}000$."],"external":["分岐の純性、被覆の比較、幾何と高さの設定、切断版ヴォイタ不等式、正則局所環の一意分解性の五つを使います。最終版では同梱の証明を各引数に与えています。","The final declarations supply bundled proofs for five inputs including purity, comparison of covers, the geometric and height setup, a truncated Vojta inequality and factoriality of regular local rings."],"novelty":["乗法的に従属したべきに対し、指数の間隔や有界な丸め方に依存しない鋭い座標数の境界を与えます。","The sharp dimension threshold works even for multiplicatively dependent powers, independently of the gaps between exponents and the choice of bounded rounding."]},
  "specht":{"source":"README.md","formal":["調和模型と係数列について、消去式、有限逆定理、スペクトル点ごとの極限と三種のランクの変分公式を形式化しています。","The Lean development covers recurrences, the finite inverse theorem, pointwise limits and variational formulas for all three ranks in the harmonic model."],"external":["Specht加群との同定と基底の完全性は先行稿に依存します。Strassenのスペクトル定理のコンパクト性、連続性と最大値の達成を仮定します。","The Specht identification and basis completeness come from the preceding paper. The spectral inputs are compactness, continuity and attainment from Strassen’s theorem."],"novelty":["最後の非零位置による上下界から、係数列ごとに一様誤差で指数を与える公式へ進みます。","The formula resolves the exponent using the full list of coefficients, refining bounds based on the last nonzero entry."]},
  "generator":{"source":"README.md","formal":["有限長の張る空間、グラフによる指数比較、三脚の有限最大化と二文字での跳びをLeanで扱います。","Lean treats the finite-length span, graph comparison, the finite maximum on three legs and the binary jumps."],"external":["標数零を仮定します。スペクトルに関する入力と行列の表現論的入力には、公開版の検証済み宣言がそれぞれ証明を供給します。","The field has characteristic zero. The verified declarations supply the spectral laws and the representation-theoretic inputs for matrices."],"novelty":["全入力を一括で張る費用の閾値を分類し、三脚で跳びの位置と値を有限計算に帰着します。","The work classifies transitions in simultaneous cost and reduces the three-leg values and jump locations to finite optimization."]},
  "invariant":{"source":"README.md","formal":["一様ランク評価、出現回数ごとの相対評価、有理基底の順序付けと全語空間での反例をLeanで扱います。","Lean covers the uniform rank bound, the relative estimate on prescribed contents, ordering a rational basis and the obstruction on full words."],"external":["体は標数零で、文字集合と脚数を固定します。公開検査ではLeanの標準公理のみを報告しています。","The alphabets and number of legs are fixed and the field has characteristic zero. The published checks report only standard Lean axioms."],"novelty":["入力ごとのランク評価を、一つの基底で全入力の使用範囲を制御する主張へ強めます。","The rank estimate becomes a simultaneous bound on the basis coordinates used by every invariant input."]},
  "flags":{"source":"README.md","formal":["調和模型での係数展開に対する分離、遅い発散と両端の評価を条件付きで形式化しています。","Lean proves separation, slow divergence and endpoint estimates for explicit expansions in the harmonic model under stated inputs."],"external":["下界は $\\phi(\\mathrm{MM}_2)\\ge2^{9/4}$ のスペクトル点を使います。端の鋭い評価はLiuの分割評価、全不変形式への移行は重複度公式とSpecht加群の同定を用います。","The lower bound uses a spectral point with $\\phi(\\mathrm{MM}_2)\\ge2^{9/4}$. The sharp endpoint uses Liu’s partition estimate. The invariant interpretation uses the multiplicity formula and the Specht identification."],"novelty":["行列化で見えないランク比の発散を、係数列の最後の非零位置だけで判定します。","The last nonzero coordinate detects divergence of rank ratios invisible to every one-leg flattening."]},
  "osculating":{"source":"README.md","formal":["交差判定、ジェット双対性、二行構成、一般次元の条件付き分離とSmith評価を形式化しています。","Lean covers the intersection criterion, jet duality, two-row constructions, conditional separation in general dimension and Smith valuations."],"external":["一般次元では有理Schur–Weyl分解、次元公式、最高ウェイトなどを外部仮定に置きます。交差判定とジェット双対性はこれらに依存しません。","General dimension uses the rational Schur–Weyl decomposition, dimension formulas and highest-weight properties as inputs. The intersection criterion and jet duality are independent of these."],"novelty":["線形化による合同精度の損失を、分離が初めて破れる射影配置の分類に結び付けます。","The paper relates losses in congruence precision under linearization to the geometry of the first dependent jets."]},
  "centers":{"source":"README.md","formal":["Leanで共通中心の同値判定、三点からの復元、低次元の例外とアフィン包の次元の極値を扱います。","Lean covers the equivalences, three-point recovery, exceptional families and the extremal dimensions of affine spans."],"external":["体上の点のザリスキー既約性を使います。次元の上界と無限体での達成例は仮定を分けています。","Irreducibility is on field-valued points. The dimension bounds and their realizations over infinite fields have separate hypotheses."],"novelty":["対ごとのランク二条件の下で、線形包のランク三が共通の平行移動を検出する理由と例外を分類します。","The work characterizes when rank three in the span detects a shared translation and classifies the low-dimensional obstructions."]},
  "zeros":{"source":"README.md","formal":["正の単純スペクトル、厳密な零点個数、分位点、臨界極限と零点の追跡をLeanで扱います。","Lean covers the simple positive spectrum, exact counts, quantiles, critical limit and tracking of individual zeros."],"external":["一般の漸化式や帯行列の引用定理を用いた経路とは別に、この多項式族については標準公理による独立の形式証明があります。","The repository gives independent proofs for this family with standard Lean axioms, alongside implications from cited general recurrence and band theorems."],"novelty":["有限次元の厳密な零点個数を、臨界スケールでの個別固有値と零点の極限に接続します。","An exact count at finite degree selects the limiting eigenvalue and governs individual zeros on the critical scale."]},
  "prices":{"source":"FORMALIZATION.md","formal":["等号の分類、定量的な差、三辺の極限と一般の同時分布の最良係数を形式化しています。","Lean covers the equality classification, a quantitative gap, the three-edge limit and the optimal coefficient for general joint laws."],"external":["規格化と局所評価を満たす複素平面スペクトル系の存在は外部入力です。論文はそのような各系を固定して議論します。","Existence of a complex planar spectral system with the specified normalization and local evaluations is external. The results hold for each such fixed system."],"novelty":["局所的な欠損を全体の厳密な差に変換し、情報量評価の最良係数を三辺の分布へ還元します。","The paper converts a local support defect into a global gap and identifies a three-edge family determining the sharp information coefficient."]},
  "cancel":{"source":"FORMALIZATION.md","formal":["同型の相殺、退化からの配置の復元、30点の偶奇条件と一般の整除定理をLeanで扱います。","Lean covers cancellation for isomorphisms, recovery of configurations in a limit, the parity example and the general divisibility theorem."],"external":["退化の構成は複素数体上で行い、局所線形像の極限を使います。同型の相殺は体を限定しません。","The degeneration construction uses limits of local linear images over the complex numbers. The isomorphism result allows an arbitrary field."],"novelty":["同じ配置対を固定したまま、許容触媒次元の集合として任意の正の倍数列を実現します。","A fixed pair realizes a prescribed divisibility condition across all catalyst dimensions."]}
});
