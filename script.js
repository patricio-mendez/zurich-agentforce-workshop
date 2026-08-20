let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const totalSlides = slides.length;

function showSlide(index) {
    if (index < 0) {
        index = 0;
    } else if (index >= totalSlides) {
        index = totalSlides - 1;
    }

    slides.forEach((slide, i) => {
        slide.classList.remove('active', 'prev');
        if (i === index) {
            slide.classList.add('active');
        } else if (i < index) {
            slide.classList.add('prev');
        }
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });

    currentSlide = index;

    animateSlideContent(slides[currentSlide]);
}

function animateSlideContent(slide) {
    const elements = slide.querySelectorAll('.team-member, .activity-card, .insight-card, .agent-item, .journey-step, .agent-recommendation');

    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';

        setTimeout(() => {
            element.style.transition = 'all 0.5s ease-out';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

function nextSlide() {
    if (currentSlide < totalSlides - 1) {
        showSlide(currentSlide + 1);
    }
}

function prevSlide() {
    if (currentSlide > 0) {
        showSlide(currentSlide - 1);
    }
}

document.getElementById('nextBtn').addEventListener('click', nextSlide);
document.getElementById('prevBtn').addEventListener('click', prevSlide);

dots.forEach(dot => {
    dot.addEventListener('click', () => {
        const slideIndex = parseInt(dot.getAttribute('data-slide'));
        showSlide(slideIndex);
    });
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        nextSlide();
    } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
    } else if (e.key === 'Home') {
        e.preventDefault();
        showSlide(0);
    } else if (e.key === 'End') {
        e.preventDefault();
        showSlide(totalSlides - 1);
    }
});

let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            nextSlide();
        } else {
            prevSlide();
        }
    }
}

let mouseWheelTimeout;
document.addEventListener('wheel', (e) => {
    clearTimeout(mouseWheelTimeout);

    mouseWheelTimeout = setTimeout(() => {
        if (e.deltaY > 30) {
            nextSlide();
        } else if (e.deltaY < -30) {
            prevSlide();
        }
    }, 50);
}, { passive: true });

const agentItems = document.querySelectorAll('.agent-item');
agentItems.forEach((item, index) => {
    item.addEventListener('click', function() {
        this.style.animation = 'pulse 0.5s ease';
        setTimeout(() => {
            this.style.animation = '';
        }, 500);
    });
});

const css = `
@keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
}
`;
const style = document.createElement('style');
style.textContent = css;
document.head.appendChild(style);

function animateCounters() {
    const currentSlideElement = slides[currentSlide];
    const counters = currentSlideElement.querySelectorAll('.metric, .agent-item');

    counters.forEach((counter, index) => {
        setTimeout(() => {
            counter.style.animation = 'slideInLeft 0.5s ease-out';
        }, index * 50);
    });
}

const observerOptions = {
    threshold: 0.5
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.activity-card, .insight-card, .team-member').forEach(el => {
    observer.observe(el);
});

showSlide(0);

document.querySelectorAll('.journey-step').forEach((step, index) => {
    step.addEventListener('mouseenter', function() {
        this.style.zIndex = '100';
    });

    step.addEventListener('mouseleave', function() {
        this.style.zIndex = '1';
    });
});

window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

const teamMembers = document.querySelectorAll('.team-member');
teamMembers.forEach(member => {
    member.addEventListener('click', function() {
        const allMembers = document.querySelectorAll('.team-member');
        allMembers.forEach(m => m.style.opacity = '0.5');
        this.style.opacity = '1';

        setTimeout(() => {
            allMembers.forEach(m => m.style.opacity = '1');
        }, 2000);
    });
});

console.log('%c🚀 Agentforce Workshop Presentation', 'font-size: 20px; color: #0047BB; font-weight: bold;');
console.log('%cNavigate with: Arrow keys, Space, Click arrows, or Swipe', 'font-size: 14px; color: #00A1E0;');
console.log('%cBuilt with ❤️ for Zurich by Salesforce', 'font-size: 12px; color: #666;');
