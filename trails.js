// One possible reading order. Consecutive papers are neighbors on the map.
const trails=[
 ['How much can a matrix tell us about a tensor?',[
  ['tt','Start with a memory puzzle. Move the cut through six letters and watch how the order changes the cost.'],
  ['tests','Now consider every possible cut. With 64 axes, just 15 well-chosen tests can certify a rank bound of two.'],
  ['joint','Allow a small error at each cut. Can one approximation satisfy all the cuts together?'],
  ['paths','Return to exact cuts. Discover how much more complicated the entire tensor can be than any single matrix.']
 ]],
 ['When does symmetry stop helping?',[
  ['error','Use a fair coin to predict the best error. An arbitrarily good approach to that limit may require huge coefficients.'],
  ['nodes','Put a limit on those coefficients. The positions of roots of a polynomial now control the leading correction.'],
  ['symmetry','Investigate when the best approximation keeps its symmetry and how many ways it can be written.'],
  ['breaking','Compare two products with three. Even a completely symmetric target can force the best answer to break symmetry.']
 ]],
 ['How do finite choices constrain a construction?',[
  ['arrays','Stack permutation boards. Count how much space a family needs when two boards can agree in at most two places.'],
  ['gaps','Move from whole families to one tensor over a finite field. Some ranks are impossible even though larger ones occur.'],
  ['fields','Find a source of the extra ranks in multiplication. A shortest formula needs enough distinct directions.'],
  ['digits','Keep the geometry of directions but change the task. Can one configuration be converted into another without loss?'],
  ['minima','Ask what a transformation must preserve. A small number of exact measurements can recover hidden blocks.']
 ]],
 ['How far can a local rule reach?',[
  ['circuits','Share a fragment of code between two programs. One extra subtraction can save space overall.'],
  ['cycles','Look for reuse in a different setting. Sets connected by single changes can encode very long paths without shortcuts.'],
  ['signs','Use the same collection of subsets to index a table. How much rank can you save by giving up symmetry?'],
  ['degree','Follow a tool used to detect structure in such tables. Repeated differences can force long bounded sequences to repeat.']
 ]],
 ['Can rounding keep producing primes?',[
  ['floors','Multiply by 7/5 and round down at each observation. Explore why composites must keep appearing.'],
  ['pisot','Change the base and skip most exponents. A small oscillation around the nearest integer can decide which way the floor falls.'],
  ['mills','Turn the question around. Which transformations preserve every number that passes all the prime tests?'],
  ['fourier','Zoom out from a single number to the set of reciprocals. What measuring scale captures its size?']
 ]],
 ['How closely can fractions approximate a number?',[
  ['transfer','Split a rational power into its integer and fractional parts. Trace how a divisibility condition can turn into an equality.'],
  ['products','Combine the integer parts into a product. A stable limit emerges when the fast growth cancels.'],
  ['returns','Think of sparse powers as clock periods. Ask when all the hands come close to their starting points at once.'],
  ['series','Take reciprocals and add them. Changing the gaps between terms changes the quality of approximation by fractions.'],
  ['cantor','Choose a whole set of numbers at once. Prescribe the approximation rate of every sum of two distinct elements.']
 ]]
];
function renderTrails(){
 $('#trails').innerHTML=trails.map(([title,steps],i)=>
  '<details name="trail"><summary><span class="index">'+num(i+1)+'</span><span>'+tr(title,pathsJA[i][0])+'</span><small>'+steps.length+tr(' papers','本')+'</small></summary><ol>'+
  steps.map(([id,why],j)=>{const p=get(id);return '<li><a href="'+anchor(p)+'" style="--dot:'+groups[p.group][3]+'"><span class="node">'+p.n+'</span><div><h4>'+p.title+'</h4><p>'+tr(why,pathsJA[i][j+1])+'</p></div>'+ic('right')+'</a></li>'}).join('')+
  '</ol></details>').join('')
}

