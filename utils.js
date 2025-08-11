// Utility functions for the blog application

// Initialize sample data for testing
function initializeSampleData() {
    // Check if sample data already exists
    if (localStorage.getItem('sampleDataInitialized')) {
        return;
    }
    
    // Sample users
    const sampleUsers = [
        {
            name: 'John Doe',
            email: 'john@example.com',
            password: 'password123',
            bio: 'Web developer and tech enthusiast who loves sharing knowledge through writing.',
            createdAt: '2024-01-01T00:00:00.000Z'
        },
        {
            name: 'Jane Smith',
            email: 'jane@example.com',
            password: 'password123',
            bio: 'Frontend developer passionate about creating beautiful user experiences.',
            createdAt: '2024-01-02T00:00:00.000Z'
        },
        {
            name: 'Mike Johnson',
            email: 'mike@example.com',
            password: 'password123',
            bio: 'Full-stack developer with expertise in modern web technologies.',
            createdAt: '2024-01-03T00:00:00.000Z'
        },
        {
            name: 'Sarah Wilson',
            email: 'sarah@example.com',
            password: 'password123',
            bio: 'UI/UX designer focused on creating intuitive and accessible interfaces.',
            createdAt: '2024-01-04T00:00:00.000Z'
        },
        {
            name: 'David Brown',
            email: 'david@example.com',
            password: 'password123',
            bio: 'Backend developer specializing in scalable architecture and performance optimization.',
            createdAt: '2024-01-05T00:00:00.000Z'
        }
    ];
    
    // Sample blogs
    const sampleBlogs = [
        {
            id: 1,
            title: 'Getting Started with Web Development',
            author: 'John Doe',
            authorEmail: 'john@example.com',
            date: '2024-01-15',
            category: 'Programming',
            content: 'Web development is an exciting journey that combines creativity with technical skills. In this comprehensive guide, we\'ll explore the fundamentals of HTML, CSS, and JavaScript to help you build amazing websites.',
            snippet: 'Learn the fundamentals of HTML, CSS, and JavaScript to build amazing websites. This comprehensive guide will take you from beginner to confident developer.',
            tags: ['web development', 'html', 'css', 'javascript'],
            views: 245,
            likes: 18,
            status: 'published'
        },
        {
            id: 2,
            title: 'Modern JavaScript Best Practices',
            author: 'Jane Smith',
            authorEmail: 'jane@example.com',
            date: '2024-01-12',
            category: 'Programming',
            content: 'JavaScript has evolved significantly over the years. Modern JavaScript offers powerful features that can make your code more readable, maintainable, and efficient.',
            snippet: 'Discover the latest JavaScript features and how to use them effectively in your projects. From ES6+ features to modern frameworks.',
            tags: ['javascript', 'es6', 'best practices', 'modern js'],
            views: 189,
            likes: 12,
            status: 'published'
        },
        {
            id: 3,
            title: 'Building Responsive Designs',
            author: 'Mike Johnson',
            authorEmail: 'mike@example.com',
            date: '2024-01-10',
            category: 'Design',
            content: 'Responsive design is no longer optional in today\'s multi-device world. Learn how to create websites that look great on all screen sizes.',
            snippet: 'Create beautiful, responsive websites that work on all devices. Learn CSS Grid, Flexbox, and mobile-first design principles.',
            tags: ['responsive design', 'css grid', 'flexbox', 'mobile-first'],
            views: 156,
            likes: 9,
            status: 'published'
        },
        {
            id: 4,
            title: 'The Future of Web Development',
            author: 'Sarah Wilson',
            authorEmail: 'sarah@example.com',
            date: '2024-01-08',
            category: 'Technology',
            content: 'The web development landscape is constantly evolving. From AI-powered tools to WebAssembly, the future holds exciting possibilities.',
            snippet: 'Explore emerging technologies and trends that are shaping the future of web development. From AI to WebAssembly.',
            tags: ['future', 'ai', 'webassembly', 'trends'],
            views: 134,
            likes: 7,
            status: 'published'
        },
        {
            id: 5,
            title: 'Optimizing Website Performance',
            author: 'David Brown',
            authorEmail: 'david@example.com',
            date: '2024-01-05',
            category: 'Performance',
            content: 'Website performance is crucial for user experience and SEO. Learn techniques to improve loading speed and overall performance.',
            snippet: 'Learn techniques to improve your website\'s loading speed and overall performance. Speed matters for user experience and SEO.',
            tags: ['performance', 'optimization', 'speed', 'seo'],
            views: 98,
            likes: 5,
            status: 'published'
        },
        {
            id: 6,
            title: 'CSS Grid vs Flexbox: When to Use What',
            author: 'John Doe',
            authorEmail: 'john@example.com',
            date: '2024-01-03',
            category: 'CSS',
            content: 'Both CSS Grid and Flexbox are powerful layout tools, but they serve different purposes. Understanding when to use each is key to creating effective layouts.',
            snippet: 'Understanding the differences between CSS Grid and Flexbox, and when to use each layout system for optimal results.',
            tags: ['css grid', 'flexbox', 'layout', 'css'],
            views: 87,
            likes: 4,
            status: 'published'
        }
    ];
    
    // Save sample data to localStorage
    localStorage.setItem('users', JSON.stringify(sampleUsers));
    localStorage.setItem('allBlogs', JSON.stringify(sampleBlogs));
    localStorage.setItem('sampleDataInitialized', 'true');
    
    console.log('Sample data initialized successfully!');
    console.log('You can now login with any of these accounts:');
    sampleUsers.forEach(user => {
        console.log(`Email: ${user.email}, Password: ${user.password}`);
    });
}

// Clear all data (for testing purposes)
function clearAllData() {
    localStorage.clear();
    console.log('All data cleared successfully!');
}

// Initialize sample data when the script loads
if (typeof window !== 'undefined') {
    // Initialize sample data on page load
    document.addEventListener('DOMContentLoaded', function() {
        initializeSampleData();
    });
}
