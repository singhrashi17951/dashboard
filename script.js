// Keep the SAME attractive JavaScript from the first version
// All the interactive features, animations, notifications remain EXACTLY THE SAME
// Just add the atomic structure comments

// Atomic Data Store
const AppState = {
    users: [
        {name: "Alice Johnson", role: "Administrator", email:"alice@example.com", department: "IT", avatar: "👩‍💼"},
        {name: "Bob Smith", role: "Content Editor", email:"bob@example.com", department: "Marketing", avatar: "👨‍💻"},
        {name: "Charlie Brown", role: "Viewer", email:"charlie@example.com", department: "Student", avatar: "👨‍🎓"},
        {name: "David Wilson", role: "Manager", email:"david@example.com", department: "Operations", avatar: "👨‍💼"},
        {name: "Eva Davis", role: "Developer", email:"eva@example.com", department: "Engineering", avatar: "👩‍🔧"}
    ],
    currentTheme: 'blue',
    theme: 'light'
};

// Rest of the ATTRACTIVE JavaScript code remains EXACTLY THE SAME
// Mobile menu, animations, notifications, user cycling, etc.

// Mobile menu toggle
function toggleMenu() {
    const menu = document.getElementById("mobileMenu");
    menu.classList.toggle("active");
}

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Theme toggle with persistence
const themeSelect = document.getElementById("themeSelect");
const savedTheme = localStorage.getItem("theme") || 'light';

function applyTheme(theme) {
    if (theme === 'dark') {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
    themeSelect.value = theme;
    localStorage.setItem("theme", theme);
}

applyTheme(savedTheme);

themeSelect.addEventListener("change", (e) => {
    applyTheme(e.target.value);
});

// Change color theme
function changeTheme(color) {
    AppState.currentTheme = color;
    document.documentElement.style.setProperty('--primary-blue', getThemeColor(color));
    showNotification(`🎨 Theme changed to ${color}!`);
}

function getThemeColor(color) {
    const colors = {
        blue: '#3b82f6',
        green: '#10b981',
        purple: '#8b5cf6'
    };
    return colors[color] || colors.blue;
}

// Animated stats
const stats = [
    {id: "statUsers", value: 2456},
    {id: "statRevenue", value: 24600},
    {id: "statOrders", value: 1234}
];

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 20);
}

stats.forEach(stat => {
    animateCounter(document.getElementById(stat.id), stat.value);
});

// Interactive stat animation
function animateStat(statId) {
    const element = document.getElementById(statId);
    element.classList.add('animate-bounce');
    setTimeout(() => {
        element.classList.remove('animate-bounce');
    }, 1000);
}

// Users array
let userIndex = 0;
const userCard = document.getElementById("userCard");

function renderUser() {
    const user = AppState.users[userIndex];
    userCard.innerHTML = `
        <div class="flex items-center gap-6">
            <div class="text-6xl">${user.avatar}</div>
            <div class="flex-1">
                <h3 class="font-bold text-2xl mb-2" style="background: linear-gradient(135deg, var(--primary-blue), var(--primary-purple)); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">${user.name}</h3>
                <div class="space-y-2">
                    <p class="text-lg"><span class="font-semibold">Role:</span> ${user.role}</p>
                    <p class="text-lg"><span class="font-semibold">Department:</span> ${user.department}</p>
                    <p class="text-lg"><span class="font-semibold">Email:</span> ${user.email}</p>
                </div>
            </div>
        </div>
        <div class="absolute top-4 right-4">
            <span class="px-3 py-1 rounded-full text-sm font-semibold" style="background: var(--bg-secondary); color: var(--text-primary);">
                ${userIndex + 1}/${AppState.users.length}
            </span>
        </div>
    `;
}

function nextUser() { 
    userIndex = (userIndex + 1) % AppState.users.length; 
    renderUser(); 
}

function prevUser() { 
    userIndex = (userIndex - 1 + AppState.users.length) % AppState.users.length; 
    renderUser(); 
}

// User Spotlight click
userCard.addEventListener("click", () => {
    const user = AppState.users[userIndex];
    showNotification(`👤 Viewing ${user.name}'s profile`);
});

// News ticker interactions
const newsTicker = document.getElementById("newsTicker");
newsTicker.querySelectorAll(".news-item").forEach(item => {
    item.addEventListener("click", () => {
        showNotification(`📰 ${item.dataset.news}`);
    });
});

// Logo rotation animation
function rotateLogo() {
    const logo = document.querySelector('.logo');
    logo.style.transform = 'rotate(360deg)';
    
    setTimeout(() => {
        logo.style.transform = 'rotate(0deg)';
        showNotification('🔄 Dashboard refreshed!');
    }, 600);
}

// Notification system
function showNotification(message) {
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notificationText');
    
    notificationText.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Initialize
renderUser();

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') nextUser();
    if (e.key === 'ArrowLeft') prevUser();
    if (e.key === 'r' || e.key === 'R') rotateLogo();
});