/* メインメニュー：ご利用案内・イベント・読みもの の開閉 */
(function(){
  var nav = document.getElementById('mainNav');
  var toggle = document.getElementById('menuToggle');
  if (!nav) return;
  var groups = nav.querySelectorAll('.nav-group');
  function closeAll(except){
    groups.forEach(function(g){
      if (g === except) return;
      g.classList.remove('open');
      g.querySelector('.nav-head').setAttribute('aria-expanded', 'false');
    });
  }
  groups.forEach(function(g){
    var head = g.querySelector('.nav-head');
    head.addEventListener('click', function(){
      var open = !g.classList.contains('open');
      closeAll(g);
      g.classList.toggle('open', open);
      head.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  document.addEventListener('click', function(e){ if (!e.target.closest('.nav-group')) closeAll(); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') closeAll(); });
  // 同じページ内のリンク（アクセスなど）を押したら、スマホのメニューを閉じる
  nav.addEventListener('click', function(e){
    if (!e.target.closest('a')) return;
    closeAll();
    nav.classList.remove('open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  });
})();
