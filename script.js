document.addEventListener('DOMContentLoaded', () => {
    
    // 1. STICKY HEADER (Cabeçalho Fixo ao Rolar)
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. MENU MOBILE TOGGLE
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navbar = document.querySelector('.navbar');
    
    if(mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navbar.classList.toggle('active');
            // Troca ícone
            const icon = mobileBtn.querySelector('i');
            if(navbar.classList.contains('active')){
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
                // Força cor escura no menu aberto
                header.classList.add('scrolled'); 
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // 3. ANIMAÇÃO DE NÚMEROS (CONTADORES)
    const counters = document.querySelectorAll('.counter');
    const speed = 100; // Velocidade

    const animateCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 30);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Ativa animação quando a seção aparece
    const statsSection = document.querySelector('.stats-grid');
    if (statsSection) {
        let animated = false;
        window.addEventListener('scroll', () => {
            const sectionPos = statsSection.getBoundingClientRect().top;
            const screenPos = window.innerHeight / 1.3;
            
            if(sectionPos < screenPos && !animated) {
                animateCounters();
                animated = true;
            }
        });
    }

    // 4. EFEITO FADE-IN (Simples)
    const reveals = document.querySelectorAll('.reveal-left, .reveal-right, .fade-in');
    
    window.addEventListener('scroll', () => {
        reveals.forEach(reveal => {
            const windowHeight = window.innerHeight;
            const elementTop = reveal.getBoundingClientRect().top;
            const elementVisible = 150;

            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    });
});