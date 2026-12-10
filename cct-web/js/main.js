{
const ESP=[
 {id:'velaria',cat:'exterior',dark:true,tag:'Al exterior',eb:'Eventos masivos',mtag:'Popular',mfeat:'',feat:'',name:'Explanada Velaria',cap:'Hasta 10,000 personas',img:'velaria',tipo:'Exterior techado',desc:'Gran explanada techada con estructura de velaria, ideal para conciertos, ferias y eventos masivos al aire libre.'},
 {id:'periferico',cat:'interior',tag:'Multiusos',feat:'Climatizado',mtag:'Modulares',mfeat:'Climatizados',name:'Salones Periférico',cap:'8 Salones · Hasta 1,800 personas c/u',img:'salones',tipo:'Interior climatizado',desc:'Salones amplios y modulares para congresos, exposiciones, graduaciones y banquetes.'},
 {id:'micro',cat:'interior',tag:'Multiusos',feat:'Climatizado',mtag:'Modulares',mfeat:'Climatizados',name:'Microsalones',cap:'6 salones modulares · Hasta 400 personas c/u',img:'microsalones',tipo:'Interior climatizado',desc:'Espacios versátiles para capacitaciones, juntas, conferencias y eventos corporativos de menor escala.'},
 {id:'terraza',cat:'exterior',tag:'Vista Superior',feat:'Aire Libre',mtag:'Nivel Superior',mfeat:'Aire Libre',name:'Terraza',cap:'Cocktails / Networking',img:'terraza',tipo:'Nivel superior al aire libre',desc:'Terraza en el nivel superior con mobiliario lounge, perfecta para cócteles, networking y recepciones.'}
];
const EV=[
 {cat:'Concierto',ch:'Música',name:'Mejor Tarde Que Nunca Tour 2026',who:'Romeo Santos y Prince Royce',dt:'18 nov',img:'ev1',cta:'Boletos',desc:'Romeo Santos y Prince Royce llegan juntos a la Explanada Velaria con su gira Mejor Tarde Que Nunca.'},
 {cat:'Deporte',ch:'Deporte',name:'Carrera CCT',who:'Evento Deportivo',dt:'10 ene',img:'ev2',cta:'Registro',desc:'Carrera de 3K, 5K y 10K con salida y meta en el Centro de Convenciones de Torreón.'},
 {cat:'Convención',ch:'Cultura',name:'Maratón LALA 2027',who:'Feria Deportiva',dt:'05/06 mar',img:'ev3',cta:'Registro',desc:'Feria deportiva previa al Maratón LALA 2027: entrega de kits, expositores y actividades para corredores.'}
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const arr='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
const grid=document.getElementById('grid'),evs=document.getElementById('evs');
grid.innerHTML=ESP.map(e=>`<button class="sp${e.dark?' dark':''}" data-esp="${e.id}" data-cat="${e.cat}" aria-label="Ver detalles de ${esc(e.name)}">
 <div class="top only-d">${e.dark?`<span class="tag b">${esc(e.tag)}</span>`:`<span class="tag">${esc(e.tag)}</span><span class="feat">${esc(e.feat)}</span>`}</div>
 <div class="top only-m">${e.dark?`<span class="tag b">★ ${esc(e.mtag)}</span>`:`<span class="tag">${esc(e.mtag)}</span><span class="feat">${esc(e.mfeat)}</span>`}</div>
 <div class="ph"><img src="assets/${e.img}.png" alt="" loading="lazy"></div>
 <div class="bot"><div>${e.dark?`<div class="eb">${esc(e.eb)}</div>`:''}<h3>${esc(e.name)}</h3><div class="cap">${esc(e.cap)}</div></div><span class="go">${arr}</span></div>
</button>`).join('')+'<p class="empty" hidden id="empty">No hay espacios en esta categoría.</p>';
evs.innerHTML=EV.map((e,i)=>`<article class="ev">
 <div class="l"><div class="th"><img src="assets/${e.img}.png" alt="Cartel de ${esc(e.name)}"><span class="dt">${esc(e.dt)}</span><span class="cat">${esc(e.cat)}</span></div>
 <div><span class="ch"><span class="only-d">${esc(e.ch)}</span><span class="only-m">Velaria</span></span><h3>${esc(e.name)}</h3><div class="who">${esc(e.who)}</div><button class="more" data-ev="${i}">${esc(e.cta)} ›</button></div></div>
 <button class="more" data-ev="${i}" aria-label="Ver más de ${esc(e.name)}">Ver más →</button>
</article>`).join('');

/* filtros */
document.querySelectorAll('.f').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('.f').forEach(x=>x.setAttribute('aria-pressed',x===b));
 const f=b.dataset.f;let n=0;
 grid.querySelectorAll('.sp').forEach(c=>{const s=f==='todos'||c.dataset.cat===f;c.hidden=!s;n+=s});
 document.getElementById('empty').hidden=n>0;
}));

/* diálogo */
const dlg=document.getElementById('dlg'),dc=document.getElementById('dlgc');
const show=html=>{dc.innerHTML=html;dlg.showModal();const f=dc.querySelector('input,select');f&&f.focus()};
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('[data-close]'))dlg.close()});
const opts=ESP.map(e=>`<option value="${esc(e.name)}">${esc(e.name)}</option>`).join('');
const today=(()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')})();
function cotizar(esp=''){
 show(`<h3 id="dlg-t">Solicita tu cotización</h3><p>Cuéntanos de tu evento y te ayudamos a elegir el espacio ideal.</p>
 <form id="fm" novalidate>
  <label>Nombre<input name="Nombre" required autocomplete="name"></label>
  <label>Teléfono<input name="Teléfono" type="tel" required autocomplete="tel" inputmode="tel"></label>
  <label class="full">Correo<input name="Correo" type="email" required autocomplete="email"></label>
  <label>Tipo de evento<select name="Tipo de evento" required><option value="">Elige…</option><option>Congreso / Convención</option><option>Exposición / Feria</option><option>Concierto / Espectáculo</option><option>Evento social</option><option>Evento corporativo</option><option>Evento deportivo</option></select></label>
  <label>Espacio<select name="Espacio" id="esp"><option value="">Aún no sé</option>${opts}</select></label>
  <label>Fecha tentativa<input name="Fecha" type="date" min="${today}" required></label>
  <label>Asistentes<input name="Asistentes" type="number" min="1" max="10000" required inputmode="numeric"></label>
  <label class="full">Detalles (opcional)<textarea name="Detalles"></textarea></label>
  <p class="err" id="er" role="alert"></p>
  <button class="pill primary" type="submit">Enviar solicitud</button>
 </form>`);
 if(esp)dc.querySelector('#esp').value=esp;
 bindForm('Cotización CCT');
}
function recorrido(){
 show(`<h3 id="dlg-t">Agenda un recorrido</h3><p>Visita las instalaciones en línea o en persona con un asesor del CCT.</p>
 <form id="fm" novalidate>
  <label>Nombre<input name="Nombre" required autocomplete="name"></label>
  <label>Correo<input name="Correo" type="email" required autocomplete="email"></label>
  <label>Modalidad<select name="Modalidad"><option>Recorrido virtual</option><option>Recorrido guiado en sitio</option></select></label>
  <label>Fecha<input name="Fecha" type="date" min="${today}" required></label>
  <label class="full">Horario<select name="Horario" required><option value="">Elige…</option><option>10:00</option><option>12:00</option><option>16:00</option><option>18:00</option></select></label>
  <p class="err" id="er" role="alert"></p>
  <button class="pill primary" type="submit">Agendar</button>
 </form>`);
 bindForm('Recorrido CCT');
}
function bindForm(t){
 const fm=dc.querySelector('#fm');
 fm.addEventListener('submit',e=>{
  e.preventDefault();
  if(!fm.checkValidity()){dc.querySelector('#er').textContent='Revisa los campos marcados: todos son obligatorios salvo los opcionales.';fm.reportValidity();return}
  const txt=t+'\n'+[...new FormData(fm)].filter(([,v])=>v).map(([k,v])=>k+': '+v).join('\n');
  show(`<h3 id="dlg-t">¡Listo, recibimos tus datos!</h3><p>Este es el resumen de tu solicitud:</p><div class="ok"></div>
  <p class="note">Versión de demostración: el formulario todavía no está conectado a un correo del CCT. Copia el resumen para enviarlo.</p>
  <div class="row2"><button class="pill primary" id="cp">Copiar resumen</button><button class="pill ghost" data-close>Cerrar</button></div>`);
  dc.querySelector('.ok').textContent=txt;
  dc.querySelector('#cp').addEventListener('click',async ev=>{try{await navigator.clipboard.writeText(txt);ev.target.textContent='¡Copiado!'}catch{ev.target.textContent='No se pudo copiar'}});
 });
}
function espacio(id){
 const e=ESP.find(x=>x.id===id);
 show(`<img class="dimg" src="assets/${e.img}.png" alt="${esc(e.name)}"><h3 id="dlg-t">${esc(e.name)}</h3><p>${esc(e.desc)}</p>
 <div class="facts"><div>Capacidad<b>${esc(e.cap)}</b></div><div>Tipo<b>${esc(e.tipo)}</b></div></div>
 <div class="row2"><button class="pill primary" id="ce">Cotizar este espacio</button><button class="pill ghost" data-close>Cerrar</button></div>`);
 dc.querySelector('#ce').addEventListener('click',()=>cotizar(e.name));
}
function evento(i){
 const e=EV[i];
 show(`<div style="display:flex;gap:16px;align-items:center"><img src="assets/${e.img}.png" alt="Cartel de ${esc(e.name)}" style="width:96px;height:120px;object-fit:cover;border-radius:14px;flex:none"><div><span class="ch">${esc(e.ch)}</span><h3 id="dlg-t" style="margin-top:6px">${esc(e.name)}</h3><p>${esc(e.who)}</p></div></div>
 <p>${esc(e.desc)}</p><div class="facts"><div>Fecha<b>${esc(e.dt)}</b></div><div>Sede<b>Explanada Velaria, CCT</b></div></div>
 <div class="row2"><button class="pill primary" id="ce">${e.cta==='Boletos'?'Quiero boletos':'Quiero registrarme'}</button><button class="pill ghost" data-close>Cerrar</button></div>`);
 dc.querySelector('#ce').addEventListener('click',()=>{dc.querySelector('.row2').outerHTML='<p class="note">La venta de boletos y el registro se abrirán pronto en el sitio oficial del evento.</p>'});
}
document.addEventListener('click',e=>{
 const o=e.target.closest('[data-open]'),s=e.target.closest('[data-esp]'),v=e.target.closest('[data-ev]');
 if(o)(o.dataset.open==='cotizar'?cotizar:recorrido)();else if(s)espacio(s.dataset.esp);else if(v)evento(+v.dataset.ev);
});

/* header y contador */
const hd=document.querySelector('header');addEventListener('scroll',()=>hd.classList.toggle('sc',scrollY>8),{passive:true});
const mets=document.getElementById('mets');
const io=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;io.disconnect();
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 mets.querySelectorAll('b').forEach(b=>{const n=+b.dataset.n,s=b.dataset.s||'',t0=performance.now();
  const step=t=>{const p=Math.min(1,(t-t0)/1200);b.textContent=Math.round(n*(1-(1-p)**3))+s;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)})
},{threshold:.4});io.observe(mets);
}
