const descriptions={
tt:{"kind":"def","tex":"w(T)=\\min_\\pi\\max_j\\operatorname{rank} T_{S_j(\\pi)}","body":["例ではペアの左右を分ける数から、必要な中間次元を直接計算できます。主定理が分類するのは、一般の入力について、この最大値を指定した幅以下にする順序の存在判定です。","In this example the number of separated pairs gives the exact bond dimension. The theorem classifies the computational problem of finding whether any ordering keeps that maximum within a prescribed budget on general inputs."]},
tests:{"kind":"theorem","tex":"\\tau(d,h)=\\Theta(\\log d),\\qquad\\tau(64,h)=15"},
gaps:{"kind":"special","tex":"d=q+2\\quad\\Longrightarrow\\quad\\{0,\\ldots,d\\}\\cup\\{2q+2\\}"},
fields:{"kind":"bound","tex":"M_n\\ge1+n(d-1)"},
paths:{"kind":"bound","tex":"\\max_T\\underline{\\operatorname{rank}}_{\\mathbb C}(T)\\ge\\left\\lceil\\frac{r^2-5r+12}{6}\\right\\rceil"},
minima:{"kind":"theorem","tex":"k\\ \\longmapsto\\ 2k"},
digits:{"kind":"bound","tex":"d\\ge5\\quad\\Longrightarrow\\quad64p\\le63q"},
error:{"kind":"theorem","tex":"\\inf E^2=\\Pr\\!\\left[\\operatorname{Bin}(d-1,\\tfrac12)\\ge k\\right]"},
nodes:{"kind":"def","tex":"\\lvert\\omega'(x_i)\\rvert=\\prod_{j\\ne i}\\lvert x_i-x_j\\rvert"},
symmetry:{"kind":"bound","tex":"d\\ge 2k-1"},
breaking:{"kind":"bound","tex":"E_{\\rm sym}-E>A^2\\lvert c\\rvert^2/100"},
joint:{"kind":"bound","tex":"\\Delta\\le C_n\\sqrt{d}\\,\\varepsilon^{1/N_n}"},
cycles:{"kind":"consequence","tex":"\\operatorname{cc}(\\overline{C_N})=\\log_2N+\\tfrac12\\log_2\\log_2N+O(1)"},
arrays:{"kind":"bound","tex":"q(q+1)(t-1)\\le(q^3-q-1)h"},
signs:{"kind":"example","tex":"N=12\\qquad134\\longrightarrow129"},
degree:{"kind":"bound","tex":"k\\le\\lfloor\\gamma\\rfloor\\quad\\text{or}\\quad k\\ge N-O\\!\\left(\\frac{N\\log\\log N}{\\log N}\\right)"},
floors:{"kind":"object","tex":"\\lfloor\\xi r^n\\rfloor,\\qquad r\\in\\{7/5,5/2,5/3\\}"},
pisot:{"kind":"object","tex":"\\lfloor a^{3^j}\\rfloor,\\qquad j\\ge1"},
mills:{"kind":"consequence","tex":"c=3,\\quad f(x)=x^{3^k},\\qquad k=0,1,\\ldots"},
fourier:{"kind":"theorem","tex":"h(r)=r\\sqrt L\\exp\\!\\left(\\frac{(\\log L)^2}{2\\log3}\\right),\\quad L=\\log(1/r)"},
transfer:{"kind":"example","tex":"X=P+\\theta,\\qquad X^2-\\theta^2=P(P+2\\theta)"},
products:{"kind":"def","tex":"\\Theta=\\lim_{j\\to\\infty}\\frac{P_j}{(P_1\\cdots P_{j-1})^2}"},
returns:{"kind":"theorem","tex":"\\operatorname{Acc}_{t\\to\\infty}\\frac{\\log R(t)}{t}=[\\kappa,\\kappa+1]"},
series:{"kind":"theorem","tex":"\\mu=\\limsup_{\\ell\\to\\infty}\\frac{3^{j_{\\ell+1}}}{3^{j_1}+\\cdots+3^{j_\\ell}}"},
cantor:{"kind":"theorem","tex":"\\mu(x)=\\mu(y)=2,\\quad\\mu(x+y)=\\tau,\\quad\\mu(x-y)=\\infty"}
};
const plates={
 tt:['表現の模式図。各立体は一つの軸の行列の族で、接続部が中間次元に対応します。','Train schematic. Each block is a family of matrices. The connections represent intermediate dimensions.'],
 error:['二項係数の分布を描いた模式図。実際の誤差は分布の右側の和から計算します。','Stylized binomial profiles. The numerical error comes from the right tail of a distribution.'],
 cycles:['具体例。6要素の部分集合を平面に投影し、1元集合と2元集合を交互に通る誘導閉路を赤で示しています。','Example. The red induced cycle alternates between singletons and pairs in a projection of the six-dimensional cube.'],
 mills:['素数条件で残る区間の分岐の模式図。実際の分岐数は親の素数によって異なります。','Prime interval schematic. The actual number of branches varies with the parent prime.'],
 joint:['複数のランク制約がある近似問題の概念図。具体的な距離の評価は論文中の不等式で与えます。','Illustration of simultaneous rank constraints. The paper gives a quantitative distance bound.'],
 cantor:['カントール集合を作る区間の入れ子の模式図。無理数度は各区間の長さだけでは決まりません。','Nested intervals illustrate a Cantor construction. Their lengths alone do not determine the irrationality exponents.']
};
function trainNote(){
 const {body}=descriptions.tt;
 return '<div class="visual-scope"><h3>'+tr('How the figure relates to the result','この図と論文の関係')+'</h3><p>'+mathText(body[lang])+'</p></div>'
}
function paperFormula(id){
 const {kind,tex}=descriptions[id];
 return '<div class="paper-formula"><span>'+roles[kind][lang]+'</span>'+mathBlock(tex)+'</div>'
}
Object.assign(descriptions,{
  "hilbert":{"kind":"theorem","tex":"\\operatorname{UH}((z_m)_m)\\quad\\Longleftrightarrow\\quad k<r(X)"},
  "specht":{"kind":"theorem","tex":"\\frac{\\log_2 R(T)}{N}=\\max_{i\\in S}\\frac{\\log_2 R(F_i)}{N}+o(1)"},
  "generator":{"kind":"theorem","tex":"M_N(N^s)=N^{\\Phi(s)+o(1)}"},
  "invariant":{"kind":"theorem","tex":"X=\\sum_{j\\le\\lfloor\\alpha_K(X)^{1+\\delta_N}\\rfloor}\\ell_j(X)B_j"},
  "flags":{"kind":"theorem","tex":"\\frac{5L}{72}-C\\le\\log_2\\frac{R(T)}d\\le L+1"},
  "osculating":{"kind":"theorem","tex":"K=\\max_{\\dim[\\lambda]>T}(\\lambda_1-\\lambda_d),\\qquad R^2=0,\\quad\\operatorname{rank}R=1"},
  "centers":{"kind":"theorem","tex":"W=\\operatorname{span}(S-S),\\qquad\\max_A\\max_{w\\in W}\\operatorname{rank}F_A(w)\\ge3"},
  "zeros":{"kind":"theorem","tex":"\\frac{\\lambda_j-4D^3+12\\alpha D^2}{D^{5/3}}\\longrightarrow\\mathcal E_{2j+e}"},
  "prices":{"kind":"theorem","tex":"H(T_G)-\\max_P D(P)>\\frac{1}{12500\\,M^{7/3}}"},
  "cancel":{"kind":"theorem","tex":"L_X\\otimes G_q\\ \\rightsquigarrow\\ L_Y\\otimes G_q\\quad\\Longleftrightarrow\\quad m\\mid q"}
});
Object.assign(plates,{
  "hilbert":["根の軌道を比較。切り捨て前は二対と一点、切り捨て後は五点が一つの軌道に入ります。","Root orbits under the Galois group. Two pairs and a singleton merge into one orbit for all large exponents."],
  "cancel":["三つのブロックを二通りに分割すると、二コピー分の長さが揃います。","Two ways to split three blocks supply exactly two copies of the required circuit lengths."],
  "zeros":["臨界拡大で現れる四次ポテンシャル。二次の係数が負になると極小点が二つに分かれます。","Quartic potentials at the critical scale. A negative quadratic coefficient splits the minimum into two."]
});
Object.assign(descriptions,{
  "champer":{"kind":"theorem","tex":"\\operatorname{trdeg}_K K(\\pi,C_{b_1},\\ldots,C_{b_s})=s+1"},
  "tails":{"kind":"theorem","tex":"\\operatorname{trdeg}_{\\overline{\\mathbb Q}}\\overline{\\mathbb Q}(\\pi,\\log\\gamma,\\log 5,M_m,\\log M_m)=5"},
  "relative":{"kind":"theorem","tex":"w_d\\!\\left(\\pi+\\sum_{j\\ge1}10^{-j!}\\right)=d\\quad(d\\ge1)"}
});
Object.assign(plates,{
  "champer":["同じ整数までの桁列。二進法の各整数に先頭のゼロを補うと、四進法の桁との対応が見えます。","Binary words for consecutive integers, with the leading padding needed to pair bits into base-four digits."],
  "tails":["各点は対数、各辺は隣接差。各辺から異なる端点を選ぶ組合せ構造を描いています。","Points are logarithms and edges are differences. The drawing shows distinct choices of endpoints along each row."],
  "relative":["実平面上の回転と拡大。複素数に拡張すると、二つの共通固有方向に分かれます。","A rotation and dilation on a real plane. Over the complex numbers two common eigendirections appear."]
});
descriptions.hst={"kind":"theorem","tex":"\\mu_n\\Rightarrow\\mu_Q,\\qquad d_{\\rm H}(\\operatorname{Spec} B_n,T_Q)\\to0"};
