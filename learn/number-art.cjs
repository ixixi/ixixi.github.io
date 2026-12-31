// Each construction uses the same numerical example as the adjacent article.
module.exports = ({add,line,dot,box,label,path,ring,each,math,ink,teal,rust,gray,mint,sand}) => {
  const arrow = (x,y,u,v) => {
    const a = Math.atan2(v-y,u-x)
    const tip = s => line(u,v,u-7*Math.cos(a+s),v-7*Math.sin(a+s),gray,1.8)
    return line(x,y,u,v,gray,1.8)+tip(-.6)+tip(.6)
  }

  // Plot the maximum distance to an integer for each positive multiplier.
  const px = q => 59 + (q-1)*6.25
  const py = e => 36 + 440*(.5-e)
  function error(q) {
    let max = 0
    for (let v=2/3; ; v*=v) {
      const a = q*v
      max = Math.max(max, Math.abs(a-Math.round(a)))
      if (a<=.5) return max
    }
  }
  add('returns','初項 $2/3$ を順に二乗する列。全項を同じ整数 $q$ 倍したとき、最大誤差が初めて $1/3$ を下回るのは $q=45$ です。',
    label(180,14,'最も近い整数までの距離の最大値',ink,14)
    +box(52,py(1/3),290,157-py(1/3),mint,1)
    +line(52,34,52,158,gray)+line(52,158,342,158,gray)
    +each(3,i=>{
      const v = [.5,1/3,.25][i], y = py(v)
      return math(26,y,['0.5','1/3','0.25'][i],ink,15,46)
        +line(52,y,342,y,i===1?teal:gray,i===1?1.6:1,'3 3')
    })
    +each(45,i=>dot(px(i+1),py(error(i+1)),i===44||i===3?4.4:2.6,i===44||i===3?rust:ink))
    +each(6,i=>{
      const q = [4,10,20,30,40,45][i]
      return line(px(q),158,px(q),163,gray,1)+label(px(q),179,String(q),q===4||q===45?rust:ink,14)
    })+math(29,178,'q',ink,17,40))

  add('floors','初期値 $781.2$、公比 $7/5$ のとき、整数部分 $Q_1$ から $Q_5$ は全て素数で、$Q_6$ は合成数です。',
    math(180,19,'Q_n=\\lfloor 781.2(7/5)^n\\rfloor',ink,17,300)
    + each(6, i => {
      const x = 59+(i<3?i:5-i)*121, y = i<3?70:157
      const n = Math.floor(7812*7**(i+1)/(10*5**(i+1)))
      return box(x-48,y-30,96,60,i<5?mint:sand,7)
        + label(x,y-9,String(n),ink,20)
        + label(x,y+14,i<5?'素数':'合成数',i<5?teal:rust,14)
    })
    + each(2,i => arrow(110+121*i,70,129+121*i,70)+arrow(129+121*i,157,110+121*i,157))
    + arrow(301,104,301,123))

  // Normalize the deviation of the real power by twice the common modulus.
  const alpha=1.324717957244746, phi=Math.acos(-(alpha**1.5)/2)
  add('pisot','方程式 $x^3=x+1$ の実根のべきと、三つの根のべきの和との差。振幅で割ると、符号の変化が見えます。',
    math(180,17,'(\\alpha^n-T_n)/(2|\\beta|^n)=-\\cos(n\\phi)',ink,17,334)
    +each(3,i=>{
      const y=45+i*53
      return math(22,y,['1','0','-1'][i],ink,15,40)
        +line(42,y,345,y,gray,i===1?1.5:1,i===1?'':'3 4')
    })
    +each(7,i=>{
      const n=3**(i+1), x=62+43*i, v=-Math.cos(n*phi), y=98-53*v
      return box(x-10,Math.min(y,98),20,Math.abs(y-98),v>0?teal:rust,1)
        +label(x,177,String(n),ink,14)
    })+math(22,177,'n',ink,17,40))

  add('mills','初期値を $x$ から $x^3$ に変えると、整数部分が素数かを判定する数列の先頭が一項だけ除かれます。',
    label(180,20,'整数部分の素数判定を行う対象')
    + label(38,64,'元の列')+label(38,151,'三乗後')
    + each(4,i => {
      const x = 102+71*i, expression = 'x^{'+3**(i+1)+'}'
      return box(x-28,42,56,44,i?mint:sand,6)+math(x,64,expression,i?teal:rust,21,56)
        + (i===0?label(x,151,'省略',rust,14):
          arrow(x,92,x,122)+box(x-28,129,56,44,mint,6)+math(x,151,expression,teal,21,56))
    }))

  // Map actual inverse prime intervals into the first interval for p = 2.
  const pos = p => 36+288*(p**(-1/9)-3**(-1/3))/(2**(-1/3)-3**(-1/3))
  add('fourier','最初の素数を $2$ に固定。二回目に現れる五つの素数に対応して、逆数の候補が五つの小区間に分かれます。',
    label(180,18,'第一の素数条件を満たす範囲')
    + box(36,38,288,20,mint,1,teal)
    + math(38,79,'3^{-1/3}',ink,16,72)+math(322,79,'2^{-1/3}',ink,16,72)
    + label(180,113,'第二の素数条件も満たす範囲')
    + box(36,133,288,20,sand,1)
    + each(5, i => {
      const p = [23,19,17,13,11][i], a = pos(p+1), b = pos(p)
      return box(a,133,b-a,20,teal,1)+label((a+b)/2,174,String(p),ink,15)
    }))

  add('transfer','有理数 $X=(3/2)^4$ の場合、二乗の整数部分は元の整数部分の倍数になります。',
    label(118,21,'切り捨て前')+label(287,21,'整数部分')
    + each(2,i => {
      const y = 62+53*i
      return math(28,y,i?'X^2':'X',ink,19,47)
        + box(52,y-20,145,40,sand,5)+label(124,y,i?'25.62890625':'5.0625',ink,17)
        + arrow(205,y,236,y)
        + box(245,y-20,84,40,mint,5)+label(287,y,i?'25':'5',teal,21)
    })
    + math(180,168,'\\lfloor X^2\\rfloor=5\\lfloor X\\rfloor',ink,18,230))

  const floors = [3,9,27].map(n => Math.floor(1.5**n))
  const ratios = [floors[0],floors[1]/floors[0]**2,floors[2]/(floors[0]*floors[1])**2]
  const X = i => 50+130*i, Y = v => 141-(v-3)*53
  add('products','底を $3/2$ としたときの比の変化。指数法則による相殺が、各べきの整数部分を取ることで崩れます。',
    dot(42,18,4,teal)+label(99,18,'そのまま',ink,14)
    +dot(190,18,4,rust)+label(266,18,'切り捨てあり',ink,14)
    +line(X(0),Y(27/8),X(2),Y(27/8),teal,2.5)
    +each(2,i=>line(X(i),Y(ratios[i]),X(i+1),Y(ratios[i+1]),rust,2.5))
    +each(3,i=>dot(X(i),Y(27/8),4.5,teal)+dot(X(i),Y(ratios[i]),4.5,rust)
      +label(X(i),Y(ratios[i])+(i?-19:16),i?ratios[i].toFixed(3):'3',rust,15)
      +label(X(i),182,'第'+(i+1)+'段',ink,15))
    + label(247,Y(27/8)+19,'3.375',teal,16))

  add('series','分母の大きさを決める指数の列。奇数番目だけを残すと、指数の列の公比が $3$ から $9$ に変わります。',
    each(2,i => {
      const y = 62+92*i
      return label(88,y-37,i?'奇数番目だけ':'全て残す',ink,15)
        +label(271,y-37,i?'公比 9':'公比 3',i?rust:teal,15)
        +each(6,j=>{
          const x = 35+58*j
          const skip = i&&j%2
          return box(x-23,y-21,46,42,skip?'none':i?sand:mint,5,skip?gray:'none')
            + (skip?line(x-12,y+11,x+12,y-11,gray,1.5):label(x,y,String(3**(j+1)),ink,17))
        })
    })+line(14,100,346,100,gray,1,'2 4'))

  add('cantor','各桁の係数が $1$ の例。第七桁から一方の符号を反転すると、和と差で相殺の起きる位置が入れ替わります。',
    label(42,18,'桁の位置',ink,14)
    +each(6,i=>label(104+i*43,18,String(i+4),ink,15))
    +line(211.5,33,211.5,189,gray,1,'2 3')
    +each(4,i=>{
      const y = 52+38*i
      return math(42,y,['x','y','x+y','x-y'][i],ink,19,78)
        +each(6,j=>{
          const x = 104+43*j, a = j<3?1:-1, c = [a,1,a+1,a-1][i]
          return box(x-17,y-15,34,30,c===0?mint:c<0?sand:'none',4)
            +math(x,y,String(c),c===0?teal:c<0?rust:ink,17,34)
        })
    }))
}
