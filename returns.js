// Simultaneous returns, x = 3/2 and g = 2. For q ≤ 6561 we can compute the supremum
// exactly. After the first q·(2/3)^(2^i) ≤ 1/2, distance equals the value,
// and all subsequent values are smaller. Compare fractions before rounding.
const ReturnModel=(()=>{
  const maxima=[];
  function distances(q,num,den){
    if(!Number.isSafeInteger(q)||q<=0||!(num>den&&den>0))throw RangeError('invalid multiplier or base');
    const row=[];
    let a=BigInt(den),b=BigInt(num);
    for(;;){
      const y=BigInt(q)*a,r=y%b;
      const numerator=r*2n>b?b-r:r;
      row.push({n:numerator,d:b,error:Number(numerator)/Number(b)});
      if(2n*y<=b)break;
      a*=a;b*=b
    }
    return row
  }
  function at(q,num=3,den=2){
    const row=distances(q,num,den);
    return {...row.reduce((a,b)=>a.n*b.d>=b.n*a.d?a:b),q,row}
  }
  const records=[];
  function first(hundredths){
    if(!Number.isInteger(hundredths)||hundredths<2||hundredths>50)throw RangeError('precision');
    const ok=r=>r.n*100n<=BigInt(hundredths)*r.d;
    const saved=records.find(ok);
    if(saved)return saved;
    for(let q=maxima.length+1;q<=6561;q++){
      const r=at(q),prev=records.at(-1);
      maxima.push(r.error);
      if(!prev||r.n*prev.d<prev.n*r.d)records.push(r);
      if(ok(r))return r
    }
    throw RangeError('q')
  }
  first(16);
  // Theorem 1.1, L = 2 because 5/16 ≤ log(3/2)/log(3) ≤ 1/2.
  const vStar=(8*Math.log(1.5)/Math.log(3)-1)/3,kappa=2+1/vStar;
  return {at,records,maxima,first,vStar,kappa,phase:v=>2+1/v+(v>vStar?1:0)}
})();
