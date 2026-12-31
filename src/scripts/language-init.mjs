// The language of the site. Whoever opens / for the first time goes on to the home page in the
// language of their browser; a language picked in the menu is kept in localStorage and comes
// before it. Only / leads on: an address with a language in it shows what it says, and the robots
// of search engines see / as it is. The site a visitor came from stays in document.referrer.
// Kept as a string so astro.config.mjs can hash the exact text for the CSP.
import { LANGS, langPath } from '../data/langs.ts'

const pages = Object.fromEntries(LANGS.map((l) => [l, langPath(l)]))

export const LANGUAGE_INIT = `(function(){var K="language",P=${JSON.stringify(pages)},F=K+'.from',d=document,n=navigator;
function get(s,k){try{return window[s].getItem(k)}catch(e){return null}}
function set(s,k,v){try{window[s].setItem(k,v)}catch(e){}}
function has(c){return Object.prototype.hasOwnProperty.call(P,c)}
function find(t){var a=String(t||'').toLowerCase().split(/[-_]/),b=a[0]==='iw'?'he':a[0]==='in'?'id':a[0],h=/^(hant|tw|hk|mo)$/;
if(b==='zh')b=a.indexOf('hans')<0&&a.some(function(x){return h.test(x)})?'zh-hant':'zh-hans';
return Object.keys(P).filter(function(c){return c.toLowerCase()===a.join('-')})[0]||Object.keys(P).filter(function(c){return c.toLowerCase()===b})[0]||Object.keys(P).filter(function(c){return c.toLowerCase().split('-')[0]===b.split('-')[0]})[0]}
d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[hreflang]');if(a&&a.closest("details.lang-menu")&&has(a.getAttribute('hreflang')))set('localStorage',K,a.getAttribute('hreflang'))},true);
var f=get('sessionStorage',F);
if(f!==null){try{sessionStorage.removeItem(F);Object.defineProperty(d,'referrer',{configurable:true,get:function(){return f}})}catch(e){}}
if(location.pathname!=='/'||new RegExp("bot|crawl|spider|slurp|lighthouse|mediapartners|inspectiontool",'i').test(n.userAgent))return;
if(d.referrer&&d.referrer.indexOf(location.origin+'/')===0)return;
var c=get('localStorage',K),l=n.languages&&n.languages.length?n.languages:[n.language];
if(!c||!has(c)){c=null;for(var i=0;i<l.length&&!c;i++)c=find(l[i]);c=c||null}
if(!c||P[c]==='/')return;
set('sessionStorage',F,d.referrer);
location.replace(P[c]+location.search+location.hash)})()`
