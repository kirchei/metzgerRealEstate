document.getElementById('year').textContent = new Date().getFullYear();

const header = document.querySelector('.site-header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  
  lastScroll = currentScroll;
});

const mobileToggle = document.querySelector('.mobile-toggle');
const mainNav = document.querySelector('.main-nav');

if (mobileToggle) {
  mobileToggle.addEventListener('click', () => {
    mainNav.classList.toggle('active');
    mobileToggle.classList.toggle('active');
  });
  
  // Close menu when clicking nav links
  document.querySelectorAll('.main-nav a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('active');
      mobileToggle.classList.remove('active');
    });
  });
  
  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!mainNav.contains(e.target) && !mobileToggle.contains(e.target)) {
      mainNav.classList.remove('active');
      mobileToggle.classList.remove('active');
    }
  });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href !== '#' && href.length > 1) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const headerHeight = header.offsetHeight;
        const targetPosition = target.offsetTop - headerHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    }
  });
});

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.main-nav a[href^="#"]');

function updateActiveLink() {
  const scrollY = window.pageYOffset;
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    
    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveLink);

(function initGallery() {
  const track = document.querySelector('.gallery-track');
  if (!track) return;
  
  const slides = Array.from(track.querySelectorAll('.gallery-slide'));
  const dotsContainer = document.querySelector('.gallery-dots');
  const prevBtn = document.querySelector('.gallery-btn.prev');
  const nextBtn = document.querySelector('.gallery-btn.next');
  
  let currentIndex = 0;
  let autoplayInterval;
  
  // Create dots
  slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('gallery-dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
  });
  
  const dots = dotsContainer.querySelectorAll('.gallery-dot');
  
  function updateDots() {
    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === currentIndex);
    });
  }
  
  function goToSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    const offset = slides[currentIndex].offsetLeft - track.offsetLeft;
    track.scrollTo({
      left: offset,
      behavior: 'smooth'
    });
    updateDots();
  }
  
  function nextSlide() {
    goToSlide(currentIndex + 1);
  }
  
  function prevSlide() {
    goToSlide(currentIndex - 1);
  }
  
  // Button controls
  if (prevBtn) prevBtn.addEventListener('click', prevSlide);
  if (nextBtn) nextBtn.addEventListener('click', nextSlide);
  
  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key === 'ArrowRight') nextSlide();
  });
  
  // Autoplay
  function startAutoplay() {
    autoplayInterval = setInterval(nextSlide, 5000);
  }
  
  function stopAutoplay() {
    clearInterval(autoplayInterval);
  }
  
  startAutoplay();
  
  // Pause on hover
  track.addEventListener('mouseenter', stopAutoplay);
  track.addEventListener('mouseleave', startAutoplay);
  
  // Pause on interaction
  prevBtn?.addEventListener('click', () => {
    stopAutoplay();
    setTimeout(startAutoplay, 10000);
  });
  nextBtn?.addEventListener('click', () => {
    stopAutoplay();
    setTimeout(startAutoplay, 10000);
  });
})();

// ===========================
// Scroll Reveal Animation
// ===========================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Apply to elements
document.querySelectorAll('.service-card, .listing-card, .example-card, .feature-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

const listingsData = [
  {
    id: 1,
    title: "Luxury Desert Villa",
    location: "Pahrump, NV",
    price: 425000,
    beds: 4,
    baths: 3,
    sqft: 2800,
    type: "house",
    image: "assets/searchlisting.jpg",
    status: "For Sale"
  },
  {
    id: 2,
    title: "Mountain View Estate",
    location: "Pahrump, NV",
    price: 550000,
    beds: 5,
    baths: 4,
    sqft: 3500,
    type: "house",
    image: "assets/example1.jpg",
    status: "For Sale"
  },
  {
    id: 3,
    title: "Modern Desert Home",
    location: "Pahrump, NV",
    price: 380000,
    beds: 3,
    baths: 2.5,
    sqft: 2200,
    type: "house",
    image: "assets/example2.jpg",
    status: "For Sale"
  }
];

let filteredListings = [...listingsData];

function renderListings(listings) {
  const listingsGrid = document.getElementById('listingsGrid');
  const resultsCount = document.getElementById('resultsCount');
  
  if (!listingsGrid) return;
  
  resultsCount.textContent = `Showing ${listings.length} ${listings.length === 1 ? 'property' : 'properties'}`;
  
  listingsGrid.innerHTML = listings.map(listing => `
    <div class="listing-card">
      <div class="listing-image">
        <img src="${listing.image}" alt="${listing.title}" loading="lazy">
        <span class="listing-tag">${listing.status}</span>
      </div>
      <div class="listing-content">
        <h3>${listing.title}</h3>
        <p class="listing-location">${listing.location}</p>
        <div class="listing-features">
          <span>${listing.beds} Beds</span>
          <span>${listing.baths} Baths</span>
          <span>${listing.sqft.toLocaleString()} sqft</span>
        </div>
        <div class="listing-price">$${listing.price.toLocaleString()}</div>
        <button class="btn btn-secondary btn-full">View Details</button>
      </div>
    </div>
  `).join('');
}

function filterListings() {
  const searchInput = document.getElementById('searchInput').value.toLowerCase();
  const propertyType = document.getElementById('propertyType').value;
  const priceRange = document.getElementById('priceRange').value;
  const bedrooms = document.getElementById('bedrooms').value;
  
  filteredListings = listingsData.filter(listing => {
    // Search filter
    const matchesSearch = !searchInput || 
      listing.title.toLowerCase().includes(searchInput) ||
      listing.location.toLowerCase().includes(searchInput);
    
    // Property type filter
    const matchesType = !propertyType || listing.type === propertyType;
    
    // Price range filter
    let matchesPrice = true;
    if (priceRange) {
      if (priceRange === '600000+') {
        matchesPrice = listing.price >= 600000;
      } else {
        const [min, max] = priceRange.split('-').map(Number);
        matchesPrice = listing.price >= min && listing.price <= max;
      }
    }
    
    // Bedrooms filter
    const matchesBeds = !bedrooms || listing.beds >= parseInt(bedrooms);
    
    return matchesSearch && matchesType && matchesPrice && matchesBeds;
  });
  
  renderListings(filteredListings);
}

// Search button click
const searchBtn = document.getElementById('searchBtn');
if (searchBtn) {
  searchBtn.addEventListener('click', filterListings);
}

// Search on Enter key
const searchInput = document.getElementById('searchInput');
if (searchInput) {
  searchInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      filterListings();
    }
  });
}

// Filter select changes
['propertyType', 'priceRange', 'bedrooms'].forEach(id => {
  const element = document.getElementById(id);
  if (element) {
    element.addEventListener('change', filterListings);
  }
});

// Initial render
renderListings(filteredListings);

const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      message: formData.get('message')
    };
    
    // Basic validation
    if (!data.name || !data.email || !data.message) {
      showNotification('Please fill in all required fields.', 'error');
      return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      showNotification('Please enter a valid email address.', 'error');
      return;
    }
    
    // Simulate form submission (replace with actual backend call)
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
      showNotification('Thank you! Your message has been sent. Marci will contact you soon.', 'success');
      this.reset();
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }, 1500);
  });
}

function showNotification(message, type = 'info') {
  // Remove existing notifications
  const existing = document.querySelector('.notification');
  if (existing) existing.remove();
  
  // Create notification
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 24px;
    background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
    color: white;
    padding: 16px 24px;
    border-radius: 8px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
    z-index: 10000;
    animation: slideIn 0.3s ease;
    max-width: 400px;
  `;
  
  document.body.appendChild(notification);
  
  // Auto remove after 5 seconds
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 5000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

const heroImg = document.querySelector('.hero-img');
if (heroImg) {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * 0.5;
    heroImg.style.transform = `translateY(${rate}px)`;
  });
}

if ('loading' in HTMLImageElement.prototype) {
  const images = document.querySelectorAll('img[loading="lazy"]');
  images.forEach(img => {
    img.src = img.src;
  });
} else {
  // Fallback for browsers that don't support lazy loading
  const script = document.createElement('script');
  script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
  document.body.appendChild(script);
}

const brand = document.querySelector('.brand');
if (brand) {
  brand.addEventListener('click', (e) => {
    if (e.target.closest('[href="#home"]') || e.target.closest('.brand')) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  });
}