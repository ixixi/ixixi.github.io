// Parametric geometry in a right-handed frame with the viewer at positive z.
// These drawing functions take a canvas context and plain numbers, so the same
// frames can also be rendered offline for print and regression checks.
const Studio=(()=>{
 const PI=Math.PI, tau=2*PI, {sin,cos,abs,sqrt,min,max,pow}=Math;
 const mint='#72ead6', amber='#ffc481', ice='#8dbefd', white='#edf6ff', lilac='#b9a6fc', rose='#ff8e82', steel='#92aabc';
 const clamp=v=>max(0,min(1,v)),mix=(a,b,f)=>a+(b-a)*f;
 const smooth=v=>{let x=clamp(v);return x*x*(3-2*x)};
 const blend=(a,b,f)=>a.map((x,i)=>mix(x,b[i],f));
 const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
 const fill=(c,b)=>{c.fillStyle=b;c.fill()};
 function path(c,ps,color,w=1,face){
   c.beginPath();c.moveTo(ps[0][0],ps[0][1]);for(let i=1;i<ps.length;i++)c.lineTo(ps[i][0],ps[i][1]);
   if(face){c.closePath();fill(c,face)}
   if(w){c.strokeStyle=color;c.lineWidth=w;c.stroke()}
 }
 function ball(c,x,y,r,color){
   c.beginPath();c.arc(x,y,r,0,tau);fill(c,color)
 }
 function glow(c,x,y,r,col,alpha=.4){
   c.save();c.globalAlpha*=alpha;
   let g=c.createRadialGradient(x,y,0,x,y,r);
   g.addColorStop(0,col);g.addColorStop(1,col+'00');c.fillStyle=g;
   c.fillRect(x-r,y-r,r*2,r*2);c.restore()
 }
 function text(c,s,x,y,sz=16,color=white,weight=500,align='center',mono=false){
   if(MathInk.place(c,s,x,y,sz,color,align))return;
   c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;
   c.font=(weight>=600?700:400)+' '+sz+'px '+(mono?'Mono, "DM Mono", monospace':'Sans, "DM Sans", "Hiragino Sans", "Yu Gothic Medium", "DejaVu Sans", "Noto Sans CJK JP", sans-serif');
   c.fillText(s,x,y)
 }
 const rotation=(y,x,z=0)=>{
   const a=cos(y),b=sin(y),d=cos(x),e=sin(x),f=cos(z),g=sin(z);
   return ([u,v,w])=>{let X=u*a+w*b,Z=w*a-u*b,Y=v*d-Z*e;return [X*f-Y*g,Y*f+X*g,Z*d+v*e]}
 };
 // q varies from 0 to a²/b, so the two arguments q/x² and q/x
 // complete b and a turns respectively. The centerline is the torus curve.
 const bases=[[3,2,.505],[4,3,.36],[5,2,.401]];
 const models=bases.map(([a,b,r])=>[t=>{
   const theta=b*t, phi=a*t;
   const radius=2.03+1.06*cos(phi);
   return [radius*cos(theta),radius*sin(theta),1.06*sin(phi)]
 },r]);
 const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
 const norm=p=>{const r=Math.hypot(...p);return p.map(x=>x/r)};
 const geometry=new Map();
 function tube(id,n,m){
   const key=id+'-'+n+'-'+m;
   if(geometry.has(key))return geometry.get(key);
   const [curve,r]=models[id];
   let rings=seq(n,i=>{
     const t=i*tau/n,p=curve(t),l=curve(t-.001),h=curve(t+.001);
     const dir=norm(l.map((v,j)=>h[j]-v)),A=norm(cross(dir,[0,0,1])),B=cross(dir,A);
     return [p,seq(m,j=>{
       const a=tau*j/m+.53*sin(3*t)+t;
       const normal=A.map((v,k)=>v*cos(a)+B[k]*sin(a));
       return [p.map((v,k)=>v+r*normal[k]),normal,.5+.5*sin(tau*j/m-.57*cos(3*t)+.6)]
     })];
   });
   geometry.set(key,rings);return rings
 }
 function firmament(c,w,h,t,count,energy=1){
   c.save();
   for(let i=1;i<count;i++){
     let x=(i*1.618034%1)*w+6*cos(i+t*.17),y=(sin(i*57.89)*.5+.5)*h+5*sin(i+t*.11);
     c.globalAlpha=(.35+.31*sin(i*3+t*.65))*energy;
     ball(c,x,y,.33+(i%7)*.129,i%5?ice:amber);
   }
   c.restore()
 }
 // Painter's algorithm on short tube segments, lit by a cool key and a warm rim.
 // Dynamic wire coordinates follow the curve, with particles advected along it.
 function sculpture(c,w,h,t,index=0,dx=0,dy=0,fine=true,sample=null){
  const s=min(w,h),x=w*.5,y=h*.5,scale=s*.138;
  const n=fine?226:150,m=fine?54:38;
  c.clearRect(0,0,w,h);
  firmament(c,w,h,t,182,.61);
  glow(c,x*.98,y,s*.52,'#3470a5',.19);
  c.save();c.translate(x,y);
  for(let j=0;j<3;j++){
    c.beginPath();c.ellipse(0,0,s*(.442+j*.048),s*(.442+j*.048),0,0,tau);
    c.strokeStyle=j===1?'#a1d2ef2e':'#a1d2ef14';c.lineWidth=.65;
    c.setLineDash(j===1?[1,6]:[]);c.stroke()
  }
  c.setLineDash([]);
  for(let i=0;i<84;i++){
    let a=i*tau/84+t*.028;const r=s*.49;
    path(c,[[cos(a)*r,sin(a)*r],[cos(a)*(r+(i%7?2:7)),sin(a)*(r+(i%7?2:7))]],i%7?'#9cbdcf55':'#b2dce696',.9)
  }
  const turn=rotation(dx-.28+.53*sin(t*.32),dy-.39+.32*sin(t*.28+.28),-.24+.125*t);
  const rings=tube(index,n,m),centers=rings.map(([p])=>turn(p));
  const mx=centers.map(p=>p[0]),my=centers.map(p=>p[1]);
  const cx=(max(...mx)+min(...mx))*.5,cy=(max(...my)+min(...my))*.5;
  const project=p=>[(p[0]-cx)*scale,(p[1]-cy)*scale,p[2]];
  if(sample!==null){
    // The angles are full turns, reduced modulo 1 only in the drawing.
    // One period in q is a²/b. On the integer lattice the period is a².
    const [a,b]=bases[index],curve=models[index][0];
    const P=(u,v)=>{const r=2.03+1.06*cos(v);return project(turn([r*cos(u),r*sin(u),1.06*sin(v)]))};
    for(let j=0;j<20;j++)path(c,seq(89,k=>P(tau*j/20,tau*k/88)),'#799bae6b',.85);
    for(let j=0;j<16;j++)path(c,seq(143,k=>P(tau*k/142,tau*j/16)),'#799bae48',.8);
    const steps=320;
    const nodes=seq(steps+1,i=>project(turn(curve(tau*i/steps))));
    c.lineJoin=c.lineCap='round';
    path(c,nodes,'#39e2f033',9);
    for(const i of seq(steps,i=>i).sort((i,j)=>nodes[i][2]-nodes[j][2])){
      const w=clamp(.54+nodes[i][2]*.16);
      const seg=[nodes[i],nodes[i+1]];
      path(c,seg,'#06131f',4.7+w*2);
      path(c,seg,'rgba(108,245,222,'+(.52+.48*w)+')',1.8+1.9*w)
    }
    const pointAt=q=>project(turn(curve(tau*((q*b)%(a*a))/(a*a))));
    for(let q=1;q<=a*a;q++){
      const [u,v]=pointAt(q);ball(c,u,v,5,'#06131f');ball(c,u,v,3.2,white);
      if(q===a*a){c.beginPath();c.arc(u,v,9,0,tau);c.strokeStyle=amber;c.lineWidth=1.8;c.stroke()}
    }
    const [u,v]=pointAt(sample);
    glow(c,u,v,24,'#ffcd6c',.84);
    ball(c,u,v,8,'#121b2c');ball(c,u,v,5.7,amber);
    let sx=u>0?1:-1,sy=v>0?-1:1;
    const tx=max(-w/2+32,min(w/2-32,u+sx*42)),ty=v+sy*32;
    path(c,[[u,v],[tx,ty]],amber,1.6);
    c.beginPath();c.roundRect(tx-29,ty-12,58,24,6);fill(c,amber);
    text(c,'q = '+sample,tx,ty+1,13,'#091823',600);
    c.restore();return
  }
  const transformed=rings.map(([,P])=>P.map(([a,b,f])=>[project(turn(a)),turn(b),f]));
  const order=seq(n,i=>i).sort((a,b)=>(centers[a][2]+centers[(a+1)%n][2])-(centers[b][2]+centers[(b+1)%n][2]));
  for(let i of order){
    const [x,y,z]=project(centers[i]);if(i%3===0)glow(c,x,y,scale*1.17,i%15?'#46ebed':'#faa459',.048)
  }
  c.lineCap='round';c.lineJoin='round';
  for(let i of order){
    let curr=transformed[i],next=transformed[(i+1)%n];
    let lo=0,hi=0;
    for(let j=0;j<m;j++){
      const p=curr[j],a=curr[(j+1)%m];
      if(p[1][2]<0&&a[1][2]>=0)lo=j;
      if(p[1][2]>=0&&a[1][2]<0)hi=(j+1)%m;
    }
    const mid=(i+1)%n;
    const a=centers[i],b=centers[mid],A=project(a),B=project(b);
    let dir=Math.atan2(B[1]-A[1],B[0]-A[0]),ux=cos(dir+PI/2)*scale*models[index][1],uy=sin(dir+PI/2)*scale*models[index][1];
    const ax=A[0],ay=A[1],bx=B[0],by=B[1];
    const L=curr[lo][0],R=curr[hi][0],N=next[lo][0],M=next[hi][0];
    let grad=c.createLinearGradient(ax-ux,ay-uy,ax+ux,ay+uy);
    grad.addColorStop(0,'#306077');grad.addColorStop(.12,'#112436');grad.addColorStop(.55,'#113343');grad.addColorStop(.96,'#07151f');grad.addColorStop(1,'#5393a0');
    path(c,[L,R,M,N],grad,1.6,grad);
    const len=(hi-lo+m)%m;let contour=[];
    for(let jj=0;jj<=len;jj++){
      const j=(lo+jj)%m, [p,normal,f]=curr[j],q=next[j][0];
      const [u,v,z]=normal;
      let warm=smooth((f-.51)*3.1),rim=pow(1-abs(z),3),spec=pow(max(0,-.49*u-.67*v+.558*z),9);
      const pulse=pow(.5+.5*cos(7*i*tau/n-2.55*t+j*.074),6);
      const amp=(.58+.13*p[2]+.2*pulse+.4*spec+.33*rim)*(.68+.3*z);
      const col='rgb('+Math.round((75+warm*215+spec*145+rim*96)*amp)+','+Math.round((242-warm*58+spec*55)*amp)+','+Math.round((244-warm*144+spec*53)*amp)+')';
      path(c,[p,q],col,(.62+.95*rim+.42*pulse+spec)*max(.74,min(1.2,s/440)));
      if(i%3===0)contour.push(p);
      if((i+Math.floor(t*14)+j*35)%95===0&&z>.08)ball(c,p[0],p[1],.95,white)
    }
    if(contour.length>1)path(c,contour,'#96e4f95e',.6)
  }
  c.restore()
 }
 return {bases,PI,tau,sin,cos,abs,sqrt,min,max,pow,mint,amber,ice,white,lilac,rose,steel,clamp,mix,smooth,blend,seq,fill,path,ball,glow,text,rotation,firmament,sculpture}
})();
