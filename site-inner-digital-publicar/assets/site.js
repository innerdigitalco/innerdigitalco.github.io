/* Menu, entradas e registro de cliques das páginas internas */
{
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const topo=$('#topo'), btn=$('.menu-btn');
const rolar=()=>topo.classList.toggle('rolou',scrollY>12); rolar(); addEventListener('scroll',rolar,{passive:true});
const menu=a=>{topo.classList.toggle('aberto',a);btn.setAttribute('aria-expanded',a);btn.textContent=a?'Fechar':'Menu';document.documentElement.style.overflow=a?'hidden':''};
btn.addEventListener('click',()=>menu(!topo.classList.contains('aberto')));
$$('.nav a').forEach(a=>a.addEventListener('click',()=>menu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape'&&topo.classList.contains('aberto')){menu(false);btn.focus()}});
matchMedia('(min-width:1024px)').addEventListener('change',()=>menu(false));
const ver=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');ver.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.rv').forEach(e=>ver.observe(e));
/* Cliques no WhatsApp ficam disponíveis para o Google Tag Manager */
window.dataLayer=window.dataLayer||[];
$$('[data-cta="whatsapp"]').forEach(a=>a.addEventListener('click',()=>dataLayer.push({event:'generate_lead',cta:a.dataset.cta,posicao:a.dataset.posicao,pagina:location.pathname})));
}
