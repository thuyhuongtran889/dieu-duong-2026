/* Hoạt động tương tác cho bài giảng: sắp xếp thứ tự (kéo-thả), ghép cặp, phân loại (kéo-thả), thẻ ghi nhớ,
   hình minh họa phóng to và video bấm-để-phát. Dùng chung cho bài giảng gốc (dao-tao/index.html) và
   bài giảng Thư viện cập nhật (cap-nhat/lesson.js). Dữ liệu: dao-tao/activities.js (window.LESSON_EXTRA).
   Kéo-thả dùng Pointer Events nên chạy được cả chuột và màn hình cảm ứng; luôn có cách bấm thay thế. */
(function(){
var W={};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function shuffle(a,avoid){var b=a.slice(),i,j,t,n=0;do{for(i=b.length-1;i>0;i--){j=Math.floor(Math.random()*(i+1));t=b[i];b[i]=b[j];b[j]=t}n++}while(avoid&&n<20&&b.every(function(x,k){return x===a[k]}));return b}
function el(h){var d=document.createElement('div');d.innerHTML=h.trim();return d.firstChild}
var STORE='lesson-activities';
function saveDone(key,ok){try{var s=JSON.parse(localStorage.getItem(STORE)||'{}');s[key]=ok?1:0;localStorage.setItem(STORE,JSON.stringify(s))}catch(e){}}
function wasDone(key){try{return JSON.parse(localStorage.getItem(STORE)||'{}')[key]===1}catch(e){return false}}
W.doneCount=function(prefix){try{var s=JSON.parse(localStorage.getItem(STORE)||'{}');return Object.keys(s).filter(function(k){return k.indexOf(prefix+'|')===0&&s[k]===1}).length}catch(e){return 0}};

/* ---------- kéo-thả chung (pointer) ---------- */
function dragify(item,opts){
  var handle=opts.handle?item.querySelector(opts.handle):item;
  handle.addEventListener('pointerdown',function(ev){
    if(ev.button!==0&&ev.pointerType==='mouse')return;
    if(item.classList.contains('locked'))return;
    ev.preventDefault();
    var r=item.getBoundingClientRect(),dx=ev.clientX-r.left,dy=ev.clientY-r.top,moved=false;
    var ghost=item.cloneNode(true);ghost.classList.add('w-ghost');ghost.style.width=r.width+'px';ghost.style.left=r.left+'px';ghost.style.top=r.top+'px';
    function move(e){
      if(!moved){if(Math.abs(e.clientX-ev.clientX)+Math.abs(e.clientY-ev.clientY)<6)return;moved=true;document.body.appendChild(ghost);item.classList.add('w-dragging')}
      ghost.style.left=(e.clientX-dx)+'px';ghost.style.top=(e.clientY-dy)+'px';
      var under=document.elementFromPoint(e.clientX,e.clientY);opts.over&&opts.over(under,e);
      if(e.clientY<60)window.scrollBy(0,-12);else if(e.clientY>innerHeight-60)window.scrollBy(0,12);
    }
    function up(e){
      document.removeEventListener('pointermove',move);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up);
      if(moved){ghost.remove();item.classList.remove('w-dragging');var under=document.elementFromPoint(e.clientX,e.clientY);opts.drop&&opts.drop(under,e)}
      else opts.tap&&opts.tap();
    }
    document.addEventListener('pointermove',move);document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);
  });
}

/* ---------- 1. Sắp xếp thứ tự ---------- */
function order(box,a,key){
  box.innerHTML='<p class="w-hint">Kéo biểu tượng ⠿ hoặc dùng nút ▲▼ để sắp xếp đúng thứ tự, rồi bấm <b>Kiểm tra</b>.</p><ol class="w-order"></ol><div class="w-bar"><button type="button" class="w-check">Kiểm tra</button><button type="button" class="alt w-reset">Trộn lại</button><button type="button" class="alt w-show">Xem đáp án</button><span class="w-msg" aria-live="polite"></span></div>';
  var list=box.querySelector('.w-order'),msg=box.querySelector('.w-msg');
  function fill(arr){list.innerHTML=arr.map(function(t){return '<li class="w-oi" data-v="'+esc(t)+'"><span class="w-handle" aria-hidden="true">⠿</span><span class="w-t">'+esc(t)+'</span><span class="w-ud"><button type="button" class="w-up" aria-label="Lên">▲</button><button type="button" class="w-dn" aria-label="Xuống">▼</button></span></li>'}).join('');
    list.querySelectorAll('.w-oi').forEach(function(li){
      li.querySelector('.w-up').onclick=function(){var p=li.previousElementSibling;if(p)list.insertBefore(li,p);clear()};
      li.querySelector('.w-dn').onclick=function(){var n=li.nextElementSibling;if(n)list.insertBefore(n,li);clear()};
      dragify(li,{handle:'.w-handle',over:function(u,e){var t=u&&u.closest&&u.closest('.w-oi');if(t&&t!==li&&t.parentNode===list){var r=t.getBoundingClientRect();list.insertBefore(li,(e.clientY>r.top+r.height/2)?t.nextSibling:t);clear()}}});
    })}
  function clear(){list.querySelectorAll('.w-oi').forEach(function(x){x.classList.remove('ok','bad')});msg.textContent=''}
  fill(shuffle(a.items,true));
  box.querySelector('.w-check').onclick=function(){var lis=[].slice.call(list.children),n=0;lis.forEach(function(li,i){var ok=li.dataset.v===a.items[i];li.classList.toggle('ok',ok);li.classList.toggle('bad',!ok);if(ok)n++});
    var all=n===a.items.length;msg.innerHTML=all?'<b class="ok-txt">✓ Chính xác! '+esc(a.done||'')+'</b>':'<b class="bad-txt">Đúng '+n+'/'+a.items.length+' vị trí</b> – sửa các mục đỏ rồi kiểm tra lại.';saveDone(key,all);W.onChange&&W.onChange()};
  box.querySelector('.w-reset').onclick=function(){fill(shuffle(a.items,true));msg.textContent=''};
  box.querySelector('.w-show').onclick=function(){fill(a.items);list.querySelectorAll('.w-oi').forEach(function(x){x.classList.add('ok')});msg.textContent='Đáp án đúng được hiển thị.'};
}

/* ---------- 2. Ghép cặp ---------- */
function match(box,a,key){
  var L=a.pairs.map(function(p,i){return{i:i,t:p[0]}}),R=shuffle(a.pairs.map(function(p,i){return{i:i,t:p[1]}}),true),sel=null,done=0;
  box.innerHTML='<p class="w-hint">Bấm một ô bên trái, sau đó bấm ô phù hợp bên phải.</p><div class="w-match"><div class="w-col">'+L.map(function(x){return '<button type="button" class="w-m w-l" data-i="'+x.i+'">'+esc(x.t)+'</button>'}).join('')+'</div><div class="w-col">'+R.map(function(x){return '<button type="button" class="w-m w-r" data-i="'+x.i+'">'+esc(x.t)+'</button>'}).join('')+'</div></div><div class="w-bar"><button type="button" class="alt w-reset">Làm lại</button><span class="w-msg" aria-live="polite"></span></div>';
  var msg=box.querySelector('.w-msg'),tries=0;
  box.querySelectorAll('.w-l').forEach(function(b){b.onclick=function(){if(b.classList.contains('locked'))return;box.querySelectorAll('.w-l').forEach(function(x){x.classList.remove('sel')});b.classList.add('sel');sel=b}});
  box.querySelectorAll('.w-r').forEach(function(b){b.onclick=function(){if(b.classList.contains('locked'))return;if(!sel){msg.textContent='Chọn một ô bên trái trước.';return}tries++;
    if(sel.dataset.i===b.dataset.i){var c='p'+(done%6);[sel,b].forEach(function(x){x.classList.remove('sel');x.classList.add('locked',c);x.setAttribute('aria-disabled','true')});sel=null;done++;
      msg.innerHTML=done===a.pairs.length?'<b class="ok-txt">✓ Hoàn thành! '+done+' cặp, '+tries+' lượt chọn.</b>':'Đúng '+done+'/'+a.pairs.length+' cặp.';if(done===a.pairs.length){saveDone(key,1);W.onChange&&W.onChange()}}
    else{b.classList.add('bad');setTimeout(function(){b.classList.remove('bad')},600);msg.innerHTML='<span class="bad-txt">Chưa đúng, thử lại.</span>'}}});
  box.querySelector('.w-reset').onclick=function(){match(box,a,key)};
}

/* ---------- 3. Phân loại vào nhóm ---------- */
function sort(box,a,key){
  var items=[];a.groups.forEach(function(g,gi){g[1].forEach(function(t){items.push({t:t,g:gi})})});items=shuffle(items);var picked=null;
  box.innerHTML='<p class="w-hint">Kéo từng thẻ vào đúng nhóm (hoặc bấm thẻ rồi bấm nhóm), rồi bấm <b>Kiểm tra</b>.</p><div class="w-pool" aria-label="Thẻ cần phân loại">'+items.map(function(x,k){return '<span class="w-chip" tabindex="0" role="button" data-g="'+x.g+'" data-k="'+k+'">'+esc(x.t)+'</span>'}).join('')+'</div><div class="w-bins">'+a.groups.map(function(g,gi){return '<div class="w-bin" data-g="'+gi+'"><b>'+esc(g[0])+'</b><div class="w-drop"></div></div>'}).join('')+'</div><div class="w-bar"><button type="button" class="w-check">Kiểm tra</button><button type="button" class="alt w-reset">Làm lại</button><span class="w-msg" aria-live="polite"></span></div>';
  var pool=box.querySelector('.w-pool'),msg=box.querySelector('.w-msg');
  function place(chip,bin){if(!bin)return;bin.querySelector('.w-drop').appendChild(chip);chip.classList.remove('picked','ok','bad');picked=null;box.querySelectorAll('.w-bin').forEach(function(b){b.classList.remove('hot')});msg.textContent=''}
  box.querySelectorAll('.w-chip').forEach(function(c){
    dragify(c,{over:function(u){box.querySelectorAll('.w-bin').forEach(function(b){b.classList.toggle('hot',!!(u&&u.closest&&u.closest('.w-bin')===b))})},
      drop:function(u){var b=u&&u.closest&&u.closest('.w-bin');if(b&&box.contains(b))place(c,b);else if(u&&u.closest&&u.closest('.w-pool')===pool){pool.appendChild(c)}box.querySelectorAll('.w-bin').forEach(function(b){b.classList.remove('hot')})},
      tap:function(){box.querySelectorAll('.w-chip').forEach(function(x){if(x!==c)x.classList.remove('picked')});c.classList.toggle('picked');picked=c.classList.contains('picked')?c:null}});
    c.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();c.classList.toggle('picked');picked=c.classList.contains('picked')?c:null}};
  });
  box.querySelectorAll('.w-bin').forEach(function(b){b.addEventListener('click',function(e){if(picked&&!e.target.closest('.w-chip'))place(picked,b)})});
  box.querySelector('.w-check').onclick=function(){var left=pool.querySelectorAll('.w-chip').length;if(left){msg.textContent='Còn '+left+' thẻ chưa phân loại.';return}
    var n=0,t=0;box.querySelectorAll('.w-bin').forEach(function(b){b.querySelectorAll('.w-chip').forEach(function(c){t++;var ok=c.dataset.g===b.dataset.g;c.classList.toggle('ok',ok);c.classList.toggle('bad',!ok);if(ok)n++})});
    var all=n===t;msg.innerHTML=all?'<b class="ok-txt">✓ Phân loại đúng tất cả '+t+' thẻ!</b>':'<b class="bad-txt">Đúng '+n+'/'+t+'</b> – kéo các thẻ đỏ sang nhóm khác.';saveDone(key,all);W.onChange&&W.onChange()};
  box.querySelector('.w-reset').onclick=function(){sort(box,a,key)};
}

/* ---------- 4. Bộ thẻ ghi nhớ ---------- */
function flash(box,a,key){
  var cards=a.cards.slice(),i=0,known={};
  box.innerHTML='<div class="w-deck"><button type="button" class="w-card" aria-live="polite"><span class="w-front"></span><span class="w-back"></span><span class="w-tip">Bấm để lật thẻ</span></button></div><div class="w-bar"><button type="button" class="alt w-prev" aria-label="Thẻ trước">◀</button><span class="w-pos"></span><button type="button" class="alt w-next" aria-label="Thẻ sau">▶</button><button type="button" class="w-know">✓ Đã nhớ</button><button type="button" class="alt w-shuf">Trộn thẻ</button><span class="w-msg" aria-live="polite"></span></div>';
  var card=box.querySelector('.w-card'),msg=box.querySelector('.w-msg');
  function show(){card.classList.remove('flip');card.querySelector('.w-front').textContent=cards[i][0];card.querySelector('.w-back').textContent=cards[i][1];box.querySelector('.w-pos').textContent=(i+1)+'/'+cards.length;card.classList.toggle('known',!!known[cards[i][0]]);var k=Object.keys(known).length;msg.innerHTML='Đã nhớ <b>'+k+'/'+cards.length+'</b>'+(k===cards.length?' <b class="ok-txt">✓ Hoàn thành!</b>':'')}
  card.onclick=function(){card.classList.toggle('flip')};
  box.querySelector('.w-prev').onclick=function(){i=(i-1+cards.length)%cards.length;show()};
  box.querySelector('.w-next').onclick=function(){i=(i+1)%cards.length;show()};
  box.querySelector('.w-know').onclick=function(){known[cards[i][0]]=1;if(Object.keys(known).length===cards.length){saveDone(key,1);W.onChange&&W.onChange()}i=(i+1)%cards.length;show()};
  box.querySelector('.w-shuf').onclick=function(){cards=shuffle(cards);i=0;show()};
  show();
}

var KIND={order:['Sắp xếp thứ tự','↕'],match:['Ghép cặp','⇄'],sort:['Phân loại','▦'],flash:['Thẻ ghi nhớ','🂠']};
var FN={order:order,match:match,sort:sort,flash:flash};
/* Hiển thị danh sách hoạt động; prefix dùng để lưu tiến độ (ví dụ mã chuyên đề) */
W.render=function(target,acts,prefix){if(!target||!acts||!acts.length)return;
  target.innerHTML=acts.map(function(a,k){var key=prefix+'|'+k;return '<div class="w-act'+(wasDone(key)?' w-was':'')+'"><div class="w-head"><span class="w-kind">'+KIND[a.t][1]+' '+KIND[a.t][0]+'</span><h3>'+esc(a.title)+'</h3>'+(wasDone(key)?'<span class="w-badge">✓ Đã hoàn thành</span>':'')+'</div><div class="w-body"></div></div>'}).join('');
  [].slice.call(target.querySelectorAll('.w-act')).forEach(function(d,k){FN[acts[k].t](d.querySelector('.w-body'),acts[k],prefix+'|'+k)});
};
/* Hình minh họa: bấm để phóng to */
W.figure=function(src,cap){return '<figure class="w-fig"><button type="button" class="w-zoom" data-src="'+esc(src)+'" data-cap="'+esc(cap)+'" aria-label="Phóng to hình: '+esc(cap)+'"><img src="'+esc(src)+'" alt="'+esc(cap)+'" loading="lazy" onerror="this.closest(\'figure\').remove()"><span class="w-zi" aria-hidden="true">⤢</span></button><figcaption>'+esc(cap)+'</figcaption></figure>'};
W.bindZoom=function(scope){var dlg=document.getElementById('wLightbox');if(!dlg){dlg=el('<dialog id="wLightbox" class="w-lb"><form method="dialog"><button class="w-lbx" aria-label="Đóng">✕</button></form><img alt=""><p></p></dialog>');document.body.appendChild(dlg);dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()})}
  (scope||document).querySelectorAll('.w-zoom:not([data-b])').forEach(function(b){b.setAttribute('data-b','1');b.onclick=function(){dlg.querySelector('img').src=b.dataset.src;dlg.querySelector('img').alt=b.dataset.cap;dlg.querySelector('p').textContent=b.dataset.cap;if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','')}})};
/* Video: thẻ bấm-để-phát (không tải YouTube cho tới khi bấm) */
W.video=function(v){v={id:v.id,title:v.title||v.t,by:v.by||v.ch||'',note:v.note||(v.en?'Tiếng Anh':'')};return '<figure class="ls-video"><button type="button" class="ls-play" data-id="'+esc(v.id)+'" aria-label="Phát video: '+esc(v.title)+'"><img src="https://i.ytimg.com/vi/'+esc(v.id)+'/hqdefault.jpg" alt="" loading="lazy" onerror="this.style.visibility=\'hidden\'"><span class="ls-play-ico" aria-hidden="true">▶</span></button><figcaption><b>'+esc(v.title)+'</b><span>'+esc(v.by)+(v.note?' · '+esc(v.note):'')+'</span><a href="https://www.youtube.com/watch?v='+esc(v.id)+'" target="_blank" rel="noopener">Mở trên YouTube ↗</a></figcaption></figure>'};
W.bindPlay=function(scope){(scope||document).querySelectorAll('.ls-play:not([data-b])').forEach(function(b){b.setAttribute('data-b','1');b.addEventListener('click',function(){var f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(b.dataset.id)+'?autoplay=1&rel=0&cc_load_policy=1';f.title=b.getAttribute('aria-label');f.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';f.allowFullscreen=true;f.className='ls-frame';b.replaceWith(f)})})};
window.LessonWidgets=W;
})();
