// Definitions shared by the article and search index.
const comparisons={
 "tests": {
  "context": [
   "例えば4軸なら $12\\mid34$ と $13\\mid24$ で同じ成分を異なる行と列に並べます。検査とは一つの並べ方の行列ランクが2以下かを調べることです。先に検査する切り方を選び、どんな入力でも残りの条件が従うようにしたいのです。",
   "For four axes, $12\\mid34$ and $13\\mid24$ place the same entries in different rows and columns. One test checks whether a particular matrix has rank at most two. The cuts must be fixed before the input arrives and work for every input."
  ]
 },
 "gaps": {
  "context": [
   "各軸のベクトルを一つずつ選び、その成分の積を全成分に並べたものを単純テンソルと呼びます。元のテンソルを単純テンソルの和で表す最小項数がテンソルランクです。どの行列化のランクもこの数以下ですが、逆向きの制約には体の大きさが効きます。",
   "A simple tensor takes one vector per axis and multiplies the selected coordinates. Tensor rank counts the fewest such products that sum to the given tensor. Every matrix flattening has rank at most that number. The reverse constraint depends on the field."
  ]
 },
 "fields": {
  "context": [
   "有限体の次数 $d$ の拡大では、元を次数が $d$ 未満の多項式で表せます。$n$ 個の多項式を掛けた結果は次数が高々 $n(d-1)$ です。別々の点で値を掛け、補間してから拡大体の元に戻す方法が考えられます。",
   "Represent an element of a degree-$d$ finite field extension by a polynomial of degree below $d$. Multiplying $n$ such polynomials gives degree at most $n(d-1)$. One can multiply evaluations at distinct points, interpolate the product and reduce it back into the extension."
  ]
 },
 "paths": {
  "context": [
   "複素数体上の border rank が $s$ 以下とは、複素ベクトルのテンソル積を高々 $s$ 項足したもので、誤差をいくらでも小さくできることです。全ての切り方で行列ランクが小さいとき、この近似にも少ない項で済むかを考えます。",
   "Complex border rank at most $s$ means that sums of at most $s$ products of complex vectors approach a tensor arbitrarily closely. If every matrix cut has low rank, how many products could still be necessary?"
  ]
 },
 "minima": {
  "context": [
   "各列について基底に含まれる確率を一つ書きます。各確率を同じ指数でべき乗して足すと、列の順序を忘れても、異なる確率とその重複度の情報が残ります。指数を変えた複数の和から、その情報を復元する逆問題です。",
   "Write down the inclusion probability of each column. Raising them to a common power and summing loses the column order but retains information about the distinct probabilities and their multiplicities. Reconstruction uses these sums at several exponents."
  ]
 },
 "digits": {
  "context": [
   "変換前の共有ラベル次元を $q$、変換後を $p$ と書きます。同じ次元を保てるとは $p=q$ を実現できることです。使える二つの写像を桁ごとに分離する制約を保ち、語の長さだけを増やしたときの影響を見ます。",
   "Write $q$ for the input label dimension and $p$ for the output dimension. A lossless construction achieves $p=q$. Keep the separation between digit positions in the two maps and consider increasing the word length."
  ]
 },
 "error": {
  "context": [
   "項数を増やすと許される近似の集合は広がります。ただし、その集合が極限を含むとは限りません。達成できる誤差をどこまでも小さくした先の値を下限と呼びます。下限より少し大きな誤差なら、その誤差以内に入る近似が必ず存在します。",
   "More terms enlarge the class of approximations. A limit of allowed approximations may lie outside the class. The infimum is the lower edge of the achievable errors. Any tolerance strictly above it can be met, even if the edge itself cannot."
  ]
 },
 "nodes": {
  "context": [
   "根の間隔を一斉に広げるだけでも傾きは大きくなります。配置の効果を調べるため、根の二乗和を1に固定します。補間では根での導関数の逆数が現れるので、最も小さい絶対値が大きな係数を生みます。",
   "Simply scaling the roots apart increases the slopes. Fixing the sum of squared roots at one isolates the effect of configuration. Reciprocals of the derivatives occur in interpolation, so a small absolute derivative produces a large coefficient."
  ]
 },
 "symmetry": {
  "context": [
   "まず係数に上限を置いて誤差を最小にし、得られたテンソルを一つ固定します。次に上限を緩め、和の値を全成分で変えずに、各項を連続的に動かせるかを調べます。項の順番や符号の相殺による違いは同一視します。",
   "First minimize error with a coefficient cap and fix one optimal tensor. Then relax the cap and ask whether the factors can vary continuously while every entry of their sum stays fixed. Reordering terms and compensating sign changes count as the same decomposition."
  ]
 },
 "breaking": {
  "context": [
   "積の一項を $u_1\\otimes\\cdots\\otimes u_d$ と書くと、対称冪は同じ単位ベクトルを全軸に使う $u^{\\otimes d}$ です。元の配列が軸の入れ替えで変わらなくても、近似の各項にもこの制約を課してよいかは別途調べる必要があります。",
   "A product term has the form $u_1\\otimes\\cdots\\otimes u_d$. A symmetric power $u^{\\otimes d}$ uses the same unit vector on every axis. Symmetry of the target array alone leaves open how this restriction affects the quality of approximation."
  ]
 },
 "joint": {
  "context": [
   "切り方ごとに、ランクが $n$ 以下になるテンソル全体を一つの集合と見ます。個別の近似が与えるのは各集合までの距離の上限です。全ての条件を満たす一つの近似を求めるには、これらの集合の共通部分までの距離を抑える必要があります。",
   "Each cut defines a set of tensors whose matrix has rank at most $n$. Separate approximations bound the distance to each set. A single approximation valid for all cuts requires a bound on the distance to their intersection."
  ]
 },
 "cycles": {
  "context": [
   "閉路では最後と最初の頂点も隣り合います。誘導閉路であるためには、閉路を一周する辺を全て描いた後に、選んだ頂点間で描き忘れた辺が一本もないことが必要です。これは選んだ部分集合の包含関係から検査できます。",
   "In a cycle the last vertex is also adjacent to the first. A cycle is induced if drawing just its successive edges accounts for every adjacency among the chosen vertices. Inclusion of the selected subsets gives a direct check."
  ]
 },
 "arrays": {
  "context": [
   "全置換の点を重複込みで数えると常に $t(q+1)$ 個です。同じマスが複数の置換で使われると和集合は小さくなります。二つずつ取り出したときの一致数の制約が、全体の重複をどこまで許すかが問題です。",
   "Counting with multiplicities gives $t(q+1)$ points. Repeated use of a cell makes the union smaller. The problem is to convert a pairwise restriction on coincidences into a bound on overlap across the entire collection."
  ]
 },
 "signs": {
  "context": [
   "置き換え後にも行と列の要素名を同時に変えて値が変わらないことを求めると、複数のマスで整数の選び方が連動します。各符号行列ごとに達成できる最小ランクを取り、その値が最も大きい場合を比べます。",
   "Requiring simultaneous relabeling of rows and columns to preserve the lift ties the integer choices in different cells together. Minimize the rank separately for each sign matrix, then compare the worst of those minima."
  ]
 },
 "degree": {
  "context": [
   "隣接する値の差を並べ、それをもう一度繰り返すと二階差分になります。値が毎回1ずつ増えると二階差分は0です。整数値の大きさに上限があると、この単調な増加を続けられる区間には限界が生じます。",
   "Taking differences of neighboring values twice gives second differences. An increase of one at each step gives zero second differences. A bound on the integer values limits how long that steady increase can continue."
  ]
 },
 "floors": {
  "context": [
   "例えば $r=7/5$ で $\\xi=1$ のとき、最初の値は1でも3項目は $\\lfloor343/125\\rfloor=2$ です。各段階で整数部分だけを次に渡すと、捨てた小数部分が以後の積に寄与せず、別の数列になります。",
   "At $r=7/5$ and $\\xi=1$ the first value is one, yet the third is $\\lfloor343/125\\rfloor=2$. Feeding the rounded integer into the next step would discard a fractional part that contributes to later powers and produce a different sequence."
  ]
 },
 "pisot": {
  "context": [
   "べき乗 $a^n$ に最も近い整数を $m$ と書きます。$a^n$ が $m$ のすぐ上なら床は $m$、すぐ下なら $m-1$ です。共役のべきの和が小さくなることに加え、その和の符号が合成数の議論に関係します。",
   "Write $m$ for the nearest integer to $a^n$. The floor is $m$ just above that integer and $m-1$ just below. Both the shrinking magnitude and the sign of the sum of conjugate powers matter for the argument on composites."
  ]
 },
 "mills": {
  "context": [
   "$x$ に対する条件を $p_j=\\lfloor x^{3^j}\\rfloor$ が全ての $j\\ge1$ で素数になることと書きます。関数を一度適用した点に対する各条件が、元の無限列のどの条件に一致するかを追います。",
   "For a point $x$ write $p_j=\\lfloor x^{3^j}\\rfloor$. Every $p_j$ with $j\\ge1$ must be prime. To see what cubing does, identify which original condition supplies each condition at the new point."
  ]
 },
 "fourier": {
  "context": [
   "集合を短い区間で覆い、各区間の長さ $r$ の代わりに重み $h(r)$ を足します。区間をどんどん短くしながら、全ての覆い方でこの和をどこまで下げられるかを見るのがハウスドルフ測度の考え方です。",
   "Cover the set by short intervals and assign a cost $h(r)$ to each interval of length $r$. Take the infimum of total cost over all covers subject to a length limit, then send the limit to zero. This is the construction behind Hausdorff measure."
  ]
 },
 "transfer": {
  "context": [
   "$X=P+\\theta$ と整数部分と小数部分に分けます。$X^2$ を展開すれば、$P$ を因子に持たない項は $\\theta^2$ だけです。合同条件と正確な等式を結ぶ補正が、低い次数でどのように生じるかを見ます。",
   "Split $X=P+\\theta$ into integer and fractional parts. In the expansion of $X^2$ the only term without a factor $P$ is $\\theta^2$. This gives a low-degree instance of the correction behind the transfer to an exact identity."
  ]
 },
 "products": {
  "context": [
   "床を一度外すと指数の差は $3^j-2(3+9+\\cdots+3^{j-1})=3$ です。従ってこの比は常に $A^3$ になります。各段階で床を取ったときに残る小さなずれが、極限値を変えます。",
   "Temporarily omit the floors. The exponents differ by $3^j-2(3+9+\\cdots+3^{j-1})=3$, making the ratio exactly $A^3$. Taking floors introduces small changes at successive stages which affect the limit."
  ]
 },
 "returns": {
  "context": [
   "$x=3/2$ と $g=2$ で、最初の2項だけを整数にするなら $q=9$ で十分です。ところが3項目は $9\\cdot16/81=16/9$ で整数になりません。どの項も同じ許容範囲に入るように、各項の最近整数までの距離の最大値を測ります。",
   "For $x=3/2$ and $g=2$, choosing $q=9$ makes the first two terms integral. The third becomes $9\\cdot16/81=16/9$. To put every term within a common tolerance we measure the maximum of the distances to the nearest integer."
  ]
 },
 "series": {
  "context": [
   "有限部分和は有理数です。次の非零項までの間隔が長いほど、その部分和と無限和の差は小さくなります。近似精度を測るには、差の小ささを部分和の分母の大きさと比較する必要があります。",
   "A partial sum is rational. A longer wait for the next nonzero term can make the remaining tail exceptionally small. Measuring approximation quality also requires relating that tail to the denominator of the partial sum."
  ]
 },
 "cantor": {
  "context": [
   "無理数度 $\\mu(z)$ は $\\lvert z-p/q\\rvert<q^{-u}$ を無限に多くの有理数が満たすような指数 $u$ の上限です。大きいほど分母に比べて精密な近似ができます。無限大ならどんな有限の指数でもこの条件が成立します。",
   "The irrationality exponent $\\mu(z)$ is the supremum of $u$ for which $\\lvert z-p/q\\rvert<q^{-u}$ holds for infinitely many rationals. A larger exponent permits finer approximations relative to the denominator. An infinite exponent allows every finite value of $u$."
  ]
 }
};
Object.assign(comparisons,{
  "hilbert":{"context":["一般のモニック五次式でガロア群が $S_5$ より小さくなる係数は thin set に入ります。そこで代数的数 $X>1$ と相異なる正整数 $D_i$ を固定し、各座標が $z_{m,i}=X^{D_i m}+O(1)$ の整数ベクトルが、任意の数体上で固定した各 thin set を有限回しか訪れない性質を調べます。","The coefficient tuples of monic quintics with Galois group smaller than $S_5$ lie in a thin set. Fix an algebraic $X>1$ and distinct positive integers $D_i$. For integer vectors with $z_{m,i}=X^{D_i m}+O(1)$, ask whether every fixed thin set over any number field contains only finitely many terms."]},
  "specht":{"context":["$T=\\sum_i c_iF_i$ とし、$S$ を係数が非零の添字の集合とします。テンソルランク $R$ は、三つの線形形式の積をいくつ足せば表せるかという最小数です。ここでは $N$ を大きくし、$\\log_2 R/N$ で指数的な増大の速さを比べます。この量が一定幅だけ下がれば、必要な項数は指数的に減ります。","Write $T=\\sum_i c_iF_i$ and let $S$ be the indices with nonzero coefficients. Tensor rank $R$ is the fewest products of three linear forms needed to express a sum like this. We compare growth rates using $\\log_2 R/N$. A fixed drop in that quantity means an exponential saving in the number of products."]},
  "generator":{"context":["$u=N^s$ と置き、共通生成に必要な多項式の指数 $\\Phi(s)$ を調べます。文字が二種類以上ある軸が二つなら、連続する整数の間で指数は一定です。","Set $u=N^s$ and measure the polynomial exponent $\\Phi(s)$ of this common cost. With just two alphabets of size at least two, it stays constant between consecutive integers."]},
  "invariant":{"context":["通常のランクは積の和の最小項数です。漸近ランク $\\alpha_K(X)$ はテンソルべきのランクの増加率を測ります。基底を共有すると、異なる入力に対して分解を探し直す自由が失われます。","Rank counts the shortest sum of products. Asymptotic rank $\\alpha_K(X)$ measures rank growth under tensor powers. Sharing a basis removes the freedom to choose new product terms for each input."]},
  "flags":{"context":["不変な非零形式を $T=\\sum_{j=0}^J c_jF_j$ と一意に書き、$c_J\\ne0$ とします。各軸での行列ランクは常に加群の次元 $d$ です。","Every nonzero invariant has a unique expansion $T=\\sum_{j=0}^J c_jF_j$ with $c_J\\ne0$. Each one-leg flattening has rank equal to the module dimension $d$."]},
  "osculating":{"context":["$Z^{\\otimes N}$ に線形形式を適用すると $Z$ の多項式になります。異なる行フルランクの点で値や微分を独立に指定できる範囲が、これらのテストが見落とす線形結合を決めます。","A linear test on $Z^{\\otimes N}$ becomes a polynomial in $Z$. Independent interpolation of values and derivatives at distinct projective full-row-rank points controls which combinations can escape detection."]},
  "centers":{"context":["差の線形包 $W$ には、差そのもの以外の方向も入ります。ある軸だけを行にしたとき、$W$ の列全体が二次元以上を張ればその軸を有効と呼びます。","The span $W$ of the differences contains directions beyond individual differences. A leg is active when the columns of its singleton flattenings over $W$ span at least two dimensions."]},
  "zeros":{"context":["$e=0,1$、$t=o(D^2)$ で $m/D\\to\\rho$ とします。固有値を $D^3$ で割った分布の下端は、$\\rho=6$ まで $\\rho^2(9-\\rho)/27$ で動き、そこからは $4$ に留まります。","For $e=0,1$, $t=o(D^2)$ and $m/D\\to\\rho$, the lower edge of the distribution scaled by $D^3$ follows $\\rho^2(9-\\rho)/27$ up to $\\rho=6$ and then stays at four."]},
  "prices":{"context":["辺の分布 $P$ と両端 $X,Z$ について $D(P)=(S(X)+S(Z)+S(X,Z))/2$ とします。辺が一つ以上あるとき、この量の最大値が tensor price の下界になります。","For an edge law $P$ with endpoints $X,Z$ put $D(P)=(S(X)+S(Z)+S(X,Z))/2$. When the edge set is nonempty the maximum over laws is a lower bound on price."]},
  "cancel":{"context":["退化とは局所線形像の列が目標に収束することです。極限では同じ触媒を返す必要があります。一方、可逆な同型に限れば任意の体、任意の非零触媒について相殺できます。","A degeneration is a limit of local linear images. The target must include the original catalyst. For invertible equivalence, cancellation holds for every nonzero catalyst over every field."]}
});
Object.assign(comparisons,{
  "champer":{"context":["係数体 $K$ には代数的数に加え、二種類の値を入れます。一つは、長さ $n$ の部分語の種類が $O(n)$ 個の有限アルファベット上の代数的数列を係数とする級数の値。もう一つは、変数を整数乗に置き換える関数方程式を満たす Mahler 関数の値です。どちらも論文で指定した代数的な点で評価します。","The coefficient field $K$ contains the algebraic numbers and two classes of values. One comes from power series with a finite alphabet of algebraic coefficients and only $O(n)$ distinct blocks of length $n$. The other comes from Mahler functions satisfying equations that replace the argument by a power. Both use the algebraic evaluation points specified in the paper."]},
  "tails":{"context":["$5$ の倍数でない正整数 $d$ ごとに $M_d,M_{5d},M_{25d},\\ldots$ を一列に並べます。同じ列の積は比が代数的なので二つ同時には独立になりません。一方、隣り合う対数の差は $\\log a_n$ です。この差は因子に初めて現れる素数によって区別できます。","For each positive $d$ prime to five, form a row $M_d,M_{5d},M_{25d},\\ldots$. Two products in the row have algebraic ratio and cannot be independent. Adjacent logarithms, however, differ by $\\log a_n$. A new prime in each factor distinguishes these differences."]},
  "relative":{"context":["論文はより一般に、複数の線形形式 $Xq+Yh+b$ と整数ベクトル $p$ の各座標の誤差を掛け合わせます。主変数 $q$ の高さを $H$ として、補助変数は $\\lvert h_j\\rvert\\le H^{1-\\tau}$ に制限します。係数は、部分空間定理を満たす体 $\\Omega$ と、指定された近似を持つ数の体 $E$ の合成体から取ります。","More generally, multiply the coordinate errors of $Xq+Yh+b$ relative to an integer vector $p$. Write $H$ for the height of $q$ and require $\\lvert h_j\\rvert\\le H^{1-\\tau}$. Coefficients come from the compositum of a field $\\Omega$ satisfying the subspace theorem and a field $E$ of controlled approximations."]}
});
comparisons.hst={"context":["$D=\\sum_{j=1}^k Q_j(z)\\partial_z^j$ で $\\deg Q_j\\le j+1$、$Q=Q_k$ を次数 $k+1$ のモニック多項式とします。$DS=\\lambda_n(z-t)S$ の最高次の係数を比較して $\\lambda_n$ を決めます。十分大きい $n$ で、次数 $n$ 以下の空間上の $B_n=z-D/\\lambda_n$ の固有値が求める $t$ です。","Write $D=\\sum_{j=1}^k Q_j(z)\\partial_z^j$ with $\\deg Q_j\\le j+1$ and $Q=Q_k$ monic of degree $k+1$. Match leading terms in $DS=\\lambda_n(z-t)S$ to determine $\\lambda_n$. For large $n$ the desired values of $t$ are the eigenvalues of $B_n=z-D/\\lambda_n$ on polynomials of degree at most $n$."]};
