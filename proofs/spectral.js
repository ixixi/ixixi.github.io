
Proofs.add('zeros','c1c0469ab19734777c809367579dac060bd77033',{"zeros":"paper/main.tex"},String.raw`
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
  "1":["$T>0$ の領域で次数 $D$ 以下の空間上のスペクトルは正かつ単純である。","In the region $T>0$ the spectrum on polynomials of degree at most $D$ is positive and simple.",[["ordered_eigenpairs","https://github.com/ixixi/polynomial-eigenfunction-zeros/blob/c1c0469ab19734777c809367579dac060bd77033/PolynomialEigenfunctionZeros/Positive.lean#L180"]]],
  "2":["変形を戻す途中で許された区間の内部に重根は生じない。","The deformation cannot create a multiple root in either open interval.",[["no_double","https://github.com/ixixi/polynomial-eigenfunction-zeros/blob/c1c0469ab19734777c809367579dac060bd77033/PolynomialEigenfunctionZeros/Collision.lean#L96"],["no_collision","https://github.com/ixixi/polynomial-eigenfunction-zeros/blob/c1c0469ab19734777c809367579dac060bd77033/PolynomialEigenfunctionZeros/Consequences.lean#L40"]]],
  "3":["大きい $t$ で内側と外側の根は $1/t$ と $t$ の別の尺度に分かれる。","At large $t$ the two groups of roots separate on scales $1/t$ and $t$.",[["both_profiles","https://github.com/ixixi/polynomial-eigenfunction-zeros/blob/c1c0469ab19734777c809367579dac060bd77033/PolynomialEigenfunctionZeros/Profiles.lean#L61"]]],
  "4":["第 $j$ 固有値に対応する多項式固有関数の零点のうち $j$ 個が $4$ の左、残る $D-j$ 個が右にある。","Exactly $j$ zeros of eigenpolynomial $j$ lie below four and the other $D-j$ above.",[["ordered_locations","https://github.com/ixixi/polynomial-eigenfunction-zeros/blob/c1c0469ab19734777c809367579dac060bd77033/PolynomialEigenfunctionZeros/RealZeros.lean#L49"]]],
  "5":["正規化した固有値分布の下端は $\\rho=6$ で $4$ に達する。","The scaled spectral support reaches lower edge four at $\\rho=6$.",[["spectral_quantile","https://github.com/ixixi/polynomial-eigenfunction-zeros/blob/c1c0469ab19734777c809367579dac060bd77033/PolynomialEigenfunctionZeros/Quantiles.lean#L54"],["spectral_edges","https://github.com/ixixi/polynomial-eigenfunction-zeros/blob/c1c0469ab19734777c809367579dac060bd77033/PolynomialEigenfunctionZeros/Quantiles.lean#L88"]]],
  "6":["臨界拡大で正規化した多項式固有関数と補正エネルギーは一意な準位に収束する。","At critical scaling the normalized eigenpolynomials and corrected energies converge to a unique level.",[["level_of_limit","https://github.com/ixixi/polynomial-eigenfunction-zeros/blob/c1c0469ab19734777c809367579dac060bd77033/PolynomialEigenfunctionZeros/QuarticLevel.lean#L104"],["critical_limit","https://github.com/ixixi/polynomial-eigenfunction-zeros/blob/c1c0469ab19734777c809367579dac060bd77033/PolynomialEigenfunctionZeros/QuarticConvergence.lean#L106"]]],
  "7":["$\\alpha=1/2,3/2$ で極限解はそれぞれ偶・奇の四次振動子解を与える。","At $\\alpha=1/2,3/2$ the limiting solutions give the even and odd sectors of a quartic oscillator.",[["sector_boundary","https://github.com/ixixi/polynomial-eigenfunction-zeros/blob/c1c0469ab19734777c809367579dac060bd77033/PolynomialEigenfunctionZeros/QuarticRadial.lean#L88"],["critical_tracking","https://github.com/ixixi/polynomial-eigenfunction-zeros/blob/c1c0469ab19734777c809367579dac060bd77033/PolynomialEigenfunctionZeros/QuarticTracking.lean#L80"],["interlace","https://github.com/ixixi/polynomial-eigenfunction-zeros/blob/c1c0469ab19734777c809367579dac060bd77033/PolynomialEigenfunctionZeros/QuarticParity.lean#L202"]]]
});
Proofs.highlight('zeros',[
  ["4","零点の数が固有値の順番を決める","Counting zeros identifies the eigenvalue","論文の作用素で $m>-1$ とし、$e,t$ は実数とします。スペクトルの正値性・単純性などの有限次元の結論と、多項式固有関数の単純零点が $(0,4)$ に $j$ 個、$(4,\\infty)$ に $D-j$ 個あるという結論が共に成り立つ範囲は、次の不等式で決まります。","For the paper’s operator with $m>-1$ and real $e,t$, the finite spectral conclusions and the zero count hold together precisely in the range below. Eigenpolynomial $j$ has $j$ simple zeros in $(0,4)$ and $D-j$ in $(4,\\infty)$.","t+e(12D+4m+10)+2(3D+m+1)>0"]
]);
