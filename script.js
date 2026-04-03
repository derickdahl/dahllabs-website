// Particle animation system
class ParticleSystem {
  constructor() {
    this.particles = [];
    this.container = document.getElementById('particles');
    this.maxParticles = 50;
    this.init();
  }

  init() {
    this.createParticles();
    this.animate();
  }

  createParticles() {
    for (let i = 0; i < this.maxParticles; i++) {
      this.createParticle();
    }
  }

  createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Random position
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;
    
    // Random animation delay and duration
    const delay = Math.random() * 6;
    const duration = 6 + Math.random() * 4;
    
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.animationDelay = delay + 's';
    particle.style.animationDuration = duration + 's';
    
    // Random opacity variation
    particle.style.setProperty('--opacity', Math.random() * 0.8);
    
    this.container.appendChild(particle);
    this.particles.push({
      element: particle,
      x: x,
      y: y,
      delay: delay,
      duration: duration
    });
  }

  animate() {
    // Subtle floating effect
    this.particles.forEach((particle, index) => {
      const time = Date.now() * 0.001 + index;
      const offsetX = Math.sin(time * 0.5) * 10;
      const offsetY = Math.cos(time * 0.3) * 15;
      
      particle.element.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
    });
    
    requestAnimationFrame(() => this.animate());
  }
}

// Mouse interaction effects
class MouseEffects {
  constructor() {
    this.mouseX = 0;
    this.mouseY = 0;
    this.init();
  }

  init() {
    document.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
      this.updateEffects();
    });
  }

  updateEffects() {
    // Subtle parallax effect on hero elements
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
      const rect = heroContent.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const deltaX = (this.mouseX - centerX) * 0.01;
      const deltaY = (this.mouseY - centerY) * 0.01;
      
      heroContent.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
    }

    // Update particle opacity based on mouse proximity
    const particles = document.querySelectorAll('.particle');
    particles.forEach(particle => {
      const rect = particle.getBoundingClientRect();
      const distance = Math.sqrt(
        Math.pow(this.mouseX - (rect.left + rect.width / 2), 2) +
        Math.pow(this.mouseY - (rect.top + rect.height / 2), 2)
      );
      
      const maxDistance = 200;
      const opacity = Math.max(0.2, 1 - (distance / maxDistance));
      particle.style.opacity = opacity;
    });
  }
}

// Smooth scrolling and navigation
class SmoothNavigation {
  constructor() {
    this.init();
  }

  init() {
    // Add scroll-based effects
    window.addEventListener('scroll', () => {
      this.updateScrollEffects();
    });

    // Intersection observer for animations
    this.observeElements();
  }

  updateScrollEffects() {
    const scrollY = window.scrollY;
    
    // Parallax effect on hero background
    const heroBackground = document.querySelector('.hero-background');
    if (heroBackground) {
      heroBackground.style.transform = `translateY(${scrollY * 0.5}px)`;
    }

    // Navigation background opacity
    const nav = document.querySelector('.nav');
    if (nav) {
      const opacity = Math.min(0.95, scrollY / 100);
      nav.style.background = `rgba(10, 10, 10, ${opacity})`;
    }
  }

  observeElements() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    // Observe about section
    const aboutContent = document.querySelector('.about-content');
    if (aboutContent) {
      aboutContent.style.opacity = '0';
      aboutContent.style.transform = 'translateY(50px)';
      aboutContent.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
      observer.observe(aboutContent);
    }
  }
}

// Glow effects on interactive elements
class GlowEffects {
  constructor() {
    this.init();
  }

  init() {
    // Add glow to logo on hover
    const logo = document.querySelector('.logo');
    if (logo) {
      logo.addEventListener('mouseenter', () => {
        logo.style.textShadow = '0 0 20px rgba(0, 212, 255, 0.5)';
      });
      
      logo.addEventListener('mouseleave', () => {
        logo.style.textShadow = 'none';
      });
    }

    // Add glow to footer links
    const footerLinks = document.querySelectorAll('.footer-link');
    footerLinks.forEach(link => {
      link.addEventListener('mouseenter', () => {
        link.style.textShadow = '0 0 10px rgba(0, 212, 255, 0.3)';
      });
      
      link.addEventListener('mouseleave', () => {
        link.style.textShadow = 'none';
      });
    });
  }
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Only initialize particle system on homepage
  if (document.getElementById('particles')) {
    new ParticleSystem();
    new MouseEffects();
  }
  
  new SmoothNavigation();
  new GlowEffects();
});

// Performance optimization: pause animations when page is not visible
document.addEventListener('visibilitychange', () => {
  const particles = document.querySelectorAll('.particle');
  if (document.hidden) {
    particles.forEach(particle => {
      particle.style.animationPlayState = 'paused';
    });
  } else {
    particles.forEach(particle => {
      particle.style.animationPlayState = 'running';
    });
  }
});