/* =====================================================
   MENRAJ GURUNG PORTFOLIO — MAIN JAVASCRIPT
   ===================================================== */

'use strict';

/* ════════════════════════════════════════════════════
   1. NAVBAR — Scroll effect + active link highlighting
   ════════════════════════════════════════════════════ */
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

// Scroll: add .scrolled class to navbar
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile hamburger toggle
function closeMenu() {
  hamburger.classList.remove('open');
  mobileNav.classList.remove('open');
  document.body.style.overflow = '';
}

if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
}

/* ════════════════════════════════════════════════════
   2. SCROLL-REVEAL — Fade-up animations on scroll
   ════════════════════════════════════════════════════ */
const revealEls = document.querySelectorAll('.fade-up');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger children within the same parent grid
        const siblings = Array.from(
          entry.target.parentElement.querySelectorAll('.fade-up')
        );
        const index = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = `${Math.min(index * 80, 400)}ms`;
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
);

revealEls.forEach((el) => revealObserver.observe(el));

/* ════════════════════════════════════════════════════
   3. SKILL BARS — Animate widths on scroll
   ════════════════════════════════════════════════════ */
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const width  = target.getAttribute('data-width') + '%';
        // Slight delay so the reveal animation completes first
        setTimeout(() => {
          target.style.width = width;
        }, 200);
        skillObserver.unobserve(target);
      }
    });
  },
  { threshold: 0.5 }
);

skillFills.forEach((el) => skillObserver.observe(el));

/* ════════════════════════════════════════════════════
   4. TYPING EFFECT — Hero subtitle cycling text
   ════════════════════════════════════════════════════ */
(function initTyping() {
  const el = document.querySelector('.hero-desc strong');
  if (!el) return;

  const phrases = [
    'BIT Student',
    'Web Developer',
    'Problem Solver',
    'Tech Enthusiast',
    'Creative Coder'
  ];

  let phraseIdx = 0;
  let charIdx   = 0;
  let deleting  = false;
  let pause     = false;

  function type() {
    if (pause) return;

    const current = phrases[phraseIdx];

    if (deleting) {
      el.textContent = current.substring(0, charIdx--);
      if (charIdx < 0) {
        deleting  = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        pause     = true;
        setTimeout(() => { pause = false; requestAnimationFrame(tick); }, 400);
        return;
      }
    } else {
      el.textContent = current.substring(0, charIdx++);
      if (charIdx > current.length) {
        deleting = true;
        pause    = true;
        setTimeout(() => { pause = false; requestAnimationFrame(tick); }, 1800);
        return;
      }
    }
    requestAnimationFrame(tick);
  }

  let lastTime = 0;
  function tick(timestamp = 0) {
    const speed = deleting ? 50 : 90;
    if (timestamp - lastTime > speed) {
      lastTime = timestamp;
      type();
    } else {
      requestAnimationFrame(tick);
    }
  }

  // Add blinking cursor via CSS class
  el.classList.add('typing-cursor');

  // Inject cursor style once
  if (!document.getElementById('typing-style')) {
    const s = document.createElement('style');
    s.id = 'typing-style';
    s.textContent = `
      .typing-cursor::after {
        content: '|';
        animation: blink 0.7s step-end infinite;
        color: var(--clr-accent);
        margin-left: 2px;
      }
      @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
    `;
    document.head.appendChild(s);
  }

  requestAnimationFrame(tick);
})();

/* ════════════════════════════════════════════════════
   5. CURSOR GLOW — Subtle cursor-following glow effect
   ════════════════════════════════════════════════════ */
(function initCursorGlow() {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    width: 350px;
    height: 350px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(108,99,255,0.06) 0%, transparent 70%);
    pointer-events: none;
    z-index: 9999;
    transform: translate(-50%, -50%);
    transition: left 0.15s ease, top 0.15s ease;
    will-change: left, top;
  `;
  document.body.appendChild(glow);

  window.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
})();

/* ════════════════════════════════════════════════════
   6. COUNTER ANIMATION — Stat numbers count up
   ════════════════════════════════════════════════════ */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-number');

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el  = entry.target;
        const raw = el.textContent.trim();

        // Only animate numeric values
        const num = parseInt(raw, 10);
        if (isNaN(num)) return;

        let start    = 0;
        const dur    = 1200;
        const startT = performance.now();

        function step(now) {
          const progress = Math.min((now - startT) / dur, 1);
          const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
          el.textContent = Math.round(eased * num) + (raw.includes('+') ? '+' : '');
          if (progress < 1) requestAnimationFrame(step);
        }

        requestAnimationFrame(step);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.8 }
  );

  counters.forEach((el) => counterObserver.observe(el));
})();

/* ════════════════════════════════════════════════════
   7. CONTACT FORM — Validation + simulated submission
   ════════════════════════════════════════════════════ */
(function initContactForm() {
  const form       = document.getElementById('contactForm');
  const success    = document.getElementById('formSuccess');
  const submitBtn  = document.getElementById('submitBtn');
  if (!form) return;

  // Live validation helper
  function setError(input, msg) {
    let err = input.parentElement.querySelector('.field-error');
    if (!err) {
      err = document.createElement('span');
      err.className = 'field-error';
      err.style.cssText = 'display:block;color:#ff6b9d;font-size:0.78rem;margin-top:5px;';
      input.parentElement.appendChild(err);
    }
    err.textContent = msg;
    input.style.borderColor = '#ff6b9d';
    input.style.boxShadow   = '0 0 0 3px rgba(255,107,157,0.15)';
  }

  function clearError(input) {
    const err = input.parentElement.querySelector('.field-error');
    if (err) err.remove();
    input.style.borderColor = '';
    input.style.boxShadow   = '';
  }

  // Validate individual fields on blur
  form.querySelectorAll('input, textarea, select').forEach((field) => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.parentElement.querySelector('.field-error')) {
        validateField(field);
      }
    });
  });

  function validateField(field) {
    clearError(field);
    if (field.required && !field.value.trim()) {
      setError(field, 'This field is required.');
      return false;
    }
    if (field.type === 'email' && field.value) {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(field.value)) {
        setError(field, 'Please enter a valid email address.');
        return false;
      }
    }
    return true;
  }

  // Submit
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validate all required fields
    let valid = true;
    form.querySelectorAll('[required]').forEach((field) => {
      if (!validateField(field)) valid = false;
    });
    if (!valid) return;

    // Simulate sending
    submitBtn.disabled     = true;
    submitBtn.textContent = 'Sending… ✉️';

    setTimeout(() => {
      form.style.display    = 'none';
      success.classList.add('show');
    }, 1500);
  });
})();

/* ════════════════════════════════════════════════════
   8. SMOOTH SCROLL — For anchor links
   ════════════════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80; // navbar height
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ════════════════════════════════════════════════════
   9. ACTIVE NAV LINK — Highlight based on current page
   ════════════════════════════════════════════════════ */
(function setActiveNav() {
  const path  = window.location.pathname.split('/').pop() || 'index.html';
  const links = document.querySelectorAll('.nav-links a');
  links.forEach((link) => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
})();

/* ════════════════════════════════════════════════════
   10. TECH ITEMS — Tilt on hover
   ════════════════════════════════════════════════════ */
document.querySelectorAll('.tech-item').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect   = card.getBoundingClientRect();
    const x      = e.clientX - rect.left;
    const y      = e.clientY - rect.top;
    const cx     = rect.width  / 2;
    const cy     = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -8;
    const rotateY = ((x - cx) / cx) *  8;
    card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s ease';
  });
});

/* ════════════════════════════════════════════════════
   11. FLOATING CARDS — Parallax on mouse move (hero)
   ════════════════════════════════════════════════════ */
(function initParallax() {
  const hero   = document.querySelector('.hero');
  const cards  = document.querySelectorAll('.floating-card');
  if (!hero || !cards.length) return;

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const mx   = (e.clientX - rect.left) / rect.width  - 0.5;
    const my   = (e.clientY - rect.top)  / rect.height - 0.5;

    cards.forEach((card, i) => {
      const factor = (i + 1) * 12;
      card.style.transform = `translate(${mx * factor}px, ${my * factor}px)`;
    });
  });

  hero.addEventListener('mouseleave', () => {
    cards.forEach((card) => {
      card.style.transform = '';
    });
  });
})();

/* ════════════════════════════════════════════════════
   12. YEAR — Auto-update copyright year
   ════════════════════════════════════════════════════ */
document.querySelectorAll('.footer-bottom p').forEach((p) => {
  if (p.textContent.includes('©')) {
    const year = new Date().getFullYear();
    p.textContent = p.textContent.replace(/\d{4}/, year);
  }
});
