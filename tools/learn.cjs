// Build the Japanese reader using the same Temml instance and references as the papers.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const readerVersion = require('node:crypto').createHash('sha256').update(fs.readFileSync('learn/reader.css')).digest('hex').slice(0,10);
const topics = [
  ['数列と整数への近似', 'returns relative series cantor products'],
  ['切り捨てと素数', 'floors transfer pisot mills fourier tails'],
  ['多項式と数の独立性', 'degree zeros hst hilbert champer'],
  ['行列から多次元配列へ', 'tt tests gaps fields paths minima centers'],
  ['近似誤差と対称性', 'error nodes symmetry breaking joint'],
  ['集合・置換・グラフ', 'arrays cycles signs prices'],
  ['線形変換と計算量', 'cancel digits invariant generator flags specht osculating']
].map(([name, ids])=>({name, ids:ids.split(' ')}));
const stages = [
  ['setup','問題の設定'], ['idea','考え方'], ['theorem','主定理'], ['example','定理の帰結'], ['meaning','意義と射程']
];
const sets = {
  algebra:'tt tests gaps fields paths digits minima', geometry:'error nodes symmetry breaking joint',
  expansions:'cantor series returns products transfer', discrete:'cycles arrays signs degree',
  orbits:'floors pisot mills fourier'
};

function artKit(add, formula, escape){
  const ink='#142e43', teal='#12685f', rust='#ae4022', gray='#80959c', mint='#d7ece5', sand='#fae1cd';
  const each=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const path=(d,color=teal,width=2,fill='none')=>`<path d="${d}" stroke="${color}" stroke-width="${width}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const line=(x,y,u,v,c=gray,w=1.5,dash='')=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash?' stroke-dasharray="'+dash+'"':''}/>`;
  const dot=(x,y,r=4,c=teal)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const ring=(x,y,r,c=teal,w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  const box=(x,y,w,h,c=mint,r=4,s='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}"/>`;
  const label=(x,y,t,c=ink,size=15)=>`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="${size}" fill="${c}">${escape(String(t))}</text>`;
  const math=(x,y,tex,c=ink,size=17,w=110)=>`<foreignObject x="${x-w/2}" y="${y-size*1.6}" width="${w}" height="${size*3.2}"><div xmlns="http://www.w3.org/1999/xhtml" style="color:${c};font-size:${size}px">${formula(tex)}</div></foreignObject>`;
  return {add,ink,teal,rust,gray,mint,sand,each,path,line,dot,ring,box,label,math}
}

module.exports = function build(context, {edition, icons}, esc) {
  const {mathText,mathBlock,formula,ic,papers} = vm.runInContext(`(()=>{
    const saved=lang;
    lang=0;
    const papers=buildPapers().map(p=>({...p,ref:p.root+Proofs.entries[p.id].steps[0].path.split('#')[0]+'#L'+contributions[p.id].lines[0]}));
    lang=saved;
    return {mathText,mathBlock,formula,ic,papers}
  })()`, context);
  const ids=topics.flatMap(t=>t.ids);
  const guide=id=>'/learn/'+id+'/';
  const articles=new Map(),openings=new Map();
  const checkIds=entries=>assert.deepEqual([...entries].sort(),Array.from(papers,p=>p.id).sort());
  checkIds(ids);
  function inline(t){
    assert.equal(t.split('$').length%2,1,t);
    return mathText(t)
  }
  function lesson(id, text){
    assert(!articles.has(id),id);
    const lines=text.trim().split('\n').map(s=>s.trim()).filter(Boolean);
    // Break long Japanese headings at phrase boundaries. Metadata and search
    // use the uninterrupted title, even when widths change on small screens.
    const parts=lines.shift().split('|'), title=parts.join(''),lead=lines.shift(),tip=lines.pop();
    const headline=parts.map(part=>'<span>'+esc(part)+'</span>').join('');
    assert(!title.includes('$') && lead.length>=35 && tip.startsWith('@'),id);
    const sections=[];
    for(const s of lines){
      if(s.startsWith('## ')) sections.push({title:s.slice(3),body:[]});
      else sections.at(-1).body.push(s.startsWith('=')?mathBlock(s.slice(1)):'<p>'+inline(s)+'</p>')
    }
    assert.equal(sections.length,stages.length,id);
    assert(sections.every(s=>s.title && s.body.length),id);
    const p=papers.find(p=>p.id===id);
    const topic=topics.find(t=>t.ids.includes(id));
    articles.set(id,{...p,heading:title,headline,lead,sections,tip:inline(tip.slice(1)),topic})
  }
  function add(id,caption,drawing){
    assert(!openings.has(id),id);
    assert(drawing && caption.length>15,id);
    const svg=`<svg class="sketch" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${drawing}</svg>`;
    openings.set(id,{svg,caption:inline(caption)})
  }
  const helpers=artKit(add,formula,esc);
  for(const src of ['number','tensor','algebra','explorations']){
    const file='learn/'+src+'.js';
    vm.runInNewContext(fs.readFileSync(file,'utf8'),{lesson},{filename:file});
    require('../learn/'+src+'-art.cjs')(helpers)
  }
  checkIds(articles.keys());
  checkIds(openings.keys());

  const arrow=ic('right'), back=ic('left');
  function emit(id,heading,description,body){
    const root=id?guide(id):'/learn/';
    const canonical='https://ixixi.github.io'+root;
    const styles=['math/temml','style','reading',...(id?['inquiry']:[]),...(id==='hilbert'?['quintic']:[]),'learn/reader'];
    const study=Object.keys(sets).find(f=>sets[f].split(' ').includes(id))||'research-figures';
    const scripts=id?['math/temml.min','typeset','ink','illustrations','paper-core','examples',
      ...(id==='tt'?['tensor']:[]),...(id==='tests'?['projection']:[]),...(id==='returns'?['returns']:[]),study,...(id==='hilbert'?['quintic']:[]),'learn/reader']:['learn/reader'];
    // Validate the isolated asset set. A diagram may depend on a helper loaded
    // by the full portfolio but absent on an otherwise independent guide.
    if(id){
      const sandbox=vm.createContext({window:{},document:{compatMode:'CSS1Compat',getElementById:()=>null}});
      for(const file of scripts){
        const name=file+'.js';
        vm.runInContext(fs.readFileSync(name,'utf8'),sandbox,{filename:name})
      }
      vm.runInContext(`const model=Figures.all[${JSON.stringify(id)}];
        model.description().forEach(mathText);
        for(const [values] of model.tour) model.view(values.slice())`,sandbox,{filename:id})
    }
    const title=esc(heading)+' — MathLab';
    const desc=esc(description.includes('$') ? heading+'。問題の設定から主定理、計算例、意義までを数式と図で解説します。' : description);
    const html=`<!doctype html>
<html lang="ja" translate="no">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="google" content="notranslate">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="author" content="Yuri Odagiri">
<link rel="canonical" href="${canonical}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${canonical}">
<meta property="og:type" content="${id?'article':'website'}">
<meta property="og:image" content="https://ixixi.github.io/cover.png">
<link rel="icon" href="/mark.svg" type="image/svg+xml">
<link rel="preload" href="/math/latinmodernmath.woff2" as="font" type="font/woff2" crossorigin>
${styles.map(f=>'<link rel="stylesheet" href="/'+f+'.css?v='+(f==='learn/reader'?readerVersion:edition)+'">').join('\n')}
${scripts.map(f=>'<script defer src="/'+f+'.js?v='+edition+'"></script>').join('\n')}
</head>
<body class="study" id="top">
${icons}
<a class="skip" href="#main">本文へ</a>
<header><div class="bound head">
<a class="brand" href="/?lang=ja"><img src="/mark.svg" width="34" height="34" alt="">MathLab</a>
<div class="route">${id?'<a href="/learn/">'+back+'解説一覧</a><a href="/papers/'+id+'/?lang=ja">論文詳細'+arrow+'</a>':'<a href="/?lang=ja#papers">論文一覧'+arrow+'</a>'}</div>
</div></header>
<main id="main" class="bound">
${body}
</main>
<footer class="bound"><small>© 2026 Yuri Odagiri</small><a href="#top">ページの先頭へ ${ic('up')}</a></footer>
</body></html>
`;
    assert(!/undefined|NaN|<merror|temml-error|\$/.test(html),id||'directory');
    if(id)assert(html.includes('<math') && html.includes('id="theorem"') && html.includes('id="example"') && html.includes('id="demo"'),id);
    fs.mkdirSync('.'+root,{recursive:true});
    fs.writeFileSync('.'+root+'index.html',html)
  }
  const lead='数列の全ての項を同じ整数倍で整数に近づけられるか。多次元配列の軸を並べ替えると、計算量はどう変わるか。線形代数と微積分を出発点に、具体例を計算しながら各論文の定理とその意味を読み解きます。';
  const choices=['returns','tt','degree'];
  const entry=id=>{
    const a=articles.get(id);
    return `<a class="pick" href="${guide(id)}">${openings.get(id).svg}<span>${a.topic.name}</span><h3>${a.headline.replace(/<\/span>$/,arrow+'</span>')}</h3></a>`
  };
  const row=id=>{
    const p=articles.get(id);
    return `<a class="study-row" href="${guide(id)}" data-search="${esc([p.full,p.title,p.id,p.doi,p.topic.name].join(' '))}"><div><h3>${esc(p.heading)}</h3><p>${esc(p.title)}</p></div>${arrow}</a>`
  };
  emit('', '数学論文を具体例から読む',lead,`<div class="directory">
<p class="overline">Yuri Odagiri <i></i> 論文解説</p>
<h1>数学論文を具体例から読む</h1><p class="standfirst">${lead}</p></div>
<section class="first" aria-label="初めの一編に"><div class="picks">${choices.map(entry).join('')}</div></section>
<section id="topics"><div class="index-head"><h2>全${ids.length}編の解説</h2>
<div id="finder" hidden><label>${ic('search')}<input type="search" aria-label="解説を検索" placeholder="テーマ・論文名・DOI で検索"></label>
<span role="status" id="matches"></span></div></div>
<div class="jump-links">${topics.map((t,i)=>`<a href="#topic-${i}">${t.name}</a>`).join('')}</div>
${topics.map((t,i)=>`<section class="subject" id="topic-${i}"><h2>${t.name}</h2><div>${t.ids.map(row).join('\n')}</div></section>`).join('\n')}
</section>`);

  for(const id of ids){
    const p=articles.get(id), {svg,caption}=openings.get(id);
    const detail='/papers/'+id+'/?lang=ja', t=p.topic;
    const next=t.ids[(t.ids.indexOf(id)+1)%t.ids.length];
    const nav=stages.concat([['figure','図で確かめる']]);
    const contents=nav.map(([key,name],i)=>`<a href="#${key}"><span>0${i+1}</span>${name}</a>`).join('');
    const prose=p.sections.map(({title,body},i)=>{
      const [key,name]=stages[i];
      return `<section id="${key}" class="chapter"><p class="overline">0${i+1}<i></i>${name}</p>
<h2>${inline(title)}</h2>${body.join('\n')}</section>`
    }).join('\n');
    const body=`<article>
<div class="opening"><div><a class="overline" href="/learn/#topic-${topics.indexOf(t)}">論文解説 <i></i> ${t.name}</a>
<h1>${p.headline}</h1><p class="standfirst">${inline(p.lead)}</p></div>
<figure>${svg}<figcaption>${caption}</figcaption></figure></div>
<div class="reading-layout">
<nav aria-label="この解説の目次" class="outline">${contents}</nav>
<div class="copy">${prose}</div></div>
<section id="figure"><p class="overline">06<i></i>図で確かめる</p>
<p class="hint">${p.tip}</p>
<div id="demo" data-study="${id}" class="inquiry"><a href="${detail}#illustration">論文詳細の図を開く ${arrow}</a></div></section>
<section id="source"><h2>原論文と証明</h2><p lang="en">${esc(p.full)}</p>
<div class="destinations"><a href="${detail}#result">主張と仮定 ${arrow}</a><a href="${detail}#proof">証明の流れ ${arrow}</a><a href="${p.ref}">原文の該当箇所 ${ic('out')}</a><a href="${p.source}">論文 PDF ${ic('out')}</a></div></section>
</article>
<div class="continue"><a href="/learn/#topic-${topics.indexOf(t)}">${back} 同じテーマの解説</a><a href="${guide(next)}"><span>次に読む</span>${esc(articles.get(next).heading)} ${arrow}</a></div>`;
    emit(id,p.heading,p.lead,body)
  }
  console.log(articles.size+' Japanese guides, opening diagrams, interactive studies and source links')
};
