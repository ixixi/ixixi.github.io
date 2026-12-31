module.exports = ({add,line,dot,box,label,path,each,math,ink,teal,rust,gray,mint,sand})=>{
  const white='#fff';
  const arrow=(x,y,x2,y2,color=ink,width=2)=>{
    const t=Math.atan2(y2-y,x2-x);
    const head=a=>line(x2,y2,x2-7*Math.cos(a),y2-7*Math.sin(a),color,width);
    return line(x,y,x2,y2,color,width)+head(t-.54)+head(t+.54)
  };
  const badge=(x,y,name)=>dot(x,y,13,ink)+label(x,y,name,white,15);
  const matrix=(x,y,n,entries,step=30,color=teal,fill=mint)=>
    each(entries.length,i=>{
      const v=entries[i],a=x+(i%n-(n-1)/2)*step,b=y+(Math.floor(i/n)-(entries.length/n-1)/2)*step;
      return box(a-step/2+2,b-step/2+2,step-4,step-4,v?fill:white,4,v?color:gray)+label(a,b,v,v?color:ink,16)
    });

  add('prices','成分が $1$ の位置だけに辺を引いた二部グラフです。右下の $0$ が、破線で示した辺の欠損に対応します。',
    label(39,22,'行')+label(155,22,'列')+label(270,22,'隣接行列')+
    line(39,58,155,58,teal,3)+line(39,58,155,143,teal,3)+line(39,143,155,58,teal,3)+
    line(39,143,155,143,rust,2,'4 5')+label(97,169,'辺なし',rust)+
    each(2,i=>badge(39,58+i*85,'AB'[i])+badge(155,58+i*85,'CD'[i]))+
    each(2,i=>label(222,91+i*46,'AB'[i])+label(254+i*46,51,'CD'[i]))+
    matrix(277,114,2,[1,1,1,0],46));

  add('cancel','同じ双線形写像を並べた例です。全コピーを混ぜる行列を許しても、変換の可否が偶数と奇数で分かれます。',
    each(2,i=>{
      const y=51+i*92,n=i+2;
      const copies=(x,t,c,bg)=>each(n,j=>{
        const a=x+37*(j-(n-1)/2);
        return box(a-16,y-16,32,32,bg,4,c)+math(a,y,t,c,16,32)
      });
      return copies(69,'L_X',teal,mint)+copies(291,'L_Y',ink,white)+
        arrow(137,y,223,y,i?rust:teal)+label(180,y-21,i?'変換不能':'変換可能',i?rust:teal)+
        (i?line(174,y+8,186,y-8,rust,3):'')+math(180,y+25,'q='+(2+i),ink,16,64)
    }));

  function directions(x,y,s){
    const ray=(s,color)=>{
      const t=Math.atan(s);
      return arrow(x,y,x+94*Math.cos(t),y-94*Math.sin(t),color,2.6)
    };
    return ray(Infinity,teal)+ray(0,teal)+ray(1,teal)+ray(s,rust)+dot(x,y,4,ink)+
      math(x+12,y-110,String.raw`\infty`,teal,17,34)+label(x+111,y,'0',teal)+
      label(x+79,y-73,'1',teal)+label(x+(s===2?48:37),y-104,String(s),rust)
  }
  add('digits','青緑の三方向を固定し、残る一方向の傾きだけを $2$ から $3$ に変える線形変換は存在しません。',
    directions(35,142,2)+directions(213,142,3)+arrow(166,92,194,92,gray)+
    line(175,100,185,84,rust,2.5)+label(82,175,'変換前')+label(260,175,'目標'));

  add('centers','異なる二つの行列から、共通の行列 $D$ を引くと、どちらもランク一になります。差を取れば $D$ は消えます。',
    each(2,i=>{
      const y=65+82*i;
      return matrix(54,y,2,i?[1,3,0,2]:[2,1,2,1])+
        math(115,y,'-',ink,19,28)+matrix(180,y,2,[1,1,0,1],30,rust,sand)+
        math(245,y,'=',ink,19,28)+matrix(306,y,2,i?[0,2,0,1]:[1,0,2,0])
    })+label(54,19,'元の行列')+math(180,19,'D',rust,17,48)+label(306,19,'ランク一'));

  add('invariant','全成分が $1$ の行列と単位行列は共に、行と列を同時に並べ替えても変わりません。ランクには差があります。',
    each(2,i=>{
      const x=92+i*176;
      return label(x,20,i?'単位行列':'全成分が 1')+
        matrix(x,98,5,Array.from({length:25},(_,j)=>Number(!i||j%6===0)),25,i?rust:teal,i?sand:mint)+
        label(x,178,i?'ランク 5':'ランク 1',i?rust:teal)
    }));

  add('generator','一列が一つの桁です。同じ桁で $1$ を共有する二つの軸を辺で結ぶと、各辺が二本の三角形になります。',
    label(110,22,'三つの二進列')+label(281,22,'共有する桁')+
    each(6,i=>label(42+i*28,54,String(i+1)))+
    each(3,i=>label(15,90+28*i,'ABC'[i]))+
    matrix(112,118,6,[1,1,1,1,0,0,1,1,0,0,1,1,0,0,1,1,1,1],28)+
    each(2,i=>{
      const h=i===0?-1:1;
      return line(281+6*h,65,229+6*h,151,teal,2.5)+line(281-6*h,65,333-6*h,151,teal,2.5)+
        line(229,151+6*h,333,151+6*h,teal,2.5)
    })+badge(281,65,'A')+badge(229,151,'B')+badge(333,151,'C'));

  const tile=(x,y,k)=>box(x-15,y-15,30,30,k<5?mint:sand,4,k<5?teal:rust)+
    label(x,y,String(k),k<5?teal:rust,16);
  add('flags','各軸の長さが $2$ の三次元配列。二つの添字をまとめて列番号にすると、$2$ 行 $4$ 列の行列になります。',
    label(92,21,'三次元配列')+label(270,21,'行列化')+
    each(2,i=>each(4,j=>tile(91-58*i+(j%2)*34,54+60*i+34*Math.floor(j/2),j+5-4*i)))+
    arrow(152,101,183,101,gray)+
    each(2,i=>each(4,j=>tile(216+72*i+(j%2)*34,85+34*Math.floor(j/2),j+1+4*i)))+
    label(233,161,'手前',teal)+label(305,161,'奥',rust));

  add('specht','二つの対角行列の差を取ると、一つの成分だけが残ります。独立な列の数は三本から一本に減ります。',
    each(3,i=>{
      const x=60+i*120;
      return label(x,24,['対角行列','単位行列','差'][i])+
        matrix(x,96,3,[[2,0,0,0,1,0,0,0,1],[1,0,0,0,1,0,0,0,1],[1,0,0,0,0,0,0,0,0]][i],29,i===2?rust:teal,i===2?sand:mint)+
        label(x,171,i===2?'ランク 1':'ランク 3',i===2?rust:teal)+
        (i<2?math(x+60,96,i?'=':'-',ink,20,28):'')
    }));

  add('osculating','ランク一の行列同士を加えて、ランク二の行列を作る例です。和の二つの列は線形独立です。',
    each(3,i=>{
      const x=60+i*120;
      return label(x,25,['第一項','第二項','行列の和'][i])+
        matrix(x,93,2,[[1,0,0,0],[0,0,0,1],[1,0,0,1]][i],38,i===2?rust:teal,i===2?sand:mint)+
        label(x,164,i===2?'ランク 2':'ランク 1',i===2?rust:teal)+
        (i<2?math(x+60,94,i?'=':'+',ink,20,34):'')
    }));
};
