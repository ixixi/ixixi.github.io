
Proofs.add('zeros','c5f27c1a9cd5abf345ef83b01af9523a183f38fb',{"zeros":"paper/main.tex"},String.raw`
有限次数で零点の衝突を排除し、二つの尺度で個数を確定します。巨視的な端を特定した後、臨界拡大で残る零点数が極限解を選びます。
Exclude collisions and count the roots on two scales at finite degree. After locating the macroscopic edge, the surviving zero count in the critical scaling selects the limiting solution.

1 229 固有値の順序 / Ordering eigenvalues
二つの多項式基底で三重対角表示を比較する。隣接成分の積の符号を用いて対称化し、既約な三重対角行列の単純性を使う。
Compare tridiagonal representations in two polynomial bases. The signs of neighboring products allow symmetrization and simplicity follows from irreducibility of the tridiagonal matrix.

2 345 零点の衝突の排除 / Excluding collisions
仮想的な重根で微分方程式を評価し、残りの根から得られる対数微分の条件と突き合わせる。衝突を許す局所条件が破れるため個数が変わらない。
Evaluate the differential equation at a putative double root and compare with logarithmic derivatives from the other roots. The necessary local collision condition fails.
零点数が変わる最初の時刻を考える。端点での消滅は有限次元の結論が排除し、モニックで次数が固定されるので有限区間の変形中に無限遠へ逃げられない。実根が非実共役対になるには、区間内部での衝突が必要になる。
Consider the first possible change in the count. The finite theorem rules out vanishing at an endpoint. Monicity and fixed degree prevent escape to infinity on a compact parameter interval. A real pair could leave the real line only through an interior collision.

3 410 離れた二つの尺度 / Separated scales
係数漸化式を二通りに正規化して極限多項式を取り出す。単純な正の根の近くにそれぞれ元の零点を追跡する。
Normalize the coefficient recurrence in two ways to obtain the limiting polynomials. Follow each simple positive limiting root back to a root of the original polynomial.

4:1,2,3 524 厳密な個数 / The exact count
大変形で数えた配置を連続性で戻す。端点の非消滅と内部衝突の排除により、各固有値の枝で配置が保たれる。
Continue the large-deformation configuration back along each eigenvalue branch. Nonvanishing at the endpoints and absence of interior collisions preserve the count.

5 1347 分位点と下端 / Quantiles and the lower edge
三重対角行列の局所的な帯を積分して分布を求める。外れ値を排除して端の分位点にも収束を拡張し、臨界の比を特定する。
Integrate the local spectral bands of the tridiagonal matrix. Excluding outliers extends convergence to endpoint quantiles and identifies the critical ratio.

6:4,5 1926 臨界極限の一意性 / Uniqueness at critical scaling
$z=D^{2/3}(4-X)/12$ として指数因子を除く。部分列極限の正則性、減衰、正の零点数で解を特定すると、どの部分列も同じ極限を与える。
Use $z=D^{2/3}(4-X)/12$ and remove an exponential factor. Regularity, decay and the number of positive zeros identify the same solution in every subsequential limit.
局所極限の方程式だけでは、どの固有準位を得たかは分からない。臨界点から離れた部分で余分な零点を排除し、有限次元で数えた節を極限まで追う。この操作がエネルギーの部分列極限を一つに絞る。
The local limiting equation by itself does not identify a level. Exclude extra zeros away from the critical region and carry the finite nodal count into the limit. This pins all subsequential energy limits to the same level.

7:6 2159 偶奇と準位 / Parity and level selection
変数を二乗で置き換え、原点での条件から偶奇を定める。正の零点が $j$ 個残るので、反射と原点の零点の有無から全直線の準位が決まる。
A quadratic substitution and the boundary condition at the origin fix parity. Reflect the $j$ positive zeros and include the origin only in the odd sector to obtain the whole-line level.
=-3\psi''+\frac{256q^4+32\kappa q^2}{3}\psi=\mathcal E_{2j+e}\psi
`,{
  "1":["$T>0$ の領域で次数 $D$ 以下の空間上のスペクトルは正かつ単純である。","In the region $T>0$ the spectrum on polynomials of degree at most $D$ is positive and simple.",[["ordered_eigenpairs","https://github.com/ixixi/polynomial-eigenfunction-zeros/blob/c5f27c1a9cd5abf345ef83b01af9523a183f38fb/PolynomialEigenfunctionZeros/Positive.lean#L180"]]],
  "2":["変形を戻す途中で許された区間の内部に重根は生じない。","The deformation cannot create a multiple root in either open interval.",[["no_double","https://github.com/ixixi/polynomial-eigenfunction-zeros/blob/c5f27c1a9cd5abf345ef83b01af9523a183f38fb/PolynomialEigenfunctionZeros/Collision.lean#L96"],["no_collision","https://github.com/ixixi/polynomial-eigenfunction-zeros/blob/c5f27c1a9cd5abf345ef83b01af9523a183f38fb/PolynomialEigenfunctionZeros/Consequences.lean#L40"]]],
  "3":["大きい $t$ で内側と外側の根は $1/t$ と $t$ の別の尺度に分かれる。","At large $t$ the two groups of roots separate on scales $1/t$ and $t$.",[["both_profiles","https://github.com/ixixi/polynomial-eigenfunction-zeros/blob/c5f27c1a9cd5abf345ef83b01af9523a183f38fb/PolynomialEigenfunctionZeros/Profiles.lean#L61"]]],
  "4":["第 $j$ 固有値に対応する多項式固有関数の零点のうち $j$ 個が $4$ の左、残る $D-j$ 個が右にある。","Exactly $j$ zeros of eigenpolynomial $j$ lie below four and the other $D-j$ above.",[["ordered_locations","https://github.com/ixixi/polynomial-eigenfunction-zeros/blob/c5f27c1a9cd5abf345ef83b01af9523a183f38fb/PolynomialEigenfunctionZeros/RealZeros.lean#L49"]]],
  "5":["正規化した固有値分布の下端は $\\rho=6$ で $4$ に達する。","The scaled spectral support reaches lower edge four at $\\rho=6$.",[["spectral_quantile","https://github.com/ixixi/polynomial-eigenfunction-zeros/blob/c5f27c1a9cd5abf345ef83b01af9523a183f38fb/PolynomialEigenfunctionZeros/Quantiles.lean#L54"],["spectral_edges","https://github.com/ixixi/polynomial-eigenfunction-zeros/blob/c5f27c1a9cd5abf345ef83b01af9523a183f38fb/PolynomialEigenfunctionZeros/Quantiles.lean#L88"]]],
  "6":["臨界拡大で正規化した多項式固有関数と補正エネルギーは一意な準位に収束する。","At critical scaling the normalized eigenpolynomials and corrected energies converge to a unique level.",[["level_of_limit","https://github.com/ixixi/polynomial-eigenfunction-zeros/blob/c5f27c1a9cd5abf345ef83b01af9523a183f38fb/PolynomialEigenfunctionZeros/QuarticLevel.lean#L104"],["critical_limit","https://github.com/ixixi/polynomial-eigenfunction-zeros/blob/c5f27c1a9cd5abf345ef83b01af9523a183f38fb/PolynomialEigenfunctionZeros/QuarticConvergence.lean#L106"]]],
  "7":["$\\alpha=1/2,3/2$ で極限解はそれぞれ偶・奇の四次振動子解を与える。","At $\\alpha=1/2,3/2$ the limiting solutions give the even and odd sectors of a quartic oscillator.",[["sector_boundary","https://github.com/ixixi/polynomial-eigenfunction-zeros/blob/c5f27c1a9cd5abf345ef83b01af9523a183f38fb/PolynomialEigenfunctionZeros/QuarticRadial.lean#L88"],["critical_tracking","https://github.com/ixixi/polynomial-eigenfunction-zeros/blob/c5f27c1a9cd5abf345ef83b01af9523a183f38fb/PolynomialEigenfunctionZeros/QuarticTracking.lean#L80"],["interlace","https://github.com/ixixi/polynomial-eigenfunction-zeros/blob/c5f27c1a9cd5abf345ef83b01af9523a183f38fb/PolynomialEigenfunctionZeros/QuarticParity.lean#L202"]]]
});
Proofs.highlight('zeros',[
  ["4","零点の数が固有値の順番を決める","Counting zeros identifies the eigenvalue","論文の作用素で $m>-1$ とし、$e,t$ は実数とします。スペクトルの正値性・単純性などの有限次元の結論と、多項式固有関数の単純零点が $(0,4)$ に $j$ 個、$(4,\\infty)$ に $D-j$ 個あるという結論が共に成り立つ範囲は、次の不等式で決まります。","For the paper’s operator with $m>-1$ and real $e,t$, the finite spectral conclusions and the zero count hold together precisely in the range below. Eigenpolynomial $j$ has $j$ simple zeros in $(0,4)$ and $D-j$ in $(4,\\infty)$.","t+e(12D+4m+10)+2(3D+m+1)>0"]
]);

Proofs.add('hst','5542a4f12a95a4c36f12b7a662e2d5ae2ef749f2',{hst:'paper/main.tex'},String.raw`
$Q$ の根と、無限遠への最短経路が競合する点を集めます。ここにスペクトルが集まること、得られる図形が木であること、木の上で測度がどう決まるかを順に見ます。
Collect the roots of $Q$ and the points where shortest paths to infinity compete. Follow the selection of this locus by the spectra, the proof that it forms a tree and the determination of the measure on its edges.

1 2177 最短経路が一つの点を除く / Excluding a unique shortest ray
多項式解の零点に付随する補助測度が従う代数方程式を調べます。$t$ が根でなく、無限遠への最短経路が一つなら、切断に沿う正の測度を構成するための条件が破れます。
Study the algebraic equation for auxiliary measures arising from polynomial solutions. At a nonroot with just one shortest ray to infinity, the necessary condition for a positive measure along the cuts fails.
=C_{\sigma_t}(z)^k=\frac{z-t}{Q(z)}

2:1 2154 パラメータ空間で極限を選ぶ / Selection in the joint parameter space
最高次係数とスペクトル変数の組 $(Q,t)$ を動かします。最短経路が一つの領域で無限遠からポテンシャルを延長し、境界での値を決めます。ここではまだ台が木であることを使いません。
Move the pair $(Q,t)$ together. Continue the potential from infinity through the region with a unique shortest ray and determine its boundary values. This step precedes the tree theorem.
=\mu_Q=\frac{1}{2\pi}\Delta H_Q

3:2 5473 局所的な分岐から有限の木へ / From local branches to a finite tree
根の近くと根から離れた点で局所的な枝を記述します。複数の経路が競合する点では周期を平面上に並べ、その向きを調べます。辺の質量と分岐の勘定を合わせると閉路が排除されます。
Describe the local arms near a root and at a tie away from the roots. At multiple ties, arrange the periods in the plane and control their orientation. Counting branches together with the edge masses rules out cycles.

4:2 195 最初のモーメントから最高次係数を復元する / Recovering the leading polynomial
$Q$ の根を重複込みで $\xi_j$ とします。$a=1/k$ として、正則モーメントを母関数の係数に直します。定数項が $1$ の級数を $-k$ 乗すると次数 $k+1$ の多項式が得られます。
List the roots $\xi_j$ of $Q$ with multiplicity. Put $a=1/k$ and convert the moments to coefficients of a generating series. Its constant term is one. Raising it to the power $-k$ recovers a polynomial of degree $k+1$.
=\sum_{m\ge0}\frac{(1+a)_m}{m!} M_m w^m=\prod_j (1-\xi_j w)^{-a}
ここで $(1+a)_m$ は上昇階乗です。$m=k+1$ で打ち切っても、復元に必要な全ての係数が残ります。
The factor $(1+a)_m$ is a rising factorial. Truncation after $m=k+1$ retains all coefficients needed for reconstruction.

5:2 1248 通常の辺での飛びと密度 / Jumps and densities on an ordinary edge
辺の両側から近づくと、最短経路として選ばれる枝が切り替わります。左右の経路の差に沿う作用積分を $\Pi$ と置き、向きを固定して微分します。
The chosen shortest ray switches as the parameter crosses an edge. Integrate the action along the difference of the two lifted paths, keep the orientation fixed and differentiate.
=C_{\mathrm L}-C_{\mathrm R}=-\Pi'\qquad d\mu_Q=\frac{d\operatorname{Im}\Pi}{2\pi}

6:1,3 1273 四次の場合の一意性 / Uniqueness in the quartic case
許容条件から台を木の上に絞ります。木の補集合は連結なので、無限遠でのコーシー変換を補集合全体へ延長できます。木は面積ゼロであり、変換がほとんど至る所で決まれば測度も決まります。
Admissibility confines the support to the tree. Its complement is connected, so the exterior Cauchy transform continues throughout the complement. The tree has zero area, and an almost everywhere determination of the transform fixes the measure.

7:3,4 5916 原点で分岐する星形 / A star with a branch point at zero
$Q(z)=z^{k+1}-z$ の各動径について鏡映を考えます。線分の内部からの最短経路が一意なら鏡映で固定され、途中で根を通ってしまいます。各動径が木に含まれ、他の葉は追加できません。
Reflect in a radial line for $Q(z)=z^{k+1}-z$. A unique shortest ray starting inside a radial segment would be fixed by reflection and would have to pass through a root. The tree therefore contains every arm and has no remaining root available for an extra leaf.
=T_Q=\bigcup_{\zeta^k=1}[0,\zeta]

8:5 6057 垂直な枝と接線の向き / A vertical arm and its tangent
辺では作用周期の実部が一定です。弧長で微分すると単位接線 $T$ が掛かります。$Q(z)=z^4+iz$ の正の虚軸上の枝では $T=i$ を取れるため、周期の導関数自体が実数で零でなくても矛盾しません。
The action period has constant real part along the edge. Differentiation in arclength introduces the unit tangent $T$. The positive imaginary arm for $Q(z)=z^4+iz$ admits $T=i$, so a real nonzero derivative of the period is consistent with the condition.
=\operatorname{Re}(T\Pi')=0
`,{
  "1":["最短経路が一つしかない非根では、所定の代数方程式を平面上ほとんど至る所で満たすコンパクト台の補助確率測度は存在しない。","At a nonroot with a unique shortest ray, no compactly supported auxiliary probability solves the required algebraic equation almost everywhere in the plane.",[["oneRay_exclusion","https://github.com/ixixi/heun-spectral-trees/blob/5542a4f12a95a4c36f12b7a662e2d5ae2ef749f2/HeunSpectralTrees/Main/Admission.lean#L19"]]],
  "2":["非共線な根と所定の次数条件のもとで、計数確率測度は弱収束し、スペクトル集合は極限測度の台にハウスドルフ収束する。","For noncollinear leading roots and the stated degree bounds, the counting probabilities converge weakly and the spectra converge in Hausdorff distance to the support of the limit.",[["spectral_selection","https://github.com/ixixi/heun-spectral-trees/blob/5542a4f12a95a4c36f12b7a662e2d5ae2ef749f2/HeunSpectralTrees/Main/Convergence.lean#L25"]]],
  "3":["$k\\ge3$ の非共線の場合、台は全ての根を含む有限の埋め込み木であり、開いた辺で密度が正、各葉は $Q$ の根である。","For $k\\ge3$ with noncollinear leading roots, the support is a finite embedded tree containing every root, with positive density on open edges and leaves among the roots of $Q$.",[["spectral_tree","https://github.com/ixixi/heun-spectral-trees/blob/5542a4f12a95a4c36f12b7a662e2d5ae2ef749f2/HeunSpectralTrees/Main/ThreeProblems.lean#L17"],["connected_exterior","https://github.com/ixixi/heun-spectral-trees/blob/5542a4f12a95a4c36f12b7a662e2d5ae2ef749f2/HeunSpectralTrees/Main/ThreeProblems.lean#L51"]]],
  "4":["階数 $k$ を固定すると、極限の正則モーメント $M_0,\\ldots,M_{k+1}$ からモニック多項式 $Q$ が一意に定まる。","For fixed order $k$, the limiting holomorphic moments $M_0,\\ldots,M_{k+1}$ determine the monic polynomial $Q$.",[["limit_recovery","https://github.com/ixixi/heun-spectral-trees/blob/5542a4f12a95a4c36f12b7a662e2d5ae2ef749f2/HeunSpectralTrees/Main/WeakMoments.lean#L61"]]],
  "5":["根以外で二つの最短経路が競合する通常の辺では、コーシー変換の左側の値から右側の値を引くと作用周期の導関数の符号を反転した値になる。","On an oriented ordinary edge with two minimizing rays away from the roots, the left Cauchy value minus the right equals the negative derivative of the action period.",[["spectral_jump","https://github.com/ixixi/heun-spectral-trees/blob/5542a4f12a95a4c36f12b7a662e2d5ae2ef749f2/HeunSpectralTrees/Main/ExteriorBranch.lean#L23"],["periods_on_tree","https://github.com/ixixi/heun-spectral-trees/blob/5542a4f12a95a4c36f12b7a662e2d5ae2ef749f2/HeunSpectralTrees/Main/ThreeProblems.lean#L58"]]],
  "6":["非共線な根をもつ四次の $Q$ について、各非根での補助測度の条件を課した許容クラスで、無限遠近くの式 (25) は極限測度を一意に定める。","For quartic $Q$ with noncollinear roots, equation (25) near infinity fixes the limit among admissible measures satisfying the auxiliary condition at every nonroot of their support.",[["quartic_characterization","https://github.com/ixixi/heun-spectral-trees/blob/5542a4f12a95a4c36f12b7a662e2d5ae2ef749f2/HeunSpectralTrees/Main/Quartic.lean#L11"]]],
  "7":["$k\\ge3$ かつ $Q(z)=z^{k+1}-z$ なら台は原点を中心とする $k$ 本の線分であり、各枝に質量 $1/k$ がある。","For $k\\ge3$ and $Q(z)=z^{k+1}-z$, the support is a star of $k$ segments, each with mass $1/k$.",[["star_selection","https://github.com/ixixi/heun-spectral-trees/blob/5542a4f12a95a4c36f12b7a662e2d5ae2ef749f2/HeunSpectralTrees/Main/Quartic.lean#L27"]]],
  "8":["三階で $Q(z)=z^4+iz$ のとき、開線分 $(0,i)$ 上で作用周期の実部は零、導関数は実数かつ非零である。","For order three and $Q(z)=z^4+iz$, the action period has zero real part and its derivative is real and nonzero on the open segment $(0,i)$.",[["vertical_jump","https://github.com/ixixi/heun-spectral-trees/blob/5542a4f12a95a4c36f12b7a662e2d5ae2ef749f2/HeunSpectralTrees/Main/Quartic.lean#L38"]]]
});
Proofs.highlight('hst',[
  ["7","単根が何本もの枝の分岐点になる","A simple root can have many arms","$Q(z)=z^{k+1}-z$ の原点は単根ですが、$k$ 本の枝が集まります。独立な $U,X,Y$ を取り、$U$ を $1$ の $k$ 乗根上の一様分布、$X,Y$ を次のベータ分布とすると、極限分布を明示できます。","The origin is a simple root of $Q(z)=z^{k+1}-z$ with $k$ incident edges. Take independent $U,X,Y$ with $U$ uniform on the $k$th roots of unity and $X,Y$ distributed as below. This gives an explicit spectral law.","\\mu_Q=\\operatorname{Law}(U X Y^{1/k})\\qquad X\\sim\\operatorname{Beta}(1,1/k),\\quad Y\\sim\\operatorname{Beta}(1/k,1-1/k)"],
  ["6","四次で一意性に必要な追加条件","The additional condition for a quartic","同じ正則モーメントをもつ正の測度が複数あります。台上の各非根 $t$ で、次の等式を平面上ほとんど至る所で満たすコンパクト台の確率測度 $\\sigma_t$ の存在を要求すると、式 (25) によって一意性が得られます。","Distinct positive measures can have identical holomorphic moments. Equation (25) gives uniqueness when each nonroot $t$ in the support admits a compactly supported probability $\\sigma_t$ satisfying the identity almost everywhere in the plane.","C_{\\sigma_t}(z)^3=\\frac{z-t}{Q(z)}"]
]);
