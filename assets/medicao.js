/* Inner Digital: aviso de cookies e carregamento do Google Tag Manager.
   O Tag Manager só é carregado depois que a pessoa aceita. */
(function(){
var GTM='GTM-NSB4GSCB', CHAVE='inner_cookies', eu=document.currentScript, semAviso=eu&&eu.hasAttribute('data-sem-aviso');
var ler=function(){try{return localStorage.getItem(CHAVE)}catch(e){return null}};
var gravar=function(v){try{localStorage.setItem(CHAVE,v)}catch(e){}};
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments)}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});

var carregado=false;
function carregar(){
  if(carregado)return; carregado=true;
  gtag('consent','update',{analytics_storage:'granted'});
  dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
  var s=document.createElement('script'); s.async=true; s.src='https://www.googletagmanager.com/gtm.js?id='+GTM; document.head.appendChild(s);
}
function apagarCookies(){
  document.cookie.split(';').forEach(function(c){
    var n=c.split('=')[0].trim(); if(n.indexOf('_ga')!==0)return;
    ['','; domain='+location.hostname,'; domain=.'+location.hostname].forEach(function(d){document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+d});
  });
}

var caixa=null;
function fechar(){if(caixa){caixa.remove();caixa=null}}
function escolher(v){
  var antes=ler(); gravar(v); fechar();
  if(v==='sim')carregar();
  else{apagarCookies(); if(antes==='sim'||carregado)location.reload()}
}
function avisar(foco){
  if(caixa)return;
  var st=document.createElement('style');
  st.textContent='.ck{position:fixed;right:20px;bottom:20px;z-index:60;width:min(430px,calc(100vw - 40px));background:#fff;color:#1a1a1a;padding:24px;border:1px solid #1a1a1a;font-family:inherit;font-size:16px;line-height:1.5;box-sizing:border-box}.ck p{margin:0 0 18px;font-size:16px;color:#1a1a1a}.ck a{color:inherit;text-decoration:underline;text-underline-offset:3px}.ck div{display:flex;gap:10px}.ck button{flex:1;min-height:46px;border:1px solid #1a1a1a;border-radius:99px;background:#fff;color:#1a1a1a;font-family:inherit;font-size:16px;font-weight:700;cursor:pointer}.ck button:hover{background:#1a1a1a;color:#fff}.ck button:focus-visible{outline:2px solid #1a1a1a;outline-offset:3px}@media(max-width:600px){.ck{right:12px;bottom:12px;width:calc(100vw - 24px);padding:18px}.ck p{font-size:15px;margin-bottom:14px}}@media print{.ck{display:none}}';
  caixa=document.createElement('section'); caixa.className='ck'; caixa.setAttribute('aria-label','Aviso de cookies');
  caixa.innerHTML='<p>Usamos cookies do Google Analytics para saber como o site é usado. Eles só entram se você aceitar. <a href="privacidade.html#cookies">Saiba mais</a></p><div><button type="button" data-v="nao">Recusar</button><button type="button" data-v="sim">Aceitar</button></div>';
  caixa.appendChild(st);
  caixa.addEventListener('click',function(e){var b=e.target.closest('button'); if(b)escolher(b.dataset.v)});
  document.body.appendChild(caixa);
  if(foco)caixa.querySelector('button').focus();
}

function iniciar(){
  var v=ler();
  if(v==='sim')carregar(); else if(v!=='nao'&&!semAviso)avisar(false);
  [].forEach.call(document.querySelectorAll('[data-cookies]'),function(b){b.addEventListener('click',function(){avisar(true)})});
  /* na apresentação, os cliques de contato são registrados aqui */
  if(semAviso)document.addEventListener('click',function(e){
    var a=e.target.closest('[data-cta]'); if(!a)return;
    var c=a.dataset.cta; if(c==='email'&&a.protocol!=='mailto:')return;
    dataLayer.push({event:c==='whatsapp'||c==='email'?'generate_lead':'clique_'+c,canal:c,posicao:'apresentacao-slides'});
  });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',iniciar); else iniciar();
})();
