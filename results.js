// These are consequences in a stated setting, not summaries of the illustrations.
// The compact formula beside a result is a reading aid for that result.
const selectedResults=[
 ["hst","Q(z)=z^4-z",["三角形と三本の線分が同じモーメントをもつ","A triangle and three segments share every holomorphic moment"],["三階の微分作用素で最高次係数が $z^4-z$ のとき、三角形の内部に広がる分布にも同じ正則モーメントがあります。多項式解を許すパラメータは、次数を上げると原点と $1$ の三乗根を結ぶ三本の線分に集まります。","For a third-order operator with leading coefficient $z^4-z$, a planar law on the triangle has the same holomorphic moments as the spectral limit. The parameters admitting polynomial solutions accumulate on the three segments from zero to the cube roots of unity."]],
 ["hilbert","C_2\\longrightarrow S_5",["係数を切り捨てるとガロア群が変わる","Rounding changes the Galois group"],["$q=(3/2)^m$ とすると、五次式 $\\sum_{j=0}^5 q^j x^{5-j}$ の有理数体上のガロア群は $C_2$ です。各係数を別々に切り捨てると、相対誤差は指数的に小さくなるにもかかわらず、十分大きいすべての $m$ でガロア群は $S_5$ になります。","For $q=(3/2)^m$, the quintic $\\sum_{j=0}^5 q^j x^{5-j}$ has Galois group $C_2$ over the rationals. Round each coefficient down separately and the relative errors decay exponentially, yet the group becomes $S_5$ for every sufficiently large $m$."]],
 ["champer","\\pi,\\ C_2,\\ C_4,\\ C_{10}",["底が2と4のチャンパーノウン定数も代数的に独立","Algebraic independence across bases, even two and four"],["正の整数を $b$ 進法で小数点以下に順に並べた数を $C_b$ とします。すべての整数 $b\\ge2$ に対する $C_b$ は、論文で指定した数字列の値と Mahler 関数の値が生成する体上で代数的に独立で、$\\pi$ を加えても独立性が保たれます。","Let $C_b$ concatenate the positive integers after the radix point in base $b$. The family for all integer bases $b\\ge2$ is algebraically independent over the field of digit and Mahler values defined in the paper, even with $\\pi$ adjoined to the family."]],
 ["tails","m\\in\\{1,5\\}",["無限積とその対数を含む五つの数の独立性","Five independent numbers, including a product and its logarithm"],["$\\gamma=(3+\\sqrt5)/2$ とし、$M_m$ を指数 $m,5m,25m,\\ldots$ での $\\lfloor\\gamma^n\\rfloor/\\gamma^n$ の無限積とします。$m=1,5$ の少なくとも一方で、$\\pi,\\log\\gamma,\\log5,M_m,\\log M_m$ は代数的に独立です。","For $\\gamma=(3+\\sqrt5)/2$, let $M_m$ multiply the ratios $\\lfloor\\gamma^n\\rfloor/\\gamma^n$ over $n=m,5m,25m,\\ldots$. For at least one of $m=1,5$, the numbers $\\pi,\\log\\gamma,\\log5,M_m,\\log M_m$ are algebraically independent."]],
 ["relative","w_d(\\pi+\\Lambda)=d",["円周率と Liouville 定数の和の近似指数","Polynomial approximation to a perturbed value of pi"],["$\\Lambda=\\sum_{j\\ge1}10^{-j!}$ は有理数で任意の次数まで近似できます。一方、$\\pi+\\Lambda$ の整数係数多項式による近似指数は、どの正の次数上限 $d$ でもちょうど $d$ です。","The Liouville number $\\Lambda=\\sum_{j\\ge1}10^{-j!}$ admits rational approximations of arbitrarily high order. For $\\pi+\\Lambda$ the integer-polynomial approximation exponent is exactly $d$ for every positive degree bound $d$."]],
 ["cancel","m\\mid q",["触媒を大きくすると退化が不可能になる場合","A larger catalyst can prevent a degeneration"],["ある30点の射影配置対では、次元 $q$ の GHZ 触媒を使った退化が可能なのは $q$ が偶数のときに限ります。一般に、任意の $m\\ge2$ に対して、$m$ の倍数の次元でだけ退化できる固定配置対を構成できます。","For one pair of 30-point projective configurations, a GHZ catalyst enables degeneration exactly in even dimensions. For every integer $m\\ge2$, a fixed pair works precisely in dimensions $q$ divisible by $m$."]],
 ['tt','b\\le4,\\quad b\\ge5',
  ['テンソルトレインの軸順序と計算量','A complexity threshold for tensor trains'],
  ['有理数体または固定有限体上の厳密なテンソルトレインで、軸を並べ替えて幅を固定値 $b$ 以下にできるかを考えます。$1\\le b\\le4$ では多項式時間で順序と表現を構成でき、$b\\ge5$ では存在判定がNP完全です。','For an exact tensor train over the rationals or a fixed finite field, consider reordering its axes to reach a fixed width bound $b$. For $1\\le b\\le4$ a polynomial-time algorithm finds an order and representation when possible, while for $b\\ge5$ the decision problem is NP-complete.']],
 ['floors','\\left\\lfloor\\xi r^n\\right\\rfloor',
  ['初期値によらず現れる合成数','Composite terms for every starting value'],
  ['どんな正の実数 $\\xi$ から始めても、$r=7/5,\\,5/2,\\,5/3$ のそれぞれについて、数列 $\\lfloor\\xi r^n\\rfloor$ に合成数が無限回現れます。','For each of the three ratios $r=7/5,\\,5/2,\\,5/3$, the sequence $\\lfloor\\xi r^n\\rfloor$ contains infinitely many composite terms for every real starting value $\\xi>0$.']],
 ['tests','\\tau(64)=15',
  ['64軸のテンソルを15回で検査','Fifteen tests for a 64-axis tensor'],
  ['各軸の次元が2以上のとき、64軸を行と列に分ける $2^{63}-1$ 通りの行列化すべてでランクが2以下かどうかは、あらかじめ選んだ15通りを調べれば判定できます。どの体でも14通りでは足りません。','A tensor with 64 axes of dimension at least two has $2^{63}-1$ nontrivial matrix flattenings. Fifteen fixed cuts suffice to test whether all have rank at most two, and no fourteen suffice over any field.']],
 ['cantor','2,\\;\\tau,\\;\\infty',
  ['和と差で異なる無理数度','Sums and differences with different exponents'],
  ['任意の有限な $\\tau\\ge2$ に対し、どの点も無理数度2で、異なる2点の和は無理数度 $\\tau$、差は無理数度無限大となるカントール集合が存在します。しかも全体を代数的独立に選べます。','For any finite $\\tau\\ge2$, there is an algebraically independent Cantor set whose points all have irrationality exponent two. Every pair of distinct points has a sum of exponent $\\tau$ and a difference of infinite exponent.']],
 ['error','2\\ (\\mathbb C),\\;42\\ (\\mathbb R)',
  ['複素数で2項のテンソルを実数で近似するのに必要な項数','The real cost of two complex terms'],
  ['実平面上の零でない64階調和テンソルは、複素数なら二つのランク1テンソルの和で表せます。実数ではフロベニウスノルムで測る相対誤差を$10\\%$未満に抑えるだけでも、42項が必要かつ十分です。','Two complex rank-one terms represent a nonzero real binary harmonic tensor of order 64 exactly. With real factors, it takes at least 42 terms even to bring the relative Frobenius error below $10\\%$, and 42 suffice.']],
 ['mills','x\\mapsto x^{3^k}',
  ['ミルズ数を保つ実解析関数','Analytic maps preserving Mills numbers'],
  ['すべての整数 $n\\ge1$ で $\\lfloor x^{3^n}\\rfloor$ が素数となる $x>1$ をミルズ数とします。$(1,\\infty)$ 上の非定数実解析関数がすべてのミルズ数をミルズ数に移すなら、その関数は $x\\mapsto x^{3^k}$（整数 $k\\ge0$）に限られます。','A Mills number is an $x>1$ for which $\\lfloor x^{3^n}\\rfloor$ is prime for every integer $n\\ge1$. Every nonconstant real analytic function on $(1,\\infty)$ sending all Mills numbers to Mills numbers is $x\\mapsto x^{3^k}$ for an integer $k\\ge0$.']],
 ['cycles','\\tfrac12\\log_2\\log_2 N',
  ['道と閉路の補グラフを覆うクリーク','Covering the complement of a path or cycle'],
  ['頂点数 $N$ の道または閉路で、隣り合わない頂点同士を結び直して補グラフを作ります。全辺を完全グラフで覆うのに必要な最小個数は、どちらも $\\log_2 N+\\tfrac12\\log_2\\log_2 N+O(1)$ です。','Join two distinct vertices whenever they are nonadjacent in an $N$-vertex path or cycle. For either resulting graph, the fewest complete subgraphs needed to cover every edge is $\\log_2 N+\\tfrac12\\log_2\\log_2 N+O(1)$.']],
 ['series','\\mu\\ne 7',
  ['無理数度に現れる空白','A missing irrationality exponent'],
  ['非整数の有理数 $A>1$ に対し、級数 $\\sum_{j\\ge1}c_j/\\lfloor A^{3^j}\\rfloor$ の係数を有限個の有理数から選び、無限個の項を非零とします。無理数度は $13/2$ と $54/7$ を取り得ますが、その間の $7$ は取り得ません。','Fix a nonintegral rational $A>1$ and let $c_j$ range over a finite set of rationals with infinitely many nonzero terms. The series $\\sum_{j\\ge1}c_j/\\lfloor A^{3^j}\\rfloor$ can have irrationality exponent $13/2$ or $54/7$, but never $7$ between them.']]
];
function renderResults(){
 $('#resultList').innerHTML=selectedResults.map(([id,tex,title,description])=>{
    const p=get(id);
    return '<li><a class="result-link" href="'+anchor(p)+'#result"><div class="result-line">'+tag(p)+'<span>'+formula(tex)+'</span></div><div class="result-head"><h3>'+title[lang]+'</h3>'+ic('right')+'</div><p>'+mathText(description[lang])+'</p></a></li>'
 }).join('')
}
