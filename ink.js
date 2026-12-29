// Canvas carries the geometry. A sibling MathML layer follows the same
// transformed points. The label list is recycled so movement only updates CSS.
const MathInk=(()=>{
 const cache=new Map(),layers=new WeakMap();
 const digits={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','ʲ':'j','ᶜ':'c','ᵏ':'k','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','ⱼ':'j'};
 const translate={'·':'\\cdot ','×':'\\times ','→':'\\to ','ε':'\\varepsilon ','≤':'\\le ','≥':'\\ge ','−':'-','≈':'\\approx ','∅':'\\varnothing ','∪':'\\cup ','∩':'\\cap ','∖':'\\setminus ','⊥':'^\\perp ','…':'\\ldots ','⋮':'\\vdots ','⇔':'\\iff ','∞':'\\infty ','%':'\\%','↑':'\\uparrow ','⌊':'\\lfloor ','⌋':'\\rfloor '};
 const tex=s=>s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹ʲᶜᵏ]+/g,v=>'^{'+[...v].map(x=>digits[x]).join('')+'}')
    .replace(/[₁₂₃₄₅₆₇ⱼ]/g,v=>'_{'+digits[v]+'}').replace(/[·×→ε≤≥−≈∅∪∩∖⊥…⋮⇔∞%↑⌊⌋]/g,v=>translate[v])
    .replaceAll('log ','\\log ').replace('rank','\\operatorname{rank}').replace('v*','v_{*}').replace(/\s*\|\s*/g,'\\mid ').replace(/(\d),(?=\d{3}(?:\D|$))/g,'$1{,}');
 // Only whole mathematical labels are inferred. Bilingual captions with
 // mathematical fragments are marked up explicitly at their call sites.
 function markup(value){
   const s=String(value);
   if(!s||s==='–')return '';
   if(cache.has(s))return cache.get(s);
   let html='';
   if(s.includes('$'))html=mathText(s);
   else if(/^(?:\d+\/\d+|q\/x²?)$/.test(s)){
     const [a,b]=s.split('/');
     html=formula('\\dfrac{'+a+'}{'+tex(b)+'}')
   }
   else if(/^p\d+$/.test(s)||/^t\d+$/.test(s))html=formula(s[0]+'_{'+s.slice(1)+'}');
   else if(/^‖.*‖$/.test(s))html=formula('\\lVert '+tex(s.slice(1,-1))+'\\rVert');
   else if(/^[A-E]+(?: · \d+)?$/.test(s))html=formula(tex(s));
   else if(/^[0-9.,*%\s()|+\-\[\]=<>a-zA-Z·×→ε≤≥−≈∅∪∩∖⊥…⋮⇔∞↑⌊⌋⁰¹²³⁴⁵⁶⁷⁸⁹ʲᶜᵏ₁₂₃₄₅₆₇ⱼ]+$/.test(s)&&!/[a-zA-Z]{3}/.test(s.replace(/\b(log|rank)\b/g,'')))html=formula(tex(s));
   if(cache.size>1600)cache.clear();
   cache.set(s,html);
   return html
 }
 function frame(ctx,paint){
   let state=layers.get(ctx);
   if(!state){
     const canvas=ctx.canvas,holder=canvas.parentElement;
     holder.classList.add('ink-holder');
     const layer=document.createElement('div');
     layer.className='math-ink';layer.setAttribute('aria-hidden','true');
     canvas.after(layer);
     const sync=()=>{
       layer.style.cssText='left:'+canvas.offsetLeft+'px;top:'+canvas.offsetTop+'px;width:'+canvas.offsetWidth+'px;height:'+canvas.offsetHeight+'px';
     };
     const resize=new ResizeObserver(sync);
     resize.observe(canvas);resize.observe(holder);sync();
     state={layer,items:[],count:0,resize};layers.set(ctx,state)
   }
   state.count=0;
   paint();
   for(let i=state.count;i<state.items.length;i++)state.items[i].node.hidden=true
 }
 function place(ctx,value,x,y,size,color,align){
   const state=layers.get(ctx);if(!state)return false;
   const html=markup(value);if(!html)return false;
   const k=state.count++,m=ctx.getTransform(),w=ctx.canvas.width,h=ctx.canvas.height;
   let item=state.items[k];
   if(!item){
     const node=document.createElement('div');state.layer.append(node);
     state.items[k]=item={node}
   }
   const el=item.node;
   if(el.hidden)el.hidden=false;
   if(item.html!==html){el.innerHTML=html;item.html=html}
   const left=(m.a*x+m.c*y+m.e)*100/w,top=(m.b*x+m.d*y+m.f)*100/h;
   const font=size*m.d*100/h,scale=Math.min(1,m.a*h/(m.d*w)*720/448);
   const key=[left,top,font,scale,color,ctx.globalAlpha,align].join(',');
   if(item.key!==key){
     const tx=align==='left'?0:align==='right'?-100:-50;
     el.style.cssText='left:'+left+'%;top:'+top+'%;font-size:'+font+'cqh;color:'+color+';opacity:'+ctx.globalAlpha+';transform:translate('+tx+'%,-50%) scaleX('+scale+')';
     item.key=key
   }
   return true
 }
 function svgLabel(x,y,s,color,size){
   const html=markup(s);if(!html)return '';
   // Keep the SVG baseline convention, even as the containing viewBox scales.
   const w=Math.max(100,Math.min(460,(String(s).length+3)*size)),h=size*2.4;
   return '<foreignObject class="chart-ink" x="'+(x-w/2)+'" y="'+(y-size*.32-h/2)+'" width="'+w+'" height="'+h+'"><div xmlns="http://www.w3.org/1999/xhtml" style="font-size:'+size+'px;color:'+color+'">'+html+'</div></foreignObject>'
 }
 function release(ctx){const s=layers.get(ctx);if(s){s.resize.disconnect();s.layer.remove();layers.delete(ctx)}}
 return {markup,frame,place,svgLabel,release}
})();

