// Each reading sequence names its objects and the change of assumptions.
const trails=[
 [["数字列と対数の間に多項式関係がないことを示す","Algebraic independence of digit expansions and logarithms"],["係数にできる数を増やすと、独立性を示すのは難しくなります。二つの数の体を分離する定理を軸に、両側の応用を読みます。","Enlarging the coefficient field creates more possible relations. A theorem separating two fields connects the two applications."],[["champer","チャンパーノウン定数の族に円周率を加えても代数的独立性が保たれます。","The concatenation constants remain independent with pi adjoined."],["relative","曲線の周期と、指定された近似を持つ数の体がどう分離するかを見ます。","See why curve periods and controlled perturbations are linearly disjoint."],["tails","積が一方の体に、隣り合う対数の差がもう一方の体に入ります。","Products lie on one side and differences of logarithms on the other."]]],
 [["不変テンソルのランクから微分作用素のスペクトルへ","From ranks of invariant tensors to spectral limits"],["語の位置を同時に置換しても値が変わらないテンソルを考えます。入力全体を張るのに必要な純テンソルの個数から始め、2行の分割に対応する Specht 加群の中で一つの形式の係数列がランクをどう決めるかまで進みます。","Begin with tensors invariant under a common permutation of word positions. Move from the cost of representing an entire family to the rank of one form on a two-row Specht module."],[["invariant","語の文字数を固定し、個別の分解から全入力で共有する順序付き基底へ移ります。","Fix the letter counts and pass from individual decompositions to a single ordered basis."],["generator","次に文字数の制約を外し、生成元を全入力で共有すると初めて現れる分数の閾値を追います。","Release the content constraint and locate the first fractional transition in the cost of sharing generators."],["osculating","低ランク行列の線形包を使うと何が失われるかを、クロネッカーべきへの制限で見ます。","Restrict linear tests to Kronecker powers and locate what is lost by taking the span of low-rank matrices."],["flags","対称群の特定の既約表現に移り、交わりの型がランク比に与える制約を見ます。","Restrict to a single irreducible representation and see how intersection patterns constrain the rank ratio."],["specht","非零係数が少ないとき、相殺が起きてもランクの指数が下がらない理由をたどります。","See why cancellation cannot lower the rank exponent by a fixed amount when few coefficients are nonzero."],["zeros","三階作用素の多項式固有関数で、零点の個数から臨界点近くの振動子の準位を特定します。","Use the zeros of eigenpolynomials of a third-order operator to identify individual oscillator levels at a critical edge."],["hst","多項式解を許す複素パラメータが、次数を上げるとどの木に集まるかを調べます。","Follow the parameters of polynomial solutions from an ordered real spectrum to a tree in the complex plane."]]],
 [['テンソルを行列積で表すためのランク','Rank requirements for tensor representations'],
  ['多次元配列を行列積に分解すると、どの添字を左右に分けるかによって必要な中間次元が変わります。分割を選ぶ問題から、全分割のランクを保証する問題、さらに誤差を許す場合へと進みます。','Splitting the indices of a tensor between rows and columns gives a matrix. Its rank determines an intermediate dimension in a matrix product. Follow the move from choosing an order to certifying all splits and then allowing approximation.'],[
  ['tt','多次元の表を行列積で表すとき、どの添字から読むかで必要な行列の大きさが変わります。','For an array stored as a product of matrices, the index order controls the intermediate matrix sizes.'],
  ['tests','一つの順序の途中で切る方法から、軸を二組に分けるすべての方法へ広げます。ランク2以下の保証に何枚の行列が必要かを考えます。','Move from cuts along one order to every partition of the axes. How many matrices need to be tested to certify rank at most two?'],
  ['joint','各行列に誤差を認めるとき、別々の近似を全条件に合う一つのテンソルにまとめられるかを問います。','Allow error on each matrix and look for a single nearby tensor satisfying every rank constraint.'],
  ['paths','すべての切り方で行列ランクが低いテンソルを、軸ごとに分離した積の和に戻す費用を評価します。','Bound the number of fully separated products needed once all matrix ranks are small.']
 ]],
 [['2次元空間上の調和テンソルの近似と軸の置換対称性','Approximating a tensor with permutation symmetry'],
  ['0と1の列に含まれる1の個数だけで値が決まる表は、添字の順番を入れ替えても変わりません。係数を制限して積の和で近似するとき、最適解もこの対称性を保つでしょうか。','A binary harmonic tensor depends only on the number of ones in its index. Permuting the axes leaves it unchanged. Must its best approximation by a sum of products with bounded coefficients share that symmetry?'],[
  ['error','係数を制限しないときの誤差の下限を求めます。下限に近づけても、達成できない場合があります。','Compute the error floor without a coefficient bound. It may be approachable but unattainable.'],
  ['nodes','その下限に近づく補間式の係数には、根での傾きの逆数が現れます。根の配置をどう選ぶべきかを考えます。','Interpolation near that floor introduces reciprocal slopes at polynomial roots. Choose the roots to control the largest such factor.'],
  ['symmetry','係数を抑えて2項を使う場合、対称な最適解が存在します。さらに最適解の分解の一意性を調べます。','For two bounded terms a symmetric optimum exists. A separate question concerns uniqueness of the factors.'],
  ['breaking','3項では、指定した範囲で非対称な解だけが最適になります。対称性を課したときの誤差の増分も評価します。','For three terms in the stated regime every optimum loses symmetry. Quantify the extra error for symmetric powers.']
 ]],
 [['テンソルの変換と有限体の制約','Tensor transformations and finite-field constraints'],
  ['テンソルの構造をどの情報から復元できるか、どの変換で保存できるかを調べます。特に射影直線で使える点の数が有限になると、乗算公式の長さや可能なランクに制約が現れます。','What can be recovered from a tensor, and which transformations preserve its structure? Over a finite field the number of points on a projective line constrains multiplication formulas and attainable ranks.'],[
  ['minima','行列の基底選択確率のべき和から、元の列の集団の大きさとランク増分を復元します。','Recover column-group sizes and rank increments from power sums of basis-inclusion probabilities.'],
  ['digits','今度は射影直線上の4点から作るテンソルに対し、情報を失わず別の配置へ変換できる範囲を調べます。','For tensors built from four projective points, determine when a conversion can retain every copy.'],
  ["cancel","射影配置の変換に補助テンソルを許し、極限を取る操作が相殺則にどう影響するかを追います。","Add a catalyst to projective transformations and compare cancellation with its behavior under limits."],
  ['fields','射影直線上の点が十分にあるかが、拡大体の掛け算を最短の式で書けるかに関わります。','Count projective directions available to a shortest multiplication formula in a field extension.'],
  ['gaps','2次拡大体の乗算が、低い行列ランクと高いテンソルランクが両立する例につながります。','Quadratic extension multiplication explains a high tensor rank that remains possible under small cut ranks.'],
  ['arrays','個々のランクから、任意の2点の差のランクが2以下になる族の大きさに移ります。','Replace a constraint on one tensor by a rank bound on pairwise differences throughout a family.'],
  ["centers","差を一組ずつ調べる条件を、差の線形包の中に高ランクの方向を探す条件と比較します。","Compare pairwise constraints with the search for higher-rank directions in the span of differences."]
 ]],
 [['二部グラフ、部分集合の層、整数列の差分','Bipartite graphs, subset layers and integer differences'],
  ['同じ大きさの部分集合を一つの層と呼びます。隣の層との包含関係は道を作り、二つの集合の交わりの大きさは置換に不変な行列を数列に帰着させます。','Subsets of a given size form one layer. Inclusions across adjacent layers define paths. The intersection size of two subsets turns parts of a permutation-invariant matrix into sequences.'],[
  ["prices","辺の支持集合を変え、三辺の道がエントロピーによる tensor price の決定を妨げる仕組みを見ます。","Change the edge support to see why a three-edge path obstructs an entropy formula for graph price."],
  ['cycles','集合の大きさが一つ違う2層を使い、順路以外に辺を持たない長い道を構成します。','Construct long paths with no extra edges between their vertices in adjacent layers.'],
  ['signs','部分集合を行と列の添字にします。交わりの大きさに沿って符号の差分を取り、整数行列に持ち上げる費用を比較します。','Index rows and columns by subsets. Take differences in the intersection size and compare integer lifts.'],
  ['degree','差分に関する条件を整数列自体の問題として捉え、どの長さで周期性が強制されるかを調べます。','Study differences for bounded integer sequences themselves and determine when periodicity is forced.']
 ]],
 [['べき乗の整数部分と素数を生む数の集合','Prime and composite floors of powers'],
  ['正の数を繰り返し掛け、各段階で整数部分だけを観測します。すべての項が素数になる条件を、倍率を固定する場合と指数を急増させる場合に分けて考えます。','Take the integer parts of growing powers. Compare sequences with a fixed ratio to sequences whose exponents grow geometrically. When can every observed integer be prime?'],[
  ['floors','7/5 などの固定倍率では、どの初期値を選んでも合成数が無限に現れます。','For ratios including 7/5, composites recur for every positive starting value.'],
  ['pisot','指数を3のべきに絞ります。共役に条件を課した Pisot 数では、やはり合成数が無限に現れます。','Restrict exponents to powers of three. A condition on the conjugates of a Pisot number still forces composites.'],
  ['mills','同じ指数列で常に素数となる数を集め、その集合を保つ解析関数を分類します。','Classify analytic functions preserving the set of numbers that do give primes at every such exponent.'],
  ['fourier','集合の逆数を取り、長さや次元だけでは見えない大きさを測ります。','Pass to reciprocals and find a measuring scale finer than length or dimension alone.']
 ]],
 [['べき乗の丸めとディオファントス近似','Rounded powers and Diophantine approximation'],
  ['有理数のべき乗が急成長すると、整数部分と端数の差が小さく見えます。その端数を保った式、切り捨てた式、逆数の列で、整数や分数への近さを定量化します。','For rapidly growing rational powers, small fractional parts affect approximation. Compare expressions retaining them, products after rounding, and sequences of reciprocal powers.'],[
  ["hilbert","べきを同時に整数に丸めると、一般の多項式のガロア群をいつ保てるか。例外を thin set として捉えます。","Identify the exceptional specializations of a polynomial as a thin set, then test what survives after rounding several powers at once."],
  ['transfer','整数部分による整除条件を、端数を含む等式に移します。','Translate a divisibility condition on floors into an identity involving fractional parts.'],
  ['products','整数部分を掛けた式から極限を作り、整数係数多項式でどこまで近似できるかを評価します。','Normalize products of floors and quantify polynomial approximation to the limit.'],
  ['returns','逆べきの無限列を、同じ整数倍で一斉に整数に近づけます。精度と最小倍率の関係を求めます。','Find the least multiplier bringing every inverse power within the same tolerance of an integer.'],
  ['series','個々の近さから逆数級数の和の近さへ移り、非零項の位置と無理数度の関係を求めます。','For a sum of reciprocal floors, relate the positions of nonzero coefficients to its irrationality exponent.'],
  ['cantor','一つの級数から集合へ広げ、異なる任意の2点の和と差で近似指数を指定します。','Prescribe exponents simultaneously for the sum and difference of every distinct pair in a Cantor set.']
 ]]
];
function renderTrails(){
 $('#trails').innerHTML=trails.map(([title,context,steps],i)=>
  '<details name="trail"><summary><span class="index">'+num(i+1)+'</span><span>'+title[lang]+'<span class="path-summary">'+prose(context[lang])+'</span></span><small>'+steps.length+tr(' papers','本')+'</small></summary><ol>'+
  steps.map(([id,ja,en])=>{const p=get(id);return '<li><a href="'+anchor(p)+'" style="--dot:'+groups[p.group][3]+'"><span class="node" aria-hidden="true">'+ic('right')+'</span><div><h4>'+p.title+'</h4><p>'+prose(tr(en,ja))+'</p></div>'+ic('right')+'</a></li>'}).join('')+
  '</ol></details>').join('')
}
