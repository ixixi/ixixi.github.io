// This is a computation on one quintic, not an enumeration of a known group.
// Array entries give images. compose(g,h) applies h first, then g.
const Quintic=(()=>{
 const {quinticWitness:witness,polyTex:poly}=Figures;
 const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)),id=seq(5,i=>i);
 const compose=(g,h)=>h.map(j=>g[j]),key=p=>p.join('');
 function power(g,k){
   let p=id;
   for(let j=0;j<k;j++)p=compose(g,p);
   return p
 }
 function fromFactors(w,order){
   // Orbit sizes, not names of roots, are supplied by reduction.
   const row=[],used=new Set();
   let offset=0;
   for(const f of w.parts){
     const d=f.length-1;
     if(!d||used.has(String(f)))throw Error('Non-squarefree reduction');
     used.add(String(f));
     for(let i=0;i<d;i++)row[order[offset+i]]=order[offset+(i+1)%d];
     offset+=d
   }
   if(offset!==order.length)throw Error('Wrong orbit sizes');
   return row
 }
 function closure(tau,swap){
   const root={p:id,via:'',word:'',parent:null,level:0};
   const layers=[[root]],nodes=[root],seen=new Map([[key(id),root]]);
   // The loop terminates on an empty frontier. No target order is used.
   for(let d=0;d<layers.length;d++){
     const next=[];
     for(const parent of layers[d])for(const [via,g] of [['t',tau],['s',swap]]){
       const p=compose(g,parent.p),stamp=key(p);
       if(seen.has(stamp))continue;
       const child={p,parent,word:via+parent.word,via,level:d+1};
       next.push(child);nodes.push(child);seen.set(stamp,child)
     }
     if(next.length)layers.push(next)
   }
   const totals=[];for(const layer of layers)totals.push((totals.at(-1)||0)+layer.length);
   return {tau,swap,nodes,layers,totals,seen}
 }
 const cache=new Map(),exponents=[1,5,12,38];
 function proof(m){
   if(cache.has(m))return cache.get(m);
   const a=witness(m,0),b=witness(m,1);
   const tau=fromFactors(a,id),sigma=fromFactors(b,id);
   const remaining=id.filter(i=>power(sigma,3)[i]!==i);
   if(new Set(id.map(i=>power(tau,i)[0])).size!==id.length||remaining.length!==2)throw Error('Missing cycle types');
   const cases=[1,2].map(d=>{
     const order=[0,d,...id.filter(i=>i!==0&&i!==d)];
     const representative=fromFactors(b,order);
     const s=power(representative,3);
     const swaps=id.map(i=>compose(power(tau,i),compose(s,power(tau,5-i))));
     return {d,representative,swaps,...closure(tau,s)}
   });
   const data={a,b,tau,sigma,cases,m};
   cache.set(m,data);return data
 }
 const word=w=>w?Array.from(w,k=>k==='t'?'\\tau':'s').join('\\,'):'\\mathrm{id}';
 function cycles(p){
   const seen=new Set(),terms=[];
   for(const i of id){
     if(seen.has(i))continue;
     const orbit=[];
     for(let j=i;!seen.has(j);j=p[j]){seen.add(j);orbit.push(j+1)}
     if(orbit.length>1)terms.push('('+orbit.join('\\;')+')')
   }
   return terms.join('')||'\\mathrm{id}'
 }
 const tex=tex=>formula(String(tex)),M=mathText;
 const teal='#75f4df',gold='#ffd08a',pale='#e7f4ff',sky='#91bcff',muted='#99b3c9';
 const colors=['#ffb063','#82e6ff','#dbacff','#99ef9a','#ff8fa8'];
 const {sin,cos,PI,hypot,min,max}=Math,tau=PI*2;
 const map=(n,f)=>seq(n,f).join(''),clamp=x=>min(1,max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x));
 const round=x=>Math.round(x*100)/100;
 const pos=(x,y)=>'translate('+round(x)+' '+round(y)+')';
 const move=(x,y,body,attrs='')=>`<g transform="${pos(x,y)}" ${attrs}>${body}</g>`;
 const dot=(x,y,r,c,o=1)=>`<circle cx="${round(x)}" cy="${round(y)}" r="${r}" opacity="${o}" fill="${c}"/>`;
 const ring=(x,y,r,c,width=1,dash='')=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" stroke-width="${width}" stroke-dasharray="${dash||'none'}" fill="none"/>`;
 const line=(a,b,c,w=1)=>`<path d="M${a}L${b}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
 const path=(d,c,w=1,attrs='')=>`<path d="${d}" stroke="${c}" fill="none" stroke-width="${w}" ${attrs}/>`;
 const xy=(x,y,r,t)=>[round(x+r*cos(t)),round(y+r*sin(t))];
 const radial=(x,y,r,n,i)=>xy(x,y,r,tau*i/n-PI/2);
 const lab=(x,y,s,c=pale,size=21,width=130)=>`<foreignObject x="${x-width/2}" y="${y-size*1.23}" width="${width}" height="${size*2.46}"><div xmlns="http://www.w3.org/1999/xhtml" class="qp-label" style="color:${c};font-size:${size}px">${tex(s)}</div></foreignObject>`;
 const halo=(x,y,r,c)=>dot(x,y,r*2.4,c,.055)+dot(x,y,r*1.62,c,.13)+dot(x,y,r*1.2,c,.21);
 const token=(i,col=colors[i],r=16)=>halo(0,0,r,col)+dot(0,0,r+1.7,'#071727')+dot(0,0,r,col)+lab(0,0,i+1,'#051526',r*1.48,46);
 const glowLine=(d,c,w=2)=>path(d,c+'17',w*6)+path(d,c+'45',w*2.6)+path(d,c,w);
 const arrow=(x,y,angle,color)=>`<path transform="${pos(x,y)} rotate(${angle*180/PI})" d="M-8 -5L1 0L-8 5" stroke="${color}" stroke-width="2.6" fill="none"/>`;
 const frame=content=>`<svg xmlns="http://www.w3.org/2000/svg" class="qp-art" viewBox="0 0 600 312" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`;
 function orbit(x,y,r,n,offset,col,split=false){
   const point=(i,k=1)=>radial(x,y,r*k,n,i);
   let art=ring(x,y,r+19,col+'4a',1,'2 5')+ring(x,y,r-19,col+'38');
   art+=map(n,i=>line([x,y],point(i),col+'36'));
   art+=ring(x,y,r,col+'19',11)+ring(x,y,r,col+'54',4)+ring(x,y,r,col,1.7);
   art+=map(n,i=>{
     const a=tau*(i+.57)/n-PI/2;
     return arrow(...xy(x,y,r,a),a+PI/2,col)+dot(...point(i),19,'#061723')+ring(...point(i),19,col,1.4)+lab(...point(i,1+38/r),offset+i+1,muted,19,35)
   });
   art+=lab(x,y,split?'d='+n:'\\tau',col,25);
   return art+map(n,i=>move(...point(i),token(i+offset,col),'data-orbit="'+[x,y,r,n,i].join(' ')+'"'))
 }
 function motion(el,time){
   const [x,y,r,n,i]=el.dataset.orbit.split(' ').map(Number);
   el.setAttribute('transform',pos(...radial(x,y,r,n,i+time)))
 }
 // The actual normalized roots share the same orientation on both sides.
 function normalized(m){
     const coefficients=seq(6,j=>{
       const a=3n**BigInt(j*m),b=2n**BigInt(j*m);
       return Number(a/b*b)/Number(a)
     });
     const before=seq(5,i=>i===2?[-1,0,0]:[cos(PI*(i+1)/3),sin(PI*(i+1)/3),0]);
     const after=before.map(([x,y])=>{
       // Simultaneous Horner evaluation of f and f' for complex Newton steps.
       for(let k=0;k<9;k++){
         let a=1,b=0,u=0,v=0;
         for(const term of coefficients.slice(1)){
           [u,v]=[u*x-v*y+a,u*y+v*x+b];
           [a,b]=[a*x-b*y+term,a*y+b*x]
         }
         const d=u*u+v*v;
         x-=(a*u+b*v)/d;y-=(b*u-a*v)/d
       }
       return [x,y,0]
     });
     const delta=after.map(([x,y],i)=>[x-before[i][0],y-before[i][1]]);
     const shift=max(...delta.map(v=>hypot(...v)));
     return {coefficients,before,after,delta,shift,zoom:({1:1,5:10,12:100,38:3000000})[m]}
 }
 function roots(m){
   const {before,after,zoom,delta}=normalized(m);
   const plane=(pts,x,c,tag)=>{
     const point=([a,b])=>[x+a*90,157-b*90];
     return dot(x,157,114,c,.032)+ring(x,157,103,c+'38')+ring(x,157,90,c+'90',1.6)+
       ring(x,157,51,c+'2e',1,'3 6')+map(48,i=>line(xy(x,157,98,i*tau/48),xy(x,157,i%4?102:106,i*tau/48),c+'80'))+
       line([x-112,157],[x+112,157],c+'44')+line([x,45],[x,269],c+'44')+
       lab(x,20,tag,c,22,230)+map(5,i=>{
         const p=point(pts[i]);
         return halo(...p,14,c)+dot(...p,8,c)+dot(...p,3,'#fff')
       })
   };
   return plane(before,141,gold,'\\operatorname{Gal}=C_2')+plane(after,459,teal,'G_{'+m+'}=?')+
     [0,1].map(i=>{
       const x=141+90*before[i][0],r=90*before[i][1];
       return `<ellipse cx="${x}" cy="157" rx="17" ry="${r}" stroke="${gold}66" stroke-dasharray="2 5" fill="none"/>`+
         [1,-1].map(sign=>move(x,157-sign*r,halo(0,0,7,gold)+dot(0,0,6,gold)+dot(0,0,3,pale),'data-pair="'+[x,r,sign].join(' ')+'"')).join('')
     }).join('')+
     arrow(313,157,0,pale)+line([287,157],[313,157],pale,2)+
     map(5,i=>{
       const [a,b]=delta[i],x=214+57*i,y=287,u=x+a*zoom*90,v=y-b*zoom*90;
       return ring(x,y,22,'#54849c')+line([x,y],[u,v],pale,2)+dot(x,y,3.6,gold)+halo(u,v,4,teal)+dot(u,v,3,teal)
     })+lab(117,287,'\\times '+String(zoom).replace(/\B(?=(\d{3})+(?!\d))/g,'\\,'),gold,19,136)
 }


 function diagrams(data){
   // Conjugate the swap by powers of the cycle. A separate edge for
   // each conjugate shows how the graph becomes a pentagon or pentagram.
   return data.cases.map(({swaps,d},k)=>{
     const x=k?452:148,at=i=>radial(x,164,98,5,i);
     const edge=(s,i)=>{
       const [a,b]=id.filter(j=>s[j]!==j);
       return `<g data-link="${i}">${glowLine('M'+at(a)+' L'+at(b),i?teal:gold,i?2.6:4)}</g>`
     };
     return lab(x,21,'s=(1\\;'+(d+1)+')',gold,23)+ring(x,164,115,'#a9d9fb55',1,'3 4')+
      ring(x,164,98,'#a9d9fb6b')+swaps.map(edge).join('')+
      map(5,i=>move(...at(i),token(i,pale,15)))
   }).join('')
 }
 function braid(row){
   // The rightmost letter acts first. Follow a source label (colour)
   // through each composition, starting from the ordered tuple.
   let items=id,last=0;
   const letters=['t','s','t'],xf=i=>165+i*90;
   const plate=(p,i,s)=>lab(72,37+i*78,s,i===2?gold:teal,23)+map(5,j=>move(xf(p[j]),37+i*78,token(j,colors[j],14)));
   let picture=plate(id,0,'\\mathrm{id}');
   for(const k of letters){
     const step=k==='t'?row.tau:row.swap,next=compose(step,items),y=37+last*78;
     picture+=`<g data-layer="${last+1}">`+map(5,j=>{
       const x=xf(items[j]),u=xf(next[j]),d=`M${x},${y+16}C${x},${y+45} ${u},${y+33} ${u},${y+62}`;
       return path(d,'#07192b',9)+glowLine(d,colors[j],3.2)
     })+plate(next,last+1,word(letters.slice(0,last+1).reverse().join('')) )+'</g>';
     items=next;last++
   }
   return picture
 }
 // Reserve one angular sector per leaf. A branch stays inside its sector,
 // even if only one long word survives to the outermost layer.
 const layouts=new WeakMap();
 function layout(row){
   if(layouts.has(row))return layouts.get(row);
   const pos=new Map(),leaves=new Map();
   for(const v of row.nodes.slice().reverse()){
     const size=leaves.get(v)||1;
     leaves.set(v,size);
     if(v.parent)leaves.set(v.parent,(leaves.get(v.parent)||0)+size)
   }
   const stride=tau/leaves.get(row.nodes[0]),r=10.4;
   for(const v of row.nodes){
     const from=pos.get(v.parent),start=from?.cursor||0;
     if(from)from.cursor+=leaves.get(v);
     const a=(start+leaves.get(v)/2)*stride-PI/2;
     const point=xy(0,0,r*v.level,a),col=v.via==='s'?gold:v.via?teal:pale;
     let d='';
     if(from){
       // Interpolate the angle at increasing radii, never cutting back
       // through inner rings or unrelated branches.
       const delta=v.level===1?0:from.a-a;
       d='M'+from.point+map(10,j=>{
         const t=(j+1)/10;
         return 'L'+xy(0,0,r*(v.level-1+t),a+delta*(1-ease(t)))
       })
     }
     pos.set(v,{a,point,d,col,cursor:start})
   }
   const rings=map(row.layers.length-1,i=>ring(0,0,r*(i+1),'#8faad926',.85));
   const art=rings+row.layers.map((layer,i)=>{
     let edges='',dots='';
     for(const v of layer){
       const {point,d,col}=pos.get(v);
       if(d)edges+=path(d,col+'54',4)+path(d,col,1.65);
       dots+=dot(...point,6,col,.16)+dot(...point,3.15,col)+dot(...point,1.3,pale)
     }
     return `<g data-depth="${i}">${edges}${dots}</g>`
   }).join('');
   const tree={pos,art,r};layouts.set(row,tree);return tree
 }
 function forest(row,k){
   const x=k?450:150,y=153;
   return lab(x,14,'s=(1\\;'+(row.d+1)+')',gold,21)+move(x,y,layout(row).art)+
     `<g data-front="${k}">${ring(x,y,0,'#baf8ef9a',1.4)}</g>`+
     `<g data-count="${k}">${lab(x,292,1,teal,27)}</g>`
 }
 // Recover the path from the actual parent pointers. Each stripe of the
 // braid applies the very same edge to the five incoming positions.
 function trace(row,node){
   const {pos}=layout(row),chain=[];
   for(let v=node;v;v=v.parent)chain.unshift(v);
   const slot=i=>322+49*i,endpoints=(v,y)=>map(5,i=>move(slot(v.p[i]),y,token(i,colors[i],12)));
   let tree='',strands='';
   const gap=196/max(1,node.level);
   chain.forEach((v,i)=>{
     const {point,d,col}=pos.get(v),time=i*.09;
     const step=child=>`<g class="qp-arrive" style="animation-delay:${time}s">${child}</g>`;
     tree+=step((d?glowLine(d,col,3.2):'')+dot(...point,4,col)+dot(...point,1.6,pale));
     if(!i)return;
     const y=30+(i-1)*gap;
     strands+=step(lab(280,y+gap/2,word(v.via),col,min(gap,21),28)+map(5,j=>{
       const a=slot(v.parent.p[j]),b=slot(v.p[j]);
       const curve=`M${a},${y}C${a},${y+gap*.46} ${b},${y+gap*.54} ${b},${y+gap}`;
       return path(curve,'#081828',8)+path(curve,colors[j],3.2)
     }))
   });
   if(!node.level)strands=map(5,i=>line([slot(i),30],[slot(i),226],colors[i],3.2));
   const last=pos.get(node);
   return move(128,128,tree+ring(...last.point,8,pale,1.8))+
     strands+endpoints(chain[0],25)+endpoints(node,231)
 }
 const stages=[
   ['丸め','Floors'],['五巡回','5-cycle'],['二次と三次','2 + 3'],['三乗','Cube'],['二つの配置','Two cases'],['合成','Compose'],['生成','Generate']
 ];
 const seconds=[8,9,9,10,10,10,17];
 const starts=seconds.map((_,i)=>seconds.slice(0,i).reduce((a,b)=>a+b,0));
 const duration=starts.at(-1)+seconds.at(-1);
 const caption=(z,k)=>{
   const {m,a,b,cases}=z;
   const formula='f_{'+m+'}(x)=\\sum_{j=0}^5\\lfloor q^j\\rfloor x^{5-j},\\quad q=(3/2)^{'+m+'}';
   const [v,n]=normalized(m).shift.toExponential(2).split('e');
   const delta='$'+v+'\\times10^{'+Number(n)+'}$';
   const degree=w=>'\\mathbb F_{'+w.p+'}';
   const parts=b.parts.map((f,i)=>'<span style="color:'+(i?teal:gold)+'">'+tex('('+poly(f)+')')+'</span>').join('');
   const tauTex='\\tau='+cycles(z.tau),sigTex='\\sigma='+cycles(z.sigma);
   const t=(ja,en)=>tr(en,ja);
   switch(k){
     case 0:return [
       t('根はほぼ動かない。何が変わるか','The roots barely move. What changes?'),
       tex(formula),roots(m),
       M(t('左は $q^j$、右は $\\lfloor q^j\\rfloor$ を係数に使います。','Left uses $q^j$. Right uses $\\lfloor q^j\\rfloor$.')),
       t('左の根は $1$ を除く $6$ 乗根に $q$ を掛けたものです。恒等写像と複素共役だけが作用します。右のガロア群 $G_m$ は、二つの素数を使って調べます。','Before rounding, the roots are $q$ times the sixth roots of unity other than $1$. Only identity and conjugation act. Two primes will reveal the group $G_m$ after rounding.'),
       t('根を $z=x/q$ で表示。下段は各根のずれを拡大した図で、拡大前の最大値は約 ','Both plots use $z=x/q$. The small disks magnify each shift. The largest shift is about ')+delta+t(' です。','.')]
     case 1:return [
       t('既約な五次式が一つの軌道を作る','One irreducible quintic, one orbit'),
       tex(degree(a)+'\\quad '+poly(a.a)),orbit(300,156,102,5,0,teal),
       tex('\\alpha\\mapsto\\alpha^{'+a.p+'}\\qquad '+tauTex),
       t('係数を $'+a.p+'$ で割った余りに替えると、一次・二次の因子がなく、五次式は既約です。フロベニウス写像が一つの根から出発して五つの根を巡ります。','Reduce the coefficients modulo $'+a.p+'$. No linear or quadratic factor divides this quintic, so it is irreducible. Frobenius visits all five roots in a single orbit.'),
       t('重根がないため、有限体での巡回型を $G_m$ の元が実現します。五巡回のべきだけなら置換はまだ $5$ 通りです。','Squarefree reduction gives the same cycle type in $G_m$. The powers of this cycle alone give just $5$ permutations.')]
     case 2:return [
       t('もう一つの素数で軌道が二つに分かれる','A second prime splits the orbit pattern'),
       tex(degree(b))+parts,orbit(151,156,80,2,0,gold,true)+orbit(444,156,89,3,2,teal,true),
       tex('\\alpha\\mapsto\\alpha^{'+b.p+'}\\qquad '+sigTex),
       t('同じ整数係数を今度は $'+b.p+'$ で還元します。相異なる既約因子の次数が $2$ と $3$ なので、一つの置換が二点を交換し、同時に残る三点を巡回させます。','Reduce the same coefficients modulo $'+b.p+'$. The two distinct irreducible factors have degrees $2$ and $3$. One permutation exchanges a pair while cycling the other three roots.'),
       t('色は既約因子に対応します。番号は各素数で独立に付けた仮の名前です。','Colours match the factors. At each prime the roots have been labelled independently.')]
     case 3:return [
       t('同じ置換を三回作用させる','Apply the same permutation three times'),
       tex(sigTex),orbit(151,156,80,2,0,gold,true)+orbit(444,156,89,3,2,teal,true),
       tex('\\sigma^3=(1\\;2)'),
       t('金色の二点は二回で戻り、三回目で再び交換されます。青緑の三点が元の位置に戻るのは三回目です。三乗が二点だけを交換する互換 $s$ になります。','The gold pair returns after two steps and swaps again on the third. The teal triple returns after three. Cubing therefore isolates a transposition $s$.'),
       t('白い番号は位置、色付きの番号は移動する根です。','Pale numbers mark positions. Coloured numbers follow the roots.')]
     case 4:return [
       t('互換の二点は五巡回のどこにあるか','Where does the swap lie on the cycle?'),
       tex(tauTex),diagrams(z),tex('\\tau^i s\\tau^{-i}\\quad (0\\le i<5)'),
       t('因数分解で分かるのは巡回の長さまでです。五巡回に沿って番号を振り直すと、互換は隣同士か一つ飛ばし。金色の一辺を五巡回で共役し、両方を調べます。','The factors determine cycle lengths, not relative labels. Start numbering along the five-cycle at a swapped point. The other point is one or two steps away, up to rotation and exchanging the endpoints.'),
       t('各辺は二点だけを交換できることを表します。どちらも連結なので、経路に沿う互換を往復させて両端だけを交換できます。','Every edge is an available swap. Both graphs are connected. Swaps along a path and back, omitting the last swap on return, exchange just its endpoints.')]
     case 5:return [
       t('二つの生成元を順に合成する','Compose the two generators'),
       tex(tauTex+'\\quad s='+cycles(cases[0].swap)),braid(cases[0]),tex('\\tau\\circ s\\circ\\tau='+cycles(compose(z.tau,compose(cases[0].swap,z.tau)))),
       t('隣同士の場合を例に、上から $\\tau,s,\\tau$ の順に作用させます。列が現在の位置で、番号と色が出発した根です。新しい操作を積の左に掛けます。','For the adjacent case, apply $\\tau$, then $s$, then $\\tau$ from top to bottom. Columns are positions. Each colour and number follows its starting root. Multiply on the left at each step.'),
       t('五つの行き先がすべて一致すれば、作り方が違っても同じ置換です。例えば $s^2$ は恒等置換に戻るので増えません。','Two words give the same permutation when all five images agree. For example, $s^2$ adds nothing because it returns to the identity.')]
     case 6:return [
       t('合成で初めて現れた置換だけを数える','Count only new permutations'),
       '<span style="color:'+teal+'">'+tex('\\tau\\circ g')+'</span>'+tex('\\longleftarrow\\;g\\;\\longrightarrow')+'<span style="color:'+gold+'">'+tex('s\\circ g')+'</span>',
       cases.map(forest).join(''),tex('B_0=\\{\\mathrm{id}\\}'),
       t('中心は恒等置換です。各点に五巡回（青緑）と互換（金）をそれぞれ左から合成し、五つの行き先の組が初出なら次の輪に加えます。点一つが置換一つです。','Start at the identity. From each dot, compose on the left with the five-cycle (teal) and with the swap (gold). Add one dot to the next ring for each new tuple of five images.'),
       t('円の下は累計です。$k$ 回目の合成で初めて加わった個数を左右に示します。両方で増加が止まったら、五つの根の並べ方の総数 $5!$ と比較します。','Below each tree is the running total. The two increments count first arrivals after $k$ operations. When both stop growing, compare the totals with $5!$, the number of ways to arrange five roots.')]
   }
 }


 function summary(z){
   const {cases}=z;
   const size=cases[0].nodes.length;
   const done=cases.every(c=>c.nodes.length===id.reduce((a,i)=>a*(i+1),1));
   return done?'|G_{'+z.m+'}|='+size+'=5!\\quad\\Longrightarrow\\quad G_{'+z.m+'}=S_5':'\\langle\\tau,s\\rangle\\subseteq G_{'+z.m+'}'
 }
 const phases=(z,k,u)=>{
   const {cases}=z;
   const length=max(...cases.map(c=>c.layers.length));
   // The final pass adds nothing. Show that pass before stating equality.
   const level=min(length,Math.floor(u*(length+3)));
   const sub=min(3,Math.floor(u*3.6));
   if(k===3){
     return ['\\sigma^0','\\sigma','\\sigma^2','s=\\sigma^3'][sub]+'='+cycles(power(z.sigma,sub))
   }
   if(k===4)return 'i='+min(4,Math.floor(u*5.6))+'\\qquad\\tau^i s\\tau^{-i}';
   if(k===6){
     if(level===length&&u*(length+3)>=length+1)return summary(z);
     const increments=cases.map(c=>c.layers[level]?.length||0);
     return 'k='+level+'\\qquad '+increments.map(n=>'+'+n).join('\\;\\big|\\;')
   }
   return ''
 };
 function drawStage(board,z,k){
   const [,upper,picture,bottom]=caption(z,k);
   board.dataset.step=k;
   board.innerHTML='<div class="qp-form">'+upper+'</div>'+frame(picture)+'<div class="qp-moment">'+bottom+'</div>';
   const dots=[...board.querySelectorAll('[data-orbit]')],levels=[...board.querySelectorAll('[data-depth]')],links=[...board.querySelectorAll('[data-link]')],layers=[...board.querySelectorAll('[data-layer]')];
   const counters=[...board.querySelectorAll('[data-count]')],rings=board.querySelectorAll('[data-front] circle');
   const result=board.querySelector('.qp-moment');
   const pairs=[...board.querySelectorAll('[data-pair]')].map(el=>[el,...el.dataset.pair.split(' ').map(Number)]);
   const length=max(...z.cases.map(c=>c.layers.length));
   let last='',prev=-1;
   return u=>{
     if(pairs.length){
       const a=PI*(ease((u-.08)*3.3)+ease((u-.55)*3.3));
       for(const [el,x,r,sign] of pairs)el.setAttribute('transform',pos(x+sign*17*sin(a),157-sign*r*cos(a)))
     }
     if(dots.length){
       const now=k===3?min(3,u*3.6):k===1?min(5,u*5.4):min(1,u*1.35);
       const steps=Math.floor(now)+ease((now%1-.12)/.75);
       dots.forEach(node=>motion(node,steps))
     }
     if(links.length)links.forEach(node=>node.style.opacity=.06+.94*ease((u*5.6-Number(node.dataset.link))*2.7));
     if(layers.length)layers.forEach(node=>{
       const phase=ease((u*3.8-Number(node.dataset.layer)+.85)*1.4);
       node.style.opacity=.04+.96*phase;
       node.setAttribute('transform',pos(0,-(1-phase)*22))
     });
     if(levels.length){
       const f=u*(length+3),n=min(length,Math.floor(f));
       for(const el of levels){
         const l=Number(el.dataset.depth);
         el.style.opacity=l>n?0:l===n?.45+.55*ease((f-n)*3):1
       }
       for(const ring of rings){
         ring.setAttribute('r',layout(z.cases[0]).r*min(length-1,f));
         ring.style.opacity=n>=length?0:1-f%1
       }
       if(prev!==n)counters.forEach((c,i)=>{
         const r=z.cases[i];c.innerHTML=lab(i?450:150,292,r.totals[min(n,r.totals.length-1)],teal,27)
       });
       prev=n
     }
     const label=phases(z,k,u);
     if(label&&label!==last){last=label;result.innerHTML=tex(label)}
   }
 }
 function description(){
   return [
     tr('From two primes to a Galois group','二つの素数からガロア群を決める'),
     tr('Take $q=(3/2)^m$ and round down each coefficient of the geometric quintic. Which permutations of its five roots come from a single automorphism fixing $\\mathbb Q$? We can decide this for a given example without solving for the roots.','等比数列 $1,q,\\ldots,q^5$ を係数とする五次式で、$q=(3/2)^m$ とし、各係数を切り捨てます。五つの根のどの置換が、有理数を固定する一つの自己同型から生じるでしょうか。具体的な指数では、根を解かずに判定できます。'),
     tr('This computation certifies the selected exponent. The paper checks $1\\le m\\le 10\\,000$ by modular factorization. A separate Hilbert specialization theorem covers all sufficiently large $m$. No overlap of the two ranges is assumed.','ここでの計算は選んだ指数に対する証明です。論文では $1\\le m\\le 10\\,000$ を有限体上の因数分解で確認しました。十分大きなすべての $m$ での成立は、別途ヒルベルト特殊化定理から従います。二つの範囲が重なるとは仮定していません。')
   ]
 }
 const labels=i=>stages[i][lang];
 const expButtons=(m,opts)=>opts.map(x=>`<button type="button" data-axis="1" data-to="${x}" aria-pressed="${m===x}">${tex('m='+x)}</button>`).join('');
 function view([k,m]){
   const z=proof(m),[title,top,art,lower,body,note]=caption(z,k);
   return ['<div class="qp-form">'+top+'</div>'+frame(art)+'<div class="qp-moment">'+lower+'</div>',expButtons(m,exponents),title,body+' '+note]
 }
 function audit(box,z){
   const t=(j,e)=>tr(e,j),[a,b]=z.cases;
   const title=t('計算をたどる · 因数分解と置換ごとの生成経路','Inspect the computation · Factors and paths to each permutation');
   const first=tr('Factorization over finite fields','有限体上の因数分解');
   const number=t('初めて作れる置換と累計','First appearances and cumulative counts');
   const length=max(a.layers.length,b.layers.length);
   const steps=map(length+1,level=>'<tr><th>'+tex(level)+'</th>'+z.cases.map(c=>'<td>'+tex(c.layers[level]?.length||0)+'</td><td>'+tex(c.totals[min(level,c.totals.length-1)])+'</td>').join('')+'</tr>');
   const sizes=c=>'<th colspan="2">'+tex('s=(1\\;'+(c.d+1)+')')+'</th>';
   const rows=[z.a,z.b].map(w=>'<div class="qp-reduction">'+tex('p='+w.p)+'<div>'+tex(poly(w.a))+(w.parts.length>1?'<br>'+tex('='+w.parts.map(f=>'('+poly(f)+')').join('')):'')+'</div></div>').join('');
   box.innerHTML=`<details class="qp-audit"><summary>${title}</summary>
    <h3>${first}</h3>
    <p>${M(t('各係数を $3^{jm}$ の $2^{jm}$ による整数除算で計算し、素数を小さい順に調べます。モニックな一次式と二次式で割り切れるかを調べ、因子が見つかれば商にも同じ判定を行います。重複因子のある素数は使いません。','Compute each coefficient by integer division of $3^{jm}$ by $2^{jm}$. Scan primes in order. Try monic divisors of degrees one and two, then repeat on the factors and quotient. Discard reductions with repeated factors.'))}</p>
    ${rows}
    <p>${M(t('分解体で $p$ の上の素点を一つ選びます。重根がないので五つの根は還元後も区別でき、その素点のフロベニウス元は剰余体で $\\alpha\\mapsto\\alpha^p$ として作用します。既約な $d$ 次因子の根が初めて戻るのは $d$ 回後です。','Choose a prime of the splitting field above $p$. The five roots remain distinct after squarefree reduction. A Frobenius element acts on their residues by $\\alpha\\mapsto\\alpha^p$. A root of an irreducible factor of degree $d$ first returns after $d$ applications.'))}</p>
    <h3>${number}</h3>
    <p>${M(t('$B_k$ は恒等置換に $\\tau$ と $s$ を合計 $k$ 回以下、任意の順に掛けた集合です。最短の積だけを記録します。','Let $B_k$ consist of products of at most $k$ letters from $\\tau$ and $s$, including the empty product. Keep one shortest word for each distinct result.'))}</p>
    <div class="qp-recurrence">${tex('B_{k+1}=B_k\\cup\\tau B_k\\cup sB_k')}</div>
    <table><thead><tr><th rowspan="2">${tex('k')}</th>${sizes(a)+sizes(b)}</tr><tr>${('<th>'+t('初出','New')+'</th><th>'+t('累計','Total')+'</th>').repeat(2)}</tr></thead><tbody>${steps}</tbody></table>
    <h3 id="products">${t('同じ置換を作る二つの積','Words for the same permutation')}</h3>
    <p>${M(t('スライダーで置換 $g$ を選ぶと、木の中心からその置換までの最短経路が光ります。青緑の辺は $\\tau$、金の辺は $s$ です。積を右から左に読み、五つの根の移動を上から下へたどってください。','Choose a permutation $g$ with the slider. The shortest path from the centre uses teal for $\\tau$ and gold for $s$. Read the product from right to left. Follow each root from top to bottom.'))}</p>
    <p>${M(t('初期表示の $g=(1\\;3)$ は、隣同士を交換する場合には最短でも $7$ 回の操作が必要です。一つ飛ばしなら $1$ 回で済みます。どちらも下段で $1$ と $3$ だけが入れ替わります。','Initially $g=(1\\;3)$. The adjacent swap takes at least $7$ steps together with the five-cycle to produce $g$. With the other swap, one step suffices. In both panels only $1$ and $3$ exchange places in the bottom row.'))}</p>
    <div class="qp-inspect"><div class="qp-sample"></div><input type="range" min="0" max="${a.nodes.length-1}" value="${a.nodes.indexOf(a.seen.get(key(b.swap)))}" aria-label="${t('生成された置換を選ぶ','Select a generated permutation')}">
    <div class="qp-trace">${z.cases.map(c=>`<div class="qp-case">
     <div class="qp-product"></div>
     <svg viewBox="0 0 550 256" class="qp-route" aria-hidden="true">
       ${move(128,128,layout(c).art,'opacity=".22"')}
       <g class="qp-highlight"></g>
     </svg></div>`).join('')}</div></div>
   </details>`;
   const slider=box.querySelector('input'),panels=box.querySelectorAll('.qp-case');
   slider.oninput=()=>{
     const p=a.nodes[+slider.value].p;
     slider.setAttribute('aria-valuetext',p.map(x=>x+1).join(', '));
     box.querySelector('.qp-sample').innerHTML=tex('g=\\begin{pmatrix}1&2&3&4&5\\\\'+p.map(i=>i+1).join('&')+'\\end{pmatrix}');
     z.cases.forEach((c,i)=>{
       const node=c.seen.get(key(p));
       panels[i].querySelector('.qp-product').innerHTML=tex('s='+cycles(c.swap)+'\\quad k='+node.level)+'<span>'+tex('g='+word(node.word))+'</span>';
       panels[i].querySelector('.qp-highlight').innerHTML=trace(c,node)
     })
   };slider.oninput()

 }


 function mount(host,id,restore,hero=null){
   const t=(j,e)=>tr(e,j);
   const small=!!hero,parameters=new URLSearchParams(location.search),reduced=matchMedia('(prefers-reduced-motion: reduce)');
   const start=Number(parameters.get('part'))-1;
   const initial=restore?restore[0]:Number.isInteger(start)&&stages[start]?start:0;
   let m=hero?.m||restore?.[1]||+parameters.get('m')||12;
   if(!exponents.includes(m))m=12;
   let z=proof(m),time=starts[initial],last=0,visible=false,raf=0,k=-1,paint,playing=!reduced.matches;
   const q=s=>host.querySelector(s);
   const [headline,intro,scope]=description();
   const narrative=()=>stages.map((_,i)=>{
     const [title,,,,captionText,extra]=caption(z,i);
     return '<div class="qp-lines"><h3>'+title+'</h3><p>'+M(captionText)+'</p><p>'+M(extra)+'</p></div>'
   }).join('');
   host.dataset.figure='hilbert';
   const tabs=stages.map((names,i)=>`<button type="button" data-stop="${i}">${labels(i)}</button>`).join('');
   const digits=small?[5,12,38]:exponents;
   host.innerHTML=(small?'':'<div class="w-heading"><h2>'+headline+'</h2><p>'+M(intro)+'</p></div>')+
    `<div class="qp-film ${small?'qp-home':'qp-page'}">
       <div class="qp-meta"><span>${small?t('五次式のガロア群','Galois group of a quintic'):t('指数を選ぶ','Exponent')}</span><div class="qp-exp">${expButtons(m,digits)}</div></div>
       <div class="qp-layout w-pair w-sized">
        <div class="qp-deck"><div class="qp-scene"></div>
         <div class="qp-transport"><button type="button" class="qp-play"></button>
          <input type="range" class="qp-time" min="0" max="${duration}" step="0.05" aria-label="${t('証明の再生位置','Proof timeline')}"/>
          <button type="button" class="qp-restart" aria-label="${t('最初から見る','Replay from start')}">${ic('rotate')}</button></div>
          <div class="qp-tabs">${tabs}</div>
        </div>
        <div class="qp-copy">${narrative()}</div>
       </div></div>`+
    (small?'':'<div class="qp-extra"></div><div class="visual-scope"><h3>'+t('この計算と主定理の関係','What the finite computation proves')+'</h3><p>'+M(scope)+'</p></div>');
   const board=q('.qp-scene'),slider=q('.qp-time'),play=q('.qp-play');
   const notes=()=>[...host.querySelectorAll('.qp-lines')];
   const finish=t('どちらの配置でも、新しい置換がなくなったときの累計は $5!$ です。すべてが $G_m$ の元で、五つの根の置換はこれで尽きます。','Both trees contain $5!$ distinct permutations. Each belongs to $G_m$, and together the elements of either tree exhaust all permutations of the five roots.');
   const switches=[...host.querySelectorAll('[data-stop]')];
   function status(){
     const replay=time>=duration;
     play.innerHTML=ic(playing?'pause':'play')+t(playing?'一時停止':replay?'もう一度':'再生',playing?'Pause':replay?'Replay':'Play');
     play.setAttribute('aria-pressed',playing)
   }
   function update(force=false){
     const index=starts.findLastIndex(v=>v<=time);
     if(k!==index||force){
       k=index;host.figureState=[k,m];
       paint=drawStage(board,z,k);
       switches.forEach((b,i)=>b.setAttribute('aria-pressed',i===k));
       notes().forEach((e,i)=>e.setAttribute('aria-hidden',i!==k));
       if(small)hero.sync(m,k);
     }
     const pos=clamp((time-starts[k])/seconds[k]);
     paint(reduced.matches?1:pos);
     if(k===6){
       const end=notes()[k].lastElementChild;
       const complete=reduced.matches||time>=duration-seconds[k]*2/(z.cases[0].layers.length+3);
       if(complete!==end.hasAttribute('data-complete')){
         end.toggleAttribute('data-complete',complete);
         end.innerHTML=M(complete?finish:caption(z,k)[5])
       }
     }
     slider.value=time;
     slider.style.setProperty('--t',time/duration*100+'%');
     slider.setAttribute('aria-valuetext',labels(k))
   }
   function loop(ms){
     raf=0;
     if(!visible||!playing||document.hidden){last=0;return}
     if(!last||ms-last>=32){
       if(last)time=min(duration,time+min(.2,(ms-last)/1000));
       last=ms;update();
       if(time>=duration){playing=false;status();return}
     }
     raf=requestAnimationFrame(loop)
   }
   function resume(){
     last=0;status();
     if(playing&&visible&&!document.hidden&&!raf)raf=requestAnimationFrame(loop)
   }
   function go(i){
     time=starts[i];playing=!reduced.matches;update(true);resume()
   }
   const obs=new IntersectionObserver(es=>{visible=es[0].isIntersecting;resume()});
   obs.observe(board);
   function reduce(){
     if(reduced.matches)playing=false;
     update();resume()
   }
   document.addEventListener('visibilitychange',resume);
   reduced.addEventListener('change',reduce);
   host.onclick=e=>{
     const b=e.target.closest('button');
     if(!b)return;
     if(small)hero.stop();
     if(b===play){
       if(time>=duration)time=0;
       playing=!playing;update();resume()
     }else if(b===q('.qp-restart'))go(0);
     else if(b.hasAttribute('data-stop'))go(+b.dataset.stop);
     else if(b.hasAttribute('data-to')){
       const value=+b.dataset.to;
       if(value===m)return;
       if(small){hero.select(value);return}
       m=value;z=proof(m);
       host.querySelectorAll('[data-to]').forEach(btn=>btn.setAttribute('aria-pressed',+btn.dataset.to===m));
       q('.qp-copy').innerHTML=narrative();audit(q('.qp-extra'),z);go(k)
     }
   };
   slider.oninput=()=>{
     if(small)hero.stop();
     time=+slider.value;playing=false;update();resume()
   };
   if(!small){
     audit(q('.qp-extra'),z);
     if(location.hash==='#products'){
       q('.qp-audit').open=true;
       if(!restore)document.fonts.ready.then(()=>{
         if(host.isConnected&&location.hash==='#products')q('#products')?.scrollIntoView({block:'start',behavior:'instant'})
       })
     }
   }
   update();status();
   return ()=>{
     playing=false;obs.disconnect();cancelAnimationFrame(raf);
     document.removeEventListener('visibilitychange',resume);
     reduced.removeEventListener('change',reduce);host.onclick=null;
   }
 }
 Figures.add('hilbert',description,stages.map((s,i)=>[[i,12],...s]),view);
 Figures.all.hilbert.mount=mount;
 return {proof,layout,trace,mount,closure,compose,word,view,normalized,fromFactors,phases,summary}
})();

