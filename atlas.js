// Stable, language-independent positions keep each paper near its neighbors.
// Links are undirected editorial connections, independent of publication dates.
const ResearchAtlas=(()=>{
 const names={
  champer:["チャンパーノウン定数","Champernowne constants"],
  tails:["無限積と対数の独立性","Products and logarithmic tails"],
  relative:["摂動と乗法的近似","Relative approximation"],
 tt:['TTの軸順序と計算量','Tensor train ordering'],
 tests:['行列化の最小検査数','Minimal flattening tests'],
 gaps:['有限体上のランクの制約','Rank gaps over finite fields'],
 fields:['拡大体の乗算公式','Extension field products'],
 paths:['行列化と border rank','Cuts and border rank'],
 minima:['基底の選択確率と復元','Recovery from basis probabilities'],
 digits:['射影4点のテンソル変換','Four-point tensor maps'],
 error:['調和テンソルの近似誤差','Harmonic tensor error'],
 nodes:['多項式の根と傾き','Roots and derivatives'],
 symmetry:['係数制約と分解の一意性','Uniqueness under a cap'],
 breaking:['3項近似の対称性の破れ','Symmetry breaking at rank three'],
 joint:['各行列化の同時近似','Joint low-rank approximation'],
 cycles:['誘導閉路とクリーク被覆','Induced cycles and clique covers'],
 arrays:['置換の一致と占有数','Overlap of permutations'],
 signs:['符号行列の整数リフト','Integer lifts of sign matrices'],
 degree:['整数値多項式の次数','Degrees of integer-valued polynomials'],
 floors:['有理数のべきと合成数','Composite floors of powers'],
 pisot:['Pisot 数と合成数','Pisot powers and composites'],
 mills:['ミルズ数を保つ解析関数','Maps preserving Mills numbers'],
 fourier:['ミルズ集合の測度と次元','Size of the Mills set'],
 transfer:['整数部分の合同と等式','Floor congruences and identities'],
 products:['床の積と多項式近似','Products of floors'],
 returns:['無限列の同時近似','Simultaneous returns'],
 series:['床の逆数級数と無理数度','Reciprocal floor series'],
 cantor:['和と差の無理数度','Irrationality of sums and differences']
 };
 Object.assign(names,{
  "hilbert":["丸めとヒルベルト集合","Rounded powers and Hilbert sets"],
  "specht":["Specht 加群と相殺","Cancellation in Specht invariants"],
  "generator":["生成元の個数と閾値","Jumps in generator cost"],
  "invariant":["不変テンソルの共通基底","A common rank-one basis"],
  "flags":["Specht 加群のランク差","Rank gaps in Specht modules"],
  "osculating":["行列の合同とジェット","Jets and low-rank congruences"],
  "centers":["差から復元する共通中心","A center from differences"],
  "hst":["Heun 作用素のスペクトル木","Heun spectral trees"],
  "zeros":["零点分布と四次振動子","Zeros and the quartic oscillator"],
  "prices":["二部グラフと情報量","Graph prices and entropy"],
  "cancel":["GHZ 触媒の整除条件","Divisibility of GHZ catalysts"]
 });
 const layouts={
  5:'hst osculating invariant flags specht centers minima generator prices zeros cancel digits arrays cycles nodes fields tests tt error symmetry gaps paths joint . breaking degree signs floors pisot hilbert champer fourier mills transfer products tails relative cantor series returns',
  3:'cancel digits fields centers minima gaps arrays tests osculating paths tt invariant joint hst generator error symmetry prices nodes breaking flags zeros specht cycles transfer degree signs products hilbert floors returns mills pisot series cantor fourier champer relative tails',
  2:'digits cancel fields centers gaps minima tests arrays paths joint tt hst osculating invariant prices generator cycles flags signs specht degree zeros symmetry nodes breaking error hilbert floors transfer pisot products mills returns fourier series cantor champer relative tails .'
 };
 function positions(width){
   const cols=width<555?2:width<900?3:5;
   return {cols,ids:layouts[cols].split(' ')}
 }
 function edge(a,b,w,h,cols){
   const x=(a%cols+.5)*w,y=(Math.floor(a/cols)+.5)*h;
   const u=(b%cols+.5)*w,v=(Math.floor(b/cols)+.5)*h;
   const dx=Math.abs(x-u),dy=Math.abs(y-v);
   if(dx<w*1.01&&dy<h*1.01)return 'M'+x+','+y+' L'+u+','+v;
   // Longer links use the spaces between rows or columns.
   if(dy>1.1*h){
     const lane=x+(x===u?(a%cols===0?w:-w):Math.sign(u-x)*w)*.5;
     const sy=Math.sign(v-y);
     return 'M'+x+' '+y+' H'+(lane-Math.sign(lane-x)*13)+' Q'+lane+' '+y+' '+lane+' '+(y+13*sy)+' V'+(v-13*sy)+' Q'+lane+' '+v+' '+(lane+Math.sign(u-lane)*13)+' '+v+' H'+u
   }
   const rail=y+(v>y?1:-1)*h/2;
   return 'M'+x+' '+y+' V'+rail+' H'+u+' V'+v
 }
 function mount(chosen){
   const graph=$('#graph'),panel=$('#selection'),focus=$('#mapFocus');
   let group=-1,columns=0;
   const choose=(id,details=false)=>{
     chosen=id;
     if(group>=0&&get(id).group!==group)group=-1;
     paint();
     if(details){panel.scrollIntoView({block:'start'});panel.querySelector('a').focus({preventScroll:true})}
   };
   function draw(){
     const {cols,ids}=positions(graph.clientWidth);
     const height=cols===5?101:cols===3?103:105;
     const rows=ids.length/cols;
     graph.style.setProperty('--columns',cols);
     graph.style.setProperty('--stride',height+'px');
     graph.style.height=height*rows+'px';
     const paths=bridges.map(([a,b])=>'<path data-nodes="'+a+' '+b+'" d="'+edge(ids.indexOf(a),ids.indexOf(b),200,height,cols)+'"/>').join('');
     graph.innerHTML=svg(paths,200*cols,height*rows,'preserveAspectRatio="none" aria-hidden="true"')+
       ids.map((id,i)=>{
         if(id==='.')return '';
         const p=get(id);
         return '<button type="button" data-id="'+id+'" aria-controls="selection" title="'+p.title+'" style="grid-row:'+(1+Math.floor(i/cols))+';grid-column:'+(1+i%cols)+';--dot:'+groups[p.group][3]+'">'+names[id][lang]+'</button>'
       }).join('');
     columns=cols;
     graph.querySelectorAll('button').forEach(b=>{
       b.onclick=()=>choose(b.dataset.id);
       b.onkeydown=e=>{
         const dir={ArrowLeft:-1,ArrowRight:1,ArrowUp:-cols,ArrowDown:cols}[e.key];
         if(!dir)return;
         e.preventDefault();
         let j=ids.indexOf(b.dataset.id)+dir;
         while(ids[j]==='.')j+=dir;
         if(ids[j])graph.querySelector('[data-id="'+ids[j]+'"]').focus()
       }
     });
     $('#graphLegend').innerHTML=[null,...groups].map((g,j)=>'<button type="button" data-group="'+(j-1)+'" style="--dot:'+(g?g[3]:'#cbdce3')+'">'+(g?g[lang]:tr('All subjects','全分野'))+'</button>').join('');
     $$('#graphLegend button').forEach(b=>b.onclick=()=>{
        group=+b.dataset.group;
        if(group!==-1&&get(chosen).group!==group)chosen=papers.find(p=>p.group===group).id;
        paint()
     });
     paint()
   }
   function paint(){
     const p=get(chosen),near=linked(chosen);
     graph.querySelectorAll('button').forEach(b=>{
       const id=b.dataset.id,nearby=near.some(([p])=>p.id===id);
       b.classList.toggle('neighbor',nearby);
       b.classList.toggle('dimmed',group!==-1&&get(id).group!==group&&!nearby);
       b.setAttribute('aria-pressed',String(id===chosen))
     });
     graph.querySelectorAll('path').forEach(el=>el.classList.toggle('lit',el.dataset.nodes.split(' ').includes(chosen)));
     $$('#graphLegend button').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.group)===group));
     focus.innerHTML='<div>'+tr('Selected','選択中')+'<strong>'+names[chosen][lang]+'</strong></div><button type="button">'+tr('Read '+near.length+' connections','関連する'+near.length+'本を読む')+' ↓</button><a href="'+anchor(p)+'">'+tr('Paper','論文を開く')+ic('right')+'</a>';
     focus.querySelector('button').onclick=()=>choose(chosen,true);
     panel.innerHTML='<div><div class="eyebrow" style="color:'+groups[p.group][3]+'">'+groups[p.group][lang]+'</div><h3>'+p.title+'</h3><p>'+prose(p.q)+'</p><a class="text-link" href="'+anchor(p)+'">'+tr('Read paper overview','論文の解説を読む')+' '+ic('right')+'</a><button class="back-map" type="button">↑ '+tr('Locate on map','マップ上で見る')+'</button></div><div class="paths-out"><h4>'+tr('What connects these papers','つながりの内容')+'</h4>'+near.map(([x,n])=>'<div class="relation" style="--dot:'+groups[x.group][3]+'"><button type="button" data-move="'+x.id+'">'+names[x.id][lang]+' '+ic('right')+'</button><p>'+prose(n)+'</p></div>').join('')+'</div>';
     panel.querySelector('.back-map').onclick=()=>{
       const target=graph.querySelector('[aria-pressed=true]');
       target.scrollIntoView({block:'center'});target.focus({preventScroll:true})
     };
     panel.querySelectorAll('[data-move]').forEach(b=>b.onclick=()=>choose(b.dataset.move,true))
   }
   new ResizeObserver(()=>{if(columns!==positions(graph.clientWidth).cols)draw()}).observe(graph);
   draw();return draw
 }
 return {mount,names,positions,layouts,edge}
})();

