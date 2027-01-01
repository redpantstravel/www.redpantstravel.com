{
// Cada promoción se oculta al día siguiente de su fecha "ocultar_despues_de"; si no queda ninguna, se oculta la sección.
const ofertas=[...document.querySelectorAll('[data-hasta]')];
for(const e of ofertas){const[y,m,d]=e.dataset.hasta.split('-');e.hidden=new Date(y,m-1,+d+1)<=new Date()}
const sec=document.getElementById('promociones');
if(ofertas.every(e=>e.hidden)){if(sec)sec.hidden=true;document.querySelector('nav a[href$="#promociones"]').hidden=true}

// "Cotizar esta promoción" deja elegido el destino y anota la promoción en la solicitud.
for(const a of document.querySelectorAll('[data-promo]'))a.addEventListener('click',()=>{document.getElementById('q-destino').value=a.dataset.destino;document.getElementById('q-promo').value=a.dataset.promo});

// Google Analytics: cuenta los toques en los enlaces de WhatsApp. Las solicitudes enviadas se cuentan abajo (generate_lead).
for(const a of document.querySelectorAll('a[href^="https://wa.me/"]'))a.addEventListener('click',()=>gtag('event','whatsapp_click'));

// Envía la solicitud sin salir de la página. Si no hay JavaScript, el formulario se envía de la forma normal.
const f=document.getElementById('f-cotizar');
f?.addEventListener('submit',async e=>{
  e.preventDefault();
  const b=f.querySelector('button'),m=f.querySelector('.msg');
  b.disabled=true;m.textContent='Enviando…';
  try{
    const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});
    if(!r.ok)throw new Error(r.status);
    gtag('event','generate_lead');
    f.reset();document.getElementById('q-promo').value='';
    m.textContent='¡Gracias! Recibimos tu solicitud y te responderemos pronto.';
  }catch{m.textContent='No pudimos enviar tu solicitud. Inténtalo de nuevo o escríbenos por WhatsApp.'}
  b.disabled=false;
});
}
