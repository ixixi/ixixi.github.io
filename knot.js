/* Parametric tubes, with WebGL ink strokes or a Canvas 2D print fallback. */
(() => {
  let canvas = document.querySelector('#knot');
  const TAU = 2*Math.PI, models = [
    ['Trefoil knot', 'T(2, 3)', t => [Math.sin(t)+2*Math.sin(2*t), Math.cos(t)-2*Math.cos(2*t), -1.12*Math.sin(3*t)], .68, 0.25, -.22, -.32],
    ['Figure-eight knot', '4₁', t => [(2+Math.cos(2*t))*Math.cos(3*t), (2+Math.cos(2*t))*Math.sin(3*t),1.14*Math.sin(4*t)], .45, .57, .38, .35],
    ['Cinquefoil knot', 'T(2, 5)', t=>[(2.15+0.84*Math.cos(5*t))*Math.cos(2*t),(2.15+0.84*Math.cos(5*t))*Math.sin(2*t),.91*Math.sin(5*t)], .47, .36, -.29, -.16]
  ];
  let index=0, pointData, verts, trilist, maxR, pixelW, pixelH, offsetX, offsetY, size, x,y,z;
  const N=420, M=60, V=8, key=(i,j)=>i*(M+1)+j;
  const norm=a=>{const len=Math.hypot(...a);return a.map(v=>v/len)};
  const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
  const turn=([a,b,c],x,y,z)=>{
    let p=b*Math.cos(x)-c*Math.sin(x),q=b*Math.sin(x)+c*Math.cos(x);
    let r=a*Math.cos(y)+q*Math.sin(y),s=-a*Math.sin(y)+q*Math.cos(y);
    return [r*Math.cos(z)-p*Math.sin(z),p*Math.cos(z)+r*Math.sin(z),s];
  };
  function build() {
    let [, ,curve,rad,rx,ry,rz]=models[index];
    x=rx;y=ry;z=rz;
    let positions=[],indices=[],highest=0;
    for(let i=0;i<=N;i++){
      const t=i*TAU/N, P=curve(t),l=curve(t-.0001),r=curve(t+.0001);
      const T=norm(r.map((v,k)=>v-l[k])),u=norm(cross(T,[0,0,1])),v=cross(T,u);
      for(let j=0;j<=M;j++){
        const a=TAU*j/M, X=u.map((p,k)=>Math.cos(a)*p+Math.sin(a)*v[k]);
        const B=P.map((p,k)=>p+rad*X[k]);
        highest=Math.max(highest,Math.hypot(...B));
        positions.push(...B,...X,i/N,j/M);
        if(i<N&&j<M) {
          const a=key(i,j),b=key(i+1,j);
          indices.push(a,b,b+1,a,b+1,a+1);
        }
      }
    }
    pointData=new Float32Array(positions);trilist=new Uint16Array(indices);maxR=highest;
    const ext=[1e4,-1e4,1e4,-1e4];
    for(let i=0;i<pointData.length;i+=V){
      const [a,b]=turn(pointData.subarray(i,i+3),x,y,z);
      ext[0]=Math.min(a,ext[0]);ext[1]=Math.max(a,ext[1]);ext[2]=Math.min(b,ext[2]);ext[3]=Math.max(b,ext[3]);
    }
    offsetX=(ext[0]+ext[1])/2;offsetY=(ext[2]+ext[3])/2;
    size=Math.max(ext[1]-ext[0],(ext[3]-ext[2])*1.14)*.518;
    if(gl){gl.bindBuffer(gl.ARRAY_BUFFER,verts);gl.bufferData(gl.ARRAY_BUFFER,pointData,gl.STATIC_DRAW);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,trilist,gl.STATIC_DRAW)}
    document.querySelector('#figCount').textContent='FIG. 0'+(index+1);
    document.querySelector('#figName').textContent=models[index][0];
    document.querySelector('#figSymbol').textContent=models[index][1];
  }
  let gl;
  try {
    gl=canvas.getContext('webgl2',{antialias:true,alpha:true,preserveDrawingBuffer:true});
    if(gl) init();
  }catch(e){
    console.warn(e); gl=null;
    const replacement=canvas.cloneNode(true);
    canvas.replaceWith(replacement);canvas=replacement;
  }
  function init(){
    const program=gl.createProgram();
    function add(type,s){
      const sh=gl.createShader(type);gl.shaderSource(sh,'#version 300 es\n'+s);
      gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));gl.attachShader(program,sh);
    }
    add(gl.VERTEX_SHADER,`
    in vec3 pos,normal;
    in vec2 uv;
    uniform mat3 rotation;
    uniform vec4 framing;
    out vec3 n;
    out vec2 tex;
    out float depth;
    void main(){
      vec3 p=rotation*pos;
      gl_Position=vec4((p.xy-framing.xy)*framing.zw,-p.z*.19,1.);
      n=rotation*normal;tex=uv;depth=p.z;
    }`);
    add(gl.FRAGMENT_SHADER,`
    precision highp float;
    in vec3 n;
    in vec2 tex;
    in float depth;
    out vec4 color;
    float stroke(float f,float w) {
      float df=max(fwidth(f),.0001);
      float a=abs(fract(f+.5)-.5);
      float res=1.-smoothstep(w-.52*df,w+.52*df,a);
      return mix(res,2.*w,smoothstep(.6,1.5,df));
    }
    void main(){
      vec3 N=normalize(n);
      float shade=clamp(.60-.48*dot(N,normalize(vec3(-.48,.85,.65)))-.082*depth,0.,1.);
      float a = tex.x;
      float v = tex.y+.20*sin(a*18.84956+.4);
      vec3 blue=vec3(.045,.105,.18);
      vec3 red=vec3(.847,.223,.083);
      float region=smoothstep(.38,.56,.5+.5*cos(6.283185*(v+.25)));
      vec3 tone=mix(blue,red,region);
      float w1 = stroke(v*106.,.093+.23*shade);
      float w2 = stroke(a*205.,.019+.063*shade);
      float w3 = stroke(v*53.,.052);
      float edge=1.-smoothstep(.025,.26,N.z);
      float ink=max(max(w1,w2*.94),w3);
      vec3 paper = vec3(.998,.991,.968);
      vec3 base = mix(paper,tone,.024+.20*shade*shade);
      color=vec4(mix(base,tone,max(ink,edge*.92)),1.);
    }`);
    gl.linkProgram(program); if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('No program');
    gl.useProgram(program);gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
    verts=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,verts);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
    for (const [name,count,off] of [['pos',3,0],['normal',3,3],['uv',2,6]]){
      const a=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,count,gl.FLOAT,false,V*4,off*4);
    }
    gl.rot=gl.getUniformLocation(program,'rotation');gl.frame=gl.getUniformLocation(program,'framing');
  }
  let adjusted=false;
  function draw(){
    const halfX=adjusted?Math.max(size,1.012*maxR*Math.max(1,pixelW/pixelH)):size, halfY=halfX*pixelH/pixelW;
    const cX=adjusted?0:offsetX,cY=adjusted?0:offsetY;
    if(gl) {
      gl.viewport(0,0,pixelW,pixelH);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix3fv(gl.rot,false,[[1,0,0],[0,1,0],[0,0,1]].flatMap(p=>turn(p,x,y,z)));
      gl.uniform4f(gl.frame,cX,cY,1/halfX,1/halfY);gl.drawElements(gl.TRIANGLES,trilist.length,gl.UNSIGNED_SHORT,0);return;
    }
    const ctx=canvas.getContext('2d');if(!ctx)return;
    const points=[],faces=[],scale=pixelW/(2*halfX);
    for(let i=0;i<pointData.length;i+=V){
      const [a,b,c]=turn(pointData.subarray(i,i+3),x,y,z);
      const [p,q,r]=turn(pointData.subarray(i+3,i+6),x,y,z);
      points.push([(a-cX)*scale+pixelW*.5,pixelH*.5-(b-cY)*scale,c,p,q,r]);
    }
    for(let i=0;i<N;i+=2)for(let j=0;j<M;j++){
      const a=key(i,j),b=key(i+2,j),p=points[a],q=points[b];
      if(p[5]+q[5]<-.14)continue;
      faces.push([a,b,(p[2]+q[2])*.5, i/N,j/M]);
    }
    ctx.clearRect(0,0,pixelW,pixelH);
    faces.sort((a,b)=>a[2]-b[2]);
    const dpr=pixelW/canvas.clientWidth;
    for(const [a,b,c,t,h] of faces){
      const p=points[a],q=points[b],r=points[b+1],s=points[a+1];
      const v=h+.2*Math.sin(t*TAU*3+.4);
      const orange=Math.cos(TAU*(v+.25))>0;
      const shade=Math.max(0,Math.min(1,.6-.4*(-p[3]*.48+p[4]*.85+p[5]*.65)-.082*c));
      const ink=orange?'218,56,21':'10,28,47';
      ctx.beginPath();ctx.moveTo(...p.slice(0,2));ctx.lineTo(q[0],q[1]);ctx.lineTo(r[0],r[1]);ctx.lineTo(s[0],s[1]);ctx.closePath();
      ctx.fillStyle=orange?'rgb(255,241,229)':'rgb(248,247,241)';ctx.fill();
      ctx.fillStyle='rgba('+ink+','+(.025+shade*shade*.38)+')';ctx.fill();
      ctx.strokeStyle='rgba('+ink+',.73)';ctx.lineWidth=dpr*(.28+shade*.4);ctx.stroke();
      ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.strokeStyle='rgb('+ink+')';ctx.lineWidth=dpr*(.7+shade*1.55);ctx.stroke();
    }
  }
  function fit(){
    let ratio=Math.min(2.25,Math.max(1.6,window.devicePixelRatio||1));
    pixelW=canvas.width=Math.max(1,Math.floor(canvas.clientWidth*ratio));
    pixelH=canvas.height=Math.max(1,Math.floor(canvas.clientHeight*ratio));draw()
  }
  let dragging, nextFrame, playing=false, tick;
  function move(dx,dy){
    y+=dx;x+=dy;adjusted=true;
    if(!nextFrame)nextFrame=requestAnimationFrame(()=>{draw(); nextFrame=0});
  }
  function spin(time){
    if(!playing)return;
    if(time-tick>(gl?24:90)){move(Math.min(150,time-tick)*.00022,0);tick=time}
    requestAnimationFrame(spin)
  }
  function play(on){
    if(on===playing)return;
    playing=on; document.querySelector('#spin').setAttribute('aria-pressed',on);
    if(on){tick=performance.now();requestAnimationFrame(spin)}
  }
  canvas.addEventListener('pointerdown',e=>{if(e.button!==0)return;play(false);canvas.setPointerCapture(e.pointerId);dragging=[e.clientX,e.clientY]});
  canvas.addEventListener('pointermove',e=>{if(!dragging)return;const dx=e.clientX-dragging[0],dy=e.clientY-dragging[1];dragging=[e.clientX,e.clientY];move(dx*.009,dy*.009)});
  canvas.addEventListener('lostpointercapture',()=>dragging=null);
  canvas.addEventListener('keydown',e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();move(e.key==='ArrowLeft'?-.2:e.key==='ArrowRight'?.2:0,e.key==='ArrowUp'?-.2:e.key==='ArrowDown'?.2:0)});
  document.querySelector('#spin').onclick=()=>play(!playing);
  function step(i){play(false);index=(index+i+models.length)%models.length;adjusted=false;build();draw()}
  document.querySelector('#figPrev').onclick=()=>step(-1);document.querySelector('#figNext').onclick=()=>step(1);
  canvas.ondblclick=()=>step(0);
  build();fit();new ResizeObserver(fit).observe(canvas);
})();

