document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // SCROLL REVEAL ANIMATION (Resilient Above/Below fold check)
  // ==========================================================================
  const revealElements = document.querySelectorAll('.reveal-up');
  
  // Calculate vertical cutoff line (95% of viewport height)
  const viewportCutoff = window.innerHeight * 0.95;
  
  revealElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    // Only hide if the element is strictly below the fold line on load
    if (rect.top > viewportCutoff) {
      el.classList.add('reveal-hidden');
    } else {
      el.classList.add('active');
    }
  });

  // Observe elements that are set to hide
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          entry.target.classList.remove('reveal-hidden');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -30px 0px'
    });

    document.querySelectorAll('.reveal-hidden').forEach(el => {
      revealObserver.observe(el);
    });
  } else {
    // Immediate fallback for unsupported browsers
    document.querySelectorAll('.reveal-hidden').forEach(el => {
      el.classList.remove('reveal-hidden');
      el.classList.add('active');
    });
  }

  // Headless screenshot & slow-scroll Fail-Safe (reveal everything after 1.5s)
  setTimeout(() => {
    document.querySelectorAll('.reveal-hidden').forEach(el => {
      el.classList.remove('reveal-hidden');
      el.classList.add('active');
    });
  }, 1500);

  // ==========================================================================
  // STICKY HEADER
  // ==========================================================================
  const header = document.getElementById('site-header');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }
  });

  // ==========================================================================
  // MOBILE MENU TOGGLE
  // ==========================================================================
  const navToggleBtn = document.getElementById('nav-toggle-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-menu a');

  if (navToggleBtn && navMenu) {
    navToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      navMenu.classList.toggle('active');
      navToggleBtn.classList.toggle('open');
      
      const spans = navToggleBtn.querySelectorAll('span');
      if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = navToggleBtn.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      });
    });

    document.addEventListener('click', (e) => {
      if (!header.contains(e.target) && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        const spans = navToggleBtn.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });
  }

  // ==========================================================================
  // GALLERY LIGHTBOX
  // ==========================================================================
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption-txt');
  const lightboxClose = document.getElementById('lightbox-close-btn');

  if (lightbox && lightboxImg && lightboxCaption) {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const src = item.getAttribute('data-src');
        const caption = item.getAttribute('data-caption');
        
        lightboxImg.src = src;
        lightboxCaption.textContent = caption;
        
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    const closeLightbox = () => {
      lightbox.classList.remove('active');
      document.body.style.overflow = 'auto';
      lightboxImg.src = '';
    };

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

  // ==========================================================================
  // BOOKING FORM HANDLE
  // ==========================================================================
  const bookingForm = document.getElementById('dental-booking-form');
  const bookingSuccess = document.getElementById('booking-success-message');

  if (bookingForm && bookingSuccess) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('form-name').value;
      const phone = document.getElementById('form-phone').value;
      const treatment = document.getElementById('form-treatment').value;
      
      if (name.trim() === '' || phone.trim() === '' || treatment === '') {
        alert('Please fill out all fields correctly.');
        return;
      }
      
      bookingForm.style.display = 'none';
      bookingSuccess.style.display = 'block';
      bookingSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
      
      bookingForm.reset();
    });
  }
});
