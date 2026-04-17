document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Hamburger menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', navLinks.classList.contains('open'));
    });

    // Close menu when clicking a nav link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('open');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });

    // Reveal elements on scroll
    function reveal() {
        const reveals = document.querySelectorAll('.reveal');
        
        for (let i = 0; i < reveals.length; i++) {
            const windowHeight = window.innerHeight;
            const elementTop = reveals[i].getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add('active');
            }
        }
    }

    window.addEventListener('scroll', reveal);
    reveal(); // Trigger once on load

    // Modal Appointment System
    const agendarBtns = document.querySelectorAll('.btn-agendar');
    const modal = document.getElementById('appointmentModal');
    const closeBtn = document.querySelector('.close-modal');
    const form = document.getElementById('appointmentForm');
    const successMsg = document.getElementById('successMessage');
    
    agendarBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            if(modal) {
                modal.classList.add('show');
                form.style.display = 'block';
                successMsg.style.display = 'none';
                form.reset();
            }
        });
    });

    if(closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('show');
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });

    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Simulación de guardado de la cita (luego podemos conectarlo a base de datos o Dentalink)
            const formData = new FormData(form);
            console.log("Cita agendada para:", Object.fromEntries(formData));
            
            // Mostrar mensaje de éxito
            form.style.display = 'none';
            successMsg.style.display = 'block';
            
            // Cerrar el modal automáticamente después de 4 segundos
            setTimeout(() => {
                modal.classList.remove('show');
            }, 4000);
        });
    }
});
