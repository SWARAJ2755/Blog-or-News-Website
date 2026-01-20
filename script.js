// Blog Articles Data
const articles = [
    {
        id: 1,
        title: 'Master CSS Flexbox: Complete Guide for Responsive Layouts',
        excerpt: 'Learn how to use CSS Flexbox to create flexible, responsive layouts without complicated grid systems.',
        category: 'Web Development',
        author: 'Alex Johnson',
        date: '2025-01-20',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=500&fit=crop',
        readTime: '12 min read'
    },
    {
        id: 2,
        title: 'JavaScript async/await: Mastering Asynchronous Programming',
        excerpt: 'Deep dive into async/await syntax and how to handle promises like a pro developer.',
        category: 'JavaScript',
        author: 'David Chen',
        date: '2025-01-19',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=500&fit=crop',
        readTime: '15 min read'
    },
    {
        id: 3,
        title: 'HTML5 Semantic Tags: Build Accessible Web Pages',
        excerpt: 'Understand how to use semantic HTML5 tags for better accessibility and SEO.',
        category: 'HTML',
        author: 'Sarah Martinez',
        date: '2025-01-18',
        image: 'https://images.unsplash.com/photo-1633356713697-3f84a6b81ecd?w=800&h=500&fit=crop',
        readTime: '8 min read'
    },
    {
        id: 4,
        title: 'CSS Grid Layout: Advanced Techniques for Modern Design',
        excerpt: 'Explore advanced CSS Grid features to create complex, multi-dimensional layouts.',
        category: 'CSS',
        author: 'James Wilson',
        date: '2025-01-17',
        image: 'https://images.unsplash.com/photo-1633356713697-3f84a6b81ecd?w=800&h=500&fit=crop',
        readTime: '14 min read'
    },
    {
        id: 5,
        title: 'JavaScript DOM Manipulation: From Basics to Advanced',
        excerpt: 'Master the DOM API and learn how to efficiently manipulate HTML elements with JavaScript.',
        category: 'JavaScript',
        author: 'Emily Rodriguez',
        date: '2025-01-16',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=500&fit=crop',
        readTime: '10 min read'
    },
    {
        id: 6,
        title: 'CSS Animations and Transitions: Create Smooth User Experiences',
        excerpt: 'Learn how to use CSS animations and transitions to enhance user interactions and engagement.',
        category: 'CSS',
        author: 'Tom Harris',
        date: '2025-01-15',
        image: 'https://images.unsplash.com/photo-1633356713697-3f84a6b81ecd?w=800&h=500&fit=crop',
        readTime: '11 min read'
    },
    {
        id: 7,
        title: 'Building Responsive Websites with Mobile-First Approach',
        excerpt: 'Discover best practices for creating responsive web designs that work on all devices.',
        category: 'Web Development',
        author: 'Lisa Thompson',
        date: '2025-01-14',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=500&fit=crop',
        readTime: '9 min read'
    },
    {
        id: 8,
        title: 'JavaScript ES6: Arrow Functions, Destructuring & More',
        excerpt: 'Explore modern JavaScript features that will make your code cleaner and more efficient.',
        category: 'JavaScript',
        author: 'Michael Chang',
        date: '2025-01-13',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=500&fit=crop',
        readTime: '13 min read'
    },
    {
        id: 9,
        title: 'HTML Forms: Creating Better User Input Experiences',
        excerpt: 'Learn how to design and validate HTML forms for optimal user experience and security.',
        category: 'HTML',
        author: 'Karen Lee',
        date: '2025-01-12',
        image: 'https://images.unsplash.com/photo-1633356713697-3f84a6b81ecd?w=800&h=500&fit=crop',
        readTime: '7 min read'
    },
    {
        id: 10,
        title: 'Web Performance: Optimize Your CSS and JavaScript',
        excerpt: 'Tips and tricks to improve your website performance and user experience.',
        category: 'Web Development',
        author: 'Robert Kim',
        date: '2025-01-11',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=500&fit=crop',
        readTime: '12 min read'
    }
];

// State
let currentCategory = 'All';

// DOM Elements
const categoryFilterButtons = document.querySelectorAll('.filter-btn');
const articlesGrid = document.getElementById('articlesGrid');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');
const newsletterForm = document.getElementById('newsletterForm');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderArticles(articles);
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    // Category Filter
    categoryFilterButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const category = e.target.dataset.category;
            filterArticles(category);
            
            // Update active button
            categoryFilterButtons.forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
        });
    });

    // Mobile Menu Toggle
    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Animate hamburger
        const spans = mobileMenuToggle.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(8px, 8px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const spans = mobileMenuToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });

    // Newsletter Form
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        if (email) {
            showNotification(`Thanks for subscribing with ${email}!`);
            newsletterForm.reset();
        }
    });

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

// Filter Articles
function filterArticles(category) {
    currentCategory = category;
    
    let filtered;
    if (category === 'All') {
        filtered = articles;
    } else {
        filtered = articles.filter(article => article.category === category);
    }
    
    // Add animation
    articlesGrid.style.opacity = '0';
    articlesGrid.style.transform = 'translateY(10px)';
    
    setTimeout(() => {
        renderArticles(filtered);
        articlesGrid.style.opacity = '1';
        articlesGrid.style.transform = 'translateY(0)';
    }, 200);
}

// Render Articles
function renderArticles(articlesToRender) {
    articlesGrid.innerHTML = '';
    
    articlesToRender.forEach((article, index) => {
        const articleCard = createArticleCard(article, index);
        articlesGrid.appendChild(articleCard);
    });
    
    // Add animation delay to each card
    document.querySelectorAll('.article-card').forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
}

// Create Article Card
function createArticleCard(article, index) {
    const card = document.createElement('div');
    card.className = 'article-card';
    
    const date = new Date(article.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
    
    card.innerHTML = `
        <img src="${article.image}" alt="${article.title}" class="article-image" onerror="this.src='https://via.placeholder.com/800x500?text=${encodeURIComponent(article.title)}'">
        <div class="article-body">
            <span class="article-category">${article.category}</span>
            <h3 class="article-title">${article.title}</h3>
            <p class="article-excerpt">${article.excerpt}</p>
            <div class="article-meta">
                <span>${article.author}</span>
                <span>${date}</span>
                <span>${article.readTime}</span>
            </div>
        </div>
    `;
    
    card.addEventListener('click', () => {
        showNotification(`Opening: ${article.title}`);
    });
    
    return card;
}

// Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background-color: #1a1f2e;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 4px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        animation: slideUp 0.3s ease-out;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease-out forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add fadeOut animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideUp {
        from {
            transform: translateY(100px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(100px);
        }
    }

    .articles-grid {
        transition: opacity 0.3s ease, transform 0.3s ease;
    }
`;
document.head.appendChild(style);

// Lazy Loading Images
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            observer.unobserve(img);
        }
    });
});

document.querySelectorAll('img').forEach(img => {
    imageObserver.observe(img);
});

// Log for debugging
console.log('[v0] Blog Expert website initialized');
console.log('[v0] Total articles:', articles.length);
console.log('[v0] Categories:', [...new Set(articles.map(a => a.category))]);
