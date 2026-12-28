// Four scenes per lesson. The narration and every control follow the same locale.
const lessons=[
 {id:'tests',tab:['テンソル','Tensor cuts'],title:['同じ8個の数。切り方で何が変わる？','Same eight numbers. Different rank?'],
  hint:['ドラッグで回転','Drag to rotate'],steps:[
  ['色が行を決める','Colors become rows','立方体を左右に分けます。青緑の4個と金色の4個が、これから別々の行に並びます。','Split the cube left to right. Watch the four teal cells move into one row and the four gold cells into another.'],
  ['2行目はすべて2倍','One row predicts the other','上の行を2倍すれば下の行になります。覚える行が1本で済む。このことをランク1と言います。','Double every number in the top row. You get the entire bottom row, so one independent row is enough. The rank is one.'],
  ['同じ立体を別の向きで切る','Change the cut','数字はそのまま。今度は上と下で色を分けます。さっきの表と比べて、どの数字が移動するでしょう？','Put every cell back. This time split the cube into top and bottom layers. The values stay exactly the same.'],
  ['2倍にすると合わない','Doubling fails','2列目に注目。2の2倍は4なのに、下は5です。2行を別々に覚える必要があり、ランクは2になります。','Look at column two. Twice 2 is 4, yet the cell below contains 5. No single multiplier works for every column. The rank is two.']
 ]},
 {id:'tt',tab:['記憶量','Memory'],title:['順番だけで、記憶量はどう変わる？','Can a new order save memory?'],steps:[
  ['ペアの値を照合する','Match each pair','文字ごとに0か1の値が入ります。同じ文字の2つの値が一致するか、左から読みながら確かめます。','Each tile holds a bit, either 0 or 1. Read from the left. The two bits marked A must agree, and likewise for B and C.'],
  ['3つとも覚えておく','Three unfinished pairs','縦線の左にA・B・Cが1つずつ。右の相手と照合するまで3ビット、つまり8通りを区別する必要があります。','Three arcs cross the cut. To check the matching bits on the right you must distinguish all eight possible triples.'],
  ['同じ文字を隣に置く','Bring partners together','文字の並びだけを変えます。ペアを読み終えたら、もうその値を覚えておく必要はありません。','Keep the same matching rules, but put each pair side by side. Once the second copy arrives, you can forget the first.'],
  ['8通りから2通りへ','From eight states to two','どの位置で切っても、またぐペアは最大1組。幅は8から2に下がります。これは順序の効果を示す小さな例です。','Now at most one arc crosses any cut. The largest cut rank, the tensor-train width, falls from eight to two in this example.']
 ]},
 {id:'error',tab:['近似誤差','Best fit'],title:['コイン投げで近似誤差が分かる？','Can coins predict the best fit?'],steps:[
  ['63回のコイン投げ','Toss a fair coin 63 times','横軸は表の回数、棒の高さはその確率です。中央の31回か32回付近に結果が集中します。','Each bar shows the probability of a particular number of heads. Most outcomes cluster near 31 or 32 heads.'],
  ['右側の確率を足す','Count the gold bars','64階の実二値調和テンソルを積の形の項で近似します。項数以上に表が出る確率が、相対誤差の二乗の下限です。','For a real binary harmonic tensor of order 64, the chance of at least k heads is the infimum of the squared relative error with k product terms.'],
  ['41項でもう一歩','Try 41 terms','金色の確率を足して平方根をとると誤差の下限になります。41項ではまだ10%を超えます。','Take the square root of the gold probability to get the error floor. Even with 41 terms it still exceeds 10%.'],
  ['42項で10%を切れる','Cross 10% with 42','もう1項加えると下限が10%を下回り、目標を達成できます。下限そのものにはいくらでも近づけますが、届きません。','One more term puts the infimum below 10%, so the target becomes feasible. The infimum itself can be approached but never attained here.']
 ]},
 {id:'cycles',tab:['誘導路','No shortcuts'],title:['近道を作らず、一周できる？','Can you loop without shortcuts?'],hint:['ドラッグで回転','Drag to rotate'],steps:[
  ['点は集合、線は1手','One change per edge','A・B・C・Dの部分集合は16個。1つ加えるか1つ減らせば移れる点を線で結ぶと、4次元の立方体ができます。','The 16 dots are subsets of A, B, C and D. Join two if one move adds or removes a single letter. This is a projection of a four-dimensional cube.'],
  ['8個の点を選ぶ','Choose eight vertices','1文字の集合4個と、AB・BC・CD・DAを残します。ほかの点は暗く表示しています。','Keep the four single letters and the pairs AB, BC, CD and DA. The other subsets fade into the background.'],
  ['加える、減らす','Add, then remove','AからBを加えてABへ。次にAを外してBへ。これを続けると8個の点を1度ずつ通って元に戻れます。','Start at A. Add B to reach AB, then remove A to get B. Repeat this pattern and the path closes after eight moves.'],
  ['隣以外には移れない','No shortcuts','選んだ点どうしの辺は、輪の上の8本だけ。これが誘導閉路です。論文では、はるかに大きな格子で長い道を作ります。','Every edge between chosen dots lies on the cycle. To skip a neighbor takes more than one change. The paper constructs long paths in much larger lattices.']
 ]},
 {id:'mills',tab:['ミルズ数','Mills numbers'],title:['3乗で、素数の列がどう動く？','What happens when you cube a Mills number?'],steps:[
  ['3乗してから切り捨てる','Cube, then read the floor','x を3乗し、その整数部分が素数かを調べます。次の3乗には小数部分を含む値を使います。','Cube x and read its integer part. Is it prime? Keep the full value, including the fraction, for the next cubing.'],
  ['枝の先も素数になる？','Look down one branch','整数部分が2なら、次は8以上27未満。この範囲の素数が枝の候補です。ここでは11へ進む枝を追います。','A value between 2 and 3 cubes to a value between 8 and 27. The primes there are candidates for the next test. Follow the branch to 11.'],
  ['出発点をずらす','Move the starting point','さらに3乗して整数部分が1361になる枝に注目。最初に x を x³ に替えると、最初の判定だけが抜けます。','Continue along a branch giving 1361. Starting at x³ instead of x skips exactly the first prime test.'],
  ['どの列にも通用する変換','Which maps always work?','図は最初の数段です。無限に成功するすべての数を保つ非定数の実解析的な変換は、3乗の反復に限られます。0回も含みます。','The diagram shows a finite prefix. Across every Mills number, the only nonconstant real analytic maps preserving all tests are repeated cubing, including zero steps.']
 ]},
 {id:'returns',tab:['周期の同期','Clockwork'],title:['全部の針が揃うのはいつ？','When do all the hands line up?'],steps:[
  ['速さの異なる4つの時計','Four different speeds','1周する時間は2、4、16、256。すべての針が真上から動き始めます。次に揃う時刻を探します。','The periods are 2, 4, 16 and 256. All hands start at the top. Look for the first positive time when all four return there.'],
  ['時刻4で2本が揃う','Two return at time 4','最初の時計は2周、次は1周しました。3番目の時計はまだ4分の1周です。','The first hand has completed two turns, the next exactly one. The third has made only a quarter turn.'],
  ['時刻16で3本が揃う','Three return at 16','今度は最初の3本が真上に揃います。でも4本目の針が進んだのは、まだ16分の1周です。','The first three hands are back at the top together. The last one has traveled only one sixteenth of a turn.'],
  ['時刻256で初めて4本','All four at 256','早送りすると、4本すべてが揃います。論文が問うのは、無限に多くの針が許容誤差の範囲で同時に戻る時刻です。','Fast-forward to the first common return. The paper asks a harder question. When do infinitely many hands all get close to the top at once?']
 ]}
];
