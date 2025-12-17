document.addEventListener('DOMContentLoaded', () => {
    
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    const track = document.getElementById('track');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const cards = document.querySelectorAll('.menu-card');

    let currentIndex = 0;
    
    function getVisibleItems() {
        if (window.innerWidth <= 768) return 1;
        if (window.innerWidth <= 1024) return 3;
        return 4;
    }

    function updateCarousel() {
        const visibleItems = getVisibleItems();
        const itemWidth = 100 / visibleItems;
        const moveAmount = -(currentIndex * itemWidth);
        track.style.transform = `translateX(${moveAmount}%)`;

        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex >= (cards.length - visibleItems);
    }

    if(prevBtn && nextBtn) {
        nextBtn.addEventListener('click', () => {
            const visibleItems = getVisibleItems();
            if (currentIndex < cards.length - visibleItems) {
                currentIndex++;
                updateCarousel();
            }
        });

        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateCarousel();
            }
        });

        window.addEventListener('resize', () => {
            currentIndex = 0;
            updateCarousel();
        });
        
        updateCarousel();
    }

    function showToast(message) {
        const toast = document.createElement('div');
        toast.innerHTML = `<i class="fas fa-check-circle"></i> ${message} added to cart!`;
        
        Object.assign(toast.style, {
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            backgroundColor: '#982121',
            color: 'white',
            padding: '15px 25px',
            borderRadius: '8px',
            boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
            zIndex: '9999',
            fontSize: '1rem',
            fontWeight: '600',
            opacity: '0',
            transform: 'translateY(20px)',
            transition: 'all 0.4s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
        });

        document.body.appendChild(toast);

        requestAnimationFrame(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translateY(0)';
        });

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(20px)';
            setTimeout(() => toast.remove(), 400);
        }, 2500);
    }

    const cartButtons = document.querySelectorAll('.cart-btn');
    cartButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.food-card') || this.closest('.offer-card');
            const title = card.querySelector('h3').innerText;
            
            const originalText = this.innerText;
            this.innerText = 'Added';
            this.style.backgroundColor = '#813531';
            
            showToast(title);

            setTimeout(() => {
                this.innerText = originalText;
                this.style.backgroundColor = '';
            }, 2000);
        });
    });

    const observerOptions = {
        threshold: 0.15 
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));
});