document.addEventListener('DOMContentLoaded', () => {

    // === Splash Screen-ის მართვა ===
    const splashScreen = document.getElementById('splash-screen');
    const appMain = document.getElementById('app-main');

    setTimeout(() => {
        if (splashScreen && appMain) {
            splashScreen.style.opacity = '0';
            splashScreen.style.visibility = 'hidden';
            appMain.classList.add('fade-in-ready');
        }
    }, 2000); 


    // === სექციებს შორის გადართვის კოდი (SPA) ===
    const navLinks = document.querySelectorAll('.side-nav .nav-link');
    const viewSections = document.querySelectorAll('.view-section');
    const pageTitle = document.getElementById('page-title');
    const sidebarUserBtn = document.getElementById('sidebar-user-btn');

    const viewTitles = {
        'dashboard-view': 'გამარჯობა! რისი სწავლა გსურს დღეს?',
        'courses-view': '📚 ჩემი მიმდინარე კურსები',
        'roadmap-view': '🗺️ პერსონალიზებული სასწავლო Roadmap',
        'analytics-view': '📊 შენი აკადემიური მაჩვენებლები',
        'profile-view': '👤 სტუდენტის პროფილი და სტატისტიკა',
        'settings-view': '⚙️ პლატფორმის პარამეტრები'
    };

    function switchToView(viewId) {
        viewSections.forEach(section => section.classList.remove('active'));
        
        const targetSection = document.getElementById(viewId);
        if (targetSection) {
            targetSection.classList.add('active');
        }

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-view') === viewId) {
                link.classList.add('active');
            }
        });

        if (viewTitles[viewId]) {
            pageTitle.textContent = viewTitles[viewId];
        }
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const viewId = link.getAttribute('data-view');
            switchToView(viewId);
        });
    });

    if (sidebarUserBtn) {
        sidebarUserBtn.addEventListener('click', () => {
            switchToView('profile-view');
        });
    }


    // === AI ჩატის ფუნქციონალი ===
    const sendBtn = document.getElementById('send-btn');
    const userInput = document.getElementById('user-input');
    const chatBox = document.getElementById('chat-box');

    if (sendBtn && userInput) {
        sendBtn.addEventListener('click', handleChat);
        userInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                handleChat();
            }
        });
    }

    function handleChat() {
        const text = userInput.value.trim();
        if (text === '') return;

        const userMsg = document.createElement('div');
        userMsg.classList.add('message', 'user');
        userMsg.innerHTML = `<p>${text}</p>`;
        chatBox.appendChild(userMsg);
        
        userInput.value = '';
        chatBox.scrollTop = chatBox.scrollHeight;

        setTimeout(() => {
            const aiMsg = document.createElement('div');
            aiMsg.classList.add('message', 'ai');
            aiMsg.innerHTML = `<p>შესანიშნავი არჩევანია! თემაზე <strong>"${text}"</strong> მე უკვე შევქმენი ახალი, შენზე მორგებული სასწავლო გეგმა. განახლებული Roadmap იხილე შესაბამის მენიუში.</p>`;
            chatBox.appendChild(aiMsg);
            chatBox.scrollTop = chatBox.scrollHeight;

            updatePlatformData(text);
        }, 800);
    }

    function updatePlatformData(topicName) {
        const dashRoadmap = document.getElementById('dash-roadmap');
        if (dashRoadmap) {
            dashRoadmap.innerHTML = `
                <li class="done">✓ ${topicName} - თეორია</li>
                <li class="current">⚡ მიმდინარე სავარჯიშოები</li>
                <li class="locked">🔒 მინი ქვიზი</li>
                <li class="locked">🔒 სერტიფიცირება</li>
            `;
        }

        const dashProg = document.getElementById('dash-progress');
        const dashProgText = document.getElementById('dash-progress-text');
        if (dashProg && dashProgText) {
            dashProg.style.width = '15%';
            dashProgText.textContent = 'ახალი კურსის 15% დასრულებულია';
        }

        const largeTimeline = document.getElementById('large-timeline');
        if (largeTimeline) {
            largeTimeline.innerHTML = `
                <div class="timeline-step completed">
                    <h4>ნაბიჯი 1: ${topicName} - მასალების გენერაცია</h4>
                    <p>სისტემამ მოამზადა ინდივიდუალური ვიდეო მასალა.</p>
                </div>
                <div class="timeline-step active">
                    <h4>ნაბიჯი 2: პრაქტიკული დავალებები (მიმდინარე)</h4>
                    <p>გთხოვთ შეასრულოთ მოცემული სავარჯიშოები.</p>
                </div>
                <div class="timeline-step locked">
                    <h4>ნაბიჯი 3: შემოწმება ასისტენტთან</h4>
                    <p>ჩაიკეტა დროებით.</p>
                </div>
            `;
        }
    }
});