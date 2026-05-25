/* ============================================
   AIILSG Rajkot - Premium Institute Website
   JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // ==========================================
  // DOM References
  // ==========================================
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTop = document.getElementById('backToTop');
  const counters = document.querySelectorAll('.counter');
  const revealElements = document.querySelectorAll('[data-reveal]');
  const testimonialsTrack = document.getElementById('testimonialsTrack');
  const testimonialBtns = document.querySelectorAll('.testimonial-btn');
  const faqItems = document.querySelectorAll('.faq-item');
  const contactForm = document.getElementById('contactForm');

  // ==========================================
  // Navbar Scroll Effect
  // ==========================================
  function handleNavScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // ==========================================
  // Mobile Nav Toggle
  // ==========================================
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  });

  // Close menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && navMenu.classList.contains('active')) {
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  // ==========================================
  // Active Nav Link Highlighting
  // ==========================================
  function updateActiveLink() {
    const scrollPos = window.scrollY + 120;
    let current = '';

    document.querySelectorAll('section[id]').forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionBottom = sectionTop + section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();

  // ==========================================
  // Smooth Scroll for Nav Links
  // ==========================================
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const target = document.getElementById(targetId);
      if (target) {
        const offsetTop = target.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });

  // ==========================================
  // Counter Animation with IntersectionObserver
  // ==========================================
  function animateCounter(element) {
    const target = parseInt(element.dataset.target, 10);
    const duration = 2000;
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      element.textContent = current.toLocaleString();
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target.toLocaleString();
      }
    }

    requestAnimationFrame(updateCounter);
  }

  let countersAnimated = false;

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersAnimated) {
        countersAnimated = true;
        counters.forEach(counter => animateCounter(counter));
        counterObserver.disconnect();
      }
    });
  }, { threshold: 0.3 });

  if (counters.length > 0) {
    counterObserver.observe(counters[0].closest('.hero-stats') || counters[0].parentElement);
  }

  // ==========================================
  // Scroll Reveal Animations
  // ==========================================
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ==========================================
  // Testimonials Slider
  // ==========================================
  let currentTestimonial = 0;

  function goToTestimonial(index) {
    currentTestimonial = index;
    const offset = -index * 100;
    testimonialsTrack.style.transform = `translateX(${offset}%)`;
    testimonialBtns.forEach((btn, i) => {
      btn.classList.toggle('active', i === index);
    });
  }

  testimonialBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      goToTestimonial(parseInt(btn.dataset.index, 10));
    });
  });

  // Auto-rotate testimonials
  let testimonialInterval = setInterval(() => {
    const next = (currentTestimonial + 1) % testimonialBtns.length;
    goToTestimonial(next);
  }, 5000);

  // Pause on hover
  testimonialsTrack.addEventListener('mouseenter', () => {
    clearInterval(testimonialInterval);
  });

  testimonialsTrack.addEventListener('mouseleave', () => {
    testimonialInterval = setInterval(() => {
      const next = (currentTestimonial + 1) % testimonialBtns.length;
      goToTestimonial(next);
    }, 5000);
  });

  // Touch support for testimonials
  let touchStartX = 0;
  let touchEndX = 0;

  testimonialsTrack.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    clearInterval(testimonialInterval);
  }, { passive: true });

  testimonialsTrack.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
      if (diff > 0 && currentTestimonial < testimonialBtns.length - 1) {
        goToTestimonial(currentTestimonial + 1);
      } else if (diff < 0 && currentTestimonial > 0) {
        goToTestimonial(currentTestimonial - 1);
      }
    }
    testimonialInterval = setInterval(() => {
      const next = (currentTestimonial + 1) % testimonialBtns.length;
      goToTestimonial(next);
    }, 5000);
  }, { passive: true });

  // ==========================================
  // FAQ Accordion
  // ==========================================
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      // Close all
      faqItems.forEach(faq => faq.classList.remove('active'));
      // Toggle current
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // ==========================================
  // Back to Top Button
  // ==========================================
  function handleBackToTop() {
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', handleBackToTop, { passive: true });
  handleBackToTop();

  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // ==========================================
  // Contact Form
  // ==========================================
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';
      submitBtn.disabled = true;

      // Simulate form submission
      setTimeout(() => {
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
        submitBtn.style.background = 'linear-gradient(135deg, #2e7d32, #388e3c)';
        submitBtn.style.borderColor = '#2e7d32';

        // Reset form
        contactForm.reset();

        setTimeout(() => {
          submitBtn.innerHTML = originalText;
          submitBtn.style.background = '';
          submitBtn.style.borderColor = '';
          submitBtn.disabled = false;
        }, 3000);
      }, 1500);
    });
  }

  // ==========================================
  // Newsletter Form
  // ==========================================
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      const btn = newsletterForm.querySelector('button');
      if (input.value.trim()) {
        btn.innerHTML = '<i class="fas fa-check"></i>';
        input.value = '';
        setTimeout(() => {
          btn.innerHTML = '<i class="fas fa-arrow-right"></i>';
        }, 2000);
      }
    });
  }

  // ==========================================
  // Parallax Effect on Hero
  // ==========================================
  const hero = document.querySelector('.hero');
  if (hero) {
    window.addEventListener('scroll', () => {
      const scrollPos = window.scrollY;
      const heroBg = hero.querySelector('.hero-bg');
      if (heroBg && scrollPos <= hero.offsetHeight) {
        heroBg.style.transform = `translateY(${scrollPos * 0.3}px)`;
      }
    }, { passive: true });
  }

  // ==========================================
  // Keyboard Accessibility
  // ==========================================
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  // ==========================================
  // Responsive Breakpoint Handler
  // ==========================================
  function handleResize() {
    if (window.innerWidth >= 768) {
      navMenu.style.right = '';
      navMenu.classList.remove('active');
      navToggle.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  window.addEventListener('resize', handleResize);

  console.log('AIILSG Rajkot website initialized.');
});
