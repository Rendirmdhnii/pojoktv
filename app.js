/* app.js - pojoktv.com UI Interactive Script */

document.addEventListener('DOMContentLoaded', () => {
  
  // =========================================================================
  // 1. REAL-TIME CLOCK & DATE IN INDONESIAN FORMAT
  // =========================================================================
  function updateDateTime() {
    const clockElement = document.getElementById('realtime-clock');
    const dateElement = document.getElementById('realtime-date');
    if (!clockElement || !dateElement) return;

    const now = new Date();

    // Time format: HH:MM:SS WIB
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    clockElement.querySelector('span').textContent = `${hours}:${minutes}:${seconds} WIB`;

    // Date format: Hari, DD Bulan YYYY
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    
    const dayName = days[now.getDay()];
    const dateNum = now.getDate();
    const monthName = months[now.getMonth()];
    const year = now.getFullYear();

    dateElement.querySelector('span').textContent = `${dayName}, ${dateNum} ${monthName} ${year}`;
  }

  // Update clock every second
  setInterval(updateDateTime, 1000);
  updateDateTime(); // Initial call


  // =========================================================================
  // 2. MOBILE MENU DRAWER TOGGLE
  // =========================================================================
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mainNav = document.getElementById('main-navigation');

  if (mobileToggle && mainNav) {
    // Inject mobile nav display style to document head for convenience
    const styleSheet = document.createElement('style');
    styleSheet.innerText = `
      @media (max-width: 768px) {
        .main-nav {
          display: none;
          position: absolute;
          top: 70px;
          left: 0;
          width: 100%;
          background-color: var(--bg-pure);
          border-bottom: 2px solid var(--primary-crimson);
          box-shadow: var(--shadow-lg);
          padding: 1rem 0;
          z-index: 99;
        }
        .main-nav.active {
          display: block;
          animation: slideDown 0.3s ease;
        }
        .main-nav .nav-list {
          flex-direction: column;
          gap: 0;
          width: 100%;
        }
        .main-nav .nav-link {
          height: auto;
          padding: 0.85rem 2rem;
          justify-content: flex-start;
          width: 100%;
        }
        .main-nav .nav-link::after {
          bottom: 0;
          height: 1px;
        }
      }
      @keyframes slideDown {
        from { opacity: 0; transform: translateY(-10px); }
        to { opacity: 1; transform: translateY(0); }
      }
    `;
    document.head.appendChild(styleSheet);

    mobileToggle.addEventListener('click', () => {
      mainNav.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (mainNav.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
      } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      }
    });

    // Close mobile nav when clicking on nav link
    const navLinks = mainNav.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('active');
        const icon = mobileToggle.querySelector('i');
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      });
    });
  }


  // =========================================================================
  // 3. EDITORS CHOICE CAROUSEL (SLIDER) ON SIDEBAR (IF PRESENT)
  // =========================================================================
  const track = document.getElementById('editor-slider-track');
  const prevBtn = document.getElementById('editor-prev-btn');
  const nextBtn = document.getElementById('editor-next-btn');

  if (track && prevBtn && nextBtn) {
    const slides = Array.from(track.children);
    let currentIndex = 0;
    let autoSlideInterval;

    function updateCarousel() {
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    function nextSlide() {
      currentIndex = (currentIndex + 1) % slides.length;
      updateCarousel();
    }

    function prevSlide() {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      updateCarousel();
    }

    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetAutoSlide();
    });

    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetAutoSlide();
    });

    // Auto Slide configuration
    function startAutoSlide() {
      autoSlideInterval = setInterval(nextSlide, 5000);
    }

    function resetAutoSlide() {
      clearInterval(autoSlideInterval);
      startAutoSlide();
    }

    // Pause auto slide on hover
    const carouselContainer = document.querySelector('.editor-carousel-container');
    if (carouselContainer) {
      carouselContainer.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
      carouselContainer.addEventListener('mouseleave', startAutoSlide);
    }

    startAutoSlide();
  }


  // =========================================================================
  // 4. NEW POJOK VIDEO CAROUSEL SLIDER LOGIC
  // =========================================================================
  const videoTrack = document.getElementById('video-carousel-track');
  const vPrevBtn = document.getElementById('video-prev');
  const vNextBtn = document.getElementById('video-next');

  if (videoTrack && vPrevBtn && vNextBtn) {
    const cards = Array.from(videoTrack.children);
    let index = 0;

    function updateVideoCarousel() {
      const cardWidth = videoTrack.children[0].getBoundingClientRect().width;
      const gap = 20; // 1.25rem = 20px
      videoTrack.style.transform = `translateX(-${index * (cardWidth + gap)}px)`;
    }

    vNextBtn.addEventListener('click', () => {
      let visibleItems = 4;
      if (window.innerWidth <= 480) visibleItems = 1;
      else if (window.innerWidth <= 1024) visibleItems = 2;
      
      if (index < cards.length - visibleItems) {
        index++;
      } else {
        index = 0; // loop back to start
      }
      updateVideoCarousel();
    });

    vPrevBtn.addEventListener('click', () => {
      let visibleItems = 4;
      if (window.innerWidth <= 480) visibleItems = 1;
      else if (window.innerWidth <= 1024) visibleItems = 2;

      if (index > 0) {
        index--;
      } else {
        index = cards.length - visibleItems; // loop to end
      }
      updateVideoCarousel();
    });

    // Handle window resize to recalculate widths
    window.addEventListener('resize', () => {
      index = 0;
      videoTrack.style.transform = `translateX(0)`;
    });

    // Add click event for simulated play alert on cards
    cards.forEach(card => {
      card.addEventListener('click', () => {
        const title = card.querySelector('.video-carousel-title').textContent;
        alert(`Memutar Video: "${title}" (Simulasi Video Player Overlay)`);
      });
    });
  }


  // =========================================================================
  // 5. LIVE TV TRIGGER
  // =========================================================================
  const liveTvTrigger = document.getElementById('live-tv-trigger');
  if (liveTvTrigger) {
    liveTvTrigger.addEventListener('click', () => {
      alert("🔴 Menghubungkan ke Siaran Live Streaming PojokTV... (Siaran Berjalan Lancar)");
    });
  }


  // =========================================================================
  // 6. NEWSLETTER FORM HANDLER
  // =========================================================================
  const newsletterForm = document.getElementById('newsletter-subscription');
  const newsletterEmail = document.getElementById('newsletter-email');
  const newsletterMsg = document.getElementById('newsletter-msg');
  const newsletterBtn = document.getElementById('newsletter-submit-btn');

  if (newsletterForm && newsletterEmail && newsletterMsg && newsletterBtn) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Button states feedback
      newsletterBtn.textContent = "Memproses...";
      newsletterBtn.disabled = true;
      
      setTimeout(() => {
        // Success state
        newsletterBtn.textContent = "Berlangganan";
        newsletterBtn.disabled = false;
        
        newsletterMsg.classList.add('success');
        newsletterEmail.value = '';
        
        // Reset message after 4 seconds
        setTimeout(() => {
          newsletterMsg.classList.remove('success');
        }, 4000);
      }, 1200);
    });
  }


  // =========================================================================
  // 7. MOCK SEARCH HANDLER
  // =========================================================================
  const searchInput = document.getElementById('search-bar');
  const searchBtn = document.querySelector('.search-btn');

  if (searchInput && searchBtn) {
    function performSearch() {
      const query = searchInput.value.trim();
      if (query !== "") {
        alert(`Pencarian untuk: "${query}" (Simulasi Halaman Hasil Pencarian)`);
        searchInput.value = "";
      } else {
        searchInput.focus();
      }
    }

    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        performSearch();
      }
    });
  }

});
