// Aberto dentro do Instagram (ou TikTok, Facebook): a pagina aparece primeiro e so depois oferece o navegador.
// No iPhone nunca pula sozinha: o pulo automatico deixava a tela branca.
(function(){try{var ua=navigator.userAgent;
if(!/Instagram|FBAN|FBAV|FB_IAB|Threads|Barcelona|TikTok|musical_ly/i.test(ua))return;
var ios=/iPhone|iPad|iPod/.test(ua),and=/Android/i.test(ua);if(!ios&&!and)return;
var l=/[?&]l=([a-zA-Z-]+)/.exec(location.search),t=location.host+location.pathname+(l?"?l="+l[1]:"");
var url=ios?"x-safari-https://"+t:"intent://"+t+"#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url="+encodeURIComponent("https://"+t)+";end";
var n=ios?"Safari":"Chrome",x=["Para instalar o simulador no celular, abra no "+n,"Abrir no "+n,"Não abriu? Toque nos três pontinhos e escolha abrir no navegador."];
function barra(){var d=document.createElement("div"),p=document.createElement("strong"),a=document.createElement("a"),s=document.createElement("small");
 d.id="abrir-fora";d.style.cssText="background:#ffd21f;color:#1d0d00;padding:14px 20px 12px;font:500 16px/1.35 Arial,sans-serif;text-align:center";
 p.textContent=x[0];p.style.cssText="display:block;font-weight:600";a.textContent=x[1];a.href=url;a.style.cssText="display:block;margin:10px auto 8px;max-width:420px;padding:14px;border-radius:5px;background:#1d0d00;color:#fff;font-weight:700;font-size:18px;text-decoration:none";
 s.textContent=x[2];s.style.cssText="display:block;font-size:14px";d.append(p,a,s);document.body.prepend(d)}
if(document.body)barra();else document.addEventListener("DOMContentLoaded",barra);
if(and&&!sessionStorage.getItem("saiu-insta")){sessionStorage.setItem("saiu-insta","1");addEventListener("load",function(){setTimeout(function(){location.href=url},700)})}
}catch(e){}})();
