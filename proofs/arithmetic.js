// Paired Japanese and English paragraphs. Heading format: key[:premises] [source:]line JA / EN. Use = for a display.
Proofs.add('floors','90485592c1e5b0b64e893862be862723e54b59b7',{"floors": "sources/paper.tex"},String.raw`
指定された素因数を避ける有限グラフに閉路が残っても、そこから出る桁上がり列がすべて周期的なら実軌道は残れない。閉路の有無よりも、その上で読める語が決定的になる。
A finite graph avoiding the chosen divisors can still have cycles. What rules out a genuine orbit is that every infinite walk left in the graph spells an eventually periodic carry sequence.

1 485 実軌道の桁上がりは周期化しない / Genuine carries cannot become periodic
$Q_n=\lfloor\xi(a/b)^n\rfloor$、小数部分を $\theta_n$ と置く。桁上がりは有限個の整数値を取る。
Let $Q_n=\lfloor\xi(a/b)^n\rfloor$ with fractional part $\theta_n$. The carries take finitely many integer values.
=c_n=bQ_{n+1}-aQ_n=a\theta_n-b\theta_{n+1}.
周期 $L$ が始まった後で $D_k=Q_{m+k+L}-Q_{m+k}$ と置けば $b^kD_k=a^kD_0$。互いに素だからすべての $k$ で $b^k\mid D_0$ となり、$Q_n$ 自身が周期化する。これは発散に反する。
Beyond a putative period $L$, set $D_k=Q_{m+k+L}-Q_{m+k}$. Then $b^kD_k=a^kD_0$. Coprimality forces $b^k\mid D_0$ for every $k$, making the floors periodic too, contrary to divergence.

2 546 約数を避ける軌道をすべて含める / Enclosing all orbits avoiding the divisors
指定素数の積 $M$ に対し互いに素な剰余 $q$ と小数部のセル $j=\lfloor K\theta_n\rfloor$ を状態とする。次の状態 $(z,k)$ への辺は合同式 $bz\equiv aq+e\pmod M$ と次の必要条件で残す。
Use a unit residue $q$ modulo the product $M$ of the selected primes and a cell $j=\lfloor K\theta_n\rfloor$. Retain edges to $(z,k)$ by the congruence $bz\equiv aq+e\pmod M$ and the necessary bounds
=aj-b(k+1)<eK<a(j+1)-bk.
実現不能な辺が混ざっても、約数を避け続ける軌道は必ず無限歩道を与える。
Spurious edges are harmless. Every orbit avoiding the divisors on a tail must give an infinite walk.

3 1564 強連結成分で語の位相を検査する / Certifying the phase of the output words
有限グラフの無限歩道はやがて一つの強連結成分に留まる。基点での閉歩道の出力語がすべて可換なら共通の原始語の冪になる。基点からの経路長を位相として各辺の各文字を検査すれば、この成分で出力は周期化する。鎖の縮約でも辺に語全体を残すのでこの判定が使える。
An infinite walk eventually stays in one strongly connected component. Commuting closed words at a basepoint are powers of one primitive word. Using path lengths from the basepoint as phases, checking each letter on each edge certifies periodic output. Contracting chains preserves the test because edges retain their entire words.

5:2,3 766 細分のたびに無限歩道の尾を残す / Preserve a tail at every refinement
細かいセルを粗いセルへ射影すると辺の二つの条件は保たれる。粗いグラフの過渡部分を捨て、周期出力を認証した成分も捨ててよい。非周期の無限歩道があったなら、ある時点からは未認証の一成分に閉じ込められるからである。
Projecting fine cells to coarse cells preserves both edge conditions. Discard transient pieces and components with certified periodic output. Any aperiodic infinite walk would eventually remain inside a single uncertified component.
$7/5$ では法 $4290$ のまま $K=32,128,512,2048$ と進める。最後に消えるのは未認証の部分である。実際、周期の長さが12の成分にも原始語の長さが4のものがある。
For $7/5$ keep modulus $4290$ and refine through $K=32,128,512,2048$. The uncertified remainder vanishes. Cycles survive, including a component of period twelve whose primitive output word has length four.

6:3 1131 強制された鎖を語に置き換える / Contract a forced path without losing its letters
巡回成分の各頂点の出辺が一本なら成分は一閉路であり、出力の位相が直ちに決まる。そうでなければ分岐点を残し、次の分岐点までの一意な道を、そのラベルを順に連結した一本の辺とする。途中で永久に止まる決定的な閉路は強連結性に反する。
If each vertex of a cyclic component has one outgoing edge, it is a cycle with an immediate phase assignment. Otherwise keep the branching vertices and concatenate all labels on each forced path to the next branch. A deterministic loop trapping such a path would violate strong connectivity.
位相は辺の本数でなく語長だけ進む。始点を最初の分岐点に移せば、残る無限語は文字単位で一致する。
Advance the phase by the length of the word. Starting at the first branch recovers the original infinite suffix letter for letter.

7:6,2 1277 新しい素数で語の途中もふるう / Sieve inside a contracted edge
$p\nmid b$ を加える際、頂点に付けた非零剰余を辺の語に沿って動かす。長さ $\ell$ の辺が残る条件は
For a new prime $p\nmid b$, propagate a nonzero residue through the word on each edge. An edge of length $\ell$ survives precisely under the conditions
=q_{i+1}=b^{-1}(aq_i+c_i)\pmod p,\qquad q_0,\ldots,q_\ell\ne0.
縮約で見えなくなった時刻にも整除条件が課される。実軌道では $q_i$ に床の実際の剰余を取れるため、新しい素数も避ける軌道は持ち上がる。
This tests even the times hidden by contraction. The actual floor residues lift any orbit avoiding the enlarged prime set.

8:7 1961 二つの底で異なる縮約の向き / Two directions of contraction
$5/2$ では剰余を追加しながら除去と出次数一の鎖の縮約を繰り返す。$5/3$ では辺の向きと各語の文字順をともに反転して同じ操作を行い、元の向きに戻す。これで入次数一の鎖もまとめられる。逆向きの操作を使うのは巡回成分の内部で、有限の接頭部分は切り捨てられる。
For $5/2$ alternate residue lifts with removal and contraction of unique-successor chains. For $5/3$ reverse both the edges and the letters of each word, contract, then reverse back. This also compresses unique-predecessor chains. The backward pass takes place inside recurrent components, where a finite initial segment may be discarded.
最後に用いる素数は順に $31,37$。いずれも未認証の巡回成分が残らず、回避する無限軌道があればその出力は最終的に周期的になる。
The largest primes used are $31$ and $37$, respectively. Neither computation leaves an uncertified cyclic component, forcing eventual periodicity on any indefinitely avoiding orbit.

4:1,5,8 2129 三つの底で合成数が無限に現れる / Infinitely many composite terms in each sequence
指定素数で割れる項が有限個なら、最後の一項を越えたところから回避軌道が始まる。どの底でも証明書はその桁上がり列に周期的な尾を強制し、実軌道の非周期性に反する。床の値はやがて指定素数の最大値も超えるので、得られた約数は真の約数になる。
If only finitely many terms had one of the designated divisors, an avoiding orbit would start just after the last one. For each base the corresponding certificate forces a periodic carry tail, contradicting nonperiodicity for real orbits. The floors eventually exceed the largest designated prime, making each such divisor proper.

9:1 2191 有限の周期区間に滞在できる時間 / Bound the length of a periodic run
時刻 $u$ からの長さ $\ell$ の語が周期 $d\le\ell$ を持つなら、無限列に用いた引き算を $\ell-d$ 回行える。$r=a/b$、$P=Q_0>b/(a-b)$ のもとで
If a word of length $\ell$ starting at $u$ has period $d\le\ell$, the subtraction for infinite tails works $\ell-d$ times. With $r=a/b$ and $P=Q_0>b/(a-b)$ this yields
=b^{\ell-d}\le Q_{u+d}-Q_u\qquad <r^d(Q_u+1).
$Q_u+1<r^u(P+2)$ だから、滞在時間は入った時刻に対して傾き $\log_b r$ の一次式で抑えられる。
Since $Q_u+1<r^u(P+2)$, the residence time has an affine bound in the entry time with slope $\log_b r$.

10:2,3 2490 周期成分の訪問回数を別に数える / Count visits to cyclic components separately
$7/5$ の連続する床がともに $2,5$ を避けると、桁上がりは偶数で $5$ の倍数ではない。候補は $-4,-2,2,4,6$ に絞られ、法には $429$ を残せばよい。これで遷移先の剰余は一意になる。
For $7/5$, avoiding $2$ and $5$ at consecutive floors makes each carry even and prime to five. Only $-4,-2,2,4,6$ remain. Modulus $429$ now suffices and gives a unique successor residue per carry.
$K=2048$ で成分を縮めた非巡回グラフに二つの高さを付ける。一方は成分間の移動を高々64回に、他方は周期成分の訪問を高々6回に抑える。認証された周期の最大値は13である。
At $K=2048$ assign two heights on the acyclic quotient. They bound transitions between components by 64 and visits to periodic components by six. The largest certified period is thirteen.

11:9,10 2338 $7/5$ の待ち時間に対する明示上界 / An explicit waiting time for $7/5$
$\gamma=5/4>1+\log_5(7/5)$ とし、$L$ を $5^L\ge P+2$ となる最小の非負整数とする。一つの周期成分を出る時刻は $\gamma u+L+13\gamma$ 以下である。成分間の移動をすべて最初に置くと後続の増幅が最大になる。従って回避できる辺数は
Set $\gamma=5/4>1+\log_5(7/5)$ and take $L$ least nonnegative with $5^L\ge P+2$. Exit occurs by $\gamma u+L+13\gamma$ for one periodic component. Charging all intercomponent transitions first maximizes their subsequent amplification. The number of avoiding edges is at most
=64\gamma^6+(L+13\gamma)\sum_{j=0}^5\gamma^j\qquad <428+12L.
従って $P>13$ なら、遅くともこの整数上界の時刻までには真の約数が現れる。
For $P>13$ a proper divisor must thus appear by that integer time bound.
`,{
  "1":["既約な $a/b>1$ で $b>1$、$\\xi>0$ なら、床の桁上がり列はいかなる時点からも周期的にならない。","For reduced $a/b>1$ with $b>1$ and $\\xi>0$, the floor carries have no periodic tail.",[["carry_not_eventually_periodic","https://github.com/ixixi/rational-floor-certificates/blob/90485592c1e5b0b64e893862be862723e54b59b7/supplement/lean/MathPaper/Nonperiodic.lean#L34"],["floor_carry_not_eventually_periodic","https://github.com/ixixi/rational-floor-certificates/blob/90485592c1e5b0b64e893862be862723e54b59b7/supplement/lean/MathPaper/Nonperiodic.lean#L67"]]],
  "2":["指定素数を避ける床と小数部の軌道は、各時刻で合同条件とセルの交差条件を満たす辺をたどる。","Every orbit avoiding the designated primes follows graph edges satisfying both the residue congruence and the cell intersection condition.",[["orbit_state_legal","https://github.com/ixixi/rational-floor-certificates/blob/90485592c1e5b0b64e893862be862723e54b59b7/supplement/lean/MathPaper/Success.lean#L20"],["orbit_edge","https://github.com/ixixi/rational-floor-certificates/blob/90485592c1e5b0b64e893862be862723e54b59b7/supplement/lean/MathPaper/Graph.lean#L20"]]],
  "3":["成分内の各辺で認証済みの位相が語長だけ進めば、そこに留まる歩道の出力は周期的になる。","If each edge advances a certified phase by its word length, every walk remaining in that component has periodic output.",[["phase_labels_periodic","https://github.com/ixixi/rational-floor-certificates/blob/90485592c1e5b0b64e893862be862723e54b59b7/supplement/lean/MathPaper/Certificate.lean#L49"],["phase_output_periodic","https://github.com/ixixi/rational-floor-certificates/blob/90485592c1e5b0b64e893862be862723e54b59b7/supplement/lean/MathPaper/Word/Cert.lean#L71"]]],
  "5":["セルを細分しても、回避軌道の尾は粗い段階の証明書が残した状態の上にある。","After cell refinement, the tail of every avoiding orbit still projects into the states retained by the coarser certificate.",[["refined_state_mem","https://github.com/ixixi/rational-floor-certificates/blob/90485592c1e5b0b64e893862be862723e54b59b7/supplement/lean/MathPaper/Graph.lean#L72"],["certified_orbit_retained_tail","https://github.com/ixixi/rational-floor-certificates/blob/90485592c1e5b0b64e893862be862723e54b59b7/supplement/lean/MathPaper/Success.lean#L49"]]],
  "6":["出次数一の鎖を語付きの辺に縮約しても、周期性が未認証の歩道の尾とその出力は保存される。","Contracting chains of outdegree one into word edges preserves the tail and output of every walk whose periodicity is unresolved.",[["contract_tail","https://github.com/ixixi/rational-floor-certificates/blob/90485592c1e5b0b64e893862be862723e54b59b7/supplement/lean/MathPaper/Word/Cert.lean#L204"],["WordCert.stage_tail","https://github.com/ixixi/rational-floor-certificates/blob/90485592c1e5b0b64e893862be862723e54b59b7/supplement/lean/MathPaper/Word/Cert.lean#L269"]]],
  "7":["新しい素数も避ける実軌道は、縮約された語の途中でも剰余が消えず、拡大グラフへ持ち上がる。","An orbit avoiding the new prime lifts to the refined graph because its residue stays nonzero even inside each contracted word.",[["runWord_orbit","https://github.com/ixixi/rational-floor-certificates/blob/90485592c1e5b0b64e893862be862723e54b59b7/supplement/lean/MathPaper/Word/Lift.lean#L55"],["lift_tail","https://github.com/ixixi/rational-floor-certificates/blob/90485592c1e5b0b64e893862be862723e54b59b7/supplement/lean/MathPaper/Word/Lift.lean#L90"]]],
  "8":["$5/2$ と $5/3$ の証明書は、指定素数を避け続ける歩道の出力に周期的な尾を強制する。","For $5/2$ and $5/3$, the certificates force a periodic output tail on any walk that keeps avoiding the specified primes.",[["five_halves_success","https://github.com/ixixi/rational-floor-certificates/blob/90485592c1e5b0b64e893862be862723e54b59b7/supplement/lean/MathPaper/Word/FiveHalves.lean#L20"],["five_thirds_success","https://github.com/ixixi/rational-floor-certificates/blob/90485592c1e5b0b64e893862be862723e54b59b7/supplement/lean/MathPaper/Word/FiveThirds.lean#L47"]]],
  "4":["任意の $\\xi>0$ で、底が $7/5$、$5/2$、$5/3$ のいずれでも指数列の床は無限回合成数になる。","For every $\\xi>0$ and each base $7/5$, $5/2$ or $5/3$, the floors of the scaled powers are composite infinitely often.",[["floor_seven_fifths_composite","https://github.com/ixixi/rational-floor-certificates/blob/90485592c1e5b0b64e893862be862723e54b59b7/supplement/lean/MathPaper/Main.lean#L16"],["floor_five_halves_composite","https://github.com/ixixi/rational-floor-certificates/blob/90485592c1e5b0b64e893862be862723e54b59b7/supplement/lean/MathPaper/Word/FiveHalves.lean#L33"],["floor_five_thirds_composite","https://github.com/ixixi/rational-floor-certificates/blob/90485592c1e5b0b64e893862be862723e54b59b7/supplement/lean/MathPaper/Word/FiveThirds.lean#L61"]]],
  "9":["$P>b/(a-b)$ なら、時刻 $u$ から続く固定周期の桁上がり語の長さは $u$ の一次式で抑えられる。","When $P>b/(a-b)$, the length of a carry run of fixed period starting at time $u$ is bounded by an affine function of $u$.",[]],
  "10":["$7/5$ の縮約グラフでは成分間の移動は高々64回、周期成分の訪問は高々6回で、認証周期は13以下である。","For $7/5$, a path makes at most 64 component transitions and visits at most six periodic components, with certified periods at most 13.",[]],
  "11":["底 $7/5$ で $P>13$ とし、$5^L\\ge P+2$ を満たす最小の整数を $L$ とすると、時刻 $428+12L$ までに真の約数が現れる。","For $7/5$ and $P>13$, let $L$ be the least integer with $5^L\\ge P+2$. A proper divisor occurs by time $428+12L$.",[]]
});

Proofs.add('pisot','3434cc4e3aa0de585edc8853fa2cc6aa1aec2a00',{"pisot": "paper/main.tex"},String.raw`
床と整数トレースの差は一ビットに収まる。素数性はその値を合同式で固定し、最大絶対値の非実共役対は同じ値を無限回反転させる。
A single bit separates the floor from the integral trace. Primality would freeze that bit by congruences, while the dominant nonreal conjugate pair forces it to change infinitely often.

1 79 トレースを法九で固定する / Freezing the trace modulo nine
$n_j=3^j$、$t_j=\operatorname{Tr}(\alpha^{n_j})$ とする。真の共役の冪和 $s_j=t_j-\alpha^{n_j}$ は零に収束するので、やがて床は $F_j=t_j-h_j$、$h_j=\mathbf1_{s_j>0}$ となる。共役の冪和に対する二つの恒等式
Put $n_j=3^j$ and $t_j=\operatorname{Tr}(\alpha^{n_j})$. The proper-conjugate sum $s_j=t_j-\alpha^{n_j}$ tends to zero, so eventually $F_j=t_j-h_j$ with $h_j=\mathbf1_{s_j>0}$. For the power sums of the conjugates one has
=p_3=p_1^3+3a,\qquad p_9=p_3^3+3a^3+9b.
ここで $a,b$ は有理整数である。従って $p_9\equiv p_3\pmod9$ となり、反復すると $t_j\bmod9$ は $j\ge1$ で一定になる。
Here $a,b$ are rational integers. Thus $p_9\equiv p_3\pmod9$, and iteration fixes $t_j\bmod9$ from $j=1$ onward.

2:1 97 その時点の床を法に選ぶ / Using the current floor as modulus
以後の床がすべて素数と仮定し、十分大きな $j$ で $q=F_j$ を選ぶ。分解体の次数を $D$ とすると、$q\not\equiv\pm1\pmod9$ なら $v_3(q^{2D}-1)=1+v_3(D)$ で開始位置は $q$ に依存しない。有限体での冪の周期性から法 $2,q$ のトレースが同時に戻る $k>j$ を任意に大きく取れる。
Assume all late floors are prime and choose $q=F_j$ at a large index. With splitting-field degree $D$, if $q\not\equiv\pm1\pmod9$ then $v_3(q^{2D}-1)=1+v_3(D)$, a starting bound independent of $q$. Finite-field periodicity gives arbitrarily late $k$ with simultaneous trace return modulo $2$ and $q$.
両方の床は奇数なので $h_k=h_j$、従って $q\mid F_k$ となり矛盾する。ゆえに床は法九で $\pm1$ に限られ、トレースの候補 $\{-1,1\}$ と $\{0,2\}$ は交わらないので $h_j$ が固定される。
Oddness forces $h_k=h_j$, hence $q\mid F_k$, a contradiction. Thus the floors are eventually $\pm1$ modulo nine. The disjoint trace classes $\{-1,1\}$ and $\{0,2\}$ force a constant correction.

4 142 最大絶対値の共役対は一組だけ / Isolate the dominant conjugate pair
非実共役 $z$ を $\alpha$ に送る自己同型 $\sigma$ を取る。$z^m=\bar z^m$ は像の絶対値が一方だけ一を超えるため不可能である。他に同じ絶対値の $x$ があれば、$x\bar x=z\bar z$ に $\sigma$ を作用させる。
Choose an automorphism $\sigma$ sending a nonreal conjugate $z$ to $\alpha$. The images of $z^m$ and $\bar z^m$ lie on opposite sides of the unit circle, so they cannot coincide. If a third conjugate $x$ has the same modulus, apply $\sigma$ to $x\bar x=z\bar z$.
=|\sigma x\,\sigma\bar x|<1\qquad\le |N(\alpha)|\le\alpha|\sigma\bar z|.
最後の不等式は残りの共役がすべて単位円内にあるためである。従って残差は最大対に比べて指数的に減衰する。
The last inequality uses that every omitted conjugate lies inside the unit circle. The remaining terms therefore decay exponentially relative to the leading pair.

3:4 140 小さい共役に消されない振動 / Oscillation that survives the smaller conjugates
最大の真の共役 $z$ を $\alpha$ に移す自己同型とノルムの整数性から、同じ絶対値を持つのは $z,\bar z$ のみで、$z$ の正冪は実にならない。$u_j=\cos(3^j\arg z)$ とすれば
Send a dominant proper conjugate $z$ to $\alpha$ by a field automorphism. Integrality of the norm excludes ties outside $z,\bar z$, and no positive power of $z$ is real. For $u_j=\cos(3^j\arg z)$,
=s_j/|z|^{3^j}=2u_j+o(1),\qquad u_{j+1}=4u_j^3-3u_j.
三倍角写像は $[-1/16,1/2]$ 内で絶対値を少なくとも二倍にする。片側に留まる可能性を排除し、符号を反転して同じ議論をすると、$\pm1/16$ の両側を無限回訪れる。従って残差を含めても $h_j$ は固定されない。
The triple-angle map at least doubles the modulus on $[-1/16,1/2]$. Excluding eventual confinement to one side and repeating with signs reversed gives infinitely many visits beyond both $\pm1/16$. Even the full sum cannot have a fixed correction.
実際、やがて $u_j\ge-1/16$ とすると、一度でも $u_j\le1/2$ なら以後同じ区間で絶対値が倍増し続ける。常に $u_j>1/2$ なら、今度は $1-u_{j+1}=(1-u_j)(2u_j+1)^2$ が有界性に反する。
Indeed, assume eventually $u_j\ge-1/16$. Once $u_j\le1/2$, the same interval traps the orbit and its modulus keeps doubling. If instead $u_j>1/2$ throughout, the identity $1-u_{j+1}=(1-u_j)(2u_j+1)^2$ contradicts boundedness.

5:2,3 173 二つの部分列が強制する矛盾 / Contradict eventual primality on two subsequences
正負それぞれの部分列で主項 $2u_j$ は零から一様に離れている。残差がこれを覆せなくなると、床とトレースの差は両方の値を無限回取る。これは素数性から得た固定値と両立しない。床は発散するので、素数でない項は十分先では合成数である。
On both subsequences $2u_j$ stays uniformly away from zero. Once the remainder cannot reverse its sign, the floor correction takes both values infinitely often, contradicting the constant forced by primality. The floors diverge, so the late nonprime terms are composite.
`,{
  "1":["三乗反復のトレースは法九でやがて一定になり、床との差はやがて零か一に限られる。","Along iterated cubing, the trace eventually stabilizes modulo nine and differs from the floor by zero or one.",[["trace_floor","https://github.com/ixixi/pisot-composite-floors/blob/3434cc4e3aa0de585edc8853fa2cc6aa1aec2a00/PisotFloors/TraceFloor.lean#L15"],["trace_nine","https://github.com/ixixi/pisot-composite-floors/blob/3434cc4e3aa0de585edc8853fa2cc6aa1aec2a00/PisotFloors/TraceModNine.lean#L63"]]],
  "2":["床がやがてすべて素数なら、法二と床自身を法とする同時回帰により、トレースから床への補正は一定になる。","If all sufficiently late floors are prime, simultaneous return modulo two and a floor prime forces an eventually constant trace correction.",[["common_return","https://github.com/ixixi/pisot-composite-floors/blob/3434cc4e3aa0de585edc8853fa2cc6aa1aec2a00/PisotFloors/Period.lean#L56"],["Pisot.eventual_correction","https://github.com/ixixi/pisot-composite-floors/blob/3434cc4e3aa0de585edc8853fa2cc6aa1aec2a00/PisotFloors/Criterion.lean#L71"]]],
  "4":["最大絶対値の真の共役 $z$ が非実なら、同じ絶対値の真の共役は $z,\\bar z$ だけで、どの正冪も実にならない。","If a dominant proper conjugate $z$ is nonreal, only $z$ and $\\bar z$ share its modulus and no positive power of $z$ is real.",[["conjugate_gap","https://github.com/ixixi/pisot-composite-floors/blob/3434cc4e3aa0de585edc8853fa2cc6aa1aec2a00/PisotFloors/Conjugates.lean#L39"],["Pisot.separation","https://github.com/ixixi/pisot-composite-floors/blob/3434cc4e3aa0de585edc8853fa2cc6aa1aec2a00/PisotFloors/Orbit.lean#L208"]]],
  "3":["三倍角軌道が正負の両側を零から離れて無限回訪れるので、共役の冪和は両符号を無限回取る。","The tripling orbit visits both signs away from zero infinitely often, forcing the sum of the proper conjugate powers to take both signs infinitely often.",[["escape","https://github.com/ixixi/pisot-composite-floors/blob/3434cc4e3aa0de585edc8853fa2cc6aa1aec2a00/PisotFloors/Dynamics.lean#L13"],["pair_signs","https://github.com/ixixi/pisot-composite-floors/blob/3434cc4e3aa0de585edc8853fa2cc6aa1aec2a00/PisotFloors/Dominance.lean#L72"]]],
  "5":["最大絶対値の真の共役に非実なものを持つ Pisot 数では、三乗反復の床が無限回合成数になる。","For a Pisot number with a nonreal dominant proper conjugate, the floors of its iterated cubes are composite infinitely often.",[["composite_of_signs","https://github.com/ixixi/pisot-composite-floors/blob/3434cc4e3aa0de585edc8853fa2cc6aa1aec2a00/PisotFloors/CompositeOften.lean#L28"],["pisot_composite","https://github.com/ixixi/pisot-composite-floors/blob/3434cc4e3aa0de585edc8853fa2cc6aa1aec2a00/PisotFloors/Main.lean#L10"]]]
});

Proofs.add('mills','9b6270e9a9e5e735c9a9412dcc568919135c2e03',{"mills": "paper/revised.tex"},String.raw`
出力の素数判定が入力の連続する二段の中間に来ると、出力の候補数と一候補あたりの逆像数で、素数密度の損失が二度生じる。この二重の損失が解析写像の指数を離散化する。
An output prime test strictly between successive input levels pays twice for prime density, once for the output labels and once for their preimages. The double loss forces a discrete exponent for the analytic map.

9 270 平均二乗で対数の損失を一つ防ぐ / Save a logarithm by averaging the endpoints
$1<c\le2$ で $h=1/(20Y)$ とする。論文がリーマン予想を用いて $\rho=1/2+i\gamma$ と書く零点に対し、次の和を取る。
For $1<c\le2$ put $h=1/(20Y)$. Using the Riemann hypothesis as in the paper, write $\rho=1/2+i\gamma$ and form
=F(t)=\sum_{|\rho|<Y^4}\left(\frac{e^{\rho h}-1}{\rho h}\right)^3e^{i\gamma t}.
固定長の区間を少し長い区間で覆い、その始点も平均してから二乗を展開する。周波数差 $\Delta$ ごとに積分が二つ掛かり、減衰が $(1+|\Delta|)^{-2}$ になる。係数の絶対値の和は単位区間で $O(\log Y)$、全体で $O(Y\log Y)$。従って
Cover a fixed interval by a slightly longer interval and average its starting point before expanding the square. For a frequency gap $\Delta$, the two integrals multiply to give summable decay $(1+|\Delta|)^{-2}$. Absolute coefficient mass is $O(\log Y)$ in each unit interval and $O(Y\log Y)$ overall. Hence
=\int_L^{L+3}|F(t)|^2\,dt\ll Y\log^2 Y.

10 312 一つの親に子素数が乏しいときの下界 / What a single deficient parent costs
$p\in[Y,2Y)$ ごとに $\log(p^c)$ の直後に長さ $1/(64Y)$ の区間を取る。von Mangoldt 和 $U$ を幅 $h$ の三階差分核で平滑化すると、そこに寄与する素数は $p^c\le q,\ q+1<(p+1)^c$ を満たす。明示公式で現れるのは上と同じ零点和である。
Give each $p\in[Y,2Y)$ an interval of length $1/(64Y)$ immediately after $\log(p^c)$. In a von Mangoldt sum $U$ smoothed by a third difference of step $h$, the contributing primes satisfy $p^c\le q,\ q+1<(p+1)^c$. The explicit formula involves the same zero sum.
=U(t)=e^t(e^h-1)^3-e^{t/2}h^3 F(t)+E(t).
子の数が $p^{c-1}/(480\log p)$ 未満なら、素数冪の寄与も含めて $U(t)$ と $|E(t)|$ がそれぞれ $e^th^3/4$ 以下になる。従って区間全体で $|F(t)|^2\ge e^t/4$ が必要になる。
With fewer than $p^{c-1}/(480\log p)$ children, both $U(t)$, including prime powers, and $|E(t)|$ are at most $e^th^3/4$. Thus $|F(t)|^2\ge e^t/4$ throughout this interval.

6:9,10 289 分岐の乏しい親の総数 / Count deficient parents
各区間は互いに素で、例外一つごとに二乗積分へ少なくとも $Y^{c-1}/256$ を寄与する。全積分の上界と突き合わせれば例外の数は
The disjoint intervals charge at least $Y^{c-1}/256$ per exception against the same integral. Comparing with the global bound gives at most
=O(Y^{2-c}\log^2Y).
従って $2-c<\sigma<1$ を取れば、二進区間で和を取って例外素数の重み $p^{-\sigma}$ は可算和として有限になる。$c>2$ なら $\vartheta$ の誤差 $O_c(p^{c/2}\log^2p)$ が主項 $p^{c-1}$ より小さく、十分大きな親をすべて使える。
Choose $2-c<\sigma<1$ and sum over dyadic ranges. Exceptional primes then have finite total weight $p^{-\sigma}$. When $c>2$ the error $O_c(p^{c/2}\log^2p)$ in the estimate for $\vartheta$ is smaller than the main term $p^{c-1}$, so all sufficiently large parents work.

1:6 251 全深さで分岐を残す / Keep branching at every depth
例外の総重量を $D$ とし、子の半数以上を失った親を順に除く。例外ではない大きな親が新たに消えるとき、既に消えた子の重みの総和は親の重みの二倍以上である。実際、その比の下界は $p^{(c-1)(1-\sigma)}/\log p$ の定数倍で発散する。
Let $D$ be the exceptional weight. Iteratively remove parents losing at least half their children. For each sufficiently large nonexceptional parent newly removed, its lost children weigh at least twice as much. The ratio grows at least as a constant times $p^{(c-1)(1-\sigma)}/\log p$.
=W_{n+1}\le D+\tfrac12 W_n,\qquad W_0=0.
異なる親の子は重ならないので、閾値以上での削除重量 $W_n$ は全段を通じて $2D$ 以下に収まる。一方、全素数の重みの和は発散する。任意に大きな親が残り、各親の子は有限個だから、極限でも半数を超える子が残る。
Children of different parents are disjoint, so the deleted weight $W_n$ above the threshold never exceeds $2D$, even in the limit. Total prime weight diverges. Arbitrarily large parents survive and each finite child set retains more than half its members.

7:1 118 残った子を実際の入力にする / Realize surviving children as inputs
各枝で条件 $p_n\le x^{c^n}<p_n+1$ の区間を入れ子にする。次の閉区間の右端は前の右端より真に小さいので、共通点は半開条件も満たす。従って一つの親の下に残した各子が実際の入力を少なくとも一つ持ち、異なる子の入力は異なる。
Nest the intervals $p_n\le x^{c^n}<p_n+1$ along a branch. The next closed interval ends strictly below the old right endpoint, so the limit respects even the half-open condition. Every retained child thus supplies an actual input, distinct from those of its siblings.
深い共通接頭部を固定すれば、それらを導関数の消えない一つの近傍にまとめられる。ここで初めて分岐数を局所的な写像の評価に使える。
A sufficiently long common prefix places these inputs in one neighborhood where the derivative stays nonzero. This allows a local estimate for the map to use the full branching bound.

2:7 133 中間の出力段を排除する / Excluding intermediate output levels
対数座標で局所双 Lipschitz な写像を $g$ とし、$P=c^nu,\ R=cP,\ Q=d^jg(u)$ と置く。$Q$ が両端から $\delta P$ 以上離れると、同じ親の子集合 $S$ の出力素数は長さ $O(e^{Q-P})$ の区間に入り、一つの出力に対応する子素数は長さ $O(e^{R-Q})$ の区間に入る。両方に Brun–Titchmarsh を使うと
In logarithmic coordinates let $g$ be locally bi-Lipschitz and write $P=c^nu,\ R=cP,\ Q=d^jg(u)$. If $Q$ lies between the endpoints at distance at least $\delta P$ from each, outputs of the sibling set $S$ lie in an interval of length $O(e^{Q-P})$. Children above any one output lie in an interval of length $O(e^{R-Q})$. Twice applying Brun–Titchmarsh bounds their total by
=\#S\ll\frac{e^{Q-P}}P\frac{e^{R-Q}}P=\frac{e^{R-P}}{P^2}.
残した木では十分深い段でこの定数を任意に超えるだけの子を取れるため矛盾する。
At every sufficiently deep level the retained tree beats this bound by an arbitrarily large constant.

3:2 181 離散的な位相と解析接続 / Discrete phase and analytic continuation
従って $j\log_c d+\log_c(g(u)/u)$ の整数までの距離は零に収束する。最近整数の隣接差を取れば $\log_c d=s$ は正の整数、残りも整数 $k$ となる。連続性で局所的に $k$ が固定され、集積点での一致から解析接続により $F(x)=x^{c^k}$ が従う。
Thus the distance of $j\log_c d+\log_c(g(u)/u)$ to the integers tends to zero. Successive differences of nearest integers give $\log_c d=s$ a positive integer, and the intercept an integer $k$. Continuity fixes $k$ locally. Agreement at an accumulation point extends analytically to $F(x)=x^{c^k}$.

8:3 211 一変数の分類を各切片で固定する / Freeze the exponent on neighboring slices
非定数性と各座標の集積性から、一座標で非定数となる切片がある。その座標の異なる二入力で値が異なることは、他の入力を少し動かしても保たれる。従って近傍の許容切片すべてに一変数の分類が使える。
Nonconstancy and accumulation in each coordinate give a slice varying in one coordinate. Distinct values at two fixed inputs persist under small changes of the other inputs. The one-variable classification thus applies on every neighboring admissible slice.
一つの固定入力での値は離散的な候補から選ばれるので指数は局所一定になる。他の座標について順に一致の定理を使えば、積集合の外でも同じ一座標の式が成り立つ。
Evaluation at one fixed input selects from discrete values and fixes the exponent locally. Apply the identity theorem successively in the other coordinates to extend this single-coordinate formula beyond the product set.

4:8 235 最初の段が負の反復を排除する / The first level excludes negative iterates
全集合上で $s+k\le0$ なら第零段も必ず素数となり、対数集合を $c$ で何度でも割れる。これは第一段の下限に反する。自己写像では $s=1$ なので $k\ge0$ となる。
On the full input set, $s+k\le0$ would force the level-zero test and permit indefinite division of logarithms by $c$, contradicting the lower bound at level one. For self-maps $s=1$, so $k\ge0$.

5:1 397 同じ素数木の Hausdorff 次元 / Hausdorff dimension of the same prime tree
各親でパラメータ区間を子の個数だけ等分して枝を符号化する。最初に二枝が異なる段で、相異なる奇素数の間隔が像の距離に下界を与える。それ以前の分岐数の積でパラメータ側の距離を抑えると、任意の $0<r<1$ に対して
Code branches by subdividing the parameter interval equally among children. At the first split, spacing of distinct odd primes bounds the image separation from below. Accumulated branching controls the parameter distance, giving for every $0<r<1$
=|s-t|\le C_r|x(s)-x(t)|^r.
逆写像が区間全体を覆うため像の次元は少なくとも $r$ である。$r$ を一に近づけると、木に残った初期素数を固定しても次元一が従う。
The inverse maps onto an interval, so the image has dimension at least $r$. Letting $r$ approach one proves full dimension even with a retained initial prime fixed.
`,{
  "9":["リーマン予想のもとで、平滑化した零点和の二乗積分は任意の長さ三の区間で $O(Y\\log^2 Y)$ となる。","Under the Riemann hypothesis, the smoothed zero sum has squared integral $O(Y\\log^2 Y)$ over every interval of length three.",[["frequency_sharp","https://github.com/ixixi/mills-hausdorff-fourier/blob/afdebb40127fcfc62b840f1d78964633542159ac/MillsMeasure/FrequencyMean.lean#L184"],["zero_local","https://github.com/ixixi/mills-hausdorff-fourier/blob/afdebb40127fcfc62b840f1d78964633542159ac/MillsMeasure/ZeroLocal.lean#L100"]]],
  "10":["子が少ない親素数の直後には、長さ $1/(64Y)$ の区間全体で零点和の二乗が $e^t/4$ 以上となる。","Each deficient parent forces a full interval of length $1/(64Y)$ on the log scale where the squared zero sum is at least $e^t/4$.",[["poor_kernel","https://github.com/ixixi/mills-hausdorff-fourier/blob/afdebb40127fcfc62b840f1d78964633542159ac/MillsMeasure/LocalKernel.lean#L151"],["low_large","https://github.com/ixixi/mills-hausdorff-fourier/blob/afdebb40127fcfc62b840f1d78964633542159ac/MillsMeasure/DetectorSpectrum.lean#L112"]]],
  "6":["$1<c\\le2$ では二進区間の例外親は $O(Y^{2-c}\\log^2 Y)$ 個で、$c>2$ では例外は有限個である。","For $1<c\\le2$ there are $O(Y^{2-c}\\log^2 Y)$ deficient parents in a dyadic interval. For $c>2$ there are only finitely many exceptions in total.",[["spectral_poor_count","https://github.com/ixixi/mills-hausdorff-fourier/blob/afdebb40127fcfc62b840f1d78964633542159ac/MillsMeasure/SpectralParents.lean#L55"],["rich_parents","https://github.com/ixixi/mills-hausdorff-fourier/blob/afdebb40127fcfc62b840f1d78964633542159ac/MillsMeasure/PrimeBranching.lean#L39"]]],
  "1":["例外親の総重量が有限なら、各親が子の半数を超えて保持する無限木を任意に大きな素数から始められる。","Finite total exceptional weight yields infinite trees with arbitrarily large starting primes in which every parent retains more than half its children.",[["lost_bound","https://github.com/ixixi/mills-hausdorff-fourier/blob/afdebb40127fcfc62b840f1d78964633542159ac/MillsMeasure/Prune.lean#L129"],["retained_tree","https://github.com/ixixi/mills-hausdorff-fourier/blob/afdebb40127fcfc62b840f1d78964633542159ac/MillsMeasure/Prune.lean#L207"]]],
  "7":["残した各子には実際の入力が存在し、共通の接頭部を深くすればそれらを一つの局所近傍に収められる。","Every surviving child has a realizing input, and a deep common prefix places these representatives in a single local neighborhood.",[["realize","https://github.com/ixixi/mills-analytic-rigidity/blob/9b6270e9a9e5e735c9a9412dcc568919135c2e03/MillsRigidity/WeakTree.lean#L96"],["representatives","https://github.com/ixixi/mills-analytic-rigidity/blob/9b6270e9a9e5e735c9a9412dcc568919135c2e03/MillsRigidity/WeakTree.lean#L139"]]],
  "2":["局所双 Lipschitz 写像では、出力の素数判定段が隣接する入力二段の両端から一定割合だけ離れ続けることはできない。","For a locally bi-Lipschitz map, an output prime test cannot stay a fixed relative distance from both neighboring input levels.",[["alignment","https://github.com/ixixi/mills-analytic-rigidity/blob/9b6270e9a9e5e735c9a9412dcc568919135c2e03/MillsRigidity/WeakBranches.lean#L93"],["contradiction","https://github.com/ixixi/mills-analytic-rigidity/blob/9b6270e9a9e5e735c9a9412dcc568919135c2e03/MillsRigidity/WeakBranches.lean#L84"]]],
  "3":["非定数の解析写像が素数条件を保つなら、$d=c^s$ となる正整数 $s$ があり、写像はある整数 $k$ で $x^{c^k}$ に一致する。","A nonconstant analytic map preserving the prime conditions forces $d=c^s$ for a positive integer $s$ and equals $x^{c^k}$ for an integer $k$.",[["pointwise","https://github.com/ixixi/mills-analytic-rigidity/blob/9b6270e9a9e5e735c9a9412dcc568919135c2e03/MillsRigidity/WeakBranches.lean#L155"],["onTree","https://github.com/ixixi/mills-analytic-rigidity/blob/9b6270e9a9e5e735c9a9412dcc568919135c2e03/MillsRigidity/WeakBranches.lean#L166"]]],
  "8":["積集合上で条件を保つ非定数解析写像は、一つの入力座標だけの固定された冪である。","Every nonconstant analytic map preserving the conditions on a product is a fixed power of a single input coordinate.",[["logProduct","https://github.com/ixixi/mills-analytic-rigidity/blob/9b6270e9a9e5e735c9a9412dcc568919135c2e03/MillsRigidity/WeakBranches.lean#L232"],["productClassification","https://github.com/ixixi/mills-analytic-rigidity/blob/9b6270e9a9e5e735c9a9412dcc568919135c2e03/MillsRigidity/WeakBranches.lean#L290"]]],
  "4":["全集合上での指数は $s+k\\ge1$ を満たし、非定数の解析的自己写像は $x\\mapsto x^c$ の非負回の反復に限られる。","On the full set the exponents satisfy $s+k\\ge1$, so nonconstant analytic self-maps are exactly the nonnegative iterates of $x\\mapsto x^c$.",[["classification","https://github.com/ixixi/mills-analytic-rigidity/blob/9b6270e9a9e5e735c9a9412dcc568919135c2e03/MillsRigidity/WeakBranches.lean#L205"],["selfMaps_gt_one","https://github.com/ixixi/mills-hausdorff-fourier/blob/afdebb40127fcfc62b840f1d78964633542159ac/MillsMeasure/Rigidity.lean#L43"]]],
  "5":["$c>1$ では $W_c$ の Hausdorff 次元は一であり、木に残った最初の素数を固定しても変わらない。","For $c>1$, the Hausdorff dimension of $W_c$ is one and remains one after fixing any retained starting prime.",[["firstPrimeSection_dim","https://github.com/ixixi/mills-hausdorff-fourier/blob/afdebb40127fcfc62b840f1d78964633542159ac/MillsMeasure/TreeDimension.lean#L60"],["dimension_all","https://github.com/ixixi/mills-hausdorff-fourier/blob/afdebb40127fcfc62b840f1d78964633542159ac/MillsMeasure/AllBases.lean#L36"]]]
});

Proofs.add('fourier','afdebb40127fcfc62b840f1d78964633542159ac',{"fourier": "paper/main.tex"},String.raw`
同じ密度補正が二つの役割を果たす。子区間に移るときの質量損失を打ち消し、隣接段の Fourier 変換の差を平均零の素数重みを持つ振動積分に変える。
One density correction does two jobs. It compensates the loss of mass between generations and turns the Fourier difference of successive stages into an oscillatory integral with a centered prime weight.

1 173 分岐数からゲージを決める / Reading the gauge from the branching law
親素数 $p$ には約 $p^2/\log p$ 個の子があり、各区間長は親の約 $1/(3p^2)$ 倍になる。従って $L=\log p$ に対して必要な補正は
A parent prime $p$ has about $p^2/\log p$ children, each interval about $1/(3p^2)$ times as long as the parent. For $L=\log p$ this calls for
=R(3L)=3L\,R(L),\qquad R(L)=\sqrt L\,\exp\left(\frac{(\log L)^2}{2\log3}\right).
区間長に $R(\log p)$ を掛けると親子間の相対誤差は $O((\log p)^{-2})$。各枝で可算和が収束し、正で有限な極限測度が得られる。
Weighting lengths by $R(\log p)$ leaves a relative discrepancy $O((\log p)^{-2})$. It is summable along branches, giving positive finite limiting mass.

2:1 227 被覆定数を一にする / Obtaining covering constant one
円筒被覆で上界を得る。逆向きに任意の区間 $J$ を挟む二段を選び、子尺度では両端の部分円筒、親尺度では短区間の素数個数を評価する。中間尺度は篩の対数利得で寄与が低次になる。これで一様に $\nu(J)\le(1+o(1))h(|J|)$ が得られ、極限測度と Hausdorff 測度が各切片上で一致する。
Cylinder covers give the upper bound. Bracket an arbitrary interval $J$ by consecutive levels. Control two partial cylinders near the child scale and use short-interval prime counts near the parent scale. A logarithmic sieve saving makes the intermediate scales lower order. The uniform bound $\nu(J)\le(1+o(1))h(|J|)$ identifies the limiting measure with Hausdorff measure on every section.

5 339 中間周波数で重みを局所的に固定する / Freeze the weight at intermediate frequencies
Vaughan 分解の双線形部分を $MN\asymp P$、$N$ を長い変数として扱う。長い方を長さ $H$ に区切って重みを左端で固定する。区間ごとの誤差は変動に $H$ を掛ければ足り、和を取っても $O(LMP^{1/3}H)$ に収まる。
In the bilinear part of Vaughan’s decomposition write $MN\asymp P$ with $N$ the long variable. Freeze the weight at the start of each block of length $H$. Each error costs $H$ times the variation on its block, so the sum costs $O(LMP^{1/3}H)$.
$F=|\xi|P^{-1/m}/m$ とし、$H$ をこの誤差と差分位相の二階微分の両方で制限する。$\delta=1/36$ で以下の範囲が両立する。これで対角項を節約しつつ非対角項にも振動が残る。
With $F=|\xi|P^{-1/m}/m$, constrain $H$ both by this error and by the second derivative of the differenced phase. At $\delta=1/36$ the following ranges coexist, saving on the diagonal while retaining oscillation off it.
=H\gg P^{2\delta},\qquad P^{4\delta}\ll FH/N\le M^2P^{-4\delta}.

3:1,5 382 隣接段の差を周波数で分ける / Frequency splitting for successive differences
$m=3^j,\ t=x^{-m}\asymp P$ と変数変換すると、差には $\log t\,\mathbf1_{\lfloor t\rfloor\in\mathbb P}-1$ が現れる。親の選択関数は立方数でのみ変わり、全変動は $O(P^{1/3})$。低周波には論文の素数和評価 (E)、中域には Vaughan 分解と二階微分評価、高周波には各区間での部分積分を使う。
With $m=3^j$ and $t=x^{-m}\asymp P$, the difference contains $\log t\,\mathbf1_{\lfloor t\rfloor\in\mathbb P}-1$. The parent selector jumps only at cubes, with variation $O(P^{1/3})$. Use the paper’s prime estimate (E) at low frequencies, Vaughan’s identity and second derivatives in the middle, and integration by parts on individual intervals at high frequencies.
中域の利得 $\delta=1/36$ と高周波の境界 $|\xi|P^{-1/m}/m=P^{1+\delta}$ を合わせて段を足すと、$\alpha<\delta/(1+\delta)=1/37$ で減衰する。
Combining the middle-range saving $\delta=1/36$ with the boundary $|\xi|P^{-1/m}/m=P^{1+\delta}$ and summing the stages gives decay for $\alpha<\delta/(1+\delta)=1/37$.

6:2 442 局所質量から周波数平均へ / From local mass to a frequency average
ゲージの補正は任意の負冪より遅く増えるので、各 $\varepsilon>0$ に対し区間長 $r$ の質量は $O_\varepsilon(r^{1-\varepsilon})$。周波数区間の指示関数を滑らかな優関数で置き換えて二乗を展開すると、実空間では幅 $1/U$、高さ $O(U)$ の核を二重積分すればよい。
The gauge correction grows more slowly than every negative power of interval length, giving mass $O_\varepsilon(r^{1-\varepsilon})$ on intervals of length $r$. Majorize the frequency window smoothly and expand the square. In physical space this gives a double integral against a kernel of width $1/U$ and height $O(U)$.
対角線近傍には質量評価を使い、その外側は核の急減少で足し合わせると二乗積分は $O_\varepsilon(U^\varepsilon)$ に抑えられる。
Use the mass estimate near the diagonal and rapid kernel decay farther away to bound the square integral by $O_\varepsilon(U^\varepsilon)$.

4:3,6 442 三重和に内点が生じる理由 / Why three summands give interior
被覆評価から $\int_{-U}^U|\widehat\nu|^2\ll_\epsilon U^\epsilon$。二進環で残る一因子に点ごとの減衰を使えば $\widehat\nu^3$ は可積分となる。三重畳み込みは非零の連続密度を持ち、その正の部分が三重和に開区間を与える。
The mass bound gives $\int_{-U}^U|\widehat\nu|^2\ll_\epsilon U^\epsilon$. Use pointwise decay on the remaining factor on dyadic shells to obtain integrability of $\widehat\nu^3$. The triple convolution has a nonzero continuous density, whose positivity yields an open interval in the sumset.
`,{
  "1":["$R(3L)=3L\\,R(L)$ を満たす補正で親子間の質量のずれは可算和可能になり、各初期円筒に正かつ有限な極限質量が得られる。","The correction $R(3L)=3L\\,R(L)$ makes parent–child mass errors summable, giving each initial cylinder positive finite limiting mass.",[["gauge_triple","https://github.com/ixixi/mills-hausdorff-fourier/blob/afdebb40127fcfc62b840f1d78964633542159ac/MillsMeasure/Gauge.lean#L35"],["sum_child_weight","https://github.com/ixixi/mills-hausdorff-fourier/blob/afdebb40127fcfc62b840f1d78964633542159ac/MillsMeasure/Branching.lean#L115"],["tree_limit","https://github.com/ixixi/mills-hausdorff-fourier/blob/afdebb40127fcfc62b840f1d78964633542159ac/MillsMeasure/TreeMeasure.lean#L116"]]],
  "2":["小区間の質量はゲージの $1+o(1)$ 倍以下であり、極限測度は集合に制限した Hausdorff 測度に一致する。","Small intervals carry at most $1+o(1)$ times their gauge, so the limiting measure equals the restricted Hausdorff measure.",[["sharp","https://github.com/ixixi/mills-hausdorff-fourier/blob/afdebb40127fcfc62b840f1d78964633542159ac/MillsMeasure/Sharp.lean#L136"],["exact_gauge","https://github.com/ixixi/mills-hausdorff-fourier/blob/afdebb40127fcfc62b840f1d78964633542159ac/MillsMeasure/MainResults.lean#L17"]]],
  "5":["中間周波数帯では双線形和の長い変数を分割すると、素数重み付き指数和で $1/36$ の冪節約が任意の微小損失を除いて得られる。","In the middle frequency band, partitioning the long variable gives a power saving of $1/36$ up to arbitrarily small losses in the prime-weighted exponential sum.",[["typeII","https://github.com/ixixi/mills-hausdorff-fourier/blob/afdebb40127fcfc62b840f1d78964633542159ac/MillsMeasure/BlockSaving.lean#L63"],["proposition_4_1","https://github.com/ixixi/mills-hausdorff-fourier/blob/afdebb40127fcfc62b840f1d78964633542159ac/MillsMeasure/Proposition.lean#L86"]]],
  "3":["低・中・高周波の段差分を足すと、各切片のフーリエ変換は任意の $0<\\alpha<1/37$ で $O(|\\xi|^{-\\alpha})$ となる。","Summing stage differences across the three frequency ranges gives decay $O(|\\xi|^{-\\alpha})$ on each section for every $0<\\alpha<1/37$.",[["section_cube","https://github.com/ixixi/mills-hausdorff-fourier/blob/afdebb40127fcfc62b840f1d78964633542159ac/MillsMeasure/Fourier.lean#L115"],["fourier_decay","https://github.com/ixixi/mills-hausdorff-fourier/blob/afdebb40127fcfc62b840f1d78964633542159ac/MillsMeasure/MainResults.lean#L43"]]],
  "6":["区間質量の評価から、周波数 $-U$ から $U$ までのフーリエ変換の二乗積分は任意の $\\epsilon>0$ で $O_\\epsilon(U^\\epsilon)$ になる。","The interval mass estimate bounds the squared Fourier integral over $[-U,U]$ by $O_\\epsilon(U^\\epsilon)$ for every $\\epsilon>0$.",[["fourier_average","https://github.com/ixixi/mills-hausdorff-fourier/blob/afdebb40127fcfc62b840f1d78964633542159ac/MillsMeasure/FourierAverage.lean#L121"]]],
  "4":["フーリエ変換の三乗は可積分で、三重畳み込みが非零の連続密度を持つため、三重和集合は開区間を含む。","The Fourier transform has integrable cube, so the triple convolution has a nonzero continuous density and the triple sumset contains an open interval.",[["Decay.integrable_cube","https://github.com/ixixi/mills-hausdorff-fourier/blob/afdebb40127fcfc62b840f1d78964633542159ac/MillsMeasure/FourierAverage.lean#L164"],["interval_of_integrable_transform","https://github.com/ixixi/mills-hausdorff-fourier/blob/afdebb40127fcfc62b840f1d78964633542159ac/MillsMeasure/Inversion.lean#L58"],["sumset_interval","https://github.com/ixixi/mills-hausdorff-fourier/blob/afdebb40127fcfc62b840f1d78964633542159ac/MillsMeasure/MainResults.lean#L60"]]]
});

Proofs.add('transfer','f5ce9d854e03480fb1bd062a72f17f07b38f77fa',{"transfer": "paper/main.tex"},String.raw`
合同式で零になる座標は最初の床だけである。他の床の誤差をすべて固定したまま、この座標を零に特殊化してよいことを、動く係数の関係式まで含めて示す。
The first floor is the coordinate to set to zero. To justify this specialization with moving coefficients, one must preserve all the rounding errors, including those hidden in relations among the coefficients.

1 59 誤差を固定する座標変換 / Coordinates that fix the errors
$Y_j=\lfloor X^{w_j}\rfloor$, $E_j=Y_j-X^{w_j}$, $P=Y_0$ とする。$w_0=1$ なので $X=Y_0-E_0$、他の $Y_j$ も $Y_0,E$ の整係数多項式である。$Y_0$ を零にすると
Write $Y_j=\lfloor X^{w_j}\rfloor$, $E_j=Y_j-X^{w_j}$, $P=Y_0$. Since $w_0=1$, $X=Y_0-E_0$ and all the other $Y_j$ are integral polynomials in $Y_0,E$. Setting $Y_0$ to zero gives
=(X,Y_0,Y_j)\longmapsto(\theta,0,E_j+\theta^{w_j}),\qquad\theta=X-P.
二点での値の差は $\mathbb Z[1/b]$ で $P$ の倍数になる。これで等式から合同式への向きは常に従う。
The difference of evaluations is a multiple of $P$ in $\mathbb Z[1/b]$. This proves the implication from equality to congruence without a height bound.

2 160 二種類の指数尺度を分離する / Separating two exponential scales
逆冪の減衰率と、正規化した床から一を引いて現れる減衰率を部分空間定理で分離する。帰結は固定多項式の持続的な消滅の排除と、各固定素数での $v_p(P)=o(m)$ である。従って有限個の素点を除いても $P$ の対数的な大きさは $L=\log X$ に対して $L+o(L)$ 残る。
The Subspace Theorem separates inverse-power rates from the rates exposed by subtracting one from normalized floors. This excludes persistent vanishing of fixed polynomials and gives $v_p(P)=o(m)$ at each fixed prime. Outside any fixed finite set of primes, the logarithmic size of $P$ thus remains $L+o(L)$ for $L=\log X$.

3:2 594 係数の従属関係から主変数を除く / Removing the main variable from dependencies
反例列上で最小台の関係を原始多項式ベクトルで書く。重み付き次数 $M$ 以下の単項式倍を取り、各素点で関係の先頭項を除いて商の基底を作る。誤差座標で係数に正の $X$ 次数があれば無限素点で少なくとも $L$ の利得があり、係数の総費用 $(1-\epsilon)L$ を超える。部分空間定理に反するので、分母を払えば誤差だけを使って独立な部分列に帰着できる。
Write a minimal-support dependency along counterexamples as a primitive polynomial vector. Multiply by monomials up to weighted degree $M$ and delete leading terms at each place to obtain quotient bases. Positive $X$-degree in error coordinates saves at least $L$ at infinity, exceeding the total coefficient cost $(1-\epsilon)L$. The Subspace Theorem rules this out. Clearing denominators therefore reduces to independent coefficients using only the errors.

5:1 650 合同式の情報を独立な方向に加える / Add a direction carrying the congruence
係数を表す記号を $e_i$ とする。$Y_0e_i$ の倍数だけを評価しても、全成分に共通の因子 $P$ は形式的なもので、利得にはならない。そこで $Y_0=0$ に制限した残りを $f_i$ とし、$\sum_i e_i f_i$ の倍数を加える。乗数は $Y_0$ を含まないものに限る。
Use symbols $e_i$ for the coefficients. Evaluating only multiples of $Y_0e_i$ gives a common factor $P$ for a purely formal reason. Restrict the remaining polynomials at $Y_0=0$ to get $f_i$ and add multiples of $\sum_i e_i f_i$ whose multipliers omit $Y_0$.
一つでも $f_i\ne0$ なら二つの空間の和は直和で、後者では合同式そのものが評価値に同じ因子を与える。
If any $f_i\ne0$ the spaces form a direct sum. On the extra summand it is the congruence itself that supplies the same factor.

6:5,2 669 有限素点で欠けた指数を数える / Count missing exponents at finite places
重み付き次数 $M$ 以下の単項式数を $N_M$ とする。$Y_0$ を含まない列での $X$ の指数の和は $N_{M-1}$ になる。指数 $k>0$ を一つ下げて $X,Y_0$ に分配する方法がちょうど $k$ 通りだからである。
Write $N_M$ for the monomial count up to weight $M$. The sum of $X$ exponents in columns omitting $Y_0$ is $N_{M-1}$. An exponent $k>0$ gives precisely $k$ ways to split $k-1$ between $X$ and $Y_0$.
追加した方向の次数は固定なので、その先頭列の倍数はこの和を $O(N_M/M)$ の誤差で一組分回収する。有限素点と無限素点の基底比較で、これが係数の費用を引く前の一組分の余裕になる。
The extra direction has fixed degree. Multiples of its leading column restore one copy of this sum up to $O(N_M/M)$. Comparing bases at finite places and infinity retains this margin before the charge for the coefficients.

4:6,3 641 共通因子の大きさを使い切る / Exploiting the common divisor
独立係数に付く多項式を $G_i$、$f_i=G_i|_{Y_0=0}$ とする。一つでも $f_i\ne0$ なら、$Y_0e_i$ の単項式倍に $\sum e_if_i$ の $Y_0$ を含まない倍を加える。評価後は全座標が $P$ で割れ、次元 $N_M$ あたりの対数評価を $B_M$ と書くと
For the remaining polynomials $G_i$ put $f_i=G_i|_{Y_0=0}$. If any $f_i$ survives, augment the monomial multiples of $Y_0e_i$ by multiples of $\sum e_if_i$ free of $Y_0$. Every evaluated coordinate is divisible by $P$. Writing $B_M$ for the normalized logarithmic bound, one obtains
=B_M\le-\epsilon L+O(L/M)+o(L).
$M$ を先に固定して再び部分空間定理を使うと独立性に矛盾する。従って全 $G_i$ は形式的に $Y_0$ の倍数であり、誤差を固定した特殊化で元の主張を得る。
Fix $M$ sufficiently large first. Another application of the Subspace Theorem contradicts independence. Thus every $G_i$ is formally divisible by $Y_0$, and specialization with the errors fixed proves the claim.

7:4,1 708 元の係数への復帰 / Return to the original coefficients
従属関係を解いた際に掛けた共通分母は誤差変数だけの多項式 $H(E)$ である。従って $Y_0$ を零にしても同じ非零数が掛かっている。独立係数で消えた特殊値をこの数で割り戻せば、元の整数結合でも補正後の値は厳密に零になる。逆向きと合わせて同値性を得る。
The common denominator introduced by elimination is a polynomial $H(E)$ in the errors alone. It has the same nonzero value after setting $Y_0$ to zero. Divide the vanishing specialization for independent coefficients by this value to recover exact vanishing for the original combination. Together with the reverse implication this proves equivalence.
`,{
  "1":["誤差を固定して $Y_0=0$ に移しても値は $P$ を法として変わらず、移した先での等式は元の合同式を含意する。","Setting $Y_0=0$ at fixed errors preserves the value modulo $P$, so equality after the shift implies the original congruence.",[["local_shift_difference","https://github.com/ixixi/rational-power-floor-rigidity/blob/f5ce9d854e03480fb1bd062a72f17f07b38f77fa/FloorRigidity/Evaluation.lean#L73"],["equality_to_congruence","https://github.com/ixixi/rational-power-floor-rigidity/blob/f5ce9d854e03480fb1bd062a72f17f07b38f77fa/FloorRigidity/Evaluation.lean#L135"]]],
  "2":["固定した非零多項式の評価はやがて非零になり、各固定素数で床 $P$ の付値は $o(m)$ になる。","Every fixed nonzero polynomial eventually evaluates nontrivially, and the valuation of the floor $P$ at each fixed prime is $o(m)$.",[["eventual_nonvanishing","https://github.com/ixixi/rational-power-floor-rigidity/blob/f5ce9d854e03480fb1bd062a72f17f07b38f77fa/FloorRigidity/GeneralEvaluation.lean#L132"],["valuation_tendsto","https://github.com/ixixi/rational-power-floor-rigidity/blob/f5ce9d854e03480fb1bd062a72f17f07b38f77fa/FloorRigidity/GeneralEvaluation.lean#L173"]]],
  "3":["係数の高さ制約のもとで、従属する係数列は誤差だけに依存する分母を払えば独立な部分列で表せる。","Under the coefficient height bound, dependent sequences reduce to an independent subfamily after clearing denominators involving only the errors.",[["relationWeightEstimate","https://github.com/ixixi/rational-power-floor-rigidity/blob/f5ce9d854e03480fb1bd062a72f17f07b38f77fa/FloorRigidity/RelationsEstimate.lean#L181"],["Base.coefficientReduction","https://github.com/ixixi/rational-power-floor-rigidity/blob/f5ce9d854e03480fb1bd062a72f17f07b38f77fa/FloorRigidity/RelationsEstimate.lean#L224"]]],
  "5":["$Y_0$ で割れない成分があれば、合同式から得た行を加えても既存の $Y_0$ 倍の行と一次独立になる。","If some component is not divisible by $Y_0$, the new congruence rows are independent of the rows carrying a formal $Y_0$ factor.",[["row_injective","https://github.com/ixixi/rational-power-floor-rigidity/blob/f5ce9d854e03480fb1bd062a72f17f07b38f77fa/FloorRigidity/IndependentWindow.lean#L100"],["raw_independent","https://github.com/ixixi/rational-power-floor-rigidity/blob/f5ce9d854e03480fb1bd062a72f17f07b38f77fa/FloorRigidity/IndependentWindow.lean#L169"]]],
  "6":["$Y_0$ を含まない次数窓での $X$ の指数和は一段小さい窓の単項式数に等しく、有限素点での利得を与える。","Summing the $X$ exponents in the $Y_0$-free window counts the monomials one degree lower and yields the finite-place gain.",[["count_le","https://github.com/ixixi/rational-power-floor-rigidity/blob/f5ce9d854e03480fb1bd062a72f17f07b38f77fa/FloorRigidity/IndependentWindow.lean#L40"],["second_sum","https://github.com/ixixi/rational-power-floor-rigidity/blob/f5ce9d854e03480fb1bd062a72f17f07b38f77fa/FloorRigidity/IndependentLocal.lean#L135"]]],
  "4":["係数が独立なら、共通の約数による利得が高さの費用を上回るため、すべての成分が形式的に $Y_0$ で割り切れる。","For independent coefficients the common-divisor gain exceeds the height cost, forcing each polynomial component to be divisible by $Y_0$.",[["contradiction_of_nondvd","https://github.com/ixixi/rational-power-floor-rigidity/blob/f5ce9d854e03480fb1bd062a72f17f07b38f77fa/FloorRigidity/Independent.lean#L72"],["independentExclusion","https://github.com/ixixi/rational-power-floor-rigidity/blob/f5ce9d854e03480fb1bd062a72f17f07b38f77fa/FloorRigidity/Independent.lean#L105"]]],
  "7":["係数の積高さが $P^{1-\\epsilon}$ 以下なら、十分大きな $m$ で元の合同式と誤差を固定した特殊値の消滅は同値になる。","For product height at most $P^{1-\\epsilon}$ and sufficiently large $m$, the congruence is equivalent to exact vanishing after specialization at fixed errors.",[["transfers_of_inputs","https://github.com/ixixi/rational-power-floor-rigidity/blob/f5ce9d854e03480fb1bd062a72f17f07b38f77fa/FloorRigidity/Reduction.lean#L84"],["transfer","https://github.com/ixixi/rational-power-floor-rigidity/blob/f5ce9d854e03480fb1bd062a72f17f07b38f77fa/FloorRigidity.lean#L74"]]]
});

Proofs.add('products','dee0957c50df7843bdb6ecf100c6eeaabc9961dc',{"products": "paper/main.tex"},String.raw`
有限段での係数領域の境界は有理格子の点数で予測できる。内側で極端に小さい値まで排除するために、同じ小行列式の次数と消滅次数を算術と微分の両側から評価する。
Rational grid counts predict the finite coefficient region. Excluding even exceptionally small values inside it requires arithmetic and differential estimates on the degrees and vanishing orders of the same minors.

1 139 指数の部分集合ごとに生じる境界 / A boundary for each subset of exponents
$\theta_j=p/N_j^2,\ N_j^2\asymp p$ とする。$J$ 上で最小冪をくくると値は刻み $N_j^{-2d_J}$ の格子に乗る。$d_J$ は指数の幅である。箱内の値が占める区間長は最大の辺の長さの定数倍以下であるため、衝突を防ぐための境界は
Write $\theta_j=p/N_j^2$ with $N_j^2\asymp p$. Factor out the lowest power on $J$. Values lie on a grid of mesh $N_j^{-2d_J}$, where $d_J$ is the exponent spread. Their interval has length at most a constant times the largest side. Counting possible collisions gives the boundary
=\sum_{i\in J}\mu_i-\max_{i\in J}\mu_i=d_J.
これを超えれば鳩の巣原理で完全な関係が生じ、等号でも定数倍の拡大で足りる。
Beyond it the pigeonhole principle gives an exact relation. At equality a constant enlargement suffices.

2 247 反例列から正の次数差を抽出する / Extracting a degree surplus from counterexamples
直近の $L$ 個の正規化した床を変数に取り、以前の積は係数に吸収する。反例列で消える多項式関係を除いた商に、有限素点では重みの小さい順、無限素点では変換後の重みの大きい順に基底を取る。部分空間定理で両基底の重みを比較すると、ある非零の有理関数部分空間 $V$ で小行列式の重み付き消滅次数から次数費用を引いた量 $\mathcal D_c(V)$ が非負になる。
Use the last $L$ normalized floors as variables, absorbing the earlier product into the coefficients. Quotient out persistent polynomial relations and choose bases by increasing weight at finite places and decreasing transformed weight at infinity. Comparing them by the Subspace Theorem produces a nonzero rational-function subspace $V$ with nonnegative $\mathcal D_c(V)$, the weighted vanishing surplus of its minors over their degree cost.

3 319 微分で部分空間を分岐させる / Splitting a subspace by differentiation
単項式の指数で補正した Euler 微分 $\nabla$ は座標変換と可換である。不変でなければ $V_-=\{u\in V:\nabla u\in V\}$ と $V_+=V+\nabla V$ を取る。積み重ねた行の外積が両空間の小行列式の積に分かれ、微分による損失を抑える。全微分で不変なら単項式を掛けて定数空間に戻り、極小従属な列集合ごとの仮定が費用を抑える。以下の二段階で得る目標は
Euler derivatives $\nabla$ shifted by monomial exponents commute with the coordinate change. When invariance fails, take $V_-=\{u\in V:\nabla u\in V\}$ and $V_+=V+\nabla V$. A wedge of stacked rows factors into minors of these spaces, controlling differentiation losses. Under full invariance, monomial rescaling gives a constant space and the subset inequalities bound costs on successive minimal column dependencies. Together these give
=\mathcal D_c(V)\le r(h-r)/2,\qquad r=\dim V.

5:3 369 微分で失う重みを共通因子で回収する / Recover the loss from differentiation
初めて不変性が破れる添字を $\nu$、その重みを $q=3^\nu$、次元の変化を $\ell$ とする。微分した行が $\ell$ 本あるため、消滅次数だけを見ると $\ell q$ を失う。しかしそれ以前の各変数 $Y_j$ ではピボットを選び直すと、微分で残る成分が $Y_j^2$ で割れる。外積の共通因子 $C$ は全体で $\prod_{j<\nu}Y_j^{2\ell}$ を含む。
Let $\nu$ be the first failed invariance, $q=3^\nu$ its weight and $\ell$ the dimension change. The $\ell$ differentiated rows cost up to $\ell q$ in vanishing order. At each earlier variable $Y_j$, however, pivot normalization makes the surviving differentiated entries divisible by $Y_j^2$. The common exterior factor $C$ thus contains $\prod_{j<\nu}Y_j^{2\ell}$.
この因子は評価点では消えず、次数には $\ell(q-1)$ を寄与する。差し引いた損失は $\ell$ にまで下がる。
These factors do not vanish at the evaluation point but contribute $\ell(q-1)$ to degree. Only $\ell$ of the original loss remains.
=2\mathcal D_c(V)\le\mathcal D_c(V_-)+\mathcal D_c(V_+)+\ell.

6:5 390 次元の二次式で分岐を止める / Stop the branching with a quadratic penalty
$\alpha>1/2$ に対し $\mathcal D_c(V)-\alpha r(h-r)$ を考える。これが正なら不変な場合は除かれ、次元 $r-\ell,r+\ell$ のどちらかで補正値が少なくとも $\alpha\ell^2-\ell/2$ 増える。この増分には一様な正の下界がある。
For $\alpha>1/2$ consider $\mathcal D_c(V)-\alpha r(h-r)$. A positive value excludes the invariant case. At least one neighbor of dimension $r-\ell$ or $r+\ell$ improves the adjusted value by $\alpha\ell^2-\ell/2$, uniformly bounded away from zero.
一方で座標変換と逆変換は最小消滅次数を保ち、補正値は有界である。無限に増やすことはできず、$\alpha$ を $1/2$ まで下げられる。
The coordinate change and its inverse preserve the minimum vanishing order, giving a uniform bound. Infinite improvement is impossible. Let $\alpha$ decrease to $1/2$.

4:6,2 395 厳密な余裕を極限に運ぶ / Carrying the strict margin to the limit
$L$ を大きく固定すれば領域内の余裕により全費用を $h+1$ だけ上げても上界が有効で、下界は $r(h+1)$ だけ増える。これが矛盾である。次に $p\ge H^{h+2}$ となる最初の床を選ぶと $p$ はなお $H$ の固定冪以下で、重み付き誤差は $O(H^{-2})$。極限で $|F_x(\Theta)|\ge H^{1-h-\epsilon}$ を得る。連続する $d+1$ 冪に適用し、逆向きは値の間隔を数えて $w_d(\Theta)=d$ を得る。
For large fixed $L$ the strict margins allow increasing every cost by $h+1$. The upper bound survives but the lower bound gains $r(h+1)$, a contradiction. Now take the first floor $p\ge H^{h+2}$. It is still polynomial in $H$, with weighted transfer error $O(H^{-2})$. Thus $|F_x(\Theta)|\ge H^{1-h-\epsilon}$. Use $d+1$ consecutive powers and the reverse spacing bound to get $w_d(\Theta)=d$.
`,{
  "1":["ある指数部分集合で最大項を除く係数指数の和が指数幅に達すると、定数倍の箱に非自明な零関係が現れる。","If the sum of the coefficient exponents except the largest reaches the exponent span on some subset, a constant dilation of the box contains an exact nontrivial relation.",[["box_converse","https://github.com/ixixi/floor-product-approximation/blob/dee0957c50df7843bdb6ecf100c6eeaabc9961dc/FloorProduct/Converse.lean#L175"],["relation_of_not_region","https://github.com/ixixi/floor-product-approximation/blob/dee0957c50df7843bdb6ecf100c6eeaabc9961dc/FloorProduct/Converse.lean#L212"]]],
  "2":["反例列から、有理関数体上の非零部分空間で重み付き消滅次数が次数費用以上となるものが得られる。","A counterexample sequence produces a nonzero rational-function subspace whose weighted vanishing order covers its degree cost.",[["RankEstimates.nonneg","https://github.com/ixixi/floor-product-approximation/blob/dee0957c50df7843bdb6ecf100c6eeaabc9961dc/adelic/Filtrations.lean#L103"],["rank_estimates","https://github.com/ixixi/floor-product-approximation/blob/dee0957c50df7843bdb6ecf100c6eeaabc9961dc/adelic/RankComparison.lean#L143"]]],
  "3":["補正 Euler 微分で不変な空間は定数行列に帰着し、不変でない空間は次元が同じ幅だけ減る枝と増える枝に分かれる。","Corrected Euler differentiation reduces invariant spaces to constant matrices and splits each noninvariant space into two spaces with equal and opposite dimension changes.",[["rank_step","https://github.com/ixixi/floor-product-approximation/blob/dee0957c50df7843bdb6ecf100c6eeaabc9961dc/FloorProduct/Comparison.lean#L103"],["invariant_of_constant","https://github.com/ixixi/floor-product-approximation/blob/dee0957c50df7843bdb6ecf100c6eeaabc9961dc/FloorProduct/Exterior.lean#L141"]]],
  "5":["先行変数の二重因子を取り出すと、次元差 $\\ell$ の分岐における微分の損失は $\\ell q$ から $\\ell$ に下がる。","Extracting double factors in the earlier variables reduces the differentiation loss at a split of size $\\ell$ from $\\ell q$ to $\\ell$.",[["corrected_double","https://github.com/ixixi/floor-product-approximation/blob/dee0957c50df7843bdb6ecf100c6eeaabc9961dc/adelic/Earlier.lean#L112"],["differential_of_exterior","https://github.com/ixixi/floor-product-approximation/blob/dee0957c50df7843bdb6ecf100c6eeaabc9961dc/FloorProduct/Exterior.lean#L79"]]],
  "6":["枝ごとの損失を次元の二次式で相殺すると、任意の $r$ 次元部分空間で余剰は $r(h-r)/2$ 以下になる。","A quadratic penalty offsets the loss at each split and bounds the surplus on every $r$-dimensional subspace by $r(h-r)/2$.",[["rank_bound","https://github.com/ixixi/floor-product-approximation/blob/dee0957c50df7843bdb6ecf100c6eeaabc9961dc/FloorProduct/RankBound.lean#L60"],["profile_bound","https://github.com/ixixi/floor-product-approximation/blob/dee0957c50df7843bdb6ecf100c6eeaabc9961dc/adelic/ProfileBound.lean#L17"]]],
  "4":["非整数の有理底では有限段の厳密な余裕が極限まで残り、すべての $d\\ge1$ で $w_d(\\Theta)=d$ となる。","For a nonintegral rational base, the strict finite-stage margin survives passage to the limit, giving $w_d(\\Theta)=d$ for every $d\\ge1$.",[["limit_of_box_estimates","https://github.com/ixixi/floor-product-approximation/blob/dee0957c50df7843bdb6ecf100c6eeaabc9961dc/FloorProduct/Applications.lean#L173"],["floor_limit_estimates","https://github.com/ixixi/floor-product-approximation/blob/dee0957c50df7843bdb6ecf100c6eeaabc9961dc/adelic/Paper.lean#L92"]]]
});

Proofs.add('returns','3fe7769be8d7f941116f7de50094428b8f1fac24',{"returns": "paper/main.tex"},String.raw`
許容誤差を狭めると、末尾で零に丸められていた座標が、正の整数を同時近似すべき座標に変わる。この一座標の増加が極限区間の長さ一に対応する。
As the tolerance tightens, a coordinate previously rounded to zero must acquire a positive nearest integer. The cost of this one extra coordinate accounts for the unit length of the limit interval.

1 185 整除性が決める初期区間 / An initial segment forced by divisibility
$x=a/b$ を既約とし、$c=g-1$, $M=g^j$, $H=M\log a$, $\sigma=\log x/\log a$ と置く。$cH/g<t\le cH$ とする。前段で $a^{M/g}\mid q$ なら今回の座標の分母は $a^{cM/g}$ の約数なので、許容誤差内にあるには整数でなければならない。帰納的に $q=a^Mn$ を得る。
Write $x=a/b$ in lowest terms and set $c=g-1$, $M=g^j$, $H=M\log a$, $\sigma=\log x/\log a$. Work on $cH/g<t\le cH$. Given $a^{M/g}\mid q$, the current denominator divides $a^{cM/g}$. A nonzero distance cannot meet the tolerance. Induction gives $q=a^Mn$.

2 327 残る座標の個数を決める / Counting the remaining coordinates
続く $r$ 座標ではトーラス上の一辺 $e^{-t}$ の箱の平行移動を重ねると $n\le e^{rt}$ で同時近似できる。その先がすべて零に丸まる十分条件は
For the next $r$ coordinates, overlapping translates of a box of side $e^{-t}$ in the torus give a simultaneous return with $n\le e^{rt}$. A sufficient condition for the remaining tail to round to zero is
=H+(r+1)t\le g^{r+1}\sigma H.
最初の未使用座標がこの条件を満たせば単調性により末尾全体を制御できる。等号でも箱の体積論法は精度を失わない。
The first unused coordinate controls the whole tail by monotonicity. The volume argument retains the exact tolerance even at equality.

3:1 219 正の最近整数一つあたりの下界 / A lower bound per positive nearest integer
最近整数 $h_i$ が正である範囲で $z_0=q,\ z_i=h_i x^{Mg^i}$ を取る。実素点では差 $z_i-z_0$ が小さい。反例列を含む最小の有理部分空間で従属な座標を落とし、$a$ の素因子では最後に落とした座標と基底を交換する。指数の間隔が失った近似条件の費用を補い、部分空間定理から $\log q\ge H+rt-o(H)$ が従う。
For positive nearest integers $h_i$ use $z_0=q,\ z_i=h_i x^{Mg^i}$. The differences $z_i-z_0$ are small at infinity. On a minimal rational subspace containing counterexamples, omit dependent coordinates and exchange the last omission into the basis at primes dividing $a$. The exponential gap pays for lost conditions. The Subspace Theorem gives $\log q\ge H+rt-o(H)$.

5:3 350 末尾を早く零にできない理由 / Exclude a premature zero
精度の指数を $u$ から $(1+\delta)u$ へ少し増やす。最初の $k$ 個が正なら、有限個の座標での下界を精度 $u$ で使い、$\log q\ge H+ku-\delta u/2$ を得る。次の最近整数を零と仮定すると
Tighten the precision exponent from $u$ to $(1+\delta)u$. Positivity through coordinate $k$ gives $\log q\ge H+ku-\delta u/2$ by the finite bound at $u$. If the next nearest integer were zero, then
=\log q+(1+\delta)u\le g^{k+1}\sigma H\qquad\le H+(k+1)u
となるはずである。最後の不等式が成り立つ段階では $\delta u/2$ の差で矛盾する。こうして正の最近整数が必要な個数だけ帰納的に確保される。
at every stage satisfying the last inequality. This contradicts the lower bound by $\delta u/2$ and inductively forces the required number of positive coordinates.

4:2,5 382 跳躍点での片側極限 / One-sided limits at the jump
少し厳しい精度でこの下界を順に使うと、末尾条件が成立する前に零へ丸めることはできない。$v=t/H$ とし、$v_*=(g^{L+1}\sigma-1)/(L+1)$ が $[c/g,c]$ に入る $L$ を選ぶ。必要な個数は $v\le v_*$ で $L$、その右で $L+1$。従って
Applying this bound inductively at slightly tighter precision prevents early rounding to zero. Put $v=t/H$ and choose $L$ so $v_*=(g^{L+1}\sigma-1)/(L+1)$ lies in $[c/g,c]$. The required count is $L$ through the switch and $L+1$ to its right. Thus
=\lim_{j\to\infty}\frac{\log R(vH)}{vH}=\frac1v+L+\mathbf1_{v>v_*}.
両枝の値域の閉包は一つの区間になり、精度をわずかにずらした上下界が動く位相からの余分な極限点も排除する。
The two ranges close up to one interval. The bounds with slightly shifted precision also exclude extra limits from moving phases.

6:4 400 二つの枝が長さ一の区間を埋める / The two branches fill an interval of length one
左側の枝の端は $L+1/v_*$ と $L+g/c$。右側の枝の端は $L+1+1/c$ と $L+1+1/v_*$ である。$c=g-1$ だから中央の二値は一致し、両端の差はちょうど一になる。
The left branch ranges between $L+1/v_*$ and $L+g/c$. The right branch has endpoints $L+1+1/c$ and $L+1+1/v_*$. Since $c=g-1$, the two inner endpoints coincide. The outer endpoints differ by exactly one.
跳躍点そのものでは上界は少ない側の座標数で足り、厳しくした精度では下界が多い側に移る。この片側の違いが閉区間の両端を与える。
At the jump the upper bound still uses the smaller coordinate count. Tightening precision moves the lower bound to the larger count. The two one-sided values give the endpoints of the closed interval.
`,{
  "1":["$cH/g<t\\le cH$ では最初の座標群が整数になるため、許容される分母 $q$ は $a^M$ の倍数になる。","In the band $cH/g<t\\le cH$, the first coordinates must be exact integers, forcing $a^M$ to divide the denominator $q$.",[["exact_prefix","https://github.com/ixixi/lacunary-simultaneous-approximation/blob/3fe7769be8d7f941116f7de50094428b8f1fac24/LacunaryReturn/Divisor.lean#L34"],["forcedDivisor","https://github.com/ixixi/lacunary-simultaneous-approximation/blob/3fe7769be8d7f941116f7de50094428b8f1fac24/LacunaryReturn/Divisor.lean#L62"]]],
  "2":["続く $r$ 座標の同時近似には倍率 $e^{rt}$ 以下で足り、次の座標が零に丸まれば以後もすべて零に丸まる。","A multiplier at most $e^{rt}$ suffices for the next $r$ coordinates. Once the following term rounds to zero, the entire tail does too.",[["simultaneous_exp_exact","https://github.com/ixixi/lacunary-simultaneous-approximation/blob/3fe7769be8d7f941116f7de50094428b8f1fac24/LacunaryReturn/Upper.lean#L114"],["upperBound","https://github.com/ixixi/lacunary-simultaneous-approximation/blob/3fe7769be8d7f941116f7de50094428b8f1fac24/LacunaryReturn/Main.lean#L78"]]],
  "3":["続く $r$ 座標の最近整数がすべて正なら、$\\log q$ は少なくとも $H+rt-o(H)$ である。","If the next $r$ nearest integers are positive, then $\\log q$ is at least $H+rt-o(H)$.",[["finiteEstimate","https://github.com/ixixi/lacunary-simultaneous-approximation/blob/3fe7769be8d7f941116f7de50094428b8f1fac24/LacunaryReturn/Subspace.lean#L14"],["prefixNearest","https://github.com/ixixi/lacunary-simultaneous-approximation/blob/3fe7769be8d7f941116f7de50094428b8f1fac24/LacunaryReturn/Main.lean#L58"]]],
  "5":["精度をわずかに厳しくすると、末尾の大きさの条件が成立する前に最近整数が零になることはない。","With a slight tightening of the tolerance, the first zero nearest integer cannot precede the tail threshold.",[["lowerBound","https://github.com/ixixi/lacunary-simultaneous-approximation/blob/3fe7769be8d7f941116f7de50094428b8f1fac24/LacunaryReturn/Main.lean#L87"],["eventually_lower","https://github.com/ixixi/lacunary-simultaneous-approximation/blob/3fe7769be8d7f941116f7de50094428b8f1fac24/LacunaryReturn/Limits.lean#L68"]]],
  "4":["位相 $v$ を固定した極限は $v\\le v_*$ で $1/v+L$、$v>v_*$ で $1/v+L+1$ になる。","The fixed-phase limit is $1/v+L$ for $v\\le v_*$ and $1/v+L+1$ for $v>v_*$.",[["fixedPhase","https://github.com/ixixi/lacunary-simultaneous-approximation/blob/3fe7769be8d7f941116f7de50094428b8f1fac24/LacunaryReturn/Phase.lean#L71"],["phaseJump","https://github.com/ixixi/lacunary-simultaneous-approximation/blob/3fe7769be8d7f941116f7de50094428b8f1fac24/LacunaryReturn/Endpoint.lean#L108"]]],
  "6":["正規化した対数回帰時間の集積点は、跳躍の両側の極限を端点とする長さ一の閉区間をなす。","The accumulation points of the normalized log return time form a closed interval of length one bounded by the two one-sided limits at the jump.",[["clusterInterval","https://github.com/ixixi/lacunary-simultaneous-approximation/blob/3fe7769be8d7f941116f7de50094428b8f1fac24/LacunaryReturn/Cluster.lean#L53"],["unitGap","https://github.com/ixixi/lacunary-simultaneous-approximation/blob/3fe7769be8d7f941116f7de50094428b8f1fac24/LacunaryReturn/Limits.lean#L110"]]]
});

Proofs.add('series','5a525e449cf09216b81942b8d4c73dea6300aa28',{"series": "paper/reciprocal-floor-series.tex"},String.raw`
部分和で得られる近似指数を、任意の分母に対する上界へ変える。非零係数の位置から作る符号付き三進和が、各分母に対して使うべき二本の補助近似を指定する。
The nonzero positions determine signed ternary sums. These select a pair of auxiliary approximants for each denominator, converting the exponent seen in partial sums into an upper bound for arbitrary rational approximations.

1 659 部分和が与える下界 / The partial-sum bound
係数の共通分母を払う。非零の位置 $j_\ell$ までの部分和の分母は $A^{M_\ell}$ 以下で、次項以降の絶対値は $A^{-3^{j_{\ell+1}}}$ と同程度になる。有限アルファベットと三乗の成長により最初の非零項が残りを支配するためである。従って
Clear the common coefficient denominator. The partial sum through the nonzero position $j_\ell$ has denominator at most $A^{M_\ell}$, and its error is comparable to $A^{-3^{j_{\ell+1}}}$. Cubic growth and a finite alphabet make the first omitted nonzero term dominate. Thus
=M_\ell=\sum_{k\le\ell}3^{j_k},\qquad \mu(\xi)\ge G=\limsup_\ell\frac{3^{j_{\ell+1}}}{M_\ell}.
有理数同士の距離の下界から無理性も従う。$G=\infty$ ならこれで終わる。
Spacing of rationals also gives irrationality. This settles $G=\infty$.

6 380 一つの関係式に二つの次数を課す / Charge a relation for two degrees
$x=A^m$、$y_i=\lfloor x^{e_i}\rfloor$ とする。多項式行 $F$ の $X$ 次数を $d(F)$、$Y_i=X^{e_i}+E_i$ の代入後の $X$ 次数を $\delta(F)$ とする。実素点では誤差の有界性から後者が効き、$A=a/b$ の分母を割る素点では整数 $y_i$ の有界性から前者が効く。
Set $x=A^m$, $y_i=\lfloor x^{e_i}\rfloor$. Write $d(F)$ for the $X$-degree of a polynomial row and $\delta(F)$ for the degree after substituting $Y_i=X^{e_i}+E_i$. Bounded errors select the latter degree at infinity. At primes dividing the denominator of $A=a/b$, integrality of the floors selects the former.
大きさ $x^{c+o(1)}$ 以下の $s$ 個の整数列の関係が一行 $G$ で生成され、全成分が $X$ で割れることはないとする。重み付き次数を切って核と像の次元を数え、積不等式を使うと
Suppose a row $G$ generates the relations of $s$ integer sequences bounded by $x^{c+o(1)}$, with some entry prime to $X$. Count kernel and image dimensions at a weighted cutoff and apply the product inequality to get
=\delta(G)+\frac{\log b}{\log A}d(G)\le(s-1)c.

7 555 三進の一桁を入れる消去 / Eliminate one ternary digit
短い窓の二行を $X^3$ で評価して $(q,p),(r,s)$ とし、新しい桁の変数を $u$、係数を $c$ とする。$f=r(u)q-q(u)r$ は $D=X-u$ で割り切れる。新しい分子と分母は $DV+cW,DW$ なので、第二成分に $cf/D$ を加えれば新しい項による剰余を相殺できる。
Evaluate the two shorter rows at $X^3$, writing them as $(q,p),(r,s)$. For the next variable $u$ and letter $c$, the combination $f=r(u)q-q(u)r$ is divisible by $D=X-u$. The new numerator and denominator are $DV+cW,DW$, so adding $cf/D$ to the second coordinate removes the new contribution to the residual.
消去の係数 $qs-rp-c(f/D)(u)$ は $u=0$ で元の行列式に戻る。三乗代入の後には一次項がないためであり、消去で二行の独立性を失わない。
The elimination coefficient $qs-rp-c(f/D)(u)$ specializes at $u=0$ to the old determinant, since cubing removed the linear terms. Thus the two rows remain independent.

2:7 522 行列式を保つ二本の補助近似 / A pair of approximants with constant determinant
有限窓を $V/W=\sum_{j<L}a_j/(X^{3^j}-u_j)$ と書く。非零桁だけで作る $B=\sum\eta_j3^j\ge0$、$\eta_j\in\{-1,0,1\}$ ごとに、$X$ に依存しない非零行列式を持つ二行 $(Q_i,P_i)$ を作る。$X$ を $X^3$ に替えてから最低桁を挿入し、必要なら行を交換して $X-u_0$ の因子を消す。$N=\deg W$ とすると次数の上界は交互に一つずれる。
Represent a finite window by $V/W=\sum_{j<L}a_j/(X^{3^j}-u_j)$. For every $B=\sum\eta_j3^j\ge0$ supported on nonzero letters with $\eta_j\in\{-1,0,1\}$, construct two rows $(Q_i,P_i)$ of nonzero determinant constant in $X$. Substitute $X^3$, insert the lowest digit and interchange rows where needed to cancel a factor $X-u_0$. With $N=\deg W$, the two degree bounds are staggered.
=(\deg Q_i,\deg(VQ_i-WP_i))||\le\begin{cases}(B,N-B-1)&i=1,\\(B-1,N-B)&i=2.\end{cases}

3:2,6 628 有限窓で同時消滅を防ぐ / Separating rational values on a finite window
実際の床を代入した窓を $R$ とする。$q\le x^{B-1}$ で $|qR-p|<x^{-B-1}$ なら両方の $Q_ip-P_iq$ が $O(x^{-1})$。変数を誤差座標に移した次数評価により、$p,q$ が関数体上で独立なら第一式が既に矛盾する。従属なら関係式と独立な方の行を選ぶ。行列式で割ると関係式の次数が許すより一冪小さい高さになり、やはり矛盾する。
Evaluate the window at the actual floors to get $R$. If $q\le x^{B-1}$ and $|qR-p|<x^{-B-1}$, both $Q_ip-P_iq$ are $O(x^{-1})$. The shifted-degree estimate rules out the first form if $p,q$ are independent over the function field. Otherwise take the row independent of their relation. Dividing by its determinant with that relation forces height one power below the allowed degree.

4:3,1 681 任意の分母を窓に入れる / Fitting every denominator into a window
$G<r<s$ とする。非零桁を一つ加えるたび符号付き和は三つの平行移動に分かれ、直前の総和を $D$、新しい重みを $e$ とすれば隙間は $e-2D$ である。$G$ の定義でこの隙間を抑えると、分母 $v=x^u$ に対し $u+2<B$ かつ $B+u+3<su$ となる窓と指数を選べる。部分和を引く費用と窓の後の尾を吸収しても指数 $s$ の近似は前段の分離に反する。
Fix $G<r<s$. Each new nonzero digit gives three translates of the previous signed sums, leaving gaps $e-2D$ for new weight $e$ and previous mass $D$. The definition of $G$ controls these gaps. For denominator $v=x^u$ choose a window and index with $u+2<B$ and $B+u+3<su$. Even after subtracting the prefix and bounding the tail, an exponent-$s$ approximation violates the finite-window separation.

8:6 746 後続の床変数を一つずつ取り除く / Strip later floor variables one at a time
分母を払った行列を $W_i=Y_i^{D_i}W_{i+1}+V_i$ と書き、$V_i$ の $Y_i$ 次数を $D_i$ 未満にする。$FW_i=0$ の最高次係数を取れば、$F$ の最高係数行が $W_{i+1}$ を消す。この操作は二種類の次数を増やさない。
Write a cleared matrix as $W_i=Y_i^{D_i}W_{i+1}+V_i$ with remainder of $Y_i$-degree below $D_i$. Comparing the leading coefficient in $FW_i=0$ gives a nonzero leading row annihilating $W_{i+1}$. Neither degree increases.
残った床変数の重みが両次数より大きければ関係式は $X$ だけの多項式になる。最後の行列では $X$ の指数が $3^R$ の倍数なので、これより低い次数の係数を分離し、有理定数の関係式を抽出できる。
Once remaining floor weights exceed both degrees, the row involves only $X$. Exponents in the last matrix are multiples of $3^R$. Separate coefficients of smaller degree to extract a constant rational relation.

9:8 895 多項式の消滅を遡れる正確な遅延 / The exact delay for recovering vanishing
次数 $D$、成分数 $r$ に対し、$L$ 段先の小ささから元の部分和での零を強制する境界は
For degree $D$ and $r$ components, the delay $L$ that forces vanishing at the original prefix from smallness at a later one satisfies
=3^{L+1}>\begin{cases}D&r=1,\\D+\lfloor D/3\rfloor&r\ge2.\end{cases}
十分性では切断をさらに $B$ 段戻し、正の余裕を $3^{B-1}$ 倍して関係式の次数費用を吸収する。逆向きに二成分あると $Z_1^3-Z_2$ は隣接する床の逆数で一冪余分に小さくなる。この因子を $\lfloor D/3\rfloor$ 回使うことが補正項の由来である。
For sufficiency move the cut back $B$ more places, multiplying the strict margin by $3^{B-1}$ to absorb the cost of the relation. Conversely, at consecutive reciprocal floors $Z_1^3-Z_2$ gains an extra power of smallness. Using it $\lfloor D/3\rfloor$ times accounts for the correction with two or more components.

5:9 1093 同じ窓から代数的独立性へ / From the same windows to algebraic independence
ベクトル係数の場合、極限での多項式関係は長い窓の末端で極小の値を与える。次数に応じて窓を固定し、後続の床変数を消去する接頭部定理を使うと、窓の始点で関係は厳密に零になる。無限に現れる係数 $v$ ごとに $P(Z+tv)$ を展開して、相続く部分和の間で最低次の未決定係数を取り出す。極限でそれも零になるため、関係のイデアルは $v$ 方向の有理平行移動で閉じる。
For vector coefficients a polynomial relation at the limit gives extremely small values at the end of a long window. Fix the window length according to the degree. The prefix theorem eliminates subsequent floor variables, forcing exact vanishing at the start. For each recurrent letter $v$, expand $P(Z+tv)$ and compare consecutive partial sums to isolate the first undetermined coefficient. Its limit vanishes too. The ideal of relations is thus stable under rational translation along $v$.
無限回現れる係数が全空間を張れば有理平行移動すべてに広がり、恒等的な零しか残らない。逆に張らなければ直交する有理線形形式が尾を消し、関係式を与える。
If the recurrent letters span, every rational translation preserves the ideal and only the zero polynomial remains. Otherwise a nonzero rational functional annihilates the tail and yields a relation.
`,{
  "1":["台が無限なら級数は無理数で、無理数度は次の重みと既出重みの総和の比の上極限 $G$ 以上である。","With infinite support the sum is irrational and its exponent is at least $G$, the limsup of the next weight divided by the total weight so far.",[["growth_le_exponent","https://github.com/ixixi/reciprocal-floor-series/blob/5a525e449cf09216b81942b8d4c73dea6300aa28/ReciprocalFloorSeries/Lower.lean#L295"],["irrational_series","https://github.com/ixixi/reciprocal-floor-series/blob/5a525e449cf09216b81942b8d4c73dea6300aa28/ReciprocalFloorSeries/Lower.lean#L312"]]],
  "6":["高さ指数 $c$ の $s$ 列の関係を一行が生成するとき、その二つの次数の重み付き和は $(s-1)c$ 以下である。","If a single primitive row generates the relations among $s$ sequences of height exponent $c$, its two weighted degrees sum to at most $(s-1)c$.",[["degree_bound","https://github.com/ixixi/reciprocal-floor-series/blob/5a525e449cf09216b81942b8d4c73dea6300aa28/adelic/FloorAdelic/Degree.lean#L205"],["primitive_degree_bound","https://github.com/ixixi/reciprocal-floor-series/blob/5a525e449cf09216b81942b8d4c73dea6300aa28/adelic/FloorAdelic/Degree.lean#L235"]]],
  "7":["三乗代入後に新しい極の剰余を消しても、二本の近似行の独立性は保たれる。","After cubic substitution, canceling the residue at the new pole preserves independence of the two approximating rows.",[["divide_pair","https://github.com/ixixi/reciprocal-floor-series/blob/5a525e449cf09216b81942b8d4c73dea6300aa28/adelic/FloorAdelic/Approximation.lean#L183"],["Step.middle_error","https://github.com/ixixi/reciprocal-floor-series/blob/5a525e449cf09216b81942b8d4c73dea6300aa28/adelic/FloorAdelic/Steps.lean#L95"]]],
  "2":["許される符号付き三進和 $B$ ごとに、分母次数が $B$ と $B-1$ 以下で行列式が非零定数の近似対が存在する。","Each admissible signed ternary sum $B$ admits a pair with denominator degrees at most $B$ and $B-1$ and nonzero constant determinant.",[["advance","https://github.com/ixixi/reciprocal-floor-series/blob/5a525e449cf09216b81942b8d4c73dea6300aa28/adelic/FloorAdelic/Steps.lean#L157"],["cert_det","https://github.com/ixixi/reciprocal-floor-series/blob/5a525e449cf09216b81942b8d4c73dea6300aa28/adelic/FloorAdelic/Block.lean#L133"]]],
  "3":["十分大きい $x$ で窓の値を $R$ とすると、$1\\le q\\le x^{B-1}$ なら $|qR-p|\\ge x^{-B-1}$ となる。","For a sufficiently large scale $x$ and window value $R$, every $1\\le q\\le x^{B-1}$ satisfies $|qR-p|\\ge x^{-B-1}$.",[["pair_exclusion","https://github.com/ixixi/reciprocal-floor-series/blob/5a525e449cf09216b81942b8d4c73dea6300aa28/adelic/FloorAdelic/Pair.lean#L221"],["integral_exclusion","https://github.com/ixixi/reciprocal-floor-series/blob/5a525e449cf09216b81942b8d4c73dea6300aa28/adelic/FloorAdelic/Block.lean#L166"]]],
  "4":["非整数の有理数を底に取ると、どの大分母も有限窓の分離評価で扱え、無理数度はちょうど $G$ になる。","For a nonintegral rational base, finite windows cover every sufficiently large denominator, so the irrationality exponent equals $G$.",[["upper_integral","https://github.com/ixixi/reciprocal-floor-series/blob/5a525e449cf09216b81942b8d4c73dea6300aa28/ReciprocalFloorSeries/Upper.lean#L107"],["exponent_eq","https://github.com/ixixi/reciprocal-floor-series/blob/5a525e449cf09216b81942b8d4c73dea6300aa28/adelic/FloorAdelic/Separation.lean#L161"]]],
  "8":["後続の床変数を最高次から順に除くと、短い多項式関係から有理定数の関係を取り出せる。","Eliminating later floor variables by descending degree reduces a short polynomial relation to one with rational constant coefficients.",[["peel","https://github.com/ixixi/reciprocal-floor-series/blob/5a525e449cf09216b81942b8d4c73dea6300aa28/adelic/FloorAdelic/Peel.lean#L134"],["descend_relation","https://github.com/ixixi/reciprocal-floor-series/blob/5a525e449cf09216b81942b8d4c73dea6300aa28/adelic/FloorAdelic/Descent.lean#L101"]]],
  "9":["次数 $D$ に必要十分な先読みは、$3^{L+1}$ が一成分で $D$、二成分以上で $D+\\lfloor D/3\\rfloor$ を超えることである。","Delay $L$ suffices exactly when $3^{L+1}$ exceeds $D$ in one coordinate or $D+\\lfloor D/3\\rfloor$ in two or more.",[["optimal_delay","https://github.com/ixixi/reciprocal-floor-series/blob/5a525e449cf09216b81942b8d4c73dea6300aa28/adelic/FloorAdelic/OptimalDelay.lean#L13"],["delay_lower","https://github.com/ixixi/reciprocal-floor-series/blob/5a525e449cf09216b81942b8d4c73dea6300aa28/adelic/FloorAdelic/DelayLower.lean#L182"]]],
  "5":["非整数有理底の級数族が代数的独立であることと、無限回現れる係数ベクトルが全空間を張ることは同値である。","For a nonintegral rational base, the series are algebraically independent exactly when the recurring coefficient vectors span the ambient space.",[["algebraic_independence","https://github.com/ixixi/reciprocal-floor-series/blob/5a525e449cf09216b81942b8d4c73dea6300aa28/adelic/FloorAdelic/Prefix.lean#L130"],["algebraic_independence_iff","https://github.com/ixixi/reciprocal-floor-series/blob/5a525e449cf09216b81942b8d4c73dea6300aa28/adelic/FloorAdelic/Criterion.lean#L65"]]]
});

Proofs.add('cantor','b91e6b8a8318f489f8dbe651aa44572bccb6ec0a',{"cantor": "paper/main.tex"},String.raw`
全経路に同じ二進列を使う。疎な区間で符号を変えると、有限個の経路の線形結合では消える桁の位置を指定できる。難所は、意図した消去以外による良すぎる有理近似を全経路について同時に排除することにある。
Every path uses the same binary sequence. Sparse sign reversals prescribe which digits cancel in each finite linear combination. The difficulty is to exclude unintended rational approximations simultaneously over all paths.

1 162 接頭語で一成分だけを反転する / Reversing one coordinate by a prefix
空でない有限二進語 $w_t$ を重複なく列挙し、$n_{t+1}=n_t^3$ とする。共通の独立公平な桁 $b_j$ に対し、$w_t$ を接頭語に持つ経路だけで区間 $B_t=(n_t,\lfloor\tau n_t\rfloor]$ の符号を反転する。
Enumerate the nonempty binary words $w_t$ without repetition and put $n_{t+1}=n_t^3$. Start with shared independent fair bits $b_j$. Reverse signs in $B_t=(n_t,\lfloor\tau n_t\rfloor]$ precisely on paths beginning with $w_t$.
=x_\omega=\sum_{j\ge1}s_j(\omega)b_j2^{-j},\qquad s_j(\omega)\in\{-1,1\}.
相異なる有限個の経路を固定すると、十分後の接頭語は高々一つの経路に一致し、各経路を単独で選ぶ機会が無限にある。従って係数和を $S$ とすると各桁の係数はやがて $S$ または $S-2c_i$ に限られる。
For any fixed finite tuple of distinct paths, every late prefix matches at most one path, and each path is singled out infinitely often. With $S=\sum c_i$, the only eventual digit coefficients are $S$ and $S-2c_i$.

5:1 258 疎な補正だけの代数的独立性 / Independence of the sparse corrections
共通の無符号の和を $U$、補正を $y_\omega=x_\omega-U$ とする。区間末で打ち切ると分母は $2^{\lfloor\tau n_t\rfloor}$ を割り、次の補正は $O(2^{-n_{t+1}})$ である。固定した整数多項式が極限で消えるなら、後者は非零の有理値の下界より小さい。従って十分後の打切りでも厳密に消える。
Write $U$ for the unsigned sum and $y_\omega=x_\omega-U$ for each correction. At the end of a block the denominator divides $2^{\lfloor\tau n_t\rfloor}$ and the next correction is $O(2^{-n_{t+1}})$. If a fixed integer polynomial vanishes at the limit, the tail beats the lower bound for a nonzero rational value, so all sufficiently late truncations are exact zeros.
一座標だけが動く相続く打切りで差を取り、その増分で割ると、その偏導関数も極限で消える。反転区間が全零となる確率は総和が有限で、各座標で非零の増分を無限回使える。最小次数の関係を選んでおけば矛盾する。
Subtract at consecutive truncations differing in one coordinate and divide by its increment. The corresponding partial derivative also vanishes at the limit. All-zero blocks have summable probabilities, so each coordinate supplies infinitely many nonzero increments. This contradicts a relation of minimal degree.

2:5 293 共通の平行移動後も関係が生じない / Exclude relations after common translation
$P(x)=0$ なら $P(x+s\mathbf1)$ は $s=-U$ で非零なので、零点 $s=0$ の位数 $d$ は有限である。$T\ge\tau$、$L=\lfloor Tn_t\rfloor$ とし、$r$ 個の補正の先頭 $L$ 桁を記録する。記録の等しい二例では補正の差が $O(2^{-n_{t+1}})$ だから、近傍を固定すれば
If $P(x)=0$, then $P(x+s\mathbf1)$ is nonzero at $s=-U$ and has finite order $d$ at zero. Take $T\ge\tau$, $L=\lfloor Tn_t\rfloor$ and record $L$ digits of each of the $r$ corrections. Within a fixed neighborhood equal records force the corrections within $O(2^{-n_{t+1}})$, hence
=|U'-U|^d\ll 2^{-n_{t+1}}.
$k=(r+2)L$ とする。共通列の冒頭を固定してさらに $k+1,k+2$ 桁目を記録すれば、繰り上がりの曖昧さも消える。長さ $k+2$ の列が $rL+O(1)$ ビットで決まり、例外確率は零になる。代数的係数の関係は共役の積で有理係数に戻せる。
Put $k=(r+2)L$. Fix an initial segment and record bits $k+1,k+2$ as well to resolve a possible carry. Only $rL+O(1)$ bits determine a prefix of length $k+2$, forcing probability zero. Taking the product over conjugates reduces algebraic coefficients to rational ones.

3:1 372 二種類の消去と指数の下界 / Two cancellations and their exponents
$S=0$ なら区間外が消え、区間末で切った後の誤差は $O(2^{-n_{t+1}})$。分母は高々 $2^{\lfloor\tau n_t\rfloor}$ なので指数は無限大となる。一方 $S\ne0$ で $2c_i=S$ なら、その経路を選ぶ区間内が消える。直前で切ると分母は高々 $2^{n_t}$、誤差は $O(2^{-\lfloor\tau n_t\rfloor})$ となり、指数は少なくとも $\tau$ である。ここでは係数の分母を払っている。
Clear coefficient denominators. If $S=0$, digits outside the blocks cancel. Truncating after a block gives error $O(2^{-n_{t+1}})$ at denominator at most $2^{\lfloor\tau n_t\rfloor}$, hence infinite exponent. If $S\ne0$ and $2c_i=S$, digits inside a block selecting that path cancel. Truncating just before it gives error $O(2^{-\lfloor\tau n_t\rfloor})$ at denominator at most $2^{n_t}$, hence exponent at least $\tau$.

6:1 386 経路を指定せず三つの区間に分ける / Reduce all path choices to three runs
$S\ne0$ とし、$2^m\le q<2^{m+1}$ で指数 $\alpha+\varepsilon$ の近似がある場合を調べる。$N=\lfloor(\alpha+\varepsilon)m\rfloor$ 桁までに始まる最後の反転区間を $(n,F]$ に切り詰め、一つ前の末尾を $A$ とする。$n_{t+1}=n_t^3$ だから $A=o(m)$ である。
Take $S\ne0$ and suppose a fraction with $2^m\le q<2^{m+1}$ approximates to exponent $\alpha+\varepsilon$. Truncate the last block starting before digit $N=\lfloor(\alpha+\varepsilon)m\rfloor$ to $(n,F]$ and let $A$ end the previous block. Cubic growth gives $A=o(m)$.
$A$ 以降の係数は順に $S,a,S$ の三つで足りる。分数を固定すると、各境界 $j$ の部分和は $2^{-j}$ 格子上で分数から $O(2^{-j})$ 内の有限候補に限られる。係数が非零の区間では両端の値から二進桁が一意に戻る。
After $A$ the runs have coefficients $S,a,S$. Given the fraction, a partial sum at cut $j$ lies on the $2^{-j}$ grid within $O(2^{-j})$ of that fraction, leaving boundedly many choices. Two endpoint sums recover all bits on any run with nonzero coefficient.

7:6 423 消去がない場合と短い消去 / Nonzero or short middle runs
$a\ne0$ では冒頭の $A$ 桁、分数、端点の値だけで復元できる。分数は $O(2^{2m})$ 個なので例外割合は $O(2^{A+2m-N})$。$a=0$ でも後続の桁が十分多ければ、$F$ 桁までを直接記録する。分数の間隔が $2^{-2m-2}$ 以上だから候補は $O(1+2^{2m-F})$ 個で足りる。
For $a\ne0$ record the first $A$ bits, the fraction and the endpoint sums. There are $O(2^{2m})$ fractions, giving exceptional proportion $O(2^{A+2m-N})$. Even for $a=0$ we can record all bits through $F$ if a long suffix remains. Separation by at least $2^{-2m-2}$ leaves only $O(1+2^{2m-F})$ fractions.

8:6 438 長い消去で非零の行列式を数える / Count nonzero determinants across a long gap
中央が消えると $z_n=z_F=b/D$、$D=2^n$ である。分数との距離から $|bq-Dp|\ll2^{n+m-F}$ を得る。$g=\gcd(q,D)$ とすると行列式は $g$ の倍数で、値ごとの $b$ は一周期に高々 $g$ 通り。そこで $0\le b<D$、$p\in\mathbb Z$ のうち $0<|bq-Dp|\le H$ を満たす組の数を $N_q(H)$ とすると、行列式の符号を別々に数えて
With a zero middle run write $z_n=z_F=b/D$, $D=2^n$. Proximity gives $|bq-Dp|\ll2^{n+m-F}$. For $g=\gcd(q,D)$ the determinant is a multiple of $g$ and each value gives at most $g$ choices of $b$ in one period. Let $N_q(H)$ count pairs $0\le b<D$, $p\in\mathbb Z$ with $0<|bq-Dp|\le H$. Counting each sign separately gives
=N_q(H)\le 2g\left\lfloor H/g\right\rfloor||\le 2\lfloor H\rfloor.
$(b,p)$ を $(b+D,p+q)$ に移しても行列式は変わらない。係数を固定すると $z_n$ は有界なので、必要な周期の数は有界である。従って $H\asymp 2^{n+m-F}$ として分母全体で和を取れば、候補は $O(2^{n+2m-F})$ 組にとどまる。加法定数がないため $H<1$ なら一組も残らない。
Translating $(b,p)$ by $(D,q)$ preserves the determinant. With coefficients fixed, $z_n$ stays bounded, so a bounded number of periods suffice. Take $H\asymp 2^{n+m-F}$ and sum over denominators to obtain $O(2^{n+2m-F})$ triples. The absence of an additive constant matters when $H<1$, since no triple survives.

9:6 450 零行列式だけを別に扱う / Isolate the zero determinant
$bq=Dp$ なら既約分母 $q$ は $2^n$ を割り、この範囲では $q=2^m$ に限られる。分子を含めても候補は $O(2^m)$ 個である。長い消去の場合には $F$ が $N$ に近く、$F\le\tau n$ と $\alpha=\tau$ から $n-m$ も $m$ の正の定数倍以上になる。
If $bq=Dp$, the reduced denominator divides $2^n$, leaving only $q=2^m$ in the range. There are $O(2^m)$ choices including numerators. In the long-gap case $F$ is close to $N$. Since $F\le\tau n$ and $\alpha=\tau$, the difference $n-m$ grows at least linearly in $m$.

4:7,8,9 458 非可算個の経路に共通の上界 / A simultaneous bound over all paths
長い消去の二場合を合わせ、最初の $A$ 桁と $n$ より後の桁をそのまま記録しても、例外割合は
Combining the two long-gap cases and recording the first $A$ bits and all bits after $n$ costs an exceptional proportion of
=O(2^{A+2m-F}+2^{A+m-n}).
短い場合との境を $F+A+\lfloor m/k\rfloor=N$ とし、$\varepsilon k>6+3\tau$ と取れば、どの場合も割合は $O(2^{-\lfloor m/k\rfloor})$。経路名は記録していないので、事象の可算和は分母の尺度と整数データについてだけ取ればよい。従って指数の上界は $\tau$、消去が有限回なら非零の場合だけを使えて $2$ となる。
Put the short-gap boundary at $F+A+\lfloor m/k\rfloor=N$ with $\varepsilon k>6+3\tau$. Every proportion is $O(2^{-\lfloor m/k\rfloor})$. The records omit paths, so only denominator scales and countable data enter the exceptional union. This bounds the exponent by $\tau$, or by $2$ if only finitely many blocks vanish.

10:2,3,4 372 一つの集合で成り立つ三つの値 / Three exponents on one set
相異なる経路の非自明な有理線形結合を取り、零係数を除く。代数的独立性により値は無理数なので、常に下界 $2$ がある。$S=0$ なら無限大、$S\ne0$ で、ある $i$ に対し $2c_i=S$ なら $\tau$、残りでは $2$ と上下界が一致する。
Take any nontrivial rational linear combination of distinct paths and omit zero coefficients. Algebraic independence ensures irrationality, hence the baseline lower bound two. The estimates agree at infinity for $S=0$, at $\tau$ if $S\ne0$ and some $2c_i=S$, and at two otherwise.
経路から実数への写像は連続で、独立性により単射である。コンパクト性から像は Cantor 集合となり、同じ集合の任意の異なる二点で
The map from paths to reals is continuous and injective by independence. Compactness makes its image a Cantor set. For any distinct pair in that same set,
=\mu(x)=\mu(y)=2,\qquad\mu(x+y)=\tau,\qquad\mu(x-y)=\infty.
`,{
  "1":["有限個の異なる経路では、十分後の各区間で高々一経路の符号が反転し、結合係数は $S$ または $S-2c_i$ になる。","For finitely many distinct paths, each late block reverses at most one path, giving combined digit coefficient $S$ or $S-2c_i$.",[["three_runs","https://github.com/ixixi/cantor-irrationality-spectrum/blob/b91e6b8a8318f489f8dbe651aa44572bccb6ec0a/CantorSpectrum/FairSpectrum.lean#L31"],["combined_eq","https://github.com/ixixi/cantor-irrationality-spectrum/blob/b91e6b8a8318f489f8dbe651aa44572bccb6ec0a/CantorSpectrum/Random.lean#L74"]]],
  "5":["各経路で非零の増分が無限回あれば、共通部分を引いた疎な補正は代数的独立になる。","Infinitely many nonzero increments on each path force the sparse corrections after removing the common part to be algebraically independent.",[["corr_step","https://github.com/ixixi/cantor-irrationality-spectrum/blob/b91e6b8a8318f489f8dbe651aa44572bccb6ec0a/CantorSpectrum/Correction.lean#L231"],["corr_independent_all","https://github.com/ixixi/cantor-irrationality-spectrum/blob/b91e6b8a8318f489f8dbe651aa44572bccb6ec0a/CantorSpectrum/Correction.lean#L313"]]],
  "2":["公平な桁列では、共通の二進和を足し戻しても、確率一ですべての有限経路族の代数的独立性が保たれる。","With probability one, adding back the common binary sum preserves algebraic independence simultaneously for every finite set of distinct paths.",[["rare_null","https://github.com/ixixi/cantor-irrationality-spectrum/blob/b91e6b8a8318f489f8dbe651aa44572bccb6ec0a/CantorSpectrum/CommonTranslation.lean#L257"],["ae_independent","https://github.com/ixixi/cantor-irrationality-spectrum/blob/b91e6b8a8318f489f8dbe651aa44572bccb6ec0a/CantorSpectrum/CommonTranslation.lean#L320"]]],
  "3":["非自明な結合で係数和 $S$ が零なら指数は無限大、$S\\ne0$ でも $2c_i=S$ なら指数は少なくとも $\\tau$ になる。","For a nontrivial combination, zero coefficient sum $S$ gives infinite exponent. If $S\\ne0$ and some $2c_i=S$, the exponent is at least $\\tau$.",[["combined_zero","https://github.com/ixixi/cantor-irrationality-spectrum/blob/b91e6b8a8318f489f8dbe651aa44572bccb6ec0a/CantorSpectrum/Random.lean#L86"],["lower","https://github.com/ixixi/cantor-irrationality-spectrum/blob/b91e6b8a8318f489f8dbe651aa44572bccb6ec0a/CantorSpectrum/Random.lean#L98"]]],
  "6":["$S\\ne0$ なら、十分良い近似の候補は係数が三つの区間でそれぞれ一定になる有限桁列の計数に帰着する。","For $S\\ne0$, counting exceptionally good approximations reduces to counting prefixes with three constant-coefficient runs.",[["three_runs","https://github.com/ixixi/cantor-irrationality-spectrum/blob/b91e6b8a8318f489f8dbe651aa44572bccb6ec0a/CantorSpectrum/FairSpectrum.lean#L31"],["prefix_obstruction","https://github.com/ixixi/cantor-irrationality-spectrum/blob/b91e6b8a8318f489f8dbe651aa44572bccb6ec0a/CantorSpectrum/FairSpectrum.lean#L119"]]],
  "7":["中央の係数が非零なら両端の値が桁を決め、短い消去区間なら分数の間隔で候補数を抑えられる。","A nonzero middle coefficient lets the endpoints determine the digits. For a short cancellation, rational spacing bounds the remaining choices.",[["full_count","https://github.com/ixixi/cantor-irrationality-spectrum/blob/b91e6b8a8318f489f8dbe651aa44572bccb6ec0a/CantorSpectrum/PrefixCount.lean#L55"],["short_count","https://github.com/ixixi/cantor-irrationality-spectrum/blob/b91e6b8a8318f489f8dbe651aa44572bccb6ec0a/CantorSpectrum/PrefixCount.lean#L93"]]],
  "8":["長い消去区間で行列式が非零なら、分母を固定した候補数は許容幅 $H$ に対し $2\\lfloor H\\rfloor$ 以下になる。","Across a long cancellation, nonzero determinants leave at most $2\\lfloor H\\rfloor$ choices per denominator for tolerance $H$.",[["determinant_count","https://github.com/ixixi/cantor-irrationality-spectrum/blob/b91e6b8a8318f489f8dbe651aa44572bccb6ec0a/CantorSpectrum/Determinant.lean#L21"],["miss_count","https://github.com/ixixi/cantor-irrationality-spectrum/blob/b91e6b8a8318f489f8dbe651aa44572bccb6ec0a/CantorSpectrum/PrefixCount.lean#L167"]]],
  "9":["行列式が零なら、二進帯内の既約分母は $2^m$ に限られ、分子を含む候補は $O(2^m)$ 個になる。","A zero determinant forces the reduced denominator in the dyadic band to equal $2^m$, leaving $O(2^m)$ fractions.",[["exact_count","https://github.com/ixixi/cantor-irrationality-spectrum/blob/b91e6b8a8318f489f8dbe651aa44572bccb6ec0a/CantorSpectrum/PrefixCount.lean#L142"]]],
  "4":["確率一で全経路に同時に、係数和が非零なら指数は $\\tau$ 以下、さらに消去が有限回なら $2$ 以下となる。","Almost surely, every combination with nonzero coefficient sum has exponent at most $\\tau$, and at most two if cancellation occurs only finitely often.",[["fair_summable","https://github.com/ixixi/cantor-irrationality-spectrum/blob/b91e6b8a8318f489f8dbe651aa44572bccb6ec0a/CantorSpectrum/FairSpectrum.lean#L230"],["ae_spectrum","https://github.com/ixixi/cantor-irrationality-spectrum/blob/b91e6b8a8318f489f8dbe651aa44572bccb6ec0a/CantorSpectrum/FairSpectrum.lean#L258"]]],
  "10":["各 $\\tau\\ge2$ に対し、各点の無理数度が $2$、任意の異なる二点の和では $\\tau$、差では無限大となる代数的独立な Cantor 集合が存在する。","For every $\\tau\\ge2$, an algebraically independent Cantor set exists with exponent two at each point, $\\tau$ for every distinct pair’s sum and infinity for its difference.",[["spectrum_exists","https://github.com/ixixi/cantor-irrationality-spectrum/blob/b91e6b8a8318f489f8dbe651aa44572bccb6ec0a/CantorSpectrum/FairSpectrum.lean#L268"],["Spectrum.single","https://github.com/ixixi/cantor-irrationality-spectrum/blob/b91e6b8a8318f489f8dbe651aa44572bccb6ec0a/CantorSpectrum/Explicit.lean#L75"],["Spectrum.pair","https://github.com/ixixi/cantor-irrationality-spectrum/blob/b91e6b8a8318f489f8dbe651aa44572bccb6ec0a/CantorSpectrum/Explicit.lean#L81"]]]
});
Proofs.add('hilbert','a81a22fd75c92364d38327112881fb480e81a4da',{"hilbert":"paper/main.tex"},String.raw`
局所近似の差を消去してトーラス上の写像を得ます。その幾何学的一般ファイバーと、整数点での被覆の分解を結ぶのが分岐排除です。最後に共役の乗法関係から次元を計算します。
Eliminating differences of local approximations produces a map from a torus. The key step connects its geometric generic fiber with splitting over integer points by ruling out ramification. Multiplicative relations among conjugates then give the dimension.

1 377 局所近似の商 / The common quotient
ねじれを周期で消し、剰余類ごとに共役のべきをトーラスの指標で表す。各場所の近似を共通の商に射影すると、残るずれは高さが指数変数に対して劣線形のパラメータに吸収できる。
Kill torsion by passage to residue classes and express conjugate powers as characters. After projecting the local expansions to the same quotient, the remaining shifts are parameters of height sublinear in the time index.

2:1 480 幾何学的障害 / The obstruction from a cover
非支配なら像の閉包を使う。支配的なら関数体内の相対代数閉包から非自明な有限被覆を取る。べき写像に合わせて部分列を取り、有界な射影のずれを固定して像を元の体に降下する。
In the nondominant case take the image closure. Otherwise the relative algebraic closure gives a nontrivial finite cover. Pass to a subsequence compatible with the power map, fix the bounded projected shift and descend the resulting obstruction.

3:1 848 行を交換する一般性の証明 / Genericity by exchanging rows
無限個の零点を仮定し、自由座標の全次数が最小の関係を選ぶ。場所ごとの近似式を基底に組み込み、行を一つずつ交換する。部分空間定理が強制する関係に最小性を使い、自由座標への依存を消す。
Assume infinitely many zeros and minimize the total degree in the free coordinates. Insert the local approximations into bases one row at a time. Minimality applied to the relations forced by the Subspace Theorem removes the dependence on the free coordinates.

4 1207 分岐因子の極 / A pole on a ramified divisor
共通の射影モデルに境界を置き、対数微分の引き戻しで分岐を検出する。切断された数え上げ関数とモデルの高さを比較し、一つの分岐因子に極をもつ関数の分母を制御する。
On a common projective model the pullback of logarithmic differentials detects ramification. Compare truncated counting with the model heights to control the denominator of a function allowed a pole on one ramified divisor.

5:3,4 1292 高いべきと行の除去 / High powers and omitted rows
極をもつ関数の高いべきを評価空間に入れる。分母に沿う核を計算して重みの大きい行を除くと、残る局所的な損失は小さい。部分空間定理による非自明な関係は一般性に反するため、余次元一で分岐はなく、純性を適用できる。
Insert a high power of the function with a pole. Computing the kernel along its denominator lets one omit high-weight rows while controlling local losses. The Subspace Theorem would contradict genericity. Purity upgrades the absence of divisorial ramification.

6:2,5 1541 被覆から特殊化へ / From covers to specialization
有限エタール被覆を共通べきで分解する。相対代数閉性により、新たに出現した有理根は一般点で既に存在するはずである。トレースで数体の変動を処理し、レゾルベントで置換像の縮小を根の出現に帰着する。
Split the finite étale cover after a common power. Relative algebraic closedness then forces a putative new rational root to exist generically. Traces handle varying fields and resolvents convert a drop in permutation image into the appearance of a root.

7 2892 共役から残る行 / Surviving rows from conjugates
指数の最大公約数で指標を取り直す。非単数ピゾ数なら独立、単数なら積が固定、サレム数なら逆数対が同じ座標を与える。従ってトーラスの次元は順に $d,d-1,d/2$ となる。
Rebase the characters using the gcd of the exponents. The three cases give independent coordinates, coordinates with fixed product, or reciprocal pairs. Their torus dimensions are respectively $d,d-1,d/2$.

8 2498 疎なべき和の閉性 / Relative closure for sparse sums
対数ヤコビ行列の最大小行列式には指数の相異によって一意な単項式が残る。一列を除いて微分の係数を解き、余った変数で分母を制御する。ローラン環での閉性を示せば、分母を払って正規性を使うことで関数体の結論が従う。
Distinct exponents distinguish a monomial in each maximal logarithmic minor. Solve for differential coefficients while omitting a column and use the spare variable to control denominators. Clearing denominators and using normality passes the closure calculation to function fields.

9:6,7,8 2920 次元が一致する境界 / The equal-dimension boundary
例外べきがなければ商に障害は残らない。有限閾値未満なら全剰余類で疎なべき和の補題が使える。類 $0$ では全行が残る。次元が等しければ、支配的な場合にも二乗写像との合成で次数が少なくとも $2^r$ となり幾何条件が破れる。
With no exceptional power there is no surviving obstruction. Below the finite threshold the sparse lemma applies on every class. Class zero retains every row. At equality even a dominant map becomes generically finite of degree at least $2^r$ after squaring, violating the test.
=J_c=\{i:h\mid cD_i\},\qquad \max_c\#J_c=k

10:9 3087 丸めた五次式 / The rounded quintic
一般モニック五次式に特殊化の結論を適用する。一般点の置換像は対称群全体で、底の閾値は無限大である。付録の有限範囲については素数ごとの因数分解型で別に認証している。
Apply specialization to the generic monic quintic. Its permutation image is the full symmetric group and the base has infinite threshold. The appendix independently certifies a finite interval via factorization patterns modulo primes.
=f_m(x)=\sum_{j=0}^{5}\lfloor (3/2)^{jm}\rfloor x^{5-j}
`,{
  "1":["局所表示の係数差を張る空間で割ると、各場所で同じローラン写像 $P$ が得られる。","Quotienting by the span of local coefficient differences gives a single Laurent map $P$ at every place.",[["frame_coordinates","https://github.com/ixixi/rounded-powers-hilbert/blob/a81a22fd75c92364d38327112881fb480e81a4da/RPH/Projection.lean#L200"]]],
  "2":["ある $N$ で $P\\circ[N]$ が非支配的か幾何学的一般ファイバーが整でなければ、薄集合を有限回しか訪れないという条件は破れる。","If some $P\\circ[N]$ fails dominance or geometric integrality of the generic fiber, thin-set avoidance fails.",[["geometric_iff","https://github.com/ixixi/rounded-powers-hilbert/blob/a81a22fd75c92364d38327112881fb480e81a4da/RPH/CoverLattice.lean#L42"],["descent","https://github.com/ixixi/rounded-powers-hilbert/blob/a81a22fd75c92364d38327112881fb480e81a4da/RPH/CoverLattice.lean#L59"]]],
  "3":["移動するパラメータの関数体上の非零ローラン関係は評価点上で最終的に消えない。","Every nonzero Laurent relation over the moving parameter field is eventually nonzero on the evaluation sequence.",[["RPH.Recheck.GenericApplications.generic_rows","https://github.com/ixixi/rounded-powers-hilbert/blob/a81a22fd75c92364d38327112881fb480e81a4da/RPHInputs/Branches.lean#L313"],["RPH.Recheck.GenericTorus.exchange_powers","https://github.com/ixixi/rounded-powers-hilbert/blob/a81a22fd75c92364d38327112881fb480e81a4da/RPHInputs/Branches.lean#L351"]]],
  "4":["分岐があれば、持ち上げた点における分岐因子の寄与は劣線形に抑えられる。","Under the lifting hypothesis a ramified divisor contributes only sublinear height along the lifts.",[["RPH.Recheck.ModelHeight.pole_bound","https://github.com/ixixi/rounded-powers-hilbert/blob/a81a22fd75c92364d38327112881fb480e81a4da/RPHInputs/Branches.lean#L621"],["proofV","https://github.com/ixixi/rounded-powers-hilbert/blob/a81a22fd75c92364d38327112881fb480e81a4da/RPHInputs/Results.lean#L19"]]],
  "5":["持ち上げが続くとローラン環の正規化は有限エタールになる。","Persistent lifts force the normalization over the Laurent ring to be finite étale.",[["RPH.Recheck.Box.branch_criterion","https://github.com/ixixi/rounded-powers-hilbert/blob/a81a22fd75c92364d38327112881fb480e81a4da/RPHInputs/Branches.lean#L157"],["RPH.Recheck.Main.etale","https://github.com/ixixi/rounded-powers-hilbert/blob/a81a22fd75c92364d38327112881fb480e81a4da/RPHInputs/Branches.lean#L563"]]],
  "6":["すべての剰余類と共通べきで幾何条件が成り立てば、許容範囲の特殊化で根への作用は保存される。","The geometric tests on all classes and power maps suffice to preserve the root action under admissible specializations.",[["RPH.Recheck.Splitting.etale_splits","https://github.com/ixixi/rounded-powers-hilbert/blob/a81a22fd75c92364d38327112881fb480e81a4da/RPHInputs/Branches.lean#L1011"],["uniform_iff_root_exclusion","https://github.com/ixixi/rounded-powers-hilbert/blob/a81a22fd75c92364d38327112881fb480e81a4da/RPH/Uniform.lean#L50"],["entryII","https://github.com/ixixi/rounded-powers-hilbert/blob/a81a22fd75c92364d38327112881fb480e81a4da/RPHInputs/Results.lean#L30"]]],
  "7":["最初の例外べきが $X^h$ なら、類 $c$ に残る添字は $h\\mid cD_i$ を満たすものである。","If $X^h$ is the first exceptional power, precisely the indices satisfying $h\\mid cD_i$ survive on class $c$.",[["survivors","https://github.com/ixixi/rounded-powers-hilbert/blob/a81a22fd75c92364d38327112881fb480e81a4da/RPH/SparseSums.lean#L81"],["goodAt_iff","https://github.com/ixixi/rounded-powers-hilbert/blob/a81a22fd75c92364d38327112881fb480e81a4da/RPH/SparseReduction.lean#L52"]]],
  "8":["残るべき和の個数がトーラスの次元未満なら、共通べきの後も幾何学的一般ファイバーは整である。","Fewer surviving power sums than torus coordinates give a geometrically integral generic fiber after every common power.",[["rows_result","https://github.com/ixixi/rounded-powers-hilbert/blob/a81a22fd75c92364d38327112881fb480e81a4da/RPH/SparseRows.lean#L89"],["drows_result","https://github.com/ixixi/rounded-powers-hilbert/blob/a81a22fd75c92364d38327112881fb480e81a4da/RPH/SparseTransfer.lean#L12"]]],
  "9":["任意の有界な丸めについて普遍ヒルベルト性は $k<r(X)$ と同値である。","Every bounded rounding is universally Hilbert exactly when $k<r(X)$.",[["entryI","https://github.com/ixixi/rounded-powers-hilbert/blob/a81a22fd75c92364d38327112881fb480e81a4da/RPHInputs/Results.lean#L23"],["sparse_threshold","https://github.com/ixixi/rounded-powers-hilbert/blob/a81a22fd75c92364d38327112881fb480e81a4da/RPH/SparseThreshold.lean#L26"]]],
  "10":["$q=(3/2)^m$ の各べきを別々に切り捨てた五次式のガロア群は最終的に $S_5$ である。","Rounding the powers of $q=(3/2)^m$ separately gives Galois group $S_5$ for all sufficiently large $m$.",[["RPH.Recheck.Main.quintics","https://github.com/ixixi/rounded-powers-hilbert/blob/a81a22fd75c92364d38327112881fb480e81a4da/RPHInputs/Branches.lean#L549"],["all_rows","https://github.com/ixixi/rounded-powers-hilbert/blob/a81a22fd75c92364d38327112881fb480e81a4da/RPH/FinitePrimeGroup.lean#L73"]]]
});
