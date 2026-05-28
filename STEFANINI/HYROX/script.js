//AGUARDE O CARREGAMENTO DO DOM
document.addEventListener("DOMContentLoaded",  () => {

    // ---1. MENU HAMBÚRGER --- 
    const menuToggle = document.getElementById('menu-toggle');
    const navlist = document.querySelector('nav ul');

    menuToggle.addEventListener('click', () => {
        navlist.classList.toggle('active');
        //Muda o ícone de ☰ para X quando aberto 
        menuToggle.textContent = navlist.classList.contains('active') ? '✖' : '☰';
    });

    //Fechar o menu ao clicar em um link (importante para um mobile)
    document.querySelectorAll("nav ul li a").forEach(link => {
        link.addEventListener('click', () => {
            navlist.classList.remove('active');
            menuToggle.textContent = "☰";
        });
    });

    //---2. SCROLL SUAVE ---
    document.querySelectorAll("a[href^='#']").forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
});

//---3. REVEAL ON SCROLL (Animação de surgimento)---
const elementsToReveal = document.querySelectorAll('.reveal-on-scroll');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, { threshold: 0.1 });

elementsToReveal.forEach(el => observer.observe(el));
});

