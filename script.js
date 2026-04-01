/* ============================================
   JAVASCRIPT - FUNCȚIONALITĂȚI INTERACTIVE
   ============================================ */

// ========== 1. HAMBURGER MENU ==========
// Selectează elementele din HTML
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

// Adaugă event listener pe butonul hamburger
hamburger.addEventListener('click', () => {
    // Toggle clasa 'active' pentru a deschide/închide meniul
    navMenu.classList.toggle('active');
    
    // Animație pentru iconul hamburger
    hamburger.classList.toggle('active');
});

// Închide meniul când se face clic pe o legătură
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ========== 2. SCROLL TO TOP BUTTON ==========
const scrollTopBtn = document.getElementById('scrollTopBtn');

// Arată butonul când se face scroll în jos
window.addEventListener('scroll', () => {
    // Dacă s-a făcut scroll mai mult de 300px, arată butonul
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

// Scroll la top când se face clic pe buton
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========== 3. EFECTE HOVER ȘI ANIMAȚII ==========

// Adaugă efect de fade-in la secțiunile wonder
const wonders = document.querySelectorAll('.wonder');
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.animation = 'fadeIn 0.6s ease-in';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observă toate secțiunile wonder
wonders.forEach(wonder => {
    observer.observe(wonder);
});

// ========== 4. EFECT DE HIGHLIGHTING LA NAVIGARE ==========

// Detectează secțiunea activă pe măsură ce se face scroll
window.addEventListener('scroll', () => {
    let current = '';
    
    // Selectează toate secțiunile
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        // Verifică dacă secțiunea este vizibilă
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    // Elimină clasa active de la toate linkurile
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    // Adaugă clasa active la linkul corespunzător secțiunii curente
    if (current) {
        const activeLink = document.querySelector(`a[href="#${current}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }
});

// ========== 5. EFECT DE ANIMAȚIE LA SCROLL ==========

// Creează un efect de parallax subtle la hero section
const home = document.querySelector('.home');

window.addEventListener('scroll', () => {
    const scrollPosition = window.pageYOffset;
    
    // Doar dacă suntem pe sectiunea home
    if (scrollPosition < window.innerHeight) {
        home.style.backgroundPosition = `0% ${scrollPosition * 0.5}px`;
    }
});

// ========== 6. PRELOADER (OPTIONAL) ==========

// Arată un preloader și îl ascunde când pagina se încarcă complet
window.addEventListener('load', () => {
    // Pagina s-a încărcat complet
    document.body.style.opacity = '1';
});

// ========== 7. SMOOTH SCROLL PENTRU NAVIGARE ==========

// Deja configurat în CSS cu: html { scroll-behavior: smooth; }
// Dar îl setăm și prin JavaScript pentru compatibilitate mai bună

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        
        if (targetId) {
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ========== 8. INFORMAȚII PENTRU DEBUGGING ==========

// Loghează un mesaj în consola pentru a confirma că JS-ul funcționează
console.log('%c🌍 Site 7 Minuni ale Lumii Moderne - Activ!', 
    'color: #e94560; font-size: 14px; font-weight: bold;');
console.log('Pagina s-a încărcat cu succes. JavaScript funcționează normal.');
