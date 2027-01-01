// Draw the concrete example from the introduction, before the interactive proof study.
module.exports = ({add,line,dot,box,label,path,ring,each,math,ink,teal,rust,gray,mint,sand})=>{
  const arrow=(x,y,u,v,c=ink)=>{
    const a=Math.atan2(v-y,u-x);
    const tip=t=>line(u,v,u-7*Math.cos(a+t),v-7*Math.sin(a+t),c,2);
    return line(x,y,u,v,c,2)+tip(.52)+tip(-.52);
  };
  const tile=(x,y,s,hi=false)=>box(x-29,y-17,58,34,hi?sand:mint)+label(x,y,s,hi?rust:teal,17);
  add('champer','一列に同じ整数を並べました。四進法の各桁を二桁の二進数に直した最下段には、余分なゼロが入ります。',
    label(48,23,'整数')+label(48,66,'二進法')+label(48,113,'四進法')+label(48,169,'変換後')+
    each(4,i=>{
      const x=109+i*69, b=(i+1).toString(2);
      return label(x,23,i+1)+tile(x,66,b)+tile(x,113,(i+1).toString(4))+
        arrow(x,132,x,145,gray)+tile(x,169,b.padStart(b.length+b.length%2,'0'),b.length%2)
    }));
  add('tails','棒全体を丸める前の値とすると、緑が残った割合です。二回目には、切り捨てる部分がもうほとんど見えません。',
    each(2,i=>{
      const y=48+i*91,q=((3+Math.sqrt(5))/2)**(i?5:1),w=278*Math.floor(q)/q;
      return label(55,y-21,i?'二回目':'一回目')+math(255,y-21,i?'122.992\\ldots\\to122':'2.618\\ldots\\to2',ink,17,195)+
        box(41,y,278,19,sand,0)+box(41,y,w,19,teal,0)+line(41+w,y-4,41+w,y+23,rust,2)+
        label(180,y+39,i?'約 99.2％ 残る':'約 76.4％ 残る',teal)
    }));
  add('relative','小数点以下の各桁を一マスで表示。二十四桁目の直前にはゼロが十七個続き、六桁目で切っても誤差が小さくなります。',
    each(2,j=>{
      const y=52+j*88;
      return label(180,y-30,j?'小数第13位から第24位':'小数第1位から第12位')+
        each(12,i=>{
          const n=i+12*j+1, on=[1,2,6,24].includes(n),x=26+i*28;
          return box(x-12,y-14,24,29,on?sand:mint,3)+label(x,y,on?1:0,on?rust:teal,18)+label(x,y+31,n,ink,14)
        })
    }));
  add('hilbert','左から順に一つ前の数を $1.5$ 倍します。下段ではそれぞれの小数部分を捨てたため、一定の倍率で進む規則が崩れます。',
    each(4,i=>{
      const x=45+90*i;
      return tile(x,63,[1,1.5,2.25,3.375][i])+arrow(x,88,x,114,gray)+
        tile(x,138,[1,1,2,3][i],true)+(i<3?arrow(x+32,63,x+57,63,teal):'')
    })+label(180,23,'切り捨てる前の係数')+label(180,179,'切り捨てた後の係数'));
  const curve=x=>(x-1)*(x-2)*(x-5)*(x-6);
  add('zeros','四次式の例。横軸との交点が、目印の $4$ より左に二つ、右に二つあります。どこで数えるかを示す模式図です。',
    box(23,27,182,136,mint,0)+box(205,27,137,136,sand,0)+
    line(23,109,346,109,ink)+line(23,25,23,166,ink)+line(205,15,205,167,rust,2,'5 4')+
    path(each(121,i=>{
      const x=.64+i*5.72/120;
      return (i?'L':'M')+(23+x*45.5)+' '+(109-4.4*curve(x))
    }),ink,2.4)+each(4,i=>dot(23+[1,2,5,6][i]*45.5,109,5,i<2?teal:rust))+
    label(113,182,'左に二つ',teal)+label(270,182,'右に二つ',rust)+label(205,182,'4',ink,17)+label(11,109,'0'));
  add('minima','第一列と第二列は同じ方向を向いています。基底をどちらに選んでも、第三列は必ず含まれます。',
    each(2,i=>{
      const x=89+182*i;
      return label(x,20,i?'基底 ２':'基底 １')+line(x-49,123,x+67,123)+line(x,55,x,151)+
        arrow(x,123,x+56,123,teal)+arrow(x,123,x,50,rust)+dot(x,123,4,ink)+
        label(x+39,55,'第三列',rust)+label(x+35,147,i?'第二列':'第一列',teal)+math(x,179,i?'(0,1,1)':'(1,0,1)')
    })+line(180,14,180,185,gray,1,'3 4'));
  const vertex=i=>[180+136*Math.sin(i*Math.PI/5),100-81*Math.cos(i*Math.PI/5)];
  add('cycles','各頂点の数字は集合の要素です。例えば $123$ は $\\{1,2,3\\}$。各三要素集合は、図中の二要素集合のうち両隣だけを含みます。',
    each(10,i=>line(...vertex(i),...vertex(i+1),gray,2))+
    each(10,i=>{
      const [x,y]=vertex(i);
      return box(x-23,y-15,46,30,i%2?sand:mint,9,i%2?rust:teal)+
        label(x,y,['12','123','13','134','14','145','45','245','25','125'][i],ink,16)
    }));
  add('arrays','二つの置換行列です。点が $1$ の位置を示します。最初の二行で位置が一致し、残りの三行で異なります。',
    each(2,j=>{
      const left=35+183*j;
      return label(left+54,16,j?'二枚目':'一枚目')+each(5,i=>
        label(left+27*i,43,i+1)+label(left-22,69+i*27,i+1)+each(5,k=>{
          const on=k===(j?[0,1,3,4,2][i]:i),x=left+27*k,y=69+i*27;
          return box(x-12,y-12,24,24,on&&i<2?sand:mint,3)+(on?dot(x,y,7,i<2?rust:teal):'')
        }))
    }));
  add('signs','集合 $A$ を固定し、集合 $B$ だけを変えます。共通要素数に応じて行列の成分が決まります。',
    each(3,i=>{
      const x=63+117*i;
      return label(x,23,['共通なし','一つ共通','二つ共通'][i])+
        each(2,j=>label(x-45,68+43*j,j?'Ｂ':'Ａ')+
          each(2,k=>{
            const n=k+1+(j?2-i:0),a=x-12+k*36,y=68+43*j,shared=n>=3-i&&n<=2;
            return dot(a,y,16,shared?rust:teal)+label(a,y,n,'white',16)
          }))+math(x,166,i===1?'-1':'+1',i===1?rust:teal,22,62)
    }));
  add('degree','最後の一点だけが $1$ の数列。手前の三点を通る直線は水平なので、最後の一点を通るには曲げ方を工夫する必要があります。',
    line(42,24,42,164,ink)+line(34,137,331,137,ink)+
    path(each(101,i=>{
      const x=3*i/100;
      return (i?'L':'M')+(42+90*x)+' '+(137-97*x*(x-1)*(x-2)/6)
    }),teal,2.8)+each(4,i=>dot(42+90*i,i===3?40:137,6,i===3?rust:teal)+label(42+90*i,181,i))+
    label(20,137,0)+label(20,40,1)+line(42,40,304,40,gray,1,'3 5')+label(155,79,'三次の曲線',teal));
  // The two supports for the cubic-order example have the same holomorphic moments.
  const spoke=(cx,j)=>[cx+65*Math.cos(2*Math.PI*j/3),98-65*Math.sin(2*Math.PI*j/3)];
  const triangle=(x,filled)=>{
    const pts=[0,1,2].map(j=>spoke(x,j));
    const outline='M'+pts.map(v=>v.join(' ')).join('L')+'Z';
    return path(outline,filled?teal:gray,1.2,filled?mint:'none')+
      (filled?'':each(3,j=>line(x,98,...pts[j],teal,3)))+
      dot(x,98,3.6,rust)+each(3,j=>dot(...pts[j],3.6,rust))
  };
  add('hst','最高次係数が $z^4-z$ の場合。左の三角形の内部に密度をもつ分布と、右の三本の線分上の極限分布は、全ての正則モーメントが一致します。赤い点は多項式の根です。',
    triangle(65,true)+triangle(248,false)+line(180,29,180,161,gray,1,'2 4')+
    label(87,18,'面積をもつ台',ink,14)+label(270,18,'スペクトルの極限',ink,14)+
    label(87,181,'三角形全体',teal,14)+label(270,181,'三本の線分',teal,14));
};
