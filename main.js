document.addEventListener('DOMContentLoaded', () => {
    // Navigation Toggle
    const mobileMenu = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });
    }

    // Sticky Header
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(5, 5, 5, 0.98)';
            header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
        } else {
            header.style.background = 'rgba(5, 5, 5, 0.95)';
            header.style.boxShadow = 'none';
        }
    });

    // Intersection Observer for Animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });

    // Countdown Timer (if present)
    const countdown = document.getElementById('countdown');
    if (countdown) {
        const targetDate = new Date().getTime() + (1000 * 60 * 60 * 24 * 14); // 14 days from now
        setInterval(() => {
            const now = new Date().getTime();
            const distance = targetDate - now;

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            document.getElementById('days').innerText = days;
            document.getElementById('hours').innerText = hours;
            document.getElementById('minutes').innerText = minutes;
            document.getElementById('seconds').innerText = seconds;
        }, 1000);
    }

    // Ticket Retrieval Logic
    const ticketForm = document.getElementById('ticket-retrieval-form');
    if (ticketForm) {
        ticketForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('retrieval-email').value;
            // Simulate API call
            const resultDiv = document.getElementById('ticket-result');
            resultDiv.innerHTML = `<div class="loading-spinner">Searching...</div>`;
            setTimeout(() => {
                // Mock result
                if(email.includes('@')) {
                    resultDiv.innerHTML = `
                        <div class="ticket-card success">
                            <h3>Ticket Found!</h3>
                            <p><strong>Event:</strong> Neon Nights 2026</p>
                            <p><strong>Type:</strong> VIP Access</p>
                            <p><strong>Holder:</strong> ${email.split('@')[0]}</p>
                            <button class="btn btn-primary" style="margin-top:10px;">Download PDF</button>
                        </div>
                    `;
                } else {
                    resultDiv.innerHTML = `<p class="error">No ticket found for this email.</p>`;
                }
            }, 1500);
        });
    }
});
