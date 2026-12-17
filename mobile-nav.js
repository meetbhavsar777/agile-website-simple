// Mobile menu: full-height panel, tap a section to open its list, page does not scroll behind it.
(function () {
  'use strict';
  var nav = document.getElementById('mainNav');
  var toggle = document.getElementById('menuToggle');
  var header = document.getElementById('siteHeader');
  if (!nav || !toggle) return;
  var mq = window.matchMedia('(max-width: 980px)');
  var root = document.documentElement;

  // "All partners"-style first link when a section's own page is not in its list (phones only)
  [].forEach.call(nav.querySelectorAll('.nav-item'), function (item) {
    var top = item.querySelector('.nav-link'), dd = item.querySelector('.dropdown');
    if (!top || !dd) return;
    var href = top.getAttribute('href');
    var listed = [].some.call(dd.querySelectorAll('a'), function (a) { return a.getAttribute('href') === href; });
    if (!listed) {
      var a = document.createElement('a');
      a.href = href; a.className = 'mnav-only';
      a.textContent = 'All ' + (top.getAttribute('data-k') || top.textContent.trim()).toLowerCase();
      dd.insertBefore(a, dd.firstChild);
    }
    top.setAttribute('aria-expanded', 'false');
  });

  // quote button and email at the bottom of the panel
  var q = document.querySelector('.header-actions .btn');
  var foot = document.createElement('div');
  foot.className = 'mnav-foot';
  foot.innerHTML =
    '<a class="mnav-cta" href="' + (q ? q.getAttribute('href') : 'about.html#contact') + '">Request a quote' +
    (document.getElementById('ic-arrow') ? ' <svg aria-hidden="true"><use href="#ic-arrow"/></svg>' : ' &rarr;') + '</a>' +
    '<div class="mnav-mail"><a href="mailto:sales@agilescitech.in">sales@agilescitech.in</a><a href="mailto:info@agilescitech.in">info@agilescitech.in</a></div>';
  nav.appendChild(foot);

  function closeSubs() {
    [].forEach.call(nav.querySelectorAll('.nav-item.sub-open'), function (it) {
      it.classList.remove('sub-open');
      it.querySelector('.nav-link').setAttribute('aria-expanded', 'false');
    });
  }
  function close() {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  }
  function sync() {
    var open = nav.classList.contains('open') && mq.matches;
    if (open && header) root.style.setProperty('--mnav-h', header.getBoundingClientRect().height + 'px');
    if (open) foot.querySelector('.mnav-cta').hidden = !!(q && q.offsetParent !== null);
    root.classList.toggle('mnav-lock', open);
    if (header) header.classList.toggle('mnav-on', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (!open) closeSubs();
  }
  new MutationObserver(sync).observe(nav, { attributes: true, attributeFilter: ['class'] });

  // tap a section name: open or close its list
  [].forEach.call(nav.querySelectorAll('.nav-item > .nav-link'), function (a) {
    a.addEventListener('click', function (e) {
      if (!mq.matches) return;
      e.preventDefault();
      e.stopPropagation();
      var item = a.parentElement, willOpen = !item.classList.contains('sub-open');
      closeSubs();
      if (willOpen) { item.classList.add('sub-open'); a.setAttribute('aria-expanded', 'true'); }
      a.blur();
    });
  });

  // any other link closes the menu (needed for #links on the same page)
  nav.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (a && mq.matches && !a.matches('.nav-item > .nav-link')) close();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { close(); toggle.focus(); }
  });
  mq.addEventListener ? mq.addEventListener('change', function () { if (!mq.matches) close(); sync(); }) : 0;
})();
