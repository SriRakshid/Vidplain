// Global Variables
let currentUser = null;
let currentBot = 'numerical';
let isTyping = false;

// DOM Elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');
const dashboard = document.getElementById('dashboard');

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    animateOnScroll();
    startCounterAnimation();
});

// Initialize App
function initializeApp() {
    // Check if user is logged in
    const savedUser = localStorage.getItem('vidplain_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showDashboard();
    }
    
    // Setup navigation
    setupNavigation();
    
    // Initialize bot pages
    initializeBotPages();
}

// Setup Event Listeners
function setupEventListeners() {
    // Navigation
    hamburger?.addEventListener('click', toggleMobileMenu);
    
    // Smooth scrolling for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Form submissions
    document.getElementById('loginForm')?.addEventListener('submit', handleLogin);
    document.getElementById('signupForm')?.addEventListener('submit', handleSignup);
    document.getElementById('contactForm')?.addEventListener('submit', handleContactForm);
    
    // Modal close on outside click
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeAllModals();
        }
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', handleKeyboardShortcuts);
    
    // Window events
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
}

// Navigation Functions
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Modal Functions
function showLoginModal() {
    closeAllModals();
    loginModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeLoginModal() {
    loginModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function showSignupModal() {
    closeAllModals();
    signupModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeSignupModal() {
    signupModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.style.display = 'none';
    });
    document.body.style.overflow = 'auto';
}

// Authentication Functions
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Simulate login process
    showLoading('loginForm');
    
    setTimeout(() => {
        // Mock successful login
        currentUser = {
            id: 1,
            name: 'John Doe',
            email: email,
            avatar: null
        };
        
        localStorage.setItem('vidplain_user', JSON.stringify(currentUser));
        closeLoginModal();
        showDashboard();
        hideLoading('loginForm');
        showNotification('Welcome back! 🎉', 'success');
    }, 1500);
}

function handleSignup(e) {
    e.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    
    // Simulate signup process
    showLoading('signupForm');
    
    setTimeout(() => {
        // Mock successful signup
        currentUser = {
            id: 1,
            name: name,
            email: email,
            avatar: null
        };
        
        localStorage.setItem('vidplain_user', JSON.stringify(currentUser));
        closeSignupModal();
        showDashboard();
        hideLoading('signupForm');
        showNotification('Account created successfully! 🚀', 'success');
    }, 1500);
}

function logout() {
    currentUser = null;
    localStorage.removeItem('vidplain_user');
    hideDashboard();
    showNotification('Logged out successfully', 'info');
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Dashboard Functions
function showDashboard() {
    // Hide all main sections
    document.querySelectorAll('section').forEach(section => {
        section.style.display = 'none';
    });
    
    // Hide navbar
    document.querySelector('.navbar').style.display = 'none';
    
    // Show dashboard
    dashboard.classList.remove('hidden');
    dashboard.style.display = 'block';
    
    // Update user info
    if (currentUser) {
        document.getElementById('userName').textContent = currentUser.name;
    }
    
    // Load default bot page
    showBotPage('numerical');
}

function hideDashboard() {
    // Show all main sections
    document.querySelectorAll('section').forEach(section => {
        section.style.display = 'block';
    });
    
    // Show navbar
    document.querySelector('.navbar').style.display = 'block';
    
    // Hide dashboard
    dashboard.classList.add('hidden');
    dashboard.style.display = 'none';
}

// Bot Page Functions
function initializeBotPages() {
    // Create bot page templates
    createBotPageTemplate('numerical', {
        title: 'Numerical Bot',
        icon: 'fas fa-calculator',
        description: 'Your mathematical companion for complex calculations and data analysis',
        color: '#6366f1'
    });
    
    createBotPageTemplate('theoretical', {
        title: 'Theoretical Bot',
        icon: 'fas fa-book',
        description: 'Deep dive into concepts, theories, and explanations',
        color: '#ec4899'
    });
    
    createBotPageTemplate('mental-health', {
        title: 'Mental Health Bot',
        icon: 'fas fa-heart',
        description: 'Supportive companion for your mental wellness journey',
        color: '#10b981'
    });
}

function createBotPageTemplate(botId, config) {
    const botPages = {
        'numerical': {
            welcomeMessage: "Hi! I'm your Numerical Bot. I can help you with mathematical problems, data analysis, statistics, and quantitative reasoning. What would you like to work on today?",
            sampleQuestions: [
                "Solve this equation: 2x + 5 = 13",
                "Calculate the standard deviation of [1, 2, 3, 4, 5]",
                "Explain linear regression",
                "Help me with calculus derivatives"
            ]
        },
        'theoretical': {
            welcomeMessage: "Hello! I'm your Theoretical Bot. I specialize in explaining complex concepts, theories, and providing detailed explanations across various subjects. What topic would you like to explore?",
            sampleQuestions: [
                "Explain quantum physics in simple terms",
                "What is machine learning?",
                "How does photosynthesis work?",
                "Describe the theory of relativity"
            ]
        },
        'mental-health': {
            welcomeMessage: "Hi there! I'm your Mental Health Bot. I'm here to provide support, guidance, and resources for your mental wellness. I can help with stress management, mindfulness, and emotional support. How are you feeling today?",
            sampleQuestions: [
                "I'm feeling anxious, can you help?",
                "Teach me breathing exercises",
                "How can I manage stress better?",
                "I need help with sleep issues"
            ]
        }
    };
    
    const botData = botPages[botId];
    
    const botPageHTML = `
        <div id="${botId}-page" class="bot-page">
            <div class="bot-header">
                <div class="bot-avatar" style="background: ${config.color}">
                    <i class="${config.icon}"></i>
                </div>
                <div class="bot-info">
                    <h2>${config.title}</h2>
                    <p>${config.description}</p>
                </div>
            </div>
            
            <div class="chat-container">
                <div class="chat-messages" id="${botId}-messages">
                    <div class="message bot">
                        <div class="message-avatar">
                            <i class="${config.icon}"></i>
                        </div>
                        <div class="message-content">
                            ${botData.welcomeMessage}
                        </div>
                    </div>
                </div>
                
                <div class="chat-input">
                    <input type="text" id="${botId}-input" placeholder="Type your message here..." />
                    <button class="send-button" onclick="sendMessage('${botId}')">
                        <i class="fas fa-paper-plane"></i>
                        Send
                    </button>
                </div>
            </div>
            
            <div class="sample-questions">
                <h3>Try asking:</h3>
                <div class="questions-grid">
                    ${botData.sampleQuestions.map(question => 
                        `<button class="question-chip" onclick="askQuestion('${botId}', '${question}')">${question}</button>`
                    ).join('')}
                </div>
            </div>
        </div>
    `;
    
    // Store the template for later use
    window[`${botId}PageTemplate`] = botPageHTML;
}

function showBotPage(botId) {
    currentBot = botId;
    
    // Update sidebar active state
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.remove('active');
    });
    
    document.querySelector(`[onclick="showBotPage('${botId}')"]`)?.classList.add('active');
    
    // Update dashboard title
    const botConfigs = {
        'numerical': 'Numerical Bot',
        'theoretical': 'Theoretical Bot',
        'mental-health': 'Mental Health Bot'
    };
    
    document.getElementById('dashboardTitle').textContent = botConfigs[botId];
    
    // Load bot page content
    const content = document.getElementById('dashboardContent');
    content.innerHTML = window[`${botId}PageTemplate`];
    
    // Setup input event listeners
    const input = document.getElementById(`${botId}-input`);
    if (input) {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage(botId);
            }
        });
    }
}

function openBotPage(botId) {
    if (currentUser) {
        showBotPage(botId);
    } else {
        showLoginModal();
    }
}

function sendMessage(botId) {
    const input = document.getElementById(`${botId}-input`);
    const messagesContainer = document.getElementById(`${botId}-messages`);
    
    if (!input || !input.value.trim()) return;
    
    const userMessage = input.value.trim();
    input.value = '';
    
    // Add user message
    addMessage(messagesContainer, userMessage, 'user');
    
    // Show typing indicator
    showTypingIndicator(messagesContainer);
    
    // Simulate bot response
    setTimeout(() => {
        hideTypingIndicator(messagesContainer);
        const botResponse = generateBotResponse(botId, userMessage);
        addMessage(messagesContainer, botResponse, 'bot');
    }, 1500 + Math.random() * 1000);
}

function addMessage(container, text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    const botConfigs = {
        'numerical': { icon: 'fas fa-calculator', color: '#6366f1' },
        'theoretical': { icon: 'fas fa-book', color: '#ec4899' },
        'mental-health': { icon: 'fas fa-heart', color: '#10b981' }
    };
    
    const config = botConfigs[currentBot];
    
    if (sender === 'user') {
        messageDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-user"></i>
            </div>
            <div class="message-content">${text}</div>
        `;
    } else {
        messageDiv.innerHTML = `
            <div class="message-avatar">
                <i class="${config.icon}"></i>
            </div>
            <div class="message-content">${text}</div>
        `;
    }
    
    container.appendChild(messageDiv);
    container.scrollTop = container.scrollHeight;
}

function showTypingIndicator(container) {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot typing-indicator';
    typingDiv.id = 'typing-indicator';
    
    const botConfigs = {
        'numerical': { icon: 'fas fa-calculator' },
        'theoretical': { icon: 'fas fa-book' },
        'mental-health': { icon: 'fas fa-heart' }
    };
    
    const config = botConfigs[currentBot];
    
    typingDiv.innerHTML = `
        <div class="message-avatar">
            <i class="${config.icon}"></i>
        </div>
        <div class="message-content">
            <div class="typing-dots">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    
    container.appendChild(typingDiv);
    container.scrollTop = container.scrollHeight;
}

function hideTypingIndicator(container) {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function generateBotResponse(botId, userMessage) {
    const responses = {
        'numerical': [
            "Let me solve that mathematical problem for you. Here's the step-by-step solution...",
            "I can help you with that calculation. Let me break it down for you...",
            "That's an interesting math problem! Here's how I would approach it...",
            "I'll analyze this data and provide you with the solution...",
            "Let me calculate this for you using the appropriate mathematical methods..."
        ],
        'theoretical': [
            "That's a fascinating concept! Let me explain it in detail...",
            "I'd be happy to help you understand this theory. Here's my explanation...",
            "This is an excellent question that touches on some deep theoretical concepts...",
            "Let me break down this complex topic into understandable parts...",
            "I can provide you with a comprehensive explanation of this concept..."
        ],
        'mental-health': [
            "I understand how you're feeling. Let me help you work through this...",
            "That sounds challenging. Here are some strategies that might help...",
            "I'm here to support you. Let's explore some coping techniques...",
            "It's completely normal to feel this way. Here's what I recommend...",
            "Thank you for sharing that with me. Let's work together on this..."
        ]
    };
    
    const botResponses = responses[botId];
    const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
    
    // Add some contextual responses based on keywords
    const lowerMessage = userMessage.toLowerCase();
    
    if (botId === 'numerical') {
        if (lowerMessage.includes('equation') || lowerMessage.includes('solve')) {
            return "I'll solve this equation step by step. First, let me identify the variables and constants...";
        }
        if (lowerMessage.includes('statistics') || lowerMessage.includes('data')) {
            return "For statistical analysis, I'll help you calculate the relevant measures. Let me start with the basic statistics...";
        }
        if (lowerMessage.includes('calculus') || lowerMessage.includes('derivative')) {
            return "Calculus problems require careful analysis. Let me show you the derivative using the appropriate rules...";
        }
    }
    
    if (botId === 'theoretical') {
        if (lowerMessage.includes('explain') || lowerMessage.includes('what is')) {
            return "Let me provide you with a comprehensive explanation of this concept, starting with the fundamentals...";
        }
        if (lowerMessage.includes('theory') || lowerMessage.includes('concept')) {
            return "This is a complex theory with several key components. Let me break it down systematically...";
        }
    }
    
    if (botId === 'mental-health') {
        if (lowerMessage.includes('anxious') || lowerMessage.includes('anxiety')) {
            return "Anxiety can be overwhelming, but there are effective techniques to manage it. Let's start with some breathing exercises...";
        }
        if (lowerMessage.includes('stress') || lowerMessage.includes('stressed')) {
            return "Stress management is crucial for mental wellness. Here are some proven strategies to help you cope...";
        }
        if (lowerMessage.includes('sleep') || lowerMessage.includes('insomnia')) {
            return "Sleep issues can significantly impact your well-being. Let me share some techniques for better sleep hygiene...";
        }
    }
    
    return randomResponse + " " + generateDetailedResponse(botId, userMessage);
}

function generateDetailedResponse(botId, userMessage) {
    // Add more detailed responses based on the bot type
    const detailedResponses = {
        'numerical': "Would you like me to show you alternative methods or explain any specific steps in more detail?",
        'theoretical': "Is there a particular aspect of this concept you'd like me to elaborate on?",
        'mental-health': "Remember, I'm here to support you. Would you like to explore any specific coping strategies?"
    };
    
    return detailedResponses[botId] || "Is there anything specific you'd like me to clarify or expand on?";
}

function askQuestion(botId, question) {
    const input = document.getElementById(`${botId}-input`);
    if (input) {
        input.value = question;
        sendMessage(botId);
    }
}

// Animation Functions
function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, {
        threshold: 0.1
    });
    
    document.querySelectorAll('.bot-card, .about-feature, .tech-item').forEach(el => {
        observer.observe(el);
    });
}

function startCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    });
    
    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
    const target = parseInt(element.dataset.target);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString();
    }, 16);
}

// Utility Functions
function showLoading(formId) {
    const form = document.getElementById(formId);
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
        submitBtn.innerHTML = '<div class="loading"></div> Processing...';
        submitBtn.disabled = true;
    }
}

function hideLoading(formId) {
    const form = document.getElementById(formId);
    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
        const originalText = formId === 'loginForm' ? 
            '<i class="fas fa-sign-in-alt"></i> Login' : 
            '<i class="fas fa-user-plus"></i> Create Account';
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

function getNotificationIcon(type) {
    const icons = {
        'success': 'check-circle',
        'error': 'exclamation-circle',
        'warning': 'exclamation-triangle',
        'info': 'info-circle'
    };
    return icons[type] || 'info-circle';
}

function handleContactForm(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Simulate form submission
    showLoading('contactForm');
    
    setTimeout(() => {
        hideLoading('contactForm');
        showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
        document.getElementById('contactForm').reset();
    }, 1500);
}

function handleKeyboardShortcuts(e) {
    // Escape key to close modals
    if (e.key === 'Escape') {
        closeAllModals();
    }
    
    // Ctrl/Cmd + K to focus search (if implemented)
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        // Focus search input if available
        const searchInput = document.querySelector('input[type="search"]');
        if (searchInput) {
            searchInput.focus();
        }
    }
}

function handleScroll() {
    const navbar = document.querySelector('.navbar');
    const scrollY = window.scrollY;
    
    if (scrollY > 100) {
        navbar.style.background = 'rgba(15, 15, 35, 0.95)';
    } else {
        navbar.style.background = 'rgba(15, 15, 35, 0.8)';
    }
}

function handleResize() {
    // Close mobile menu on resize
    if (window.innerWidth > 768) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
}

// Dashboard specific functions
function toggleNotifications() {
    showNotification('You have 3 new notifications', 'info');
}

function toggleSettings() {
    showNotification('Settings panel coming soon!', 'info');
}

// Add CSS for notifications
const notificationStyles = `
    .notification {
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--bg-secondary);
        border: 1px solid var(--border-color);
        border-radius: var(--border-radius);
        padding: 1rem;
        z-index: 3000;
        transform: translateX(400px);
        transition: var(--transition);
        min-width: 300px;
        box-shadow: var(--shadow-lg);
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification-success {
        border-left: 4px solid var(--success-color);
    }
    
    .notification-error {
        border-left: 4px solid var(--error-color);
    }
    
    .notification-warning {
        border-left: 4px solid var(--warning-color);
    }
    
    .notification-info {
        border-left: 4px solid var(--primary-color);
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        color: var(--text-primary);
    }
    
    .notification-content i {
        font-size: 1.25rem;
    }
    
    .notification-success .notification-content i {
        color: var(--success-color);
    }
    
    .notification-error .notification-content i {
        color: var(--error-color);
    }
    
    .notification-warning .notification-content i {
        color: var(--warning-color);
    }
    
    .notification-info .notification-content i {
        color: var(--primary-color);
    }
    
    .typing-dots {
        display: flex;
        gap: 4px;
    }
    
    .typing-dots span {
        width: 8px;
        height: 8px;
        background: var(--primary-color);
        border-radius: 50%;
        animation: typing 1.4s infinite ease-in-out;
    }
    
    .typing-dots span:nth-child(1) {
        animation-delay: -0.32s;
    }
    
    .typing-dots span:nth-child(2) {
        animation-delay: -0.16s;
    }
    
    @keyframes typing {
        0%, 80%, 100% {
            transform: scale(0);
        }
        40% {
            transform: scale(1);
        }
    }
    
    .sample-questions {
        margin-top: 2rem;
        padding-top: 2rem;
        border-top: 1px solid var(--border-color);
    }
    
    .sample-questions h3 {
        color: var(--text-primary);
        margin-bottom: 1rem;
        font-size: 1.125rem;
    }
    
    .questions-grid {
        display: flex;
        flex-wrap: wrap;
        gap: 0.75rem;
    }
    
    .question-chip {
        background: var(--bg-glass);
        border: 1px solid var(--border-color);
        border-radius: 20px;
        padding: 0.5rem 1rem;
        color: var(--text-secondary);
        cursor: pointer;
        transition: var(--transition);
        font-size: 0.875rem;
    }
    
    .question-chip:hover {
        background: var(--primary-color);
        color: white;
        border-color: var(--primary-color);
        transform: translateY(-2px);
    }
    
    .animate-in {
        animation: slideInUp 0.6s ease-out forwards;
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

// Inject notification styles
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);
