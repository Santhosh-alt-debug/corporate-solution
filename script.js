// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');

mobileMenuBtn.addEventListener('click', () => {
    mainNav.classList.toggle('active');
    mobileMenuBtn.innerHTML = mainNav.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('nav ul li a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mainNav.classList.remove('active');
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// Form submission
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const subject = this.querySelectorAll('input[type="text"]')[1].value;
    const message = this.querySelector('textarea').value;
    
    // Show success message
    alert(`Thank you ${name}! Your message has been sent. We'll get back to you at ${email} soon.`);
    
    // Reset form
    this.reset();
});

// Scroll animations
function checkScroll() {
    // Animate about text
    const aboutText = document.querySelector('.about-text');
    if (aboutText) {
        const aboutPosition = aboutText.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (aboutPosition < screenPosition) {
            aboutText.classList.add('animate');
        }
    }
    
    // Animate service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        const cardPosition = card.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (cardPosition < screenPosition) {
            setTimeout(() => {
                card.classList.add('animate');
            }, index * 150);
        }
    });
    
    // Animate contact form
    const contactFormEl = document.querySelector('.contact-form');
    if (contactFormEl) {
        const contactPosition = contactFormEl.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (contactPosition < screenPosition) {
            contactFormEl.classList.add('animate');
        }
    }
    
    // Header background on scroll
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.backgroundColor = 'rgba(26, 26, 46, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.backgroundColor = 'var(--primary-color)';
        header.style.backdropFilter = 'none';
    }
}

// Initial check on load
window.addEventListener('load', checkScroll);

// Check on scroll
window.addEventListener('scroll', checkScroll);

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Add loading animation for hero elements
window.addEventListener('load', () => {
    const heroHeading = document.querySelector('.hero h1');
    const heroParagraph = document.querySelector('.hero p');
    const heroButtons = document.querySelector('.hero-btns');
    
    if (heroHeading) {
        heroHeading.style.opacity = '0';
        heroHeading.style.animation = 'fadeInUp 1s ease forwards';
    }
    
    if (heroParagraph) {
        heroParagraph.style.opacity = '0';
        setTimeout(() => {
            heroParagraph.style.animation = 'fadeInUp 1s ease forwards';
        }, 300);
    }
    
    if (heroButtons) {
        heroButtons.style.opacity = '0';
        setTimeout(() => {
            heroButtons.style.animation = 'fadeInUp 1s ease forwards';
        }, 600);
    }
});