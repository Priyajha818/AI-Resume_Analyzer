document.addEventListener('DOMContentLoaded', () => {
    // Select Elements
    const dropZone = () => document.getElementById('drop-zone');
    const fileInput = () => document.getElementById('file-input');
    const btnBrowse = () => document.getElementById('btn-browse');
    const loadingOverlay = document.getElementById('loading-overlay');
    const themeToggle = document.getElementById('theme-toggle');
    const sidebarItems = document.querySelectorAll('.nav-item');
    const appViewport = document.getElementById('app-viewport');
    const views = document.querySelectorAll('.view');
    const btnBackToUpload = document.getElementById('btn-back-to-upload');
    const scoreNumber = document.getElementById('score-number');

    // 1. Theme Logic
    let isDarkMode = false;
    const settingsThemeToggle = document.getElementById('settings-theme-toggle');

    function toggleTheme() {
        isDarkMode = !isDarkMode;
        document.body.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');

        // Update both icons
        const mainIcon = themeToggle.querySelector('i');
        const settingsIcon = settingsThemeToggle ? settingsThemeToggle.querySelector('i') : null;

        if (mainIcon) mainIcon.className = isDarkMode ? 'fas fa-sun' : 'fas fa-moon';
        if (settingsIcon) settingsIcon.className = isDarkMode ? 'fas fa-sun' : 'fas fa-moon';

        // Add a subtle bounce animation on toggle
        themeToggle.animate([
            { transform: 'scale(1)' },
            { transform: 'scale(1.3)' },
            { transform: 'scale(1)' }
        ], { duration: 300 });
    }

    themeToggle.addEventListener('click', toggleTheme);
    if (settingsThemeToggle) settingsThemeToggle.addEventListener('click', toggleTheme);

    // 2. Navigation Logic
    sidebarItems.forEach(item => {
        item.addEventListener('click', () => {
            // Update Active State
            sidebarItems.forEach(btn => btn.classList.remove('active'));
            item.classList.add('active');

            // Switch View
            const viewId = `view-${item.id.replace('nav-', '')}`;
            switchView(viewId);

            // Interaction visual feedback
            item.animate([
                { background: 'rgba(223, 31, 155, 0.2)' },
                { background: 'transparent' }
            ], { duration: 500 });
        });
    });

    function switchView(viewId) {
        views.forEach(view => {
            if (view.id === viewId) {
                view.classList.add('active');
            } else {
                view.classList.remove('active');
            }
        });
    }

    // 3. File Upload & Analysis Logic
    const handleFileUpload = (file) => {
        if (!file) return;

        // Visual feedback for file selection
        loadingOverlay.style.display = 'flex';

        // Simulate AI Analysis
        setTimeout(() => {
            loadingOverlay.style.display = 'none';
            switchView('view-analysis');
            generateMockAnalysis();
        }, 2000);
    };

    dropZone().addEventListener('click', () => fileInput().click());

    fileInput().addEventListener('change', (e) => {
        const file = e.target.files[0];
        handleFileUpload(file);
    });

    // Drag & Drop Handlers
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone().addEventListener(eventName, (e) => {
            e.preventDefault();
            e.stopPropagation();
        }, false);
    });

    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone().addEventListener(eventName, () => dropZone().classList.add('dragover'));
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone().addEventListener(eventName, () => dropZone().classList.remove('dragover'));
    });

    dropZone().addEventListener('drop', (e) => {
        const file = e.dataTransfer.files[0];
        handleFileUpload(file);
    });

    // 4. Analysis Results Logic
    function generateMockAnalysis() {
        const randomScore = Math.floor(Math.random() * 41) + 55; // Score between 55-95
        animateScore(randomScore);
    }

    function animateScore(target) {
        let current = 0;
        const timer = setInterval(() => {
            if (current >= target) {
                clearInterval(timer);
                scoreNumber.innerText = target;
            } else {
                current++;
                scoreNumber.innerText = current;
            }
        }, 15);
    }

    btnBackToUpload.addEventListener('click', () => {
        switchView('view-dashboard');
        // Reset nav bar safely
        sidebarItems.forEach(btn => btn.classList.remove('active'));
        document.getElementById('nav-dashboard').classList.add('active');
    });

    // 5. Unique Button Interactions
    const proBadge = document.querySelector('.pro-badge');
    proBadge.addEventListener('click', () => {
        proBadge.classList.toggle('active');
        // Visual pulse
        proBadge.animate([
            { transform: 'scale(1)' },
            { transform: 'scale(1.15)' },
            { transform: 'scale(1)' }
        ], { duration: 400 });

        showToast("Unlock Premium Pink Templates with Pro!");
    });

    // 6. Stat Card Interactions
    document.querySelectorAll('.stat-card').forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('highlight');
            card.animate([
                { boxShadow: '0 0 0 rgba(223, 31, 155, 0)' },
                { boxShadow: '0 0 20px rgba(223, 31, 155, 0.4)' },
                { boxShadow: '0 0 0 rgba(223, 31, 155, 0)' }
            ], { duration: 600 });
        });
    });

    // Toast Notification helper
    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast-notification';
        toast.innerText = message;
        document.body.appendChild(toast);

        setTimeout(() => toast.classList.add('show'), 100);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    }
});
