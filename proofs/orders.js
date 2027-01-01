// Paired Japanese and English paragraphs. Heading format: key[:premises] [source:]line JA / EN. Use = for a display.
Proofs.add('tt','b703233fcf0b65a051e21a1c98e1648b8d273979',{"tt": "paper/main.tex"},String.raw`
幅4の鍵は、短い軸順序をどれでも一つ保存しておけば、そこから元の順序を復元できることにある。幅5では、許されるカットの列そのものに分割問題を符号化できる。
At width four a single solution to a smaller ordering problem suffices, irrespective of which solution one kept. At width five the sequence of admissible cuts can encode a packing.

1 152 小行列式を列挙せずにカットを判定する / Test a cut without listing its minors
軸順序を接頭集合の極大鎖と見る。集合 $S$ での最小中間次元は行列化のランク $r(S)$ に等しい。互いに素な軸集合 $L,R$ を残し、残りを積汎関数で縮約した最大ランクを $h(L,R)$ とする。必要なら無限拡大に移る。$j$ 次小行列式の各置換項を入力のテンソルトレインの $j$ 重積で同時に運ぶと、中間次元 $p$ での状態空間は $j!p^j$ 次元で済む。
Regard an order as a maximal chain of prefixes. The least bond at $S$ is the flattening rank $r(S)$. For disjoint $L,R$, maximize the rank $h(L,R)$ after product contraction of the remaining slots, extending the field if necessary. Propagate the permutation terms of a minor of order $j$ simultaneously through $j$ copies of the input train. At bond $p$ the state space has dimension $j!p^j$.
各段で到達行の基底だけを残しても、終端の交代和が非零となる選択の有無は変わらない。固定幅では必要な $j$ は有界であり、順序を証明書とする検証もこれで足りる。
Retaining a basis of reachable rows preserves the existence of a nonzero alternating readout. Only bounded orders of minors are needed at fixed width. This also verifies a proposed order in polynomial time.

2 202 ランク上昇を二軸に局所化する / Localize a rank increase to two axes
$h(L,R)=k$ からの拡大でランクが増すなら、左右に高々一軸ずつ加えた時点で既に増す。実際、一般の補間パラメータで全ブロックに共通の位置の可逆なピボットを確保する。近接する四ブロックでランクが増さなければ、ピボットを介する分解が行と列の変更に沿って貼り合わさり、全体が次元 $k$ を経由してしまう。
If an enlargement raises $h(L,R)=k$, adding at most one axis on each side already raises it. A generic interpolation makes the same pivot positions invertible in every block. Without a local increase, factorizations through these pivots agree across adjacent rectangles. Propagating changes of one row or column coordinate then factors the whole matrix through dimension $k$.
=h(L+i,R+j)>k||\Longrightarrow\quad i\in S\ \Rightarrow\ j\in S
従ってランク $k$ のカットは強制配置と含意で記述できる。強連結成分を縮め、選択した極大ブロックを削除すると、成功した鎖は短い鎖へ射影される。難しいのは逆向きで、ブロックの途中に生じるカットを制御する必要がある。
Thus forced placements and implications describe the rank-$k$ cuts between the witnesses. Collapse strongly connected components. Deleting selected maximal blocks projects a feasible chain to a shorter one. Reversing the projection requires control of every intermediate cut inside a block.

6:2 279 二つのランクだけが残る区間 / Search between two consecutive ranks
区間の両端に共通のランク $k=b-1$ の証人を固定する。ランク $k$ のカット $X$ と許容されるカット $Y$ が交わるとき、$X$ 側だけに属する軸の縮約は $X$ の台上で単射になる。従って合併のランクは $r(Y)$ 以下で、等号なら交わりのランクは $k$ である。
Fix a common rank-$k$ witness at the ends of an interval, with $k=b-1$. If a cut $X$ of rank $k$ crosses an admissible cut $Y$, contracting the axes exclusive to $X$ acts injectively on its support. The union therefore has rank at most $r(Y)$, with equality only when the intersection has rank $k$.
両者と交わりがともに上の段なら、合併のランクが $k+2$ 以上と仮定して共通の像で割る。二つの台は一次元の核に落ちるが、片方を分離すると他方のランクが二以上になり矛盾する。この二則で既存の鎖に一軸を繰り上げられる。下の段からの最初の一手だけ試し、上の段では任意の許容手を取れる。
If both cuts and their intersection have the higher rank, suppose the union has rank at least $k+2$. Quotient out the common image. Both supports fall into one-dimensional kernels, yet factoring off one of them forces the other rank to be at least two. These two rules allow an axis to move forward in a feasible chain. Only the first step out of the lower level requires trials. At the upper level any admissible step works.

7:2 364 極大ブロックの積と分割の残差 / Commuting factors and split blocks
証人の可逆な部分行列を単位行列に規格化し、各ブロックで基点からの変化を行列として読む。極大ブロックを丸ごと左右に移したカットはすべてランク $k$ を保つ。従って二ブロックの変化をどちらから因数分解しても同じ積になり、異なるブロックの行列は可換である。
Normalize the invertible witness minor to the identity and read changes from the base point as matrices. Moving whole maximal blocks to either side preserves rank $k$. Factoring a change in two blocks in either order gives the same product. Thus matrices from distinct blocks commute.
ブロックを途中で切れば、この積の規則が破れる組がある。各ブロックを一つずつ変えた行と列を取ると、同一ブロックに対応する対角上だけに非零の残差が並ぶ。これが、同時に開いたブロックの個数をランクで制限できる理由である。
A proper split within a block must break this product rule somewhere. Vary one block at a time on the row and column sides. Nonzero residuals appear on the diagonal where the two choices refer to the same block. This charges rank for simultaneously open blocks.

8:7 452 一様に代数を張る部分族 / Extract a family that spans uniformly
行列空間の次元は高々16で、単位元以外に生成に必要なブロックは高々15個である。残りは生成元すべてと可換なので中心に入る。ここから少数の因子の積で代数全体を張る組を繰り返し取り出す。途中で止まれば残余の生成する代数の次元が真に落ち、次元に関する帰納法が使える。
The matrix space has dimension at most sixteen, so at most fifteen blocks beyond the identity generate the algebra. Every remaining block commutes with all the generators and lies in the center. Repeatedly extract short products spanning the algebra. If this stops early, the remainder generates a strictly smaller algebra and induction on dimension applies.
177個から出発すると、次元 $s=2,3,4,5$ に応じて $15,36,78,162$ 個を残せる。この部分族では十分な数の完全なブロックをどれだけ左右に固定しても同じ代数を作用させられる。
Starting with 177 blocks leaves a family of size $15,36,78,162$ for dimension $s=2,3,4,5$, respectively. Whichever sufficiently large sets of intact blocks we freeze on the two sides, they realize the same algebra.

9:8 485 カットの両側で作用を比較する / Compare the modules on nested cuts
両側に固定したブロックの積を $u,v$ とすると、残る添字 $x,y$ ごとの値は $\lambda_{xy}(uv)$ となる。$u$ の関数として列空間を取れば、引数への乗法が忠実な表現を与える。完全なブロックの再挿入は引数を動かすだけで、この空間を変えない。分割した各ブロックの残差はこの空間の外に独立な一方向を加える。
Write $u,v$ for the products on the two frozen sides. With remaining indices $x,y$ the entries are $\lambda_{xy}(uv)$. The column space of functions of $u$ carries a faithful action by multiplication in the argument. Reinserting a whole block merely varies that argument. Each split block contributes an independent residual direction outside this space.
例外的な三次元代数では根基が二次元で、その平方が零になる。カットを進める際、中間の添字を固定すると後の加群から前の加群への準同型を得る。これらは共同で点を分離する。正則加群が先、双対が後ならすべての写像が共通の非零部分空間を消してしまう。
In the exceptional three-dimensional algebra the radical is a square-zero plane. Fixing the intervening indices gives module maps from the later space to the earlier one. Together they separate points. With a regular module first and a dual module later, every such map would kill a common nonzero subspace.

15:9,6 540 短い解を見る前に削除先を決める / Choose a deletion before seeing the shorter path
ブロック $K_i$ の内部を幅4で通過できる作用の型を $\mathcal P_i$ に集め、型ごとに一つの順序を記憶する。三次元の作用なら、行列添字を両端に固定すると基点で既にランク3があるので、二つのランクだけを扱う区間探索が使える。
For each block $K_i$, list the action types $\mathcal P_i$ permitting an internal order of width at most four. Store one order per successful type. For three-dimensional actions, fixing the matrix indices at opposite ends already gives rank three at the base point, so the two-level interval search applies.
=\mathcal G_*=\{i:\mathcal P_i\subseteq\mathcal P_*\}.
この集合を最大にする $K_*$ を削除する。$s=2$ では空でないリストは正則表現を含み、追加できる型は指標に対応する二種類まで。極大リストは高々二つなので15個中少なくとも8個を覆う。$s=3$ では転置と逆順で正則と双対正則の検査が移り合い、36個すべてを覆える。
Delete a block maximizing this count. At $s=2$ each nonempty list contains the regular module and at most two further types indexed by characters are possible. At most two maximal lists cover the family, so one covers at least eight of the fifteen blocks. At $s=3$ transposition and reversal interchange the regular and dual tests. A single list covers all thirty-six.

3:15 546 一つの型で通過できる区間を探す / Find a crossing with one usable type
短い解で $\mathcal G_*\setminus\{*\}$ のうち、必要数のブロックが左で完了し、右には同数が未着手のまま残る区間を取る。左右を固定し、その間で開いたブロック数を $t>0$、忠実な作用の次元を $n$ とすると、分割の残差から
In a shorter solution, follow the blocks of $\mathcal G_*\setminus\{*\}$. Freeze a spanning group already completed on the left and another still untouched on the right. Within this interval, if $t>0$ tracked blocks are open and the faithful action has dimension $n$, the split residuals give
=n+t\le4,\qquad s\le n\le3.
従って $s\ge4$ なら、削除前の全族に同じ議論を適用するだけで通過不能となる。$s=3$ では区間内で完結する候補が三つ以上あり、同時には開けない。双対正則から正則への変化は一度までなので、変化をまたがない候補がある。
For $s\ge4$ the same argument applied to the whole family before deletion precludes passage. At $s=3$ at least three candidates cross entirely within the interval, one at a time. Since the action can switch from dual regular to regular at most once, a candidate avoids the switch.
$s=2$ では正則表現が一度現れれば、他の型にも直和因子として含まれる。そうでなければ、同じ分割で二つの異なる指標が使えると仮定する。対応する成分のランクを $u,v\ge1$ とすれば
At $s=2$ a regular action, if encountered, works everywhere as a direct summand. Otherwise suppose two distinct characters work at the same split. Their component ranks $u,v\ge1$ satisfy
=2u+v\le4,\qquad u+2v\le4.
すると両者が1となり、正則表現での非零の分割残差に反する。連続するカットでは外部か内部の分割が不変なので、一つの型が全区間で使える。
Both ranks would be one, contradicting the nonzero residual in the regular action. Consecutive cuts preserve either the exterior or the internal split, so a single type suffices throughout.

16:3,1 571 二つのブロックを同じカットに戻す / Reinsert both blocks at a single cut
この型の現れるカットで短い順序を二分し、両側から候補 $K_i$ の軸を除く。空いた位置に $K_i,K_*$ の保存済みの順序を続けて挿入する。リストの包含から同じ作用が両方に使え、各ブロックの通過中に他方は分割されない。
Split the shorter order at a cut realizing this type and remove the candidate $K_i$ from both halves. Insert the stored orders for $K_i$ and $K_*$ consecutively. List inclusion gives the same action for both, and the other block stays intact during each crossing.
挿入点より前では右の固定群が、後では左の固定群が残る。片側の移動則が、挿入区間外でもランク増加を防ぐ。実際の作用を同定する必要はない。長さ $m$ の順序で、候補、型、挿入点をすべて試しても、検査する順序の数は次の上限に収まる。
The frozen right group persists before insertion and the left group persists afterwards. The one-sided movement rule therefore controls every cut outside the insertion too. The algorithm can try all candidates, types and gaps in an order of length $m$, checking every prefix of at most this many words without identifying the action.
=\max(15\cdot3,36\cdot2)(m+1)=72(m+1).
挿入位置を一つ決めたときに試す内部順序の個数は、許される作用型の分岐と連動する。最悪の係数は両方の最大値の積ではなく、同じ場合で同時に生じ得る候補数の積を比較して得る。
At a fixed insertion site, the number of internal orders depends on the branch of the action-type analysis. The constant comes from comparing products of counts that can occur in the same case. Multiplying separate worst cases would discard this compatibility.

10:2 634 境界を変えても内部の順序を再利用できる / Reuse orders across different boundaries
同じ内部を持つ二対の境界の向きを合わせ、左同士と右同士の共通部分が空にならないようにする。境界のランク上界を使って片方の内部カットを他方に移し、逆向きにも比較すると両者のランクは一致する。従って表には内部と反転の有無だけを残せる。
Orient two boundary pairs with the same interior so the left sides intersect and the right sides intersect. Transfer an interior cut across the two boundaries using their rank bound, then reverse the comparison. The ranks agree. One order per interior therefore suffices up to reversal.

4:16,10 689 分岐する状態だけを数える / Count only the branching targets
一つの削除に帰着しない場合にも極大ブロックの代表は高々176個、ランクを証言する軸は左右各3個で足りる。従って分岐する状態の記述長は軸数によらず有界で、同じ区間を再利用する表は多項式個の行を持つ。成功した鎖の隣接するカットで基底を取り直せば、各中間次元を同時に最小化できる。
Even when no single deletion settles a target, 176 maximal-block representatives and three witness axes per side suffice. The number of axis names in a branching state is bounded independently of the order, giving polynomially many rows with reuse of subintervals. Changing bases between consecutive cuts of the recovered chain minimizes all bonds simultaneously.

11:4 820 幅4以下の探索と最小中間次元の同時復元 / Polynomial search and minimal bonds through width four
得られた順序で、直前のカットの基底行に次の添字の各値を付け足す。これらは新しい行空間を張るので、独立な行と対応する列を選び直し、その小行列上で座標を解けば次のコアが得られる。帰納的に各接頭積が基底に関する座標になり、中間の冗長な次元を一度も展開せずに済む。
Follow the recovered order, appending each value of the next index to the preceding basis rows. These rows span the next row space. Select a new basis and pivot columns, then solve on this minor for the entries of the next core. Inductively the prefix product records precisely these coordinates, with no expansion of redundant dimensions.
=r_j=\max\{1,r(P_j)\}.
有理数体では元のテンソルの成分から作った有界次数の行列式で座標を表せるため、再帰的な分数の膨張も避けられる。
Over the rationals the coordinates are ratios of bounded-order determinants of original entries, which also controls bit growth.

12 922 中央のカットで端点の分裂を封じる / Force opposite, intact endpoints
両側に通常頂点が七つ以上あるカットを考える。同色の横断辺 $m$ 本のビットを独立に選ぶと位数 $2^m$ の単位小行列が現れ、幅5では各色二本までである。従って二色の横断辺の端と端点の隣接点を除いても通常頂点が一つ残る。
Consider cuts with at least seven ordinary vertices on either side. Independently setting the bits on $m$ crossing edges of one matching gives an identity minor of order $2^m$, so each color allows at most two such edges. Even after excluding the ends of crossings of two colors and the neighbors of the endpoints, an ordinary vertex remains.
端点が分裂する場合、この頂点で色を順に分離して行列式一の六次小行列を作れる。両端が同じ側に集まる場合も幅を超える。従って中央区間では端点の左右が一貫し、三つの色の寄与を直和で数えてよい。
If an endpoint splits, use this vertex to separate the colors in succession and obtain a minor of order six with determinant one. Putting both endpoints on one side also exceeds the bound. The orientation therefore stays fixed throughout the central interval, where the three contributions add directly.

5:12 954 幅5で容量制約が現れる / How a capacity constraint appears at five
3-PARTITION の各品目と容量を表す経路を三色のマッチングで作る。端点を分離する中央のカットで、色 $c$ の横断辺数を $b_c$ とすると直和分解から
Encode the items of 3-PARTITION and a path recording bin capacities by three colored matchings. Endpoint guards force a consistent separation on central cuts. Writing $b_c$ for the crossings of color $c$, the direct sum gives
=r(S)=2^{b_0}+2^{b_1}+2^{b_\nu}.
幅5で二辺が横断するなら異色に限る。品目の処理中は区切りを越えられず、交互に現れる色が重さ $a_i$ ごとに少なくとも $2a_i$ 回の進行を強いる。各区間の長さは $2B$ で、総和から全て等号になる。逆に分割から二経路を交互に読む順序が作れる。
Two crossings at width five must have different colors. An active item cannot cross a separator, and alternating color demands force at least $2a_i$ advances for weight $a_i$. Each bin has length $2B$, so total weight forces equality throughout. Conversely a packing specifies an interleaving.

13 976 六状態で入力を記述する / Realize the reduction in six states
入力順序では各品目を続けて読み、容量を表す経路を最後に読む。品目の途中で覚えるべきものは端点ラベルと、選んだ色で照合を待つビットである。直前の辺の色が局所的に既知なので、二つの補助状態を複数のラベルで共用できる。容量側では三色と一ビットの直積で足りる。
Read each item consecutively in the supplied order, then traverse the capacity path. While reading an item, store its endpoint label and the pending bit of the selected color. The incoming edge color is locally known, so several labels can share two auxiliary states. On the capacity path three colors and one bit suffice.
従って各コアは六状態の決定的な局所表で書ける。これは最適順序を知らなくても構成できる入力である。
Every core is thus a deterministic six-state local table. Constructing the input requires no knowledge of the optimal order.
帰着で出力するのは、詰め方が未知でも書ける順序の表現である。この順序の状態数を六つに抑えた上で、別の順序の存在からのみ詰め方を読み戻す。入力を生成する段階で充足解が要らないことが、幅差一の困難性に不可欠である。
The reduction outputs a train in an order available before a packing is known. That order uses at most six states. The packing is read back only from a successful width-five order. Keeping construction independent of the packing is what makes the one-unit gap meaningful.

14:5,13,1 1352 幅5以上でのNP完全性 / NP-completeness from width five
単項符号化した 3-PARTITION から六状態の入力を多項式時間で書ける。分割の存在と幅5の順序の存在は同値であり、順序そのものが多項式時間で検証できる証明書になる。より大きい固定幅には、カットのランクに一定量を加える独立なラベルを導入して同じ一段の差を移す。
Unary 3-PARTITION yields a six-state input in polynomial time. The packing equivalence identifies yes instances with orders of width five, and the order itself is a polynomially verifiable certificate. For any larger fixed bound, independent labels add a constant to the cut ranks and shift the same one-unit gap.
`,{
  "1":["固定次数の小行列式が一つでも非零かどうかは、各段で到達行の基底だけを残して判定できる。","For fixed minor size, a nonzero minor exists exactly when the alternating readout survives propagation of row-space bases.",[["compressed_threshold","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Cost/Oracle/Work.lean#L46"],["generates","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Cost/RawBasis/Correct.lean#L63"]]],
  "2":["縮約後のランクが増えるなら、左右に高々一軸ずつ加えた段階で既に増える。","If enlarging a partial cut raises its rank, adding at most one axis on each side already raises it.",[["gain_local","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Upper/Grid.lean#L212"],["tensor_follows_iff","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Upper/Implication.lean#L28"]]],
  "6":["ランクが $b-1,b$ に限られる区間では、上の段でどの許容手を選んでも到達可能性が保たれる。","When only ranks $b-1$ and $b$ occur, any admissible move at rank $b$ preserves reachability.",[["high_crossing","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Upper/Crossing.lean#L51"],["solve_high_tensor","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Upper/HighTensor.lean#L14"]]],
  "7":["異なる極大ブロックの作用は可換で、途中で切った各ブロックは独立なランクの増分を生む。","Distinct maximal blocks act by commuting matrices. Each split block contributes an independent rank increment.",[["product_residual","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Algebra/Product.lean#L21"],["open_bound","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Algebra/Open.lean#L17"]]],
  "8":["極大ブロックが177個あれば、どの十分大きな部分族も同じ代数を張る族を取り出せる。","From 177 maximal blocks one can extract a family whose sufficiently large subfamilies all span the same algebra.",[["extract_177","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Algebra/Extract.lean#L427"],["product_extract","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Algebra/Product.lean#L54"]]],
  "9":["幅4で三次元の作用の型が変わるなら、双対正則から正則への一度に限る。","At width four, a three-dimensional action can change type at most once, from dual regular to regular.",[["frozen_budget","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Algebra/Module.lean#L47"],["nested_switch","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Algebra/Switch.lean#L179"]]],
  "15":["代数の次元が2か3なら、許容する型の包含関係だけで、解を復元できる削除先を先に選べる。","In algebra dimension two or three, inclusion among lists of admissible types identifies a deletable block before the shorter solution is known.",[["delete_largest","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Upper/Search/Choose.lean#L91"],["delete_repair","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Upper/Repair.lean#L60"]]],
  "3":["短縮後のどの解にも、一つの作用の型ですべての内部カットを通過できる候補ブロックがある。","Every shorter solution contains a candidate block for which a single action type works at every internal cut.",[["usable","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Upper/Selection.lean#L23"],["local_count","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Upper/Window/Tensor.lean#L98"]]],
  "16":["長さ $m$ の短縮解から高々 $72(m+1)$ 通りの挿入を試せば、幅4の解が一つは復元できる。","At most $72(m+1)$ trial insertions suffice to restore a width-four solution from any shorter solution of length $m$.",[["repair_at","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Upper/Repair.lean#L21"],["trials_bound","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Upper/Repair/Trials.lean#L76"]]],
  "10":["同一成分で同じ内部を挟むランク2の境界を取り替えても、内部の順序は正順か逆順で再利用できる。","Between rank-two boundaries in one component, an order for the same interior works again, possibly in reverse.",[["reuse","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Upper/Strong.lean#L68"]]],
  "4":["分岐するカットは高々176個のブロック代表と左右各3軸で記述でき、表の行数は軸数の多項式で抑えられる。","At most 176 block representatives and three axes per side specify a branching cut, giving polynomially many table rows.",[["key_bound","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Upper/Search/Tensor.lean#L55"],["Built.totals","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Upper/Search/Total.lean#L46"]]],
  "11":["有理数体または固定有限体上で、幅4以下の順序が存在すれば、順序と各カットで最小の中間次元を多項式時間で構成できる。","Over the rationals or a fixed finite field, an order of width at most four and its minimal bonds can be constructed in polynomial time whenever feasible.",[["fixed_small_in_p","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/machine/TTOrderMachine/Dichotomy.lean#L35"],["search_through_four","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Paper.lean#L44"]]],
  "12":["幅5の中央のカットでは両端のブロックが分裂せず、互いに反対側に置かれる。","Every central cut of width at most five keeps the two endpoint blocks intact and on opposite sides.",[["central_orientation","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Clock/Split.lean#L212"],["rank_split_guard_ge_six","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Clock/Split.lean#L200"]]],
  "5":["構成したテンソルに幅5の順序が存在することと、品目を容量どおりに分割できることは同値である。","The constructed tensor admits a width-five order exactly when the items can be packed to the prescribed capacities.",[["decode_good_order","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Clock/Decode.lean#L75"],["order_of_packing","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Clock/Encode.lean#L78"]]],
  "13":["分割を知らなくても、帰着に使うテンソルを六状態の決定的なテンソルトレインで表せる。","A deterministic six-state train represents the reduction tensor without a solution to the packing problem.",[["encode_concrete","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Cost/Path/Concrete.lean#L75"],["concrete_gap","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/TTOrder/Cost/Path/Concrete.lean#L86"]]],
  "14":["有理数体と各固定有限体で、固定した $b\\ge5$ に対する幅 $b$ 以下の順序の存在判定はNP完全である。","Over the rationals and each fixed finite field, deciding whether some order has width at most $b$ is NP-complete for every fixed $b\\ge5$.",[["fixed_width_dichotomy","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/machine/TTOrderMachine/Dichotomy.lean#L58"],["saving_one_state","https://github.com/ixixi/tt-order-dichotomy/blob/b703233fcf0b65a051e21a1c98e1648b8d273979/machine/TTOrderMachine/Complete.lean#L38"]]]
});
Proofs.highlight('tt',[
  ["16","幅4での再挿入の保証","A reinsertion guarantee at width four","幅4のアルゴリズムで指定された二ブロックを除き、長さ $m$ の短縮問題の解を一つ固定します。元に戻すために高々 $72(m+1)$ 通りの挿入を調べれば十分で、短縮問題の全解を保存する必要はありません。","After the prescribed two-block deletion in the width-four algorithm, take any solution of length $m$ to the reduced problem. At most $72(m+1)$ trial insertions suffice for reconstruction. The algorithm can discard all other reduced solutions."],
  ["13","幅6の入力が最初の難しい場合を含む","The first hard case fits in six states","幅5への並べ替えを問う帰着では、各軸が二値で入力のテンソルトレインが決定的な6状態のものに限っても、判定はNP完全です。","Deciding whether some order has width at most five remains NP-complete for binary axes given by a deterministic six-state train."]
]);
