module.exports = ({add,line,dot,box,label,path,ring,each,math,ink,teal,rust,gray,mint,sand})=>{
  const white='#fff',light='#e4e5e2';
  const arrow=(x,y,u,v,c=ink,w=2)=>{
    const t=Math.atan2(v-y,u-x);
    const wing=a=>line(u,v,u-7*Math.cos(a),v-7*Math.sin(a),c,w);
    return line(x,y,u,v,c,w)+wing(t+.56)+wing(t-.56)
  };
  // Each crossing pair contributes a factor of two to the rank.
  const records=(word,y)=>{
    const x=i=>32+38*i;
    const arcs=each(3,i=>{
      const letter='ABC'[i],a=x(word.indexOf(letter)),b=x(word.lastIndexOf(letter));
      const h=y-(word==='ABCABC'?66-13*i:46);
      return path('M'+a+' '+y+' C'+[a,h,b,h,b,y].join(' '),[teal,ink,rust][i],2.2)
    });
    return arcs+each(6,i=>{
      const k='ABC'.indexOf(word[i]);
      return box(x(i)-15,y-14,30,28,[teal,ink,rust][k],6)+math(x(i),y,word[i],white,16,27)
    })+line(x(2.5),y-58,x(2.5),y+22,gray,1.6,'4 3')
  };
  add('tt','同じ文字の添字は値が等しいとします。中央の破線をまたぐペアが一組増えるごとに、行列ランクは倍になります。',
    records('ABCABC',74)+records('AABBCC',163)+
    label(294,40,'中央のランク')+math(294,71,'2^3=8',rust,21,108)+
    label(294,129,'中央のランク')+math(294,160,'2^1=2',teal,21,108));

  // The four nonzero observations are identical in both grids.
  function matrix(x,paired){
    const heading=paired?'ab\\mid cd':'ac\\mid bd',c=paired?teal:rust;
    return math(x,19,heading,ink,17,125)+
      each(4,i=>label(x-28+27*i,46,['00','01','10','11'][i],ink,14)+
        label(x-56,69+27*i,['00','01','10','11'][i],ink,14))+
      each(16,i=>{
        const a=i%4,b=Math.floor(i/4),on=paired?((a===0||a===3)&&(b===0||b===3)):a===b;
        return box(x-40+27*a,57+27*b,24,24,on?c:light,4)
      })+label(x+8,182,paired?'ランク 1':'ランク 4',c,15)
  }
  add('tests','四つの添字のうち行に使う二つを入れ替えました。色のある成分は $1$、残りは $0$。右は単位行列です。',
    matrix(86,true)+matrix(266,false)+arrow(167,106,193,106,gray));

  const binary=(x,y,n,m,data,c,step=32)=>each(n*m,i=>{
    const u=x+(i%m-(m-1)/2)*step,v=y+(Math.floor(i/m)-(n-1)/2)*step;
    return box(u-step/2+1,v-step/2+1,step-2,step-2,data[i]?c:light,4)+
      label(u,v,String(data[i]),data[i]?white:ink,15)
  });
  add('gaps','二元体では $1+1=0$ です。二つのランク一の行列を足すと、右上の成分が消えてランク二の単位行列になります。',
    label(180,24,'二元体での行列の和')+
    binary(48,97,2,2,[1,1,0,0],teal,36)+math(114,97,'+',ink,22,38)+
    binary(180,97,2,2,[0,1,0,1],teal,36)+math(246,97,'=',ink,22,38)+
    binary(312,97,2,2,[1,0,0,1],rust,36)+
    each(3,i=>label(48+132*i,163,i===2?'ランク 2':'ランク 1',i===2?rust:teal)));

  const term=(x,y,w,tex,tint,c)=>box(x-w/2,y-16,w,32,tint,5)+math(x,y,tex,c,18,w);
  add('fields','実部と虚部を別々に展開すると積が四つ。和どうしの積を一つ用意すると、三つの積で両方の成分を計算できます。',
    math(180,24,'(a+bi)(c+di)',ink,21,250)+
    label(85,61,'そのまま展開')+label(267,61,'先に足す')+
    each(4,i=>term(53+64*(i%2),99+43*Math.floor(i/2),56,['ac','bd','ad','bc'][i],sand,rust))+
    arrow(162,119,193,119,gray)+term(235,99,56,'ac',mint,teal)+term(299,99,56,'bd',mint,teal)+
    term(267,142,120,'(a+b)(c+d)',mint,teal)+label(85,180,'掛け算四回',rust)+label(267,180,'掛け算三回',teal));

  add('paths','上の式では $y,z$ 間の依存を一つの関数に残せます。下の式では各変数に対して別々の因子が必要です。',
    label(180,22,'二組の変数に分離')+
    term(95,60,95,'f(x)',mint,teal)+math(164,60,'\\times',ink,20,34)+term(235,60,99,'g(y,z)',sand,rust)+
    label(180,113,'すべての変数を分離')+
    each(3,i=>term(57+123*i,154,88,['f(x)','g(y)','h(z)'][i],mint,teal))+
    each(2,i=>math(119+123*i,154,'\\times',ink,20,30)));

  add('error','複素平面で $i^m$ は $m$ が一つ増すたびに直角に回転します。下段はその実部で、これが近似したい関数値です。',
    label(180,20,'複素平面での位置と実部')+
    each(4,i=>{
      const x=48+88*i,y=100,t=i*Math.PI/2;
      return math(x,48,'m='+i,ink,16,74)+
        ring(x,y,32,gray,1.25)+line(x-31,y,x+31,y,light,1.5)+line(x,y-31,x,y+31,light,1.5)+
        arrow(x,y,x+28*Math.cos(t),y-28*Math.sin(t),teal,3)+dot(x,y,3,ink)+
        box(x-28,148,56,34,i%2?light:mint,6)+math(x,165,['1','0','-1','0'][i],ink,18,48)
    }));

  // Both interpolating parabolas share the center and right point.
  function parabola(shift,c){
    const p=t=>[176+121*t,142-53*t*t-39*t-shift*t*(t-1)/2];
    return path('M'+Array.from({length:101},(_,i)=>p(-1.13+2.26*i/100).join(' ')).join(' L'),c,2.5)+
      dot(...p(-1),5,c)+dot(...p(0),5,teal)+dot(...p(1),5,teal)
  }
  add('nodes','三点を通る二次多項式です。左の点の関数値だけが増えると、ほかの二点を固定しても二次の係数は変化します。',
    line(27,165,334,165,gray)+
    each(3,i=>line(55+121*i,[71,142,50][i],55+121*i,165,gray,1.2,'4 4')+label(55+121*i,183,['左','中央','右'][i]))+
    parabola(0,teal)+parabola(57,rust)+arrow(55,118,55,82,rust)+
    line(31,20,53,20,teal,2.5)+label(99,20,'元の曲線',teal)+
    line(31,43,53,43,rust,2.5)+label(114,43,'一点だけ変更',rust));

  add('symmetry','係数上限が十分大きいときの三項近似。最適な配列を固定し、上限を少し緩めた後の分解の自由度を比べます。',
    label(180,20,'固定した配列の三項分解')+
    label(91,53,'四軸の配列')+label(269,53,'五軸の配列')+
    each(2,i=>{
      const x=91+178*i;
      return math(x,79,'d='+(4+i),ink,17,90)+box(x-75,98,150,55,i?mint:sand,7)+
        (i?dot(x,125,6,teal):path('M34 135 Q57 97 92 126 T148 115',rust,2.5)+dot(92,126,5,rust))+
        label(x,177,i?'分解は一意':'自由度は一つ',i?teal:rust)
    }));

  const directions=(x,y,angle)=>{
    const r=44;
    return ring(x,y,r,gray,1.2)+each(3,i=>{
      const a=[0,angle,-angle][i]*Math.PI/180;
      return arrow(x,y,x+(r-1)*Math.cos(a),y-(r-1)*Math.sin(a),[ink,teal,rust][i],2.5)
    })+dot(x,y,3,ink)
  };
  add('breaking','同じ色が同じ項です。第 $1$ 軸で三方向に開き、ほかの $17$ 軸で同じだけ逆回転させると、各項の角度の総和はゼロです。',
    label(87,24,'第 1 軸')+label(268,24,'第 2〜18 軸の各軸')+
    directions(87,93,120)+directions(268,93,-120/17)+
    math(87,169,'0^\\circ,\\ \\pm120^\\circ',ink,17,160)+
    math(268,169,'0^\\circ,\\ \\mp120^\\circ/17',ink,17,170));

  add('joint','左は一つの行列をランク一に近似した結果です。同じ成分を別の行列に並べ直すと、二行は独立のままです。',
    label(180,19,'同じ配列の二つの行列化')+
    math(84,55,'a\\mid bc',ink,18,130)+math(276,55,'b\\mid ac',ink,18,130)+
    binary(84,104,2,4,[0,1,1,0,0,0,0,0],teal,30)+
    arrow(156,104,204,104,gray)+binary(276,104,2,4,[0,1,0,0,1,0,0,0],rust,30)+
    label(84,166,'ランク 1',teal)+label(276,166,'ランク 2',rust));
};
