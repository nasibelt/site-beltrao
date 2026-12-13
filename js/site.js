// Beltrão Engenharia — pequenos comportamentos do site
(function(){
  // Menu no celular
  var botao=document.querySelector('.botao-menu'), menu=document.querySelector('.menu');
  if(botao&&menu){botao.addEventListener('click',function(){
    var aberto=menu.classList.toggle('aberto'); botao.setAttribute('aria-expanded',aberto);
  });}

  // Ano no rodapé
  var ano=document.getElementById('ano'); if(ano) ano.textContent=new Date().getFullYear();

  // Filtros (Obras e Artigos): botões com data-filtro, itens com data-categoria
  document.querySelectorAll('.filtros').forEach(function(grupo){
    var alvo=document.querySelector(grupo.getAttribute('data-alvo'));
    if(!alvo) return;
    var vazio=document.querySelector(grupo.getAttribute('data-vazio'));
    grupo.addEventListener('click',function(e){
      var b=e.target.closest('button'); if(!b) return;
      grupo.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
      var f=b.getAttribute('data-filtro'), visiveis=0;
      alvo.querySelectorAll('[data-categoria]').forEach(function(item){
        var ok=f==='todos'||item.getAttribute('data-categoria').split(' ').indexOf(f)>=0;
        item.classList.toggle('oculto',!ok); if(ok) visiveis++;
      });
      if(vazio) vazio.classList.toggle('oculto',visiveis>0);
    });
  });

  // Ampliar foto das obras
  document.querySelectorAll('.obra a.foto').forEach(function(a){
    a.addEventListener('click',function(e){
      e.preventDefault();
      var fig=a.closest('.obra'), nome=fig.querySelector('strong'), cid=fig.querySelector('.cidade');
      var cam=document.createElement('div'); cam.className='ampliada';
      var img=document.createElement('img'); img.src=a.getAttribute('href'); img.alt=a.querySelector('img').alt;
      var p=document.createElement('p'); p.textContent=(nome?nome.textContent:'')+(cid?' — '+cid.textContent:'');
      cam.appendChild(img); cam.appendChild(p); document.body.appendChild(cam);
      function fechar(){cam.remove();document.removeEventListener('keydown',tecla)}
      function tecla(ev){if(ev.key==='Escape')fechar()}
      cam.addEventListener('click',fechar); document.addEventListener('keydown',tecla);
    });
  });
})();
