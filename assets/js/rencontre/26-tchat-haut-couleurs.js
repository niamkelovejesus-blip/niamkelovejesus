/* Tchat : boutons 📷 photo et 📹 caméra en HAUT (dans l'en-tête) + choix de la couleur du tchat (🎨), mémorisé sur l'appareil */
(function(){
  var KEY='nlj_chat_theme';
  var THEMES=[
    {id:'nuit',  n:'Nuit & or', navy:'#0f2a4a', soft:'#c9a063', gold:'#b8893f'},
    {id:'vert',  n:'Vert',      navy:'#0b5d4b', soft:'#8fd1ae', gold:'#1f8a63'},
    {id:'bleu',  n:'Bleu',      navy:'#1d4ed8', soft:'#9cc0ff', gold:'#2563eb'},
    {id:'violet',n:'Violet',    navy:'#3b2a6b', soft:'#c3b2ef', gold:'#6d4fc2'},
    {id:'bordeaux',n:'Bordeaux',navy:'#6b1d2a', soft:'#e3a1ab', gold:'#a8344a'},
    {id:'rose',  n:'Rose',      navy:'#9d174d', soft:'#f4b3cf', gold:'#db2777'},
    {id:'noir',  n:'Noir',      navy:'#1f2933', soft:'#c9ced6', gold:'#52606d'}
  ];
  function $(id){return document.getElementById(id);}
  function box(){return document.querySelector('#chatPanel .msgr');}
  function get(){try{return localStorage.getItem(KEY)||'nuit';}catch(e){return 'nuit';}}
  function set(id){try{localStorage.setItem(KEY,id);}catch(e){}}
  function apply(id){
    var t=THEMES.filter(function(x){return x.id===id;})[0]||THEMES[0],m=box();if(!m)return;
    m.style.setProperty('--nl-navy',t.navy);m.style.setProperty('--chat',t.navy);m.style.setProperty('--chat-dark',t.navy);
    m.style.setProperty('--nl-gold-soft',t.soft);m.style.setProperty('--nl-gold',t.gold);
    var pn=$('chatPanel');if(pn)pn.style.setProperty('background','rgba('+parseInt(t.navy.slice(1,3),16)+','+parseInt(t.navy.slice(3,5),16)+','+parseInt(t.navy.slice(5,7),16)+',.55)','important');
    var sw=document.querySelectorAll('#chatPal button');for(var i=0;i<sw.length;i++)sw[i].setAttribute('aria-pressed',sw[i].getAttribute('data-t')===t.id?'true':'false');
  }
  function build(){
    var hd=document.querySelector('#chatPanel .mg-head');if(!hd||$('chatTheme'))return;
    /* 📷 et 📹 : de la zone de saisie vers l'en-tête */
    var ph=$('chatPhoto'),vd=$('chatVideo'),call=$('chatCall'),rep=$('chatReport');
    var anchor=call||rep||hd.lastElementChild;
    if(ph){ph.classList.add('mg-top');ph.style.marginLeft='auto';hd.insertBefore(ph,anchor);}
    if(vd){vd.classList.add('mg-top');if(!ph)vd.style.marginLeft='auto';hd.insertBefore(vd,anchor);}
    /* 🎨 : choix de la couleur */
    var th=document.createElement('button');th.type='button';th.id='chatTheme';th.className='mg-hb mg-top';th.title='Changer la couleur du tchat';th.setAttribute('aria-label','Changer la couleur du tchat');th.textContent='🎨';
    var x=hd.querySelector('.mg-x2');hd.insertBefore(th,x||null);
    var pal=document.createElement('div');pal.id='chatPal';pal.hidden=true;pal.setAttribute('role','group');pal.setAttribute('aria-label','Couleur du tchat');
    THEMES.forEach(function(t){var b=document.createElement('button');b.type='button';b.setAttribute('data-t',t.id);b.title=t.n;b.setAttribute('aria-label',t.n);b.style.background='linear-gradient(135deg,'+t.navy+' 50%,'+t.soft+' 50%)';pal.appendChild(b);});
    hd.appendChild(pal);
    th.addEventListener('click',function(e){e.stopPropagation();pal.hidden=!pal.hidden;});
    pal.addEventListener('click',function(e){e.stopPropagation();var b=e.target.closest('button[data-t]');if(!b)return;var id=b.getAttribute('data-t');set(id);apply(id);pal.hidden=true;});
    document.addEventListener('click',function(){pal.hidden=true;});
    apply(get());
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
