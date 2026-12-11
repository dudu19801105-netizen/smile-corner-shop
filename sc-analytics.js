(()=>{"use strict";
const id="G-BMZGFNWX7E",key="sc_analytics_choice_v1",zh=document.documentElement.lang.toLowerCase().startsWith("zh");
let loaded=false,choice=null;
try{choice=localStorage.getItem(key)}catch(e){}
const clean=u=>{try{const x=new URL(u,location.href);return x.origin+x.pathname}catch(e){return ""}};
function start(){if(loaded)return;loaded=true;window["ga-disable-"+id]=false;window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};
gtag("consent","default",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
gtag("js",new Date());gtag("config",id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:clean(location.href),page_referrer:clean(document.referrer||"")});
gtag("event","page_view",{page_location:clean(location.href),page_referrer:document.referrer?clean(document.referrer):"",page_title:document.title});
const s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+id;document.head.append(s)}
function stop(){window["ga-disable-"+id]=true;if(loaded&&window.gtag)gtag("consent","update",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});for(const c of document.cookie.split(";")){const n=c.split("=")[0].trim();if(/^_ga(?:_|$)/.test(n)){for(const d of ["",location.hostname,"."+location.hostname])document.cookie=n+"=; Max-Age=0; path=/"+(d?"; domain="+d:"")+"; SameSite=Lax"}}}
function save(v){choice=v;try{localStorage.setItem(key,v)}catch(e){}if(v==="yes"){start();window["ga-disable-"+id]=false;if(window.gtag)gtag("consent","update",{analytics_storage:"granted"})}else stop();panel.hidden=true}
function btn(t,f){const b=document.createElement("button");b.type="button";b.textContent=t;b.style.cssText="padding:8px 12px;border:1px solid #64748b;border-radius:6px;background:#fff;color:#172033;cursor:pointer;font:inherit";b.addEventListener("click",f);return b}
const panel=document.createElement("aside");panel.setAttribute("aria-label",zh?"流量統計選擇":"Analytics preferences");panel.style.cssText="position:fixed;bottom:52px;left:12px;right:12px;max-width:620px;margin:auto;padding:16px;background:#fff;color:#172033;border:1px solid #64748b;border-radius:12px;box-shadow:0 3px 18px #0003;z-index:2147483000;font:14px/1.5 system-ui";
const p=document.createElement("p");p.textContent=zh?"我們希望使用 Google Analytics 統計頁面瀏覽及 Amazon 連結點擊。你可以拒絕，網站仍可正常使用。":"We use optional Google Analytics to measure page views and Amazon link clicks. You can decline and still use the site.";panel.append(p);
const a=document.createElement("a");a.href="privacy.html";a.textContent=zh?"隱私說明":"Privacy notice";a.style.color="#174c83";panel.append(a);
const controls=document.createElement("div");controls.style.cssText="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap";controls.append(btn(zh?"同意統計":"Allow analytics",()=>save("yes")),btn(zh?"拒絕統計":"Decline analytics",()=>save("no")));panel.append(controls);panel.hidden=choice==="yes"||choice==="no";
const settings=btn(zh?"隱私設定":"Privacy settings",()=>{panel.hidden=!panel.hidden});settings.style.cssText+=";position:fixed;bottom:8px;left:8px;z-index:2147482999;font-size:12px";document.body.append(panel,settings);
if(choice==="yes")start();else stop();
document.addEventListener("click",e=>{if(choice!=="yes"||!loaded)return;const a=e.target.closest?.("a[href]");if(!a)return;let u;try{u=new URL(a.href)}catch(e){return}if(!/^https?:$/.test(u.protocol)||!/(^|\.)amazon\.(com|co\.uk|de|fr|it|es|ca|com\.au|co\.jp|in|com\.br|com\.mx|nl|se|pl|sg|ae|sa|eg|com\.be|ie|za)$/.test(u.hostname))return;const asin=u.pathname.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})(?:\/|$)/i);gtag("event","amazon_click",{link_domain:u.hostname,link_url:clean(u.href),book_asin:asin?asin[1].toUpperCase():"search_or_other",page_location:clean(location.href),transport_type:"beacon"})},true);
})();