/* ========================================= */
/*         AYA SABRY PORTFOLIO JS           */
/*    IT • Cybersecurity • Space Sciences   */
/* ========================================= */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  console.log('🚀 Aya Sabry Portfolio initialized!');
  console.log('🎯 Specializing in: IT • Cybersecurity • Space Sciences • Design');

  // ========================================= 
  // SMOOTH SCROLLING FOR ANCHOR LINKS
  // ========================================= 
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  
  anchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        e.preventDefault();
        
        const navbarHeight = document.querySelector('.navbar').offsetHeight;
        const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
        
        // Close mobile menu if open
        const navToggle = document.getElementById('navToggle');
        if (navToggle) {
          navToggle.checked = false;
        }
      }
    });
  });

  // ========================================= 
  // NAVBAR SCROLL EFFECT
  // ========================================= 
  const navbar = document.querySelector('.navbar');
  
  function updateNavbar() {
    if (window.scrollY > 100) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  
  window.addEventListener('scroll', updateNavbar);

  // ========================================= 
  // FADE-IN ANIMATION ON SCROLL
  // ========================================= 
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const fadeObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all elements with fade class
  const fadeElements = document.querySelectorAll('.fade');
  fadeElements.forEach(element => {
    fadeObserver.observe(element);
  });

  // Also observe achievement items for staggered animation
  const achievementItems = document.querySelectorAll('.achievement-item');
  achievementItems.forEach(item => {
    fadeObserver.observe(item);
  });

  // Timeline items animation
  const timelineItems = document.querySelectorAll('.timeline-item');
  timelineItems.forEach(item => {
    fadeObserver.observe(item);
  });

  // ========================================= 
  // BACK TO TOP BUTTON
  // ========================================= 
  const backToTopButton = document.getElementById('toTop');
  
  function toggleBackToTop() {
    if (window.pageYOffset > 300) {
      backToTopButton.classList.add('show');
    } else {
      backToTopButton.classList.remove('show');
    }
  }
  
  window.addEventListener('scroll', toggleBackToTop);
  
  backToTopButton.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // ========================================= 
  // DARK/LIGHT THEME TOGGLE
  // ========================================= 
  const themeToggle = document.getElementById('theme');
  const currentTheme = localStorage.getItem('theme');
  
  if (currentTheme === 'dark') {
    document.body.classList.add('dark');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  } else {
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
  }
  
  themeToggle.classList.add('show');
  
  themeToggle.addEventListener('click', function() {
    const isDark = document.body.classList.toggle('dark');
    
    this.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    
    // Animation feedback
    this.style.transform = 'scale(0.9)';
    setTimeout(() => {
      this.style.transform = 'scale(1)';
    }, 150);
  });

  // ========================================= 
  // MOBILE NAVIGATION HANDLING
  // ========================================= 
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.querySelectorAll('.nav a');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      navToggle.checked = false;
    });
  });

  document.addEventListener('click', function(e) {
    const isNavToggle = e.target.closest('#navToggle') || e.target.closest('.hamburger');
    const isNav = e.target.closest('.nav');
    
    if (!isNavToggle && !isNav && navToggle.checked) {
      navToggle.checked = false;
    }
  });

  // ========================================= 
  // CONTACT FORM HANDLING
  // ========================================= 
  const contactForm = document.querySelector('#contact form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      const name = this.querySelector('input[name="name"]').value.trim();
      const email = this.querySelector('input[name="email"]').value.trim();
      const message = this.querySelector('textarea[name="message"]').value.trim();
      
      if (!name || !email || !message) {
        e.preventDefault();
        showNotification('Please fill in all fields', 'error');
        return;
      }
      
      if (!isValidEmail(email)) {
        e.preventDefault();
        showNotification('Please enter a valid email address', 'error');
        return;
      }
      
      showNotification('Thank you! Your email client will open with the message prepared.', 'success');
    });
  }

  // ========================================= 
  // UTILITY FUNCTIONS
  // ========================================= 
  
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
  
  function showNotification(message, type = 'info') {
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    const colors = {
      success: '#4CAF50',
      error: '#f44336',
      info: '#2196f3'
    };
    
    notification.style.cssText = `
      position: fixed;
      top: 100px;
      right: 20px;
      background: ${colors[type] || colors.info};
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 10px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.2);
      z-index: 10000;
      font-weight: 500;
      max-width: 350px;
      animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.animation = 'slideOutRight 0.3s ease';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 5000);
  }

  // ========================================= 
  // PORTFOLIO HOVER EFFECTS ENHANCEMENT
  // ========================================= 
  const portfolioCards = document.querySelectorAll('.portfolio .card');
  
  portfolioCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });

  // ========================================= 
  // PERFORMANCE OPTIMIZATIONS
  // ========================================= 
  
  let ticking = false;
  
  function requestTick() {
    if (!ticking) {
      requestAnimationFrame(function() {
        updateNavbar();
        toggleBackToTop();
        ticking = false;
      });
      ticking = true;
    }
  }
  
  window.removeEventListener('scroll', updateNavbar);
  window.removeEventListener('scroll', toggleBackToTop);
  window.addEventListener('scroll', requestTick);

  // ========================================= 
  // KEYBOARD NAVIGATION SUPPORT
  // ========================================= 
  
  [backToTopButton, themeToggle].forEach(button => {
    if (button) {
      button.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.click();
        }
      });
    }
  });

  // ========================================= 
  // LOADING ANIMATION
  // ========================================= 
  
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  
  window.addEventListener('load', function() {
    document.body.style.opacity = '1';
  });

  // ========================================= 
  // SPACE SCIENCES EASTER EGG
  // ========================================= 
  
  let spaceCode = [];
  const correctSpaceCode = [83, 80, 65, 67, 69]; // "SPACE"
  
  document.addEventListener('keydown', function(e) {
    spaceCode.push(e.keyCode);
    
    if (spaceCode.length > correctSpaceCode.length) {
      spaceCode.shift();
    }
    
    if (spaceCode.length === correctSpaceCode.length && 
        spaceCode.every((code, index) => code === correctSpaceCode[index])) {
      
      showNotification('🌌 Space Sciences mode activated! Discovering asteroids like Aya! 🔭', 'success');
      
      // Add some space-themed effects
      document.body.style.animation = 'starfield 3s ease-in-out';
      setTimeout(() => {
        document.body.style.animation = '';
      }, 3000);
      
      // Add floating asteroids effect
      createFloatingAsteroids();
      
      spaceCode = [];
    }
  });

  // ========================================= 
  // CYBERSECURITY EASTER EGG
  // ========================================= 
  
  let hackCode = [];
  const correctHackCode = [72, 65, 67, 75]; // "HACK"
  
  document.addEventListener('keydown', function(e) {
    hackCode.push(e.keyCode);
    
    if (hackCode.length > correctHackCode.length) {
      hackCode.shift();
    }
    
    if (hackCode.length === correctHackCode.length && 
        hackCode.every((code, index) => code === correctHackCode[index])) {
      
      showNotification('🛡️ Cybersecurity mode activated! Penetration testing in progress... 🔐', 'success');
      
      // Add matrix-like effect
      document.body.style.animation = 'matrixEffect 3s ease-in-out';
      setTimeout(() => {
        document.body.style.animation = '';
      }, 3000);
      
      hackCode = [];
    }
  });

  // ========================================= 
  // SPECIAL EFFECTS FUNCTIONS
  // ========================================= 
  
  function createFloatingAsteroids() {
    const asteroids = ['🌌', '⭐', '🌟', '💫', '🔭'];
    
    for (let i = 0; i < 10; i++) {
      const asteroid = document.createElement('div');
      asteroid.textContent = asteroids[Math.floor(Math.random() * asteroids.length)];
      asteroid.style.cssText = `
        position: fixed;
        font-size: 2rem;
        pointer-events: none;
        z-index: 9999;
        left: ${Math.random() * 100}vw;
        top: ${Math.random() * 100}vh;
        animation: floatAsteroid 4s ease-in-out;
      `;
      
      document.body.appendChild(asteroid);
      
      setTimeout(() => {
        if (asteroid.parentNode) {
          asteroid.parentNode.removeChild(asteroid);
        }
      }, 4000);
    }
  }

  // ========================================= 
  // ACHIEVEMENT COUNTER ANIMATION
  // ========================================= 
  
  const achievementCounters = document.querySelectorAll('.achievement-item');
  
  achievementCounters.forEach(counter => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Add subtle pulse animation to achievement items
          entry.target.style.animation = 'achievementPulse 0.6s ease-out';
          observer.unobserve(entry.target);
        }
      });
    });
    
    observer.observe(counter);
  });

  console.log('🌌 Try typing "SPACE" for space sciences mode!');
  console.log('🛡️ Try typing "HACK" for cybersecurity mode!');
  console.log('🔭 Fun fact: Aya has discovered 5 asteroids through NASA partnership!');
});

// ========================================= 
// CSS ANIMATIONS FOR NOTIFICATIONS & EFFECTS
// ========================================= 
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInRight {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOutRight {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
  
  @keyframes starfield {
    0%, 100% { 
      filter: hue-rotate(0deg) brightness(1); 
      background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
    }
    25% { 
      filter: hue-rotate(90deg) brightness(1.2); 
      background: linear-gradient(135deg, #e0f2f1 0%, #b2dfdb 100%);
    }
    50% { 
      filter: hue-rotate(180deg) brightness(0.8); 
      background: linear-gradient(135deg, #e8eaf6 0%, #c5cae9 100%);
    }
    75% { 
      filter: hue-rotate(270deg) brightness(1.1); 
      background: linear-gradient(135deg, #fce4ec 0%, #f8bbd9 100%);
    }
  }
  
  @keyframes matrixEffect {
    0%, 100% { 
      filter: hue-rotate(0deg) contrast(1); 
    }
    25% { 
      filter: hue-rotate(120deg) contrast(1.3); 
    }
    50% { 
      filter: hue-rotate(240deg) contrast(1.1); 
    }
    75% { 
      filter: hue-rotate(180deg) contrast(1.2); 
    }
  }
  
  @keyframes floatAsteroid {
    0% {
      transform: translateY(0) rotate(0deg);
      opacity: 0;
    }
    20% {
      opacity: 1;
    }
    80% {
      opacity: 1;
    }
    100% {
      transform: translateY(-100vh) rotate(360deg);
      opacity: 0;
    }
  }
  
  @keyframes achievementPulse {
    0% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.05);
    }
    100% {
      transform: scale(1);
    }
  }
`;
document.head.appendChild(style);

// ========================================= 
// CONSOLE WELCOME MESSAGE
// ========================================= 
console.log(`
  🌟 Welcome to Aya Sabry's Portfolio!
  
  👩‍💻 IT Specialist | 🛡️ Cybersecurity Expert | 🌌 Space Sciences Researcher
  
  🏆 Current Achievements:
  • Best Asteroid Observer (IASC)
  • 5 Asteroid Discoveries (NASA Partnership)
  • First Place - Enactus Egypt National Competition
  • 3+ Years Graphic Design Experience
  • IEEE Vice of Graphics
  • EGSA Space Technology Ambassador
  
  🛠️ Built with:
  • HTML5 & CSS3
  • Vanilla JavaScript
  • Modern Design Principles
  • Love for Space & Technology ❤️
  
  📱 Connect with Aya:
  • GitHub: https://github.com/ayasabry36
  • LinkedIn: https://www.linkedin.com/in/aya-sabry-🇵🇵-a13359243
  • Behance: https://www.behance.net/yotamath
  • Codeforces: https://codeforces.com/profile/Aash_S
  
  🎯 Specializations:
  • C++ Problem Solving & Competitive Programming
  • Penetration Testing & Cybersecurity
  • Unity Game Development
  • Adobe Creative Suite (3+ years)
  • Astrophysics Research & Space Technology
`);
