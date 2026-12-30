// Utility functions also used by the moving guides.
function binTail(d,k){
  let mass=2**(1-d),s=0;for(let i=0;i<d;i++){if(i>=k)s+=mass;mass*= (d-1-i)/(i+1)}return s
}
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
const Figures=(()=>{
 const all={},add=(id,description,tour,view)=>{all[id]={description,tour,view}};
 const t=(j,e)=>lang?e:j,M=mathText,F=x=>formula(String(x)),R=String.raw;
 const A=(n,f)=>seq(n,f).join(''),round=(x,n=3)=>+x.toFixed(n);
 const note=s=>'<div class="w-note">'+M(s)+'</div>';
 const eq=s=>'<div class="w-eq">'+F(s)+'</div>';
 const label=s=>'<div class="w-label">'+M(s)+'</div>';
 const side=(a,b)=>'<div class="w-side"><div>'+a+'</div><div>'+b+'</div></div>';
 const cell=(content,c='')=>'<span class="wc '+c+'">'+content+'</span>';
 const grid=(cols,s,cls='')=>'<div class="w-grid '+cls+'" style="--cols:'+cols+'">'+s+'</div>';
 function mat(rows,paint=(n)=>n?'sea':''){
   return grid(rows[0].length,rows.map((r,i)=>r.map((v,j)=>cell(F(v),paint(v,i,j))).join('')).join(''),'matrix')
 }
 function tap(axis,value,on,html,cls='',hint=''){
   return '<button type="button" class="w-tap '+cls+'" data-axis="'+axis+'" data-to="'+value+'" aria-pressed="'+!!on+'"'+(hint?' aria-label="'+hint+'"':'')+'>'+html+'</button>'
 }
 function choose(axis,current,legend,names,values){
    return '<fieldset><legend>'+M(legend)+'</legend><div class="w-choices">'+names.map((s,i)=>{
     const v=values?values[i]:i;return tap(axis,v,current===v,M(s))
    }).join('')+'</div></fieldset>'
 }
 const sea='#65dfcf',gold='#ffce8f',rose='#ff877a',ice='#f1f6ff',blue='#8aaeff',dim='#91aaba',fog='#344d60';
 const rect=(x,y,w,h,c,r=3,o=1)=>R`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" opacity="${o}"/>`;
 const L=(x,y,u,v,c=dim,w=1,dash='')=>line(x,y,u,v,c,w,dash?'stroke-dasharray="'+dash+'"':'');
 const dot=(x,y,r,c=sea)=>disc(x,y,r,c);
 const curve=(pts,c=sea,w=2,dash='')=>poly(pts,c,w,'none',dash?'stroke-dasharray="'+dash+'"':'');
 const fig=(s,h=238,w=500)=>svg(s,w,h,'class="w-svg" aria-hidden="true"');
 // All mathematical labelling stays in HTML/MathML, including labels within SVGs.
 const at=(x,y,tex,c=ice,size=16,w=110)=>R`<foreignObject x="${x-w/2}" y="${y-size*1.5}" width="${w}" height="${size*3}" style="overflow:visible"><div xmlns="http://www.w3.org/1999/xhtml" class="w-at" style="color:${c};font-size:${size}px">${F(tex)}</div></foreignObject>`;
 
 const ring=(x,y,r,c=fog,w=1)=>disc(x,y,r,'none',c,w);
 const vec=(x,y,r,a,c,w=2.6)=>L(x,y,x+r*Math.cos(a),y-r*Math.sin(a),c,w)+dot(x+r*Math.cos(a),y-r*Math.sin(a),w+1.9,c);
 const plot=(f,n=150)=>seq(n+1,i=>f(i/n));
 const sum=xs=>xs.reduce((a,b)=>a+b,0),mul=xs=>xs.reduce((a,b)=>a*b,1);
 const bits=(n,k)=>n.toString(2).padStart(k,'0');
 const pop=n=>n.toString(2).split('1').length-1;
 function rank(rows,p=0){
   const a=rows.map(r=>r.slice());let k=0;
   for(let j=0;j<a[0].length&&k<a.length;j++){
     let i=a.findIndex((r,h)=>h>=k&&Math.abs(r[j])>1e-8);if(i<0)continue;
     [a[k],a[i]]=[a[i],a[k]];
     for(let b=k+1;b<a.length;b++){
        let d=a[b][j];if(!d)continue;
        for(let l=j;l<a[b].length;l++)a[b][l]=p?((a[b][l]*a[k][j]-d*a[k][l])%p+p)%p:a[b][l]-d*a[k][l]/a[k][j]
     }k++
   }return k
 }
 const perms=a=>a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];
 const same=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
 function mount(host,id,restore){
   if(all[id].mount)return all[id].mount(host,id,restore);
   host.dataset.figure=id;
   const {description,tour,view}=all[id], [title,lead,scope]=description();
   let state=(restore||tour[0][0]).slice(),clock=0,playing=false,marker=-1;
   host.innerHTML='<div class="w-heading"><h2>'+M(title)+'</h2><p>'+M(lead)+'</p></div>'+
     '<div class="w-shell"><div class="w-tour"><button type="button" class="w-play"></button><div class="w-route">'+tour.map((s,i)=>'<button type="button" data-stop="'+i+'">'+M(t(s[1],s[2]))+'</button>').join('')+'</div></div>'+
     '<div class="w-pair"><div class="w-board"></div><div class="w-notes"><div class="w-tools"></div><div class="w-reading" aria-live="polite" aria-atomic="true"></div></div></div></div>'+
     '<div class="visual-scope"><h3>'+t('図で確かめたことと論文の主張','From the figure to the theorem')+'</h3><p>'+M(scope)+'</p></div>';
   const q=s=>host.querySelector(s),play=q('.w-play'),board=q('.w-board'),controls=q('.w-tools'),read=q('.w-reading');
// Sample the real typeset states before the first interaction. Use the same
   // container widths as the live diagram, including the paper-specific CSS.
   const pair=q('.w-pair');
   const reading=(head,body)=>'<h3>'+M(head)+'</h3><p>'+M(body)+'</p>';
   const samples=new Map();
   const sample=values=>{
     if(samples.has(String(values)))return;
     const [graphic,tools,head,body]=view(values.slice());
     samples.set(String(values),[graphic,tools,reading(head,body)])
   };
   tour.forEach(([values])=>sample(values));
   sample(state);
   // Also cover off-tour choices. Don't enumerate combinatorial input grids.
   for(const [values] of tour){
     for(const match of samples.get(String(values)).slice(0,2).join('').matchAll(/data-axis="(\d+)" data-to="(-?\d+)"/g)){
       if(samples.size>=12)break;
       const x=values.slice();x[+match[1]]=+match[2];sample(x)
     }
   }
   let width=0,disposed=false;
   function measure(force=false){
     if(disposed||!host.isConnected)return;
     const w=pair.clientWidth;
     if(!w||(!force&&w===width))return;
     width=w;
     const box=document.createElement('div');
     box.className='w-sizing';box.inert=true;box.setAttribute('aria-hidden','true');
     box.innerHTML=Array.from(samples.values(),([a,b,c])=>
       '<div class="w-pair"><div class="w-board">'+a+'</div><div class="w-notes"><div class="w-tools">'+b+'</div><div class="w-reading">'+c+'</div></div></div>').join('');
     pair.after(box);
     const tallest=selector=>Math.ceil(Math.max(...Array.from(box.querySelectorAll(selector),el=>el.offsetHeight)));
     const chart=tallest('.w-board'),tools=tallest('.w-tools'),words=tallest('.w-reading');
     const notes=box.querySelector('.w-notes'),style=getComputedStyle(notes);
     const gap=parseFloat(style.rowGap)||0;
     const text=(style.display==='grid'?Math.max(tools,words):tools+gap+words)+parseFloat(style.paddingTop)+parseFloat(style.paddingBottom);
     box.remove();
     pair.style.setProperty('--chart-size',chart+2+'px');
     pair.style.setProperty('--notes-size',Math.ceil(text)+3+'px');
     pair.style.setProperty('--tool-size',tools+'px');
     pair.classList.add('w-sized')
   }
   const observer=new ResizeObserver(()=>measure());
   observer.observe(pair);
   measure();
   document.fonts?.ready.then(()=>measure(true));
   // A media query can change even when the outer container is capped.
   const resize=()=>measure(true);
   window.addEventListener('resize',resize);
   window.addEventListener('pageshow',resize);
   function status(){
     play.innerHTML=ic(playing?'pause':'play')+(playing?t('一時停止','Pause'):t('順に見る','Play sequence'));
     play.setAttribute('aria-pressed',playing);
   }
   function stop(){clearTimeout(clock);playing=false;status()}
   function draw(focus){
     const [graphic,tools,head,body]=view(state);
     const cells=board.querySelectorAll('.wc,.w-tap');
     const previous=Array.from(cells,x=>x.textContent+x.className);
     board.innerHTML=graphic;controls.innerHTML=tools;
     if(previous.length){
       const next=board.querySelectorAll('.wc,.w-tap');
       if(next.length===previous.length)next.forEach((el,i)=>{
         if(previous[i]!==el.textContent+el.className)el.classList.add('changed')
       })
     }
     read.innerHTML=reading(head,body);
     marker=tour.findIndex(r=>same(r[0],state));
     host.querySelectorAll('[data-stop]').forEach((b,i)=>b.setAttribute('aria-pressed',i===marker));
     host.figureState=state.slice();
     if(focus){
       const buttons=Array.from(focus.root.querySelectorAll('[data-axis]'));
       const b=buttons[focus.index]?.dataset.axis===focus.axis?buttons[focus.index]:buttons.find(el=>el.dataset.axis===focus.axis&&el.dataset.to===focus.to);
       b?.focus({preventScroll:true})
     }
   }
   function go(i){state=tour[i][0].slice();draw()}
   function run(){
     clock=setTimeout(()=>{
       if(!host.isConnected||document.hidden||host.getBoundingClientRect().bottom<0||host.getBoundingClientRect().top>innerHeight)return stop();
       go(marker+1);if(marker===tour.length-1)stop();else run()
     },7600)
   }
   host.onclick=e=>{
     const b=e.target.closest('button');if(!b||!host.contains(b))return;
     if(b===play){
       if(playing)return stop();
       if(marker<0||marker===tour.length-1)go(0);
       playing=true;status();
       const shell=q('.w-shell'),box=shell.getBoundingClientRect();
       if(box.bottom>innerHeight&&box.top>96||box.top<0)shell.scrollIntoView({block:'start'});
       run();
       return
     }
     stop();
     if(b.hasAttribute('data-stop'))return go(+b.dataset.stop);
     if(!b.hasAttribute('data-axis'))return;
     const root=controls.contains(b)?controls:board;
     const focus={root,axis:b.dataset.axis,to:b.dataset.to,index:Array.from(root.querySelectorAll('[data-axis]')).indexOf(b)};
     state[+focus.axis]=+focus.to;
     draw(focus)
   };
   status();draw();return ()=>{
     disposed=true;stop();observer.disconnect();
     window.removeEventListener('resize',resize);
     window.removeEventListener('pageshow',resize)
   }
 }
 return {all,add,mount,t,M,F,R,A,round,note,eq,label,side,cell,grid,mat,tap,choose,sea,gold,rose,ice,blue,dim,fog,rect,L,dot,curve,fig,at,ring,vec,plot,sum,mul,bits,pop,rank,perms,same}
})();
