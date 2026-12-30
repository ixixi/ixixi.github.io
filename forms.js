// A permutation is the complete list [sigma(1),...,sigma(5)] (zero-based
// internally). Filter the actual group elements, never independent edges.
const RootActions=(()=>{
 const ink=['#ffb063','#82e6ff','#dbacff','#99ef9a','#ff8fa8'];
 const id=[0,1,2,3,4], conjugate=[4,3,2,1,0];
 const all=[];
 function extend(row){
   if(row.length===5){all.push(row);return}
   for(const j of id)if(!row.includes(j))extend([...row,j])
 }
 extend([]);
 // Open with two transformations agreeing at 1. The second example
 // moves every root. The sequence then runs through S5 without repeats.
 const first=[[4,1,2,3,0],[4,0,1,2,3],[0,2,3,1,4],conjugate,id];
 const rest=all.filter(p=>!first.some(f=>p.every((n,i)=>n===f[i])));
 const ordered=first.concat(rest.map((_,i)=>rest[(i*53)%rest.length]));
 function restrict(prefix){
   const fits=p=>prefix.every((x,i)=>p[i]===x);
   return [[conjugate,id].filter(fits),ordered.filter(fits)]
 }
 // First incompatible image, together with the images that were still
 // possible immediately before it. Once root 1 is chosen, the rest are forced.
 function obstruction(prefix){
   let possible=[id,conjugate];
   for(const [source,image] of prefix.entries()){
     const next=possible.filter(p=>p[source]===image);
     if(!next.length)return {source,allowed:possible.map(p=>p[source])};
     possible=next
   }
   return null
 }
 function cycles(p){
   const seen=new Set(),list=[];
   for(const i of id){
     if(seen.has(i))continue;
     const parts=[];
     for(let j=i;!seen.has(j);j=p[j]){parts.push(j+1);seen.add(j)}
     if(parts.length>1)list.push('('+parts.join('\\,')+')')
   }
   return list.join('')||'\\mathrm{id}'
 }
 const groups=restrict([]),period=5.6;
 function frame(t,options=groups,still=false){
   const turn=Math.floor(t/period),time=t-turn*period;
   const right=options[1][turn%options[1].length];
   // Match the first image whenever possible, to expose forced *other* images.
   const left=options[0].find(p=>p[0]===right[0])||options[0][turn%options[0].length]||null;
   const u=still?1:Studio.smooth((time-.58)/2.55);
   return {left,right,u,turn}
 }
 return {ink,restrict,obstruction,cycles,frame,period}
})();

// Geometric models for the six studies accompanying the torus knots.
// All point sets and curves below are generated from the stated example.
// Only the projections, lighting, and interpolation between samples are visual choices.
const Forms=(()=>{
 const {PI,tau,cos,sin,smooth,clamp,mix,seq,rotation,path,glow,ball,firmament}=Studio;
 const {exp,min,max,sqrt,abs,hypot,round}=Math;
 const data=new Map();
 function cached(key,fn){
   if(!data.has(key))data.set(key,fn());
   return data.get(key)
 }
 const polar=(r,a,z)=>[r*cos(a),r*sin(a),z];
 const gradient=(a,b,f)=>a.map((x,i)=>round(mix(x,b[i],clamp(f))));
 const rgb=(c,l=1,a=1)=>'rgba('+round(c[0]*l)+','+round(c[1]*l)+','+round(c[2]*l)+','+a+')';
 const hot=[255,166,92],violet=[178,133,255],aqua=[79,241,224],pink=[255,113,176],blue=[73,143,255];
 const white=[242,251,255];
 const theme={hilbert:'#153677',error:'#3a44a6',cycles:'#235688',tt:'#503aa2',pisot:'#8e3c41',nodes:'#126887'};
 const params={hilbert:[5,12,38],error:[5,3,8],cycles:[8,5,9],pisot:[18,9,27],tt:['ABCABC','ABABCC','AABBCC'],nodes:[0,.24,.48]};
 const at=(a,k)=>a[(k+a.length)%a.length];
 const lerp3=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
 function pearl(c,p,size,col,amount=1){
    const [x,y]=p;
    c.save();c.globalAlpha*=amount;
    if(size>2.8)glow(c,x,y,size*4,col,.34);
    ball(c,x,y,size*1.19,'#061622');
    const g=c.createRadialGradient(x-size*.3,y-size*.35,0,x,y,size*1.08);
    g.addColorStop(0,'#ffffff');g.addColorStop(.4,col);g.addColorStop(.85,col+'9a');g.addColorStop(1,'#f2ffffc7');
    ball(c,x,y,size,g);c.restore()
 }
 function base(c,w,h,t,key,tiny){
   c.clearRect(0,0,w,h);const s=min(w,h);
   c.save();c.lineCap=c.lineJoin='round';
   if(!tiny)firmament(c,w,h,t,136,.52);
   c.translate(w/2,h/2);
   glow(c,0,0,s*.57,theme[key],.25);
   if(tiny)return;
   c.save();c.lineWidth=.75;
   for(const [r,stroke,dash] of [[.422,'#9cccea26',[]],[.475,'#acdefb44',[1,6]]]){
     c.beginPath();c.arc(0,0,s*r,0,tau);c.setLineDash(dash);c.strokeStyle=stroke;c.stroke()
   }
   c.setLineDash([]);
   for(let i=0;i<80;i++){
     const a=i*tau/80+.016*t,start=s*.495,l=i%5?2:6;
     path(c,[polar(start,a,0),polar(start+l,a,0)],i%5?'#afdbff40':'#c5ecff8b',.75)
   }
   c.restore()
 }
 // Fit an orthographic projection without changing relative distances.
 function camera(w,h,turn,points,width=.83,height=.88){
   let x=Infinity,y=x,z=x,X=-x,Y=-x,Z=-x;
   for(const v of points){
     const [a,b,d]=turn(v);
     x=min(x,a);X=max(X,a);y=min(y,b);Y=max(Y,b);z=min(z,d);Z=max(Z,d)
   }
   const k=min(w*width/max(X-x,.001),h*height/max(Y-y,.001),min(w,h)*.66),mx=(x+X)/2,my=(y+Y)/2;
   const map=([a,b,d])=>[(a-mx)*k,(my-b)*k,(d-z)/max(Z-z,.01)];
   return p=>map(turn(p))
 }
 function glint(c,p,size,col){
   glow(c,p[0],p[1],size*7,col,.45);glow(c,p[0],p[1],size*2,col,.9);
   ball(c,p[0],p[1],size,'#fffaf1')
 }
 // Graph of Re (x+iy)^d. The rim is the diagonal evaluation of the tensor.
 function harmonicPoint(d,r,a){return polar(r,a,r**d*cos(d*a))}
 function disk(d,small){
   return cached('disk'+d+small,()=>{
     const m=small?30:54,n=d*(small?14:26),sample=i=>1-(1-i/m)**1.65;
     const rings=seq(m+1,j=>seq(n,i=>{
       const a=tau*i/n,r=sample(j),p=harmonicPoint(d,r,a);
       return {p,a,r,normal:[-d*r**(d-1)*cos((d-1)*a),d*r**(d-1)*sin((d-1)*a),1]}
     }));
     return {m,n,rings,outline:rings[m].map(x=>x.p)}
   })
 }
 function harmonic(c,w,h,t,d,dx,dy,small){
   const {m,n,rings,outline}=disk(d,small);
   const orient=rotation(dx,-.91+dy+.14*sin(.23*t),-.17);
   const phi=t*.136+.52,cs=cos(phi),sn=sin(phi);
   const rot=([x,y,z])=>orient([x*cs-y*sn,x*sn+y*cs,z]);
   const view=camera(w,h,rot,outline,.82,.86),s=min(w,h)/420;
   const grid=rings.map(row=>row.map(({p})=>view(p)));
   const tiles=[];
   for(let j=0;j<m;j++){
     for(let i=0;i<n;i++){
       const a=grid[j][i],b=at(grid[j],i+1),e=grid[j+1][i],f=at(grid[j+1],i+1);
       const {p,normal,r}=rings[j+1][i];
       const [nx,ny,nz]=rot(normal),L=hypot(nx,ny,nz),rim=(1-abs(nz)/L)**2;
       const depth=(a[2]+b[2]+e[2]+f[2])/4;
       const hue=p[2]>0?gradient([75,144,248],[61,255,208],.22+1.4*abs(p[2])):gradient([134,119,253],[255,125,135],.27+1.25*abs(p[2]));
       const spec=(abs((nx*.43-ny*.54+nz*.72)/L))**9;
       const pulse=(.5+.5*cos(25*r-2.15*t+i*tau/n))**9;
       tiles.push({a,b,e,f,depth,hue,rim,spec,pulse,i,j,r})
     }
   }
   tiles.sort((a,b)=>a.depth-b.depth);
   for(const {a,b,e,f,depth,hue,rim,spec,pulse,i,j,r} of tiles){
     const light=.11+.14*depth+.23*rim+.20*spec+.07*pulse;
     const color=rgb(hue,light);
     path(c,[a,b,f,e],color,.87,color);
     const power=.37+.39*depth+.3*rim+.6*spec+.29*pulse;
     path(c,[e,f],rgb(hue,power,.85),j===m-1?max(1.2,1.85*s):.82);
     if(i%2===0)path(c,[a,e],rgb(hue,power,.43),.65);
     if(j===m-1||((i+13*j)%59===0&&r>.15)){
       if(j===m-1&&i%3===0)glow(c,e[0],e[1],9*s,'#94f6ff',.15);
       if((i+13*j)%59===0)ball(c,e[0],e[1],.78,rgb(white,power,.76))
     }
   }
   for(let j=0;j<2*d;j++){
     const a=j*PI/d,p=view(harmonicPoint(d,1,a)),col=j%2?'#ff8897':'#60ffde';
     glow(c,p[0],p[1],19*s,col,.45);ball(c,p[0],p[1],max(1.1,2.3*s),col)
   }
   const theta=.61*t+.2;
   const beam=seq(56,i=>view(harmonicPoint(d,i/55,theta)));
   path(c,beam,'#ffdf9966',3*s);path(c,beam,'#fff1b7',1.15);
   glint(c,beam[55],max(1.65,3.5*s),'#ffbf63')
 }

 // The full Boolean cube, projected by assigning each coordinate a 3-vector.
 // Highlight {i}, {i,i+1}, {i+1} with indices taken cyclically.
 function cube(n){
   return cached('cube'+n,()=>{
     const basis=seq(n,i=>{
       const a=tau*i/n,r=1+.085*sin(3*a+.4);
       return polar(r,a,.43+.16*sin(2*a+.6)+.074*sin(7.7*i))
     });
     const nodes=seq(2**n,k=>basis.reduce((p,b,j)=>p.map((v,u)=>v+((k>>j&1)-.5)*b[u]),[0,0,0]));
     const edges=[];
     nodes.forEach((p,k)=>basis.forEach((u,j)=>{if(!(k>>j&1))edges.push([k,k|(1<<j),j])}));
     const loop=seq(n,j=>[1<<j,(1<<j)|(1<<((j+1)%n))]).flat();
     return {nodes,edges,loop}
   })
 }
 function boolean(c,w,h,t,n,dx,dy,small,tiny){
   const {nodes,edges,loop}=cube(n),s=min(w,h)/420;
   const a=.15*t+.15,orient=rotation(dx,-.97+dy+.27*sin(.26*t),-.31+.15*cos(.34*t));
   const rot=([x,y,z])=>orient([x*cos(a)-y*sin(a),x*sin(a)+y*cos(a),z]);
   const view=camera(w,h,rot,nodes,.8,.85),ps=nodes.map(view);
   const wire=edges.map(([i,j,k])=>[ps[i],ps[j],k]).sort(([a,b],[e,f])=>a[2]+b[2]-e[2]-f[2]);
   const pulse=t*1.5;
   c.save();c.globalCompositeOperation='lighter';
   for(let j=0;j<wire.length;j++){
     const [u,v,k]=wire[j],z=(u[2]+v[2])/2;
     const f=.5+.5*sin(k*tau/n+z*5-t*1.2),color=gradient([41,114,195],[104,229,254],f);
     const lum=n===9?.62:n===5?1.8:1;
     path(c,[u,v],rgb(color,.64,lum*(.07+z*.32)),(.4+z*.9)*max(.6,s));
     if(!small&&j%9===0){
       const p=lerp3(u,v,(pulse*.25+j*.618)%1);
       ball(c,p[0],p[1],.75,rgb(color,1,.68))
     }
   }
   c.restore();
   for(const pt of ps.slice().sort((a,b)=>a[2]-b[2])){
     const z=pt[2],r=(.64+2.3*z*z)*(n===5?1.48:1)*s;
     if(z>.78)glow(c,pt[0],pt[1],r*4,'#2495f4',.33);
     ball(c,pt[0],pt[1],max(.45,r),rgb([161,229,255],.6+.55*z,.33+.67*z))
   }
   const active=loop.map(i=>ps[i]);
   const u=t*1.88%active.length;
   for(let j=0;j<loop.length;j++){
     const p=active[j],q=at(active,j+1);
     path(c,[p,q],'#0b1628',max(3.2,s*6));
     path(c,[p,q],'#fb845553',s*8);
     path(c,[p,q],j===Math.floor(u)?'#fff3b3':'#ffac62',max(1.8,s*2.75))
   }
   active.forEach((p,i)=>pearl(c,p,max(1.8,(i%2?5.5:4.4)*s),i%2?'#ff8648':'#fff098'));
   const s0=Math.floor(u);
   glint(c,lerp3(active[s0],at(active,s0+1),u-s0),max(1.65,4.3*s),'#ff983d')
 }
 // The Pisot example has conjugates z, z-bar. Draw their integer powers as
 // marked points on two interpolating helices. Height is the exponent.
 const alpha=1.324717957244746;
 const rho=1/sqrt(alpha),arg=Math.acos(-alpha/(2*rho));
 const conjugate=(u,side=1)=>polar(rho**u,side*u*arg,0);
 function helixPoint(n,u,side){const [x,y]=conjugate(u,side);return [x,(u/n-.5)*1.83,y]}
 function pisot(c,w,h,t,n,dx,dy,small){
   const cameraTurn=rotation(.44+dx+t*.18,.36+dy+.18*cos(t*.2),-.39);
   const view=camera(w,h,cameraTurn,seq(157,i=>helixPoint(n,n*i/156,1)).concat(seq(157,i=>helixPoint(n,n*i/156,-1))),.79,.845);
   const s=min(w,h)/420;
   const loc=(u,theta,r=1)=>view([r*rho**u*cos(theta),(u/n-.5)*1.83,r*rho**u*sin(theta)]);
   const rods=[];
   // Circular cross-sections have radius |z|^u.
   for(let j=0;j<=n*3;j++){
     const u=j/3,points=seq(73,i=>loc(u,tau*i/72));
     path(c,points,j%3?'#629ed734':'#85d5ff6b',j%3?.52:.79)
   }
   for(let j=0;j<36;j++){
     const a=tau*j/36;
     path(c,seq(50,i=>loc(n*i/49,a)),j%3?'#93c4ff19':'#93c4ff41',.64)
   }
   // Both members of a conjugate pair have the same real part.
   for(let u=1;u<=n;u++){
     const pair=[-1,1].map(sign=>view(helixPoint(n,u,sign)));
     path(c,pair,'#d5c9ff69',.8);
     const p=lerp3(...pair,.5);
     ball(c,p[0],p[1],max(.7,s*1.8),'#f7f2d2')
   }
   const steps=n*(small?22:36);
   for(const sign of [-1,1]){
     const A=sign===1?[255,148,76]:[65,239,239];
     const B=sign===1?[255,108,169]:[119,143,255];
     const points=seq(steps+1,i=>loc(n*i/steps,sign*arg*n*i/steps));
     for(let j=0;j<steps;j++){
       const u=j*n/steps;
       const p=points[j],q=points[j+1],z=(p[2]+q[2])/2;
       const thick=max(1.3,s*(.32+.68*rho**u)*9);
       const color=gradient(A,B,j/steps);
       rods.push([p,q,z,thick,color,u,sign]);
     }
   }
   rods.sort((a,b)=>a[2]-b[2]);
   for(const [p,q,z,b,col,u,sign] of rods){
     const line=[p,q];
     const power=.5+.5*cos(u*4-3*t+sign);
     path(c,line,rgb(col,.82,.08),2*b);
     path(c,line,rgb(col,.33+.34*z),b);
     path(c,line,rgb(col,.62+.5*z+.23*power),b*.60);
     path(c,line,rgb(gradient(col,white,.3+.65*power),.75+.32*z),max(.65,b*.2))
   }
   const dots=[];
   for(let u=1;u<=n;u++)for(const sign of [-1,1]){
     const p=view(helixPoint(n,u,sign));
     dots.push([p,max(1.65,(3.6+3.9*rho**u)*s),sign>0?'#ffb873':'#8efcff'])
   }
   dots.sort((a,b)=>a[0][2]-b[0][2]).forEach(args=>pearl(c,...args));
   const u=t*1.55%n;
   for(const sign of [-1,1]){
     const p=view(helixPoint(n,u,sign));
     glint(c,p,max(1.8,s*3.8),sign>0?'#ffb66c':'#8bfff4')
   }
 }

 // A state at cut j is precisely an assignment to pairs crossing the cut.
 // Draw all eight contributing terms. They share nodes when states agree.
 function states(word){
   return cached('tt'+word,()=>seq(7,j=>{
     const split=[...'ABC'].filter(v=>word.indexOf(v)<j&&word.lastIndexOf(v)>=j);
     const width=2**split.length;
     const routes=seq(8,bits=>split.reduce((i,v)=>2*i+((bits>>(2-'ABC'.indexOf(v)))&1),0));
     return {width,routes}
   }))
 }
 function flow(c,w,h,t,word,dx,dy,small){
   const s=min(w,h)/420,stages=states(word);
   const rot=rotation(-.52+dx+.17*sin(t*.23),dy+.12,-.22+.08*cos(t*.28));
   const angles=(i,z)=>tau*i/z+.28*t;
   const gear=stages.map(({width},j)=>seq(width,i=>{
     const angle=angles(i,width)+.41*j;
     const l=width===1?0:width===2?.68:width===4?.88:1.07;
     return [(j-3)*.62,l*cos(angle),l*sin(angle)]
   }));
   const to=camera(w,h,rot,gear.flat(),.80,.83);
   const lineColors=seq(8,i=>i<4?gradient([64,224,255],[133,255,207],i/3):gradient([255,108,146],[255,208,97],(i-4)/3));
   // Delicate cross-sections anchor the three-dimensional locations of the cuts.
   for(let j=1;j<6;j++){
     const x=gear[j][0][0],r=hypot(gear[j][0][1],gear[j][0][2]);
     c.setLineDash([1,5]);
     path(c,seq(97,i=>to([x,1.13*cos(i*tau/96),1.13*sin(i*tau/96)])),'#a4ccfa62',.86);
     c.setLineDash([]);
     if(r>0)path(c,seq(97,i=>to([x,r*cos(i*tau/96),r*sin(i*tau/96)])),'#b7d7f54a',1)
   }
   const jobs=[],lights=[];
   for(let h=0;h<8;h++){
     const nodes=gear.map((g,j)=>g[stages[j].routes[h]]);
     const col=lineColors[h],a=angles(h,8);
     const coord=(j,u,shift=0)=>{
       const p=nodes[j],q=nodes[j+1],f=smooth(u),amp=sin(PI*u)**2;
       return to([mix(p[0],q[0],u),
         mix(p[1],q[1],f)+amp*(.108*cos(a)+shift*cos(a+PI*.5)),
         mix(p[2],q[2],f)+amp*(.108*sin(a)+shift*sin(a+PI*.5))])
     };
     const pulse=(.7*t+.073*h)%6;
     lights.push([coord(Math.floor(pulse),pulse%1),h]);
     for(let j=0;j<6;j++){
       const num=small?10:18;
       const line=seq(num+1,k=>coord(j,k/num));
       path(c,line,rgb(col,.84,.15),max(1.8,10*s));
       for(const bias of (small?[-.046,.046]:[-.088,-.046,.046,.088])){
         path(c,seq(num+1,k=>coord(j,k/num,bias)),rgb(col,1,.31),.69)
       }
       for(let k=0;k<num;k++){
         const p=line[k],q=line[k+1];
         jobs.push([p,q,col,j+k/num,h])
       }
     }
   }
   jobs.sort((a,b)=>a[0][2]-b[0][2]);
   for(const [p,q,col,index,h] of jobs){
     const depth=.45+.65*p[2],spark=(.5+.5*cos((index-.7*t-h*.073)*tau))**5;
     path(c,[p,q],rgb(col,depth,.85),max(1.12,s*(2.1+2.6*p[2])));
     path(c,[p,q],rgb(gradient(col,white,spark),depth+.26),max(.68,s*1.2))
   }
   for(const [p,h] of lights)glint(c,p,max(1.3,s*2.65),h<4?'#70eeff':'#ff9e99');
   gear.flatMap((g,j)=>g.map((v,i)=>[to(v),j,i])).sort((a,b)=>a[0][2]-b[0][2]).forEach(([p,j,i])=>{
     const r=gear[j].length;
     pearl(c,p,max(2,s*(r===1?9:r===2?7:5)),r===1?'#ffffff':i<r/2?'#7df6ff':'#ffa495')
   })
 }
 // |P(x+i y)| is strictly increasing with |y| at fixed x. Use this
 // to construct horizontal sections of its graph without tessellation seams.
 function roots(a){const r=sqrt((1-a*a)/2);return [-r,a,r]}
 const magnitude2=(xs,x,y)=>xs.reduce((p,b)=>p*((x-b)**2+y*y),1);
 function contour(xs,level,num){
   const cap=level**2;
   const xy=(x,y)=>magnitude2(xs,x,y);
   // The components of { x : |P(x)| <= level } meet at critical points.
   const mid=xs[1],b=xs[2],s=sqrt(mid*mid+3*b*b);
   const cuts=[-2,xs[0],(mid-s)/3,mid,(mid+s)/3,b,2];
   const intervals=[];
   for(let j=0;j<cuts.length-1;j++){
     let x=cuts[j],y=cuts[j+1],u=xy(x,0)<=cap,v=xy(y,0)<=cap;
     if(!u&&!v)continue;
     if(u!==v){
       let l=x,h=y;
       for(let i=0;i<36;i++){
         const m=(l+h)/2;
         if((xy(m,0)<=cap)===u)l=m;else h=m
       }
       if(u)y=l;else x=h
     }
     const prev=intervals[intervals.length-1];
     if(prev&&prev[1]===x)prev[1]=y;else intervals.push([x,y])
   }
   return intervals.map(([a,b])=>{
     const steps=max(16,round((b-a)*num));
     const upper=seq(steps+1,j=>{
        const x=mix(a,b,(1-cos(PI*j/steps))*.5);
        let l=0,h=2;
        for(let i=0;i<28;i++){const y=(l+h)/2;if(xy(x,y)<cap)l=y;else h=y}
        return [x,j===0||j===steps?0:l,level]
     });
     return upper.concat(upper.slice(0,-1).reverse().map(([x,y])=>[x,-y,level]))
   })
 }
 function sections(a,small){
   return cached('roots'+a+small,()=>{
     const xs=roots(a),count=small?55:92;
     const rows=seq(count,i=>{
       const u=(i+1)/count,level=.23*u**1.7;
       return {level,u,rings:contour(xs,level,small?29:55)}
     });
     return {xs,rows}
   })
 }
 function polynomial(c,w,h,t,a,dx,dy,small){
   const {xs,rows}=sections(a,small),s=min(w,h)/420;
   const orient=rotation(dx,-1.065+dy+.12*sin(.3*t),-.25);
   const ang=.53*cos(.22*t+.17)-.2,cs=cos(ang),sn=sin(ang);
   const rot=([x,y,z])=>orient([x*cs-y*sn,x*sn+y*cs,4.6*z]);
   const origin=xs.map(x=>[x,0,0]);
   const view=camera(w,h,rot,origin.concat(...rows.at(-1).rings),.815,.83);
   const sorted=rows.flatMap(({u,level,rings})=>rings.map(r=>({u,curve:r.map(view),level})));
   const head=.5+.48*sin(.82*t);
   for(const {u,curve,level} of sorted){
     const col=u<.38?gradient([255,186,89],[65,255,201],u/.38):gradient([65,255,201],[81,143,255],(u-.38)/.62);
     const light=exp(-2400*(u-head)**2);
     const ct=gradient(col,white,light*.62);
     path(c,curve,rgb(ct,.82,.11+light*.15),max(2.15,s*3.45));
     path(c,curve,rgb(ct,1,.65+.33*light),.69+.98*light,rgb(col,1,.008));
     for(let i=0;i<curve.length-1;i+=5){
       const p=curve[i];
       if((i+round(u*100))%13===0)ball(c,p[0],p[1],.87,rgb(white,.8,.73))
     }
     if(abs(u-head)<.009){
       const p=curve[Math.floor((.5+.48*sin(t))*curve.length)];
       glint(c,p,max(s*2.25,1.3),'#58fff3')
     }
   }
   const shaft=[view([-1,0,0]),view([1,0,0])];
   path(c,shaft,'#ffce9379',1);
   origin.forEach(p=>pearl(c,view(p),max(2,s*5.8),'#ffd18a'))
 }
// q = (3/2)^m. Work in z = x/q, so that two plots share the same scale.
 // Compute floor(q^j)/q^j exactly as a rational before converting to double.
 function quintic(m){
   return cached('rph'+m,()=>{
     const coefficients=seq(6,j=>{
       const a=3n**BigInt(j*m),b=2n**BigInt(j*m);
       return Number(a/b*b)/Number(a)
     });
     const before=seq(5,i=>i===2?[-1,0,0]:polar(1,PI*(i+1)/3,0));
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
     return {coefficients,before,after,delta,shift,zoom:({5:10,12:100,38:3000000})[m]}
   })
 }
 // A single group element acts on the five roots together. The fixed
 // outer digits are addresses, the coloured discs carry the source labels.
 // The paths only interpolate a discrete permutation. They are not root loci.
 function galois(c,w,h,t,m,dx,dy,small,tiny,action){
   const {before,after}=quintic(m);
   const {left,right,u}=action||RootActions.frame(t);
   const r=tiny?min(w*.31,h*.34):min(w*.17,h*.298);
   const gap=min(w*.245,h*.49);
   const z0=tiny?0:h*.102;
   const rot=rotation(.34*Math.tanh(dx)+.06*sin(t*.36),
     -.13+.27*Math.tanh(dy)+.07*cos(t*.39),.028*sin(t*.27));
   const tag=min(17,max(7.5,r*.125)),font=min(21,max(13,w*.032),h*.074);
   function plane(rounded,perm){
     const pts=rounded?after:before,bright=rounded?'#78ffe2':'#ffd28e',shade=rounded?'#19b8ca':'#f08955';
     const cx=tiny?0:rounded?gap:-gap;
     const project=v=>{const [x,y,z]=rot(v);return [cx+x*r,z0-y*r,z]};
     const outline=radius=>seq(81,i=>project(polar(radius,i*tau/80,0)));
     if(!tiny){
       const name=rounded?tr('After','切り捨て後'):tr('Before','切り捨て前');
       Studio.text(c,name+'  '+(rounded?'$S_5$':'$C_2$'),cx,-h*.389,font,bright);
       Studio.text(c,perm?'$'+RootActions.cycles(perm)+'$':tr('No match','該当なし'),cx,-h*.289,font*.96,perm?'#e8f5ff':'#ffc7b8')
     }
     c.save();
     if(!perm)c.globalAlpha=.33;
     glow(c,cx,z0,r*1.6,shade,.18);
     path(c,outline(1.115),bright+'42',.9,shade+'0c');
     for(let j=0;j<12;j++){
       const a=j*tau/12;
       path(c,[project([0,0,0]),project(polar(1.11,a,0))],j%3?'#cfedff15':'#dbeeff54',.8)
     }
     for(const f of [.33,.66,1])path(c,outline(f),bright+(f===1?'90':'33'),f===1?1.25:.8);
     for(let j=0;j<72;j++){
       const a=j*tau/72;
       path(c,[project(polar(1.107,a,0)),project(polar(j%6?1.125:1.16,a,0))],bright+(j%6?'4d':'b9'),1)
     }
     pts.forEach(([x,y,z],i)=>{
       const [sx,sy]=project([x,y,z]);
       ball(c,sx,sy,tag*1.17,'#081f30');
       c.beginPath();c.arc(sx,sy,tag*1.17,0,tau);
       c.strokeStyle=bright+'ab';c.lineWidth=1;c.stroke();
       const [tx,ty]=project([1.32*x,1.32*y,z]);
       if(!tiny)Studio.text(c,'$'+(i+1)+'$',tx,ty,min(17,max(11,r*.164)),'#eaf4ff')
     });
     c.restore();
     if(!perm)return;
     // Route opposite directions in separate lanes. At a crossing a
     // small clearance between travellers keeps both source digits visible.
     const legs=pts.map((a,i)=>{
       const j=perm[i],b=pts[j],vx=b[0]-a[0],vy=b[1]-a[1];
       const side=perm[j]===i?.18:.095;
       const pos=s=>{
         const k=4*s*(1-s),[x,y]=lerp3(a,b,s);
         return project([x+side*vy*k,y-side*vx*k,.24*hypot(vx,vy)*k])
       };
       const col=RootActions.ink[i],p=pos(u);
       if(i!==j){
         const curve=seq(small?21:41,k=>pos(k/(small?20:40)));
         path(c,curve,col+'16',r*.09);
         path(c,curve,col+'38',r*.045);
         path(c,curve,col+'db',max(1.25,r*.017));
         const [x,y]=pos(.60),[ax,ay]=pos(.59),ang=Math.atan2(y-ay,x-ax);
         const wing=sign=>[x-tag*.77*cos(ang+sign*.48),y-tag*.77*sin(ang+sign*.48)];
         path(c,[wing(-1),[x,y],wing(1)],col,max(1.4,tag*.175));
         if(u<1)for(let k=1;k<=11;k++){
           const [x,y]=pos(max(0,u-.016*k));
           ball(c,x,y,tag*.58*(1-k/12),col+'63')
         }
       }
       return {i,j,p,col}
     });
     for(let pass=0;pass<5;pass++)for(let i=1;i<5;i++)for(let j=0;j<i;j++){
       const a=legs[i],b=legs[j],dx=a.p[0]-b.p[0],dy=a.p[1]-b.p[1],gap=hypot(dx,dy);
       const push=2.28*tag-gap;
       if(push<=0)continue;
       const f=a.i===a.j?0:b.i===b.j?1:.5;
       const normal=gap<.001?[1,0]:[dx/gap,dy/gap];
       for(let k=0;k<2;k++){a.p[k]+=f*push*normal[k];b.p[k]-=(1-f)*push*normal[k]}
     }
     for(const {i,j,p:[x,y],col} of legs){
       if(tiny){pearl(c,[x,y,0],4,col);continue}
       glow(c,x,y,tag*3.4,col,i===j?.26:.54);
       ball(c,x,y,tag*1.14,'#071824');
       ball(c,x,y,tag,col);
       ball(c,x,y,tag*.88,i===j?'#12243a':col);
       Studio.text(c,'$'+(i+1)+'$',x,y,min(tag*1.45,20),i===j?col:'#061726')
     }
   }
   if(!tiny)plane(false,left);
   plane(true,right)
 }
 const painters={hilbert:galois,error:harmonic,cycles:boolean,pisot,tt:flow,nodes:polynomial};
 function draw(c,w,h,t,id,key,dx=0,dy=0,fine=true,tiny=false,action){
   base(c,w,h,t,id,tiny);
   painters[id](c,w,h,t,params[id][key],dx,dy,!fine||tiny,tiny,action);
   c.restore()
 }
 return {quintic,params,draw,harmonicPoint,cube,states,alpha,conjugate,roots,sections,magnitude2}
})();
