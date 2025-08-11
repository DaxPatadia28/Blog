// Dashboard JavaScript functionality

// Check authentication on page load
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    initializeCarousel();
    loadUsers();
    loadBlogs();
    setupEventListeners();
});

// Authentication check
function checkAuth() {
    const token = localStorage.getItem('authToken');
    if (!token) {
        window.location.href = 'login.html';
        return;
    }
    
    // Optional: Verify token with backend
    // verifyToken(token);
}

// Carousel functionality
function initializeCarousel() {
    const carousel = document.getElementById('featuredCarousel');
    const container = carousel.querySelector('.carousel-container');
    const slides = carousel.querySelectorAll('.carousel-slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('carouselDots');
    
    let currentSlide = 0;
    const totalSlides = slides.length;
    
    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });
    
    function updateCarousel() {
        container.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        // Update active slide
        slides.forEach((slide, index) => {
            slide.classList.toggle('active', index === currentSlide);
        });
        
        // Update dots
        const dots = dotsContainer.querySelectorAll('.dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
    }
    
    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateCarousel();
    }
    
    function goToSlide(index) {
        currentSlide = index;
        updateCarousel();
    }
    
    // Event listeners
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    
    // Auto-advance carousel
    setInterval(nextSlide, 5000);
}

// Load and display users
function loadUsers() {
    const usersList = document.getElementById('usersList');
    
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    usersList.innerHTML = '';
    
    if (users.length === 0) {
        usersList.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">No users found.</p>';
        return;
    }
    
    users.forEach(user => {
        const userItem = document.createElement('div');
        userItem.className = 'user-item';
        
        const initials = user.name ? user.name.split(' ').map(n => n[0]).join('') : user.email[0].toUpperCase();
        
        userItem.innerHTML = `
            <div class="user-avatar">${initials}</div>
            <div class="user-info">
                <h4>${user.name || user.email}</h4>
                <p>${user.email}</p>
            </div>
        `;
        
        usersList.appendChild(userItem);
    });
}

// Load and display blogs
function loadBlogs() {
    const blogsGrid = document.getElementById('blogsGrid');
    
    // Get blogs from localStorage
    const blogs = JSON.parse(localStorage.getItem('allBlogs') || '[]');
    
    if (blogs.length === 0) {
        blogsGrid.innerHTML = '<p style="text-align: center; color: #666; padding: 40px; grid-column: 1 / -1;">No blogs found. Be the first to create one!</p>';
        return;
    }
    
    displayBlogs(blogs);
}

// Display blogs in the grid
function displayBlogs(blogs) {
    const blogsGrid = document.getElementById('blogsGrid');
    blogsGrid.innerHTML = '';
    
    blogs.forEach(blog => {
        const blogCard = document.createElement('div');
        blogCard.className = 'blog-card';
        
        const formattedDate = new Date(blog.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        blogCard.innerHTML = `
            <div class="blog-header">
                <h3 class="blog-title">${blog.title}</h3>
                <div class="blog-meta">
                    <span class="blog-author">
                        <i class="fas fa-user"></i>
                        ${blog.author}
                    </span>
                    <span class="blog-date">
                        <i class="fas fa-calendar"></i>
                        ${formattedDate}
                    </span>
                </div>
            </div>
            <p class="blog-snippet">${blog.snippet}</p>
            <div class="blog-actions">
                <button class="read-more-btn" onclick="viewBlog(${blog.id})">
                    Read More
                </button>
            </div>
        `;
        
        blogsGrid.appendChild(blogCard);
    });
}

// View full blog
function viewBlog(blogId) {
    // Navigate to blog detail page or show modal
    // For now, we'll show an alert
    alert(`Viewing blog with ID: ${blogId}\nThis would navigate to a blog detail page.`);
    
    // Future implementation:
    // window.location.href = `blog-detail.html?id=${blogId}`;
}

// Sort blogs
function sortBlogs(criteria) {
    // Implementation for sorting blogs
    console.log(`Sorting blogs by: ${criteria}`);
    // Reload blogs with sorting applied
    loadBlogs();
}

// Setup event listeners
function setupEventListeners() {
    // Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    logoutBtn.addEventListener('click', logout);
    
    // Sort blogs dropdown
    const sortSelect = document.getElementById('sortBlogs');
    sortSelect.addEventListener('change', (e) => {
        sortBlogs(e.target.value);
    });
    
    // Navigation active state
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Logout function
function logout() {
    // Clear authentication data
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    
    // Redirect to login page
    window.location.href = 'login.html';
}

// Utility functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function truncateText(text, maxLength = 150) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

// API functions (to be implemented with actual backend)
async function fetchUsers() {
    try {
        const response = await fetch('/api/users', {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('authToken')}`
            }
        });
        
        if (!response.ok) throw new Error('Failed to fetch users');
        
        return await response.json();
    } catch (error) {
        console.error('Error fetching users:', error);
        return [];
    }
}

async function fetchBlogs() {
    try {
        const response = await fetch('/api/blogs', {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('authToken')}`
            }
        });
        
        if (!response.ok) throw new Error('Failed to fetch blogs');
        
        return await response.json();
    } catch (error) {
        console.error('Error fetching blogs:', error);
        return [];
    }
}

// Error handling
function showError(message) {
    // Create and show error notification
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-notification';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #f44336;
        color: white;
        padding: 15px 20px;
        border-radius: 6px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(errorDiv);
    
    // Remove after 5 seconds
    setTimeout(() => {
        errorDiv.remove();
    }, 5000);
}

// Success notification
function showSuccess(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-notification';
    successDiv.textContent = message;
    successDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4caf50;
        color: white;
        padding: 15px 20px;
        border-radius: 6px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

// Add CSS animation for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);
