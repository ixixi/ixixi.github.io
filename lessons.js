// Set-up, guided derivation and scope. The same text is available at rest.
const lessons=[
 {id:'returns',tab:['同時近似','Approximation'],title:['無限列の最小倍率','One multiplier for an infinite sequence'],
 setup:['x = 3/2 とし、その逆数を繰り返し2乗した列 2/3, 4/9, 16/81, … を考えます。最初の有限個だけなら、分母の公倍数を掛ければすべて整数です。無限個を同じ正整数 q 倍して、どの項も整数から ε 以内にするには、q は最小でいくつ必要でしょうか。','Start with 2/3 and square repeatedly to get 2/3, 4/9, 16/81, … . A common denominator makes any finite prefix integral. For the infinite sequence, how large must a single positive integer q be to bring every product within ε of an integer?'],
 formula:'E(q) = maxᵢ ‖q(2/3)<sup>2ⁱ</sup>‖　　R(t) = min {q ≥ 1 ∶ E(q) ≤ ε}　　ε = e<sup>−t</sup>',
 key:['‖y‖ は y に最も近い整数までの距離です。E(q) はその最大値。積が 1/2 以下になった後は 0 が最寄りの整数で、距離は減る一方なので、そこで計算を終えられます。','‖y‖ is the distance to the nearest integer. E(q) takes the maximum. Once a product is at most 1/2, zero is a nearest integer and all later distances decrease. We can stop there.'],
 result:['必要な倍率 R(t) が (1/ε)ᵅ 程度で増えるなら、log R(t)/t は α に近づくはずです。ところがこの例では、ε を小さくしても一つの値に収束しません。約3.536から約4.536までのどの値にも、そこへ近づく精度の列があります。論文24は、任意の有理数 x > 1 と整数 g ≥ 2 に対して、指数 1, g, g², … の場合のこの区間を決定しています。','If the least multiplier grew like (1/ε)ᵅ, the ratio log R(t)/t would approach α. Here there is no single limit. Every value from about 3.536 to 4.536 arises along a sequence of precisions. Paper 24 determines the interval for every rational x > 1 and integer g ≥ 2, with exponents 1, g, g², … .'],
 detail:['最後の図は定理の式を描いています。横軸 v を一つ固定し、t = v·2ʲ log 3 として j を増やしたときの極限が縦軸です。1/2 < v ≤ 1、v* = (8 log(3/2) / log 3 − 1)/3。極限は v ≤ v* で 2 + 1/v、それより右で 3 + 1/v。境目 v* の白丸は右からの極限です。t を2倍すると j が1増えて同じ v に戻ります。周期的に繰り返すのは log t に対するこの極限の形です。','The last panel fixes v in (1/2, 1] and takes t = v·2ʲ log 3 as j grows. Write v* = (8 log(3/2) / log 3 − 1)/3. The limiting rate is 2 + 1/v up to and including v*, then 3 + 1/v. At v* the open circle gives the right limit. Doubling t preserves the phase v, giving periodicity on the log t scale.'],
 cues:[['2成分','最小値','誤差を絞る','極限'],['2 entries','Minimum','Tighten','Limit']],
 steps:[
 ['2成分だけでは見落とす','Why two entries miss the maximum','q = 9 では最初の2項が6と4で、冒頭の T(2,3) は出発点に戻ります。それでも4番目は整数から約0.351離れ、ε = 0.34 を超えます。','At q = 9 the first products are 6 and 4. The point on T(2,3) returns to its start. The fourth entry is still about 0.351 from an integer, outside the 0.34 tolerance.'],
 ['ε = 0.34 なら q = 4','At ε = 0.34 the minimum is 4','棒の長さは各項の誤差です。q = 4 では最大でも 1/3 です。q = 1, 2, 3 の最大誤差はいずれも 0.34 を超えます。','Each bar measures one distance. For q = 4 the worst is 1/3. Every smaller positive multiplier has a worst error above 0.34.'],
 ['0.01 の差で4から45へ','From 4 to 45 in a single step','横軸は q、各点は E(q)。許容線を 0.01 下げると q = 4 は外れ、初めて線以下になる点は45まで移ります。','Each dot gives E(q). Lower the line by just 0.01. The point at 4 fails, and the first point on or below the line moves all the way to 45.'],
 ['増加の指数は一つに決まらない','There is no single growth exponent','ε = e⁻ᵗ とします。ここでは定理が与える極限を描きます。精度 t を倍々に増やすと、出発点 v に応じて log R(t)/t の極限が変わります。','Set ε = e⁻ᵗ. This is the limiting curve from the theorem. Double t repeatedly. The limiting value of log R(t)/t depends on the initial phase v.']
 ]},
 {id:'tests',tab:['行列化','Matrix cuts'],title:['行列化とテンソルのランク検査','Certifying matrix ranks across tensor cuts'],
 setup:['テンソルは複数の添字を持つ数表です。添字を行側と列側に分けると行列になります。行列のランクは、線形独立な行を選べる最大数です。どの分け方でもランク2以下であると保証するには、全通りを調べる必要があるでしょうか。','A tensor is an array with several indices. Group some indices into rows and the rest into columns to form a matrix. Rank is the largest number of linearly independent rows. To certify rank at most two for every grouping, must we inspect every one?'],
 formula:'T(i,j,k,l) = [i = j] · [k = l]　　　 i, j, k, l ∈ {0,1}',
 key:['角括弧は条件が真なら1、偽なら0です。16成分のうち1になるのは4か所です。','Brackets equal one for a true condition and zero otherwise. Four of the sixteen entries are ones.'],
 result:['各軸の次元を2以上とします。ランクは切り方で変わりますが、ランク2以下かどうかを全分割で保証するには、選び方を工夫すれば d 軸に対し対数個の検査で足ります。64軸では最小15個です。','Assume each axis has size at least two. A carefully chosen logarithmic number of cuts certifies the bound of two on all cuts of a d-axis tensor. At 64 axes the exact minimum is 15.'],
 cues:[['成分','ランク1','ランク4','検査数'],['Entries','Rank 1','Rank 4','Tests']],
 steps:[
 ['4個の1の位置を追う','Track four nonzero entries','i と j、k と l がそれぞれ一致する成分だけが1です。色は元の添字を表し、次の行列でも同じ成分を追えます。','The entry is one exactly when i equals j and k equals l. Each color identifies an index tuple. Follow the same four entries into the two matrices.'],
 ['行を ij、列を kl にする','Rows ij and columns kl','非零の行は00と11で、内容は同じです。独立なのは1行なのでランクは1です。','Rows 00 and 11 are equal, and the other rows vanish. There is only one independent row, so the rank is one.'],
 ['行を ik、列を jl にする','Rows ik and columns jl','同じ4個の1が対角線に並び、4行が独立になります。最初の検査だけではランク2以下の保証に失敗します。','The same four ones form the identity matrix. All four rows are independent. The first cut alone failed to detect a rank above two.'],
 ['64軸で必要な検査は15個','Exactly 15 tests at 64 axes','上は全分割の数、下は最小検査数です。定理は、どの入力にも通用する検査を先に選べることと、14個では足りないことの両方を示します。','The first count includes every cut. The second is the minimum test count. One fixed list of 15 works for all inputs, and no list of 14 does.']
 ]},
 {id:'tt',tab:['軸順序','Axis order'],title:['テンソルトレインの幅と軸順序','Axis order and tensor-train width'],
 setup:['6個のビットを添字にした表を考えます。A の二つのビットが一致し、B と C でも一致するときだけ値を1にします。軸を順に切った行列のランクの最大値が、この順序のテンソルトレイン（TT）の幅です。幅を小さくできれば、同じ表をより小さい中間行列で表せます。','Consider a table indexed by six bits. It equals one exactly when the two A bits match, the two B bits match and the two C bits match. The largest matrix rank over successive cuts is the tensor-train (TT) width for that order. Smaller width permits smaller intermediate matrices for the same table.'],
 formula:'T = [A₁ = A₂] [B₁ = B₂] [C₁ = C₂]　　　 rank = 2ʳ',
 key:['r は縦線をまたぐペアの数です。各ペアの一致条件は2×2の単位行列なので、またぐたびにランクが2倍になります。','Here r counts the pairs crossing the line. Each split equality contributes a 2×2 identity matrix, doubling the rank.'],
 result:['この例では幅が8から2に下がります。論文01は任意の明示的なTTについて、目標幅が固定で4以下なら適切な順序を多項式時間で探せる一方、5以上では存在判定がNP完全になることを示します。','The width falls from eight to two in this example. For explicit input trains over the fields in Paper 01, a suitable order can be found in polynomial time at fixed width up to four. At any fixed width of five or more, deciding existence is NP-complete.'],
 cues:[['一致条件','3組','並べ替え','最大1組'],['Pairs','3 pairs','Reorder','1 pair']],
 steps:[
 ['弧は一致条件を表す','Each arc is one equality','縦線の左を行、右を列にします。下段には、線をまたぐペアの左側の値をすべて列挙します。','Indices left of the line form rows, those on the right form columns. Below are the possible bit values on the left ends of the split pairs.'],
 ['3組の一致でランク8','Three split pairs give rank eight','中央で切ると行と列はどちらも3ビットです。同じビット列の組だけが1なので、8×8の単位行列になります。','At the middle, rows and columns each use three bits. Only matching strings give one. The matrix is the 8×8 identity.'],
 ['6軸の順序を変える','Reorder the six axes','一致を求める相手どうしを隣に移します。表の定義も成分の値も変えていません。','Move the two indices of each equality next to each other. Neither the equality conditions nor the entries change.'],
 ['すべての位置で最大1組','At most one split at any cut','どこで切ってもまたぐペアは0組か1組です。行列ランクは1か2なので、最大値は2です。','Every cut splits either zero or one pair. Its rank is one or two, so the largest rank is two.']
 ]},
 {id:'error',tab:['近似誤差','Error bounds'],title:['積の項数と近似誤差の限界','How many products reach a target error?'],
 setup:['64ビットの列に含まれる1の個数を m とし、値を cos(πm/2) とする表を考えます。各ビットに依存する実数を掛け合わせた項を k 個足してこの表を近似します。全成分の二乗誤差の和の平方根を、元の表の大きさで割った相対誤差を10％未満にするには、何項が必要でしょうか。','Assign the value cos(πm/2) to a 64-bit string with m ones. Approximate this table by a sum of k products, each with one real factor per bit. Measure relative error by the square root of total squared error divided by the original array’s norm. How large must k be to get below 10%?'],
 formula:'inf E² = 2⁻⁶³ ∑<sub>j=k</sub><sup>63</sup> C(63, j)',
 key:['C(63,j) は63個から j 個を選ぶ組合せの数です。棒の高さはこれを 2⁶³ で割った値です。','C(63,j) counts ways to choose j items out of 63. Divide by 2⁶³ to get each bar height.'],
 result:['下限と最小値は異なります。42項で誤差10％未満は可能ですが、約7.46％という下限そのものには達しません。論文09は d 階一般でこの式と達成条件を証明します。','With 42 terms an error under 10% is feasible, although the infimum of about 7.46% is unattainable. Paper 09 proves the formula and its attainment criterion for general order d.'],
 cues:[['二項係数','誤差','41項','42項'],['Weights','Error','41 terms','42 terms']],
 steps:[
 ['二乗誤差の下限を数え上げる','A formula for the error floor','各棒は正規化した二項係数です。この表では k 番以降の和が二乗誤差の下限と等しくなることを論文で証明しています。','Each bar is a normalized binomial coefficient. The theorem identifies the sum from index k onward with the infimum of squared relative error for this tensor.'],
 ['項を足すと金色の範囲が減る','Adding a term removes a bar','縦線の右にある金色の棒だけを足します。求めたいのは誤差なので、その和の平方根を取ります。','Sum only the gold bars to the right of the cut. Taking a square root converts this squared quantity into a relative error floor.'],
 ['41項では目標に届かない','41 terms cannot reach 10%','金色の総和は約1.129％です。平方根は約10.62％なので、係数をどのように選んでも10％を切れません。','The remaining sum is about 1.129%. Its square root is about 10.62%. No choice of 41 terms can push the error below 10%.'],
 ['42項で初めて10％を切れる','42 terms suffice','41番の棒が和から外れます。残りは約0.557％で、その平方根は約7.46％。初めて10％より小さな誤差が可能になります。','Bar 41 leaves the sum. About 0.557% remains, giving an error floor of 7.46%. This is the first term count for which a fit below 10% exists.']
 ]},
 {id:'cycles',tab:['誘導閉路','Induced cycles'],title:['部分集合の包含関係と誘導閉路','Induced cycles among subsets'],
 setup:['d 元集合の部分集合を点とし、要素一つの追加か削除で移れる点を辺で結びます。ここから点を選んで一周する経路を作り、選んだ点の間に経路以外の辺がないようにします。これが誘導閉路です。多くの辺がある中央の層で、どこまで長くできるでしょうか。','Use subsets of a d-element set as vertices. One insertion or deletion gives an edge. An induced cycle is a closed route whose chosen vertices have no other edges between them. Near the middle layers, where each vertex has many neighbors, how long can such a cycle be?'],
 formula:'d = 4　　 {A} → {A,B} → {B} → {B,C} → … → {A}',
 key:['図では AB は集合 {A,B} を表します。青緑が選ぶ点、金色がたどった辺です。','AB abbreviates the set {A,B}. Teal marks the selected vertices and gold traces the route.'],
 result:['論文14は、集合の大きさ k が d に対して極端に小さくも大きくもなければ、十分大きい d でも k 元集合の一定割合を通れることを示します。小さな輪が描けるだけでは、この割合が0に近づかないことは分かりません。','Paper 14 shows that a positive fraction of all k-subsets can be visited even for large d, provided k/d stays away from zero and one. A small cycle alone cannot rule out that fraction shrinking to zero as the dimension grows.'],
 cues:[['部分集合','2層','辺を追う','余分な辺'],['Subsets','Layers','Trace','Edges']],
 steps:[
 ['4要素の部分集合は16個','Sixteen subsets of four elements','A, B, C, D を含むかどうかは4個のビットで表せます。1ビットだけ異なる点を結んだ4次元立方体の投影です。','Four bits record membership of A, B, C and D. Joining strings that differ by one bit gives this projection of a four-dimensional cube.'],
 ['1元集合と2元集合を選ぶ','Choose two adjacent layers','1元集合を全て、2元集合からは AB, BC, CD, DA を選びます。線が見やすいよう点を移動しても、辺の有無は変わりません。','Keep all singletons and the pairs AB, BC, CD and DA. The vertices move to separate the edges. Their adjacency stays the same.'],
 ['一つ追加して一つ削除する','Alternate insertion and deletion','A に B を加え、次に A を取り除くと B に移ります。同じ操作を繰り返すと8本の辺で一周できます。','Add B to A and then remove A to reach B. Repeat around the selected pairs. The route closes after eight edges.'],
 ['余分な辺がないことを確かめる','Check the induced condition','AB は A と B だけを含みます。他の2元集合でも同様です。同じ層の点は隣接しないので、選んだ8点には輪の8辺だけが残ります。','AB contains only A and B. Each other pair likewise contains just its two neighbors. No same-layer edge exists, so the cycle accounts for all eight edges.']
 ]},
 {id:'mills',tab:['ミルズ数','Mills numbers'],title:['ミルズ数を保つ関数を分類する','Which analytic maps preserve all Mills numbers?'],
 setup:['x > 1 を何度も3乗し、毎回の整数部分が素数になる数をミルズ数と呼びます。この集合 W の全ての点を再び W に移す関数を考えます。どの点の近くでもべき級数で表せる実解析関数に限ると、どんな変換が可能でしょうか。','A Mills number x > 1 gives a prime integer part after every repeated cubing. Call the set of all such numbers W. Which functions send every element of W back into W? We require a real analytic function, locally given by a convergent power series at every point of (1,∞).'],
 formula:'pₙ(x) = ⌊x<sup>3ⁿ</sup>⌋　　 n ≥ 1　　 pₙ(x³) = pₙ₊₁(x)',
 key:['⌊y⌋ は y 以下の最大の整数です。3乗するのは切り捨てる前の実数です。','⌊y⌋ is the greatest integer at most y. Always cube the full real value before taking the integer part.'],
 result:['論文20は、定数でない実解析関数の中では、恒等写像と3乗の反復が全てであることを示します。有限個の素数を出す例の観察から、この逆向きの主張を導くことはできません。','Paper 20 proves the converse. The identity and iterates of cubing exhaust the nonconstant analytic maps preserving W. Observing a finite prefix of primes cannot establish this classification.'],
 cues:[['床関数','候補','添字','分類'],['Floor','Branches','Shift','All maps']],
 steps:[
 ['有限例で整数部分を読む','Read the floor of a real power','1.30638 の3乗は 2.2295…。整数部分の2は素数です。この例は最初の3回だけ成功し、4回目には合成数になります。','Cubing 1.30638 gives 2.2295… with prime floor 2. This decimal passes three tests and fails the fourth. It is a finite example.'],
 ['素数の候補はどう決まるか','Where candidate primes come from','整数部分が2なら次は8以上27未満です。その中の素数が候補で、例の値は11、次に1361へ進みます。','A value in [2,3) cubes into [8,27). The primes in this interval are candidates. The example proceeds to 11 and then 1361.'],
 ['3乗すると先頭が一つ消える','Cubing removes the first test','x³ から始めると最初の検査は x⁹ の整数部分です。元の列で全項が素数なら、先頭を外してもこの性質は保たれます。','Starting at x³ makes the first test the floor of x⁹. If the entire original sequence consists of primes, removing its first entry preserves that property.'],
 ['逆向きまで証明する','Classify every allowed map','恒等写像、3乗、9乗、27乗と続く写像は条件を保ちます。論文の結論は、どのミルズ数にも通用する非定数の実解析関数はこれで尽きることです。','The identity, cubing, ninth power and so on all work. The theorem says that any nonconstant analytic function working for every Mills number must be on this list.']
 ]}
];
