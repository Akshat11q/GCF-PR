// DOM Elements
const loginPage = document.getElementById('login-page');
const appContainer = document.getElementById('app-container');
const loadingOverlay = document.getElementById('loading-overlay');
const loadingText = document.getElementById('loading-text');

// --- 1. Login to App Flow ---
function enterApp() {
    const userName = document.getElementById('userName').value || 'User';
    const userRole = document.getElementById('userRole').value || 'Applicant';

    // Set Name data across the app
    document.getElementById('display-name').innerText = userName;
    document.getElementById('welcome-name').innerText = userName.split(' ')[0];
    
    // Set Target Role data
    document.getElementById('user-subtitle').innerText = `Role: ${userRole}`;
    document.getElementById('target-industry-display').innerText = userRole;

    // Create avatar initials
    const initials = userName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    document.getElementById('avatar-initials').innerText = initials || 'US';

    // Transition Views
    loginPage.classList.add('hidden');
    appContainer.classList.remove('hidden');
}

// --- 2. Dashboard Upload & Simulate Analysis ---
function startAnalysis() {
    const fileInput = document.getElementById('resumeFile');
    
    if(!fileInput.files.length) {
        alert("Please upload a resume file (PDF/DOCX) to generate the report.");
        return;
    }

    // Show Loading Overlay
    loadingOverlay.classList.remove('hidden');
    
    // Sequence of fake loading texts for presentation wow-factor
    const texts = [
        "Parsing Resume structure...",
        "Extracting Keywords...",
        "Running deep learning models...",
        "Cross-referencing with industry standards...",
        "Generating actionable insights..."
    ];
    
    let textIndex = 0;
    const textInterval = setInterval(() => {
        textIndex++;
        if (textIndex < texts.length) {
            loadingText.innerText = texts[textIndex];
        }
    }, 800);

    // After 4 seconds, hide loading and switch to ATS Score tab
    setTimeout(() => {
        clearInterval(textInterval);
        loadingOverlay.classList.add('hidden');
        
        // Automatically route user to the ATS Score tab to see results
        switchSection('ats-score');
        
        // Update stats on dashboard for when they return
        document.querySelectorAll('.stat-card h2')[0].innerText = "78%";
        document.querySelectorAll('.stat-card h2')[1].innerText = "5";
        
    }, 4000);
}

// --- 3. Navigation / Switching Sections ---
const sectionTitles = {
    'dashboard-summary': 'Dashboard Summary',
    'ats-score': 'Overview & ATS Score',
    'improvements': 'Resume Improvements',
    'skill-gap': 'Skill Gap Analysis',
    'hr-feedback': 'Recruiter Feedback',
    'interviewer': 'AI Mock Interviewer'
};

function switchSection(sectionId) {
    // Update Active Nav Item
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    
    // Find the clicked nav item based on the function argument and set active
    const activeNav = Array.from(document.querySelectorAll('.nav-item')).find(el => el.getAttribute('onclick').includes(sectionId));
    if(activeNav) activeNav.classList.add('active');

    // Hide all sections and reset animations
    document.querySelectorAll('.section-view').forEach(el => {
        el.classList.remove('active');
        el.classList.remove('animate-fade');
    });

    // Show target section
    const target = document.getElementById(sectionId);
    target.classList.add('active');
    
    // Small timeout to allow display:block to apply before animating opacity
    setTimeout(() => {
        target.classList.add('animate-fade');
    }, 10);

    // Update Header Title
    document.getElementById('current-section-title').innerText = sectionTitles[sectionId];
}

// --- 4. Dark Mode Toggle ---
let isDarkMode = false;
function toggleTheme() {
    const body = document.body;
    const themeIcon = document.getElementById('theme-icon');
    
    isDarkMode = !isDarkMode;
    
    if (isDarkMode) {
        body.classList.add('dark-mode');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        body.classList.remove('dark-mode');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
}

// --- 5. Chatbot Logic for AI Interviewer ---
const chatResponses = [
    "That is a good standard approach. However, consider looking into Jest for unit testing React components. Moving on: How do you handle state management in a large-scale React application?",
    "Interesting. Using Redux or the Context API is very common. Next question: Describe a situation where you had to debug a severe performance issue on the frontend. How did you handle it?",
    "Good answer. Profiling tools are essential. Final question: How do you stay updated with the rapidly changing landscape of web development frameworks?"
];
let chatStep = 0;

function handleChatEnter(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

function sendChatMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    const chatBox = document.getElementById('chat-box');

    if (message === '') return;

    // Add User Message
    const userDiv = document.createElement('div');
    userDiv.className = 'message msg-user';
    userDiv.innerHTML = `<strong>You:</strong> ${message}`;
    chatBox.appendChild(userDiv);
    
    input.value = '';
    chatBox.scrollTop = chatBox.scrollHeight;

    // Simulate AI Typing Delay
    setTimeout(() => {
        const aiDiv = document.createElement('div');
        aiDiv.className = 'message msg-ai';
        
        let reply = chatResponses[chatStep] || "Thank you for completing the mock interview! Based on your answers, you communicate technically well, but try to use the STAR method (Situation, Task, Action, Result) more clearly in behavioral questions.";
        if(chatStep < chatResponses.length) chatStep++;

        aiDiv.innerHTML = `<strong>AI Interviewer:</strong> ${reply}`;
        chatBox.appendChild(aiDiv);
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 1200);
}
// --- 6. Profile Dropdown & Logout Logic ---

// Toggle the dropdown menu
function toggleProfileMenu() {
    const dropdown = document.getElementById('profile-dropdown');
    dropdown.classList.toggle('hidden');
}

// Close the dropdown if the user clicks anywhere else on the page
document.addEventListener('click', function(event) {
    const profileContainer = document.querySelector('.user-profile-container');
    const dropdown = document.getElementById('profile-dropdown');
    
    // If the click is not inside the profile container and the dropdown is open, close it
    if (profileContainer && !profileContainer.contains(event.target)) {
        if (!dropdown.classList.contains('hidden')) {
            dropdown.classList.add('hidden');
        }
    }
});

// Logout function
function logout() {
    // 1. Hide the dropdown menu
    document.getElementById('profile-dropdown').classList.add('hidden');
    
    // 2. Clear out the inputs on the login screen
    document.getElementById('userName').value = '';
    document.getElementById('userRole').value = '';
    document.getElementById('resumeFile').value = ''; // Clears the file input in the dashboard
    
    // 3. Reset the dashboard quick stats back to default
    document.querySelectorAll('.stat-card h2')[0].innerText = "--%";
    document.querySelectorAll('.stat-card h2')[1].innerText = "--";

    // 4. Hide the main app container and show the login page
    document.getElementById('app-container').classList.add('hidden');
    document.getElementById('login-page').classList.remove('hidden');
    
    // 5. Reset the view back to the Dashboard Summary for the next login
    switchSection('dashboard-summary');
}