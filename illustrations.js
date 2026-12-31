// Original vector figures. Coordinates are in the viewBox of each drawing.
const ink='#172e45', red='#cf4926', cream='#fffefa', pale='#a0acb3', teal='#30766b';
const arr=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const path=(d,s=ink,w=1,fill='none',other='')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" '+other+'/>';
const line=(x,y,u,v,c,w,attr)=>path('M'+x+' '+y+'L'+u+' '+v,c,w,'none',attr);
const disc=(x,y,r,c=ink,s='none',w=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
const label=(x,y,s,c=ink,size=12,extra='')=>MathInk.svgLabel(x,y,lang?s:(chartWords[s]||s),c,size)||'<text x="'+x+'" y="'+y+'" fill="'+c+'" text-anchor="middle" font-size="'+size+'" font-family="Mono, Sans, Hiragino Sans, Yu Gothic, sans-serif" '+extra+'>'+(lang?s:(chartWords[s]||s))+'</text>';
const poly=(pts,c,w=1,fill,extra)=>path('M'+pts.map(p=>p.join(',')).join('L'),c,w,fill,extra);
const svg=(s,w=420,h=205,attrs='aria-hidden="true"')=>'<svg viewBox="0 0 '+w+' '+h+'" '+attrs+' xmlns="http://www.w3.org/2000/svg">'+s+'</svg>';
function figure(id){
 let s='',bg='#f5f4ed';
if(id==='champer'){
   bg='#e8efee';
   for(let i=1;i<=15;i++){
     const bits=i.toString(2),pad=bits.length%2,x=48+(i-1)*23;
     for(let a=0;a<2;a++){
       const b=a&&pad?'0'+bits:bits;
       s+=arr(b.length,j=>disc(x,a?125+16*j:80-16*(b.length-1-j),6,a&&pad&&!j?red:b[j]==='1'?ink:cream,teal,.5))
     }
     s+=line(x,93,x,112,pad?red:pale,pad?2:1)
   }
 }else if(id==='tails'){
   bg='#f3efe4';
   for(let j=0;j<4;j++){
     const y=38+j*43,k=j+1;
     s+=arr(7,i=>path('M'+(43+48*i)+' '+y+'q24 -33 48 0',teal,1.45)+disc(43+48*i+(i<k?9:39),y-10,3.7,ink));
     s+=arr(8,i=>disc(43+48*i,y,7,i===k?cream:teal,i===k?red:teal,2))
   }
 }else if(id==='relative'){
   bg='#e8efee';
   for(let j=0;j<18;j++){
     const a=j*Math.PI/9,x=72*Math.cos(a),y=72*Math.sin(a);
     s+=line(210+x,103+y,210-y,103+x,j%3?teal:ink,1.3)+disc(210+x,103+y,4,j%3?ink:red);
   }
   s+=disc(210,103,72,'none',ink,1.2);
 }else if(id==='hilbert'){
   bg='#e8f0ed';
   const pt=(x,n,i)=>[x+72*Math.cos(2*Math.PI*i/n),103+72*Math.sin(2*Math.PI*i/n)];
   for(const x of [105,315]){
     const a=arr(5,i=>{const [u,v]=pt(x,6,i+1);return disc(u,v,10,cream)+disc(u,v,6,x===105&&i===2?red:teal)});
     s+=disc(x,103,72,'none','#9cb4b6',1)+arr(5,i=>arr(i,j=>
      x===315||i+j===4?line(...pt(x,6,i+1),...pt(x,6,j+1),x===105?teal:ink,1.7):''))+a
   }
   s+=path('M187 103h44m-10 -10l10 10-10 10',red,2.4)
 }else if(id==='zeros'){
   bg='#e8eff5';
   for(let i=-4;i<=5;i++){
     const pts=Array.from({length:161},(_,j)=>{const x=(j-80)/56;return [210+x*125,128-36*(x**4+i*.55*x*x)]});
     s+=poly(pts,i<0?red:teal,i===0?3:1.25)
   }
   s+=line(12,128,408,128,ink,1)+line(210,14,210,193,ink,1)
 }else if(id==='cancel'){
   bg='#f1ede3';
   [[4,4,3,5],[5,5,3,7],[6,6,5,7]].forEach((row,j)=>{
     let y=51+j*51;
     for(const [i,x] of [[0,110],[2,310]]){
       let start=x-(row[i]+row[i+1]-1)*7;
       s+=arr(row[i]+row[i+1],k=>disc(start+14*k+(k<row[i]?-3:3),y,5.6,k<row[i]?teal:red))
     }
   })
   s+=line(210,26,210,178,pale,1)
 }

 else if(id==='tt'){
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
 return '<div class="art" style="--shade:'+bg+'">'+svg(s)+'</div>';
}

