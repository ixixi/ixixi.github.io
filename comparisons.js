// Each pair and its captions refer to the same model used by rangeSample.
// A single shared mathematical label is typeset in both languages.
const comparisons={
  circuits: {
    "values": [
      [
        1
      ],
      [
        7
      ]
    ],
    "labels": [
      "c=1",
      "c=7"
    ],
    "title": [
      "計算量と保存する命令数の重み",
      "Pricing arithmetic and stored instructions"
    ],
    "context": [
      "入力を変えて繰り返し実行するとき、同じ命令列は一度だけ保存できても、呼び出すたびに演算が必要です。そこで計算手順を比較するには、実行するゲート数と保存する命令数を分けて数えます。",
      "A program can store a sequence once and run it many times on different inputs. Each call still performs arithmetic. A design therefore has two counts, the gates it executes and the instructions it stores."
    ],
    "reading": [
      "1命令の保存を1、1ゲートの実行を $c$ とします。棒の高さは左が個別の手順 $8c+20$、右が命令を共有する手順 $9c+14$ の総費用です。低い方が安くなります。",
      "One stored instruction costs one unit and one gate costs $c$. Compare the heights of the bars for separate code on the left, $8c+20$, and shared code on the right, $9c+14$. The shorter bar costs less."
    ],
    "lesson": [
      "共有すると命令は6個減り、実行は1ゲート増えます。$c=6$ で両者が同額になり、$c=7$ では保存量の小さい方がかえって高くなります。",
      "Sharing saves six instructions and adds a gate. At $c=6$ the costs coincide. At $c=7$ the smaller program costs more."
    ]
  },
  tests: {
    "values": [
      [
        64
      ],
      [
        65
      ]
    ],
    "labels": [
      "d=64",
      "d=65"
    ],
    "title": [
      "全ての切り方を保証する検査数",
      "How many tests certify every cut?"
    ],
    "context": [
      "例えば4軸なら $12\\mid34$ と $13\\mid24$ で同じ成分を異なる行と列に並べます。検査とは一つの並べ方の行列ランクが2以下かを調べることです。先に検査する切り方を選び、どんな入力でも残りの条件が従うようにしたいのです。",
      "For four axes, $12\\mid34$ and $13\\mid24$ place the same entries in different rows and columns. One test checks whether a particular matrix has rank at most two. The cuts must be fixed before the input arrives and work for every input."
    ],
    "reading": [
      "各軸の次元を2に固定します。上の数は左右の交換を除いた全分割数 $2^{d-1}-1$。塗った線の本数が必要数の下限で、白抜きも含めた本数が十分と分かる検査数です。",
      "Every axis has size two. The number above the marks counts all $2^{d-1}-1$ nontrivial cuts up to reversal. Solid marks give a necessary count. Include the hollow ones for a count known to suffice."
    ],
    "lesson": [
      "64軸では15個が必要十分です。65軸ではどの15個も失敗します。上限の33個を最小と断定することはできません。",
      "Fifteen is sharp for 64 axes. At 65 every set of fifteen fails. The upper bound of 33 leaves the precise minimum open here."
    ]
  },
  gaps: {
    "values": [
      [
        2
      ],
      [
        3
      ]
    ],
    "labels": [
      "q=2,\\ d=4",
      "q=3,\\ d=5"
    ],
    "title": [
      "行列ランクを固定したときに取り得るテンソルランク",
      "Which tensor ranks remain possible?"
    ],
    "context": [
      "各軸のベクトルを一つずつ選び、その成分の積を全成分に並べたものを単純テンソルと呼びます。元のテンソルを単純テンソルの和で表す最小項数がテンソルランクです。どの行列化のランクもこの数以下ですが、逆向きの制約には体の大きさが効きます。",
      "A simple tensor takes one vector per axis and multiplies the selected coordinates. Tensor rank counts the fewest such products that sum to the given tensor. Every matrix flattening has rank at most that number. The reverse constraint depends on the field."
    ],
    "reading": [
      "全行列化のランクを2以下に制限し、初めて空白が生じる軸数 $d=q+2$ に合わせます。各円の数字はテンソルランクです。白抜きは実現不能、橙は最大の実現値です。",
      "Keep every flattening rank at most two and set the order to $d=q+2$, the first order with a gap. Each circle represents a tensor rank. Hollow ranks are impossible. Orange marks the highest attainable rank."
    ],
    "lesson": [
      "2元体ではランクが4から6へ飛びます。3元体では5の次が8となり、6と7が抜けます。最大値だけではこの制約を表せません。",
      "Over two elements the ranks jump from four to six. Over three they jump from five to eight, skipping six and seven. A maximum alone would miss this restriction."
    ]
  },
  fields: {
    "values": [
      [
        3,
        3,
        4
      ],
      [
        3,
        3,
        5
      ]
    ],
    "labels": [
      "n=d=3,\\ q=5",
      "n=d=3,\\ q=7"
    ],
    "title": [
      "乗算公式の下限を達成できる体の大きさ",
      "When a field has enough evaluation directions"
    ],
    "context": [
      "有限体の次数 $d$ の拡大では、元を次数が $d$ 未満の多項式で表せます。$n$ 個の多項式を掛けた結果は次数が高々 $n(d-1)$ です。別々の点で値を掛け、補間してから拡大体の元に戻す方法が考えられます。",
      "Represent an element of a degree-$d$ finite field extension by a polynomial of degree below $d$. Multiplying $n$ such polynomials gives degree at most $n(d-1)$. One can multiply evaluations at distinct points, interpolate the product and reduce it back into the extension."
    ],
    "reading": [
      "左の棒は基礎体の $q$ 個の点に無限遠点を加えた $q+1$ 個の方向です。右の棒は必要な $1+n(d-1)$ 個です。まず入力数と次数を3に固定して基礎体を変えます。",
      "The left bar counts the $q$ field elements plus the point at infinity. The right bar gives the required $1+n(d-1)$ directions. Start with three inputs of degree-three extension elements and vary the base field."
    ],
    "lesson": [
      "必要な7方向に対して、5元体では6方向、7元体では8方向です。論文の分類により、方向の不足は他の最短公式を探しても回避できません。",
      "Seven directions are required. The two fields supply six and eight. The classification shows that a shortage rules out every formula of that minimum length."
    ]
  },
  paths: {
    "values": [
      [
        6
      ],
      [
        12
      ]
    ],
    "labels": [
      "r=6",
      "r=12"
    ],
    "title": [
      "行列化の制約下でも必要になる積の項数",
      "A lower bound on the number of products"
    ],
    "context": [
      "複素境界ランクが $s$ 以下とは、複素ベクトルのテンソル積を高々 $s$ 項足したもので、誤差をいくらでも小さくできることです。全ての切り方で行列ランクが小さいとき、この近似にも少ない項で済むかを考えます。",
      "Complex border rank at most $s$ means that sums of at most $s$ products of complex vectors approach a tensor arbitrarily closely. If every matrix cut has low rank, how many products could still be necessary?"
    ],
    "reading": [
      "横軸は全行列化に課すランク上限 $r$、縦軸はその条件を満たすテンソルのうち最悪の場合に必要な項数の下限です。各点では二値の軸を $r-2$ 本使います。",
      "The horizontal axis gives the rank cap $r$ on every flattening. The vertical axis gives a lower bound on the worst possible border rank. Each highlighted point concerns a construction on $r-2$ binary axes."
    ],
    "lesson": [
      "$r=6$ で少なくとも3項、$r=12$ で少なくとも16項を要する例が存在します。選択した点が示すのは存在が保証された難しい例の下限です。",
      "Some tensor requires at least three terms for $r=6$, and some tensor requires at least sixteen for $r=12$. The guarantee concerns the existence of difficult examples."
    ]
  },
  minima: {
    "values": [
      [
        2
      ],
      [
        4
      ]
    ],
    "labels": [
      "k=2",
      "k=4"
    ],
    "title": [
      "ブロックを特定するための観測点",
      "Sampling enough values to identify blocks"
    ],
    "context": [
      "各列について基底に含まれる確率を一つ書きます。各確率を同じ指数でべき乗して足すと、列の順序を忘れても、異なる確率とその重複度の情報が残ります。指数を変えた複数の和から、その情報を復元する逆問題です。",
      "Write down the inclusion probability of each column. Raising them to a common power and summing loses the column order but retains information about the distinct probabilities and their multiplicities. Reconstruction uses these sums at several exponents."
    ],
    "reading": [
      "正のブロックの個数の上限を $k$ とします。横の線は観測位置を表し、印一つがその位置での正確な値一つです。等間隔の配置は例で、定理で重要なのは位置が互いに異なることです。",
      "Let $k$ bound the number of positive blocks. Each mark along the axis stands for one exact function value at a sampling position. The equal spacing is illustrative. Distinctness matters for recovery."
    ],
    "lesson": [
      "上限が2から4に増えると必要十分な点数は4から8へ増えます。必要性は非負有理数の位置をあらかじめ固定して全ての候補を復元する場合の主張です。",
      "Changing the cap from two to four brings the sharp count from four to eight. Necessity concerns uniform recovery with fixed nonnegative rational sampling positions."
    ]
  },
  digits: {
    "values": [
      [
        64
      ],
      [
        65
      ]
    ],
    "labels": [
      "q=64",
      "q=65"
    ],
    "title": [
      "入力次元と出力次元の間に生じる損失",
      "How much label dimension can survive?"
    ],
    "context": [
      "変換前の共有ラベル次元を $q$、変換後を $p$ と書きます。同じ次元を保てるとは $p=q$ を実現できることです。使える二つの写像を桁ごとに分離する制約を保ち、語の長さだけを増やしたときの影響を見ます。",
      "Write $q$ for the input label dimension and $p$ for the output dimension. A lossless construction achieves $p=q$. Keep the separation between digit positions in the two maps and consider increasing the word length."
    ],
    "reading": [
      "左の棒は4桁で構成できる値 $q$ です。右は5桁以上で不等式 $64p\\le63q$ が許す最大の整数です。この上限の達成可能性は図では仮定していません。",
      "The left bar is the achieved dimension $q$ at four digits. The right bar is the largest integer allowed by $64p\\le63q$ at five or more digits. Attainability of that ceiling is left unspecified."
    ],
    "lesson": [
      "入力を64から65へ増やしても右の上限は63のままです。出力次元は整数なので、最低限の損失が1から2に増えます。",
      "Raising the input from 64 to 65 leaves the ceiling at 63. Since the output dimension is integral, the unavoidable loss rises from one to two."
    ]
  },
  error: {
    "values": [
      [
        41
      ],
      [
        42
      ]
    ],
    "labels": [
      "k=41",
      "k=42"
    ],
    "title": [
      "64階で相対誤差が10%を下回る境界",
      "Crossing ten percent relative error at order 64"
    ],
    "context": [
      "項数を増やすと許される近似の集合は広がります。ただし、その集合が極限を含むとは限りません。達成できる誤差をどこまでも小さくした先の値を下限と呼びます。下限より少し大きな誤差なら、その誤差以内に入る近似が必ず存在します。",
      "More terms enlarge the class of approximations. A limit of allowed approximations may lie outside the class. The infimum is the lower edge of the achievable errors. Any tolerance strictly above it can be met, even if the edge itself cannot."
    ],
    "reading": [
      "横軸は実数の積の項数 $k$、縦軸は相対誤差の下限です。定理の右辺は二乗誤差を与えるため、曲線にはその平方根を使います。橙の点と高さ $0.1$ の破線を比べます。",
      "The horizontal axis counts real product terms $k$. The curve gives the infimum of relative error. Take the square root of the theorem’s binomial tail because the theorem gives squared error. Compare the orange point with the dashed line at $0.1$."
    ],
    "lesson": [
      "41項では下限自体が目標より高く、42項では目標より低くなります。従って42項で10%を切れます。この結論には下限を達成する最適解は必要ありません。",
      "At 41 terms the infimum exceeds the tolerance. At 42 it falls strictly below it. This proves that 42 terms suffice without requiring a minimizer at the infimum."
    ]
  },
  nodes: {
    "values": [
      [
        0
      ],
      [
        0.4
      ]
    ],
    "labels": [
      "a=0",
      "a=0.4"
    ],
    "title": [
      "中央の根を動かすときの最小の傾き",
      "The smallest absolute slope as a root moves"
    ],
    "context": [
      "根の間隔を一斉に広げるだけでも傾きは大きくなります。配置の効果を調べるため、根の二乗和を1に固定します。補間では根での導関数の逆数が現れるので、最も小さい絶対値が大きな係数を生みます。",
      "Simply scaling the roots apart increases the slopes. Fixing the sum of squared roots at one isolates the effect of configuration. Reciprocals of the derivatives occur in interpolation, so a small absolute derivative produces a large coefficient."
    ],
    "reading": [
      "中央の根を $a$、両端を $\\pm\\sqrt{(1-a^2)/2}$ とする三次多項式のグラフです。横軸は $x$、縦軸は $\\omega(x)$。三つの交点のうち傾きの絶対値が最小の点を橙で示します。",
      "For middle root $a$, the two outer roots are $\\pm\\sqrt{(1-a^2)/2}$. The graph plots the cubic $\\omega(x)$ against $x$. Orange marks a root where the absolute derivative is smallest."
    ],
    "lesson": [
      "中央の根での傾きの絶対値は $(1-3a^2)/2$ です。$a=0$ のときの $0.5$ が、右の根に近づけた $a=0.4$ では $0.26$ まで下がります。",
      "At the middle root the absolute slope is $(1-3a^2)/2$. Moving it closer to the right root reduces the value from $0.5$ at the center to $0.26$ at $a=0.4$."
    ]
  },
  symmetry: {
    "values": [
      [
        6
      ],
      [
        7
      ]
    ],
    "labels": [
      "k=6",
      "k=7"
    ],
    "title": [
      "同じ最適テンソルを表す分解の自由度",
      "How many decompositions represent one optimum?"
    ],
    "context": [
      "まず係数に上限を置いて誤差を最小にし、得られたテンソルを一つ固定します。次に上限を緩め、和の値を全成分で変えずに、各項を連続的に動かせるかを調べます。項の順番や符号の相殺による違いは同一視します。",
      "First minimize error with a coefficient cap and fix one optimal tensor. Then relax the cap and ask whether the factors can vary continuously while every entry of their sum stays fixed. Reordering terms and compensating sign changes count as the same decomposition."
    ],
    "reading": [
      "階数を $d=12$ とし、初めの上限は十分大きいとします。横軸は積の項数 $k$。各棒の高さは分解を局所的に動かせる独立なパラメータ数 $\\max(0,2k-13)$ です。",
      "Fix order $d=12$ and take a sufficiently large initial cap. For each term count $k$ on the horizontal axis the bar gives the number $\\max(0,2k-13)$ of local parameters in a decomposition."
    ],
    "lesson": [
      "6項では $12\\ge 2k-1$ で、本質的に一意です。7項ではこの不等式が逆転し、同じ和を与える分解が少なくとも一つの連続パラメータを持ちます。",
      "With six terms, $12\\ge 2k-1$ and the decomposition is essentially unique. With seven terms the inequality reverses and a continuous parameter appears for the same sum."
    ]
  },
  breaking: {
    "values": [
      [
        0.5
      ],
      [
        1
      ]
    ],
    "labels": [
      "A=0.5",
      "A=1"
    ],
    "title": [
      "各項に対称性を要求したときの追加誤差",
      "The extra error from symmetric factors"
    ],
    "context": [
      "積の一項を $u_1\\otimes\\cdots\\otimes u_d$ と書くと、対称冪は同じ単位ベクトルを全軸に使う $u^{\\otimes d}$ です。元の配列が軸の入れ替えで変わらなくても、近似の各項にもこの制約を課してよいかは別途調べる必要があります。",
      "A product term has the form $u_1\\otimes\\cdots\\otimes u_d$. A symmetric power $u^{\\otimes d}$ uses the same unit vector on every axis. Symmetry of the target array alone leaves open how this restriction affects the quality of approximation."
    ],
    "reading": [
      "階数18、振幅1、3項で比較します。横軸は係数の絶対値の上限 $A$。縦軸は対称冪に制限したときの最小二乗誤差と、自由に因子を選んだときの最小二乗誤差の差に対する下界 $A^2/100$ です。",
      "Use three terms at order 18 and unit amplitude. The horizontal axis is the coefficient cap $A$. The curve $A^2/100$ is a strict lower bound on the difference in minimum squared errors between symmetric powers and unrestricted factors."
    ],
    "lesson": [
      "上限を2倍にすると、保証される差の下界は4倍です。曲線より上のどこに実際の差があるかまでは、この評価式からは決まりません。",
      "Doubling the cap quadruples the guaranteed lower bound. The estimate leaves open how far above the curve the actual gap lies."
    ]
  },
  joint: {
    "values": [
      [
        4
      ],
      [
        16
      ]
    ],
    "labels": [
      "d=4",
      "d=16"
    ],
    "title": [
      "一つの共通近似に対する誤差保証と軸数",
      "How the joint error bound depends on the order"
    ],
    "context": [
      "切り方ごとに、ランクが $n$ 以下になるテンソル全体を一つの集合と見ます。個別の近似が与えるのは各集合までの距離の上限です。全ての条件を満たす一つの近似を求めるには、これらの集合の共通部分までの距離を抑える必要があります。",
      "Each cut defines a set of tensors whose matrix has rank at most $n$. Separate approximations bound the distance to each set. A single approximation valid for all cuts requires a bound on the distance to their intersection."
    ],
    "reading": [
      "ランク上限 $n$ と各行列化の誤差上限 $\\varepsilon>0$ を固定します。横軸は軸数 $d$、縦軸は理論上の上限を4軸での値で割った $\\sqrt{d/4}$ です。未知の定数が比から消えます。",
      "Hold the rank cap $n$ and individual tolerance $\\varepsilon>0$ fixed. The horizontal axis is the order $d$. Dividing the theoretical bound by its value at order four cancels the unknown constants and leaves $\\sqrt{d/4}$ on the vertical axis."
    ],
    "lesson": [
      "軸数を4から16にすると上限は2倍です。特定の入力に対する近似誤差を求めるには、入力自体の情報が必要です。",
      "The bound doubles between orders four and sixteen. The error on a particular tensor also depends on its entries."
    ]
  },
  cycles: {
    "values": [
      [
        3
      ],
      [
        6
      ]
    ],
    "labels": [
      "n=3",
      "n=6"
    ],
    "title": [
      "部分集合の包含関係だけでできる閉路",
      "A cycle induced by subset inclusion"
    ],
    "context": [
      "閉路では最後と最初の頂点も隣り合います。誘導閉路であるためには、閉路を一周する辺を全て描いた後に、選んだ頂点間で描き忘れた辺が一本もないことが必要です。これは選んだ部分集合の包含関係から検査できます。",
      "In a cycle the last vertex is also adjacent to the first. A cycle is induced if drawing just its successive edges accounts for every adjacency among the chosen vertices. Inclusion of the selected subsets gives a direct check."
    ],
    "reading": [
      "白い頂点は1元集合、濃い頂点は2元集合です。例えば $\\{1,2\\}$ の濃い頂点に注目し、線の両端が $\\{1\\}$ と $\\{2\\}$ だけであることを確認します。",
      "White vertices are singletons and dark vertices are pairs. At the vertex $\\{1,2\\}$, check that the two incident edges lead precisely to $\\{1\\}$ and $\\{2\\}$."
    ],
    "lesson": [
      "要素数を増やしても各対に含まれる1元集合は二つだけです。これで長さ $2n$ の誘導閉路が得られます。定理の中心はさらに大きい集合を含む二つの層での構成です。",
      "Each pair still contains exactly two selected singletons as the ground set grows. This gives an induced cycle of length $2n$. The main construction treats adjacent layers with much larger subsets."
    ]
  },
  arrays: {
    "values": [
      [
        1
      ],
      [
        3
      ]
    ],
    "labels": [
      "t=1",
      "t=3"
    ],
    "title": [
      "置換を重ねたときの和集合の大きさ",
      "Counting occupied cells across permutations"
    ],
    "context": [
      "全置換の点を重複込みで数えると常に $t(q+1)$ 個です。同じマスが複数の置換で使われると和集合は小さくなります。二つずつ取り出したときの一致数の制約が、全体の重複をどこまで許すかが問題です。",
      "Counting with multiplicities gives $t(q+1)$ points. Repeated use of a cell makes the union smaller. The problem is to convert a pairwise restriction on coincidences into a bound on overlap across the entire collection."
    ],
    "reading": [
      "$q=5$ とし、行番号を列番号に写す置換から始めます。次の置換では全ての点を右へ1列ずつずらし、右端の次は左端に戻します。最後に加えた6点を橙で示します。",
      "Set $q=5$ and start with the identity permutation. Each new permutation shifts the dots one column to the right, wrapping at the edge. Orange marks the six dots of the last permutation."
    ],
    "lesson": [
      "この例では3個の置換が18マスを占めます。一致が全くない場合を基準にすると、論文が許す2か所までの一致によって占有数がどれだけ減り得るかを考えられます。",
      "Here three permutations occupy eighteen cells. This disjoint case gives a reference for how much smaller the union can be when up to two coincidences per pair are allowed."
    ]
  },
  signs: {
    "values": [
      [
        11
      ],
      [
        12
      ]
    ],
    "labels": [
      "N=11",
      "N=12"
    ],
    "title": [
      "対称性を保つ整数リフトのランク",
      "Rank cost of an invariant integer lift"
    ],
    "context": [
      "置き換え後にも行と列の要素名を同時に変えて値が変わらないことを求めると、複数のマスで整数の選び方が連動します。各符号行列ごとに達成できる最小ランクを取り、その値が最も大きい場合を比べます。",
      "Requiring simultaneous relabeling of rows and columns to preserve the lift ties the integer choices in different cells together. Minimize the rank separately for each sign matrix, then compare the worst of those minima."
    ],
    "reading": [
      "差分次数2のクラスです。棒の高さは左が対称性を保つ場合、右が合同条件だけを残す場合の最悪値です。隣り合う奇数と偶数で、左右の高さの差を比べます。",
      "Use the order-two difference class. The left bar gives the worst minimum under symmetry. The right bar keeps just the congruence constraints. Compare the gap for consecutive odd and even sizes."
    ],
    "lesson": [
      "$N=11$ では両方とも112です。$N=12$ では134と129で、差は $N/2-1=5$ です。この差の有無は偶奇で決まります。",
      "Both costs are 112 for $N=11$. For $N=12$ they are 134 and 129, a difference of $N/2-1=5$. Parity determines whether there is a gap."
    ]
  },
  degree: {
    "values": [
      [
        2
      ],
      [
        4
      ]
    ],
    "labels": [
      "B=2",
      "B=4"
    ],
    "title": [
      "二階差分がゼロでも定数にならない区間",
      "A finite interval with zero second differences"
    ],
    "context": [
      "隣接する値の差を並べ、それをもう一度繰り返すと二階差分になります。値が毎回1ずつ増えると二階差分は0です。整数値の大きさに上限があると、この単調な増加を続けられる区間には限界が生じます。",
      "Taking differences of neighboring values twice gives second differences. An increase of one at each step gives zero second differences. A bound on the integer values limits how long that steady increase can continue."
    ],
    "reading": [
      "横に添字、縦に $f(j)=j-B$ の値を取ります。濃い点は $-B\\le f(j)\\le B$ を満たし、最後の橙の点で初めて上限を超えます。",
      "Read the index horizontally and $f(j)=j-B$ vertically. The dark points satisfy $-B\\le f(j)\\le B$. Orange marks the first value outside the range."
    ],
    "lesson": [
      "上限が2なら5項、4なら9項まで非定数の一次式が残ります。定理で区間の長さを仮定する理由を、この具体例から確認できます。",
      "With bounds two and four the nonconstant linear sequence survives for five and nine terms respectively. This example explains why the length of the interval enters the hypotheses."
    ]
  },
  floors: {
    "values": [
      [
        1
      ],
      [
        2
      ]
    ],
    "labels": [
      "r=7/5",
      "r=5/2"
    ],
    "title": [
      "べき乗を計算してから整数部分を取る",
      "Taking the floor after exponentiation"
    ],
    "context": [
      "例えば $r=7/5$ で $\\xi=1$ のとき、最初の値は1でも3項目は $\\lfloor343/125\\rfloor=2$ です。各段階で整数部分だけを次に渡すと、捨てた小数部分が以後の積に寄与せず、別の数列になります。",
      "At $r=7/5$ and $\\xi=1$ the first value is one, yet the third is $\\lfloor343/125\\rfloor=2$. Feeding the rounded integer into the next step would discard a fractional part that contributes to later powers and produce a different sequence."
    ],
    "reading": [
      "$\\xi=1$ に固定し、$\\lfloor r^n\\rfloor$ の最初の12項を左上から行ごとに読みます。白は1、濃い色が素数、橙が合成数です。分子と分母をそれぞれ整数のままべき乗してから割ります。",
      "Hold $\\xi=1$ fixed. Read the first twelve terms of $\\lfloor r^n\\rfloor$ by rows from the upper left. White denotes one, dark denotes prime and orange denotes composite. Numerator and denominator are powered exactly before division."
    ],
    "lesson": [
      "$r=7/5$ では初めて橙になるのは7項目の10です。$r=5/2$ では2項目の6です。全ての初期値での無限回の出現は、論文で有限の遷移を調べて導く結論です。",
      "The first composite shown is ten at index seven for $r=7/5$, and six at index two for $r=5/2$. The proof of infinitely many occurrences for every positive starting value uses a finite analysis of transitions."
    ]
  },
  pisot: {
    "values": [
      [
        9
      ],
      [
        27
      ]
    ],
    "labels": [
      "n=9",
      "n=27"
    ],
    "title": [
      "最近整数への距離と切り捨ての向き",
      "Distance to an integer and the direction of rounding"
    ],
    "context": [
      "べき乗 $a^n$ に最も近い整数を $m$ と書きます。$a^n$ が $m$ のすぐ上なら床は $m$、すぐ下なら $m-1$ です。共役のべきの和が小さくなることに加え、その和の符号が合成数の議論に関係します。",
      "Write $m$ for the nearest integer to $a^n$. The floor is $m$ just above that integer and $m-1$ just below. Both the shrinking magnitude and the sign of the sum of conjugate powers matter for the argument on composites."
    ],
    "reading": [
      "$a$ は $x^3=x+1$ の実根です。横軸は連続する指数 $n$、縦軸は $\\lvert a^n-m\\rvert$ です。二つのボタンは論文が扱う部分列 $n=3^j$ の点を選びます。下の数値で差の符号も確認できます。",
      "Use the real root $a$ of $x^3=x+1$. Plot consecutive exponents $n$ horizontally and $\\lvert a^n-m\\rvert$ vertically. The buttons select two members of the subsequence $n=3^j$. The readout also gives the sign."
    ],
    "lesson": [
      "9乗は13の下にあり床は12です。27乗は1983の上にあり床も1983です。距離のグラフだけで失われる上下の情報がここで効きます。",
      "The ninth power lies below 13, giving floor 12. The twenty-seventh lies above 1983 and its floor is 1983. This is the directional information lost in an absolute distance."
    ]
  },
  mills: {
    "values": [
      [
        0
      ],
      [
        2
      ]
    ],
    "labels": [
      "k=0",
      "k=2"
    ],
    "title": [
      "3乗の反復が素数条件を保つ仕組み",
      "Why cubing preserves the prime conditions"
    ],
    "context": [
      "$x$ に対する条件を $p_j=\\lfloor x^{3^j}\\rfloor$ が全ての $j\\ge1$ で素数になることと書きます。関数を一度適用した点に対する各条件が、元の無限列のどの条件に一致するかを追います。",
      "For a point $x$ write $p_j=\\lfloor x^{3^j}\\rfloor$. Every $p_j$ with $j\\ge1$ must be prime. To see what cubing does, identify which original condition supplies each condition at the new point."
    ],
    "reading": [
      "各円は元の素数条件です。$k$ 回3乗した値 $y=x^{3^k}$ では $\\lfloor y^{3^j}\\rfloor=p_{j+k}$ です。白は読み飛ばす条件、矢印は新しい最初の条件です。",
      "Each circle represents an original prime condition. After $k$ cubings, $y=x^{3^k}$ gives $\\lfloor y^{3^j}\\rfloor=p_{j+k}$. White circles show skipped conditions and the arrow shows where the new sequence begins."
    ],
    "lesson": [
      "2回3乗すると $p_3$ から始まります。これで3乗の反復が集合を保つことが分かります。他の非定数解析関数が排除される理由には論文の剛性定理が必要です。",
      "Two cubings start the new list at $p_3$. This proves preservation by iteration. Excluding all other nonconstant analytic maps is the content of the rigidity theorem."
    ]
  },
  fourier: {
    "values": [
      [
        10
      ],
      [
        60
      ]
    ],
    "labels": [
      "L=10",
      "L=60"
    ],
    "title": [
      "短い被覆区間に与える重み",
      "How a cover weights short intervals"
    ],
    "context": [
      "集合を短い区間で覆い、各区間の長さ $r$ の代わりに重み $h(r)$ を足します。区間をどんどん短くしながら、全ての覆い方でこの和をどこまで下げられるかを見るのがハウスドルフ測度の考え方です。",
      "Cover the set by short intervals and assign a cost $h(r)$ to each interval of length $r$. Take the infimum of total cost over all covers subject to a length limit, then send the limit to zero. This is the construction behind Hausdorff measure."
    ],
    "reading": [
      "横軸は $L=\\log(1/r)$ です。右へ行くほど区間は短くなります。縦軸は $\\log_{10}(h(r)/r)$ で、1段増えるごとに普通の長さに対する補正倍率が10倍になります。",
      "The horizontal axis is $L=\\log(1/r)$, so intervals get shorter to the right. The vertical axis gives $\\log_{10}(h(r)/r)$. A rise of one unit means a tenfold increase in the correction to ordinary length."
    ],
    "lesson": [
      "$L=10$ と $60$ で倍率の差を見てください。長さだけで測ると測度が消える集合に、より短い区間ほど相対的に大きい重みを付けます。",
      "Compare the multipliers at $L=10$ and $60$. On a set of zero ordinary length this gauge gives shorter intervals a progressively larger weight relative to length."
    ]
  },
  transfer: {
    "values": [
      [
        0.25
      ],
      [
        0.75
      ]
    ],
    "labels": [
      "\\theta=1/4",
      "\\theta=3/4"
    ],
    "title": [
      "平方のうち整数部分を因子にもつ項",
      "Isolating a factor of the integer part in a square"
    ],
    "context": [
      "$X=P+\\theta$ と整数部分と小数部分に分けます。$X^2$ を展開すれば、$P$ を因子に持たない項は $\\theta^2$ だけです。合同条件と正確な等式を結ぶ補正が、低い次数でどのように生じるかを見ます。",
      "Split $X=P+\\theta$ into integer and fractional parts. In the expansion of $X^2$ the only term without a factor $P$ is $\\theta^2$. This gives a low-degree instance of the correction behind the transfer to an exact identity."
    ],
    "reading": [
      "辺の長さが $X$ の正方形で $P=3$ を固定します。濃い正方形の面積は $P^2$、橙の長方形は各 $P\\theta$、右下の白い部分が $\\theta^2$ です。",
      "In a square of side $X$, keep $P=3$ fixed. The dark square has area $P^2$. Each orange rectangle has area $P\\theta$. The white corner has area $\\theta^2$."
    ],
    "lesson": [
      "小数部分を3倍にすると白い部分は9倍になります。この面積を引けば残りは常に $P(P+2\\theta)$ です。",
      "Tripling the fractional part multiplies the white area by nine. Removing that area always leaves $P(P+2\\theta)$."
    ]
  },
  products: {
    "values": [
      [
        1
      ],
      [
        3
      ]
    ],
    "labels": [
      "j=1",
      "j=3"
    ],
    "title": [
      "分子と分母で相殺されるべき指数",
      "Cancellation between the numerator and denominator"
    ],
    "context": [
      "床を一度外すと指数の差は $3^j-2(3+9+\\cdots+3^{j-1})=3$ です。従ってこの比は常に $A^3$ になります。各段階で床を取ったときに残る小さなずれが、極限値を変えます。",
      "Temporarily omit the floors. The exponents differ by $3^j-2(3+9+\\cdots+3^{j-1})=3$, making the ratio exactly $A^3$. Taking floors introduces small changes at successive stages which affect the limit."
    ],
    "reading": [
      "$A=3/2$ に固定します。横軸は段階 $j$、縦軸は $P_j/(P_1\\cdots P_{j-1})^2$ です。最初の分母は空積で1です。計算では整数のまま分子と分母を作っています。",
      "Set $A=3/2$. Plot the stage $j$ horizontally and $P_j/(P_1\\cdots P_{j-1})^2$ vertically. The first denominator is the empty product, one. The numerator and denominator use exact integers."
    ],
    "lesson": [
      "初項は3です。第3段階では $P_1=3,\\ P_2=38$ なので、既に5万以上ある $P_3$ を $114^2$ で割ります。この正規化で各段階を同じ尺度で比較できます。",
      "The first value is three. At stage three, $P_1=3$ and $P_2=38$, so the numerator already exceeds 50,000 but is divided by $114^2$. This normalization keeps the stages comparable."
    ]
  },
  returns: {
    "values": [
      [
        0.34
      ],
      [
        0.33
      ]
    ],
    "labels": [
      "\\varepsilon=0.34",
      "\\varepsilon=0.33"
    ],
    "title": [
      "許容誤差をまたぐと最小倍率が飛ぶ理由",
      "Why a small change in tolerance moves the first return"
    ],
    "context": [
      "$x=3/2$ と $g=2$ で、最初の2項だけを整数にするなら $q=9$ で十分です。ところが3項目は $9\\cdot16/81=16/9$ で整数になりません。どの項も同じ許容範囲に入るように、各項の最近整数までの距離の最大値を測ります。",
      "For $x=3/2$ and $g=2$, choosing $q=9$ makes the first two terms integral. The third becomes $9\\cdot16/81=16/9$. To put every term within a common tolerance we measure the maximum of the distances to the nearest integer."
    ],
    "reading": [
      "各行は $q\\left(\\tfrac23\\right)^{2^i}$ の最近整数までの距離です。破線が許容誤差、橙が最大の距離です。全ての棒が線の左か線上に来る最小の正整数 $q$ を毎回計算し直します。",
      "Each row measures the distance from $q\\left(\\tfrac23\\right)^{2^i}$ to the nearest integer. The dashed line is the tolerance. Orange marks the largest distance. Each change finds the least positive $q$ for which every bar ends at or before the line."
    ],
    "lesson": [
      "$q=4$ の最大距離は $\\tfrac13$ です。$0.34$ なら許され、$0.33$ なら外れます。次の候補を一つずつ調べると44まで全て失敗し、45で初めて全条件を満たします。",
      "At $q=4$ the maximum is $\\tfrac13$. This passes at $0.34$ and fails at $0.33$. Every candidate through 44 fails the tighter test. The first success is 45."
    ]
  },
  series: {
    "values": [
      [
        1
      ],
      [
        2
      ]
    ],
    "labels": [
      "m=1",
      "m=2"
    ],
    "title": [
      "項を残す間隔と無理数度",
      "How the spacing of retained terms sets the exponent"
    ],
    "context": [
      "有限部分和は有理数です。次の非零項までの間隔が長いほど、その部分和と無限和の差は小さくなります。近似精度を測るには、差の小ささを部分和の分母の大きさと比較する必要があります。",
      "A partial sum is rational. A longer wait for the next nonzero term can make the remaining tail exceptionally small. Measuring approximation quality also requires relating that tail to the denominator of the partial sum."
    ],
    "reading": [
      "各円は項の番号です。$m$ の倍数だけ係数を1として橙で残し、白い位置は係数を0にします。図の先でも同じ規則を無限に続けます。",
      "Each circle is an index in the series. Orange multiples of $m$ have coefficient one. White indices have coefficient zero. The same rule continues indefinitely beyond the diagram."
    ],
    "lesson": [
      "残る指数の比は $3^m$ で、定理の分母にある指数の和は等比数列の和です。無理数度は $3^m-1$ となり、全項なら2、偶数番目だけなら8です。",
      "The retained exponents grow in the ratio $3^m$. Summing the geometric progression in the theorem gives irrationality exponent $3^m-1$, hence two for the full series and eight for even indices alone."
    ]
  },
  cantor: {
    "values": [
      [
        2
      ],
      [
        8
      ]
    ],
    "labels": [
      "\\tau=2",
      "\\tau=8"
    ],
    "title": [
      "同じ集合の異なる2点、和、差の無理数度",
      "Exponents of two points, their sum and their difference"
    ],
    "context": [
      "無理数度 $\\mu(z)$ は $\\lvert z-p/q\\rvert<q^{-u}$ を無限に多くの有理数が満たすような指数 $u$ の上限です。大きいほど分母に比べて精密な近似ができます。無限大ならどんな有限の指数でもこの条件が成立します。",
      "The irrationality exponent $\\mu(z)$ is the supremum of $u$ for which $\\lvert z-p/q\\rvert<q^{-u}$ holds for infinitely many rationals. A larger exponent permits finer approximations relative to the denominator. An infinite exponent allows every finite value of $u$."
    ],
    "reading": [
      "一つの集合から異なる $x,y$ を選びます。上から各点、和、差の指数を棒の長さで表します。最下段の破線は無限大で、有限の目盛りの外に続きます。",
      "Take distinct points $x,y$ in one set. Read the exponents of the two points, their sum and their difference from top to bottom. The dashed final line represents infinity beyond the finite scale."
    ],
    "lesson": [
      "$\\tau$ を変えるたびに構成する集合が変わります。一つの集合の中ではどの異なる2点にも同じ規則が働き、和の指数が $\\tau$、差の指数が無限大になります。",
      "Changing $\\tau$ selects a different constructed set. Within each set every distinct pair obeys the same rule. Its sum has exponent $\\tau$ and its difference has infinite exponent."
    ]
  }
};
