// Yandex Metrica: the counter's loader and settings, Metrica's own snippet without webvisor.
// Kept as a string so astro.config.mjs can hash the exact text for the CSP. Base.astro and
// 404.astro put it on the page in production builds only, so `npm run dev` sends nothing,
// and it runs on kesha-antonov.com only, so a build opened locally sends nothing either.
// The goals are sent by scripts/goals.ts.
export const METRIKA_ID = 115097495

export const METRIKA_INIT = `if(/(^|\\.)kesha-antonov\\.com$/.test(location.hostname)){(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r)return}k=e.createElement(t);a=e.getElementsByTagName(t)[0];k.async=1;k.src=r;a.parentNode.insertBefore(k,a)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");ym(${METRIKA_ID},"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true})}`
