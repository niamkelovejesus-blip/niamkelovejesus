/* Tchat : boutons 📷 photo et 📹 caméra en HAUT (dans l'en-tête) + choix de la couleur du tchat (🎨), mémorisé sur l'appareil */
(function(){
  var KEY='nlj_chat_colors2';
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
  var DEF={navy:'#0f2a4a',soft:'#1d4a7e',them:'#ffffff',cream:'#ffffff'};
  function load(){var c={};try{c=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(e){}var o={};for(var k in DEF)o[k]=/^#[0-9a-f]{6}$/i.test(c[k]||'')?c[k]:DEF[k];return o;}
  function save(c){try{localStorage.setItem(KEY,JSON.stringify(c));}catch(e){}}
  function dark(h){var r=parseInt(h.slice(1,3),16),g=parseInt(h.slice(3,5),16),b=parseInt(h.slice(5,7),16);function d(v){return ('0'+Math.round(v*.72).toString(16)).slice(-2);}return '#'+d(r)+d(g)+d(b);}
  function apply(c){
    var m=box();if(!m)return;
    m.style.setProperty('--nl-navy',c.navy);m.style.setProperty('--chat',c.navy);m.style.setProperty('--chat-dark',c.navy);
    m.style.setProperty('--nl-gold-soft',c.soft);m.style.setProperty('--nl-gold',dark(c.soft));
    var lum=(0.299*parseInt(c.soft.slice(1,3),16)+0.587*parseInt(c.soft.slice(3,5),16)+0.114*parseInt(c.soft.slice(5,7),16))/255,lt=lum<0.6;
    m.style.setProperty('--nlj-me-text',lt?'#ffffff':'#1f1608');m.style.setProperty('--nlj-me-sub',lt?'rgba(255,255,255,.8)':'rgba(15,42,74,.6)');
    m.style.setProperty('--nlj-them',c.them);m.style.setProperty('--nl-cream',c.cream);
    var pn=$('chatPanel');if(pn)pn.style.setProperty('background','rgba('+parseInt(c.navy.slice(1,3),16)+','+parseInt(c.navy.slice(3,5),16)+','+parseInt(c.navy.slice(5,7),16)+',.55)','important');
    var ins=document.querySelectorAll('#chatPal input[data-k]');for(var i=0;i<ins.length;i++)ins[i].value=c[ins[i].getAttribute('data-k')];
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
    var row=document.createElement('div');row.className='pal-row';
    THEMES.forEach(function(t){var b=document.createElement('button');b.type='button';b.setAttribute('data-t',t.id);b.title=t.n;b.setAttribute('aria-label',t.n);b.style.background='linear-gradient(135deg,'+t.navy+' 50%,'+t.soft+' 50%)';row.appendChild(b);});
    pal.appendChild(row);
    [['navy','En-tête'],['soft','Mes bulles'],['them','Bulles reçues'],['cream','Fond']].forEach(function(q){
      var l=document.createElement('label');l.className='pal-pick';var sp=document.createElement('span');sp.textContent=q[1];
      var i=document.createElement('input');i.type='color';i.setAttribute('data-k',q[0]);i.setAttribute('aria-label',q[1]);l.appendChild(sp);l.appendChild(i);pal.appendChild(l);
      i.addEventListener('input',function(){var c=load();c[q[0]]=i.value;save(c);apply(c);});
    });
    var rs=document.createElement('button');rs.type='button';rs.className='pal-reset';rs.textContent='Remettre les couleurs d\u2019origine';pal.appendChild(rs);
    rs.addEventListener('click',function(){save(DEF);apply(load());});
    hd.appendChild(pal);
    th.addEventListener('click',function(e){e.stopPropagation();pal.hidden=!pal.hidden;});
    pal.addEventListener('click',function(e){e.stopPropagation();var b=e.target.closest('button[data-t]');if(!b)return;var t=THEMES.filter(function(x){return x.id===b.getAttribute('data-t');})[0];if(!t)return;var c=load();c.navy=t.navy;c.soft=t.soft;save(c);apply(c);});
    document.addEventListener('click',function(){pal.hidden=true;});
    apply(load());
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
