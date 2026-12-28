// Original vector figures. Coordinates are in the viewBox of each drawing.
const ink='#172e45', red='#cf4926', cream='#fffefa', pale='#a0acb3', teal='#30766b';
const arr=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const path=(d,s=ink,w=1,fill='none',other='')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" '+other+'/>';
const line=(x,y,u,v,c,w,attr)=>path('M'+x+' '+y+'L'+u+' '+v,c,w,'none',attr);
const disc=(x,y,r,c=ink,s='none',w=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
const label=(x,y,s,c=ink,size=12,extra='')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="middle" font-size="'+size+'" font-family="Mono,monospace" '+extra+'>'+s+'</text>';
const poly=(pts,c,w=1,fill,extra)=>path('M'+pts.map(p=>p.join(',')).join('L'),c,w,fill,extra);
const svg=(s,w=420,h=205,attrs='aria-hidden="true"')=>'<svg viewBox="0 0 '+w+' '+h+'" '+attrs+' xmlns="http://www.w3.org/2000/svg">'+s+'</svg>';
function figure(id){
 let s='',bg='#f5f4ed';
 if(id==='tt'){
   bg='#eaf0f1';
   const box=(x,y,n)=>{
     let f=n===2?red:ink;
     let p=path('M0 0L27 12V52L0 40Z',f,1.5,n===2?'#f17b50':'#7191a3')+
       path('M27 12L59 -4V36L27 52Z',f,1.3,n===2?'#ffe1c8':'#f2f7fa')+
       path('M0 0L32 -16L59 -4L27 12Z',f,1.3,n===2?'#f99a74':'#c4d5dc');
     p+=arr(7,k=>line(3.375*(k+1),1.5*(k+1),3.375*(k+1),40+1.5*(k+1),f,.8));
     p+=arr(3,k=>line(27+8*(k+1),12-4*(k+1),27+8*(k+1),52-4*(k+1),f,.7)+line(27,22+10*k,59,6+10*k,f,.7)+line(8*(k+1),-4*(k+1),27+8*(k+1),12-4*(k+1),f,.7)+line(0,10+10*k,27,22+10*k,f,.7));
     p+=arr(2,k=>line((k+1)*9,(k+1)*4,32+(k+1)*9,-16+(k+1)*4,f,.7));
     p+=line(25,51,25,78,f,1.65)+disc(25,78,3.3,f);
     if(n<4) p+=arr(4,k=>line(59,4+8*k,85,-10+8*k,n===2||n===1?red:ink,1.1));
     return '<g transform="translate('+x+' '+y+') scale(.92)">'+p+'</g>'
   };
   s=arr(22,k=>line(0,45+13*k,420,-165+13*k,'#cad8da',.55))+arr(22,k=>line(0,-152+13*k,420,58+13*k,'#cad8da',.55));
   s+=arr(5,k=>box(31+k*76,103-14*k,k));
 }else if(id==='error'){
   bg='#f6eee4';
   s=arr(18,i=>line(43+i*20,31,43+i*20,173,'#dfd8cb',.6))+arr(8,i=>line(43,33+20*i,383,33+20*i,'#dfd8cb',.6));
   for(let k=0;k<31;k++){
     let pts=Array.from({length:96},(_,i)=>[43+k*2.12+i*2.91,168-k*.68-(130-k*1.4)*Math.exp(-(((i-44-k*.1)/(11+k*.36))**2))]);
     s+=poly(pts,k<17?ink:red,k%5===0?1.6:.93,'none');
   }
   s+=line(42,172,383,172,ink,.85)+line(249,32,249,172,red,1,'stroke-dasharray="3 3"')+disc(249,172,3.4,red);
 }else if(id==='cycles'){
   bg='#eaf0e9';
   const N=6;let ps=[];
   for(let i=0;i<64;i++){
     let x=210,y=102;
     for(let b=0;b<N;b++){let t=Math.PI*(b+.29)/6,q=2*((i>>b)&1)-1;x+=q*Math.cos(t)*31;y+=q*Math.sin(t)*22}
     ps.push([x,y])
   }
   for(let i=0;i<64;i++)for(let b=0;b<N;b++)if(!(i>>b&1))s+=poly([ps[i],ps[i|1<<b]],'#51746c',.68);
   s+=ps.map(p=>disc(...p,2.55,ink)).join('');
   let tour=[1,3,2,6,4,12,8,24,16,48,32,33,1];
   s+=poly(tour.map(i=>ps[i]),red,2.5)+tour.map(i=>disc(...ps[i],4,red,cream,1)).join('');
 }else if(id==='mills'){
   bg='#efedf5';
   function branch(x,y,t,r,n){
     if(n<1)return '';
     let X=x+Math.cos(t)*r,Y=y-Math.sin(t)*r;
     return line(x,y,X,Y,n<3?red:ink,n*.44)+disc(X,Y,n/2+.4,ink)+branch(X,Y,t-.47,r*.74,n-1)+branch(X,Y,t+.47,r*.74,n-1)
   }
   s=branch(210,199,Math.PI/2,58,8);
 }else if(id==='joint'){
   bg='#e8eff2';
   for(let a=0;a<2;a++)for(let i=-18;i<=18;i++){
     s+=poly(Array.from({length:74},(_,k)=>{let u=i/18,v=(k/73-.5)*2;if(a)[u,v]=[v,u];return [210+88*(u-v*.68),103+31*(u+v)+46*(u*u-v*v)]}),a?red:ink,.85);
   }
 }else{
   bg='#f5ede2';
   function row(x,w,j){return path('M'+x+' '+(23+j*23)+'h'+w,j<2?ink:red,8)+(j<6?row(x,w/3,j+1)+row(x+w*2/3,w/3,j+1):'')}
   s=row(58,304,0)
 }
 return '<div class="art" style="--shade:'+bg+'">'+svg(s)+'<span class="paper-id">'+num(picks.indexOf(id)+1)+'</span></div>';
}

// Orthographic projection of eight cubical cells. Carry the same labels and
// values through the interpolation into a 2 by 4 matrix. Rank is computed
// from the actual minors, without a numerical tolerance.
function tensorLab(){
 const host=$('#cube'),slider=$('#unfold'),btns=$$('#axis button');
 let yaw=.63,pitch=-.49,axis=0,drag,tween,control;
 const rotate=([x,y,z])=>{
   let h=Math.cos(yaw)*x+Math.sin(yaw)*z,j=-Math.sin(yaw)*x+Math.cos(yaw)*z;
   return [h,Math.cos(pitch)*y-Math.sin(pitch)*j,Math.sin(pitch)*y+Math.cos(pitch)*j]
 };
 function draw(){
   let t=+slider.value/100;t=t*t*(3-2*t);
   let cells=[],m=[[],[]],extra='',axes=[0,1,2].filter(i=>i!==axis);
   for(let a=0;a<8;a++){
     let bits=[a>>2,(a>>1)&1,a&1],row=bits[axis],col=2*bits[axes[0]]+bits[axes[1]];
     const v=(bits[0]+1)*(1+bits[1]+bits[2]+bits[1]*bits[2]*2);
     m[row][col]=v;
     let [X,Y,Z]=rotate(bits.map(b=>(b-.5)*132));
     let x=290+X*(1-t)+(col-1.5)*110*t,y=194+Y*(1-t)+(row-.5)*103*t;
     let sides='';
     const colors=row?['#ffdbbf','#f58b63','#ef6c43']:['#cbe2ef','#84b2ce','#4382a5'];
     const edge=row?'#ab3716':'#214d69';
     for(let d=0;d<3;d++){
       const normal=rotate([0,1,2].map(i=>+(i===d)));
       const face=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([b,c])=>{
         let vect=[0,0,0]; vect[d]=Math.sign(normal[2]);vect[(d+1)%3]=b;vect[(d+2)%3]=c;
         let [u,v]=rotate(vect);
         return [x+u*42,y+v*42];
       });
       face.push(face[0]);sides+=poly(face,edge,1.4,colors[d])
     }
     let flat=path('M'+(x-48)+' '+(y-44)+'h96v88h-96Z',edge,1.2,colors[0]);
     cells.push({x,y,z:Z*(1-t),shape:'<g opacity="'+(1-t)+'">'+sides+'</g><g opacity="'+t+'">'+flat+'</g>',tag:disc(x,y,19,cream,edge,1)+label(x,y+6,v,edge,18)+label(x,y+33,bits.join(''),ink,11,'stroke="'+cream+'" stroke-width="3" paint-order="stroke"')})
   }
   cells.sort((a,b)=>a.z-b.z);
   if(t>.65){
     extra='<g opacity="'+((t-.65)/.35)+'">'+arr(2,i=>label(42,201+(i-.5)*103,'XYZ'[axis]+'='+i,ink,14))+arr(4,i=>label(290+(i-1.5)*110,79,'XYZ'[axes[0]]+'XYZ'[axes[1]]+'='+i.toString(2).padStart(2,'0'),ink,14))+'</g>';
   }else{
     let base=rotate([-112,-112,-112]);
     extra='<g opacity="'+(1-t/.65)+'">'+arr(3,i=>{let u=rotate([0,1,2].map(j=>i===j?48:0));return line(290+base[0],194+base[1],290+base[0]+u[0],194+base[1]+u[1],axis===i?red:ink,1.7)+label(290+base[0]+u[0]*1.36,198+base[1]+u[1]*1.36,'XYZ'[i],axis===i?red:ink,14)})+'</g>'
   }
   const rank=m[1].every((v,i)=>v*m[0][0]===m[0][i]*m[1][0])?1:2;
   host.innerHTML=svg(extra+cells.map(c=>c.shape).join('')+cells.map(c=>c.tag).join(''),580,392);
   const result='<b>Rank '+rank+'</b> '+(rank===1?'The second row is twice the first. One row determines both.':'The rows are no longer proportional. Both are needed.');
   if($('#cubeResult').innerHTML!==result)$('#cubeResult').innerHTML=result;
   host.setAttribute('aria-label','Rotate with arrow keys. Matrix rows are '+m[0].join(', ')+' and '+m[1].join(', ')+'. Small labels show XYZ coordinates.');
 }
 host.tabIndex=0;host.setAttribute('role','img');
 host.onpointerdown=e=>{host.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]};
 host.onpointermove=e=>{if(!drag||+slider.value===100)return; yaw+=(e.clientX-drag[0])*.012;pitch-=(e.clientY-drag[1])*.012;drag=[e.clientX,e.clientY];draw()};
 host.onlostpointercapture=()=>drag=null;
 host.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();yaw+=e.key==='ArrowLeft'?-.16:e.key==='ArrowRight'?.16:0;pitch+=e.key==='ArrowUp'?.16:e.key==='ArrowDown'?-.16:0;draw()};
 slider.oninput=()=>{cancelAnimationFrame(tween);draw()};
 btns.forEach((b,i)=>b.onclick=()=>{axis=i;btns.forEach((el,j)=>el.setAttribute('aria-pressed',i===j));draw()});
 $('#resetCube').onclick=()=>{cancelAnimationFrame(tween);yaw=.63;pitch=-.49;slider.value=0;btns[0].click()};
 control=document.createElement('button');control.className='unfold-btn';control.textContent='Unfold';
 $('.range-bounds').after(control);
 control.onclick=()=>{cancelAnimationFrame(tween);let from=+slider.value,to=from>=50?0:100,start=performance.now();
 let frame=now=>{let progress=matchMedia('(prefers-reduced-motion:reduce)').matches?1:Math.min(1,(now-start)/880);slider.value=from+(to-from)*progress;draw();if(progress<1)tween=requestAnimationFrame(frame)};tween=requestAnimationFrame(frame)};
 const paint=draw;draw=()=>{paint();control.textContent=+slider.value>=50?'Fold back':'Unfold'};draw();
}
