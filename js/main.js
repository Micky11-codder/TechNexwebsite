document.addEventListener('DOMContentLoaded', function () {

  'use strict';

  var q = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var qa = function (sel, ctx) { return (ctx || document).querySelectorAll(sel); };

  var hamburger = q('.hamburger');
  var mobileMenu = q('.mobile-menu');
  var closeBtn = q('.mobile-menu-close');

  function closeMobileMenu() {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
    document.body.classList.remove('menu-open');
  }

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      this.classList.toggle('active');
      mobileMenu.classList.toggle('open');
      document.body.classList.toggle('menu-open');
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeMobileMenu);
    }

    mobileMenu.querySelectorAll('a:not(.btn)').forEach(function (link) {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  var navbar = q('.navbar');

  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  function initScrollReveal() {
    var revealElements = qa(
      '.animate-fade-up, .animate-fade-down, .animate-fade-left, ' +
      '.animate-fade-right, .animate-scale-in, ' +
      '.reveal-children, ' +
      '.stats-card-entrance, .cta-entrance'
    );

    if (revealElements.length === 0) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -60px 0px'
    });

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  initScrollReveal();

  function initHeroEntrance() {
    var heroContent = q('.hero-content');
    var mockup = q('.hero-mockup');

    if (heroContent) {
      heroContent.classList.add('hero-entrance');
    }

    if (mockup) {
      mockup.classList.add('mockup-entrance');
    }
  }

  initHeroEntrance();

  function initCounters() {
    var counters = qa('[data-count-to]');
    if (counters.length === 0) return;

    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var target = parseFloat(el.getAttribute('data-count-to'));
          var suffix = el.getAttribute('data-count-suffix') || '';
          var duration = parseInt(el.getAttribute('data-count-duration'), 10) || 1500;
          var decimals = parseInt(el.getAttribute('data-count-decimals'), 10) || 0;
          var startTime = null;
          var started = false;

          function animate(timestamp) {
            if (!startTime) startTime = timestamp;
            var progress = Math.min((timestamp - startTime) / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 3);
            var current = (eased * target).toFixed(decimals);

            el.textContent = current + suffix;

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              el.textContent = target.toFixed(decimals) + suffix;
            }
          }

          if (!started) {
            started = true;
            requestAnimationFrame(animate);
          }

          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function (el) {
      counterObserver.observe(el);
    });
  }

  initCounters();

  function initSmoothScroll() {
    qa('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var href = this.getAttribute('href');
        if (href === '#') return;
        var target = q(href);
        if (target) {
          e.preventDefault();
          var offset = 80;
          var targetPos = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({
            top: targetPos,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  initSmoothScroll();

  function initButtonEffects() {
    qa('.btn-primary').forEach(function (btn) {
      btn.classList.add('btn-shine');
    });
  }

  initButtonEffects();

  function initTrustMarquee() {
    var trustBar = q('.trust-bar');
    if (!trustBar) return;

    var logosContainer = q('.trust-logos', trustBar);
    if (!logosContainer) return;
    if (window.innerWidth < 1024) return;

    var logos = qa('.trust-logo', logosContainer);
    if (logos.length < 4) return;
    logos.forEach(function (logo) {
      var clone = logo.cloneNode(true);
      logosContainer.appendChild(clone);
    });

    trustBar.classList.add('trust-marquee');
    logosContainer.classList.add('trust-marquee-track');
    logosContainer.style.display = 'flex';
  }

  initTrustMarquee();

  function initNavActive() {
    var currentPath = window.location.pathname.split('/').pop() || 'index.html';
    qa('.nav-links a').forEach(function (link) {
      var href = link.getAttribute('href');
      if (href === currentPath) {
        link.style.color = 'var(--brand-orange)';
      }
    });
  }

  initNavActive();

  function initScrollProgress() {
    var bar = q('#scrollProgress');
    if (!bar) return;

    var winHeight = window.innerHeight;
    var docHeight = document.documentElement.scrollHeight;

    function update() {
      var scrollTop = window.scrollY;
      var scrollable = docHeight - winHeight;
      if (scrollable <= 0) return;
      var progress = (scrollTop / scrollable) * 100;
      bar.style.width = progress + '%';
    }

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', function () {
      winHeight = window.innerHeight;
      docHeight = document.documentElement.scrollHeight;
      update();
    }, { passive: true });

    update();
  }

  initScrollProgress();

  function initBackToTop() {
    var btn = q('#backToTop');
    if (!btn) return;

    var threshold = 400;

    window.addEventListener('scroll', function () {
      if (window.scrollY > threshold) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    }, { passive: true });

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  initBackToTop();

  function initTiltCards() {
    var cards = qa('.service-card, .testimonial-card, .pricing-card, .portfolio-card, .blog-card');

    if (cards.length === 0 || window.innerWidth < 768) return;

    cards.forEach(function (card) {
      card.classList.add('tilt-card');

      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var centerX = rect.width / 2;
        var centerY = rect.height / 2;

        var rotateX = ((y - centerY) / centerY) * -6;
        var rotateY = ((x - centerX) / centerX) * 6;

        card.style.transform =
          'perspective(800px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) scale3d(1.02,1.02,1.02)';
      });

      card.addEventListener('mouseleave', function () {
        card.style.transform =
          'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
      });
    });
  }

  initTiltCards();

  function initParallaxHero() {
    var mockup = q('.hero-mockup');
    if (!mockup || window.innerWidth < 768) return;

    var ticking = false;

    window.addEventListener('scroll', function () {
      if (!ticking) {
        requestAnimationFrame(function () {
          var scrollY = window.scrollY;
          var hero = q('.hero');
          if (!hero) { ticking = false; return; }
          var heroRect = hero.getBoundingClientRect();
          var heroTop = heroRect.top + window.scrollY;
          var heroHeight = hero.offsetHeight;

          if (scrollY >= heroTop && scrollY <= heroTop + heroHeight) {
            var offset = (scrollY - heroTop) * 0.15;
            mockup.style.transform = 'translateY(' + offset + 'px)';
          } else if (scrollY < heroTop) {
            mockup.style.transform = 'translateY(0)';
          }

          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  initParallaxHero();

  function initCtaGradient() {
    var cta = q('.cta-banner');
    if (cta) {
      cta.classList.add('cta-gradient');
    }
  }

  initCtaGradient();

  qa('.faq-question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var answer = this.nextElementSibling;
      var isOpen = answer.classList.contains('open');

      qa('.faq-answer').forEach(function (a) { a.classList.remove('open'); });
      qa('.faq-question').forEach(function (q) { q.classList.remove('open'); });

      if (!isOpen) {
        answer.classList.add('open');
        this.classList.add('open');
      }
    });
  });

  qa('.filter-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      qa('.filter-btn').forEach(function (b) { b.classList.remove('active'); });
      this.classList.add('active');
    });
  });

  qa('form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
    });
  });

  qa('.btn').forEach(function (btn) {
    btn.classList.add('btn-ripple');
    btn.addEventListener('click', function (e) {
      var rect = btn.getBoundingClientRect();
      var size = Math.max(rect.width, rect.height);
      var x = e.clientX - rect.left - size / 2;
      var y = e.clientY - rect.top - size / 2;
      var ripple = document.createElement('span');
      ripple.className = 'ripple-effect';
      ripple.style.width = size + 'px';
      ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      btn.appendChild(ripple);
      setTimeout(function () { ripple.remove(); }, 600);
    });
  });

  (function initImageReveal() {
    var wrappers = qa('.img-reveal-wrap');
    if (wrappers.length === 0) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
    wrappers.forEach(function (w) { observer.observe(w); });
  })();

  (function initParallaxSections() {
    var els = qa('.parallax-element');
    if (els.length === 0 || window.innerWidth < 768) return;
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        requestAnimationFrame(function () {
          els.forEach(function (el) {
            var rect = el.getBoundingClientRect();
            var center = rect.top + rect.height / 2;
            var viewCenter = window.innerHeight / 2;
            var offset = (center - viewCenter) * 0.03;
            el.style.transform = 'translateY(' + offset + 'px)';
          });
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  })();

  (function initSectionAccents() {
    var accents = qa('.section-accent');
    if (accents.length === 0) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    accents.forEach(function (a) { observer.observe(a); });
  })();

  (function initListStagger() {
    var lists = qa('.list-stagger');
    if (lists.length === 0) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    lists.forEach(function (l) { observer.observe(l); });
  })();

});
