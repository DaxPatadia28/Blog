// Account page JavaScript functionality

document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    loadUserProfile();
    loadUserBlogs();
    setupEventListeners();
});

// Authentication check
function checkAuth() {
    const token = localStorage.getItem('authToken');
    if (!token) {
        window.location.href = 'login.html';
        return;
    }
}

// Load user profile data
function loadUserProfile() {
    const userData = getCurrentUser();
    if (userData) {
        document.getElementById('fullName').value = userData.name || 'John Doe';
        document.getElementById('email').value = userData.email || 'john@example.com';
        document.getElementById('bio').value = userData.bio || 'Web developer and tech enthusiast who loves sharing knowledge through writing.';
    }
}

// Load user's blogs
function loadUserBlogs() {
    const myBlogsGrid = document.getElementById('myBlogsGrid');
    
    // Sample user blogs data - replace with actual API call
    const userBlogs = [
        {
            id: 1,
            title: 'Getting Started with Web Development',
            category: 'Programming',
            status: 'published',
            date: '2024-01-15',
            views: 245,
            likes: 18
        },
        {
            id: 2,
            title: 'Modern CSS Techniques',
            category: 'Design',
            status: 'published',
            date: '2024-01-10',
            views: 189,
            likes: 12
        },
        {
            id: 3,
            title: 'JavaScript Best Practices',
            category: 'Programming',
            status: 'draft',
            date: '2024-01-08',
            views: 0,
            likes: 0
        }
    ];
    
    displayUserBlogs(userBlogs);
}

// Display user's blogs
function displayUserBlogs(blogs) {
    const myBlogsGrid = document.getElementById('myBlogsGrid');
    myBlogsGrid.innerHTML = '';
    
    if (blogs.length === 0) {
        myBlogsGrid.innerHTML = `
            <div class="no-blogs">
                <i class="fas fa-edit"></i>
                <h3>No blogs yet</h3>
                <p>Start writing your first blog post!</p>
            </div>
        `;
        return;
    }
    
    blogs.forEach(blog => {
        const blogCard = document.createElement('div');
        blogCard.className = 'blog-card user-blog-card';
        
        const formattedDate = new Date(blog.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        const statusBadge = blog.status === 'published' ? 
            '<span class="status-badge published">Published</span>' : 
            '<span class="status-badge draft">Draft</span>';
        
        blogCard.innerHTML = `
            <div class="blog-header">
                <h3 class="blog-title">${blog.title}</h3>
                <div class="blog-meta">
                    <span class="blog-category">
                        <i class="fas fa-tag"></i>
                        ${blog.category}
                    </span>
                    <span class="blog-date">
                        <i class="fas fa-calendar"></i>
                        ${formattedDate}
                    </span>
                    ${statusBadge}
                </div>
            </div>
            <div class="blog-stats">
                <span class="stat">
                    <i class="fas fa-eye"></i>
                    ${blog.views} views
                </span>
                <span class="stat">
                    <i class="fas fa-heart"></i>
                    ${blog.likes} likes
                </span>
            </div>
            <div class="blog-actions">
                <button class="btn btn-primary btn-sm" onclick="editBlog(${blog.id})">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn btn-secondary btn-sm" onclick="viewBlog(${blog.id})">
                    <i class="fas fa-eye"></i> View
                </button>
                <button class="btn btn-danger btn-sm" onclick="deleteBlog(${blog.id})">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        `;
        
        myBlogsGrid.appendChild(blogCard);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    logoutBtn.addEventListener('click', logout);
    
    // Profile form submission
    const profileForm = document.getElementById('profileForm');
    profileForm.addEventListener('submit', handleProfileUpdate);
    
    // Blog form submission
    const blogForm = document.getElementById('blogForm');
    blogForm.addEventListener('submit', handleBlogCreation);
    
    // Preview button
    const previewBtn = document.getElementById('previewBtn');
    previewBtn.addEventListener('click', previewBlog);
    
    // Filter blogs dropdown
    const filterSelect = document.getElementById('filterBlogs');
    filterSelect.addEventListener('click', (e) => {
        filterUserBlogs(e.target.value);
    });
}

// Handle profile update
function handleProfileUpdate(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const profileData = {
        name: formData.get('fullName'),
        email: formData.get('email'),
        bio: formData.get('bio')
    };
    
    // Update user data in localStorage
    const currentUser = getCurrentUser() || {};
    const updatedUser = { ...currentUser, ...profileData };
    localStorage.setItem('userData', JSON.stringify(updatedUser));
    
    showSuccess('Profile updated successfully!');
}

// Handle blog creation
function handleBlogCreation(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const blogData = {
        title: formData.get('blogTitle'),
        category: formData.get('blogCategory'),
        content: formData.get('blogContent'),
        tags: formData.get('blogTags').split(',').map(tag => tag.trim()).filter(tag => tag),
        status: 'published',
        date: new Date().toISOString().split('T')[0],
        author: getCurrentUser()?.name || 'Anonymous'
    };
    
    // Validate required fields
    if (!blogData.title || !blogData.category || !blogData.content) {
        showError('Please fill in all required fields');
        return;
    }
    
    // Save blog (replace with actual API call)
    saveBlog(blogData);
    
    // Reset form
    e.target.reset();
    
    showSuccess('Blog published successfully!');
    
    // Reload user blogs
    loadUserBlogs();
}

// Save blog (placeholder for API integration)
function saveBlog(blogData) {
    // Get existing blogs from localStorage or initialize empty array
    const existingBlogs = JSON.parse(localStorage.getItem('userBlogs') || '[]');
    
    // Add new blog with unique ID
    const newBlog = {
        ...blogData,
        id: Date.now(),
        views: 0,
        likes: 0
    };
    
    existingBlogs.push(newBlog);
    localStorage.setItem('userBlogs', JSON.stringify(existingBlogs));
    
    console.log('Blog saved:', newBlog);
}

// Preview blog
function previewBlog() {
    const title = document.getElementById('blogTitle').value;
    const content = document.getElementById('blogContent').value;
    
    if (!title || !content) {
        showError('Please fill in title and content to preview');
        return;
    }
    
    // Create preview modal
    const modal = document.createElement('div');
    modal.className = 'preview-modal';
    modal.innerHTML = `
        <div class="preview-content">
            <div class="preview-header">
                <h2>Blog Preview</h2>
                <button class="close-btn" onclick="this.parentElement.parentElement.parentElement.remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="preview-body">
                <h1>${title}</h1>
                <div class="preview-meta">
                    <span>By ${getCurrentUser()?.name || 'Anonymous'}</span>
                    <span>${new Date().toLocaleDateString()}</span>
                </div>
                <div class="preview-text">
                    ${content.replace(/\n/g, '<br>')}
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// Edit blog
function editBlog(blogId) {
    // Navigate to blog edit page or show edit modal
    alert(`Edit blog with ID: ${blogId}\nThis would open the blog editor.`);
}

// View blog
function viewBlog(blogId) {
    // Navigate to blog detail page
    alert(`View blog with ID: ${blogId}\nThis would navigate to the blog detail page.`);
}

// Delete blog
function deleteBlog(blogId) {
    if (confirm('Are you sure you want to delete this blog? This action cannot be undone.')) {
        // Remove blog from localStorage
        const existingBlogs = JSON.parse(localStorage.getItem('userBlogs') || '[]');
        const updatedBlogs = existingBlogs.filter(blog => blog.id !== blogId);
        localStorage.setItem('userBlogs', JSON.stringify(updatedBlogs));
        
        showSuccess('Blog deleted successfully!');
        loadUserBlogs();
    }
}

// Filter user blogs
function filterUserBlogs(status) {
    console.log(`Filtering blogs by status: ${status}`);
    // Implementation for filtering blogs
    loadUserBlogs(); // Reload with filter applied
}

// Logout function
function logout() {
    clearAuthData();
    window.location.href = 'login.html';
}

// Add CSS for account page specific styles
const accountStyles = `
    .account-content {
        padding: 60px 0;
        background: #f8f9fa;
    }
    
    .account-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 30px;
        margin-bottom: 50px;
    }
    
    .account-card {
        background: white;
        border-radius: 12px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.08);
        overflow: hidden;
    }
    
    .form-actions {
        display: flex;
        gap: 15px;
        margin-top: 20px;
    }
    
    .btn-secondary {
        background: #6c757d;
        color: white;
    }
    
    .btn-secondary:hover {
        background: #5a6268;
    }
    
    .btn-danger {
        background: #dc3545;
        color: white;
    }
    
    .btn-danger:hover {
        background: #c82333;
    }
    
    .btn-sm {
        padding: 8px 16px;
        font-size: 0.9rem;
    }
    
    .my-blogs-section {
        background: white;
        border-radius: 12px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.08);
        overflow: hidden;
    }
    
    .my-blogs-grid {
        padding: 25px;
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
        gap: 25px;
    }
    
    .user-blog-card {
        border: 1px solid #e9ecef;
    }
    
    .blog-stats {
        display: flex;
        gap: 20px;
        margin-bottom: 15px;
        font-size: 0.9rem;
        color: #666;
    }
    
    .stat {
        display: flex;
        align-items: center;
        gap: 5px;
    }
    
    .status-badge {
        padding: 4px 8px;
        border-radius: 12px;
        font-size: 0.8rem;
        font-weight: 500;
    }
    
    .status-badge.published {
        background: #d4edda;
        color: #155724;
    }
    
    .status-badge.draft {
        background: #fff3cd;
        color: #856404;
    }
    
    .no-blogs {
        text-align: center;
        padding: 60px 20px;
        color: #666;
    }
    
    .no-blogs i {
        font-size: 3rem;
        color: #ddd;
        margin-bottom: 20px;
    }
    
    .preview-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    }
    
    .preview-content {
        background: white;
        border-radius: 12px;
        max-width: 800px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
    }
    
    .preview-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 20px 25px;
        border-bottom: 1px solid #eee;
    }
    
    .preview-header h2 {
        margin: 0;
        color: #333;
    }
    
    .close-btn {
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        color: #666;
    }
    
    .preview-body {
        padding: 25px;
    }
    
    .preview-body h1 {
        margin-bottom: 15px;
        color: #333;
    }
    
    .preview-meta {
        display: flex;
        gap: 20px;
        margin-bottom: 30px;
        color: #666;
        font-size: 0.9rem;
    }
    
    .preview-text {
        line-height: 1.8;
        color: #333;
    }
    
    @media (max-width: 768px) {
        .account-grid {
            grid-template-columns: 1fr;
        }
        
        .form-actions {
            flex-direction: column;
        }
        
        .my-blogs-grid {
            grid-template-columns: 1fr;
        }
    }
`;

// Add styles to document
const styleSheet = document.createElement('style');
styleSheet.textContent = accountStyles;
document.head.appendChild(styleSheet); 