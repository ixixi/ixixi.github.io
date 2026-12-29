// Paired Japanese and English paragraphs. A leading = sets a display equation.
Proofs.add('tt','d1aeabe12361f669a1e066d909f9b7a4944cc9ee',{"tt": "paper/main.tex"},String.raw`
幅4の鍵は、短い軸順序をどれでも一つ保存しておけば、そこから元の順序を復元できることにある。幅5では、許される切断の列そのものに分割問題を符号化できる。
At width four a single solution to a smaller ordering problem suffices, irrespective of which solution one kept. At width five the sequence of admissible cuts can encode a packing.

152 小行列式を列挙せずに切断を判定する / Test a cut without listing its minors
軸順序を接頭集合の極大鎖と見る。集合 $S$ での最小ボンドは行列化のランク $r(S)$ に等しい。互いに素な軸集合 $L,R$ を残し、残りを積汎関数で縮約した最大ランクを $h(L,R)$ とする。必要なら無限拡大に移る。$j$ 次小行列式の各置換項を入力のテンソルトレインの $j$ 重積で同時に運ぶと、ボンド $p$ での状態空間は $j!p^j$ 次元で済む。
Regard an order as a maximal chain of prefixes. The least bond at $S$ is the flattening rank $r(S)$. For disjoint $L,R$, maximize the rank $h(L,R)$ after product contraction of the remaining slots, extending the field if necessary. Propagate the permutation terms of a minor of order $j$ simultaneously through $j$ copies of the input train. At bond $p$ the state space has dimension $j!p^j$.
各段で到達行の基底だけを残しても、終端の交代和が非零となる選択の有無は変わらない。固定幅では必要な $j$ は有界であり、順序を証明書とする検証もこれで足りる。
Retaining a basis of reachable rows preserves the existence of a nonzero alternating readout. Only bounded orders of minors are needed at fixed width. This also verifies a proposed order in polynomial time.

202 ランク上昇を二軸に局所化する / Localize a rank increase to two axes
$h(L,R)=k$ からの拡大でランクが増すなら、左右に高々一軸ずつ加えた時点で既に増す。実際、一般の補間パラメータで全ブロックに共通の位置の可逆なピボットを確保する。近接する四ブロックでランクが増さなければ、ピボットを介する分解が行と列の変更に沿って貼り合わさり、全体が次元 $k$ を経由してしまう。
If an enlargement raises $h(L,R)=k$, adding at most one axis on each side already raises it. A generic interpolation makes the same pivot positions invertible in every block. Without a local increase, factorizations through these pivots agree across adjacent rectangles. Propagating changes of one row or column coordinate then factors the whole matrix through dimension $k$.
=h(L+i,R+j)>k||\Longrightarrow\quad i\in S\ \Rightarrow\ j\in S
従ってランク $k$ の切断は強制配置と含意で記述できる。強連結成分を縮め、選択した極大ブロックを削除すると、成功した鎖は短い鎖へ射影される。難しいのは逆向きで、ブロックの途中に生じる切断を制御する必要がある。
Thus forced placements and implications describe the rank-$k$ cuts between the witnesses. Collapse strongly connected components. Deleting selected maximal blocks projects a feasible chain to a shorter one. Reversing the projection requires control of every intermediate cut inside a block.

332 復元に必要な情報を作用の型に絞る / Recover a deleted block from the type of an action
幅4では異なる極大ブロックの行列が可換になる。177個あれば生成に要する高々15個を除き、左右の十分な個数の完全なブロックがそれぞれ同じ可換代数を張る部分族を抽出できる。途中まで読んだブロックが $t>0$ 個なら、切断上に次元 $n$ の忠実な作用が生じる。
At width four, matrices belonging to different maximal blocks commute. From 177 blocks set aside at most 15 generators and extract a family for which sufficiently many intact blocks on either side span the same commutative algebra. With $t>0$ partially read blocks, a faithful action of dimension $n$ appears at the cut.
=n+t\le4,\qquad \dim\mathcal A\le n\le3
代数の次元が4以上なら通過できない。次元2か3なら作用の型は有限で、次元3で必要な型の変化は双対正則から正則への一度に限られる。従って、他の複数のブロックが許す型を全て許す一つを先に削除できる。短い解の中で型が変わらず通過した仲間を取り出し、同じ型の内部順序で二つを続けて戻す。
An algebra of dimension at least four bars passage. In dimensions two and three only finitely many types matter. In dimension three the only possible switch is from dual regular to regular, at most once. Delete in advance a block admitting all the types of several companions. In any shorter solution one companion crosses without a switch. Remove it and insert the two consecutively using stored orders of their common type.

689 分岐する状態だけを数える / Count only the branching targets
一つの削除に帰着しない場合にも極大ブロックの代表は高々176個、ランクを証言する軸は左右各3個で足りる。従って分岐する状態の記述長は軸数によらず有界で、同じ区間を再利用する表は多項式個の行を持つ。成功した鎖の隣接する切断で基底を取り直せば、各ボンドを同時に最小化できる。
Even when no single deletion settles a target, 176 maximal-block representatives and three witness axes per side suffice. The number of axis names in a branching state is bounded independently of the order, giving polynomially many rows with reuse of subintervals. Changing bases between consecutive cuts of the recovered chain minimizes all bonds simultaneously.

911 幅5で容量制約が現れる / How a capacity constraint appears at five
3-PARTITION の各品目と容量を表す経路を三色のマッチングで作る。端点を分離する中央切断で、色 $c$ の横断辺数を $b_c$ とすると直和分解から
Encode the items of 3-PARTITION and a path recording bin capacities by three colored matchings. Endpoint guards force a consistent separation on central cuts. Writing $b_c$ for the crossings of color $c$, the direct sum gives
=r(S)=2^{b_0}+2^{b_1}+2^{b_\nu}.
幅5で二辺が横断するなら異色に限る。品目の処理中は区切りを越えられず、交互に現れる色が重さ $a_i$ ごとに少なくとも $2a_i$ 回の進行を強いる。各区間の長さは $2B$ で、総和から全て等号になる。逆に分割から二経路を交互に読む順序が作れる。入力自体は幅6の決定性二値テンソルトレインで書け、独立なラベルを追加すれば境界は任意の固定幅 $b\ge5$ に移る。
Two crossings at width five must have different colors. An active item cannot cross a separator, and alternating color demands force at least $2a_i$ advances for weight $a_i$. Each bin has length $2B$, so total weight forces equality throughout. Conversely a packing specifies an interleaving. The input itself admits a deterministic binary train of width six. Adding independent labels shifts the gap to every fixed $b\ge5$.
`);

Proofs.add('circuits','b19c30454842c62370e2bdadefb50136da3f4748',{"tree": "paper/tree.tex", "composition": "paper/composition.tex"},String.raw`
木では一つの頂点集合が二つの資源の下界を同時に達成する。命令の再利用まで許すと、単独なら棄却したはずの計算手順が最適解に戻ってくる。
On a tree one set of vertices attains two resource bounds simultaneously. Reusable instructions bring back derivations that would lose every comparison in isolation.

tree:59 消去を許したまま共有空間を取り出す / Isolate the common subspace despite cancellation
行 $i$ の専用ゲート数を $g_i$、許す係数誤りを $e_i$ とする。共有出力のうち辺座標だけを零にして専用回路を再評価する。元の出力との差 $q_i$ は共有出力の辺射影の張る空間に属する。変更後の出力の台は高々 $g_i+1$ で、共通座標を失えば誤りを一つ使う。従って根からの道の指示ベクトルに対し
Give row $i$ a private budget of $g_i$ gates and $e_i$ coefficient errors. Recompute it after zeroing only the edge coordinates of the shared outputs. The difference $q_i$ belongs to their projected span. The modified output has support at most $g_i+1$, and missing the common coordinate already costs one error. For the root path vector this gives
=\|p_{v_i}-q_i\|_0\le r_i=g_i+e_i.

tree:30 球の各層で関係式を切る / Cut a dependence at every radius
根を避ける互いに素な球 $B(v_i,r_i)$ を取る。非自明な関係式があれば、対応する道の線形結合は各中心に非零の流入を持つ。半径を零から増やすと、各球内で $r_i$ 本の異なる辺に加え、少なくとも一本は全ての球の内部を外れる。誤りの総数ではこの台を消せないので、対応する $q_i$ は独立である。
Take disjoint balls $B(v_i,r_i)$ missing the root. A dependence would induce a combination of paths with nonzero net inflow at each participating center. The successive spherical cuts force $r_i$ distinct internal edges in each ball and at least one further edge internal to none. The error budget cannot cancel this entire support. Thus the corresponding $q_i$ are independent.

tree:44 同じ中心で二つの下界を達成する / A single choice meets both lower bounds
根に最も近い点が最深の球から、その点を選んで貫いた球を消す。記録された球は互いに素だから、選点集合 $C$ の大きさは共有空間の次元以下である。さらに選点のうち子孫側の極大点に対応する行 $J$ だけで回路の台を逆にたどる。末尾の道は互いに素であるから、共有ゲート数 $h$ に対し
Select the deepest of the tops of the remaining balls and delete all balls it hits. The recorded balls are disjoint, bounding the number of centers by the shared dimension. Trace circuit supports backwards for just those rows $J$ whose selected tops have no selected descendant. Their terminal segments are disjoint, so with $h$ shared gates
=|U(C)|+\sum_{i\in J}r_i||=\Big|\bigcup_{i\in J}[o,v_i]\Big|\le h+\sum_{i\in J}r_i.
逆に $U(C)$ の各辺で一度ずつ加算し、最寄りの中心か根から専用回路で道を補えばよい。
Conversely, add once per edge of $U(C)$ and correct each path from its nearest center or the root.

composition:16 呼出しの途中で文法を分割する / Split the grammar inside a call
再利用する命令が生成規則の境界をまたぐとき、左右の部分木を独立に価格付けできない。呼出しの未消費の接尾辞を状態に取り、各部分木に入口と出口の状態、トークン数、資源量を添える。連結では中間状態の一致を課して最小和畳み込みを行う。名前の採否を最初から最後の使用可能課題までだけ保持すれば、同時に生きる名前が最大 $w$ 個のとき、辞書の選択に必要な部分集合は高々 $2^w$ 通りになる。
A phrase can straddle two productions. Carry the unconsumed suffix of a call as a state, and tabulate each subtree by entry and exit states, tokens and resources. Concatenation is min-plus convolution with a common intermediate state. Remember each dictionary decision only from its first to last eligible task. With at most $w$ live names, at most $2^w$ subsets need be tracked alongside the budget.
`);
