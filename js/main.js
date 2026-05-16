// Scroll Restoration
(function () {
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  window.addEventListener('load', function () {
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  });
})();


// Navbar Scroll Effect
(function () {
  var navbar = document.querySelector('.navbar-main');
  if (!navbar) return;

  function onScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();


// Active Nav Link Highlight
(function () {
  var links = document.querySelectorAll('.navbar-nav .nav-link');
  var pathParts = window.location.pathname.split('/');
  var current = pathParts[pathParts.length - 1] || 'index.html';

  for (var i = 0; i < links.length; i++) {
    var href = (links[i].getAttribute('href') || '').split('/');
    var linkPage = href[href.length - 1];
    if (linkPage === current) {
      links[i].classList.add('active');
    }
  }
})();


// Fade-in on Scroll (Intersection Observer)
(function () {
  var els = document.querySelectorAll('.fade-up, .fade-in');
  if (!els.length) return;

  var io = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].isIntersecting) {
        entries[i].target.classList.add('visible');
        io.unobserve(entries[i].target);
      }
    }
  }, { threshold: 0.12 });

  for (var i = 0; i < els.length; i++) {
    io.observe(els[i]);
  }
})();


// Animated Stat Counters
(function () {
  var counters = document.querySelectorAll('.stat-num[data-target]');
  if (!counters.length) return;

  var io = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      if (!entries[i].isIntersecting) continue;

      var el = entries[i].target;
      var target = Number(el.dataset.target);
      var suffix = el.dataset.suffix || '';
      var current = 0;
      var step = Math.ceil(target / 60);

      function tick(element, tgt, suf, cur, stp) {
        cur = Math.min(cur + stp, tgt);
        element.textContent = cur + suf;
        if (cur < tgt) {
          requestAnimationFrame(function () {
            tick(element, tgt, suf, cur, stp);
          });
        }
      }

      tick(el, target, suffix, current, step);
      io.unobserve(el);
    }
  }, { threshold: 0.5 });

  for (var i = 0; i < counters.length; i++) {
    io.observe(counters[i]);
  }
})();


// Filterable Cards
(function () {
  var filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
  var cards = document.querySelectorAll('.filterable-card');
  if (!filterBtns.length) return;

  function applyFilter(filter) {
    var target = filter || 'all';

    for (var i = 0; i < filterBtns.length; i++) {
      if (filterBtns[i].dataset.filter === target) {
        filterBtns[i].classList.add('active');
      } else {
        filterBtns[i].classList.remove('active');
      }
    }

    for (var j = 0; j < cards.length; j++) {
      var match = target === 'all' || cards[j].dataset.category === target;
      cards[j].style.display = match ? '' : 'none';
    }
  }

  for (var i = 0; i < filterBtns.length; i++) {
    (function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.dataset.filter);
      });
    })(filterBtns[i]);
  }

  // Support deep-link filtering via URL query or hash
  var params = new URLSearchParams(window.location.search);
  var hashVal = window.location.hash ? window.location.hash.replace('#', '') : '';
  var initial = (params.get('filter') || hashVal || '').toLowerCase();

  if (initial) {
    for (var k = 0; k < filterBtns.length; k++) {
      if (filterBtns[k].dataset.filter === initial) {
        applyFilter(initial);
        break;
      }
    }
  }
})();


// Footer Province Links
(function () {
  var isNestedPage = /\/(destinations|products|festivals)\//.test(window.location.pathname);
  var base = isNestedPage ? '../' : '';

  var provinceMap = {
    'palawan':      base + 'destinations.html?filter=palawan',
    'romblon':      base + 'destinations.html?filter=romblon',
    'marinduque':   base + 'destinations.html?filter=marinduque',
    'occ. mindoro': base + 'destinations.html?filter=mindoro',
    'or. mindoro':  base + 'destinations.html?filter=mindoro',
    'mindoro':      base + 'destinations.html?filter=mindoro'
  };

  var headings = document.querySelectorAll('.footer-heading');

  for (var i = 0; i < headings.length; i++) {
    var headingText = (headings[i].textContent || '').trim().toLowerCase();
    if (headingText !== 'provinces') continue;

    var ul = headings[i].nextElementSibling;
    if (!ul || ul.tagName.toLowerCase() !== 'ul') continue;

    var links = ul.querySelectorAll('a');
    for (var j = 0; j < links.length; j++) {
      var label = (links[j].textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
      if (provinceMap[label]) {
        links[j].setAttribute('href', provinceMap[label]);
      }
    }
  }
})();


// Back to Top Button
(function () {
  var btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', function () {
    if (window.scrollY > 400) {
      btn.style.opacity = '1';
      btn.style.pointerEvents = 'auto';
    } else {
      btn.style.opacity = '0';
      btn.style.pointerEvents = 'none';
    }
  }, { passive: true });

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();


// Gallery Lightbox
(function () {
  var thumbs = document.querySelectorAll('.gallery-thumb');
  if (!thumbs.length) return;

  var overlay = document.createElement('div');
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.92);z-index:9999;display:none;align-items:center;justify-content:center;cursor:zoom-out;';

  var img = document.createElement('img');
  img.style.cssText = 'max-width:90vw;max-height:90vh;border-radius:12px;box-shadow:0 20px 80px rgba(0,0,0,.6);';

  overlay.appendChild(img);
  document.body.appendChild(overlay);

  for (var i = 0; i < thumbs.length; i++) {
    (function (thumb) {
      thumb.addEventListener('click', function () {
        var thumbImg = thumb.querySelector('img');
        if (thumbImg) {
          img.src = thumbImg.src;
          overlay.style.display = 'flex';
        }
      });
    })(thumbs[i]);
  }

  overlay.addEventListener('click', function () {
    overlay.style.display = 'none';
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      overlay.style.display = 'none';
    }
  });
})();


// Contact Form Validation
(function () {
  var form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var fields = form.querySelectorAll('[required]');
    var valid = true;

    for (var i = 0; i < fields.length; i++) {
      if (!fields[i].value.trim()) {
        fields[i].style.borderColor = '#e74c3c';
        valid = false;
      } else {
        fields[i].style.borderColor = '';
      }
    }

    if (valid) {
      var btn = form.querySelector('[type="submit"]');
      btn.textContent = '✓ Message Sent!';
      btn.style.background = '#27ae60';

      setTimeout(function () {
        btn.textContent = 'Send Message';
        btn.style.background = '';
        form.reset();
      }, 3000);
    }
  });
})();


// Smooth Scroll for Anchor Links
(function () {
  var anchors = document.querySelectorAll('a[href^="#"]');

  for (var i = 0; i < anchors.length; i++) {
    anchors[i].addEventListener('click', function (e) {
      var id = this.getAttribute('href').slice(1);
      var target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }
})();


// Hero Parallax Effect
(function () {
  var heroBg = document.querySelector('.hero-bg');
  if (!heroBg) return;

  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    heroBg.style.transform = 'translateY(' + (y * 0.3) + 'px)';
  }, { passive: true });
})();