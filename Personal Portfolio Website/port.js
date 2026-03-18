// Expose functions globally for onclick handlers
window.scrollToProjects = function () {
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
};

window.showContact = function () {
    const modal = document.getElementById('contact-modal');
    if (modal) {
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }
};

window.closeContactModal = function () {
    const modal = document.getElementById('contact-modal');
    if (modal) {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }
};

// Theme Toggle with Icon Change
document.addEventListener('DOMContentLoaded', function () {
    const themeBtn = document.getElementById('theme-btn');
    if (themeBtn) {
        themeBtn.addEventListener('click', function () {
            const isDark = document.body.classList.toggle('dark-mode');
            themeBtn.innerHTML = isDark ? '<i data-lucide="sun"></i>' : '<i data-lucide="moon"></i>';
            if (typeof lucide !== 'undefined') lucide.createIcons();
        });
    }
});

// Close modal on outside click or Escape
document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('contact-modal');
    if (modal) {
        modal.addEventListener('click', function (e) {
            if (e.target.id === 'contact-modal') window.closeContactModal();
        });
    }
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') window.closeContactModal();
    });
});

// Advanced Project Data with links
const myProjects = [
    { name: "E-commerce Site", desc: "Next.js & Stripe integration.", tag: "web", link: "#", icon: "shopping-cart" },
    { name: "AI Chat Bot", desc: "OpenAI API implementation.", tag: "ai", link: "#", icon: "message-circle" },
    { name: "Weather Dashboard", desc: "Real-time API tracking.", tag: "web", link: "#", icon: "cloud" }
];

const grid = document.getElementById('project-grid');

function renderProjects(filter = 'all') {
    grid.innerHTML = '';
    const filtered = filter === 'all' ? myProjects : myProjects.filter(p => p.tag === filter);

    filtered.forEach(project => {
        const card = document.createElement('a');
        card.className = 'project-card';
        card.href = project.link;
        card.target = '_blank';
        card.rel = 'noopener';
        card.innerHTML = `
            <span class="badge">${project.tag.toUpperCase()}</span>
            <div class="project-icon"><i data-lucide="${project.icon}"></i></div>
            <h3>${project.name}</h3>
            <p>${project.desc}</p>
            <span class="project-link">View Project <i data-lucide="arrow-right"></i></span>
        `;
        grid.appendChild(card);
    });
    lucide.createIcons();
    observeCards();
}

// Scroll Animation Logic
function observeCards() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.project-card').forEach(card => observer.observe(card));
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function () {
    // Filter Logic - make filter buttons clickable
    document.querySelectorAll('.filter-btn').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            var active = document.querySelector('.filter-btn.active');
            if (active) active.classList.remove('active');
            e.currentTarget.classList.add('active');
            renderProjects(e.currentTarget.dataset.filter);
        });
    });

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var href = this.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            var target = document.querySelector(href);
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });

    renderProjects();
});
