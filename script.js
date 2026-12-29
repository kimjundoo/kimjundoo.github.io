/* 김앤리사과 — kimandlee.com renewal
   Vanilla JS: header state, mobile menu, smooth reveal, active nav, copy account, year
*/
(function () {
  'use strict';

  var docEl = document.documentElement;
  docEl.classList.remove('no-js');
  docEl.classList.add('js');

  /* ------------------------------------------------------------------------
     Header state on scroll
     ------------------------------------------------------------------------ */
  var header = document.querySelector('.site-header');
  if (header) {
    var updateHeader = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  /* ------------------------------------------------------------------------
     Mobile navigation drawer
     ------------------------------------------------------------------------ */
  var menuToggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('primary-nav');
  var backdrop = document.querySelector('.nav-backdrop');
  var headerEl = document.querySelector('.site-header');
  var mainEl = document.getElementById('main');
  var footerEl = document.querySelector('.site-footer');

  var isMenuOpen = function () {
    return document.body.classList.contains('nav-open');
  };

  // 메뉴가 열려 있는 동안 뒤쪽 본문·바닥글은 포커스와 읽기 대상에서 뺀다
  var setBackgroundInert = function (inert) {
    [mainEl, footerEl].forEach(function (el) {
      if (el) el.inert = inert;
    });
  };

  var getMenuFocusables = function () {
    if (!headerEl) return [];
    return Array.prototype.slice
      .call(headerEl.querySelectorAll('a[href], button:not([disabled])'))
      .filter(function (el) {
        var style = window.getComputedStyle(el);
        return style.visibility !== 'hidden' && style.display !== 'none';
      });
  };

  var setMenuOpen = function (open, moveFocus) {
    if (!menuToggle || !nav) return;
    document.body.classList.toggle('nav-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    if (backdrop) backdrop.hidden = !open;
    setBackgroundInert(open);

    if (open && moveFocus) {
      var firstLink = nav.querySelector('a[href]');
      if (firstLink) {
        window.setTimeout(function () {
          firstLink.focus();
        }, 30);
      }
    }
  };

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      setMenuOpen(!isMenuOpen(), true);
    });

    if (backdrop) {
      backdrop.addEventListener('click', function () {
        setMenuOpen(false);
      });
    }

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
        var href = link.getAttribute('href') || '';
        if (href.charAt(0) === '#' && href.length > 1) {
          var target = document.getElementById(href.slice(1));
          if (target) {
            window.setTimeout(function () {
              target.focus({ preventScroll: true });
            }, 80);
          }
        }
      });
    });

    document.addEventListener('keydown', function (event) {
      if (!isMenuOpen()) return;

      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuToggle.focus();
        return;
      }

      // 메뉴 안에서만 Tab 키가 돌도록 포커스를 가둔다
      if (event.key === 'Tab') {
        var focusables = getMenuFocusables();
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        var active = document.activeElement;
        if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        } else if (!headerEl || !headerEl.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 980) setMenuOpen(false);
    });
  }

  /* ------------------------------------------------------------------------
     Scroll reveal
     ------------------------------------------------------------------------ */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  var prefersReducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ------------------------------------------------------------------------
     Active nav link (scroll spy)
     ------------------------------------------------------------------------ */
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__list a[href^="#"]'));

  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = '#' + entry.target.id;
          navLinks.forEach(function (link) {
            var active = link.getAttribute('href') === id;
            link.classList.toggle('is-active', active);
            if (active) {
              link.setAttribute('aria-current', 'location');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        }
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });

    sections.forEach(function (section) {
      spy.observe(section);
    });
  }

  /* ------------------------------------------------------------------------
     Copy bank account
     ------------------------------------------------------------------------ */
  var copyBtn = document.querySelector('[data-copy-account]');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var value = copyBtn.getAttribute('data-copy-account') || '';
      var original = copyBtn.textContent;
      var statusEl = document.getElementById('copy-status');
      var done = function () {
        copyBtn.textContent = '복사되었습니다';
        if (statusEl) statusEl.textContent = '계좌번호가 복사되었습니다.';
        window.setTimeout(function () {
          copyBtn.textContent = original;
          if (statusEl) statusEl.textContent = '';
        }, 1800);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done, function () {
          fallbackCopy(value, done);
        });
      } else {
        fallbackCopy(value, done);
      }
    });
  }

  function fallbackCopy(text, callback) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      callback();
    } catch (error) {
      /* nothing else we can do; leave button unchanged */
    }
    document.body.removeChild(ta);
  }

  /* ------------------------------------------------------------------------
     Contact form → Google Form (formResponse)
     동의를 받은 내용만 Google 설문지로 보낸다. JS가 없으면 브라우저 기본 제출로 넘어간다.
     ------------------------------------------------------------------------ */
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    var contactStatus = document.getElementById('contact-status');
    var contactSubmit = contactForm.querySelector('button[type="submit"]');
    var contactSubmitLabel = contactSubmit ? contactSubmit.textContent : '';
    var contactSending = false;

    var setContactStatus = function (message, kind) {
      if (!contactStatus) return;
      contactStatus.textContent = message;
      contactStatus.classList.remove('is-success', 'is-error');
      if (kind) contactStatus.classList.add(kind);
    };

    contactForm.addEventListener('submit', function (event) {
      if (!window.fetch || !window.FormData || !window.URLSearchParams) return;
      event.preventDefault();
      if (contactSending) return;

      // 사람이 보이지 않는 함정 칸에 값이 들어 있으면 조용히 버린다
      var trap = contactForm.querySelector('[name="_gotcha"]');
      if (trap && trap.value) return;

      contactSending = true;
      if (contactSubmit) {
        contactSubmit.disabled = true;
        contactSubmit.textContent = '보내는 중…';
      }
      setContactStatus('보내는 중입니다…', '');

      var data = new FormData(contactForm);
      var body = new URLSearchParams();
      data.forEach(function (value, key) {
        body.append(key, value);
      });

      fetch(contactForm.getAttribute('action'), {
        method: 'POST',
        mode: 'no-cors',
        body: body
      }).then(function () {
        contactForm.reset();
        setContactStatus('문의가 접수되었습니다. 확인 후 연락드리겠습니다.', 'is-success');
        if (window.goatcounter && window.goatcounter.count) {
          window.goatcounter.count({ path: 'contact-submit', title: '문의 폼 접수', event: true });
        }
      }).catch(function () {
        setContactStatus('보내지 못했습니다. 잠시 후 다시 시도해 주시거나, 전화 010-9497-2469·문자 또는 아래 “직접 열기”로 보내 주세요.', 'is-error');
      }).then(function () {
        contactSending = false;
        if (contactSubmit) {
          contactSubmit.disabled = false;
          contactSubmit.textContent = contactSubmitLabel;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     GoatCounter: 메뉴·첫 화면 배너에서 가장 많이 찾는 섹션을 이벤트로 센다
     .nav__list 안의 '문의 남기기'(section-contact)도 여기 포함된다.
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.nav__list a[href^="#"], .footer__nav a[href^="#"], .hero__actions a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function () {
      var id = (link.getAttribute('href') || '').slice(1);
      if (!id || !window.goatcounter || !window.goatcounter.count) return;
      window.goatcounter.count({ path: 'section-' + id, title: link.textContent.trim(), event: true });
    });
  });

  /* ------------------------------------------------------------------------
     GoatCounter: 푸터의 누적 방문자 수
     이 홈페이지(/)의 조회수를 공개 카운터에서 읽어 온다. 메뉴 클릭 같은 이벤트는
     세지 않아 방문자 수가 부풀지 않는다. 쿠키·개인정보 없음.
     응답이 없거나 실패하면 숫자는 숨김 상태로 둔다.
     ------------------------------------------------------------------------ */
  var visitorCountEl = document.getElementById('visitor-count');
  if (visitorCountEl && window.fetch) {
    fetch('https://kimandlee.goatcounter.com/counter/%2F.json')
      .then(function (res) {
        return res.ok ? res.json() : null;
      })
      .then(function (data) {
        var raw = data && (data.count || data.count_unique);
        var digits = raw ? String(raw).replace(/[^0-9]/g, '') : '';
        if (!digits) return;
        var numEl = document.getElementById('visitor-count-num');
        if (numEl) numEl.textContent = Number(digits).toLocaleString('ko-KR');
        visitorCountEl.hidden = false;
      })
      .catch(function () {
        /* 실패해도 숫자 자리만 숨겨져 푸터가 깨지지 않는다 */
      });
  }

  /* ------------------------------------------------------------------------
     New-window links: tell screen readers
     ------------------------------------------------------------------------ */
  document.querySelectorAll('a[target="_blank"]').forEach(function (link) {
    var note = document.createElement('span');
    note.className = 'sr-only';
    note.textContent = ' (새 창에서 열림)';
    link.appendChild(note);
  });

  /* ------------------------------------------------------------------------
     Footer year
     ------------------------------------------------------------------------ */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
