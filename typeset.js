// Authored TeX is delimited by dollars in editorial copy. Use native MathML
// with the same bundled math font for both languages. Cache repeated labels.
const typesetCache=new Map();
function formula(tex,display=false){
 const key=(display?'D':'I')+tex;
 if(typesetCache.has(key))return typesetCache.get(key);
 const html=temml.renderToString(tex,{displayMode:display,throwOnError:true,annotate:true});
 if(typesetCache.size>1500)typesetCache.clear();
 typesetCache.set(key,html);return html
}
function mathText(text){
 const runs=text.split('$');
 return runs.map((v,i)=>{
   if(i%2===0)return v.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
   const math=formula(v);
   // A MathML box can introduce a break even before Japanese punctuation.
   // Leave the punctuation outside the formula and its TeX annotation.
   const tail=runs[i+1]?.match(/^ *(?:です。|[、。，．」』）】！？]+)/u)?.[0];
   if(!tail)return math;
   runs[i+1]=runs[i+1].slice(tail.length);
   return '<span class="math-end">'+math+tail+'</span>'
 }).join('')
}
const mathBlock=tex=>'<div class="display-math" tabindex="0">'+formula(tex,true)+'</div>';
// The original abstracts use Unicode when copied as plain text. Mark the
// mathematical runs once, before rendering, retaining the searchable copy.
function proseMath(s){
 const replacements=[
 ['|x − p/q| &lt; 1/q<sup>μ</sup>','\\lvert x-p/q\\rvert < 1/q^{\\mu}'],
 ['⌊7.9⌋','\\lfloor7.9\\rfloor'],['⌊−1.2⌋','\\lfloor-1.2\\rfloor'],
 ['3ⁿ⁺¹','3^{n+1}'],['width ≥ 5','\\text{width}\\ge5'],['dimensions ≥ 2','\\text{dimensions}\\ge2'],['rank ≤ 2','\\operatorname{rank}\\le 2'],['rank ≤ n','\\operatorname{rank}\\le n'],
 ['x ↦ xᶜ','x\\mapsto x^c'],['P¹⁻ᵋ','P^{1-\\varepsilon}'],['w_d(Θ)','w_d(\\Theta)'],
 ['Yⱼ = ⌊Xʷʲ⌋','Y_j=\\lfloor X^{w_j}\\rfloor'],['⌊Xʷʲ⌋','\\lfloor X^{w_j}\\rfloor'],
 ['Δⱼ = Yⱼ−Xʷʲ+θʷʲ','\\Delta_j=Y_j-X^{w_j}+\\theta^{w_j}'],
 ['ε = e⁻ᵗ','\\varepsilon=e^{-t}'],['log R(t)/t','\\log R(t)/t'],['(1/ε)³','(1/\\varepsilon)^3'],
 ['2ʳ','2^r'],['3ᵐ − 1','3^m-1'],['1,602/6,561','1602/6561'],['2q/3','2q/3'],['4q/9','4q/9'],['4m/3','4m/3'],
 ['q/x<sup>gⁱ</sup>','q/x^{g^i}'],['E(q) ≤ e<sup>−t</sup>','E(q)\\le e^{-t}'],
 ['ω(x) = ∏(x−xᵢ)','\\omega(x)=\\prod_i(x-x_i)'],['Δⱼ = Yⱼ−Xʲ+θʲ','\\Delta_j=Y_j-X^j+\\theta^j'],
 ['Yⱼ = ⌊Xʲ⌋','Y_j=\\lfloor X^j\\rfloor'],['X = (a/b)ᵐ','X=(a/b)^m'],['X = Aᵐ','X=A^m'],
 ['A = a/b > 1','A=a/b>1'],['w<sub>d</sub>(Θ) = d','w_d(\\Theta)=d'],['w_d(Θ) = d','w_d(\\Theta)=d'],
 ['⌊ξ(7/5)ⁿ⌋','\\lfloor\\xi(7/5)^n\\rfloor'],['(1,∞)','(1,\\infty)'],['W(c)','W(c)'],
 ['1+n(d−1)','1+n(d-1)'],['n(d−1)','n(d-1)'],['N(N−1)+2','N(N-1)+2'],['N/2−1','N/2-1'],
 ['(i, π(i))','(i,\\pi(i))'],['Bin(d−1, 1/2)','\\operatorname{Bin}(d-1,1/2)'],['cos(πm/2)','\\cos(\\pi m/2)'],
 ['Tᵈ(c)','T^d(c)'],['A|c|','A\\lvert c\\rvert'],['ℤ[1/b]','\\mathbb Z[1/b]'],['⌊γ⌋','\\lfloor\\gamma\\rfloor'],['O(Nᵞ)','O(N^\\gamma)'],['[−B, B]','[-B,B]'],
 ['2⁶³−1','2^{63}-1'],['1/qᵘ','1/q^u'],['3ʲ','3^j'],['1/q^u','1/q^u'],['h(r)/r','h(r)/r'],['P¹⁻ε','P^{1-\\varepsilon}'],
 ['x³ = x + 1','x^3=x+1'],['exp(−L)','\\exp(-L)'],['x ↦ x³','x\\mapsto x^3']
 ];
 const greek={'π':'pi','ξ':'xi','ε':'varepsilon','Δ':'Delta','γ':'gamma','Θ':'Theta','α':'alpha','θ':'theta','μ':'mu','τ':'tau','ω':'omega','κ':'kappa','∞':'infty','≤':'le','≥':'ge','≠':'ne','∈':'in','→':'rightarrow','↦':'mapsto'};
 const superMap={'¹':'1','²':'2','³':'3','⁶':'6','⁷':'7','⁹':'9','ʲ':'j','ᵏ':'k','ⁱ':'i','ᵘ':'u','ᵞ':'\\gamma','ᵈ':'d','ⁿ':'n','ᵐ':'m','⁻':'-'};
 const subMap={'ᵢ':'i','ⱼ':'j','ₗ':'l','₁':'1','₂':'2','ₙ':'n'};
 const convert=x=>x.replace(/[¹²³⁶⁷⁹ʲᵏⁱᵘᵞᵈⁿᵐ⁻]+/g,v=>'^{'+[...v].map(z=>superMap[z]).join('')+'}').replace(/[ᵢⱼₗ₁₂ₙ]+/g,v=>'_{'+[...v].map(z=>subMap[z]).join('')+'}').replace(/[πξεΔγΘαθμτωκ∞≤≥≠∈→↦]/g,v=>'\\'+greek[v]+' ').replace(/√([a-z])/g,'\\sqrt{$1}').replaceAll('−','-').replaceAll('×','\\times ');
 const run=/(?:[a-zA-Z]\([a-zA-Z]\)|[0-9]+(?:\.\d+)?|[A-Za-zπξεΔγΘαθμτωκ∞√])(?:[a-zA-ZπξεΔγΘαθμτωκ∞ᵢⱼₗ₁₂ₙ¹²³⁶⁷⁹ʲᵏⁱᵘᵞᵈⁿᵐ⁻]*)(?:\s*[≠<>≥≤=→↦×∈+\/−]\s*(?:\d+(?:\.\d+)?[a-zA-Z]?|[a-zA-ZπξεΔγΘαθμτωκ∞]+)[ᵢⱼₗ₁₂ₙ¹²³⁶⁷⁹ʲᵏⁱᵘᵞᵈⁿᵐ⁻]*)*/gu;
 function ordinary(str){
   return str.replace(run,(v,offset,all)=>{
     if(/^\d+(\.\d+)?$/.test(v)||/[A-Za-z]{2,}/.test(v)||/^[aAI]$/.test(v)&&/[a-zA-Z]{2}/.test(all.slice(offset+1,offset+12))&&/^\s+[a-zA-Z]/.test(all.slice(offset+1)))return v;
     if(/^[A-Za-z]$/.test(v)&&(/[A-Za-z0-9]/.test(all[offset-1]||'')||/[A-Za-z0-9]/.test(all[offset+1]||'')))return v;
     if(/^(?:a|A) (?:[a-z]|[A-Z])/.test(all.slice(offset))&&v.length===1)return v;
     return '$'+convert(v)+'$'
   })
 }
 function mark(part){
   let chunks=[part];
   for(const [a,b] of replacements){
     if(!part.includes(a))continue;
     chunks=chunks.flatMap(x=>typeof x==='string'?x.split(a).flatMap((z,i)=>i?[{tex:b},z]:[z]):[x])
   }
   return chunks.map(x=>typeof x==='string'?ordinary(x):'$'+x.tex+'$').join('')
 }
 return s.split('$').map((t,i)=>i%2?t:mark(t)).join('$')
}
function prose(s){return mathText(proseMath(s))}


function proseMarkup(s){
 return s.split(/(<\/?(?:strong|b|em|br|span|i|small)(?:\s+[^>]*)?>)/g).map((t,i)=>i%2?t:prose(t)).join('')
}
function demoKind(id){
 if(['digits','symmetry','breaking','paths','tests','joint','fields'].includes(id))return tr('A bound in the paper','論文の評価式');
 if(['error','gaps','series','signs','cantor'].includes(id))return tr('Theorem under specific assumptions','定理を特定の条件に適用');
 if(['nodes','pisot','fourier','transfer','products','minima'].includes(id))return tr('Definition and quantity of interest','対象と評価量');
 return tr('Worked example','具体例')
}

