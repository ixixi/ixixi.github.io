<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="google" content="notranslate" id="translation-policy">
<script src="/locale.js?v=38"></script>
<meta name="viewport" content="width=device-width,initial-scale=1">
<title data-ja="{{jaTitle}} — Yuri Odagiri">{{title}} — Yuri Odagiri</title>
<script>languageUI()</script>
<style>
/* A network chunk can end in the middle of a label. Only mask unlocalized copy. */
html[lang=ja] [data-ja]:not([data-en]),html[lang=ja] [data-ja-placeholder]:not([data-en-placeholder]){visibility:hidden}
</style>
<meta name="description" content="{{summary}}">
<meta name="author" content="Yuri Odagiri">
<meta name="citation_title" content="{{title}}">
<meta name="citation_author" content="Odagiri, Yuri">
<meta name="citation_doi" content="10.5281/zenodo.{{doi}}">
<meta name="citation_publication_date" content="{{date}}">
<meta name="theme-color" content="#08141f">
<link rel="canonical" href="{{url}}">
<link rel="alternate" hreflang="en" href="{{url}}?lang=en">
<link rel="alternate" hreflang="ja" href="{{url}}?lang=ja">
<meta property="og:title" content="{{title}}">
<meta property="og:description" content="{{summary}}">
<meta property="og:type" content="article"><meta property="og:url" content="{{url}}">
<meta property="og:image" content="https://ixixi.github.io/cover.png">
<link rel="icon" type="image/svg+xml" href="/mark.svg">
<link rel="preload" href="/fonts/fraunces/regular.woff" as="font" type="font/woff" crossorigin>
<link rel="preload" href="/math/latinmodernmath.woff2" as="font" type="font/woff2" crossorigin>
{{styles}}
<style>
/* Do not expose the English fallback while the Japanese template streams in. */
html[lang=ja] #reader[data-rendered=en]{display:none}
</style>

</head>
<body class="paper-page" id="top">
{{icons}}
<a class="skip" href="#main"><span data-ja="本文へ">Skip to content</span></a>
<header><div class="paper-wrap head">
<a class="brand" href="/"><img src="/mark.svg" alt="" width="37" height="37">Yuri Odagiri</a>
<div class="extras"><div class="language" role="group" aria-label="Language" data-ja-label="言語"><button data-lang="en" lang="en">EN</button><button data-lang="ja" lang="ja">日本語</button></div></div>
</div></header>
<script>languageUI()</script>
<main id="main">
<article id="reader" data-paper="{{id}}" data-rendered="en" aria-labelledby="paperTitle">{{content}}</article>
<template id="paper-ja">{{jaContent}}</template>
<script>
{
  const reader=document.getElementById('reader'),ja=document.getElementById('paper-ja');
  if(document.documentElement.lang==='ja'){
    reader.replaceChildren(ja.content);
    reader.dataset.rendered='ja';
    document.querySelector('.brand').href='/?lang=ja'
  }
  ja.remove()
}
</script>
</main>
<footer class="paper-wrap"><small>© 2026 Yuri Odagiri</small><a href="#top"><span data-ja="ページの先頭へ">Back to top</span><svg class="icon" aria-hidden="true"><use href="#i-up"/></svg></a></footer>
<script>languageUI()</script>
{{scripts}}
<script>PaperPage.mount()</script>
</body>
</html>
