// Definitions in the sense used in the paper readers.
const vocabulary={
  "Active axis":"Isolate the axis on the row side of a flattening. It is active if the resulting matrix has rank at least two.",
  "Active axis in a family":"For a family $S$, put $W=\\operatorname{span}(S-S)$. Isolate the axis as the row index in each flattening of $w\\in W$. The axis is active if the columns of all these matrices together span a space of dimension at least two.",
  "Active alphabet":"Here an axis is active if its alphabet has at least two symbols. With only one symbol there is just one word of each length.",
  "Bond dimension":"In a tensor train, the number of columns of one core matrix equals the number of rows of the next. This common size is the bond dimension at that cut.",
  "Champernowne constant":"For an integer base $b\\ge 2$, write the positive integers in order after the radix point, in base $b$, without leading zeros. In base ten this gives $C_{10}=0.123456789101112\\ldots$.",
  "Mahler function":"A function satisfying a linear relation over the rational functions among $f(z),f(z^k),\\ldots,f(z^{k^m})$ for a fixed integer $k\\ge 2$. The paper specifies which values of such functions may be used as coefficients.",
  "Linearly disjoint":"Two subfields $E,F$ of a common field are linearly disjoint over $K$ if every finite family of elements of $E$ linearly independent over $K$ remains linearly independent over $F$.",
  "Tensor price":"For a fixed planar spectral system, let $f$ be its value on tensors at the ordered triangle. This paper calls $H(T)=\\tfrac32\\ln f(T)$ the price of a nonzero tensor $T$.",
 'Tensor':'A table with named directions, or axes. A matrix has two axes. A stack of matrices has three. The order counts the axes, regardless of the number of entries.',
 'Product term':'Build the table by choosing a list of numbers for each axis. At a given address, multiply the corresponding numbers, one from each list. This gives a product term.',
 'Rank':'For a matrix, count the independent rows. For example, if every row is a multiple of one nonzero row, the rank is one. Ordinary tensor rank (CP rank) counts the fewest product terms that sum to the tensor.',
 'Cut':'Split the axes into two groups. Combine one set of coordinates into a row address and the other into a column address. This rearrangement of entries is called a flattening.',
 'TT width':'Read the axes in order. At each boundary, measure the matrix rank across a cut between the axes already read and those still to come. The largest of these ranks gives the width for that order.',
 'NP-complete':'A proposed solution can be checked in polynomial time, and every problem in NP can be efficiently translated into this one. An efficient general solution would give efficient solutions to all problems in NP.',
 'Finite field':'A finite collection of numbers where addition, subtraction, multiplication and division by a nonzero element work as usual. One example is the three remainders 0, 1 and 2, with arithmetic modulo three.',
 'Field extension':'A larger number system containing a smaller one. The complex numbers form a degree-two extension of the reals because each complex number needs two real coordinates.',
 'Projective line':'All the directions through the origin in a two-dimensional space. Two nonzero coordinate pairs describe the same direction when one is a scalar multiple of the other.',
 'Border rank':'The smallest number of product terms that can approximate a tensor to any desired accuracy. The terms may need to grow in size as the error shrinks.',
 'Principal blocks':'The successive pieces of a canonical decomposition in the paper. Each contributes parameters to the observed function. The recovery problem asks which measurements determine those parameters.',
 'Catalyst':'An auxiliary object available at the start of a transformation that must be returned unchanged at the end.',
 'Frobenius error':'For each entry, square the difference between the target and its approximation. Add the squares and take a square root. The relative error divides this by the size of the target measured in the same way.',
 'Infimum':'The highest lower bound. You can get as close as you wish from above. The bound itself might be unreachable.',
 'Binary harmonic tensor':'Here each axis has two choices. A model example records the real part of a product of complex numbers. On binary inputs, a 1 contributes a quarter turn and a 0 leaves the direction unchanged.',
 'Root':'An input at which the polynomial is zero. At a simple root its graph crosses the horizontal axis.',
 'Monic':'The coefficient of the highest power is one. This removes the option of multiplying the whole polynomial by a large number to make every slope steeper.',
 'Coefficient cap':'After scaling each factor to length one, limit how large the multiplier of each product term can be, in absolute value.',
 'Symmetric tensor':'Permuting the axes leaves every entry unchanged. A symmetric product uses the same list of numbers on every axis.',
 'Boolean lattice':'All subsets of a fixed set, ordered by inclusion. A level contains the subsets of one given size.',
 'Induced path':'A list of distinct vertices connected in order. Among the selected vertices only consecutive ones are joined by an edge.',
 'Clique cover':'In this paper, a collection of completely connected groups of vertices that together cover every edge of the graph.',
 'Permutation':'A rearrangement of a list in which every item occurs exactly once. A square board with one dot per row and column records where each item goes.',
 'Integer lift':'Replace each sign with an integer giving the required remainder modulo four. The choice of representative can change the rank of the table.',
 'Finite difference':'Subtract each value in a list from its successor. For example, 1, 4, 9, 16 becomes 3, 5, 7. Repeating gives 2, 2.',
 'Degree':'The largest exponent with a nonzero coefficient in a polynomial. A polynomial of degree k becomes zero after taking k + 1 successive differences.',
 'Floor':'The greatest integer at or below a real number. For instance, ⌊7.9⌋ is 7 and ⌊−1.2⌋ is −2.',
 'Composite':'A positive integer with a factor strictly between one and itself. For example, 15 is composite because it equals 3 × 5. The number 1 is neither prime nor composite.',
 'Pisot number':'A real algebraic integer greater than one whose other conjugates all have magnitude less than one. These conjugates are the other roots of its minimal polynomial.',
 'Mills number':'A real number x greater than one that yields a prime every time you cube repeatedly and read off the integer part. Keep the full real value between steps.',
 'Gauge':'A rule that assigns a cost to each covering interval according to its length. The Hausdorff measure considers efficient covers by arbitrarily short intervals.',
 'Fourier dimension':'A measure of how well waves of high frequency cancel when averaged against a suitable distribution of mass on the set.',
 'Congruence':'Two integers are congruent modulo a third when their difference is a multiple of it. For example, 17 and 5 agree modulo 12.',
 'Distance to an integer':'The smallest distance to any integer. It is zero at an integer and at most 1/2 everywhere. For example, 8/3 is 1/3 away from 3.',
 'Limit point':'A number approached along some sequence of increasing precisions t tending to infinity. Different choices of that sequence can yield different limits.',
 'Lacunary':'Here the exponents have a fixed ratio g ≥ 2. For g = 2 they are 1, 2, 4, 8, … . The gaps between these consecutive exponents grow without bound.',
 'Irrationality exponent':'For an irrational x, ask how large μ can be while |x − p/q| &lt; 1/q<sup>μ</sup> holds for infinitely many fractions. Their least upper bound measures how closely fractions can approach x.',
 'Algebraic independence':'Choose any finite list of distinct elements of the set. No nonzero polynomial in those variables with coefficients in the specified field evaluates to zero.',
 'Cantor set':'A nonempty compact set with no isolated points and no nontrivial connected pieces. The classical example is built by repeatedly deleting the open middle third of every remaining interval.'
};
const readingTerms={
 tt:['Tensor','Cut','Bond dimension','TT width','NP-complete'],tests:['Tensor','Cut','Active axis','Rank'],
 gaps:['Finite field','Cut','Active axis','Product term','Rank'],fields:['Field extension','Finite field','Projective line'],paths:['Cut','Product term','Border rank'],
 minima:['Tensor','Principal blocks'],digits:['Projective line','Catalyst'],error:['Binary harmonic tensor','Product term','Frobenius error','Infimum'],
 nodes:['Root','Monic'],symmetry:['Binary harmonic tensor','Symmetric tensor','Coefficient cap'],breaking:['Symmetric tensor','Product term','Coefficient cap','Binary harmonic tensor'],
 joint:['Cut','Rank','Frobenius error'],cycles:['Boolean lattice','Induced path','Clique cover'],arrays:['Permutation','Finite field'],
 signs:['Integer lift','Rank','Boolean lattice'],degree:['Degree','Finite difference'],floors:['Floor','Composite'],pisot:['Pisot number','Floor','Composite'],
 mills:['Mills number','Floor'],fourier:['Mills number','Gauge','Fourier dimension'],transfer:['Floor','Congruence'],
 products:['Floor','Degree'],returns:['Lacunary','Distance to an integer','Limit point'],series:['Floor','Irrationality exponent','Algebraic independence'],cantor:['Cantor set','Irrationality exponent','Algebraic independence']
};
function glossary(id){
 return '<details class="terms"><summary>'+tr('Definitions of key terms','用語の定義')+'</summary><dl>'+readingTerms[id].map(k=>'<dt>'+tr(k,lexicon[k][0])+'</dt><dd>'+prose(tr(vocabulary[k],lexicon[k][1]))+'</dd>').join('')+'</dl></details>'
}
Object.assign(readingTerms,{
  "hilbert":["Thin set","Galois group","Linearly disjoint","Pisot number","Salem number"],
  "specht":["Finite recurrence","Invariant flag"],
  "generator":["Active alphabet","Asymptotic tensor rank","Product term"],
  "invariant":["Asymptotic tensor rank","Product term"],
  "flags":["Invariant flag","Asymptotic tensor rank"],
  "osculating":["Jet"],
  "centers":["Active axis in a family","Detecting cut","Product term"],
  "zeros":["Eigenpolynomial"],
  "prices":["Tensor price","Complete bipartite component"],
  "cancel":["Circuit of columns"]
});
Object.assign(vocabulary,{
  "Thin set":"A subset covered by a proper closed locus and finitely many images of rational points under generically finite dominant maps of degree at least two from integral varieties of the same dimension.",
  "Galois group":"Automorphisms of the splitting field fixing the base field permute the roots while respecting all algebraic relations over that field.",
  "Finite recurrence":"A nonzero filter $(g_0,\\ldots,g_a)$ such that every available window satisfies $\\sum_i g_i c_{i+j}=0$.",
  "Asymptotic tensor rank":"The limit of $R(X^{\\otimes m})^{1/m}$ as $m$ grows, where matching legs of the copies are grouped together.",
  "Invariant flag":"The nested spans of the first $J+1$ basis forms, ordered by the number of points belonging to each pair alone.",
  "Jet":"The Taylor data retained at a point up to a prescribed order. A value alone has length one.",
  "Detecting cut":"A split of the legs on which some linear combination of differences has matrix rank at least three.",
  "Eigenpolynomial":"A nonzero polynomial $f$ satisfying $\\mathcal P f=\\lambda f$ for a scalar eigenvalue $\\lambda$.",
  "Complete bipartite component":"Every left vertex of the component is joined to every right vertex of that component.",
  "Circuit of columns":"A dependent set of columns for which every proper subset is linearly independent. Its length is its cardinality."
});

vocabulary["Salem number"]="A real algebraic integer greater than one whose other conjugates have modulus at most one, with at least one of modulus one.";
Object.assign(readingTerms,{
  "champer":["Champernowne constant","Algebraic independence","Field extension","Mahler function","Linearly disjoint"],
  "tails":["Floor","Algebraic independence","Linearly disjoint"],
  "relative":["Degree","Irrationality exponent","Linearly disjoint"]
});
Object.assign(vocabulary,{"Van Vleck parameter":"A value $t$ for which $DS=\\lambda_n(z-t)S$ has a polynomial solution of degree $n$ in the variable $z$.","Holomorphic moment":"The average of $z^m$ under a planar law. Even all these averages together can fail to distinguish two measures.","Spectral tree":"A finite connected graph without cycles supporting the limiting law of Van Vleck parameters. Its open edges are real analytic and can be curved."});
readingTerms.hst=["Van Vleck parameter","Holomorphic moment","Spectral tree"];
