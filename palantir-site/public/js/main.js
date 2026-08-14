// ============ 移动端汉堡菜单 ============
(function () {
  var hamburger = document.getElementById('hamburger');
  var mobileNav = document.getElementById('mobileNav');
  var backdrop = document.getElementById('backdrop');
  var closeBtn = document.getElementById('closeNav');
  var body = document.body;

  function openMenu() {
    if (!mobileNav) return;
    mobileNav.classList.add('open');
    if (backdrop) { backdrop.hidden = false; requestAnimationFrame(function(){ backdrop.classList.add('show'); }); }
    if (hamburger) hamburger.setAttribute('aria-expanded', 'true');
    body.classList.add('menu-open');
  }
  function closeMenu() {
    if (!mobileNav) return;
    mobileNav.classList.remove('open');
    if (backdrop) { backdrop.classList.remove('show'); setTimeout(function(){ backdrop.hidden = true; }, 250); }
    if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
    body.classList.remove('menu-open');
  }

  if (hamburger) hamburger.addEventListener('click', function () {
    if (mobileNav.classList.contains('open')) closeMenu(); else openMenu();
  });
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  if (backdrop) backdrop.addEventListener('click', closeMenu);

  // ESC 关闭
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  // 点击抽屉内链接后关闭
  if (mobileNav) {
    mobileNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { closeMenu(); });
    });
  }

  // 移动端二级菜单展开
  document.querySelectorAll('.mobile-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.mobile-item');
      if (item) item.classList.toggle('open');
    });
  });
})();

// 图片加载失败占位
document.querySelectorAll('img').forEach(function (img) {
  img.addEventListener('error', function () {
    var ph = document.createElement('div');
    ph.className = 'shot-placeholder';
    ph.textContent = img.getAttribute('alt') || '图片加载失败';
    if (img.parentNode) img.parentNode.replaceChild(ph, img);
  });
});
