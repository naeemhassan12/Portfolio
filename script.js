// ==========================================
// PROFESSIONAL PORTFOLIO - JAVASCRIPT
// ==========================================

// Project Data
const projectsData = {
    food: {
        title: 'Food Menu Website',
        description: 'A modern and elegant restaurant menu website featuring smooth animations, responsive design, and an intuitive user interface. Built with HTML5, CSS3, and JavaScript to showcase menu items beautifully.',
        technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
        features: [
            'Elegant menu presentation',
            'Smooth scroll animations',
            'Mobile-responsive design',
            'Interactive food categories',
            'Beautiful image galleries'
        ],
        liveUrl: 'https://foodmenu999.netlify.app',
        image: 'assets/project-food.jpg'
    },
    tour: {
        title: 'Tour & Travel Website',
        description: 'A comprehensive tour booking platform showcasing beautiful destinations with detailed information. Features include destination galleries, booking forms, and customer testimonials.',
        technologies: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript'],
        features: [
            'Destination showcases',
            'Booking system interface',
            'Customer testimonials',
            'Interactive maps',
            'Responsive gallery'
        ],
        liveUrl: 'https://tourwebsite999.netlify.app',
        image: 'assets/project-tour.jpg'
    },
    fashion: {
        title: 'Fashion E-commerce',
        description: 'A stylish e-commerce platform for fashion products with modern UI/UX design. Includes product listings, filtering options, and a shopping cart interface.',
        technologies: ['HTML5', 'CSS3', 'JavaScript', 'UI/UX Design'],
        features: [
            'Product catalog',
            'Advanced filtering',
            'Shopping cart',
            'Product quick view',
            'Wishlist functionality'
        ],
        liveUrl: 'https://fashion999.netlify.app',
        image: 'assets/project-fashion.jpg'
    },
    shoes: {
        title: 'Shoes E-commerce',
        description: 'Dynamic shoes shopping website with product filtering, cart functionality, and modern design. Features include size selection, color variants, and product comparisons.',
        technologies: ['HTML5', 'CSS3', 'JavaScript', 'Local Storage'],
        features: [
            'Product filtering by size/color',
            'Shopping cart with local storage',
            'Product comparison',
            'Size guide',
            'Customer reviews'
        ],
        liveUrl: 'https://shoeswebsite999.netlify.app',
        image: 'assets/project-shoes.svg'
    },
    dashboard: {
        title: 'Admin Dashboard',
        description: 'Comprehensive admin dashboard with analytics, charts, and data management features. Built with modern JavaScript and includes real-time data visualization.',
        technologies: ['HTML5', 'CSS3', 'JavaScript', 'Chart.js'],
        features: [
            'Analytics dashboard',
            'Data visualization with charts',
            'User management',
            'Real-time updates',
            'Responsive tables'
        ],
        liveUrl: 'https://createdashboard999.netlify.app',
        image: 'assets/project-dashboard.svg'
    },
    portfolio: {
        title: 'Personal Portfolio',
        description: 'Professional portfolio website showcasing skills, projects, and experience. Features smooth animations, modern design, and fully responsive layout.',
        technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
        features: [
            'Smooth scroll animations',
            'Project showcase',
            'Contact form',
            'Skills visualization',
            'Mobile-first design'
        ],
        liveUrl: 'https://naeemportfolio999.netlify.app',
        image: 'assets/project-portfolio.svg'
    }
};

// ==========================================
// LOADING SCREEN
// ==========================================

window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 1000);
});

// ==========================================
// NAVIGATION
// ==========================================

const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Update active nav link based on scroll position
    updateActiveNavLink();
});

// Mobile menu toggle
mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');

    // Animate hamburger icon
    const spans = mobileToggle.querySelectorAll('span');
    spans[0].style.transform = navMenu.classList.contains('active')
        ? 'rotate(45deg) translateY(8px)'
        : 'none';
    spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
    spans[2].style.transform = navMenu.classList.contains('active')
        ? 'rotate(-45deg) translateY(-8px)'
        : 'none';
});

// Smooth scroll for nav links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });

            // Close mobile menu
            navMenu.classList.remove('active');

            // Reset hamburger icon
            const spans = mobileToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
});

// Update active nav link based on scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.scrollY;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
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

// ==========================================
// SCROLL ANIMATIONS
// ==========================================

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

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll(
        '.service-card, .project-card, .timeline-item, .contact-card'
    );

    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ==========================================
// PROJECT MODAL
// ==========================================

const modal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');

function openProject(projectKey) {
    const project = projectsData[projectKey];

    if (!project) return;

    modalBody.innerHTML = `
        <div class="project-modal-content">
            <img src="${project.image}" alt="${project.title}" style="width: 100%; border-radius: 1rem; margin-bottom: 1.5rem;">
            <h2>${project.title}</h2>
            <p>${project.description}</p>
            
            <div style="margin: 1.5rem 0;">
                <h3 style="font-family: var(--font-heading); margin-bottom: 1rem;">Technologies Used</h3>
                <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                    ${project.technologies.map(tech => `
                        <span class="tag">${tech}</span>
                    `).join('')}
                </div>
            </div>
            
            <div style="margin: 1.5rem 0;">
                <h3 style="font-family: var(--font-heading); margin-bottom: 1rem;">Key Features</h3>
                <ul style="list-style: none; padding: 0;">
                    ${project.features.map(feature => `
                        <li style="padding: 0.5rem 0; color: var(--gray-light); display: flex; align-items: center; gap: 0.5rem;">
                            <i class="fas fa-check" style="color: var(--primary);"></i>
                            ${feature}
                        </li>
                    `).join('')}
                </ul>
            </div>
            
            <div style="display: flex; gap: 1rem; margin-top: 2rem;">
                <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                    <i class="fas fa-external-link-alt"></i>
                    <span>View Live Demo</span>
                </a>
                <button onclick="closeModal()" class="btn btn-outline">
                    <span>Close</span>
                </button>
            </div>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// ==========================================
// CONTACT FORM
// ==========================================

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };

    // Validate form
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
        showNotification('Please fill in all fields', 'error');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }

    // Simulate form submission
    showNotification('Message sent successfully! I will get back to you soon.', 'success');
    contactForm.reset();

    // In a real application, you would send this data to a server
    console.log('Form submitted:', formData);
});

// ==========================================
// NOTIFICATION SYSTEM
// ==========================================

function showNotification(message, type = 'success') {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 1rem;">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `;

    // Add styles
    Object.assign(notification.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        padding: '1rem 1.5rem',
        background: type === 'success' ? 'rgba(34, 197, 94, 0.9)' : 'rgba(239, 68, 68, 0.9)',
        color: 'white',
        borderRadius: '0.5rem',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        zIndex: '10000',
        animation: 'slideInRight 0.3s ease',
        backdropFilter: 'blur(10px)'
    });

    document.body.appendChild(notification);

    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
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
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ==========================================
// PROFILE IMAGE FALLBACK
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    const profileImage = document.getElementById('profileImage');

    profileImage.addEventListener('error', () => {
        // If profile image fails to load, create a gradient placeholder
        profileImage.style.display = 'none';
        const wrapper = profileImage.parentElement;

        const placeholder = document.createElement('div');
        placeholder.style.cssText = `
            width: 100%;
            aspect-ratio: 1;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: var(--radius-xl);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 8rem;
            color: white;
            font-family: var(--font-heading);
            font-weight: 700;
        `;
        placeholder.textContent = 'NK';

        wrapper.appendChild(placeholder);
    });
});

// ==========================================
// PROJECT IMAGES FALLBACK
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    const projectImages = document.querySelectorAll('.project-image img');

    projectImages.forEach((img, index) => {
        img.addEventListener('error', () => {
            const gradients = [
                'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
                'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
            ];

            const wrapper = img.parentElement;
            const placeholder = document.createElement('div');
            placeholder.style.cssText = `
                width: 100%;
                height: 100%;
                background: ${gradients[index % gradients.length]};
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 3rem;
                color: white;
                font-family: var(--font-heading);
                font-weight: 700;
            `;
            placeholder.innerHTML = '<i class="fas fa-laptop-code"></i>';

            img.style.display = 'none';
            wrapper.appendChild(placeholder);
        });
    });
});

// ==========================================
// SMOOTH REVEAL ON SCROLL
// ==========================================

window.addEventListener('scroll', () => {
    const reveals = document.querySelectorAll('.reveal');

    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
});

// ==========================================
// CONSOLE MESSAGE
// ==========================================

console.log('%c👋 Hello there!', 'font-size: 20px; font-weight: bold; color: #6366f1;');
console.log('%cLooking at the code? I like your curiosity!', 'font-size: 14px; color: #8b5cf6;');
console.log('%cFeel free to reach out: muhammadnaeemkhan.eng@gmail.com', 'font-size: 12px; color: #64748b;');
