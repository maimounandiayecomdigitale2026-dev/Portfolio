/* ==========================================================================
   CONFIGURATION
   ========================================================================== */
const CONFIG = {
    // Adresse e-mail personnelle pour la réception des messages mailto
    email: "maimouanandiaye.comdigitale2026@gmail.com",
    
    // Liste des intitulés de poste animés dans la section Hero
    jobTitles: [
        "Community Manager",
        "Social Media Manager",
        "Chargée de Communication Digitale",
        "Spécialiste Marketing Digital"
    ]
};

/* ==========================================================================
   1. EFFET MACHINE À ÉCRIRE (TYPEWRITER)
   ========================================================================== */
class TypeWriter {
    constructor(txtElement, words, wait = 3000) {
        this.txtElement = txtElement;
        this.words = words;
        this.txt = '';
        this.wordIndex = 0;
        this.wait = parseInt(wait, 10);
        this.type();
        this.isDeleting = false;
    }

    type() {
        const current = this.wordIndex % this.words.length;
        const fullTxt = this.words[current];

        if (this.isDeleting) {
            this.txt = fullTxt.substring(0, this.txt.length - 1);
        } else {
            this.txt = fullTxt.substring(0, this.txt.length + 1);
        }

        this.txtElement.innerHTML = this.txt;

        let typeSpeed = 100;

        if (this.isDeleting) {
            typeSpeed /= 2;
        }

        if (!this.isDeleting && this.txt === fullTxt) {
            typeSpeed = this.wait;
            this.isDeleting = true;
        } else if (this.isDeleting && this.txt === '') {
            this.isDeleting = false;
            this.wordIndex++;
            typeSpeed = 500;
        }

        // Respect du prefers-reduced-motion
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!prefersReducedMotion) {
            setTimeout(() => this.type(), typeSpeed);
        } else {
            this.txtElement.innerHTML = this.words[0]; // Titre fixe si animations réduites
        }
    }
}

/* ==========================================================================
   2. FORMULAIRE DE CONTACT (MAILTO)
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;

        // Structure du message
        const bodyText = `Bonjour Maimouna,\n\nVous avez reçu un nouveau message depuis votre portfolio :\n\nNom : ${name}\nEmail : ${email}\n\nMessage :\n${message}`;

        // Encodage pour lien mailto
        const mailtoUrl = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;

        // Redirection vers l'application de messagerie
        window.location.href = mailtoUrl;
    });
}

/* ==========================================================================
   3. NAVIGATION RESPONSIVE, STICKY & SCROLL ACTIVE
   ========================================================================== */
function initNavigation() {
    const header = document.getElementById('header');
    const burger = document.getElementById('burger-menu');
    const navLinks = document.getElementById('nav-links');
    const links = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section, .hero-section');

    // Sticky Header
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Lien actif selon la section
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute('id');
            }
        });

        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    // Toggle menu mobile
    burger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Fermeture du menu mobile au clic
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}

/* ==========================================================================
   4. ANIMATIONS D'APPARITION PROGRESSIVE (INTERSECTION OBSERVER)
   ========================================================================== */
function initScrollAnimations() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
        document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.15
    });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ==========================================================================
   5. INITIALISATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    // Année automatique dans le footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // Typewriter
    const txtElement = document.getElementById('typewriter');
    if (txtElement && CONFIG.jobTitles.length > 0) {
        new TypeWriter(txtElement, CONFIG.jobTitles, 4000);
    }

    // Lancement des fonctions
    initContactForm();
    initNavigation();
    initScrollAnimations();
});