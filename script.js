document.addEventListener('DOMContentLoaded', () => {
    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 70;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // Active Navigation Highlight
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(li => {
            // Remove parentheses and active class
            let text = li.textContent.replace(/[()]/g, '').trim();
            li.textContent = text;
            li.classList.remove('active');
            
            if (li.getAttribute('href').includes(current)) {
                li.classList.add('active');
                li.textContent = `( ${text} )`;
            }
        });
    });



    // Competency Panel Toggle
    const btnBefore = document.getElementById('btn-before');
    const btnAfter = document.getElementById('btn-after');
    const progressVals = document.querySelectorAll('.progress-val');
    const progressFills = document.querySelectorAll('.progress-fill');
    const compDescs = document.querySelectorAll('.comp-desc');

    function setCompetencyState(state) {
        if (state === 'before') {
            btnBefore.classList.add('active');
            btnAfter.classList.remove('active');
            
            progressVals.forEach(el => el.textContent = el.dataset.before);
            progressFills.forEach(el => el.style.width = el.dataset.before);
            compDescs.forEach(el => el.textContent = el.dataset.before);
        } else {
            btnAfter.classList.add('active');
            btnBefore.classList.remove('active');
            
            progressVals.forEach(el => el.textContent = el.dataset.after);
            progressFills.forEach(el => el.style.width = el.dataset.after);
            compDescs.forEach(el => el.textContent = el.dataset.after);
        }
    }

    if (btnBefore && btnAfter) {
        btnBefore.addEventListener('click', () => setCompetencyState('before'));
        btnAfter.addEventListener('click', () => setCompetencyState('after'));
    }

    // Scroll Animation (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-up').forEach(el => {
        observer.observe(el);
    });
});
