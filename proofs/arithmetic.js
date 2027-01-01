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
強連結成分に複数の閉路がある場合、個々の閉路の出力が周期的でも、閉路を切り替えたときの出力は決まらない。そこで位相を頂点に割り当てる。各辺が同じ周期語の指定区間を読み、語長だけ位相を進めれば、どの歩道でも連結箇所の整合性が保たれる。
A strongly connected component can contain several cycles. Periodicity on each cycle alone says little about a walk switching between them. Attach a phase to each vertex. If every edge reads its prescribed interval of the same periodic word and advances by its length, all concatenations agree at the joins.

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
成分間の遷移と周期的な成分への滞在を分ける。前者は縮約グラフの非巡回性で一度しか使えず、後者の長さは到達時刻に依存する。そこで周期的成分に入る回数そのものを先に抑え、時間評価の反復回数を減らす。
Separate transitions between components from time spent inside periodic ones. The condensation is acyclic, while the bound for a stay depends on the entry time. Bounding the number of periodic components visited first limits how often that time-dependent estimate must be iterated.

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
Proofs.highlight('floors',[
  ["11","$7/5$ で次の約数が現れるまで","A waiting-time bound at $7/5$","$P=\\lfloor\\xi\\rfloor>13$ とし、$5^L\\ge P+2$ を満たす最小の非負整数を $L$ とします。正の添字 $428+12L$ までに、$2,3,5,11,13$ のいずれかを真の約数にもつ項が現れます。","For $P=\\lfloor\\xi\\rfloor>13$ let $L$ be the least nonnegative integer with $5^L\\ge P+2$. Some term at a positive index at most $428+12L$ has a proper divisor among $2,3,5,11,13$."]
]);

Proofs.add('pisot','895c3c55ae7437c8e4e7aea275bcf574387bd645',{"pisot": "paper/main.tex"},String.raw`
床と整数トレースの差は一ビットに収まる。素数性はその値を合同式で固定し、最大絶対値の非実共役対は同じ値を無限回反転させる。
A single bit separates the floor from the integral trace. Primality would freeze that bit by congruences, while the dominant nonreal conjugate pair forces it to change infinitely often.

1 79 トレースを法 9 で固定する / Freezing the trace modulo nine
$n_j=3^j$、$t_j=\operatorname{Tr}(\alpha^{n_j})$ とする。自身以外の共役の冪和 $s_j=t_j-\alpha^{n_j}$ は零に収束するので、やがて床は $F_j=t_j-h_j$、$h_j=\mathbf1_{s_j>0}$ となる。共役の冪和に対する二つの恒等式
Put $n_j=3^j$ and $t_j=\operatorname{Tr}(\alpha^{n_j})$. The proper-conjugate sum $s_j=t_j-\alpha^{n_j}$ tends to zero, so eventually $F_j=t_j-h_j$ with $h_j=\mathbf1_{s_j>0}$. For the power sums of the conjugates one has
=p_3=p_1^3+3a,\qquad p_9=p_3^3+3a^3+9b.
ここで $a,b$ は有理整数である。従って $p_9\equiv p_3\pmod9$ となり、反復すると $t_j\bmod9$ は $j\ge1$ で一定になる。
Here $a,b$ are rational integers. Thus $p_9\equiv p_3\pmod9$, and iteration fixes $t_j\bmod9$ from $j=1$ onward.

2:1 97 その時点の床を法に選ぶ / Using the current floor as modulus
以後の床がすべて素数と仮定し、十分大きな $j$ で $q=F_j$ を選ぶ。分解体の次数を $D$ とすると、$q\not\equiv\pm1\pmod9$ なら $v_3(q^{2D}-1)=1+v_3(D)$ で開始位置は $q$ に依存しない。有限体での冪の周期性から法 $2,q$ のトレースが同時に戻る $k>j$ を任意に大きく取れる。
Assume all late floors are prime and choose $q=F_j$ at a large index. With splitting-field degree $D$, if $q\not\equiv\pm1\pmod9$ then $v_3(q^{2D}-1)=1+v_3(D)$, a starting bound independent of $q$. Finite-field periodicity gives arbitrarily late $k$ with simultaneous trace return modulo $2$ and $q$.
両方の床は奇数なので $h_k=h_j$、従って $q\mid F_k$ となり矛盾する。ゆえに床は法 9 で $\pm1$ に限られ、トレースの候補 $\{-1,1\}$ と $\{0,2\}$ は交わらないので $h_j$ が固定される。
Oddness forces $h_k=h_j$, hence $q\mid F_k$, a contradiction. Thus the floors are eventually $\pm1$ modulo nine. The disjoint trace classes $\{-1,1\}$ and $\{0,2\}$ force a constant correction.

4 142 最大絶対値の共役対は一組だけ / Isolate the dominant conjugate pair
非実共役 $z$ を $\alpha$ に送る自己同型 $\sigma$ を取る。$z^m=\bar z^m$ は像の絶対値が一方だけ一を超えるため不可能である。他に同じ絶対値の $x$ があれば、$x\bar x=z\bar z$ に $\sigma$ を作用させる。
Choose an automorphism $\sigma$ sending a nonreal conjugate $z$ to $\alpha$. The images of $z^m$ and $\bar z^m$ lie on opposite sides of the unit circle, so they cannot coincide. If a third conjugate $x$ has the same modulus, apply $\sigma$ to $x\bar x=z\bar z$.
=|\sigma x\,\sigma\bar x|<1\qquad\le |N(\alpha)|\le\alpha|\sigma\bar z|.
最後の不等式は残りの共役がすべて単位円内にあるためである。従って残差は最大対に比べて指数的に減衰する。
The last inequality uses that every omitted conjugate lies inside the unit circle. The remaining terms therefore decay exponentially relative to the leading pair.

3:4 140 小さい共役に消されない振動 / Oscillation that survives the smaller conjugates
自身を除いて絶対値が最大の共役 $z$ を $\alpha$ に移す自己同型とノルムの整数性から、同じ絶対値を持つのは $z,\bar z$ のみで、$z$ の正冪は実にならない。$u_j=\cos(3^j\arg z)$ とすれば
Send a dominant proper conjugate $z$ to $\alpha$ by a field automorphism. Integrality of the norm excludes ties outside $z,\bar z$, and no positive power of $z$ is real. For $u_j=\cos(3^j\arg z)$,
=s_j/|z|^{3^j}=2u_j+o(1),\qquad u_{j+1}=4u_j^3-3u_j.
三倍角写像は $[-1/16,1/2]$ 内で絶対値を少なくとも二倍にする。片側に留まる可能性を排除し、符号を反転して同じ議論をすると、$\pm1/16$ の両側を無限回訪れる。従って残差を含めても $h_j$ は固定されない。
The triple-angle map at least doubles the modulus on $[-1/16,1/2]$. Excluding eventual confinement to one side and repeating with signs reversed gives infinitely many visits beyond both $\pm1/16$. Even the full sum cannot have a fixed correction.
実際、やがて $u_j\ge-1/16$ とすると、一度でも $u_j\le1/2$ なら以後同じ区間で絶対値が倍増し続ける。常に $u_j>1/2$ なら、今度は $1-u_{j+1}=(1-u_j)(2u_j+1)^2$ が有界性に反する。
Indeed, assume eventually $u_j\ge-1/16$. Once $u_j\le1/2$, the same interval traps the orbit and its modulus keeps doubling. If instead $u_j>1/2$ throughout, the identity $1-u_{j+1}=(1-u_j)(2u_j+1)^2$ contradicts boundedness.

5:2,3 173 二つの部分列が強制する矛盾 / Contradict eventual primality on two subsequences
正負それぞれの部分列で主項 $2u_j$ は零から一様に離れている。残差がこれを覆せなくなると、床とトレースの差は両方の値を無限回取る。これは素数性から得た固定値と両立しない。床は発散するので、素数でない項は十分先では合成数である。
On both subsequences $2u_j$ stays uniformly away from zero. Once the remainder cannot reverse its sign, the floor correction takes both values infinitely often, contradicting the constant forced by primality. The floors diverge, so the late nonprime terms are composite.

6:3 64 大きくなる法での二つの剰余 / Two residues for a growing modulus
$A\ge2$ とする。最小多項式の関係から $\alpha^d\in A\mathbb Z[\alpha]$ なので、$3^j$ を $d$ で割った商だけ $A$ をくくれる。トレースを取ってもこの整除性は保たれる。共役和の正負が変わる二つの部分列に沿って、床はそのトレースまたはそこから一を引いた値になる。
For $A\ge2$ the minimal polynomial gives $\alpha^d\in A\mathbb Z[\alpha]$. Divide $3^j$ by $d$ to extract the indicated power of $A$. Taking the trace preserves divisibility. On the two sign subsequences the floor equals the trace or the trace minus one.

7 198 トレースの3進極限 / The 3-adic trace limit
根を全て三乗する写像を基本対称式で表すと、各成分は $e_i^3+3G_i(e)$ となる。法3で一致する二つの入力は、一回の反復で合同の精度が少なくとも一桁上がる。隣り合う反復は法3で一致するので、各成分はコーシー列となり、第一成分が所要のトレースである。
On elementary symmetric functions, cubing all roots acts by $e_i^3+3G_i(e)$. Applying the map to two inputs that agree modulo three gains at least one digit of congruence. Consecutive iterates agree modulo three, so each coordinate is Cauchy. The first coordinate is the trace.
`,{
  "1":["三乗反復のトレースは法 9 でやがて一定になり、床との差はやがて零か一に限られる。","Along iterated cubing, the trace eventually stabilizes modulo nine and differs from the floor by zero or one.",[["trace_floor","https://github.com/ixixi/pisot-composite-floors/blob/895c3c55ae7437c8e4e7aea275bcf574387bd645/PisotFloors/TraceFloor.lean#L15"],["trace_nine","https://github.com/ixixi/pisot-composite-floors/blob/895c3c55ae7437c8e4e7aea275bcf574387bd645/PisotFloors/TraceModNine.lean#L63"]]],
  "2":["床がやがてすべて素数なら、法 2 と床自身を法とする同時回帰により、トレースから床への補正は一定になる。","If all sufficiently late floors are prime, simultaneous return modulo two and a floor prime forces an eventually constant trace correction.",[["common_return","https://github.com/ixixi/pisot-composite-floors/blob/895c3c55ae7437c8e4e7aea275bcf574387bd645/PisotFloors/Period.lean#L56"],["Pisot.eventual_correction","https://github.com/ixixi/pisot-composite-floors/blob/895c3c55ae7437c8e4e7aea275bcf574387bd645/PisotFloors/Criterion.lean#L71"]]],
  "4":["自身を除いて絶対値が最大の共役 $z$ が非実なら、同じ絶対値の自身以外の共役は $z,\\bar z$ だけで、どの正冪も実にならない。","If a dominant proper conjugate $z$ is nonreal, only $z$ and $\\bar z$ share its modulus and no positive power of $z$ is real.",[["conjugate_gap","https://github.com/ixixi/pisot-composite-floors/blob/895c3c55ae7437c8e4e7aea275bcf574387bd645/PisotFloors/Conjugates.lean#L39"],["Pisot.separation","https://github.com/ixixi/pisot-composite-floors/blob/895c3c55ae7437c8e4e7aea275bcf574387bd645/PisotFloors/Orbit.lean#L208"]]],
  "3":["三倍角軌道が正負の両側を零から離れて無限回訪れるので、共役の冪和は両符号を無限回取る。","The tripling orbit visits both signs away from zero infinitely often, forcing the sum of the proper conjugate powers to take both signs infinitely often.",[["escape","https://github.com/ixixi/pisot-composite-floors/blob/895c3c55ae7437c8e4e7aea275bcf574387bd645/PisotFloors/Dynamics.lean#L13"],["pair_signs","https://github.com/ixixi/pisot-composite-floors/blob/895c3c55ae7437c8e4e7aea275bcf574387bd645/PisotFloors/Dominance.lean#L72"]]],
  "5":["自身を除いて絶対値が最大の共役に非実数を含む Pisot 数では、三乗反復の床が無限回合成数になる。","For a Pisot number with a nonreal dominant proper conjugate, the floors of its iterated cubes are composite infinitely often.",[["composite_of_signs","https://github.com/ixixi/pisot-composite-floors/blob/895c3c55ae7437c8e4e7aea275bcf574387bd645/PisotFloors/CompositeOften.lean#L28"],["pisot_composite","https://github.com/ixixi/pisot-composite-floors/blob/895c3c55ae7437c8e4e7aea275bcf574387bd645/PisotFloors/Main.lean#L10"]]],
  "6":["最小多項式が法 $A$ で $X^d$ なら、支配的な非実共役対の下で床は法 $A^{\\lfloor3^j/d\\rfloor}$ で $0,-1$ の各値を無限回取る。","If the minimal polynomial reduces to $X^d$ modulo $A$, the dominant nonreal pair forces each residue $0,-1$ infinitely often modulo $A^{\\lfloor3^j/d\\rfloor}$.",[["Pisot.power_dvd_trace","https://github.com/ixixi/pisot-composite-floors/blob/895c3c55ae7437c8e4e7aea275bcf574387bd645/PisotFloors/Family.lean#L138"],["Pisot.power_choices","https://github.com/ixixi/pisot-composite-floors/blob/895c3c55ae7437c8e4e7aea275bcf574387bd645/PisotFloors/Family.lean#L188"]]],
  "7":["任意の Pisot 数の三乗反復トレースは、最小多項式の法3での剰余だけで定まる3進極限をもつ。","Every Pisot number has a 3-adic limit of iterated-cube traces determined by its minimal polynomial modulo three.",[["pisot_progression_criterion","https://github.com/ixixi/pisot-composite-floors/blob/895c3c55ae7437c8e4e7aea275bcf574387bd645/PisotFloors/Criterion.lean#L59"]]]
});
Proofs.highlight('pisot',[
  ["6","法も増大する整除性","Divisibility with a growing modulus","同じ非実共役の仮定に加え、次数 $d$ の最小多項式が法 $A\\ge2$ で $X^d$ になるとします。次の合同式の右辺の二つの剰余がそれぞれ無限回現れます。","Keep the dominant nonreal conjugate hypothesis. If the degree-$d$ minimal polynomial reduces to $X^d$ modulo an integer $A\\ge2$, each of the two residues below occurs infinitely often.","\\lfloor\\alpha^{3^j}\\rfloor\\equiv0,\\,-1\\pmod{A^{\\lfloor3^j/d\\rfloor}}"],
  ["7","すべての Pisot 数に共通する収束","Convergence for every Pisot number","非実共役の仮定を外しても、$\\alpha^{3^j}$ のトレースは3進整数環で収束し、極限は最小多項式を法3で見た情報だけで決まります。","Even without the nonreal conjugate hypothesis, the traces of $\\alpha^{3^j}$ converge in the 3-adic integers. The minimal polynomial modulo three determines the limit."]
]);

Proofs.add('mills','07495fb0538c733be13a1a6548284faea5bc8f0a',{"mills": "paper/revised.tex"},String.raw`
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
上の形の写像なら、出力の第 $n$ 段が調べる入力側の段は $sn+k$ である。$s$ が正なので最初の検査が最も厳しい。解析的な分類で残った負の $k$ のうち、最初の検査が入力条件の範囲より前に落ちるものをここで排除する。
For a map of the classified form the output test at stage $n$ reads input stage $sn+k$. Since $s$ is positive the earliest test is the restrictive one. It eliminates precisely the remaining negative shifts that reach before the first prescribed prime condition.
=(x_i^{c_i^k})^{d^n}=x_i^{c_i^{sn+k}}

5:1 397 同じ素数木の Hausdorff 次元 / Hausdorff dimension of the same prime tree
各親でパラメータ区間を子の個数だけ等分して枝を符号化する。最初に二枝が異なる段で、相異なる奇素数の間隔が像の距離に下界を与える。それ以前の分岐数の積でパラメータ側の距離を抑えると、任意の $0<r<1$ に対して
Code branches by subdividing the parameter interval equally among children. At the first split, spacing of distinct odd primes bounds the image separation from below. Accumulated branching controls the parameter distance, giving for every $0<r<1$
=|s-t|\le C_r|x(s)-x(t)|^r.
逆写像が区間全体を覆うため像の次元は少なくとも $r$ である。$r$ を一に近づけると、木に残った初期素数を固定しても次元一が従う。
The inverse maps onto an interval, so the image has dimension at least $r$. Letting $r$ approach one proves full dimension even with a retained initial prime fixed.
残った子の数の積は、各段で一定割合を捨てても、対数では深さに比例する量しか失わない。円柱の長さの負の対数はこれより速く増える。この尺度差が、最初の素数を固定した木でも次元を一まで保つ。
Losing a fixed fraction of children per generation costs only a term linear in the depth in the logarithm of the branching product. The negative logarithm of the cylinder length grows faster. That separation of scales preserves full dimension even inside one initial prime cylinder.
`,{
  "9":["リーマン予想のもとで、平滑化した零点和の二乗積分は任意の長さ三の区間で $O(Y\\log^2 Y)$ となる。","Under the Riemann hypothesis, the smoothed zero sum has squared integral $O(Y\\log^2 Y)$ over every interval of length three.",[["frequency_sharp","https://github.com/ixixi/mills-hausdorff-fourier/blob/3f1c8effe4a0aa8ba46662ff34b9464c5a6c947b/MillsMeasure/FrequencyMean.lean#L184"],["zero_local","https://github.com/ixixi/mills-hausdorff-fourier/blob/3f1c8effe4a0aa8ba46662ff34b9464c5a6c947b/MillsMeasure/ZeroLocal.lean#L100"]]],
  "10":["子が少ない親素数の直後には、長さ $1/(64Y)$ の区間全体で零点和の二乗が $e^t/4$ 以上となる。","Each deficient parent forces a full interval of length $1/(64Y)$ on the log scale where the squared zero sum is at least $e^t/4$.",[["poor_kernel","https://github.com/ixixi/mills-hausdorff-fourier/blob/3f1c8effe4a0aa8ba46662ff34b9464c5a6c947b/MillsMeasure/LocalKernel.lean#L151"],["low_large","https://github.com/ixixi/mills-hausdorff-fourier/blob/3f1c8effe4a0aa8ba46662ff34b9464c5a6c947b/MillsMeasure/DetectorSpectrum.lean#L112"]]],
  "6":["$1<c\\le2$ では二進区間の例外親は $O(Y^{2-c}\\log^2 Y)$ 個で、$c>2$ では例外は有限個である。","For $1<c\\le2$ there are $O(Y^{2-c}\\log^2 Y)$ deficient parents in a dyadic interval. For $c>2$ there are only finitely many exceptions in total.",[["spectral_poor_count","https://github.com/ixixi/mills-hausdorff-fourier/blob/3f1c8effe4a0aa8ba46662ff34b9464c5a6c947b/MillsMeasure/SpectralParents.lean#L55"],["rich_parents","https://github.com/ixixi/mills-hausdorff-fourier/blob/3f1c8effe4a0aa8ba46662ff34b9464c5a6c947b/MillsMeasure/PrimeBranching.lean#L39"]]],
  "1":["例外親の総重量が有限なら、各親が子の半数を超えて保持する無限木を任意に大きな素数から始められる。","Finite total exceptional weight yields infinite trees with arbitrarily large starting primes in which every parent retains more than half its children.",[["lost_bound","https://github.com/ixixi/mills-hausdorff-fourier/blob/3f1c8effe4a0aa8ba46662ff34b9464c5a6c947b/MillsMeasure/Prune.lean#L129"],["retained_tree","https://github.com/ixixi/mills-hausdorff-fourier/blob/3f1c8effe4a0aa8ba46662ff34b9464c5a6c947b/MillsMeasure/Prune.lean#L207"]]],
  "7":["残した各子には実際の入力が存在し、共通の接頭部を深くすればそれらを一つの局所近傍に収められる。","Every surviving child has a realizing input, and a deep common prefix places these representatives in a single local neighborhood.",[["realize","https://github.com/ixixi/mills-analytic-rigidity/blob/07495fb0538c733be13a1a6548284faea5bc8f0a/MillsRigidity/WeakTree.lean#L96"],["representatives","https://github.com/ixixi/mills-analytic-rigidity/blob/07495fb0538c733be13a1a6548284faea5bc8f0a/MillsRigidity/WeakTree.lean#L139"]]],
  "2":["局所双 Lipschitz 写像では、出力の素数判定段が隣接する入力二段の両端から一定割合だけ離れ続けることはできない。","For a locally bi-Lipschitz map, an output prime test cannot stay a fixed relative distance from both neighboring input levels.",[["alignment","https://github.com/ixixi/mills-analytic-rigidity/blob/07495fb0538c733be13a1a6548284faea5bc8f0a/MillsRigidity/WeakBranches.lean#L93"],["contradiction","https://github.com/ixixi/mills-analytic-rigidity/blob/07495fb0538c733be13a1a6548284faea5bc8f0a/MillsRigidity/WeakBranches.lean#L84"]]],
  "3":["非定数の解析写像が素数条件を保つなら、$d=c^s$ となる正整数 $s$ があり、写像はある整数 $k$ で $x^{c^k}$ に一致する。","A nonconstant analytic map preserving the prime conditions forces $d=c^s$ for a positive integer $s$ and equals $x^{c^k}$ for an integer $k$.",[["pointwise","https://github.com/ixixi/mills-analytic-rigidity/blob/07495fb0538c733be13a1a6548284faea5bc8f0a/MillsRigidity/WeakBranches.lean#L155"],["onTree","https://github.com/ixixi/mills-analytic-rigidity/blob/07495fb0538c733be13a1a6548284faea5bc8f0a/MillsRigidity/WeakBranches.lean#L166"]]],
  "8":["積集合上で条件を保つ非定数解析写像は、一つの入力座標だけの固定された冪である。","Every nonconstant analytic map preserving the conditions on a product is a fixed power of a single input coordinate.",[["logProduct","https://github.com/ixixi/mills-analytic-rigidity/blob/07495fb0538c733be13a1a6548284faea5bc8f0a/MillsRigidity/WeakBranches.lean#L232"],["productClassification","https://github.com/ixixi/mills-analytic-rigidity/blob/07495fb0538c733be13a1a6548284faea5bc8f0a/MillsRigidity/WeakBranches.lean#L290"]]],
  "4":["全集合上での指数は $s+k\\ge1$ を満たし、非定数の解析的自己写像は $x\\mapsto x^c$ の非負回の反復に限られる。","On the full set the exponents satisfy $s+k\\ge1$, so nonconstant analytic self-maps are exactly the nonnegative iterates of $x\\mapsto x^c$.",[["classification","https://github.com/ixixi/mills-analytic-rigidity/blob/07495fb0538c733be13a1a6548284faea5bc8f0a/MillsRigidity/WeakBranches.lean#L205"],["selfMaps_gt_one","https://github.com/ixixi/mills-hausdorff-fourier/blob/3f1c8effe4a0aa8ba46662ff34b9464c5a6c947b/MillsMeasure/Rigidity.lean#L43"]]],
  "5":["$c>1$ では $W_c$ の Hausdorff 次元は一であり、木に残った最初の素数を固定しても変わらない。","For $c>1$, the Hausdorff dimension of $W_c$ is one and remains one after fixing any retained starting prime.",[["firstPrimeSection_dim","https://github.com/ixixi/mills-hausdorff-fourier/blob/3f1c8effe4a0aa8ba46662ff34b9464c5a6c947b/MillsMeasure/TreeDimension.lean#L60"],["dimension_all","https://github.com/ixixi/mills-hausdorff-fourier/blob/3f1c8effe4a0aa8ba46662ff34b9464c5a6c947b/MillsMeasure/AllBases.lean#L36"]]]
});
Proofs.highlight('mills',[
  ["4","異なる指数を結ぶ解析写像の全分類","Maps between different prime sets","$\\prod_i W_{c_i}$ を $W_d$ に送る非定数実解析写像は一つの入力だけに依存します。どの指数を選べるかは、整数 $s,k$ の次の条件で完全に決まります。","A nonconstant real-analytic map on $(1,\\infty)^r$ sending $\\prod_iW_{c_i}$ into $W_d$ depends on just one input. The complete list is specified by the following conditions on integers $s,k$.","f(x)=x_i^{c_i^k},\\qquad d=c_i^s,\\quad s\\ge1,\\quad s+k\\ge1"],
  ["5","最初の素数を指定した集合の次元","Dimension after prescribing the first prime","任意の $c>1$ で $W_c$ のハウスドルフ次元は1です。最初の素数を指定しても、$1<c\\le2$ では $[Y,2Y)$ のうち高々 $O(Y^{2-c}\\log^2Y)$ 個、$c>2$ では全体で有限個の例外を除き次元1です。","For every $c>1$, $W_c$ has Hausdorff dimension one. This persists when the first prime is prescribed, with at most $O(Y^{2-c}\\log^2Y)$ exceptions in $[Y,2Y)$ for $1<c\\le2$, and only finitely many exceptions in total for $c>2$."]
]);

Proofs.add('fourier','3f1c8effe4a0aa8ba46662ff34b9464c5a6c947b',{"fourier": "paper/main.tex"},String.raw`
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
構成に使った区間で覆うと費用の極限が測度の上界になる。逆向きには任意の短い区間の質量を同じゲージで抑え、被覆全体に足す。定数倍の同値から定数一へ進むには、局所評価の係数を $1+o(1)$ に保つ必要がある。
Level intervals give an upper bound by their limiting cost. For the reverse direction control the mass of an arbitrary short interval with the same gauge and sum over a cover. Keeping the local coefficient at $1+o(1)$ is what turns comparison up to constants into equality.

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
二進殻で二因子の二乗平均と残り一因子の一様減衰を組み合わせる。$\epsilon<\alpha$ を選ぶと殻ごとの上界は幾何級数になる。三重畳み込みの連続密度は全質量が正だからどこかで正であり、コンパクトな切片の三重和に開区間が残る。
On each dyadic shell combine the mean-square estimate for two factors with uniform decay of the third. Choose $\epsilon<\alpha$ so the shell bounds are summable. The continuous density of the triple convolution has positive total mass, so it is positive on an interval in the sum of a compact section.
=\int_{U\le|\xi|\le2U}|\widehat\nu(\xi)|^3\,d\xi\ll U^{\epsilon-\alpha}
`,{
  "1":["$R(3L)=3L\\,R(L)$ を満たす補正で親子間の質量のずれは可算和可能になり、各初期円筒に正かつ有限な極限質量が得られる。","The correction $R(3L)=3L\\,R(L)$ makes parent–child mass errors summable, giving each initial cylinder positive finite limiting mass.",[["gauge_triple","https://github.com/ixixi/mills-hausdorff-fourier/blob/3f1c8effe4a0aa8ba46662ff34b9464c5a6c947b/MillsMeasure/Gauge.lean#L35"],["sum_child_weight","https://github.com/ixixi/mills-hausdorff-fourier/blob/3f1c8effe4a0aa8ba46662ff34b9464c5a6c947b/MillsMeasure/Branching.lean#L115"],["tree_limit","https://github.com/ixixi/mills-hausdorff-fourier/blob/3f1c8effe4a0aa8ba46662ff34b9464c5a6c947b/MillsMeasure/TreeMeasure.lean#L116"]]],
  "2":["小区間の質量はゲージの $1+o(1)$ 倍以下であり、極限測度は集合に制限した Hausdorff 測度に一致する。","Small intervals carry at most $1+o(1)$ times their gauge, so the limiting measure equals the restricted Hausdorff measure.",[["sharp","https://github.com/ixixi/mills-hausdorff-fourier/blob/3f1c8effe4a0aa8ba46662ff34b9464c5a6c947b/MillsMeasure/Sharp.lean#L136"],["exact_gauge","https://github.com/ixixi/mills-hausdorff-fourier/blob/3f1c8effe4a0aa8ba46662ff34b9464c5a6c947b/MillsMeasure/MainResults.lean#L17"]]],
  "5":["中間周波数帯では双線形和の長い変数を分割すると、素数重み付き指数和で $1/36$ の冪節約が任意の微小損失を除いて得られる。","In the middle frequency band, partitioning the long variable gives a power saving of $1/36$ up to arbitrarily small losses in the prime-weighted exponential sum.",[["typeII","https://github.com/ixixi/mills-hausdorff-fourier/blob/3f1c8effe4a0aa8ba46662ff34b9464c5a6c947b/MillsMeasure/BlockSaving.lean#L63"],["proposition_4_1","https://github.com/ixixi/mills-hausdorff-fourier/blob/3f1c8effe4a0aa8ba46662ff34b9464c5a6c947b/MillsMeasure/Proposition.lean#L86"]]],
  "3":["低・中・高周波の段差分を足すと、各切片のフーリエ変換は任意の $0<\\alpha<1/37$ で $O(|\\xi|^{-\\alpha})$ となる。","Summing stage differences across the three frequency ranges gives decay $O(|\\xi|^{-\\alpha})$ on each section for every $0<\\alpha<1/37$.",[["section_cube","https://github.com/ixixi/mills-hausdorff-fourier/blob/3f1c8effe4a0aa8ba46662ff34b9464c5a6c947b/MillsMeasure/Fourier.lean#L115"],["fourier_decay","https://github.com/ixixi/mills-hausdorff-fourier/blob/3f1c8effe4a0aa8ba46662ff34b9464c5a6c947b/MillsMeasure/MainResults.lean#L43"]]],
  "6":["区間質量の評価から、周波数 $-U$ から $U$ までのフーリエ変換の二乗積分は任意の $\\epsilon>0$ で $O_\\epsilon(U^\\epsilon)$ になる。","The interval mass estimate bounds the squared Fourier integral over $[-U,U]$ by $O_\\epsilon(U^\\epsilon)$ for every $\\epsilon>0$.",[["fourier_average","https://github.com/ixixi/mills-hausdorff-fourier/blob/3f1c8effe4a0aa8ba46662ff34b9464c5a6c947b/MillsMeasure/FourierAverage.lean#L121"]]],
  "4":["フーリエ変換の三乗は可積分で、三重畳み込みが非零の連続密度を持つため、三重和集合は開区間を含む。","The Fourier transform has integrable cube, so the triple convolution has a nonzero continuous density and the triple sumset contains an open interval.",[["Decay.integrable_cube","https://github.com/ixixi/mills-hausdorff-fourier/blob/3f1c8effe4a0aa8ba46662ff34b9464c5a6c947b/MillsMeasure/FourierAverage.lean#L164"],["interval_of_integrable_transform","https://github.com/ixixi/mills-hausdorff-fourier/blob/3f1c8effe4a0aa8ba46662ff34b9464c5a6c947b/MillsMeasure/Inversion.lean#L58"],["sumset_interval","https://github.com/ixixi/mills-hausdorff-fourier/blob/3f1c8effe4a0aa8ba46662ff34b9464c5a6c947b/MillsMeasure/MainResults.lean#L60"]]]
});
Proofs.highlight('fourier',[
  ["2","正確なゲージ測度","An exact measure normalization","全体または空でないどの初期区間でも、各段の区間のゲージ費用の総和は、その集合の正で有限なハウスドルフ測度そのものに収束します。","On the whole set and on every nonempty section, the total gauge cost of the level intervals converges to the positive finite Hausdorff measure of that section, with normalization constant one."],
  ["3","測度自身のフーリエ減衰","Decay of the Hausdorff measure itself","各切片への制限測度 $\\nu$ について、任意の $0<\\alpha<1/37$ で次の評価が成立します。","For the restricted gauge measure $\\nu$ on each nonempty section the following holds at every $0<\\alpha<1/37$.","|\\widehat\\nu(\\xi)|=O_\\alpha(|\\xi|^{-\\alpha})"]
]);

Proofs.add('transfer','1a84b407495faa1998f6b15f9d2b9d38f2779ce8',{"transfer": "paper/main.tex"},String.raw`
合同式で零になる座標は最初の床だけである。他の床の誤差をすべて固定したまま、この座標を零に特殊化してよいことを、動く係数の関係式まで含めて示す。
The first floor is the coordinate to set to zero. To justify this specialization with moving coefficients, one must preserve all the rounding errors, including those hidden in relations among the coefficients.

1 59 誤差を固定する座標変換 / Coordinates that fix the errors
$Y_j=\lfloor X^{w_j}\rfloor$, $E_j=Y_j-X^{w_j}$, $P=Y_0$ とする。$w_0=1$ なので $X=Y_0-E_0$、他の $Y_j$ も $Y_0,E$ の整係数多項式である。$Y_0$ を零にすると
Write $Y_j=\lfloor X^{w_j}\rfloor$, $E_j=Y_j-X^{w_j}$, $P=Y_0$. Since $w_0=1$, $X=Y_0-E_0$ and all the other $Y_j$ are integral polynomials in $Y_0,E$. Setting $Y_0$ to zero gives
=(X,Y_0,Y_j)\longmapsto(\theta,0,E_j+\theta^{w_j}),\qquad\theta=X-P.
二点での値の差は $\mathbb Z[1/b]$ で $P$ の倍数になる。これで等式から合同式への向きは常に従う。
The difference of evaluations is a multiple of $P$ in $\mathbb Z[1/b]$. This proves the implication from equality to congruence without a height bound.
$\theta=X-P$ と $\theta_i=X^i-\lfloor X^i\rfloor$ を固定する。$P=0$ と置くと、$X$ は $\theta$ に、各床は $\theta^i-\theta_i$ に移る。この補正を同時に行って初めて変換前後の差が $P$ の倍数になる。
Hold $\theta=X-P$ and $\theta_i=X^i-\lfloor X^i\rfloor$ fixed. Setting $P=0$ replaces $X$ by $\theta$ and each floor by $\theta^i-\theta_i$. Applying these changes together makes the difference from the original expression a multiple of $P$.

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
具体例で小さい係数の合同式を仮定すれば、補正後の等式が有理数上で成り立つ。ここで分母の素数における評価を比較する。最高次数の差に残る分母の増大を、三次の項と高さ制限内の係数では補えない。
A small-coefficient congruence in the example forces the corrected equation over the rationals. Compare valuations at the denominator primes. The growth of the residual denominator at degree nine cannot be matched by the cubic term with coefficients inside the height budget.
`,{
  "1":["誤差を固定して $Y_0=0$ に移しても値は $P$ を法として変わらず、移した先での等式は元の合同式を含意する。","Setting $Y_0=0$ at fixed errors preserves the value modulo $P$, so equality after the shift implies the original congruence.",[["local_shift_difference","https://github.com/ixixi/rational-power-floor-rigidity/blob/1a84b407495faa1998f6b15f9d2b9d38f2779ce8/FloorRigidity/Evaluation.lean#L73"],["equality_to_congruence","https://github.com/ixixi/rational-power-floor-rigidity/blob/1a84b407495faa1998f6b15f9d2b9d38f2779ce8/FloorRigidity/Evaluation.lean#L135"]]],
  "2":["固定した非零多項式の評価はやがて非零になり、各固定素数で床 $P$ の付値は $o(m)$ になる。","Every fixed nonzero polynomial eventually evaluates nontrivially, and the valuation of the floor $P$ at each fixed prime is $o(m)$.",[["eventual_nonvanishing","https://github.com/ixixi/rational-power-floor-rigidity/blob/1a84b407495faa1998f6b15f9d2b9d38f2779ce8/FloorRigidity/GeneralEvaluation.lean#L132"],["valuation_tendsto","https://github.com/ixixi/rational-power-floor-rigidity/blob/1a84b407495faa1998f6b15f9d2b9d38f2779ce8/FloorRigidity/GeneralEvaluation.lean#L173"],["separation","https://github.com/ixixi/rational-power-floor-rigidity/blob/1a84b407495faa1998f6b15f9d2b9d38f2779ce8/FloorRigidity/GenericSubsequence.lean#L205"]]],
  "3":["係数の高さ制約のもとで、従属する係数列は誤差だけに依存する分母を払えば独立な部分列で表せる。","Under the coefficient height bound, dependent sequences reduce to an independent subfamily after clearing denominators involving only the errors.",[["relationWeightEstimate","https://github.com/ixixi/rational-power-floor-rigidity/blob/1a84b407495faa1998f6b15f9d2b9d38f2779ce8/FloorRigidity/RelationsEstimate.lean#L181"],["Base.coefficientReduction","https://github.com/ixixi/rational-power-floor-rigidity/blob/1a84b407495faa1998f6b15f9d2b9d38f2779ce8/FloorRigidity/RelationsEstimate.lean#L224"]]],
  "5":["$Y_0$ で割れない成分があれば、合同式から得た行を加えても既存の $Y_0$ 倍の行と一次独立になる。","If some component is not divisible by $Y_0$, the new congruence rows are independent of the rows carrying a formal $Y_0$ factor.",[["row_injective","https://github.com/ixixi/rational-power-floor-rigidity/blob/1a84b407495faa1998f6b15f9d2b9d38f2779ce8/FloorRigidity/IndependentWindow.lean#L100"],["raw_independent","https://github.com/ixixi/rational-power-floor-rigidity/blob/1a84b407495faa1998f6b15f9d2b9d38f2779ce8/FloorRigidity/IndependentWindow.lean#L169"]]],
  "6":["$Y_0$ を含まない次数窓での $X$ の指数和は一段小さい窓の単項式数に等しく、有限素点での利得を与える。","Summing the $X$ exponents in the $Y_0$-free window counts the monomials one degree lower and yields the finite-place gain.",[["count_le","https://github.com/ixixi/rational-power-floor-rigidity/blob/1a84b407495faa1998f6b15f9d2b9d38f2779ce8/FloorRigidity/IndependentWindow.lean#L40"],["second_sum","https://github.com/ixixi/rational-power-floor-rigidity/blob/1a84b407495faa1998f6b15f9d2b9d38f2779ce8/FloorRigidity/IndependentLocal.lean#L135"]]],
  "4":["係数が独立なら、共通の約数による利得が高さの費用を上回るため、すべての成分が形式的に $Y_0$ で割り切れる。","For independent coefficients the common-divisor gain exceeds the height cost, forcing each polynomial component to be divisible by $Y_0$.",[["contradiction_of_nondvd","https://github.com/ixixi/rational-power-floor-rigidity/blob/1a84b407495faa1998f6b15f9d2b9d38f2779ce8/FloorRigidity/Independent.lean#L72"],["independentExclusion","https://github.com/ixixi/rational-power-floor-rigidity/blob/1a84b407495faa1998f6b15f9d2b9d38f2779ce8/FloorRigidity/Independent.lean#L105"]]],
  "7":["係数の積高さが $P^{1-\\epsilon}$ 以下なら、十分大きな $m$ で元の合同式と誤差を固定した特殊値の消滅は同値になる。","For product height at most $P^{1-\\epsilon}$ and sufficiently large $m$, the congruence is equivalent to exact vanishing after specialization at fixed errors.",[["transfers_of_inputs","https://github.com/ixixi/rational-power-floor-rigidity/blob/1a84b407495faa1998f6b15f9d2b9d38f2779ce8/FloorRigidity/Reduction.lean#L84"],["transfer","https://github.com/ixixi/rational-power-floor-rigidity/blob/1a84b407495faa1998f6b15f9d2b9d38f2779ce8/FloorRigidity.lean#L83"]]]
});
Proofs.highlight('transfer',[
  ["7","二つの係数を同時に小さくできない合同式","A two-coefficient obstruction","$P=\\lfloor X\\rfloor$ とします。任意の固定した $\\epsilon>0$ と十分大きな $m$ に対し、$\\lfloor X^9\\rfloor\\equiv d\\lfloor X^3\\rfloor+c\\pmod P$ を満たす全ての整数 $c,d$ に次の下界があります。","Put $P=\\lfloor X\\rfloor$. For any fixed $\\epsilon>0$ and all sufficiently large $m$, every integer pair $c,d$ satisfying $\\lfloor X^9\\rfloor\\equiv d\\lfloor X^3\\rfloor+c\\pmod P$ obeys","\\max(1,|c|)\\max(1,|d|)>P^{1-\\epsilon}"]
]);

Proofs.add('products','27bcab63f34a17fae5d8efd1058a655d5d7ebae1',{"products": "paper/main.tex"},String.raw`
有限段での係数領域の境界は有理格子の点数で予測できる。内側で極端に小さい値まで排除するために、同じ小行列式の次数と消滅次数を算術と微分の両側から評価する。
Rational grid counts predict the finite coefficient region. Excluding even exceptionally small values inside it requires arithmetic and differential estimates on the degrees and vanishing orders of the same minors.

1 139 指数の部分集合ごとに生じる境界 / A boundary for each subset of exponents
$\theta_j=p/N_j^2,\ N_j^2\asymp p$ とする。$J$ 上で最小冪をくくると値は刻み $N_j^{-2d_J}$ の格子に乗る。$d_J$ は指数の幅である。箱内の値が占める区間長は最大の辺の長さの定数倍以下であるため、衝突を防ぐための境界は
Write $\theta_j=p/N_j^2$ with $N_j^2\asymp p$. Factor out the lowest power on $J$. Values lie on a grid of mesh $N_j^{-2d_J}$, where $d_J$ is the exponent spread. Their interval has length at most a constant times the largest side. Counting possible collisions gives the boundary
=\sum_{i\in J}\mu_i-\max_{i\in J}\mu_i=d_J.
これを超えれば鳩の巣原理で完全な関係が生じ、等号でも定数倍の拡大で足りる。
Beyond it the pigeonhole principle gives an exact relation. At equality a constant enlargement suffices.
指数差が最小の二項を $e_\ell-e_i=k$ とする。床の場合 $P_{j+1}\ge P_j^3$ から $N_j^2\le P_j$ が帰納的に従う。このため共通上限 $P_j^k$ では箱を定数倍に拡大することすら不要である。
Choose two closest exponents $e_\ell-e_i=k$. For floors the inequality $P_{j+1}\ge P_j^3$ gives $N_j^2\le P_j$ by induction. The common bound $P_j^k$ thus admits an exact relation with no constant enlargement.
=N_j^{2k}\theta_j^{e_\ell}-P_j^k\theta_j^{e_i}=0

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
固定次数では指数部分集合が有限個なので、全ての厳密不等式の余裕を同時に正に取れる。これを有限段階の損失と極限への置換誤差に分配する。各係数単独の評価では、部分集合に台をもつ関係が残ってしまう。
At fixed degree there are only finitely many exponent subsets, so all strict inequalities retain a common positive margin. Allocate it to the finite-stage loss and the cost of replacing the finite value by its limit. Individual coefficient bounds alone would miss relations supported on a subset.
`,{
  "1":["ある指数部分集合で最大項を除く係数指数の和が指数幅に達すると、定数倍の箱に非自明な零関係が現れる。","If the sum of the coefficient exponents except the largest reaches the exponent span on some subset, a constant dilation of the box contains an exact nontrivial relation.",[["box_converse","https://github.com/ixixi/floor-product-approximation/blob/27bcab63f34a17fae5d8efd1058a655d5d7ebae1/FloorProduct/Converse.lean#L175"],["relation_of_not_region","https://github.com/ixixi/floor-product-approximation/blob/27bcab63f34a17fae5d8efd1058a655d5d7ebae1/FloorProduct/Converse.lean#L212"],["Rank.subsequence_block_bound","https://github.com/ixixi/floor-product-approximation/blob/27bcab63f34a17fae5d8efd1058a655d5d7ebae1/adelic/Subsequence.lean#L173"]]],
  "2":["反例列から、有理関数体上の非零部分空間で重み付き消滅次数が次数費用以上となるものが得られる。","A counterexample sequence produces a nonzero rational-function subspace whose weighted vanishing order covers its degree cost.",[["RankEstimates.nonneg","https://github.com/ixixi/floor-product-approximation/blob/27bcab63f34a17fae5d8efd1058a655d5d7ebae1/adelic/Filtrations.lean#L103"],["rank_estimates","https://github.com/ixixi/floor-product-approximation/blob/27bcab63f34a17fae5d8efd1058a655d5d7ebae1/adelic/RankComparison.lean#L143"]]],
  "3":["補正 Euler 微分で不変な空間は定数行列に帰着し、不変でない空間は次元が同じ幅だけ減る枝と増える枝に分かれる。","Corrected Euler differentiation reduces invariant spaces to constant matrices and splits each noninvariant space into two spaces with equal and opposite dimension changes.",[["rank_step","https://github.com/ixixi/floor-product-approximation/blob/27bcab63f34a17fae5d8efd1058a655d5d7ebae1/FloorProduct/Comparison.lean#L103"],["invariant_of_constant","https://github.com/ixixi/floor-product-approximation/blob/27bcab63f34a17fae5d8efd1058a655d5d7ebae1/FloorProduct/Exterior.lean#L141"]]],
  "5":["先行変数の二重因子を取り出すと、次元差 $\\ell$ の分岐における微分の損失は $\\ell q$ から $\\ell$ に下がる。","Extracting double factors in the earlier variables reduces the differentiation loss at a split of size $\\ell$ from $\\ell q$ to $\\ell$.",[["corrected_double","https://github.com/ixixi/floor-product-approximation/blob/27bcab63f34a17fae5d8efd1058a655d5d7ebae1/adelic/Earlier.lean#L112"],["differential_of_exterior","https://github.com/ixixi/floor-product-approximation/blob/27bcab63f34a17fae5d8efd1058a655d5d7ebae1/FloorProduct/Exterior.lean#L79"]]],
  "6":["枝ごとの損失を次元の二次式で相殺すると、任意の $r$ 次元部分空間で余剰は $r(h-r)/2$ 以下になる。","A quadratic penalty offsets the loss at each split and bounds the surplus on every $r$-dimensional subspace by $r(h-r)/2$.",[["rank_bound","https://github.com/ixixi/floor-product-approximation/blob/27bcab63f34a17fae5d8efd1058a655d5d7ebae1/FloorProduct/RankBound.lean#L60"],["profile_bound","https://github.com/ixixi/floor-product-approximation/blob/27bcab63f34a17fae5d8efd1058a655d5d7ebae1/adelic/ProfileBound.lean#L17"]]],
  "4":["非整数の有理底では有限段の厳密な余裕が極限まで残り、すべての $d\\ge1$ で $w_d(\\Theta)=d$ となる。","For a nonintegral rational base, the strict finite-stage margin survives passage to the limit, giving $w_d(\\Theta)=d$ for every $d\\ge1$.",[["limit_of_box_estimates","https://github.com/ixixi/floor-product-approximation/blob/27bcab63f34a17fae5d8efd1058a655d5d7ebae1/FloorProduct/Applications.lean#L173"],["floor_limit_estimates","https://github.com/ixixi/floor-product-approximation/blob/27bcab63f34a17fae5d8efd1058a655d5d7ebae1/adelic/Paper.lean#L92"]]]
});
Proofs.highlight('products',[
  ["1","有限段階の係数領域","The sharp region at finite stages","相異なる整数 $e_i$ と非負の $\\mu_i$ を固定し、$|x_i|\\le P_j^{\\mu_i}$ とします。十分先で非自明な整数関係 $\\sum_i x_i\\theta_j^{e_i}=0$ が存在しない領域の相対内部は、全ての $|J|\\ge2$ での次の条件です。","For distinct integers $e_i$ and nonnegative $\\mu_i$ take $|x_i|\\le P_j^{\\mu_i}$. The relative interior of the region eventually excluding every nontrivial relation $\\sum_i x_i\\theta_j^{e_i}=0$ is given by the following inequalities for every $|J|\\ge2$.","\\sum_{i\\in J}\\mu_i-\\max_{i\\in J}\\mu_i<\\max_{i\\in J}e_i-\\min_{i\\in J}e_i"]
]);

Proofs.add('returns','fafaf631cc34c399ec341690e02841b9d1de4a55',{"returns": "paper/main.tex"},String.raw`
許容誤差を狭めると、末尾で零に丸められていた座標が、正の整数を同時近似すべき座標に変わる。この一座標の増加が極限区間の長さ一に対応する。
As the tolerance tightens, a coordinate previously rounded to zero must acquire a positive nearest integer. The cost of this one extra coordinate accounts for the unit length of the limit interval.

1 185 整除性が決める初期区間 / An initial segment forced by divisibility
$x=a/b$ を既約とし、$c=g-1$, $M=g^j$, $H=M\log a$, $\sigma=\log x/\log a$ と置く。$cH/g<t\le cH$ とする。前段で $a^{M/g}\mid q$ なら今回の座標の分母は $a^{cM/g}$ の約数なので、許容誤差内にあるには整数でなければならない。帰納的に $q=a^Mn$ を得る。
Write $x=a/b$ in lowest terms and set $c=g-1$, $M=g^j$, $H=M\log a$, $\sigma=\log x/\log a$. Work on $cH/g<t\le cH$. Given $a^{M/g}\mid q$, the current denominator divides $a^{cM/g}$. A nonzero distance cannot meet the tolerance. Induction gives $q=a^Mn$.
$q(b/a)^{g^i}$ の小数部分は分母 $a^{g^i}$ の格子上にある。許容幅が格子間隔より狭ければ近い整数との差は厳密に零になる。初期区間にある分母は整除関係で並ぶので、最後の一つが全ての整除条件を代表する。
The fractional part of $q(b/a)^{g^i}$ lies on the grid of denominator $a^{g^i}$. A tolerance smaller than its spacing forces exact integrality. These denominators form a divisibility chain, so the last one in the initial segment captures all earlier conditions.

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
跳躍点での等号は末尾を零に丸めてよい側に入る。精度をわずかに厳しくすると、次の一座標にも正の最近整数が必要になり、対数費用が $t$ だけ増える。これを $t$ で割ることが跳躍幅一の由来である。
At equality the tail may still round to zero. Tightening the tolerance just beyond that boundary forces a positive nearest integer in one more coordinate, costing another $t$ in the logarithm. Division by $t$ gives the unit jump.

6:4 400 二つの枝が長さ一の区間を埋める / The two branches fill an interval of length one
左側の枝の端は $L+1/v_*$ と $L+g/c$。右側の枝の端は $L+1+1/c$ と $L+1+1/v_*$ である。$c=g-1$ だから中央の二値は一致し、両端の差はちょうど一になる。
The left branch ranges between $L+1/v_*$ and $L+g/c$. The right branch has endpoints $L+1+1/c$ and $L+1+1/v_*$. Since $c=g-1$, the two inner endpoints coincide. The outer endpoints differ by exactly one.
跳躍点そのものでは上界は少ない側の座標数で足り、厳しくした精度では下界が多い側に移る。この片側の違いが閉区間の両端を与える。
At the jump the upper bound still uses the smaller coordinate count. Tightening precision moves the lower bound to the larger count. The two one-sided values give the endpoints of the closed interval.
`,{
  "1":["$cH/g<t\\le cH$ では最初の座標群が整数になるため、許容される分母 $q$ は $a^M$ の倍数になる。","In the band $cH/g<t\\le cH$, the first coordinates must be exact integers, forcing $a^M$ to divide the denominator $q$.",[["exact_prefix","https://github.com/ixixi/lacunary-simultaneous-approximation/blob/fafaf631cc34c399ec341690e02841b9d1de4a55/LacunaryReturn/Divisor.lean#L34"],["forcedDivisor","https://github.com/ixixi/lacunary-simultaneous-approximation/blob/fafaf631cc34c399ec341690e02841b9d1de4a55/LacunaryReturn/Divisor.lean#L62"]]],
  "2":["続く $r$ 座標の同時近似には倍率 $e^{rt}$ 以下で足り、次の座標が零に丸まれば以後もすべて零に丸まる。","A multiplier at most $e^{rt}$ suffices for the next $r$ coordinates. Once the following term rounds to zero, the entire tail does too.",[["simultaneous_exp_exact","https://github.com/ixixi/lacunary-simultaneous-approximation/blob/fafaf631cc34c399ec341690e02841b9d1de4a55/LacunaryReturn/Upper.lean#L114"],["upperBound","https://github.com/ixixi/lacunary-simultaneous-approximation/blob/fafaf631cc34c399ec341690e02841b9d1de4a55/LacunaryReturn/Main.lean#L78"]]],
  "3":["続く $r$ 座標の最近整数がすべて正なら、$\\log q$ は少なくとも $H+rt-o(H)$ である。","If the next $r$ nearest integers are positive, then $\\log q$ is at least $H+rt-o(H)$.",[["finiteEstimate","https://github.com/ixixi/lacunary-simultaneous-approximation/blob/fafaf631cc34c399ec341690e02841b9d1de4a55/LacunaryReturn/Subspace.lean#L14"],["prefixNearest","https://github.com/ixixi/lacunary-simultaneous-approximation/blob/fafaf631cc34c399ec341690e02841b9d1de4a55/LacunaryReturn/Main.lean#L58"]]],
  "5":["精度をわずかに厳しくすると、末尾の大きさの条件が成立する前に最近整数が零になることはない。","With a slight tightening of the tolerance, the first zero nearest integer cannot precede the tail threshold.",[["lowerBound","https://github.com/ixixi/lacunary-simultaneous-approximation/blob/fafaf631cc34c399ec341690e02841b9d1de4a55/LacunaryReturn/Main.lean#L87"],["eventually_lower","https://github.com/ixixi/lacunary-simultaneous-approximation/blob/fafaf631cc34c399ec341690e02841b9d1de4a55/LacunaryReturn/Limits.lean#L68"]]],
  "4":["位相 $v$ を固定した極限は $v\\le v_*$ で $1/v+L$、$v>v_*$ で $1/v+L+1$ になる。","The fixed-phase limit is $1/v+L$ for $v\\le v_*$ and $1/v+L+1$ for $v>v_*$.",[["fixedPhase","https://github.com/ixixi/lacunary-simultaneous-approximation/blob/fafaf631cc34c399ec341690e02841b9d1de4a55/LacunaryReturn/Phase.lean#L71"],["phaseJump","https://github.com/ixixi/lacunary-simultaneous-approximation/blob/fafaf631cc34c399ec341690e02841b9d1de4a55/LacunaryReturn/Endpoint.lean#L108"]]],
  "6":["正規化した対数回帰時間の集積点は、跳躍の両側の極限を端点とする長さ一の閉区間をなす。","The accumulation points of the normalized log return time form a closed interval of length one bounded by the two one-sided limits at the jump.",[["clusterInterval","https://github.com/ixixi/lacunary-simultaneous-approximation/blob/fafaf631cc34c399ec341690e02841b9d1de4a55/LacunaryReturn/Cluster.lean#L53"],["unitGap","https://github.com/ixixi/lacunary-simultaneous-approximation/blob/fafaf631cc34c399ec341690e02841b9d1de4a55/LacunaryReturn/Limits.lean#L110"]]]
});
Proofs.highlight('returns',[
  ["4","精度の位相ごとに決まる極限","A limit at every fixed phase","既約な $x=a/b>1$ と整数 $g\\ge2$ に対し $t=vg^j\\log a$ とします。固定した $v>0$ で $\\log R(t)/t$ は収束します。極限は $\\log v$ に関して周期 $\\log g$ をもち、一周期に一度だけ1跳びます。跳躍点では小さい側の値を取ります。","For reduced $x=a/b>1$ and integer $g\\ge2$, set $t=vg^j\\log a$. For fixed $v>0$ the limit of $\\log R(t)/t$ exists. As a function of $\\log v$ it has period $\\log g$, one jump of size one per period and the smaller value at the jump."]
]);

Proofs.add('series','532eb6c6c7c4da63f73bb9ef80d78ceb6eda8c5d',{"series": "paper/reciprocal-floor-series.tex"},String.raw`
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
近似の一方だけなら、調べる分数がその近似自身と一致する可能性がある。二本を同時に使えば、行列式が非零なので同じ非零整数対 $(p,q)$ が両方を零にすることはない。次数の一段のずれで両方の量を同時に一未満に抑える。
With a single approximant the candidate fraction might coincide with that approximant itself. A nonzero determinant prevents the same nonzero integer pair $(p,q)$ from annihilating both rows. The one-degree offset makes it possible to bound both integers strictly below one in magnitude.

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
無限回出現する係数が真部分空間に入ると、これを消す有理線形形式は有限個の項だけを残し、和に有理アフィン関係を与える。逆向きでは有限窓へ関係を移した後、繰り返し現れる各方向での変化を消し、全空間を張ることを使う。
If recurrent coefficients lie in a proper subspace, a rational functional annihilating them leaves only finitely many terms and gives an affine rational relation. In reverse, transfer a relation to finite windows and eliminate variation along each recurring direction. The spanning assumption then covers the whole space.
`,{
  "1":["台が無限なら級数は無理数で、無理数度は次の重みと既出重みの総和の比の上極限 $G$ 以上である。","With infinite support the sum is irrational and its exponent is at least $G$, the limsup of the next weight divided by the total weight so far.",[["growth_le_exponent","https://github.com/ixixi/reciprocal-floor-series/blob/532eb6c6c7c4da63f73bb9ef80d78ceb6eda8c5d/ReciprocalFloorSeries/Lower.lean#L295"],["irrational_series","https://github.com/ixixi/reciprocal-floor-series/blob/532eb6c6c7c4da63f73bb9ef80d78ceb6eda8c5d/ReciprocalFloorSeries/Lower.lean#L312"]]],
  "6":["高さ指数 $c$ の $s$ 列の関係を一行が生成するとき、その二つの次数の重み付き和は $(s-1)c$ 以下である。","If a single primitive row generates the relations among $s$ sequences of height exponent $c$, its two weighted degrees sum to at most $(s-1)c$.",[["degree_bound","https://github.com/ixixi/reciprocal-floor-series/blob/532eb6c6c7c4da63f73bb9ef80d78ceb6eda8c5d/adelic/FloorAdelic/Degree.lean#L205"],["primitive_degree_bound","https://github.com/ixixi/reciprocal-floor-series/blob/532eb6c6c7c4da63f73bb9ef80d78ceb6eda8c5d/adelic/FloorAdelic/Degree.lean#L235"]]],
  "7":["三乗代入後に新しい極の剰余を消しても、二本の近似行の独立性は保たれる。","After cubic substitution, canceling the residue at the new pole preserves independence of the two approximating rows.",[["divide_pair","https://github.com/ixixi/reciprocal-floor-series/blob/532eb6c6c7c4da63f73bb9ef80d78ceb6eda8c5d/adelic/FloorAdelic/Approximation.lean#L183"],["Step.middle_error","https://github.com/ixixi/reciprocal-floor-series/blob/532eb6c6c7c4da63f73bb9ef80d78ceb6eda8c5d/adelic/FloorAdelic/Steps.lean#L95"]]],
  "2":["許される符号付き三進和 $B$ ごとに、分母次数が $B$ と $B-1$ 以下で行列式が非零定数の近似対が存在する。","Each admissible signed ternary sum $B$ admits a pair with denominator degrees at most $B$ and $B-1$ and nonzero constant determinant.",[["advance","https://github.com/ixixi/reciprocal-floor-series/blob/532eb6c6c7c4da63f73bb9ef80d78ceb6eda8c5d/adelic/FloorAdelic/Steps.lean#L157"],["cert_det","https://github.com/ixixi/reciprocal-floor-series/blob/532eb6c6c7c4da63f73bb9ef80d78ceb6eda8c5d/adelic/FloorAdelic/Block.lean#L133"]]],
  "3":["十分大きい $x$ で窓の値を $R$ とすると、$1\\le q\\le x^{B-1}$ なら $|qR-p|\\ge x^{-B-1}$ となる。","For a sufficiently large scale $x$ and window value $R$, every $1\\le q\\le x^{B-1}$ satisfies $|qR-p|\\ge x^{-B-1}$.",[["pair_exclusion","https://github.com/ixixi/reciprocal-floor-series/blob/532eb6c6c7c4da63f73bb9ef80d78ceb6eda8c5d/adelic/FloorAdelic/Pair.lean#L221"],["integral_exclusion","https://github.com/ixixi/reciprocal-floor-series/blob/532eb6c6c7c4da63f73bb9ef80d78ceb6eda8c5d/adelic/FloorAdelic/Block.lean#L166"]]],
  "4":["非整数の有理数を底に取ると、どの大分母も有限窓の分離評価で扱え、無理数度はちょうど $G$ になる。","For a nonintegral rational base, finite windows cover every sufficiently large denominator, so the irrationality exponent equals $G$.",[["upper_integral","https://github.com/ixixi/reciprocal-floor-series/blob/532eb6c6c7c4da63f73bb9ef80d78ceb6eda8c5d/ReciprocalFloorSeries/Upper.lean#L107"],["exponent_eq","https://github.com/ixixi/reciprocal-floor-series/blob/532eb6c6c7c4da63f73bb9ef80d78ceb6eda8c5d/adelic/FloorAdelic/Separation.lean#L161"]]],
  "8":["後続の床変数を最高次から順に除くと、短い多項式関係から有理定数の関係を取り出せる。","Eliminating later floor variables by descending degree reduces a short polynomial relation to one with rational constant coefficients.",[["peel","https://github.com/ixixi/reciprocal-floor-series/blob/532eb6c6c7c4da63f73bb9ef80d78ceb6eda8c5d/adelic/FloorAdelic/Peel.lean#L134"],["descend_relation","https://github.com/ixixi/reciprocal-floor-series/blob/532eb6c6c7c4da63f73bb9ef80d78ceb6eda8c5d/adelic/FloorAdelic/Descent.lean#L101"],["cut_independence","https://github.com/ixixi/reciprocal-floor-series/blob/532eb6c6c7c4da63f73bb9ef80d78ceb6eda8c5d/adelic/FloorAdelic/CutSelection.lean#L118"]]],
  "9":["次数 $D$ に必要十分な先読みは、$3^{L+1}$ が一成分で $D$、二成分以上で $D+\\lfloor D/3\\rfloor$ を超えることである。","Delay $L$ suffices exactly when $3^{L+1}$ exceeds $D$ in one coordinate or $D+\\lfloor D/3\\rfloor$ in two or more.",[["optimal_delay","https://github.com/ixixi/reciprocal-floor-series/blob/532eb6c6c7c4da63f73bb9ef80d78ceb6eda8c5d/adelic/FloorAdelic/OptimalDelay.lean#L13"],["delay_lower","https://github.com/ixixi/reciprocal-floor-series/blob/532eb6c6c7c4da63f73bb9ef80d78ceb6eda8c5d/adelic/FloorAdelic/DelayLower.lean#L182"]]],
  "5":["非整数有理底の級数族が代数的独立であることと、無限回現れる係数ベクトルが全空間を張ることは同値である。","For a nonintegral rational base, the series are algebraically independent exactly when the recurring coefficient vectors span the ambient space.",[["algebraic_independence","https://github.com/ixixi/reciprocal-floor-series/blob/532eb6c6c7c4da63f73bb9ef80d78ceb6eda8c5d/adelic/FloorAdelic/Prefix.lean#L130"],["algebraic_independence_iff","https://github.com/ixixi/reciprocal-floor-series/blob/532eb6c6c7c4da63f73bb9ef80d78ceb6eda8c5d/adelic/FloorAdelic/Criterion.lean#L65"]]]
});
Proofs.highlight('series',[
  ["5","複数の級数の代数的独立性","Algebraic independence of several series","$A>1$ は整数も含む有理数とします。有限個の有理ベクトルから係数を選ぶとき、和の各座標が代数的数体上で代数的に独立である必要十分条件は、無限回出現する係数ベクトルが有理ベクトル空間全体を張ることです。","For any rational $A>1$, including integers, choose coefficients from a finite set of rational vectors. The coordinates of the resulting sum are algebraically independent over $\\overline{\\mathbb Q}$ exactly when the coefficient vectors occurring infinitely often span the ambient rational space."]
]);

Proofs.add('cantor','99adbec34c84cc78b949efddfe41b8de2415a8d8',{"cantor": "paper/main.tex"},String.raw`
全経路に同じ二進列を使う。疎な区間で符号を変えると、有限個の経路の線形結合では消える桁の位置を指定できる。難所は、意図した消去以外による良すぎる有理近似を全経路について同時に排除することにある。
Every path uses the same binary sequence. Sparse sign reversals prescribe which digits cancel in each finite linear combination. The difficulty is to exclude unintended rational approximations simultaneously over all paths.

1 162 接頭語で一成分だけを反転する / Reversing one coordinate by a prefix
空でない有限二進語 $w_t$ を重複なく列挙し、$n_{t+1}=n_t^3$ とする。共通の独立公平な桁 $b_j$ に対し、$w_t$ を接頭語に持つ経路だけで区間 $B_t=(n_t,\lfloor\tau n_t\rfloor]$ の符号を反転する。
Enumerate the nonempty binary words $w_t$ without repetition and put $n_{t+1}=n_t^3$. Start with shared independent fair bits $b_j$. Reverse signs in $B_t=(n_t,\lfloor\tau n_t\rfloor]$ precisely on paths beginning with $w_t$.
=x_\omega=\sum_{j\ge1}s_j(\omega)b_j2^{-j},\qquad s_j(\omega)\in\{-1,1\}.
相異なる有限個の経路を固定すると、十分後の接頭語は高々一つの経路に一致し、各経路を単独で選ぶ機会が無限にある。従って係数和を $S$ とすると各桁の係数はやがて $S$ または $S-2c_i$ に限られる。
For any fixed finite tuple of distinct paths, every late prefix matches at most one path, and each path is singled out infinitely often. With $S=\sum c_i$, the only eventual digit coefficients are $S$ and $S-2c_i$.
異なる有限本の経路を選ぶと、十分深い接頭語は高々一本にしか属さない。反転がなければ共通桁の係数は $S$、一本の符号だけが変われば $S-2c_i$ となる。有理係数の大きさより、どの区間で係数が厳密に零になるかが効く。
For any finite collection of distinct paths a sufficiently deep prefix belongs to at most one of them. The common digit has coefficient $S$ unless a single path reverses its sign, giving $S-2c_i$. The decisive information is which runs have exactly zero coefficient.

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
$bq=Dp$ なら既約分数の分母 $q$ は $2^n$ を割り、この範囲では $q=2^m$ に限られる。分子を含めても候補は $O(2^m)$ 個である。長い消去の場合には $F$ が $N$ に近く、$F\le\tau n$ と $\alpha=\tau$ から $n-m$ も $m$ の正の定数倍以上になる。
If $bq=Dp$, the reduced denominator divides $2^n$, leaving only $q=2^m$ in the range. There are $O(2^m)$ choices including numerators. In the long-gap case $F$ is close to $N$. Since $F\le\tau n$ and $\alpha=\tau$, the difference $n-m$ grows at least linearly in $m$.

4:7,8,9 458 非可算個の経路に共通の上界 / A simultaneous bound over all paths
長い消去の二場合を合わせ、最初の $A$ 桁と $n$ より後の桁をそのまま記録しても、例外割合は
Combining the two long-gap cases and recording the first $A$ bits and all bits after $n$ costs an exceptional proportion of
=O(2^{A+2m-F}+2^{A+m-n}).
短い場合との境を $F+A+\lfloor m/k\rfloor=N$ とし、$\varepsilon k>6+3\tau$ と取れば、どの場合も割合は $O(2^{-\lfloor m/k\rfloor})$。経路名は記録していないので、事象の可算和は分母の尺度と整数データについてだけ取ればよい。従って指数の上界は $\tau$、消去が有限回なら非零の場合だけを使えて $2$ となる。
Put the short-gap boundary at $F+A+\lfloor m/k\rfloor=N$ with $\varepsilon k>6+3\tau$. Every proportion is $O(2^{-\lfloor m/k\rfloor})$. The records omit paths, so only denominator scales and countable data enter the exceptional union. This bounds the exponent by $\tau$, or by $2$ if only finitely many blocks vanish.
非可算個の経路ごとに確率一の事象を交差させることはできない。近似の悪い事象を有限桁の型に先にまとめ、全型にわたる確率の和を抑える。これにより、後から経路を選んでも同じ上界が使える。
One cannot intersect a separate probability-one event for each of uncountably many path choices. Group bad approximations by finite digit patterns first and bound the total probability over the patterns. The upper bound then remains valid for paths chosen afterwards.

10:2,3,4 372 一つの集合で成り立つ三つの値 / Three exponents on one set
相異なる経路の非自明な有理線形結合を取り、零係数を除く。代数的独立性により値は無理数なので、常に下界 $2$ がある。$S=0$ なら無限大、$S\ne0$ で、ある $i$ に対し $2c_i=S$ なら $\tau$、残りでは $2$ と上下界が一致する。
Take any nontrivial rational linear combination of distinct paths and omit zero coefficients. Algebraic independence ensures irrationality, hence the baseline lower bound two. The estimates agree at infinity for $S=0$, at $\tau$ if $S\ne0$ and some $2c_i=S$, and at two otherwise.
経路から実数への写像は連続で、独立性により単射である。コンパクト性から像は Cantor 集合となり、同じ集合の任意の異なる二点で
The map from paths to reals is continuous and injective by independence. Compactness makes its image a Cantor set. For any distinct pair in that same set,
=\mu(x)=\mu(y)=2,\qquad\mu(x+y)=\tau,\qquad\mu(x-y)=\infty.
`,{
  "1":["有限個の異なる経路では、十分後の各区間で高々一経路の符号が反転し、結合係数は $S$ または $S-2c_i$ になる。","For finitely many distinct paths, each late block reverses at most one path, giving combined digit coefficient $S$ or $S-2c_i$.",[["three_runs","https://github.com/ixixi/cantor-irrationality-spectrum/blob/99adbec34c84cc78b949efddfe41b8de2415a8d8/CantorSpectrum/FairSpectrum.lean#L31"],["combined_eq","https://github.com/ixixi/cantor-irrationality-spectrum/blob/99adbec34c84cc78b949efddfe41b8de2415a8d8/CantorSpectrum/Random.lean#L74"]]],
  "5":["各経路で非零の増分が無限回あれば、共通部分を引いた疎な補正は代数的独立になる。","Infinitely many nonzero increments on each path force the sparse corrections after removing the common part to be algebraically independent.",[["corr_step","https://github.com/ixixi/cantor-irrationality-spectrum/blob/99adbec34c84cc78b949efddfe41b8de2415a8d8/CantorSpectrum/Correction.lean#L231"],["corr_independent_all","https://github.com/ixixi/cantor-irrationality-spectrum/blob/99adbec34c84cc78b949efddfe41b8de2415a8d8/CantorSpectrum/Correction.lean#L313"]]],
  "2":["公平な桁列では、共通の二進和を足し戻しても、確率一ですべての有限経路族の代数的独立性が保たれる。","With probability one, adding back the common binary sum preserves algebraic independence simultaneously for every finite set of distinct paths.",[["rare_null","https://github.com/ixixi/cantor-irrationality-spectrum/blob/99adbec34c84cc78b949efddfe41b8de2415a8d8/CantorSpectrum/CommonTranslation.lean#L257"],["ae_independent","https://github.com/ixixi/cantor-irrationality-spectrum/blob/99adbec34c84cc78b949efddfe41b8de2415a8d8/CantorSpectrum/CommonTranslation.lean#L320"]]],
  "3":["非自明な結合で係数和 $S$ が零なら指数は無限大、$S\\ne0$ でも $2c_i=S$ なら指数は少なくとも $\\tau$ になる。","For a nontrivial combination, zero coefficient sum $S$ gives infinite exponent. If $S\\ne0$ and some $2c_i=S$, the exponent is at least $\\tau$.",[["combined_zero","https://github.com/ixixi/cantor-irrationality-spectrum/blob/99adbec34c84cc78b949efddfe41b8de2415a8d8/CantorSpectrum/Random.lean#L86"],["lower","https://github.com/ixixi/cantor-irrationality-spectrum/blob/99adbec34c84cc78b949efddfe41b8de2415a8d8/CantorSpectrum/Random.lean#L98"]]],
  "6":["$S\\ne0$ なら、十分良い近似の候補は係数が三つの区間でそれぞれ一定になる有限桁列の計数に帰着する。","For $S\\ne0$, counting exceptionally good approximations reduces to counting prefixes with three constant-coefficient runs.",[["three_runs","https://github.com/ixixi/cantor-irrationality-spectrum/blob/99adbec34c84cc78b949efddfe41b8de2415a8d8/CantorSpectrum/FairSpectrum.lean#L31"],["prefix_obstruction","https://github.com/ixixi/cantor-irrationality-spectrum/blob/99adbec34c84cc78b949efddfe41b8de2415a8d8/CantorSpectrum/FairSpectrum.lean#L119"]]],
  "7":["中央の係数が非零なら両端の値が桁を決め、短い消去区間なら分数の間隔で候補数を抑えられる。","A nonzero middle coefficient lets the endpoints determine the digits. For a short cancellation, rational spacing bounds the remaining choices.",[["full_count","https://github.com/ixixi/cantor-irrationality-spectrum/blob/99adbec34c84cc78b949efddfe41b8de2415a8d8/CantorSpectrum/PrefixCount.lean#L55"],["short_count","https://github.com/ixixi/cantor-irrationality-spectrum/blob/99adbec34c84cc78b949efddfe41b8de2415a8d8/CantorSpectrum/PrefixCount.lean#L93"]]],
  "8":["長い消去区間で行列式が非零なら、分母を固定した候補数は許容幅 $H$ に対し $2\\lfloor H\\rfloor$ 以下になる。","Across a long cancellation, nonzero determinants leave at most $2\\lfloor H\\rfloor$ choices per denominator for tolerance $H$.",[["determinant_count","https://github.com/ixixi/cantor-irrationality-spectrum/blob/99adbec34c84cc78b949efddfe41b8de2415a8d8/CantorSpectrum/Determinant.lean#L21"],["miss_count","https://github.com/ixixi/cantor-irrationality-spectrum/blob/99adbec34c84cc78b949efddfe41b8de2415a8d8/CantorSpectrum/PrefixCount.lean#L167"]]],
  "9":["行列式が零なら、二進帯内の既約分数の分母は $2^m$ に限られ、分子を含む候補は $O(2^m)$ 個になる。","A zero determinant forces the reduced denominator in the dyadic band to equal $2^m$, leaving $O(2^m)$ fractions.",[["exact_count","https://github.com/ixixi/cantor-irrationality-spectrum/blob/99adbec34c84cc78b949efddfe41b8de2415a8d8/CantorSpectrum/PrefixCount.lean#L142"]]],
  "4":["確率一で全経路に同時に、係数和が非零なら指数は $\\tau$ 以下、さらに消去が有限回なら $2$ 以下となる。","Almost surely, every combination with nonzero coefficient sum has exponent at most $\\tau$, and at most two if cancellation occurs only finitely often.",[["fair_summable","https://github.com/ixixi/cantor-irrationality-spectrum/blob/99adbec34c84cc78b949efddfe41b8de2415a8d8/CantorSpectrum/FairSpectrum.lean#L230"],["ae_spectrum","https://github.com/ixixi/cantor-irrationality-spectrum/blob/99adbec34c84cc78b949efddfe41b8de2415a8d8/CantorSpectrum/FairSpectrum.lean#L258"]]],
  "10":["各 $\\tau\\ge2$ に対し、各点の無理数度が $2$、任意の異なる二点の和では $\\tau$、差では無限大となる代数的独立な Cantor 集合が存在する。","For every $\\tau\\ge2$, an algebraically independent Cantor set exists with exponent two at each point, $\\tau$ for every distinct pair’s sum and infinity for its difference.",[["spectrum_exists","https://github.com/ixixi/cantor-irrationality-spectrum/blob/99adbec34c84cc78b949efddfe41b8de2415a8d8/CantorSpectrum/FairSpectrum.lean#L268"],["Spectrum.single","https://github.com/ixixi/cantor-irrationality-spectrum/blob/99adbec34c84cc78b949efddfe41b8de2415a8d8/CantorSpectrum/Explicit.lean#L75"],["Spectrum.pair","https://github.com/ixixi/cantor-irrationality-spectrum/blob/99adbec34c84cc78b949efddfe41b8de2415a8d8/CantorSpectrum/Explicit.lean#L81"]]]
});
Proofs.highlight('cantor',[
  ["10","全ての有理線形結合の分類","All rational linear combinations","相異なる点の非自明な有理線形結合で、零の係数を除いて $S=\\sum_i c_i$ とします。$S=0$ なら無理数度は無限大、$S\\ne0$ である $i$ が $2c_i=S$ を満たせば $\\tau$、それ以外では2です。","For distinct points and nonzero rational coefficients let $S=\\sum_i c_i$. The irrationality exponent is infinite if $S=0$, is $\\tau$ if $S\\ne0$ and $2c_i=S$ for some $i$, and is two otherwise."]
]);

Proofs.add('hilbert','1871e5365644e6e0389c8455bbd97a6554838c6d',{"hilbert":"paper/main.tex"},String.raw`
二つの箇所に別証明があります。連続べきの閾値では、べき和の幾何学的一般ファイバーの整性が核心です。対称群の直積の応用では、一つの因子だけに作用する互換を作ることが核心です。両方に共通する算術部分で、整数点の持ち上げから分岐を排除します。
Two arguments admit independent proofs. For consecutive powers the key is geometric integrality of a power-sum fiber. For simultaneous symmetric groups it is a transposition supported on one factor. The shared arithmetic argument excludes ramification using lifts of integer points.

1 377 局所近似の商 / The common quotient
ねじれを周期で消し、剰余類ごとに共役のべきをトーラスの指標で表す。各場所の近似を共通の商に射影すると、残るずれは高さが指数変数に対して劣線形のパラメータに吸収できる。
Kill torsion by passage to residue classes and express conjugate powers as characters. After projecting the local expansions to the same quotient, the remaining shifts are parameters of height sublinear in the time index.

2:1 480 幾何学的障害 / The obstruction from a cover
非支配なら像の閉包を使う。支配的なら関数体内の相対代数閉包から非自明な有限被覆を取る。べき写像に合わせて部分列を取り、有界な射影のずれを固定して像を元の体に降下する。
In the nondominant case take the image closure. Otherwise the relative algebraic closure gives a nontrivial finite cover. Pass to a subsequence compatible with the power map, fix the bounded projected shift and descend the resulting obstruction.

11:1 775 パラメータを係数体へ移す / Separating the slow parameters
無限部分列を取り、パラメータの各有理式が恒等的に消えるか、やがて非零になるようにする。後者を逆にできるので、これらの列を係数体として扱える。異なる指標の比では、ねじれを先に消したため、評価値の対数高さは正の傾きで増大する。
On a subsequence, each rational expression in the parameters either vanishes identically or is eventually nonzero. Inverting the latter gives a field of sequences. Torsion was removed at the outset, so evaluating a ratio of distinct characters gives logarithmic height with strictly positive slope.

12:11 848 場所ごとの基底交換 / Exchanging local bases
各場所で自由変数からその場所のローラン近似を引く。新しい変数の評価は小さいが、平行移動する式は場所で異なる。そこで同じ有限次元空間の異なる基底として比較し、行交換の前後で積公式に消える項と残る重みを分ける。
Subtract the local Laurent approximation from each free variable. The resulting errors have small evaluations, but the translations differ from place to place. Treat the translated monomials as bases of the same finite-dimensional space. Compare them one row at a time, keeping the weights left after the product formula cancels the common terms.

3:12 848 行を交換する一般性の証明 / Genericity by exchanging rows
無限個の零点を仮定し、自由座標の全次数が最小の関係を選ぶ。場所ごとの近似式を基底に組み込み、行を一つずつ交換する。部分空間定理が強制する関係に最小性を使い、自由座標への依存を消す。
Assume infinitely many zeros and minimize the total degree in the free coordinates. Insert the local approximations into bases one row at a time. Minimality applied to the relations forced by the Subspace Theorem removes the dependence on the free coordinates.

13 996 境界を揃えたモデル / A common boundary on the models
パラメータ、トーラスと自由座標、その上の被覆を同一の図式に載せる。境界を除くと対数標準束の比較はヤコビアンの零点を測る。パラメータだけからの引き戻しは $o(n)$ なので、被覆の内部の水平因子を残して評価できる。
Put the parameter variety, the torus with its affine coordinates and the resolved cover in a single diagram. Away from the boundary the comparison of logarithmic canonical bundles measures the zeros of the Jacobian. Pullbacks from the parameter base cost $o(n)$, leaving the horizontal divisors in the interior visible.

14:3,13 1147 切断した数え上げ / Counting each place once
基底のトーラス座標は有限個の場所以外で単数で、自由座標の分母も制御される。境界への接触を場所ごとに一度だけ数えれば、被覆上の重複度が上界に再び現れない。固定した数体上で不等式を適用し、境界とパラメータの項を差し引く。
Outside finitely many places the torus coordinates are units and the denominators in the affine directions are controlled. Counting each boundary contact once keeps the ramification multiplicity out of the upper bound. Apply the inequality over a fixed number field and subtract the boundary and parameter terms.

4:14 1207 分岐因子の極 / A pole on a ramified divisor
共通の射影モデルに境界を置き、対数微分の引き戻しで分岐を検出する。切断された数え上げ関数とモデルの高さを比較し、一つの分岐因子に極をもつ関数の分母を制御する。
On a common projective model the pullback of logarithmic differentials detects ramification. Compare truncated counting with the model heights to control the denominator of a function allowed a pole on one ramified divisor.

15:4 1306 一つの分母を残す / Isolating one denominator
整な基底 $b_j$ を固定する。極をもつ関数 $\xi$ をべき乗し、分岐像の既約方程式 $F$ と互いに素な因子だけで他の分母を払う。残る指数 $a$ を最小にすれば少なくとも一つの $A_j$ は $F$ で割れない。
Fix a basis of integral elements $b_j$. Raise the pole function $\xi$ to a power and clear the other denominators with a multiplier coprime to the branch equation $F$. Minimality of the remaining exponent $a$ leaves at least one numerator $A_j$ prime to $F$.
=g_N\xi^N=F^{-a}\sum_j A_j b_j,\qquad ae\ge N

16:15 1345 核の次元を境界で評価する / Counting the kernel along the boundary
分母を払った関係の核は $(-uA_1,\ldots,-uA_D,F^a u)$ に尽きる。積の最高重み部分は消えないので、許される $u$ は各面を有界量だけ平行移動した箱に対応する。移動後の箱が元の箱に含まれる必要はない。$F^a$ 倍の単射と内側の箱で次元を挟む。
The kernel consists precisely of $(-uA_1,\ldots,-uA_D,F^a u)$. Leading weight parts multiply without cancellation, so admissible $u$ correspond to translating each face of the box a bounded distance. The translated box need not be contained in the original. Multiplication by $F^a$ bounds its dimension above, an inner box bounds it below.
=0\le d_B-d'_B=O_N(B^{p-1}),\qquad d'_B/d_B\to1

5:16 1292 高いべきと行の除去 / High powers and omitted rows
極をもつ関数の高いべきを評価空間に入れる。分母に沿う核を計算して重みの大きい行を除くと、残る局所的な損失は小さい。部分空間定理による非自明な関係は一般性に反するため、余次元一で分岐はなく、純性を適用できる。
Insert a high power of the function with a pole. Computing the kernel along its denominator lets one omit high-weight rows while controlling local losses. The Subspace Theorem would contradict genericity. Purity upgrades the absence of divisorial ramification.
ここで極限の順序が効く。まず $N$ を固定して $B$ を大きくする。最後のブロックの費用 $C_N$ は $N$ に関して一様でなくても、その係数が零になる。残った不等式の右辺は固定されているのに $a\ge N/e$ だから、正の重み $w(F)$ と両立しない。
The order of limits matters. First send $B$ to infinity at fixed $N$. The cost $C_N$ of the last block need not be uniform in $N$ because its coefficient tends to zero. Only then increase $N$. The right side stays fixed while $a\ge N/e$ and $w(F)>0$.
=a\,w(F)\le D_0 C_*

17:5 1505 共通べきで被覆を分解する / Splitting the étale cover
複素数上で基本群はトーラスの巻き数格子である。標準生成元がシートを置換する位数の公倍数を $N$ に取ると、引き戻した被覆のモノドロミーは自明になる。各成分の次数は代数閉体の拡大で変わらないので、この分解を元の代数閉包に戻せる。
Over the complex numbers the fundamental group is the winding lattice of the torus. Choose $N$ divisible by the orders of the sheet permutations of its generators. Pullback kills the monodromy. Degrees of components persist under extension of algebraically closed fields, allowing descent to the original algebraic closure.
=[N]_*\,\mathbb Z^s=N\mathbb Z^s

18:17 1645 根から因子の検出へ / Detecting factors rather than single roots
因子の係数を根の部分集合の基本対称式として符号化し、共役を取った積で基礎体に戻す。短い基底とモニック因子の高さ評価で、因子を指定するための費用を抑える。判別式とラベルの衝突も除けば、特殊化で軌道が細分されることを検出できる。
Encode a factor by elementary symmetric functions of a subset of roots and take products over embeddings to work over the ground field. A short basis and a height estimate for monic factors bound the cost of the labels. Excluding discriminant zeros and label collisions makes any refinement of the root orbits detectable.

6:2,18 1541 被覆から特殊化へ / From covers to specialization
有限エタール被覆を共通べきで分解する。相対代数閉性により、新たに出現した有理根は一般点で既に存在するはずである。トレースで数体の変動を処理し、レゾルベントで置換像の縮小を根の出現に帰着する。
Split the finite étale cover after a common power. Relative algebraic closedness then forces a putative new rational root to exist generically. Traces handle varying fields and resolvents convert a drop in permutation image into the appearance of a root.

19:6 585 不成立の頻度も鋭い / The optimal frequency of exceptions
良い類では固定した thin set への訪問は有限回である。悪い類では有界なずれを有限通りに分け、各ずれを捉える障害の像を合併する。有限合併は薄いままなので、上界を達成する一つの集合が得られる。
There are only finitely many visits on each good class. On the bad classes split the bounded shifts into finitely many possibilities and unite the resulting obstruction images. Their finite union is still thin and realizes the upper bound.
=\#\{m\le H:z_m\in T\}\le (b/M)H+O_T(1)

7 2892 共役から残る行 / Surviving rows from conjugates
指数の最大公約数で指標を取り直す。単数でない Pisot 数なら独立、単数なら積が固定、Salem 数なら逆数対が同じ座標を与える。従ってトーラスの次元は順に $d,d-1,d/2$ となる。
Rebase the characters using the gcd of the exponents. The three cases give independent coordinates, coordinates with fixed product, or reciprocal pairs. Their torus dimensions are respectively $d,d-1,d/2$.

20:7 1986 べき和を係数へ変換する / Changing power sums to coefficients
自由な根、積を固定した根、逆数対の三族を考える。逆数対では $w=x+x^{-1}$ を先に取り、$x^j+x^{-j}$ が $w$ のモニック多項式であることを使う。次にニュートン恒等式で三角変換する。残りの自由係数を動かせるのが $p<r$ の意味である。
Treat free roots, roots with a prescribed product and reciprocal pairs. In the last family first use $w=x+x^{-1}$, since $x^j+x^{-j}$ is monic in $w$. Newton identities then make the change triangular. The strict inequality $p<r$ leaves a free coefficient to vary.
=j e_j=\sum_{a=1}^j(-1)^{a-1}e_{j-a}s_a

21:20 2064 特殊化で不変性を強制する / Forcing invariance by specialization
先頭係数の生成する環を $B$ とする。その分数体上代数的な元に $B$ の非零元を掛けて整にし、周囲の環の整閉性で多項式またはローラン多項式にする。$uP-P$ が非零なら、定数項が非零の方程式が $B$ 上にある。差を消す特殊化はこの定数項も消してしまう。
Let $B$ be generated by the initial coefficients. Clear denominators in an algebraic equation to make the element integral. Normality puts it in the ambient polynomial or Laurent ring. A nonzero $uP-P$ satisfies an equation over $B$ with nonzero constant term. Any specialization killing the difference would also kill that constant term.
=\psi|_B\ \text{injective},\quad\psi u=\psi\quad\Longrightarrow\quad uP=P

22:21 2083 零点と重根で自由変数を降ろす / Zero and double-root specializations
$y_i=0$ としても残る $d-1$ 変数で先頭係数は独立なので、$y_i$ の位相を変えてよい。次に $x_i=x_j$ とする。重根は導関数の根であり、先頭 $d-1$ 係数から代数的に定まり、根の方程式から定数項も復元される。従ってこの特殊化も単射で、任意の互換が $P$ を固定する。
Setting $y_i=0$ leaves $d-1$ independent coefficients, so rotating that lift fixes $P$. Next impose $x_i=x_j$. The double root satisfies the derivative equation over the first $d-1$ coefficients and recovers the constant term from the original equation. This specialization is again injective on $B$, forcing invariance under every transposition.

23:21 2102 積の制約と逆数対を扱う / Accounting for the constraints on lifts
積を保つねじれた互換と通常の互換の積は、二座標を $\zeta,\zeta^{-1}$ 倍する。逆数対では $y_i^2=\zeta$ で特殊化すると $w_i=\pm2$ が既知となり、$y_i\mapsto\zeta/y_i$ の不変性を得る。二つの反転の積が位相変化を生む。
Compose a twisted interchange preserving the product with the ordinary interchange. It multiplies two coordinates by $\zeta$ and $\zeta^{-1}$. For reciprocal pairs specialize at $y_i^2=\zeta$, where $w_i=\pm2$ is known. This forces invariance under $y_i\mapsto\zeta/y_i$. Composing reflections supplies the phases.

24:22,23 2129 代数的証明の結論 / Algebraic descent to the prefix
全自由係数上のどの埋め込みも同じ像を与える。有限分離性で全係数体へ降ろし、整閉性でその多項式環に入れる。後続係数を零にする写像は $B$ 上恒等なので、先の定数項の議論を再び使うと後続係数への依存も消える。
Every embedding over the full free coefficient field has the same image. Finite separability descends the element to that field and normality puts it in its polynomial ring. Setting the tail coefficients to zero fixes $B$. The constant-term argument now removes dependence on the tail as well.

25:20 2167 順序と持ち上げを同時に記録する / The ordered étale cover
先頭係数を幾何学的一般点で固定する。残りの空間で判別式と、自由・積固定なら $0$、逆数対なら $\pm2$ での値を可逆にする。根を一つ添加するごとに一次因子を除き、さらに各根の持ち上げを選ぶ。積固定では最後の持ち上げが他の選択で決まる。
Fix the geometric generic prefix. Invert the discriminant and the values at $0$ for the ordinary families or at $\pm2$ for reciprocal pairs. Adjoin roots successively, dividing out each chosen linear factor, then choose lifts. With a prescribed product, the last lift is determined by the others.

26:25 2320 一つのブロックを回す / Rotating just one block
定数項を動かし $f(x)=t$ と書く。単純臨界値の周りの互換は、穴を開けた始域の連結性から推移的であり、従って対称群を生成する。正則値 $f(0)$ の周りでは $x=y^N$ の一ブロックだけが巡回する。共役で任意のブロックに移せる。
Vary the constant term in $f(x)=t$. The simple critical loops give transpositions acting transitively by connectedness of the punctured source, hence generating the symmetric group. A loop about the regular value $f(0)$ cycles the lifts under $x=y^N$ in just one block. Conjugation moves this cycle to any block.

27:25 2332 積固定で失う位相は一つだけ / The single phase constraint
一次係数を動かす。有限分岐の $d$ 個の互換のうち全域木に沿ってラベルを選び、木の辺を純粋な互換にする。余った一辺のずれ $h$ が巡回群を生成しなければ、ラベルの剰余類が保存されてシートの推移性に反する。純粋な互換と合成すれば $h(e_i-e_j)$ を得る。固定される位相の和そのものは零とは限らない。
Vary the linear coefficient. Label along a spanning tree so its edges are pure swaps. Of the $d$ finite branch swaps one edge remains. Its shift $h$ must generate the cyclic group, or labels modulo the subgroup it generates would contradict sheet transitivity. Composing with the pure swap gives $h(e_i-e_j)$. The prescribed sum itself need not be zero.
=\ker\!\left((\mathbb Z/N)^d\xrightarrow{\sum}\mathbb Z/N\right)\rtimes S_d

28:25 2420 二つの反転を一か所に集める / Bringing two reflections into one block
$w=y^N+y^{-N}$ の通常ファイバー上で、回転と反転の群は正則に作用する。臨界値の互換が作る木を使ってブロックの番号を揃える。二つの作用を同じブロックに移しても真の軌道が残ると、その軌道を全ブロックへ複写してシート全体の推移性に矛盾する。
Rotations and inversion act regularly on an ordinary fiber of $w=y^N+y^{-N}$. Use the tree of critical swaps to identify the blocks. If a proper orbit remained after transporting both local actions into one block, copying that orbit across all blocks would contradict transitivity on the entire set of sheets.

29:26,27,28 2221 幾何的証明の結論 / Geometric integrality from connectedness
残った係数空間の一本の直線上で、順序と持ち上げを一斉に移せた。連結な基底上の有限エタール被覆の各連結成分は全ファイバーと交わるから、一ファイバー上の推移性で十分である。被覆は正規なので連結なら整であり、その開集合から一般点の結論を得る。
On one line in the remaining coefficient space we can transport a whole ordered list of lifts at once. Every component of a finite étale cover of a connected base meets every fiber. Transitivity on this one fiber suffices. The cover is normal, so connectedness gives integrality. Passing to the generic point of this open gives the claim.

30:26,27,28 2290 関数体を直接比較する別経路 / Direct comparison of embeddings
全係数上の埋め込みは、ある順序付きの持ち上げを別のものに変える。先頭係数上代数的な元の値は、先頭を固定した経路上では有限個の候補しかなく、連続性により変わらない。全ての選択を結ぶ経路があるので埋め込みで値が一致し、残りの自由係数は純超越である。
Embeddings over all coefficients replace one ordered list of lifts by another. An element algebraic over the prefix has only finitely many possible values with the prefix fixed. On paths avoiding its poles, continuity forces constancy. Transport between all choices identifies the embeddings on that element, and the remaining coefficients are purely transcendental.

31:24,29,30 2447 連続べきでの合流点 / The consecutive threshold
類ごとに残る添字は一定の倍数の列であり、公約数を指標側に吸収すると先頭の連続したべき和になる。従って三族に対する一つの証明を選べば足りる。閾値以上では類 $0$ で全ての行が残り、先頭 $r$ 座標だけで既に障害が生じる。
On a residue class the surviving indices run through multiples of a common integer. Absorb it into the characters to recover an initial segment of power sums. Any one proof for the three families suffices. At or above the threshold all rows survive on class zero, and the first $r$ coordinates alone supply an obstruction.

32:7 2540 余分な一列で分母を消す / Using the spare column
対数ヤコビ行列の小行列式で各行から正べきの項を選ぶと、単項式の指数が列の割当を復元する。よってどの最大小行列式も非零である。任意の一列を外して Cramer の公式を使えば、既約分数の分母はその列の変数に依存できない。全列について繰り返す。
Choose a positive power in each ordinary row of a maximal logarithmic Jacobian minor. Its distinct exponents recover the column assignment, so the monomial cannot cancel. Solve by Cramer's rule while omitting any one column. An irreducible denominator cannot depend essentially on that omitted variable. Repeat for every column.
=dH=\sum_j q_j\,dF_j,\qquad D_i=y_i\partial_{y_i}

33:32 2635 台の幅で積分を止める / Integration by shrinking support
$H$ の次数範囲を $[L,U]$ とすれば最大行の係数 $q_m$ の上端を一つ下げられる。幅による帰納法で $q_m$ を $F_m$ の多項式にし、項別積分する。その原始式を $H$ から引けば低い行だけが残る。積の行だけが残る場合、各単項式の全指数は等しい。
If $H$ is bounded in $[L,U]$, the upper bound for $q_m$ drops by one. Induction on width expresses it as a polynomial in $F_m$. Integrate term by term and subtract the primitive from $H$ to leave only lower rows. If only the product row remains, every monomial has equal exponents in all variables.
=q_m=\sum_d h_d F_m^d,\qquad P=\sum_d h_d F_m^{d+1}/(d+1)

8:33 2498 疎なべき和の閉性 / Relative closure for sparse sums
対数ヤコビ行列の最大小行列式には指数の相異によって一意な単項式が残る。一列を除いて微分の係数を解き、余った変数で分母を制御する。ローラン環での閉性を示せば、分母を払って正規性を使うことで関数体の結論が従う。
Distinct exponents distinguish a monomial in each maximal logarithmic minor. Solve for differential coefficients while omitting a column and use the spare variable to control denominators. Clearing denominators and using normality passes the closure calculation to function fields.
積一定の場合には独立変数を一つ増やし $z=\prod_i x_i$ も一行に加える。$n$ 個の変数で $y_i=x_i^n/z$ とすれば積は一である。最後に $z=1$ と戻した合成は指標を $n$ 倍する単射だから、元の環に恒等式を降ろせる。
For fixed product, introduce one more independent variable and the row $z=\prod_i x_i$. In $n$ variables set $y_i=x_i^n/z$ so their product is one. Restriction back to $z=1$ composes this with multiplication by $n$ on characters. Its injectivity descends the identity to the original Laurent ring.

9:6,7,8 2920 次元が一致する境界 / The equal-dimension boundary
例外べきがなければ商に障害は残らない。有限閾値未満なら全剰余類で疎なべき和の補題が使える。類 $0$ では全行が残る。次元が等しければ、支配的な場合にも二乗写像との合成で次数が少なくとも $2^r$ となり幾何条件が破れる。
With no exceptional power there is no surviving obstruction. Below the finite threshold the sparse lemma applies on every class. Class zero retains every row. At equality even a dominant map becomes generically finite of degree at least $2^r$ after squaring, violating the test.
=J_c=\{i:h\mid cD_i\},\qquad \max_c\#J_c=k
等号でも支配性だけなら残り得る。しかし同次元では関数体拡大は有限である。トーラスでさらに二乗を合成すると次数は $2^r$ 倍になり、相対代数閉性は保てない。これが不等号が厳密になる理由である。
Dominance alone can persist at equality. In equal dimensions the extension of function fields is finite. Precomposing with squaring on the torus multiplies its degree by $2^r$, making relative algebraic closure impossible. This is where strictness enters.

10:9 3087 丸めた五次式 / The rounded quintic
一般モニック五次式に特殊化の結論を適用する。一般点の置換像は対称群全体で、底の閾値は無限大である。付録の有限範囲については素数ごとの因数分解型で別に認証している。
Apply specialization to the generic monic quintic. Its permutation image is the full symmetric group and the base has infinite threshold. The appendix independently certifies a finite interval via factorization patterns modulo primes.
=f_m(x)=\sum_{j=0}^{5}\lfloor (3/2)^{jm}\rfloor x^{5-j}
有限範囲では、平方因子のない二つの還元の因子次数 $5$ と $2+3$ が五巡回と互換を与える。後者は三乗して取り出す。互換を五巡回で共役した辺は連結グラフを作るので全対称群を生成する。有限検査の終点と漸近定理の開始点が重なるという主張はしていない。
For the illustrated indices, squarefree reductions of types $5$ and $2+3$ give a five-cycle and, by cubing the latter permutation, a transposition. Conjugating the swap by the cycle gives the edges of a connected graph, generating the symmetric group. The finite check and the eventual theorem do not specify overlapping ranges.

34 3141 一つのコピーでだけ根を衝突させる / A collision in one copy
一般係数 $Y_j$ に対し、次数 $d$ ごとに非零整数 $c_{d,j}$ を固定し、係数を $c_{d,j}Y_j+b_{d,j}$ とする。同次数のコピーは定数項の異なるシフトで区別する。対象の根を変数に取り直す。低次数は先頭係数の独立性、同次数はシフト差、高次数は自由な定数項により、他の判別式は対角上で恒等的に消えない。
Use coefficients $c_{d,j}Y_j+b_{d,j}$ with nonzero fixed integer multipliers, and distinguish copies of each degree by distinct constant shifts. Change variables to the roots of the chosen copy. Independence of the prefix for lower degrees, distinct shifts for equal degrees and a free constant for higher degrees keep all other discriminants nonzero as polynomials on the diagonal.

35:34 3173 慣性で持ち上げを補正する / Correcting the lift by inertia
根の互換を代数閉包へ延長しただけでは、他の根への作用が残り得る。対角上の評価と互換後の評価は基底環で一致する。延長の共役性を使って持ち上げを補正し、評価を保存させる。他のコピーでは異なる根の評価が異なるため、その根を一つずつ固定する。
An arbitrary lift of the swap to the algebraic closure may move other roots. Evaluation on the diagonal and evaluation after the swap agree on the base ring. Use conjugacy of extensions to correct the lift so it preserves the evaluation. In every other copy distinct roots have distinct evaluations and must be fixed individually.

36 3236 シフトごとに分岐値を分離する / Separating branch loci of shifted copies
次数を小さい順に加える。$Y_d$ は以前の次数には現れず、新しい次数では定数項だけに入る。$x^d-\lambda x$ で臨界値の差が一般の $\lambda$ に対して所定のシフト差を避けることを確認すれば、単純分岐の集合はコピーごとに交わらない。
Introduce degrees in increasing order. The variable $Y_d$ is absent from earlier degrees and enters only the new constant term. The example $x^d-\lambda x$ shows that critical value differences generically avoid the prescribed nonzero shift differences. Thus the simple branch sets are disjoint.

37:36 3254 ループを一般ファイバーのガロア群へ戻す / Returning loops to the generic group
基点で整閉包から根にラベルを付ける。解析接続したリストと特殊化したラベルを整合させる置換は一般ファイバーのガロア群の剰余類をなす。この剰余類は分岐を避ける経路で局所一定で、出発時には単位置換を含む。従って一周後の互換が一般ファイバーのガロア群に入る。
Label the roots by specialization from the integral closure at the base point. Permutations matching the continued lists to specialized labels form a coset of the generic group. That coset is locally constant off the branch locus and initially contains the identity. The returning transpositions therefore belong to the generic group.

38:35,37,9 3278 直積全体を一度に特殊化する / Specializing the whole product
対角または分岐点の議論で一般ファイバーのガロア群を決めた後、積を一つの多項式として一様特殊化を適用する。丸めの補正と相異なる定数シフトには十分小さな $\epsilon>0$ に対して $e^{\epsilon m}$ の幅を許せる。各因子が個別に対称群をもつという情報だけでは、分解体の共通部分を排除できない。
After either calculation of the generic group, apply uniform specialization to the product as a single polynomial. Corrections and distinct constant shifts can have size up to $e^{\epsilon m}$ for sufficiently small $\epsilon>0$. Knowing the symmetric group separately for each factor would leave possible intersections of splitting fields uncontrolled.
=\operatorname{Gal}\!\left(\prod_{d,s} f_{d,s}/\mathbb Q\right)\cong\prod_{d,s}S_d

39:6,8 2974 各次数を同時に見る有理行 / Rational rows across all powers
各列 $A_j$ の係数は代数的でもよい。$\lambda$ を全次数で固定して、例外体 $F=\mathbb Q(X^h)$ に落ちる行を残す。列を別々に射影すると同じ行が全ての次数で使えるという条件が失われる。残った行を最大次数で消去し、混合したべき和に対する閉性を適用する。
Allow algebraic coefficient columns $A_j$. Fix the same rational row $\lambda$ in every degree and keep the rows descending to $F=\mathbb Q(X^h)$. Projecting each column separately would lose this simultaneous requirement. Eliminate by leading degree among the surviving rows and apply closure for mixed power sums.
=L_c=\{\lambda\in\mathbb Q^k:(\lambda^\top A_j)X^{jc}\in F\ \forall j\}

40:39,14 3696 境界を一つ増やした二回の評価 / Two counts differing by one boundary
座標変換で重複成分が生じないことを確かめ、元の境界と超曲面を加えた境界に対し同じモデル上で切断評価を行う。新しい接触場所は評価値を割る素数の上に限られる。二つの評価を局所方程式で比較すると、重複を込めた寄与との差を測れる。
Check that the change of variables introduces no repeated component. Apply the truncated estimate on a common model with the original boundary and with the hypersurface added. Each new contact lies over a prime dividing the value. Comparing local equations in the two estimates measures the loss from truncation.

41:40 3861 重複する素因子の総量 / The total contribution of repeated primes
$G_m$ は絶対平方因子をもたず、次数有界、係数の対数高さと丸めの対数誤差は $o(m)$ とする。$a_m=G_m(z_m)$ の付値 $e_p$ が二以上なら $e_p\le2(e_p-1)$。従って一回に切り詰めた損失が劣線形なら、重複する素数を丸ごと除いても主項が残る。
Take geometrically squarefree $G_m$ of bounded degree with logarithmic coefficient size and logarithmic rounding error $o(m)$. For $a_m=G_m(z_m)$ write $e_p=v_p(a_m)$. When $e_p\ge2$, we have $e_p\le2(e_p-1)$. A sublinear loss on truncation therefore permits deleting every repeated prime entirely.
=\sum_{p\notin T,\ e_p\ge2}e_p\log p=o(m)
`,{
  "1":["局所表示の係数差を張る空間で割ると、各場所で同じローラン写像 $P$ が得られる。","Quotienting by the span of local coefficient differences gives a single Laurent map $P$ at every place.",[["frame_coordinates","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/Projection.lean#L200"]]],
  "2":["ある $N$ で $P\\circ[N]$ が非支配的か幾何学的一般ファイバーが整でなければ、thin set を有限回しか訪れないという条件は破れる。","If some $P\\circ[N]$ fails dominance or geometric integrality of the generic fiber, thin-set avoidance fails.",[["geometric_iff","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/CoverLattice.lean#L42"],["descent","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/CoverLattice.lean#L59"]]],
  "11":["高さが $o(n)$ の係数は、異なる指標の指数的な高さの差を吸収できない。","Coefficients of height $o(n)$ cannot cancel the linear height growth of a nonconstant character ratio.",[["RPH.Recheck.Genericity.parameter_nonzero","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPHInputs/Branches.lean#L357"],["RPH.Recheck.GenericLocal.growing_zero","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPHInputs/Branches.lean#L345"]]],
  "12":["各場所で近似の主要項を引いた行に交換しても、重みの和で評価の増大率を制御できる。","Replacing rows by local approximation errors gives a weight bound for the growth of the evaluations.",[["RPH.Recheck.Moving.moving_exchange","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPHInputs/Branches.lean#L831"],["RPH.Recheck.GenericLocal.all_rows","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPHInputs/Branches.lean#L341"]]],
  "3":["移動するパラメータの関数体上の非零ローラン関係は評価点上で最終的に消えない。","Every nonzero Laurent relation over the moving parameter field is eventually nonzero on the evaluation sequence.",[["RPH.Recheck.GenericApplications.generic_rows","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPHInputs/Branches.lean#L313"],["RPH.Recheck.GenericTorus.exchange_powers","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPHInputs/Branches.lean#L351"]]],
  "13":["同一の滑らかなパラメータモデル上で、水平分岐の寄与を基底の高さから分離できる。","On a common smooth parameter model one can separate horizontal ramification from the height of the base.",[["RPH.Recheck.ModelHeight.pole_bound_over_base","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPHInputs/Branches.lean#L571"],["RPH.Recheck.ModelHeight.OverBase.jacobian_decomposition","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPHInputs/Branches.lean#L87"]]],
  "14":["一般性により例外集合を避け、切断版の高さ不等式を持ち上げた点に適用できる。","Genericity keeps the lifts away from the exceptional locus of the truncated height inequality.",[["proofV","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPHInputs/Results.lean#L19"],["RPH.Recheck.ModelHeight.pole_bound_of_divisors","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPHInputs/Branches.lean#L629"]]],
  "4":["分岐があれば、持ち上げた点における分岐因子の寄与は劣線形に抑えられる。","Under the lifting hypothesis a ramified divisor contributes only sublinear height along the lifts.",[["RPH.Recheck.ModelHeight.pole_bound","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPHInputs/Branches.lean#L621"],["proofV","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPHInputs/Results.lean#L19"]]],
  "15":["分岐指数 $e$ の素因子で位数 $-1$ の関数の $N$ 乗には、基底上で少なくとも $N/e$ 次の分母が要る。","A function with valuation $-1$ above a branch of index $e$ needs denominator order at least $N/e$ for its $N$th power.",[["branch_criterion","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/BranchCriterion.lean#L60"],["RPH.Recheck.Box.branch_criterion","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPHInputs/Branches.lean#L157"]]],
  "16":["次数箱の大きさを $B$ とすると、最後のブロックで残すべき行の割合は固定した $N$ ごとに零へ行く。","For fixed $N$ the proportion of rows retained in the last block tends to zero as the degree box grows.",[["RPH.Recheck.Box.weighted_bound","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPHInputs/Branches.lean#L155"],["branch_criterion","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/BranchCriterion.lean#L60"]]],
  "5":["持ち上げが続くとローラン環の正規化は有限エタールになる。","Persistent lifts force the normalization over the Laurent ring to be finite étale.",[["branch_criterion","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/BranchCriterion.lean#L60"],["etale","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/MainEtale.lean#L61"]]],
  "17":["トーラスとアフィン空間の積の有限エタール被覆は、十分割り切れる共通べきへの引き戻しで幾何的に自明になる。","A sufficiently divisible power map geometrically trivializes any finite étale cover of the torus times affine space.",[["RPH.Recheck.Splitting.geometric_trivial","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPHInputs/Branches.lean#L1017"],["etale_of_points","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/MainEtale.lean#L83"]]],
  "18":["有界次数の拡大体上での因子の出現は、係数の高さを制御した根の検査に帰着する。","New factors over extensions of bounded degree can be detected by root tests with controlled coefficient heights.",[["of_test","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/SharpUniform.lean#L113"],["by_exact_bounds","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/SharpUniform.lean#L123"]]],
  "6":["すべての剰余類と共通べきで幾何条件が成り立てば、許容範囲の特殊化で根への作用は保存される。","The geometric tests on all classes and power maps suffice to preserve the root action under admissible specializations.",[["local_tuple","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/LocalThreshold.lean#L20"],["entryII","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPHInputs/Results.lean#L30"]]],
  "19":["周期 $M$ のうち $b$ 類で幾何条件が失敗するとき、一つの thin set への訪問上密度の最大値は $b/M$ である。","If $b$ of $M$ residue classes fail the geometric test, the largest upper density of visits to any fixed thin set is $b/M$.",[["local_residue","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/LocalThreshold.lean#L24"],["local_frequency","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/LocalThreshold.lean#L31"]]],
  "7":["最初の例外べきが $X^h$ なら、類 $c$ に残る添字は $h\\mid cD_i$ を満たすものである。","If $X^h$ is the first exceptional power, precisely the indices satisfying $h\\mid cD_i$ survive on class $c$.",[["survivors","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/SparseSums.lean#L81"],["goodAt_iff","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/SparseReduction.lean#L52"]]],
  "20":["連続する最初の $p$ 個のべき和と先頭 $p$ 個の自由係数は、同じ部分環を生成する。","The first $p$ consecutive power sums and the first $p$ free coefficients generate the same subring.",[["product_map","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/FreeClosureAll.lean#L15"],["coeff_ext","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/OrderedGeometricPresentation.lean#L59"]]],
  "21":["係数環 $B$ 上整な元 $P$ は、$B$ 上単射な特殊化で見えなくなる対称操作で不変である。","An integral element $P$ is fixed by any $B$-symmetry invisible under a specialization injective on $B$.",[["integral_descent","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/FreeClosureDescent.lean#L19"],["zero_independent","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/FreeClosureSpec.lean#L79"]]],
  "22":["自由な根では $P$ は各根の $N$ 乗の対称多項式となる。","For free roots, $P$ is a symmetric polynomial in the $N$th powers.",[["diagonal_independent","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/FreeClosureSpec.lean#L91"],["free","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/FreeClosure.lean#L64"]]],
  "23":["積固定では逆向きの位相変化、逆数対では反転を加えると、許された全ての持ち上げを移し合える。","Opposite phase changes for a fixed product and reflections for reciprocal pairs act transitively on the permitted lifts together with permutations.",[["product_transitive","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/FreeClosureProductAction.lean#L57"],["side_transitive","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/FreeClosurePair.lean#L48"]]],
  "24":["三族とも $p<r$ なら全ての共通べきの後で先頭係数体が相対代数閉になる。","For $p<r$ the prefix field in all three families is relatively algebraically closed after every common power.",[["prefix_descent","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/FreeClosure.lean#L15"],["tests","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/FreeClosureAll.lean#L79"]]],
  "25":["重根と禁止値を除いた係数空間の開集合上で、根の順序と各持ち上げの選択は有限エタール被覆をなす。","Orderings and compatible choices of lifts form a finite étale cover away from collisions and forbidden values.",[["prescribed_etale","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/OrderedGeometricEtale.lean#L55"],["generic_square","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/OrderedGeometricGeneric.lean#L13"]]],
  "26":["自由な族では根の全置換と各根の持ち上げの独立な巡回が得られる。","For free roots the loops generate all root permutations and independent rotations of the lifts.",[["free_loop","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/OrderedFamilyLoops.lean#L42"],["free_perm","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/OrderedFamilyPerm.lean#L57"]]],
  "27":["積を固定すると、持ち上げの位相差として可能なのは和が零のベクトル全体である。","For a prescribed product the attainable phase differences are exactly the zero-sum vectors.",[["product","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/OrderedFamilyProduct.lean#L68"],["product_loop","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/OrderedFamilyLoops.lean#L57"]]],
  "28":["逆数対では $f(2)$ と $f(-2)$ の周りの作用を一ブロックへ移すと、全ての持ち上げが結ばれる。","In the reciprocal family the two loops over $f(2)$ and $f(-2)$ connect all lifts when brought into one block.",[["pair_orbit","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/OrderedFamilyOrbit.lean#L68"],["pair_loop","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/OrderedFamilyLoops.lean#L73"]]],
  "29":["順序付き被覆の連結性から、三族の幾何学的一般ファイバーが整になる。","Connectedness of the ordered cover yields geometric integrality in all three families.",[["connected","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/OrderedGeometricConnect.lean#L24"],["tests","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/OrderedGeometricConclusion.lean#L31"],["RPH.Recheck.Main.by_connectedness","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPHInputs/Branches.lean#L73"]]],
  "30":["同じループの計算から、被覆の連結性を経由せずに先頭係数体の相対代数閉性も従う。","The same loop calculation also proves relative algebraic closure directly by comparing embeddings.",[["tests","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/OrderedClosure.lean#L76"],["by_monodromy","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/OrderedMain.lean#L11"]]],
  "31":["連続指数 $D_i=i$ では、三つの導出のいずれからも閾値未満のファイバー条件が従う。","For consecutive exponents any one of the three deductions proves the fiber condition below the threshold.",[["threshold","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/Main.lean#L44"],["by_monodromy","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/OrderedMain.lean#L11"],["RPH.Recheck.Main.by_connectedness","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPHInputs/Branches.lean#L73"]]],
  "32":["相異なる指数の行数が変数より少ないと、代数的なローラン多項式の微分を展開する係数に真の分母は残らない。","With fewer distinct exponent rows than variables, expansion of the differential of an algebraic Laurent polynomial has Laurent coefficients.",[["gradient_system","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/SparseSolve.lean#L87"],["rows_combo","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/SparseSpare.lean#L45"]]],
  "33":["最大指数の行にかかる係数では台の幅が真に減り、積分してその行を除去できる。","The coefficient of the largest exponent row has a strictly narrower support bound, allowing integration and elimination of that row.",[["strict_drop","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/SparseWidth.lean#L75"],["terms_of","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/SparsePrimitive.lean#L113"]]],
  "8":["残るべき和の個数がトーラスの次元未満なら、共通べきの後も幾何学的一般ファイバーは整である。","Fewer surviving power sums than torus coordinates give a geometrically integral generic fiber after every common power.",[["rows_result","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/SparseRows.lean#L89"],["drows_result","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/SparseTransfer.lean#L12"]]],
  "9":["任意の有界な丸めについて普遍ヒルベルト性は $k<r(X)$ と同値である。","Every bounded rounding is universally Hilbert exactly when $k<r(X)$.",[["entryI","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPHInputs/Results.lean#L23"],["sparse_threshold","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/SparseThreshold.lean#L26"]]],
  "10":["$q=(3/2)^m$ の各べきを別々に切り捨てた五次式のガロア群は最終的に $S_5$ である。","Rounding the powers of $q=(3/2)^m$ separately gives Galois group $S_5$ for all sufficiently large $m$.",[["transition","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/RadicalExamples.lean#L61"],["all_rows","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/FinitePrimeGroup.lean#L73"],["quintic_table","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/RadicalThreshold.lean#L11"]]],
  "34":["指定した二根の対角上に、他の全コピーが分離的な点を選べる。","On a prescribed root diagonal there is a point where every other copy remains separable.",[["finite_model","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/JointFinite.lean#L15"],["other_good","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/JointPoint.lean#L49"]]],
  "35":["指定コピーの各互換が他の全コピーを固定するように持ち上がり、一般ファイバーのガロア群は対称群の直積になる。","Each transposition lifts while fixing every other copy, giving the direct product generically.",[["model_inertia","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/JointPoint.lean#L68"],["inertia","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/JointInertia.lean#L45"],["generic_direct","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/JointDirect.lean#L49"]]],
  "36":["一般係数で $Y_d$ だけを動かすと、各有限分岐値で一つのコピーだけに互換が生じる。","Varying $Y_d$ generically produces a transposition in just one copy at each finite branch value.",[["joint_separate","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/CriticalJoint.lean#L10"],["degree_stage","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/GroupStage.lean#L11"]]],
  "37":["局所ループの置換は一般ガロア群に属し、コピーごとの独立な対称群を生成する。","The local loop permutations belong to the generic Galois group and generate independent symmetric factors.",[["coset","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/GroupCoset.lean#L21"],["monodromy","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/GroupMonodromy.lean#L13"],["geometric_direct","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/GroupApply.lean#L33"]]],
  "38":["最大次数が $r(X)$ 未満なら、固定した有限族の許容誤差内でガロア群は対称群の直積のままで、分解体は互いに linearly disjoint である。","Below the threshold, simultaneous specialization preserves the full product and linear disjointness for a fixed finite family within the allowed window.",[["simultaneous","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/Joint.lean#L66"],["Direct.linearDisjoint","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/JointDisjoint.lean#L39"],["simultaneous_real","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/JointApplication.lean#L11"]]],
  "39":["多項式中心では共通の有理消去行がなく、有限閾値なら全ての類で $\\dim L_c<r(X)$ であることが必要十分である。","Polynomial centers work exactly when there is no common nonzero rational annihilator and, for finite threshold, $\\dim L_c<r(X)$ on every class.",[["criterion","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/CoeffCriterion.lean#L18"],["entryIII","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPHInputs/Results.lean#L36"]]],
  "40":["良い時刻では、被約な移動超曲面を境界に加えたときの切断寄与は値の根基の対数で抑えられる。","At good times the extra truncated contribution of a moving reduced hypersurface is bounded by the logarithm of the radical of its value.",[["RPH.Recheck.SimplePrime.twin_count","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPHInputs/Branches.lean#L923"],["RPH.Recheck.SimplePrime.twin_conclusion","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPHInputs/Branches.lean#L931"]]],
  "41":["除外した有限集合の外では、重複する素数の全付値の対数寄与は $o(m)$ である。","Outside the prescribed finite set the full logarithmic contribution of repeated primes is $o(m)$.",[["Data.simple_primes","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPH/CoeffPrimes.lean#L60"],["entryIV","https://github.com/ixixi/rounded-powers-hilbert/blob/1871e5365644e6e0389c8455bbd97a6554838c6d/RPHInputs/Results.lean#L45"]]]
});
Proofs.highlight('hilbert',[
  ["6","局所判定と一様特殊化","A local test for uniform specialization","各剰余類で局所近似の差を消した写像を $P$ とします。どの共通べき $[N]$ に対しても $P\\circ[N]$ が支配的で幾何学的一般ファイバーが整であることが、全ての数体上での普遍ヒルベルト性と同値です。","For centers admitting a local frame, let $P$ be the map left after quotienting out local differences in each residue class. Universal Hilbert specialization over every number field is equivalent to dominance and geometric integrality of the generic fiber of every $P\\circ[N]$ in every class."],
  ["19","thin set を訪れる頻度","An attained density bound","幾何条件が周期 $M$ のうち $b$ 類で失敗する場合、どの有界な丸めでも、一つの thin set を訪れる上密度の最大値は正確に $b/M$ です。","If the geometric test fails on $b$ classes modulo $M$, then for any bounded rounding the largest upper density of visits to a fixed thin set over $\\mathbb Q$ is exactly $b/M$."],
  ["39","多項式中心の判定","Polynomial centers","中心を $\\sum_j A_jX^{jm}$ に拡張できます。代数的な係数列を同時に消す非零の有理行がなく、有限閾値では各類で例外体に降りる行の次元が $r(X)$ 未満であることが必要十分です。","For centers $\\sum_j A_j X^{jm}$ with algebraic columns, no nonzero rational row may annihilate every column. For finite threshold the space of rows descending to the exceptional field must also have dimension below $r(X)$ on each class. Together these tests are sufficient."],
  ["41","重複度一の素因子","Primes of multiplicity one","上の列の独立性を仮定し、判定を通る時刻を取ります。次数有界で幾何的に平方因子をもたない整数多項式の値では、係数と丸め誤差の対数サイズが $o(m)$ なら、指定した有限集合の外の重複素因子の対数寄与は合計でも $o(m)$ です。","Assume the column independence condition and restrict to good times. For geometrically squarefree integer polynomials of bounded degree, with logarithmic coefficient size and log rounding error $o(m)$, the total logarithmic weight of repeated prime factors outside a prescribed finite set is $o(m)$."],
  ["10","係数の切り捨てと根号による可解性","Rounding and solvability by radicals","$q=(3/2)^m$ の五次式の係数を各項で切り捨てると、十分大きな $m$ でガロア群は $C_2$ から $S_5$ に変わり、根号で解けなくなります。別途 $1\\le m\\le10{,}000$ でも $S_5$ が検証されています。","Flooring the coefficients of the geometric quintic for $q=(3/2)^m$ changes its group from $C_2$ to $S_5$ for all sufficiently large $m$, ruling out solution by radicals. There is also a separate finite verification of $S_5$ for $1\\le m\\le10{,}000$."],
  ["38","対称群の同時実現","Simultaneous symmetric groups","$2\\le k<r(X)$ とします。各次数 $2\\le d\\le k$ で $\\prod_{i=1}^d(x-iX^m)$ の各係数を切り捨てます。十分大きな $m$ では積の全ての根が相異なる実数で、ガロア群は各次数の対称群の直積です。","For $2\\le k<r(X)$, floor the coefficients of $\\prod_{i=1}^d(x-iX^m)$ separately for each $2\\le d\\le k$. Eventually the product has distinct real roots and its Galois group is the full direct product.","\\operatorname{Gal}\\cong S_2\\times S_3\\times\\cdots\\times S_k"]
],{"31":["24","29","30"],"38":["35","37"]});

Proofs.add('champer','13a6b88b734be1eba74dcf8ee4ffb544bcc54598',{"champer":"paper/main.tex"},String.raw`
証明では二種類の消去を区別します。異なるブロックの形式的な相殺は極で排除し、非零の形式級数が評価後に小さくなりすぎる可能性は、台の大きさによらない部分空間定理の評価で排除します。
Two kinds of cancellation have to be excluded. Poles prevent a formal identity among the blocks. An estimate uniform in the support prevents a nonzero formal expansion from becoming too small after evaluation.

1 228 共通の尺度 / Common scales
数体と許容する素点、線形の高さを持つ有限個の行を精度より先に固定します。積には行の積を使えばよく、精度を上げても行を際限なく追加する必要がありません。
Fix the number field, allowed places and finitely many rows of linear height before choosing precision. Products use pairwise products of rows. Improving precision need not enlarge this list.

2:1 886 低い部分語複雑度 / Low factor complexity
長い接頭語に同じ部分語が繰り返し現れます。重なる部分を周期的に延長し、幾何級数の分母を払うことで、誤差と高さを同じ尺度で管理します。
Repeated factors in long prefixes give periodic extensions of the overlapping portions. Clearing the geometric denominators controls both the height and the error on the chosen scale.

3:1 956 特異な軌道 / Singular orbits
原点に近い正則な軌道上では必要な導関数を座標ごとに表現します。元の点に戻る際には分母を払った式を微分し、零の位数に応じた係数から値を回収します。
Represent each required jet coordinate on the regular tail near zero. Back at the evaluation point, differentiate the cleared equation to the order of vanishing needed to recover the value.

4 399 台に一様な評価 / Uniformity in the support
単数の分数体上で独立な $s$ 行を固定します。最小重みを $a$、高さの上限を $Hn$ とし、指数の箱を広げて境界の寄与を吸収します。下の条件を満たす $t$ ごとに非零の和を下から評価できます。
Fix $s$ rows independent over the unit fraction field. Let $a$ be the least weight and $Hn$ the height bound. Enlarging the exponent boxes absorbs boundary terms. The lower estimate then depends on the rows but no longer on the number of translates.
=t>a+(1+s(s+1))H/\delta\ \Longrightarrow\ \lvert f(n)\rvert>e^{-tn}

5 509 桁数でまとめる / Expanding digit blocks
桁数が固定なら位置 $D_b(m)$ は $m$ の一次式です。重み $m^r$ に有限差分を繰り返すと次数が下がり、区間内部の項が消えて両端の分母が残ります。
Within one digit length the position is affine in $m$. Finite differences reduce the degree of the weight $m^r$. Telescoping removes the interior terms but retains the endpoint denominators.

6:5 664 最大の底の極 / The first available pole
最大の底を $b$ とします。小さい底 $c$ で分母が一致するなら重みは元の $b$ 倍または $b/c$ 倍です。どちらも固定幅を越えるため、指数的な大きさだけでは同順位の項も区別できます。
For a smaller base $c$, equality of denominators forces the weight to increase by a factor of $b$ or $b/c$. Both exceed one. At large weights neither collision fits inside a fixed additive offset.

7 1440 反転の符号化 / Encoding reversals
整数内部の桁は保ち、桁数ごとに列挙順だけを反転します。有限個のラベルを区別する接頭語を選ぶと、零行と各単位ベクトルに対応するパターンが有界間隔で再現します。
Reverse the order of integers of a fixed length without reversing their digits. Prefixes separating a finite selection of labels ensure bounded gaps between occurrences of the zero pattern and each singleton pattern.

8:6,7 715 主部による分離 / Separation by principal parts
次数最小の関係を仮定し、関与する最大の底で一次変分を取ります。区間ごとに行列がフルランクになることから偏微分との組合せが非零となる位置を選べます。そこで現れる主部は他の項から相殺できません。
Vary a minimal-degree relation at the largest active base. Window rank supplies a position where the pairing with the partial derivatives is nonzero. Its principal part cannot be cancelled by any other term.

9:4,8 790 数値評価への移行 / Transfer to numerical values
精度を選ぶ前に共通分母を決めます。二つの近似の差に一様評価を適用して各重みまでの展開を安定化します。評価値があらゆる指数より小さければ形式的な係数もすべて消え、独立性に反します。
Choose the common denominator before precision. The uniform estimate on differences stabilizes each weight cutoff. Superexponential smallness would force all formal coefficients to vanish, contradicting independence for a surviving coefficient.
= \max_{j,\mu}\lvert b_{j\mu}(n)\rvert\ge e^{-Dn}\ \Longrightarrow\ \left\lvert\sum_j\kappa_jP_{j,n}(\mathbf C)\right\rvert\ge e^{-An}

10:2,3,9 100 定理Aの特殊化 / Specializing Theorem A
二つの係数体の合成体を比較体に埋め込みます。係数を固定すれば非零係数は十分大きな尺度で下界を満たすので、定理Dにより多項式関係が排除されます。
Embed the two coefficient fields together in the comparison field. A fixed nonzero coefficient eventually meets the threshold in Theorem D, ruling out every nonzero polynomial relation.

11:10 114 曲線の周期を加える / Adjoining curve periods
曲線の周期が生成する体に、一つの素点に関する定理を適用します。この体と右辺の体は linearly disjoint なので、円周率を独立な変数として加えられます。
Use the single-place theorem for the curve-period field. Linear disjointness from the right-hand field lets the transcendental period $\pi$ enter as an additional independent coordinate.

12:9 1440 反転条件の必要性 / Necessity of window rank
列が線形従属になる区間をいくらでも長く取れるなら、有限個の行型から共通の消去関係を取り出せます。モーメントで残りを補正し、動く係数の下界に反する関係を作ります。
Arbitrarily long deficient windows admit a common annihilator after passing to a subsequence of the finitely many row types. The moments correct the residual part and produce a violation of the moving bound.

13:10 1363 近似指数への帰結 / Exact exponents
相対部分空間定理で摂動項に許す体に、チャンパーノウン定数を含めます。体の共通部分を計算すると、円周率との和はこの体に属さないので、剰余行列の系を適用できます。
Place the constants in the perturbation field of the relative theorem. The field intersection keeps the sum with $\pi$ outside that field, so the remainder-matrix corollary applies.
`,{
  "1":["共通の尺度で表現された数は積を取っても表現できる。","Representations on a common scale are closed under multiplication.",[["Represented.mul","https://github.com/ixixi/champernowne-independence/blob/13a6b88b734be1eba74dcf8ee4ffb544bcc54598/Champernowne/Core/Scale.lean#L48"]]],
  "2":["線形複雑度の数字列の値は比較体に入る。","Values of linear-complexity words belong to the comparison field.",[["Digits.IsDigitSeries.represented","https://github.com/ixixi/champernowne-independence/blob/13a6b88b734be1eba74dcf8ee4ffb544bcc54598/Champernowne/Digits/Representation.lean#L142"]]],
  "3":["途中の反復点に極があっても、仮定を満たす Mahler 関数の値はこの形で表せる。","The specified Mahler values admit representations even when intermediate iterates are poles.",[["IsMahlerValue.represented","https://github.com/ixixi/champernowne-independence/blob/13a6b88b734be1eba74dcf8ee4ffb544bcc54598/Champernowne/Values/Mahler.lean#L60"]]],
  "4":["単数によるシフトの個数を増やしても指数の損失は有界である。","The exponential loss is bounded independently of the number of unit shifts.",[["Support.two_sided","https://github.com/ixixi/champernowne-independence/blob/13a6b88b734be1eba74dcf8ee4ffb544bcc54598/Champernowne/Support/TwoSided.lean#L47"]]],
  "5":["一つの桁数区間の寄与は両端で評価した有理関数の差になる。","Each block contributes a difference of rational expressions at its endpoints.",[["Blocks.rationalBlock_eq","https://github.com/ixixi/champernowne-independence/blob/13a6b88b734be1eba74dcf8ee4ffb544bcc54598/Champernowne/Blocks/Finite.lean#L86"]]],
  "6":["最大の底の初端の極は重みの有界幅内では他の項と衝突しない。","The initial pole at the largest base is unique within a bounded weight offset.",[["Blocks.first_collision","https://github.com/ixixi/champernowne-independence/blob/13a6b88b734be1eba74dcf8ee4ffb544bcc54598/Champernowne/Blocks/Collision.lean#L35"],["Transfer.TwoFour.match_iff","https://github.com/ixixi/champernowne-independence/blob/13a6b88b734be1eba74dcf8ee4ffb544bcc54598/Champernowne/Transfer/TwoFour.lean#L76"]]],
  "7":["構成した反転マスクを有限個選ぶと、ある幅が存在し、十分先のどの連続区間でも、その幅で切り出した行列の列は定数列を含めて線形独立になる。","Each finite selection of coded masks has full rank on bounded windows.",[["codeMask_fullRank","https://github.com/ixixi/champernowne-independence/blob/13a6b88b734be1eba74dcf8ee4ffb544bcc54598/Champernowne/Order/Code.lean#L129"]]],
  "8":["各区間での行列のランク条件の下でブロックの形式級数は所定の分数体上で代数的に独立である。","Window rank implies formal independence over the specified fraction field.",[["Blocks.series_independent","https://github.com/ixixi/champernowne-independence/blob/13a6b88b734be1eba74dcf8ee4ffb544bcc54598/Champernowne/Blocks/Pole.lean#L105"]]],
  "9":["固定の台と高さ制約の下で、係数が残れば評価値には指数的下界がある。","For fixed support and height data a surviving coefficient forces an exponential lower bound.",[["Transfer.stable_difference","https://github.com/ixixi/champernowne-independence/blob/13a6b88b734be1eba74dcf8ee4ffb544bcc54598/Champernowne/Transfer/Stable.lean#L28"],["theoremD","https://github.com/ixixi/champernowne-independence/blob/13a6b88b734be1eba74dcf8ee4ffb544bcc54598/Champernowne/Main/Moving.lean#L20"]]],
  "10":["底を2以上の整数全体にわたって動かすと、チャンパーノウン定数の族は、指定した数字列の値と Mahler 関数の値が生成する体上で代数的に独立である。","The concatenation constants for all integer bases are independent over the digit and Mahler fields together.",[["DM_le_B","https://github.com/ixixi/champernowne-independence/blob/13a6b88b734be1eba74dcf8ee4ffb544bcc54598/Champernowne/Main/Independence.lean#L19"],["theoremA_classical","https://github.com/ixixi/champernowne-independence/blob/13a6b88b734be1eba74dcf8ee4ffb544bcc54598/Champernowne/Main/Independence.lean#L32"],["theoremA","https://github.com/ixixi/champernowne-independence/blob/13a6b88b734be1eba74dcf8ee4ffb544bcc54598/Champernowne/Main/Independence.lean#L35"]]],
  "11":["$\\pi,C_2,C_4,C_{10}$ は同じ係数体上で代数的に独立である。","The tuple $\\pi,C_2,C_4,C_{10}$ is algebraically independent over the same field.",[["period_independent","https://github.com/ixixi/champernowne-independence/blob/13a6b88b734be1eba74dcf8ee4ffb544bcc54598/Champernowne/Main/Period.lean#L19"],["pi_two_four_ten","https://github.com/ixixi/champernowne-independence/blob/13a6b88b734be1eba74dcf8ee4ffb544bcc54598/Champernowne/Main/Period.lean#L49"]]],
  "12":["全モーメントを含む族では一定幅の区間での列の独立性と、係数を動かしたときの下界評価が同値である。","With every moment present the window condition is equivalent to the moving estimate.",[["theoremE","https://github.com/ixixi/champernowne-independence/blob/13a6b88b734be1eba74dcf8ee4ffb544bcc54598/Champernowne/Order/TheoremE.lean#L14"]]],
  "13":["すべての正次数で $w_d(\\pi+C_b)=d$ が成り立つ。","One has $w_d(\\pi+C_b)=d$ in every positive degree.",[["oldInclusion","https://github.com/ixixi/champernowne-independence/blob/13a6b88b734be1eba74dcf8ee4ffb544bcc54598/Champernowne/Old/Inclusion.lean#L75"],["pi_add_moment_exact","https://github.com/ixixi/champernowne-independence/blob/13a6b88b734be1eba74dcf8ee4ffb544bcc54598/Champernowne/Old/Exact.lean#L91"]]]
});
Proofs.highlight('champer',[
  ["11","円周率と三つの底","Pi and three bases","二進、四進、十進の定数に円周率を加えた四つ組にも同じ独立性が成り立ちます。","The independence statement includes the binary, base-four and decimal constants together with pi.","\\pi,\\ C_2,\\ C_4,\\ C_{10}"],
  ["12","整数の列挙順を変える","Reversing blocks","桁数ごとに昇順と降順を選ぶとき、全モーメントを含む族に対する定理Dの下界を一定幅の区間から得られる行列のランクで特徴づけます。","For reversals within each digit length, window rank characterizes the moving estimate with all moments included. Necessity for independence alone is left open."],
  ["13","和の近似指数","Approximation of a sum","チャンパーノウン定数については各次数で近似指数が有限であることを示し、円周率との和についてはその近似指数を決定します。","The exponents are finite in each degree for the constant alone. Adding pi gives an exact value.","w_d(\\pi+C_b)=d"]
]);

Proofs.add('tails','bfb32890d82dadf34d5ba910901327725636ceb9',{"tails":"paper/main.tex"},String.raw`
代表積には二次体のノルムを使い、対数には因子の新しい素数を使います。二つの経路が交わるのは、対数差の独立性を積の生成体上に持ち上げる段階です。
The product argument uses a quadratic norm. The logarithm argument uses a new prime for each factor. They meet when independence of the differences is transferred to the field of representatives.

1 230 先頭因子の分離 / Removing a factor
共役 $\alpha=\gamma^{-1}$ とトレースの整数性から $a_n=1-\alpha^n+\alpha^{2n}$ を得ます。正の収束積を一段ずらすと、対数の差に因子一つだけが残ります。
The conjugate $\alpha=\gamma^{-1}$ and the integral trace give $a_n=1-\alpha^n+\alpha^{2n}$. Shifting the positive convergent product by one step leaves just one factor in the difference of logarithms.
=M_m=a_m M_{5m},\quad Y_{d,r}-Y_{d,r+1}=\log a_{d5^r}

2:1 334 1の冪根での障害 / Obstruction at roots of unity
最短の関係と五乗置換した関係から一項を消去します。残りも消えるには乗数の比が有理関数の五乗置換による商となる必要があり、1の冪根での位数を追うと矛盾します。
Eliminate a term between a minimal relation and its fifth-power shift. For all remaining terms to cancel, a ratio of multipliers would have to be a rational coboundary. Orders at roots of unity obstruct that identity.

3:1 425 有限シフトとノルム / Finite shifts and norms
仮定した関係の倍数を数えると単項式の箱の像は低次元です。そこで補間し、有限シフトで打切り長を変えずに消滅次数を稼ぎます。1の冪根での障害を有限積に適用して非零性を確保すると、共役との積が絶対値1未満の非零整数になります。
Multiples of a putative relation force a dimension deficit in a box of monomials. Interpolate, then use a finite shift to raise the vanishing order without increasing truncation length. The roots-of-unity obstruction for truncations ensures nonvanishing. The bound on the conjugate makes the nonzero integer norm smaller than one.
= \dim V\le (D+1)^s-(D-h+1)^s

4:1 277 積の係数体 / The product field
切断した積と残りの因子に異なる高さ制約を使い、積の値が摂動項に許された体 $E$ に属することを示します。関連論文の分離定理をその部分体 $K_0$ に制限します。
Use different height bounds for the initial product and its tail approximation to put every product in the perturbation field $E$. Restrict the companion separation theorem to its subfield $K_0$.

5 521 初出の素数 / Primitive prime divisors
最初の二項には2と3を使います。以降は円分因子から二次単数の位数が $6m$ になる素数を取り、より早い項にその素数が現れる可能性を排除します。
Use 2 and 3 for the first two terms. Thereafter a cyclotomic factor gives a prime at which the quadratic unit has order $6m$, excluding divisibility at any earlier index.

6:5 603 付値から独立性へ / From valuations to independence
有理係数の関係の分母を払い指数関数を取ります。最大添字に初出の素数の付値は、その添字の係数を零にします。指数関数の値が代数的なので、ここで対数の独立性定理を適用できます。
Clear denominators and exponentiate a rational relation. Valuation at the new prime for the greatest index forces its coefficient to vanish. The logarithm theorem applies because the exponentials of these differences are algebraic.

7:1,4,6 635 係数体の拡張 / Extending scalars
差の単項式を曲線の周期が生成する体の元と見ます。二つの体が linearly disjoint であることから、その線形独立性を摂動項が属する体に移し、異なる列や位置を同一視せずに差の族の独立性を得ます。
View monomials in the differences as elements of the curve-period field. Disjointness preserves their linear independence over the perturbation field, including all distinct row and time labels.

8:7 654 端点への交換 / Endpoint exchange
他の全成分の生成体上で差が超越的なら、両端の少なくとも一方も超越的です。有限回の交換をコンパクト性で同時化します。同じ点を二度選べないので、右端を選んだ後は右端しか選べません。
If a difference is transcendental over the other entries, at least one endpoint is too. Compactness globalizes the finite exchanges. Repetition is impossible, so a right choice forces all later choices in that row to be right choices.

9:3,8 77 代表積との合流 / Adjoining representatives
選んだ端点は $K_0$ 上で独立です。代表積の単項式を先にまとめて係数とすれば、その係数が零になるのは元の多項式が零の場合だけです。
The selected endpoints are independent over $K_0$. Collect the monomials in the representative products as coefficients. Independence of the representatives makes a nontrivial coefficient survive.

10:9 89 欠損の総和 / Summing deficits
時刻を固定すると各積は代表積の非零代数倍です。したがってその時刻の欠損はそこで除いた対数の個数以下です。列ごとに一度しか除けないので総和も抑えられます。
At any time each product is a nonzero algebraic multiple of its representative. Its time slice loses at most as many dimensions as there are omissions at that time. Each row contributes at most once.
= \sum_{r\ge0}(2s-h_r)\le s

11:7 757 閾値ごとの係数体 / Decomposing coefficient fields
ノルムの素数付値を対数空間の線形汎関数として使います。初出素数に関する三角性が、係数体を拡張する際に新しく必要な差を特定します。
Prime valuations of norms act as linear functionals on logarithms. Triangularity at the primitive primes identifies exactly which differences need to be adjoined at each threshold.

12:3,8,11 874 全閾値での選択 / One choice for all cutoffs
大きい添字から差を端点に交換します。小さい添字の差がまだ係数として使える順序なので、各閾値で必要な独立性を同時に保てます。有限条件を再びコンパクト性でまとめます。
Exchange larger indices first. Smaller differences are still available as coefficients when the larger endpoints are chosen. Impose the resulting finite independence conditions for every cutoff and apply compactness again.

13:12 146 二つの候補の少なくとも一方で5個の数が代数的に独立になる / The five-number alternative
最初の列の二時刻のうち一方は必ず残ります。閾値1の係数体には単数の対数や指定の周期が入るので、同じ添字で任意の代数的単数による倍率と対数の枝も許されます。
One of the first two times in the first row survives. The threshold-one field contains the prescribed periods and logarithms of units, so the same index also works for every algebraic unit multiplier and logarithm branch.
`,{
  "1":["隣接する二つの対数の差は代数的数の対数である。","Adjacent logarithms differ by a logarithm of an algebraic number.",[["M_step","https://github.com/ixixi/rounded-power-logarithmic-tails/blob/bfb32890d82dadf34d5ba910901327725636ceb9/TailProof/Products/Floor.lean#L154"],["Y_diff","https://github.com/ixixi/rounded-power-logarithmic-tails/blob/bfb32890d82dadf34d5ba910901327725636ceb9/TailProof/Products/Floor.lean#L177"]]],
  "2":["異なる代表添字の積関数は有理関数係数の多項式関係を持たない。","The product functions for distinct representatives satisfy no polynomial relation over rational functions.",[["functionAI_ratFunc","https://github.com/ixixi/rounded-power-logarithmic-tails/blob/bfb32890d82dadf34d5ba910901327725636ceb9/TailProof/Products/Function.lean#L123"]]],
  "3":["代表積 $M_d$ は代数的数上で同時に代数的独立である。","The representatives $M_d$ are jointly independent over the algebraic numbers.",[["productAI_finite","https://github.com/ixixi/rounded-power-logarithmic-tails/blob/bfb32890d82dadf34d5ba910901327725636ceb9/TailProof/Products/Value.lean#L16"],["productAI","https://github.com/ixixi/rounded-power-logarithmic-tails/blob/bfb32890d82dadf34d5ba910901327725636ceb9/TailProof/Products/Value.lean#L35"]]],
  "4":["各列を代表する積が生成する体と、曲線の周期が生成する体は linearly disjoint である。","The representative field is linearly disjoint from the curve-period field.",[["product_mem_field","https://github.com/ixixi/rounded-power-logarithmic-tails/blob/bfb32890d82dadf34d5ba910901327725636ceb9/TailProof/Products/Orbit.lean#L80"],["productSeparation","https://github.com/ixixi/rounded-power-logarithmic-tails/blob/bfb32890d82dadf34d5ba910901327725636ceb9/TailProof/Arithmetic/DiffFinal.lean#L14"]]],
  "5":["各 $B_m$ にはそれ以前の項を割らない素因子がある。","Each $B_m$ has a prime divisor absent from all earlier terms.",[["newPrime","https://github.com/ixixi/rounded-power-logarithmic-tails/blob/bfb32890d82dadf34d5ba910901327725636ceb9/TailProof/Arithmetic/Prime.lean#L50"]]],
  "6":["因子の対数は代数的数上で代数的に独立である。","The factor logarithms are algebraically independent over the algebraic numbers.",[["independent_logs","https://github.com/ixixi/rounded-power-logarithmic-tails/blob/bfb32890d82dadf34d5ba910901327725636ceb9/TailProof/Arithmetic/DiffK.lean#L108"],["logFactorAI","https://github.com/ixixi/rounded-power-logarithmic-tails/blob/bfb32890d82dadf34d5ba910901327725636ceb9/TailProof/Arithmetic/DiffBase.lean#L12"]]],
  "7":["隣接差は積の値を含む、摂動項に許された体の上でも独立である。","The differences remain independent over the perturbation field containing the products.",[["differences","https://github.com/ixixi/rounded-power-logarithmic-tails/blob/bfb32890d82dadf34d5ba910901327725636ceb9/TailProof/Arithmetic/DiffFinal.lean#L20"],["differences_over_orbit","https://github.com/ixixi/rounded-power-logarithmic-tails/blob/bfb32890d82dadf34d5ba910901327725636ceb9/TailProof/Arithmetic/DiffFinal.lean#L25"]]],
  "8":["独立な差から独立な端点を選べ、各列で未選択の位置は高々一つである。","Independent differences admit independent endpoints missing at most one position per row.",[["independentEndpoints","https://github.com/ixixi/rounded-power-logarithmic-tails/blob/bfb32890d82dadf34d5ba910901327725636ceb9/TailProof/Choice/Select.lean#L68"],["omittedTimes","https://github.com/ixixi/rounded-power-logarithmic-tails/blob/bfb32890d82dadf34d5ba910901327725636ceb9/TailProof/Choice/Select.lean#L120"]]],
  "9":["各列から高々一つの対数を除けば、全代表積と残りの対数が同時に独立になる。","All representatives and the retained logarithms are jointly independent after at most one omission per row.",[["joint","https://github.com/ixixi/rounded-power-logarithmic-tails/blob/bfb32890d82dadf34d5ba910901327725636ceb9/TailProof/Arithmetic/DiffFinal.lean#L32"]]],
  "10":["$s$ 列の超越次数の欠損は全時刻を通じて高々 $s$ である。","The total transcendence-degree deficit over all times is at most $s$ for $s$ rows.",[["totalDeficit","https://github.com/ixixi/rounded-power-logarithmic-tails/blob/bfb32890d82dadf34d5ba910901327725636ceb9/TailProof/Deficit/Total.lean#L77"]]],
  "11":["閾値を上げた体は初期の差を添加することで得られる。","The field at a higher cutoff is obtained by adjoining initial differences.",[["mixedField_eq","https://github.com/ixixi/rounded-power-logarithmic-tails/blob/bfb32890d82dadf34d5ba910901327725636ceb9/TailProof/Coefficients/Decomposition.lean#L138"]]],
  "12":["すべての閾値で同じ除外位置を使うことができる。","One choice of omissions works for every threshold.",[["orderedEndpoints","https://github.com/ixixi/rounded-power-logarithmic-tails/blob/bfb32890d82dadf34d5ba910901327725636ceb9/TailProof/Ordered/Select.lean#L112"],["orderedJoint","https://github.com/ixixi/rounded-power-logarithmic-tails/blob/bfb32890d82dadf34d5ba910901327725636ceb9/TailProof/Ordered/Final.lean#L69"]]],
  "13":["$m=1,5$ の少なくとも一方で指定した5個の数は代数的に独立である。","At least one of the indices $1,5$ gives the independent five-tuple.",[["fiveIndependent","https://github.com/ixixi/rounded-power-logarithmic-tails/blob/bfb32890d82dadf34d5ba910901327725636ceb9/TailProof/Five/Final.lean#L23"]]]
});
Proofs.highlight('tails',[
  ["10","同じ時刻で全列が独立になる","A common time for all rows","任意の $s$ 列について、最初の $s+1$ 時刻のどこかで積と対数の全 $2s$ 個が同時に独立になります。","For any $s$ rows, all $2s$ products and logarithms are independent at some common time among the first $s+1$ times."],
  ["12","一つの選択を繰り返し使う","A choice that survives larger fields","任意の列集合 $R$ に対して除外を固定できます。閾値 $N$ で下の条件を満たす未除外の対数は $E L_{R,N}$ 上で独立です。","For any row set $R$ fix the omissions once. At threshold $N$ the retained logarithms satisfying this condition are independent over $E L_{R,N}$.","d5^{\\max(r-1,0)}\\ge N"]
]);

Proofs.add('relative','7a42a1c431265cfc3baaa4bc9e0f1943c7aac990',{"relative":"paper/main.tex"},String.raw`
近似が良すぎる列から一つの実部分空間を抽出します。同じ空間で、重みの不等式が基底ごとの予算を与え、階数落ちが必要な誤差行をその基底に入れられることを保証します。
Extract a real plane from a sequence violating the desired estimate. On this same plane a weight inequality controls each basis, and a rank defect makes room in a basis for all the necessary error rows.

1 341 極限平面の抽出 / Extracting a limiting plane
可算個の関係について対角的に部分列を選び、有限次数の単項式が張る空間の次元を比較します。相対的な次元増加の小さい段階で補小行列式を最大化し、一つの座標表示を固定します。
Stabilize countably many relations along a diagonal subsequence. Compare dimensions of successive monomial spans. At a stage of small relative growth a maximal complementary minor fixes one chart for the lift.

2 584 二段階の高さ / Two height scales
第一群の次数と高さを先に固定します。置き換える列を選び、共役を加えても全列の高さの損失を共通に抑えます。部分空間定理の例外空間に入る場合は次元を下げます。
Fix the degree and height data of the first block. Choose replacement columns and control their joint height after adding conjugates. Membership in an exceptional subspace of the projective theorem lowers dimension.

3:2 633 係数体を分離する / Separating the coefficient fields
乗法写像の核に非零テンソルがあると仮定し、右側の有限個の係数を共通分母で同時近似します。関係式は評価を任意に小さくしますが、左側の独立な係数に対するスカラー評価がこれを禁じます。
Given a nonzero tensor in the kernel of multiplication, approximate its finitely many right coefficients with a shared denominator. The relation gives arbitrary precision, contradicting the scalar lower bound for the independent left coefficients.
= \Omega\otimes_{\overline{\mathbb Q}} E\hookrightarrow\mathbb C

4:3 651 二つの埋め込み / Splitting the embeddings
二つの体が linearly disjoint なので、合成体の元をテンソルの分数として扱えます。極限平面の座標は右に入れます。これで数値代入の偶然の従属と形式的な階数を切り分けられます。
Disjointness expresses elements of the compositum as fractions of tensors. Put plane coordinates on the right. Rank can now be tested before numerical evaluation introduces additional dependencies.

5:1,2,4 689 重みと階数の同時制約 / Simultaneous constraints
形式的な基底の行列式を展開して主要項を保持します。正の重みを持つ誤差行と成長指数が1未満の座標だけで基底を作れるなら、余因子評価がスカラー下界に反します。ここで $B$ は任意の座標基底です。
Retain the leading term of the formal basis determinant. If positive-weight errors and coordinates growing below exponent one spanned the plane, a cofactor estimate would violate the scalar bound. Here $B$ is any coordinate basis.
= \sum_{i\in I}\lambda_i+\sum_{j\in J}(1-t_j)+\sum_{j\in B}(t_j-\beta_j)\le r

6:4 939 実平面への降下 / Real descent
小行列式の非消滅を保存しながら、有限個の係数が満たす関係を実閉体上へ特殊化します。複素共役に関する閉性により、実部と虚部を別々の条件として扱えます。
Specialize relations on finitely many coefficients to a real closed field while preserving a nonzero minor. Closure under conjugation allows separate conditions on the real and imaginary parts.

7:5,6 987 全分子に一様な下界 / All numerators at once
大きい誤差の行を捨てても正の指数差が残ります。低成長座標を消した部分空間では補助変数も消えます。階数落ちと実検査により残った誤差行を基底に入れると、重み不等式が指数差を否定します。$\Pi$ は指定素数の因子を除いた座標の積で零座標の寄与は1です。
Discard large error rows while retaining positive exponent slack. Killing the slow coordinates also kills the auxiliary variables. Rank loss and the real test fit all surviving errors into a basis. The weight bound contradicts the slack. In $\Pi$ strip the chosen primes and count a zero coordinate as one.
= \Pi(q)\Pi(h)\Pi(p)\prod_i\lvert(Xq+Yh+b-p)_i\rvert\ge H^{n-\epsilon}

8:6 1117 複素検査との差 / A strict difference
$X=xI+x^2J$ とし $J$ を直角回転とします。形式的な行列式の係数を消すと Plücker 関係式は平方和の消滅に帰着し、実数なら全小行列式が消えます。一方、複素固有方向が反例を与えます。
Take $X=xI+x^2J$ for a quarter turn $J$. Vanishing coefficients reduce the Plücker relation to a sum of squares. Over the reals this forces every minor to vanish. A complex eigenline instead gives a counterplane.
=p_{13}^2+p_{14}^2=0

9:3,7 1028 剰余行列 / Remainder matrices
$(Z-x)^n$ による剰余を $x$ での導関数に書き換えます。独立な多項式の Wronskian は標数零で恒等的には消えず、分離から従う超越性により評価点でも消えません。
Convert reduction modulo $(Z-x)^n$ to evaluation of jets. In characteristic zero the Wronskian of independent polynomials is nonzero. Transcendence from separation prevents it vanishing at the evaluation point.

10 207 曲線の周期への特殊化 / Curve periods
ライブラリから曲線の周期に関する射影的定理を取り込み、正規化を合わせます。一次元の場合を積公式で補うことで一般論への入力が揃います。
Import the projective theorem for curve periods and align its normalization with the scalar estimates. The product formula supplies the one-dimensional case.

11:9,10 1086 すべての次数の指数 / Every degree bound
階乗級数の値は摂動項に許す体に入り、円周率は分離により外に残ります。一行のべきの行列に適用し、定数項を含む高さで上界を得ます。逆向きは鳩の巣原理で与えられます。
The factorial series belongs to the perturbation field while disjointness keeps pi outside. Apply the single power row and bound height including the constant term. Pigeonholing yields the opposite inequality.

12:7 1216 同時最適性 / Simultaneous sharpness
平行移動を零とし、全行列に斉次下界を仮定します。重み付きの箱で鳩の巣原理を使うと各誤差に上界が付きます。積の下界が全因子を同時に飽和させるため、素数集合を後から選べます。
Set the shift to zero and assume the homogeneous bound for the full matrix. Weighted boxes give simultaneous upper bounds by pigeonholing. The product bound forces every factor to saturate, allowing the prime set to be chosen afterwards.
`,{
  "1":["安定化した部分列上で有限次数のブロックを同じ平面に持ち上げられる。","Stabilization gives a common plane for the bounded-degree blocks.",[["stabilize_inputs","https://github.com/ixixi/relative-subspace-approximation/blob/7a42a1c431265cfc3baaa4bc9e0f1943c7aac990/OrbitProof/Filtration/Result.lean#L19"],["filtered_plane","https://github.com/ixixi/relative-subspace-approximation/blob/7a42a1c431265cfc3baaa4bc9e0f1943c7aac990/OrbitProof/Filtration/Result.lean#L55"]]],
  "2":["スカラー評価の閾値は第二群の変数や係数より先に選べる。","The scalar threshold precedes the second block of variables and coefficients.",[["scalarEstimate","https://github.com/ixixi/relative-subspace-approximation/blob/7a42a1c431265cfc3baaa4bc9e0f1943c7aac990/OrbitProof/Estimates/Scalar.lean#L34"]]],
  "3":["$\\Omega$ と $E$ は代数的数上で linearly disjoint である。","The fields $\\Omega$ and $E$ are linearly disjoint over the algebraic numbers.",[["separation_of_scalar","https://github.com/ixixi/relative-subspace-approximation/blob/7a42a1c431265cfc3baaa4bc9e0f1943c7aac990/OrbitProof/Algebra/Separation.lean#L83"],["separationFull","https://github.com/ixixi/relative-subspace-approximation/blob/7a42a1c431265cfc3baaa4bc9e0f1943c7aac990/OrbitProof/Algebra/Full.lean#L12"]]],
  "4":["合成体の形式的な像では $\\Omega$ を左、$E$ を右に置ける。","The formal embedding places $\\Omega$ on the left and $E$ on the right.",[["sharp_left","https://github.com/ixixi/relative-subspace-approximation/blob/7a42a1c431265cfc3baaa4bc9e0f1943c7aac990/OrbitProof/Algebra/Sharp.lean#L100"],["sharp_right","https://github.com/ixixi/relative-subspace-approximation/blob/7a42a1c431265cfc3baaa4bc9e0f1943c7aac990/OrbitProof/Algebra/Sharp.lean#L118"]]],
  "5":["同じ実平面で重み不等式が成り立ち、正の重みを持つ行はフルランクにならない。","One real plane supports the weight bound and a rank defect for all positively weighted rows.",[["weightAndRank","https://github.com/ixixi/relative-subspace-approximation/blob/7a42a1c431265cfc3baaa4bc9e0f1943c7aac990/OrbitProof/Estimates/WeightPlus.lean#L12"],["WeightBound.rankForm","https://github.com/ixixi/relative-subspace-approximation/blob/7a42a1c431265cfc3baaa4bc9e0f1943c7aac990/OrbitProof/Estimates/RankForm.lean#L67"]]],
  "6":["実係数での数値検査と右側の実平面に対する形式的検査が同値になる。","The numerical real test is equivalent to the formal test on right real planes.",[["realTests_iff","https://github.com/ixixi/relative-subspace-approximation/blob/7a42a1c431265cfc3baaa4bc9e0f1943c7aac990/OrbitProof/RealPlanes/Final.lean#L59"]]],
  "7":["実行列式条件の下で積の下界はすべての整数分子に一様である。","The real determinant test yields a product bound uniform in all integer numerators.",[["R0Real.parameters","https://github.com/ixixi/relative-subspace-approximation/blob/7a42a1c431265cfc3baaa4bc9e0f1943c7aac990/OrbitProof/RealPlanes/Final.lean#L62"]]],
  "8":["実検査に合格しても複素検査に失敗する二次正方行列がある。","A two-by-two matrix passes the real test but fails the complex test.",[["twist_real","https://github.com/ixixi/relative-subspace-approximation/blob/7a42a1c431265cfc3baaa4bc9e0f1943c7aac990/OrbitProof/RealExample/Final.lean#L18"],["explicit_twist","https://github.com/ixixi/relative-subspace-approximation/blob/7a42a1c431265cfc3baaa4bc9e0f1943c7aac990/OrbitProof/RealExample/Final.lean#L33"]]],
  "9":["$F\\setminus E$ の実数における剰余行列は行列式検査を満たす。","Remainder matrices at real points of $F\\setminus E$ pass the determinant test.",[["wronskian_R0","https://github.com/ixixi/relative-subspace-approximation/blob/7a42a1c431265cfc3baaa4bc9e0f1943c7aac990/OrbitProof/Examples/Numerical.lean#L22"],["shifted_remainders","https://github.com/ixixi/relative-subspace-approximation/blob/7a42a1c431265cfc3baaa4bc9e0f1943c7aac990/OrbitProof/Examples/Applications.lean#L19"]]],
  "10":["曲線の周期が生成する体は必要な射影的部分空間定理を満たす。","The curve-period field satisfies the required projective subspace theorem.",[["periodST","https://github.com/ixixi/relative-subspace-approximation/blob/7a42a1c431265cfc3baaa4bc9e0f1943c7aac990/OrbitProof/Library.lean#L21"],["periodSeparation","https://github.com/ixixi/relative-subspace-approximation/blob/7a42a1c431265cfc3baaa4bc9e0f1943c7aac990/OrbitProof/Library.lean#L24"]]],
  "11":["$\\pi+\\Lambda$ の多項式近似指数はどの正次数でも次数に等しい。","For $\\pi+\\Lambda$ the approximation exponent equals each positive degree bound.",[["power_approximation","https://github.com/ixixi/relative-subspace-approximation/blob/7a42a1c431265cfc3baaa4bc9e0f1943c7aac990/OrbitProof/Examples/Applications.lean#L44"],["explicit_power","https://github.com/ixixi/relative-subspace-approximation/blob/7a42a1c431265cfc3baaa4bc9e0f1943c7aac990/OrbitProof/Corollaries.lean#L15"]]],
  "12":["全行列への仮定の下で、どの座標の指数を弱めても同じ列が反例を与える。","Under the full-matrix hypothesis the same sequence witnesses failure for each weakened coordinate power.",[["optimal","https://github.com/ixixi/relative-subspace-approximation/blob/7a42a1c431265cfc3baaa4bc9e0f1943c7aac990/OrbitProof/Simultaneous/Final.lean#L21"],["R0Real.simultaneous","https://github.com/ixixi/relative-subspace-approximation/blob/7a42a1c431265cfc3baaa4bc9e0f1943c7aac990/OrbitProof/Corollaries.lean#L37"],["Optimal.sharp","https://github.com/ixixi/relative-subspace-approximation/blob/7a42a1c431265cfc3baaa4bc9e0f1943c7aac990/OrbitProof/OptimalFamily/Sharp.lean#L152"]]]
});
Proofs.highlight('relative',[
  ["7","小さい変数を許した近似","Allowing smaller variables","実行列式条件を主行列 $X$ に課すと、$0<\\tau\\le1$ の下で補助変数とすべての整数分子に一様な乗法的下界を得ます。","A determinant condition on $X$ suffices for a uniform multiplicative bound with auxiliary variables and all integer numerators, for $0<\\tau\\le1$.","\\lvert h_j\\rvert\\le H^{1-\\tau}"],
  ["8","実数と複素数の検査を分ける例","Separating the two tests","$x=\\pi+\\Lambda$ としたこの行列では、実平面の検査だけが通ります。","At $x=\\pi+\\Lambda$ this matrix passes the real test and fails the complex one.","X=\\begin{pmatrix}x&-x^2\\\\x^2&x\\end{pmatrix}"],
  ["12","一つの列で鋭さを示す","One sequence witnesses sharpness","全行列が条件を満たし、平行移動がなく、$0<\\tau<1$ のとき、非負の誤差指数の和を $m+k_0(1-\\tau)$ に指定できます。","With the condition on the full matrix, zero shift and $0<\\tau<1$, any nonnegative error weights summing to $m+k_0(1-\\tau)$ can be realized simultaneously."]
]);

