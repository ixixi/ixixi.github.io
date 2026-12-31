// The opening views show a mathematical object, projection or example.
// The linked paper reader carries the hypotheses and the theorem.
const ResearchGallery=(()=>{
 const labels={
   hilbert:['ガロア群','Galois'],
   returns:['結び目','Knot'],error:['調和曲面','Harmonic'],cycles:['誘導閉路','Cycle'],
   pisot:['Pisot 数','Pisot'],tt:['TTの幅','TT width'],nodes:['根の配置','Roots']
 };
 const ids=Object.keys(labels);
 const choices=id=>id==='returns'?Studio.bases.map(([a,b])=>a+'/'+b):Forms.params[id].map(String);
 function describe(id,k){
   const object=tr('Object of study','研究対象'),example=tr('Worked example','具体例');
   const settings=choices(id);
   if(id==='returns'){
     const [a,b]=Studio.bases[k],turns='T('+b+','+a+')',end='\\tfrac{'+a*a+'}{'+b+'}';
     return {
       kind:tr('Projection','2項への射影'),title:tr('Simultaneous returns on a torus','同時近似とトーラス結び目'),
       legend:tr('One circuit has $'+b+'$ turns around the central hole and $'+a+'$ around the tube.','曲線を一周すると、中央の穴の周りを $'+b+'$ 周、管の断面を $'+a+'$ 周します。'),
       symbol:turns+'\\qquad (q/x^2,\\ q/x)\\bmod 1',
       control:tr('Base of the sequence','数列の底'),buttons:Studio.bases.map(([p,r])=>'x=\\frac{'+p+'}{'+r+'}'),
       text:tr(
        'How close can one positive integer $q$ bring every term of $q/x,q/x^2,q/x^4,\\ldots$ to an integer? Take the first two terms as angles, measured in turns. As $q$ moves continuously from $0$ to $'+end+'$, the curve winds $'+b+'$ times around the central hole and $'+a+'$ times around the tube. These counts give $'+turns+'$. Trace integer samples to see the error in the full sequence.',
        '同じ正整数 $q$ を使って、$q/x,q/x^2,q/x^4,\\ldots$ の全項をどこまで整数に近づけられるかを調べます。図では初めの2項の小数部分を、1周を単位とする角度に取ります。$q$ を $0$ から $'+end+'$ まで連続に動かすと、$q/x^2$ が中央の穴の周りを $'+b+'$ 周、$q/x$ が管の断面を $'+a+'$ 周します。この周回数が $'+turns+'$ です。整数の位置をたどると、後の項に残る誤差も読めます。')
     }
   }
   const value=Forms.params[id][k];
   if(id==='hilbert'){
     const {shift}=Forms.quintic(value);
     const [u,v]=shift.toExponential(2).split('e');
     const distance='$'+u+'\\times 10^{'+Number(v)+'}$';
     return {
       kind:tr('Galois action','ガロア群の作用'),
       title:tr('Five roots barely move, yet 2 permutations become 120','ほぼ動かない五つの根、置換は2通りから120通りへ'),
       symbol:'\\sum_{j=0}^5 q^j x^{5-j}\\;\\longrightarrow\\;\\sum_{j=0}^5\\lfloor q^j\\rfloor x^{5-j}',
       control:tr('Exponent of the rational base','有理数のべき指数'),
       buttons:settings.map(n=>'m='+n),
       legend:tr('With $q=(3/2)^m$, both plots show $z=x/q$. The five insets magnify the shifts from the original roots (gold) to the rounded polynomial’s roots (mint), in order. The largest shift before magnification is about '+distance+'.',
       '$q=(3/2)^m$ とし、左右とも $z=x/q$ で根を表示しています。上の五つの円は根の番号順に、切り捨て前（金）から切り捨て後（青緑）へのずれを拡大したものです。拡大前のずれは最大で約 '+distance+' です。'),
       text:tr('Each panel shows one automorphism over $\\mathbb Q$ acting on all five roots. The white numbers mark fixed positions. The coloured labels move to their images. Before rounding, only complex conjugation sends $1$ to $5$. It must also swap $2$ and $4$. After rounding, $1$ and $5$ can swap alone. Fixing the image of $1$ leaves $4!=24$ choices for the other four roots. Factorizations modulo primes certify $S_5$ for these examples. The theorem applies to every sufficiently large $m$.',
       '左右それぞれで、有理数体上の一つの自己同型が五つの根に同時に作用します。白い番号は根の位置を表し、色付きの番号がその行き先まで動きます。切り捨て前に $1$ を $5$ に移せるのは複素共役だけで、必ず $2$ と $4$ も入れ替わります。切り捨て後は $1$ と $5$ だけを交換できます。$1$ の行き先を決めても、残る四つの根の移し方は $4!=24$ 通りあります。ここで選べる三例では、素数を法とする因数分解で $S_5$ を確認できます。定理は十分大きなすべての $m$ での成立を示します。')
     }
   }

   if(id==='error')return {
     kind:object,title:tr('A harmonic tensor on the disk','調和テンソルの描く曲面'),
     symbol:'\\operatorname{Re}(x+iy)^{'+value+'}=r^{'+value+'}\\cos('+value+'\\theta)',
     legend:tr('On the rim the tensor takes the value $+1$ at the $'+value+'$ green peaks and $-1$ at the $'+value+'$ red troughs.','外周の緑の山 $'+value+'$ か所で値が $+1$ に、赤い谷 $'+value+'$ か所で $-1$ になります。'),
     control:tr('Tensor order','テンソルの階数'),buttons:settings.map(d=>'d='+d),
     text:tr(
      'Give a harmonic tensor the same vector $(x,y)$ in all $d$ slots. Write $x+iy=re^{i\\theta}$ and plot the output as height. The gold line follows a radius. Around the unit circle the sign alternates, with $'+value+'$ peaks and $'+value+'$ troughs. This is the tensor being approximated. The paper determines the smallest possible error when using a limited sum of rank-one tensors.',
      '$d$ 個のベクトルを受け取る調和テンソルに、同じベクトル $(x,y)$ を $d$ 回入れ、その値を高さにしました。$x+iy=re^{i\\theta}$ と書くと、金の線は角度 $\\theta$ を固定して半径 $r$ を変えたときの断面です。外周では正負が交互に現れ、山と谷がそれぞれ $'+value+'$ 個できます。この曲面は近似したい対象を表します。論文では、ランク1のテンソルを足し合わせる項数を制限したとき、誤差をどこまで小さくできるかを求めました。')
   };
   if(id==='cycles')return {
     kind:example,title:tr('An induced cycle in a Boolean lattice','ブール束の誘導閉路'),
     symbol:'\\{i\\}\\to\\{i,i+1\\}\\to\\{i+1\\}',
     legend:tr('The gold cycle visits $'+2*value+'$ of $'+2**value+'$ subsets. Only consecutive vertices on it share an edge.','部分集合 $'+2**value+'$ 個のうち、金色の閉路が通るのは $'+2*value+'$ 個。閉路上の点同士を直接結ぶ辺は隣り合う点の間に限られます。'),
     control:tr('Size of the ground set','全体集合の要素数'),buttons:settings.map(n=>'n='+n),
     text:tr(
      'Each blue point represents one of the $2^{'+value+'}='+2**value+'$ subsets of a set with $'+value+'$ elements. An edge adds or removes one element. The gold path follows the pattern above, wrapping back to $1$ after $'+value+'$. Each selected pair contains only its two neighboring singletons. No edge joins nonconsecutive vertices, so the cycle of length $'+value*2+'$ is induced. The paper constructs long induced paths in much larger lattices.',
      '$'+value+'$ 元集合の部分集合は $2^{'+value+'}='+2**value+'$ 個あります。各点は部分集合を表し、要素を一つ加えると移れる点同士を辺で結びます。金色の線は上の規則を繰り返し、$'+value+'$ の次を $1$ として一周します。選んだ2元集合に含まれる1元集合は両隣だけです。したがって長さ $'+value*2+'$ の閉路に近道となる辺がなく、誘導閉路になります。論文では大きな格子の中に長い誘導路を構成します。')
   };
   if(id==='pisot')return {
     kind:example,title:tr('Powers of conjugate roots','Pisot 数の共役のべき'),
     symbol:'\\alpha^n+2\\operatorname{Re}(z^n)\\in\\mathbb{Z}',
     legend:tr('At height $n$, the points $z^n$ and $\\bar z^n$ lie at distance $\\alpha^{-n/2}$ from the axis.','高さ $n$ にある2点 $z^n,\\bar z^n$ と中心軸の距離は $\\alpha^{-n/2}$ です。'),
     control:tr('Largest exponent shown','表示する指数の上限'),buttons:settings.map(n=>'n\\le '+n),
     text:tr(
      'The equation $x^3=x+1$ has a real root $\\alpha>1$ and two complex roots $z,\\bar z$. The marked points show $z^n,\\bar z^n$ at height $n$. The spirals connect the samples. Their distance from the axis is $\\alpha^{-n/2}$, which tends to zero. The sum $S_n$ above is integral since it starts at $3,0,2$ for $n=0,1,2$ and obeys $S_{n+3}=S_{n+1}+S_n$. Thus $\\alpha^n$ approaches integers. The sign of the small correction determines on which side it lies, a distinction that matters when taking the floor.',
      '$x^3=x+1$ の実根を $\\alpha>1$、残る2根を $z,\\bar z$ とします。高さ $n$ の点が複素平面上の $z^n,\\bar z^n$ で、らせんは点を追うための補助線です。中心軸からの距離 $\\alpha^{-n/2}$ はゼロに近づきます。上の和 $S_n$ は $S_0=3,S_1=0,S_2=2$ から $S_{n+3}=S_{n+1}+S_n$ に従うので整数です。したがって$\\alpha^n$ も整数に近づきます。整数のどちら側に来るかは微小な補正項の符号で決まり、これが整数部分を取るときに効いてきます。')
   };
   if(id==='tt'){
     const dims=Forms.states(value).slice(1,-1).map(row=>row.width);
     const width=Math.max(...dims);
     return {
       kind:example,title:tr('The width of a tensor train','テンソルトレインの幅'),
       symbol:'(r_1,\\ldots,r_5)=('+dims.join(',')+')',
       legend:tr('Each dot stores the bits of the unfinished pairs. The widest cross-section has $'+width+'$ states.','まだ片方しか読んでいない対の値の組が、各断面の点です。最も広い断面には $'+width+'$ 通りの状態があります。'),
       control:tr('Order of the six indices','6つの添字の順序'),buttons:settings.map(w=>'\\mathsf{'+w+'}'),
       text:tr(
        'Six binary indices form three pairs. The tensor is $1$ if both bits in every pair agree and $0$ otherwise. Each colored strand traces one of the eight nonzero entries. Read the letters from left to right. A pair seen just once needs one bit of memory. With $s$ such pairs there are $2^s$ distinct states, the dots at that cut. The number of dots after letter $i$ is the TT rank $r_i$. Change the order to see the maximum rank, now $'+width+'$, change for the same tensor.',
        '6個の二値添字を同じ文字で対にし、3組とも値が一致したときだけ成分が $1$ になるテンソルを考えます。8本の光の線は8個の非零成分です。左から添字を読むと、対の片方だけ読んだ組の値を覚えておく必要があります。そうした組が $s$ 個なら状態は $2^s$ 通り。$i$ 文字目を読んだ直後の点の数が、この例のTTランク $r_i$ です。順序を選び直すと、同じテンソルでも最大ランクが今の $'+width+'$ から変わります。')
     }
   }
   const slope=+( (1-3*value*value)/2 ).toFixed(4);
   return {
     kind:example,title:tr('Root spacing and slope','根の間隔と導関数'),
     symbol:'\\omega(z)=(z-a)(z^2-b^2)',
     legend:tr('The gold points mark the three roots. The smallest slope is $|\\omega^{\\prime}(a)|='+slope+'$ at the middle root.','金色の点が3個の実根です。傾きの最小値は中央の根での $|\\omega^{\\prime}(a)|='+slope+'$ です。'),
     control:tr('Position of the middle root','中央の根の位置'),buttons:settings.map(a=>'a='+a),
     text:tr(
      'The three gold points are the real roots $-b,a,b$. Move $a$ while keeping $2b^2+a^2=1$. The curves trace equal heights of $|\\omega(z)|$ above the complex plane. Near each root the slope is $|\\omega^{\\prime}|$ there, so a wider opening means a smaller slope. Here the smallest slope is $|\\omega^{\\prime}(a)|='+slope+'$. The paper asks which arrangement makes this minimum as large as possible.',
      '金の点は3個の実根 $-b,a,b$ です。根の二乗和 $2b^2+a^2=1$ を保ちながら中央の根 $a$ を動かします。曲線は複素平面上で高さ $|\\omega(z)|$ が等しい点を結んだものです。各根の近くでの傾きはそこでの導関数の絶対値なので、底の開きが広いほど傾きは小さくなります。今の最小値は $|\\omega^{\\prime}(a)|='+slope+'$。論文ではこの最小値を最大にする根の配置を求めました。')
   }
 }


// The constraints are shared. Only permutations with those exact images
 // can be animated. The count and both sets of labels use the same lists.
 function actionPanel(stop,reset){
   const box=$('#rootActions'),prompt=$('#imagePrompt'),message=$('#imageStatus');
   const ids=[0,1,2,3,4],prefix=[];
   const panels=$$('#rootActions .perm-set');
   const keys=$$('#rootTargets button');
   const undo=$('#imageUndo'),clear=$('#imageClear');
   let exponent=12,options=RootActions.restrict(prefix,exponent),painted='',locale;
   const digit=i=>formula(String(i+1));
   const arrow='<svg aria-hidden="true" width="9" height="12" viewBox="0 0 10 14"><path d="M5 1v11m-3.5-4L5 12l3.5-4" stroke="currentColor" stroke-width="1.4" fill="none"/></svg>';
   function render(){
     locale=lang;painted='';
     const n=prefix.length,complete=n===4,blocked=RootActions.obstruction(prefix);
     const title=tr('Choose successive images','行き先を順に指定');
     box.setAttribute('aria-label',title);
     panels.forEach((panel,k)=>{
       const size=options[k].length;
       const text=n?tr(size===1?' match':' matches',' 通り'):tr(' permutations',' 通りの置換');
       panel.classList.toggle('empty',!size);
       panel.querySelector('strong').innerHTML=(n?tr('','残り '):'')+formula(String(size))+text;
       panel.querySelector('.perm-row').innerHTML=ids.map(i=>
         '<span style="--root:'+RootActions.ink[i]+'" class="'+(!k&&i===blocked?.source?'conflict':i<n?'pinned':complete?'forced':'')+'">'+digit(i)+arrow+'<b></b></span>').join('')
     });
     const pair=(i,j)=>[i+1,'\\mapsto',j+1].join(' ');
     let info;
     if(!n)info=tr('Read each column down. Try sending $1$ to $5$ in both groups.','各列の下段が行き先です。まず左右とも $1$ を $5$ に移してみてください。');
     else info=tr('Fixed images','指定済み')+'　$'+prefix.map((j,i)=>pair(i,j)).join(',\\;')+'$';
     let reason='';
     if(blocked){
       const {source,allowed}=blocked;
       const required='$'+pair(source,allowed[0])+'$';
       reason=source===0?tr('On the left, $1$ can only go to $1$ or $5$.','左では $1$ の行き先は $1$ と $5$ だけです。'):
         tr('On the left, $1\\mapsto '+(prefix[0]+1)+'$ forces '+required+'.','左では $1\\mapsto '+(prefix[0]+1)+'$ なら必ず '+required+' です。')
     }else if(n===1&&prefix[0]===4){
       reason=tr('Now try fixing $2$ as well.','次は $2$ を $2$ に固定してみてください。')
     }
     message.innerHTML=mathText(info)+(reason?'<span class="'+(blocked?'reason':'')+'">'+mathText(reason)+'</span>':'');
     prompt.innerHTML=complete?mathText(tr('Forced','確定')+'　$'+pair(4,options[1][0][4])+'$'):mathText(tr('Send $'+(n+1)+'$ to','根 $'+(n+1)+'$ の行き先'));
     prompt.style.setProperty('--root',RootActions.ink[n]);
     keys.forEach((b,i)=>{
       b.innerHTML=digit(i);
       b.setAttribute('aria-label',tr('Send root '+(n+1)+' to '+(i+1),'根 '+(n+1)+' を '+(i+1)+' に移す'));
       b.disabled=complete||prefix.includes(i);
       b.classList.toggle('forced',complete&&i===options[1][0][4])
     });
     undo.textContent=tr('Undo','戻す');clear.textContent=tr('Clear','解除');
     undo.disabled=clear.disabled=!n;
     $('#rootTargets').setAttribute('aria-label',title)
   }
   function change(){
     stop();options=RootActions.restrict(prefix,exponent);
     render();reset()
   }
   keys.forEach((b,i)=>b.onclick=()=>{
     if(prefix.length>=4||prefix.includes(i))return;
     prefix.push(i);change();
     (keys.find(k=>!k.disabled)||undo).focus({preventScroll:true})
   });
   undo.onclick=()=>{const j=prefix.pop();change();keys[j]?.focus({preventScroll:true})};
   clear.onclick=()=>{prefix.length=0;change();keys[0].focus({preventScroll:true})};
   function frame(seconds,still){
     const model=RootActions.frame(seconds,options,still);
     if(painted!==model.turn){
       painted=model.turn;
       panels.forEach((panel,k)=>{
         const p=k?model.right:model.left;
         const stopAt=p?null:RootActions.obstruction(prefix).source;
         const row=panel.querySelector('.perm-row');
         const descr=p?p.map((j,i)=>(i+1)+tr(' to ',' から ')+(j+1)).join(', '):tr('No compatible permutation','条件を満たす置換なし');
         row.setAttribute('aria-label',(k?tr('After','切り捨て後'):tr('Before','切り捨て前'))+' · '+descr);
         row.querySelectorAll('b').forEach((cell,i)=>{
           const j=p?p[i]:i<=stopAt?prefix[i]:null;
           cell.innerHTML=j==null?'–':digit(j);
           cell.parentElement.classList.toggle('fixed',i===j)
         })
       })
     }
     return model
   }
   return {frame,show(active,m){
     box.hidden=!active;
     if(active&&m!==exponent){exponent=m;options=RootActions.restrict(prefix,m);painted=''}
     if(active&&lang!==locale)render()
   }}
 }

 // The tiny displacements are in the untilted z-plane, in source order.
 // All five local disks use the same unit and magnification.
 function insets(m){
   const {delta,zoom}=Forms.quintic(m);
   const factor=String(zoom).replace(/\B(?=(\d{3})+(?!\d))/g,'\\,');
   return '<span class="root-offsets">'+formula('\\times '+factor)+'<svg viewBox="0 0 270 48" aria-hidden="true">'+delta.map(([x,y],i)=>{
     const a=90*x*zoom,b=-90*y*zoom;
     return '<g transform="translate('+(27+54*i)+' 24)"><circle r="22" stroke="#355367" fill="#112e42"/><path d="M-21 0H21M0 -21V21" stroke="#31566b"/><path d="M0 0L'+a+' '+b+'" stroke="#d8ede9" stroke-width="1.5"/><circle r="2.8" fill="#ffd28e"/><circle cx="'+a+'" cy="'+b+'" r="6.2" fill="#65fce1" opacity=".2"/><circle cx="'+a+'" cy="'+b+'" r="3.2" fill="#86ffeb"/></g>'
   }).join('')+'</svg></span>'
 }

 function mount(onChange,onTour,onReset){
   const actions=actionPanel(stop,onReset);
   const zoom=$('#artZoom'),view=$('.art-view'),expand=$('#artExpand');
   const list=$('#artList'),tour=$('#tour');
   const initial=id=>id==='hilbert'?1:0;
   const current=new Map(ids.map(key=>[key,initial(key)]));
   let id=ids[0],touring=false,elapsed=0,rendered='';
   const film=$('#qHero'),modes=$('#qModes'),toggles=$$('#qModes button');
   let proving=true,unmount=null,stage;
   toggles.forEach((b,i)=>b.onclick=()=>{
     if(proving===(i===0))return;
     stop();proving=i===0;rendered='';onChange(false)
   });
   function read(){
     const url=new URL(location.href),raw=url.searchParams.get('view');
     id=ids.includes(raw)?raw:ids[0];
     const k=choices(id).indexOf(url.searchParams.get('variant'));
     current.set(id,k<0?initial(id):k)
   }
   read();
   function write(){
     const url=new URL(location.href);
     url.searchParams.set('view',id);
     if(current.get(id)!==initial(id))url.searchParams.set('variant',choices(id)[current.get(id)]);
     else url.searchParams.delete('variant');
     history.replaceState(history.state,'',url)
   }
   function controls(){
     tour.setAttribute('aria-pressed',touring);
     tour.innerHTML=ic(touring?'pause':'play')+ (touring?tr('Stop tour','巡回を止める'):tr('Auto tour','自動で巡る'));
     expand.innerHTML=ic(zoom.open?'collapse':'expand');
     expand.title=zoom.open?tr('Exit enlarged view','元のサイズに戻す'):tr('Enlarge model','立体を拡大');
     expand.setAttribute('aria-label',expand.title);
     for(const btn of $$('.art-view [aria-label]'))btn.title=btn.getAttribute('aria-label')
   }
   function stop(){
     if(!touring)return;
     elapsed=0;touring=false;controls();
     list.style.removeProperty('--elapsed')
   }
   function select(next,key,auto=false){
     if(!auto)stop();
     if(id===next&&key===current.get(id))return;
     const fresh=id!==next;
     id=next;current.set(id,key);
     write();onChange(fresh);
     if(fresh&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
       $('#knot').animate([{opacity:.2},{opacity:1}],{duration:380,easing:'ease-out'})
     }
   }
   function skip(delta,auto=false){
      const next=ids[(ids.indexOf(id)+delta+ids.length)%ids.length];
      select(next,current.get(next),auto)
   }
   function tick(delta){
     if(!touring)return;
     elapsed+=delta;
     const dwell=id==='hilbert'&&proving?77:18;
     if(elapsed>=dwell){elapsed=0;skip(1,true)}
     list.style.setProperty('--elapsed',elapsed/dwell)
   }
   list.innerHTML=ids.map(name=>'<button data-art="'+name+'"><canvas width="166" height="130" aria-hidden="true"></canvas><span></span></button>').join('');
   const tabs=Array.from(list.children),params=$$('#artParams button');
   tabs.forEach((button,i)=>{
     const name=ids[i];
     button.onclick=()=>select(name,current.get(name));
     button.onkeydown=e=>{
       if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
       e.preventDefault();
       const target=tabs[(i+ids.length+(e.key==='ArrowLeft'?-1:1))%ids.length];
       target.focus({preventScroll:true});target.click()
     };
     // Thumbnails are snapshots. Only the selected study runs an animation.
     const c=button.querySelector('canvas').getContext('2d');
     if(name==='returns')Studio.sculpture(c,166,130,0,0,0,0,false);
     else Forms.draw(c,166,130,0,name,0,0,0,false,true)
   });
   params.forEach((btn,k)=>{btn.dataset.variant=k;btn.onclick=()=>select(id,k)});
   tour.onclick=()=>{
     if(touring){stop();return}
     touring=true;elapsed=0;controls();onTour()
   };
   $('#figPrev').onclick=()=>skip(-1);$('#figNext').onclick=()=>skip(1);
   $('#homeView').onclick=()=>{stop();onReset()};
   // Keep the document's scroll position while the same canvas is enlarged.
   const slot=document.createElement('div');
   slot.hidden=true;view.before(slot);
   expand.onclick=()=>{
     if(zoom.open){zoom.close();return}
     slot.style.height=view.offsetHeight+'px';slot.hidden=false;
     zoom.append(view);zoom.showModal();controls();expand.focus({preventScroll:true})
   };
   zoom.onclose=()=>{
     slot.after(view);slot.hidden=true;controls();expand.focus({preventScroll:true})
   };
   window.addEventListener('popstate',()=>{
     if(zoom.open)zoom.close();
     const old=id,variant=current.get(id);
     read();
     if(old!==id||variant!==current.get(id)){stop();onChange(old!==id)}
   });
   function caption(){
     const k=current.get(id),key=[id,k,lang].join('-');
     if(key===rendered)return;
     rendered=key;
     tabs.forEach((btn,i)=>{
       const name=ids[i];
       btn.querySelector('span').textContent=labels[name][lang];
       btn.title=ResearchAtlas.names[name][lang];
       btn.setAttribute('aria-label',labels[name][lang]+' · '+btn.title);
       btn.setAttribute('aria-pressed',name===id)
     });
     const item=describe(id,k);
     view.dataset.model=id;
     const hilbert=id==='hilbert',movie=hilbert&&proving;
     if(unmount){stage=film.figureState;unmount();unmount=null;film.replaceChildren()}
     modes.hidden=!hilbert;film.hidden=!movie;
     view.classList.toggle('proving',movie);
     toggles[0].textContent=tr('Derive the group','生成を追う');
     toggles[1].textContent=tr('Choose images','置換を選ぶ');
     toggles.forEach((b,i)=>b.setAttribute('aria-pressed',proving===(i===0)));
     actions.show(hilbert&&!movie,Forms.params.hilbert[k]);
     $('#artKind').textContent=item.kind;
     const heading=$('#figName');
     heading.textContent=item.title;
     if(id==='hilbert'&&!lang){
       heading.replaceChildren(...item.title.split(/(?<=、)/).map(part=>{
         const phrase=document.createElement('span');phrase.textContent=part;return phrase
       }))
     }
     $('#figSymbol').innerHTML=formula(item.symbol);
     $('#artParams').setAttribute('aria-label',item.control);
     $('#knot').setAttribute('aria-label',item.title+tr('. Drag or use arrow keys to rotate. Double-click to reset.','。ドラッグか矢印キーで回転、ダブルクリックで視点を戻す'));
     $('#knotContext').innerHTML=mathText(item.text);
     $('#artLegend').innerHTML=(id==='hilbert'?insets(Forms.params.hilbert[k]):'')+mathText(item.legend);
     $('#knot').setAttribute('aria-describedby',id==='hilbert'?'artLegend knotContext':'knotContext');
     const paper=$('#paperPointer');
     paper.href=paperUrl(id);
     paper.innerHTML=tr('Read paper · ','論文を読む · ')+ResearchAtlas.names[id][lang]+ic('right');
     if(movie){
       const m=Forms.params.hilbert[k];
       paper.innerHTML=tr('Follow this step in the paper','論文の図解でこの場面を開く')+ic('right');
       unmount=Quintic.mount(film,id,stage,{
         m,stop,select:value=>select(id,Forms.params.hilbert.indexOf(value)),
         sync:(value,i)=>paper.href=paperUrl(id)+'&m='+value+'&part='+(i+1)+'#illustration'
       })
     }
     params.forEach((b,i)=>{
       b.innerHTML=formula(item.buttons[i]);
       b.setAttribute('aria-pressed',i===k)
     });
     controls()
   }
   return {get id(){return id},get inProof(){return id==='hilbert'&&proving},get touring(){return touring},get variant(){return current.get(id)},get zoomed(){return zoom.open},caption,tick,stop,action:actions.frame}
 }
 return {ids,choices,describe,mount}
})();
