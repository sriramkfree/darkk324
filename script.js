/* ============================================
   SRIRAM'S PORTFOLIO — INTERACTIVE JAVASCRIPT
   Ultimate Premium Edition
   ============================================ */

// ---- Social Media Links Configuration ----
const SOCIAL_LINKS = {
    discord: {
        name: 'Discord',
        icon: 'fab fa-discord',
        color: '#5865F2',
        handle: '@sriram',
        username: 'Sriram',
        userId: '1243903833554550847',
        url: 'https://discord.com/users/1243903833554550847',
        bio: '🤖 500+ Discord Bots Built\n💻 Full-Stack Developer\n🧠 Building Jarvis-like AI Assistant\n🎵 Music Bot Specialist\n🚀 AI PC Assistant — Coming Soon',
        memberSince: 'May 2024',
    },
    github: {
        name: 'GitHub',
        icon: 'fab fa-github',
        color: '#ffffff',
        handle: 'sriramkfree',
        username: 'sriram',
        url: 'https://github.com/sriramkfree',
        bio: 'Full-Stack Developer & AI Architect 🤖 | 500+ Bots | Building Jarvis-like AI PC Assistant | Python, JS, Node.js, React',
        repos: 6,
        followers: 0,
        following: 0,
        stars: 0,
        avatarUrl: 'https://avatars.githubusercontent.com/u/105200370?v=4',
    },
    youtube: {
        name: 'YouTube',
        icon: 'fab fa-youtube',
        color: '#FF0000',
        handle: '@sriramdark_1242',
        username: 'Sriram',
        url: 'https://www.youtube.com/@sriramdark_1242',
        bio: 'Coding tutorials, Discord bot showcases, and premium bot development content.',
        subscribers: '—',
        videos: 0,
        views: '—',
    },
    instagram: {
        name: 'Instagram',
        icon: 'fab fa-instagram',
        color: '#E1306C',
        handle: '@sriram',
        username: 'Sriram',
        url: 'https://instagram.com/',
        bio: '💻 Full-Stack Developer | 🤖 AI Architect\n🧠 Building Jarvis-like AI Assistant\n🎵 Music Bot Pro | 📍 India\n� AI PC Assistant — Coming Soon',
        posts: 0,
        followers: '—',
        following: 0,
        postImages: [
            { gradient: 'linear-gradient(135deg, #667eea, #764ba2)', icon: 'fas fa-code', label: 'Coding' },
            { gradient: 'linear-gradient(135deg, #f093fb, #f5576c)', icon: 'fas fa-robot', label: 'Bots' },
            { gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)', icon: 'fas fa-music', label: 'Music Bot' },
            { gradient: 'linear-gradient(135deg, #43e97b, #38f9d7)', icon: 'fas fa-server', label: 'Server' },
            { gradient: 'linear-gradient(135deg, #fa709a, #fee140)', icon: 'fas fa-palette', label: 'UI Design' },
            { gradient: 'linear-gradient(135deg, #a18cd1, #fbc2eb)', icon: 'fas fa-headphones', label: 'Audio' },
            { gradient: 'linear-gradient(135deg, #fccb90, #d57eeb)', icon: 'fas fa-terminal', label: 'Terminal' },
            { gradient: 'linear-gradient(135deg, #667eea, #764ba2)', icon: 'fab fa-discord', label: 'Discord' },
            { gradient: 'linear-gradient(135deg, #89f7fe, #66a6ff)', icon: 'fas fa-brain', label: 'AI' },
        ],
    },
    spotify: {
        name: 'Spotify',
        icon: 'fab fa-spotify',
        color: '#1ED760',
        handle: 'Sriram',
        username: 'Sriram',
        url: 'https://open.spotify.com/user/31emnhvhlrk2bd5bdo4ca6iv5kkq',
        bio: 'My coding playlists & favorite tracks 🎵',
        playlists: 12,
        followers: 0,
        topArtists: ['AR Rahman', 'Anirudh', 'The Weeknd', 'Imagine Dragons'],
    },
    twitter: {
        name: 'Twitter / X',
        icon: 'fab fa-x-twitter',
        color: '#1DA1F2',
        handle: '@sriram',
        username: 'Sriram',
        url: 'https://twitter.com/',
        bio: '🤖 Building Jarvis-like AI for Everyone | 💻 Full-Stack Dev | 500+ Bots Built | Turning sci-fi into reality',
        tweets: 0,
        followers: '—',
        following: 0,
    },
};

// ============================================
// PROFILE IMAGE CONFIGURATION
// ============================================
const DISCORD_DP = '1a35d4a883b47301c0c1b46ec1075b3c.jpg';    // Skull mask Discord DP
const MAIN_PROFILE_DP = '1a35d4a883b47301c0c1b46ec1075b3c.jpg'; // Main profile picture (same for now)
const DISCORD_BANNER_GIF = 'pfps-itF9IK.gif';                   // Animated Discord banner

// Get the right avatar based on platform
function getAvatarForPlatform(platform) {
    if (platform === 'discord') return DISCORD_DP;
    return MAIN_PROFILE_DP;
}

// Fallback SVG avatar if images fail to load
function getAvatarSVG(size = 100, bg1 = '#0077B6', bg2 = '#00B4D8') {
    const id = 'av' + Math.random().toString(36).slice(2, 6);
    return `<svg width="${size}" height="${size}" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="${id}bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="${bg1}"/>
                <stop offset="100%" stop-color="${bg2}"/>
            </linearGradient>
            <linearGradient id="${id}skin" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#D4A57B"/>
                <stop offset="100%" stop-color="#C4956B"/>
            </linearGradient>
            <linearGradient id="${id}hair" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#1a1a2e"/>
                <stop offset="100%" stop-color="#16213e"/>
            </linearGradient>
            <radialGradient id="${id}glow" cx="50%" cy="50%" r="50%">
                <stop offset="70%" stop-color="transparent"/>
                <stop offset="100%" stop-color="${bg1}" stop-opacity="0.3"/>
            </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="100" fill="url(#${id}bg)"/>
        <circle cx="100" cy="100" r="100" fill="url(#${id}glow)"/>
        <rect x="82" y="130" width="36" height="30" rx="8" fill="url(#${id}skin)"/>
        <path d="M55 155 Q55 145 75 140 L100 135 L125 140 Q145 145 145 155 L150 200 L50 200 Z" fill="#1a1a2e"/>
        <path d="M85 140 L100 155 L115 140" fill="none" stroke="#2a2a4e" stroke-width="2"/>
        <ellipse cx="100" cy="105" rx="42" ry="48" fill="url(#${id}skin)"/>
        <path d="M58 95 Q58 58 100 55 Q142 58 142 95 L142 80 Q140 52 100 48 Q60 52 58 80 Z" fill="url(#${id}hair)"/>
        <ellipse cx="82" cy="105" rx="6" ry="4" fill="#1a1a2e"/>
        <ellipse cx="118" cy="105" rx="6" ry="4" fill="#1a1a2e"/>
        <circle cx="84" cy="104" r="1.5" fill="white" opacity="0.8"/>
        <circle cx="120" cy="104" r="1.5" fill="white" opacity="0.8"/>
        <path d="M73 97 Q82 93 91 97" fill="none" stroke="#1a1a2e" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M109 97 Q118 93 127 97" fill="none" stroke="#1a1a2e" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M100 108 Q97 116 100 118 Q103 116 100 108" fill="none" stroke="#B8865B" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M88 124 Q100 132 112 124" fill="none" stroke="#8B6F4E" stroke-width="2" stroke-linecap="round"/>
        <path d="M52 100 Q50 70 100 65 Q150 70 148 100" fill="none" stroke="#333" stroke-width="6" stroke-linecap="round"/>
        <rect x="44" y="95" width="14" height="22" rx="7" fill="#333"/>
        <rect x="142" y="95" width="14" height="22" rx="7" fill="#333"/>
        <rect x="46" y="97" width="10" height="18" rx="5" fill="${bg1}"/>
        <rect x="144" y="97" width="10" height="18" rx="5" fill="${bg1}"/>
        <text x="100" y="178" text-anchor="middle" fill="${bg2}" font-family="monospace" font-size="16" font-weight="bold" opacity="0.6">&lt;/&gt;</text>
    </svg>`;
}

function getFallbackAvatarURL(bg1 = '#0077B6', bg2 = '#00B4D8') {
    const svg = getAvatarSVG(100, bg1, bg2);
    return `data:image/svg+xml;base64,${btoa(svg)}`;
}

// ---- Wait for DOM ----
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initNavbar();
    initTypewriter();
    initCodeAnimation();
    initScrollAnimations();
    initSkillBars();
    initCounters();
    initTimeline();
    initCursorGlow();
    initTiltEffect();
    initModalEvents();
    injectAvatars();
});

// ============================================
// INJECT PREMIUM AVATARS EVERYWHERE
// ============================================
function injectAvatars() {
    const fallback = getFallbackAvatarURL('#5865F2', '#3B44C4');
    document.querySelectorAll('.avatar-placeholder').forEach(el => {
        // Discord card on main page uses Discord DP
        const isDiscord = el.closest('.discord-card') !== null;
        const imgSrc = isDiscord ? DISCORD_DP : MAIN_PROFILE_DP;
        el.innerHTML = `<img src="${imgSrc}" alt="Sriram" style="width:100%;height:100%;border-radius:50%;object-fit:cover;" onerror="this.src='${fallback}'">`;
    });
}

// ============================================
// PARTICLE SYSTEM
// ============================================
function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener('resize', resize);

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.3;
            this.speedY = (Math.random() - 0.5) * 0.3;
            this.opacity = Math.random() * 0.5 + 0.1;
            this.hue = 190 + Math.random() * 30;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${this.hue}, 80%, 65%, ${this.opacity})`;
            ctx.fill();
        }
    }

    const particleCount = Math.min(80, Math.floor(window.innerWidth / 20));
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function drawConnections() {
        const maxDistance = 150;
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < maxDistance) {
                    const opacity = (1 - distance / maxDistance) * 0.15;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `hsla(195, 80%, 55%, ${opacity})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        drawConnections();
        requestAnimationFrame(animate);
    }

    animate();
}

// ============================================
// NAVBAR
// ============================================
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const links = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);

        const sections = document.querySelectorAll('section[id]');
        let currentSection = '';
        sections.forEach(section => {
            if (window.scrollY >= section.offsetTop - 120) {
                currentSection = section.getAttribute('id');
            }
        });
        links.forEach(link => {
            link.classList.toggle('active', link.getAttribute('data-section') === currentSection);
        });
    });

    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    links.forEach(link => {
        link.addEventListener('click', () => navLinks.classList.remove('active'));
    });
}

// ============================================
// TYPEWRITER EFFECT
// ============================================
function initTypewriter() {
    const element = document.getElementById('typewriterText');
    const phrases = [
        'Discord Bots 🤖',
        'Music Systems 🎵',
        'Full-Stack Apps 🚀',
        'Premium UIs ✨',
        'AI Integrations 🧠',
        'Compound V2 Designs 🎨',
        'Voice Assistants 🎙️',
        'Moderation Tools 🛡️',
    ];
    let phraseIndex = 0, charIndex = 0, isDeleting = false, speed = 80;

    function type() {
        const currentPhrase = phrases[phraseIndex];
        if (isDeleting) {
            element.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            speed = 40;
        } else {
            element.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            speed = 80;
        }
        if (!isDeleting && charIndex === currentPhrase.length) {
            speed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            speed = 400;
        }
        setTimeout(type, speed);
    }

    type();
}

// ============================================
// CODE ANIMATION
// ============================================
function initCodeAnimation() {
    const codeEl = document.getElementById('codeAnimation');
    const codeLines = [
        '<span class="code-keyword">class</span> <span class="code-class">Sriram</span>:',
        '',
        '    <span class="code-keyword">def</span> <span class="code-func">__init__</span>(<span class="code-param">self</span>):',
        '        <span class="code-param">self</span>.<span class="code-prop">name</span> = <span class="code-string">"Sriram"</span>',
        '        <span class="code-param">self</span>.<span class="code-prop">role</span> = <span class="code-string">"AI Architect"</span>',
        '        <span class="code-param">self</span>.<span class="code-prop">mission</span> = <span class="code-string">"Jarvis-like AI Assistant"</span>',
        '        <span class="code-param">self</span>.<span class="code-prop">bots_built</span> = <span class="code-number">500</span>',
        '        <span class="code-param">self</span>.<span class="code-prop">languages</span> = [',
        '            <span class="code-string">"Python"</span>, <span class="code-string">"JavaScript"</span>,',
        '            <span class="code-string">"Node.js"</span>, <span class="code-string">"React"</span>,',
        '            <span class="code-string">"Compound V2"</span>',
        '        ]',
        '',
        '    <span class="code-keyword">def</span> <span class="code-func">create_bot</span>(<span class="code-param">self</span>):',
        '        <span class="code-keyword">return</span> <span class="code-string">"✨ Premium Bot"</span>',
        '',
        '<span class="code-comment"># The journey continues...</span>',
        '<span class="code-var">dev</span> = <span class="code-class">Sriram</span>()',
        '<span class="code-var">dev</span>.<span class="code-func">create_bot</span>()',
    ];

    const style = document.createElement('style');
    style.textContent = `
        .code-keyword { color: #C678DD; }
        .code-class { color: #E5C07B; }
        .code-func { color: #61AFEF; }
        .code-param { color: #E06C75; }
        .code-prop { color: #ABB2BF; }
        .code-string { color: #98C379; }
        .code-number { color: #D19A66; }
        .code-comment { color: #5C6370; font-style: italic; }
        .code-var { color: #E06C75; }
        .code-line { display: block; opacity: 0; transform: translateX(-10px); transition: opacity 0.4s, transform 0.4s; }
        .code-line.visible { opacity: 1; transform: translateX(0); }
        .line-number { color: #3E4451; margin-right: 16px; user-select: none; display: inline-block; width: 20px; text-align: right; }
    `;
    document.head.appendChild(style);

    let html = '';
    codeLines.forEach((line, i) => {
        html += `<span class="code-line" style="transition-delay: ${i * 0.12}s"><span class="line-number">${i + 1}</span>${line || ' '}</span>\n`;
    });
    codeEl.innerHTML = html;

    setTimeout(() => {
        document.querySelectorAll('.code-line').forEach(line => line.classList.add('visible'));
    }, 500);
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
    const cards = document.querySelectorAll('.skill-card, .project-card, .stat-card, .about-card, .social-card');
    cards.forEach((card, i) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.5s ease ${i % 4 * 0.1}s, transform 0.5s ease ${i % 4 * 0.1}s`;
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    cards.forEach(card => observer.observe(card));
}

// ============================================
// SKILL BARS ANIMATION
// ============================================
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.width = entry.target.getAttribute('data-progress') + '%';
            }
        });
    }, { threshold: 0.5 });
    skillBars.forEach(bar => observer.observe(bar));
}

// ============================================
// COUNTER ANIMATION
// ============================================
function initCounters() {
    const numbers = document.querySelectorAll('[data-count]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                animateCount(entry.target);
            }
        });
    }, { threshold: 0.5 });
    numbers.forEach(num => observer.observe(num));
}

function animateCount(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        element.textContent = Math.floor(eased * target).toLocaleString();
        if (progress < 1) requestAnimationFrame(update);
        else element.textContent = target.toLocaleString();
    }

    requestAnimationFrame(update);
}

// ============================================
// TIMELINE ANIMATION
// ============================================
function initTimeline() {
    const items = document.querySelectorAll('.timeline-item');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.3 });
    items.forEach(item => observer.observe(item));
}

// ============================================
// CURSOR GLOW
// ============================================
function initCursorGlow() {
    const glow = document.getElementById('cursorGlow');
    if (window.matchMedia('(pointer: fine)').matches) {
        document.addEventListener('mousemove', (e) => {
            requestAnimationFrame(() => {
                glow.style.left = e.clientX + 'px';
                glow.style.top = e.clientY + 'px';
            });
        });
    } else {
        glow.style.display = 'none';
    }
}

// ============================================
// TILT EFFECT
// ============================================
function initTiltEffect() {
    const cards = document.querySelectorAll('[data-tilt]');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rotateX = (y - rect.height / 2) / (rect.height / 2) * -5;
            const rotateY = (x - rect.width / 2) / (rect.width / 2) * 5;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

// ============================================
// MODAL EVENTS — FIXED CLOSE ON BACKGROUND
// ============================================
function initModalEvents() {
    const overlay = document.getElementById('socialModal');
    const closeBtn = document.getElementById('modalClose');

    // Close button click
    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeModal();
    });

    // Click anywhere on overlay (background) to close
    overlay.addEventListener('click', (e) => {
        // Close if clicking the overlay itself or the modal-dynamic-content wrapper
        // but NOT the actual popup content inside it
        const modalBox = document.getElementById('socialModalContent');
        if (!modalBox.contains(e.target) || e.target === overlay) {
            closeModal();
        }
    });

    // Escape key to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
}

function closeModal() {
    const modal = document.getElementById('socialModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// ============================================
// PLATFORM-SPECIFIC POPUP BUILDERS
// ============================================
function openSocialPopup(platform) {
    const data = SOCIAL_LINKS[platform];
    if (!data) return;

    const modalContent = document.getElementById('modalDynamic');
    const modalEl = document.getElementById('socialModalContent');

    // Reset classes
    modalEl.className = 'social-modal';
    modalEl.classList.add(`modal-${platform}`);

    let html = '';

    switch (platform) {
        case 'instagram':
            html = buildInstagramProfile(data);
            break;
        case 'discord':
            html = buildDiscordProfile(data);
            break;
        case 'github':
            html = buildGitHubProfile(data);
            break;
        case 'youtube':
            html = buildYouTubeProfile(data);
            break;
        case 'spotify':
            html = buildSpotifyProfile(data);
            break;
        case 'twitter':
            html = buildTwitterProfile(data);
            break;
        default:
            html = buildGenericProfile(data);
    }

    modalContent.innerHTML = html;

    // Show modal with animation
    const modal = document.getElementById('socialModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Prevent clicks inside modal from closing it
    modalEl.addEventListener('click', (e) => {
        e.stopPropagation();
    });
}

// ---- INSTAGRAM PROFILE ----
function buildInstagramProfile(data) {
    const avatarImg = getAvatarForPlatform('instagram');
    const fallback = getFallbackAvatarURL();
    const postsHtml = data.postImages.map(p => `
        <div class="ig-post-item">
            <div class="ig-post-thumb" style="background: ${p.gradient};">
                <i class="${p.icon}"></i>
            </div>
            <div class="ig-post-overlay">
                <span><i class="fas fa-heart"></i> ${Math.floor(Math.random() * 500 + 100)}</span>
                <span><i class="fas fa-comment"></i> ${Math.floor(Math.random() * 50 + 5)}</span>
            </div>
        </div>
    `).join('');

    return `
        <div class="ig-profile">
            <div class="ig-header-bar">
                <i class="fas fa-arrow-left"></i>
                <span class="ig-header-username">${data.handle}</span>
                <div class="ig-header-actions">
                    <i class="fas fa-bell"></i>
                    <i class="fas fa-ellipsis-v"></i>
                </div>
            </div>
            <div class="ig-profile-info">
                <div class="ig-avatar-section">
                    <div class="ig-avatar-ring">
                        <div class="ig-avatar">
                            <img src="${avatarImg}" alt="${data.username}" class="ig-avatar-img" onerror="this.src='${fallback}'">
                        </div>
                    </div>
                </div>
                <div class="ig-stats-row">
                    <div class="ig-stat">
                        <span class="ig-stat-num">${data.posts}</span>
                        <span class="ig-stat-label">Posts</span>
                    </div>
                    <div class="ig-stat">
                        <span class="ig-stat-num">${data.followers}</span>
                        <span class="ig-stat-label">Followers</span>
                    </div>
                    <div class="ig-stat">
                        <span class="ig-stat-num">${data.following}</span>
                        <span class="ig-stat-label">Following</span>
                    </div>
                </div>
            </div>
            <div class="ig-bio">
                <h3 class="ig-display-name">${data.username}</h3>
                <span class="ig-category">💻 Developer / Creator</span>
                <p class="ig-bio-text">${data.bio.replace(/\n/g, '<br>')}</p>
            </div>
            <div class="ig-actions">
                <a href="${data.url}" target="_blank" rel="noopener" class="ig-btn ig-btn-follow">Follow</a>
                <a href="${data.url}" target="_blank" rel="noopener" class="ig-btn ig-btn-message">Message</a>
                <button class="ig-btn ig-btn-suggest"><i class="fas fa-user-plus"></i></button>
            </div>
            <div class="ig-highlights">
                <div class="ig-highlight">
                    <div class="ig-highlight-ring"><div class="ig-highlight-thumb" style="background: linear-gradient(135deg, #667eea, #764ba2);"><i class="fas fa-robot"></i></div></div>
                    <span>Bots</span>
                </div>
                <div class="ig-highlight">
                    <div class="ig-highlight-ring"><div class="ig-highlight-thumb" style="background: linear-gradient(135deg, #4facfe, #00f2fe);"><i class="fas fa-code"></i></div></div>
                    <span>Code</span>
                </div>
                <div class="ig-highlight">
                    <div class="ig-highlight-ring"><div class="ig-highlight-thumb" style="background: linear-gradient(135deg, #43e97b, #38f9d7);"><i class="fas fa-music"></i></div></div>
                    <span>Music</span>
                </div>
                <div class="ig-highlight">
                    <div class="ig-highlight-ring"><div class="ig-highlight-thumb" style="background: linear-gradient(135deg, #fa709a, #fee140);"><i class="fas fa-palette"></i></div></div>
                    <span>Design</span>
                </div>
            </div>
            <div class="ig-tab-bar">
                <div class="ig-tab active"><i class="fas fa-th"></i></div>
                <div class="ig-tab"><i class="fas fa-play-circle"></i></div>
                <div class="ig-tab"><i class="fas fa-user-tag"></i></div>
            </div>
            <div class="ig-posts-grid">${postsHtml}</div>
            <div class="modal-action-bar">
                <a href="${data.url}" target="_blank" rel="noopener" class="btn btn-primary modal-open-btn" style="background: linear-gradient(135deg, #E1306C, #C13584, #833AB4);">
                    <i class="fab fa-instagram"></i>
                    <span>Open Instagram</span>
                </a>
            </div>
        </div>
    `;
}

// ---- DISCORD PROFILE ----
function buildDiscordProfile(data) {
    const avatarImg = getAvatarForPlatform('discord');
    const fallback = getFallbackAvatarURL('#5865F2', '#3B44C4');
    return `
        <div class="dc-profile">
            <div class="dc-banner" style="background: url('${DISCORD_BANNER_GIF}') center/cover no-repeat;"></div>
            <div class="dc-body">
                <div class="dc-avatar-wrap">
                    <div class="dc-avatar">
                        <img src="${avatarImg}" alt="${data.username}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;" onerror="this.src='${fallback}'">
                    </div>
                    <div class="dc-status online"></div>
                </div>
                <div class="dc-badges-row">
                    <span class="dc-badge-item" title="Active Developer"><i class="fas fa-code" style="color: #5865F2;"></i></span>
                    <span class="dc-badge-item" title="Bot Developer"><i class="fas fa-robot" style="color: #57F287;"></i></span>
                    <span class="dc-badge-item" title="Early Supporter"><i class="fas fa-gem" style="color: #FE73F6;"></i></span>
                    <span class="dc-badge-item" title="Nitro"><i class="fas fa-bolt" style="color: #F47FFF;"></i></span>
                </div>
                <div class="dc-userinfo">
                    <h2 class="dc-displayname">${data.username}</h2>
                    <span class="dc-handle">${data.handle}</span>
                    <span class="dc-pronouns">he/him</span>
                </div>
                <div class="dc-divider"></div>
                <div class="dc-section">
                    <h4>ABOUT ME</h4>
                    <p>${data.bio.replace(/\n/g, '<br>')}</p>
                </div>
                <div class="dc-section">
                    <h4>MEMBER SINCE</h4>
                    <div class="dc-member-since">
                        <span><i class="fab fa-discord"></i> ${data.memberSince}</span>
                    </div>
                </div>
                <div class="dc-section">
                    <h4>ROLES</h4>
                    <div class="dc-roles">
                        <span class="dc-role" style="--rc: #5865F2;"><span class="dc-role-dot"></span>Developer</span>
                        <span class="dc-role" style="--rc: #57F287;"><span class="dc-role-dot"></span>Bot Creator</span>
                        <span class="dc-role" style="--rc: #FEE75C;"><span class="dc-role-dot"></span>Admin</span>
                        <span class="dc-role" style="--rc: #EB459E;"><span class="dc-role-dot"></span>Music Pro</span>
                        <span class="dc-role" style="--rc: #00D4FF;"><span class="dc-role-dot"></span>Full-Stack</span>
                    </div>
                </div>
                <div class="dc-input-wrap">
                    <input type="text" class="dc-msg-input" placeholder="Message @${data.username}" readonly>
                </div>
            </div>
            <div class="modal-action-bar">
                <a href="${data.url}" target="_blank" rel="noopener" class="btn btn-primary modal-open-btn" style="background: linear-gradient(135deg, #5865F2, #3B44C4);">
                    <i class="fab fa-discord"></i>
                    <span>Open Discord Profile</span>
                </a>
            </div>
        </div>
    `;
}

// ---- GITHUB PROFILE ----
function buildGitHubProfile(data) {
    const avatarImg = data.avatarUrl || getAvatarForPlatform('github');
    const fallback = getFallbackAvatarURL('#333', '#555');
    let contributionGrid = '';
    for (let week = 0; week < 20; week++) {
        let weekHtml = '<div class="gh-week">';
        for (let day = 0; day < 7; day++) {
            const level = Math.random() > 0.4 ? Math.floor(Math.random() * 4) + 1 : 0;
            weekHtml += `<div class="gh-day" data-level="${level}"></div>`;
        }
        weekHtml += '</div>';
        contributionGrid += weekHtml;
    }

    return `
        <div class="gh-profile">
            <div class="gh-header-bar">
                <i class="fab fa-github"></i>
                <span>${data.handle}</span>
            </div>
            <div class="gh-body">
                <div class="gh-profile-top">
                    <div class="gh-avatar">
                        <img src="${avatarImg}" alt="${data.username}" style="width:72px;height:72px;border-radius:50%;border:3px solid #30363D;object-fit:cover;" onerror="this.src='${fallback}'">
                    </div>
                    <div class="gh-info">
                        <h2 class="gh-displayname">${data.username}</h2>
                        <span class="gh-handle">${data.handle}</span>
                        <p class="gh-bio">${data.bio}</p>
                        <div class="gh-meta">
                            <span><i class="fas fa-map-marker-alt"></i> India</span>
                            <span><i class="fas fa-link"></i> portfolio.dev</span>
                        </div>
                    </div>
                </div>
                <div class="gh-stats-bar">
                    <div class="gh-stat"><i class="fas fa-book"></i> <strong>${data.repos}</strong> repos</div>
                    <div class="gh-stat"><i class="fas fa-star"></i> <strong>${data.stars}</strong> stars</div>
                    <div class="gh-stat"><i class="fas fa-users"></i> <strong>${data.followers}</strong> followers</div>
                    <div class="gh-stat"><i class="fas fa-user-friends"></i> <strong>${data.following}</strong> following</div>
                </div>
                <div class="gh-section">
                    <h4><i class="fas fa-fire"></i> Contributions</h4>
                    <div class="gh-contribution-graph">${contributionGrid}</div>
                    <div class="gh-legend">
                        <span>Less</span>
                        <div class="gh-day" data-level="0"></div>
                        <div class="gh-day" data-level="1"></div>
                        <div class="gh-day" data-level="2"></div>
                        <div class="gh-day" data-level="3"></div>
                        <div class="gh-day" data-level="4"></div>
                        <span>More</span>
                    </div>
                </div>
                <div class="gh-section">
                    <h4><i class="fas fa-star"></i> Pinned Repositories</h4>
                    <div class="gh-repos">
                        <div class="gh-repo-card">
                            <div class="gh-repo-name"><i class="fas fa-book"></i> premium-music-bot</div>
                            <p>🎵 Advanced Discord music bot with Lavalink, AI autoplay & Compound V2 UI</p>
                            <div class="gh-repo-meta">
                                <span class="gh-lang"><span class="gh-lang-dot" style="background: #f1e05a;"></span>JavaScript</span>
                                <span><i class="fas fa-star"></i> 48</span>
                                <span><i class="fas fa-code-branch"></i> 12</span>
                            </div>
                        </div>
                        <div class="gh-repo-card">
                            <div class="gh-repo-name"><i class="fas fa-book"></i> moderation-system</div>
                            <p>🛡️ Enterprise-grade Discord moderation with auto-mod & logging</p>
                            <div class="gh-repo-meta">
                                <span class="gh-lang"><span class="gh-lang-dot" style="background: #3572A5;"></span>Python</span>
                                <span><i class="fas fa-star"></i> 32</span>
                                <span><i class="fas fa-code-branch"></i> 8</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-action-bar">
                <a href="${data.url}" target="_blank" rel="noopener" class="btn btn-primary modal-open-btn" style="background: linear-gradient(135deg, #333, #24292e);">
                    <i class="fab fa-github"></i>
                    <span>Open GitHub Profile</span>
                </a>
            </div>
        </div>
    `;
}

// ---- YOUTUBE PROFILE ----
function buildYouTubeProfile(data) {
    const avatarImg = getAvatarForPlatform('youtube');
    const fallback = getFallbackAvatarURL('#CC0000', '#FF0000');
    return `
        <div class="yt-profile">
            <div class="yt-banner" style="background: linear-gradient(135deg, #0A0E17, #0077B6, #00B4D8);"></div>
            <div class="yt-body">
                <div class="yt-channel-header">
                    <div class="yt-avatar">
                        <img src="${avatarImg}" alt="${data.username}" style="width:72px;height:72px;border-radius:50%;object-fit:cover;" onerror="this.src='${fallback}'">
                    </div>
                    <div class="yt-channel-info">
                        <h2 class="yt-channel-name">${data.username} <i class="fas fa-check-circle" style="color: #aaa; font-size: 0.7rem;"></i></h2>
                        <span class="yt-handle">${data.handle}</span>
                        <span class="yt-meta">${data.subscribers} subscribers · ${data.videos} videos</span>
                        <p class="yt-desc">${data.bio}</p>
                    </div>
                </div>
                <div class="yt-actions">
                    <a href="${data.url}" target="_blank" rel="noopener" class="yt-subscribe-btn"><i class="fas fa-bell"></i> Subscribe</a>
                </div>
                <div class="yt-tabs">
                    <span class="yt-tab active">Videos</span>
                    <span class="yt-tab">Shorts</span>
                    <span class="yt-tab">Playlists</span>
                    <span class="yt-tab">About</span>
                </div>
                <div class="yt-videos-grid">
                    <div class="yt-video-card">
                        <div class="yt-thumb" style="background: linear-gradient(135deg, #667eea, #764ba2);">
                            <i class="fas fa-play-circle"></i>
                            <span class="yt-duration">12:34</span>
                        </div>
                        <div class="yt-video-info">
                            <h4>Building a Premium Music Bot from Scratch</h4>
                            <span>${data.views} views · 2 months ago</span>
                        </div>
                    </div>
                    <div class="yt-video-card">
                        <div class="yt-thumb" style="background: linear-gradient(135deg, #4facfe, #00f2fe);">
                            <i class="fas fa-play-circle"></i>
                            <span class="yt-duration">8:52</span>
                        </div>
                        <div class="yt-video-info">
                            <h4>Compound V2 UI Design for Discord Bots</h4>
                            <span>3.2K views · 1 month ago</span>
                        </div>
                    </div>
                    <div class="yt-video-card">
                        <div class="yt-thumb" style="background: linear-gradient(135deg, #43e97b, #38f9d7);">
                            <i class="fas fa-play-circle"></i>
                            <span class="yt-duration">15:20</span>
                        </div>
                        <div class="yt-video-info">
                            <h4>AI Autoplay Feature — Full Tutorial</h4>
                            <span>5.1K views · 3 weeks ago</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-action-bar">
                <a href="${data.url}" target="_blank" rel="noopener" class="btn btn-primary modal-open-btn" style="background: linear-gradient(135deg, #FF0000, #CC0000);">
                    <i class="fab fa-youtube"></i>
                    <span>Open YouTube Channel</span>
                </a>
            </div>
        </div>
    `;
}

// ---- SPOTIFY PROFILE ----
function buildSpotifyProfile(data) {
    const avatarImg = getAvatarForPlatform('spotify');
    const fallback = getFallbackAvatarURL('#1DB954', '#169C46');
    const artistsHtml = data.topArtists.map((a, i) => `
        <div class="sp-artist">
            <div class="sp-artist-img" style="background: linear-gradient(${135 + i * 30}deg, hsl(${120 + i * 60}, 70%, 40%), hsl(${160 + i * 60}, 80%, 50%));">
                <i class="fas fa-user"></i>
            </div>
            <span>${a}</span>
        </div>
    `).join('');

    return `
        <div class="sp-profile">
            <div class="sp-header" style="background: linear-gradient(180deg, #1a3a1a 0%, #121212 100%);">
                <div class="sp-avatar">
                    <img src="${avatarImg}" alt="${data.username}" style="width:100px;height:100px;border-radius:50%;box-shadow:0 4px 30px rgba(0,0,0,0.5);object-fit:cover;" onerror="this.src='${fallback}'">
                </div>
                <span class="sp-profile-label">Profile</span>
                <h2 class="sp-name">${data.username}</h2>
                <span class="sp-meta">${data.playlists} Public Playlists · ${data.followers} Followers</span>
            </div>
            <div class="sp-body">
                <div class="sp-section">
                    <h4>Top Artists</h4>
                    <div class="sp-artists">${artistsHtml}</div>
                </div>
                <div class="sp-section">
                    <h4>Public Playlists</h4>
                    <div class="sp-playlists">
                        <div class="sp-playlist">
                            <div class="sp-pl-img" style="background: linear-gradient(135deg, #1DB954, #191414);"><i class="fas fa-headphones"></i></div>
                            <div class="sp-pl-info"><h5>Coding Vibes 🎵</h5><span>42 songs</span></div>
                        </div>
                        <div class="sp-playlist">
                            <div class="sp-pl-img" style="background: linear-gradient(135deg, #E91E63, #9C27B0);"><i class="fas fa-bolt"></i></div>
                            <div class="sp-pl-info"><h5>Late Night Coding ✨</h5><span>38 songs</span></div>
                        </div>
                        <div class="sp-playlist">
                            <div class="sp-pl-img" style="background: linear-gradient(135deg, #00BCD4, #3F51B5);"><i class="fas fa-fire"></i></div>
                            <div class="sp-pl-info"><h5>Trending Tamil 🔥</h5><span>55 songs</span></div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-action-bar">
                <a href="${data.url}" target="_blank" rel="noopener" class="btn btn-primary modal-open-btn" style="background: linear-gradient(135deg, #1DB954, #169C46);">
                    <i class="fab fa-spotify"></i>
                    <span>Open Spotify Profile</span>
                </a>
            </div>
        </div>
    `;
}

// ---- TWITTER/X PROFILE ----
function buildTwitterProfile(data) {
    const avatarImg = getAvatarForPlatform('twitter');
    const fallback = getFallbackAvatarURL('#1DA1F2', '#0D8BD9');
    return `
        <div class="tw-profile">
            <div class="tw-banner" style="background: linear-gradient(135deg, #0A0E17, #0077B6, #00B4D8);"></div>
            <div class="tw-body">
                <div class="tw-avatar-wrap">
                    <div class="tw-avatar">
                        <img src="${avatarImg}" alt="${data.username}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;" onerror="this.src='${fallback}'">
                    </div>
                </div>
                <div class="tw-actions-top">
                    <a href="${data.url}" target="_blank" rel="noopener" class="tw-follow-btn">Follow</a>
                </div>
                <div class="tw-userinfo">
                    <h2 class="tw-displayname">${data.username}</h2>
                    <span class="tw-handle">${data.handle}</span>
                </div>
                <p class="tw-bio">${data.bio}</p>
                <div class="tw-meta-row">
                    <span><i class="fas fa-map-marker-alt"></i> India</span>
                    <span><i class="fas fa-link"></i> sriram.dev</span>
                    <span><i class="fas fa-calendar"></i> Joined Jan 2023</span>
                </div>
                <div class="tw-follow-stats">
                    <span><strong>${data.following}</strong> Following</span>
                    <span><strong>${data.followers}</strong> Followers</span>
                </div>
                <div class="tw-tabs">
                    <span class="tw-tab active">Posts</span>
                    <span class="tw-tab">Replies</span>
                    <span class="tw-tab">Media</span>
                    <span class="tw-tab">Likes</span>
                </div>
                <div class="tw-tweets">
                    <div class="tw-tweet">
                        <div class="tw-tweet-avatar"><img src="${avatarImg}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;" onerror="this.src='${fallback}'"></div>
                        <div class="tw-tweet-content">
                            <div class="tw-tweet-header">
                                <strong>${data.username}</strong>
                                <span>${data.handle} · 2h</span>
                            </div>
                            <p>Building my own Jarvis — an AI PC Assistant for everyone! 🤖🚀 Voice-controlled, smart automation, bringing sci-fi to reality. The future is now 💪 #AI #Jarvis #DevLife #ComingSoon</p>
                            <div class="tw-tweet-actions">
                                <span><i class="far fa-comment"></i> 24</span>
                                <span><i class="fas fa-retweet"></i> 56</span>
                                <span><i class="far fa-heart"></i> 189</span>
                                <span><i class="fas fa-share-alt"></i></span>
                            </div>
                        </div>
                    </div>
                    <div class="tw-tweet">
                        <div class="tw-tweet-avatar"><img src="${avatarImg}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;" onerror="this.src='${fallback}'"></div>
                        <div class="tw-tweet-content">
                            <div class="tw-tweet-header">
                                <strong>${data.username}</strong>
                                <span>${data.handle} · 5h</span>
                            </div>
                            <p>New Compound V2 UI for my music bot is looking insane ✨ Sky blue + dark theme = pure vibes 🔥 #UI #Design #DiscordBot</p>
                            <div class="tw-tweet-actions">
                                <span><i class="far fa-comment"></i> 12</span>
                                <span><i class="fas fa-retweet"></i> 28</span>
                                <span><i class="far fa-heart"></i> 97</span>
                                <span><i class="fas fa-share-alt"></i></span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-action-bar">
                <a href="${data.url}" target="_blank" rel="noopener" class="btn btn-primary modal-open-btn" style="background: linear-gradient(135deg, #1DA1F2, #0D8BD9);">
                    <i class="fab fa-x-twitter"></i>
                    <span>Open Twitter / X</span>
                </a>
            </div>
        </div>
    `;
}

function buildGenericProfile(data) {
    return `
        <div style="padding: 40px; text-align: center;">
            <img src="${MAIN_PROFILE_DP}" alt="${data.username}" style="border-radius:50%;margin-bottom:16px;width:80px;height:80px;object-fit:cover;" onerror="this.src='${getFallbackAvatarURL()}'">
            <h3 style="color: white; margin-bottom: 8px;">${data.username}</h3>
            <p style="color: #94A3B8;">${data.handle}</p>
            <div class="modal-action-bar" style="margin-top: 24px;">
                <a href="${data.url}" target="_blank" rel="noopener" class="btn btn-primary modal-open-btn">
                    <i class="${data.icon}"></i>
                    <span>Open Profile</span>
                </a>
            </div>
        </div>
    `;
}

// ============================================
// SMOOTH SCROLL
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});
