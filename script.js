// Fecha de inicio de la relación (CAMBIA ESTA FECHA)
const startDate = new Date('2025-10-17'); // Formato: 'YYYY-MM-DD'

// Captions de las fotos
const photoCaptions = [
    "Nuestro primer momento juntos",
    "Ese día que me hiciste sonreír",
    "Cuando supe que eres especial",
    "Un recuerdo hermoso",
    "Tu sonrisa que amo",
    "Juntos en la aventura"
];

let currentPhotoIndex = 0;

// Actualizar contador de tiempo
function updateCounter() {
    const now = new Date();
    const diff = now - startDate;
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
}

// Scroll suave a la galería
function scrollToGallery() {
    document.getElementById('gallery').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

// Rutas de las fotos
const photoSources = [
    'images/1.jpeg',
    'images/2.jpeg',
    'images/3.jpeg',
    'images/4.jpeg',
    'images/5.jpeg',
    'images/6.jpeg'
];

// Abrir modal de foto
function openModal(index) {
    currentPhotoIndex = index;
    const modal = document.getElementById('photoModal');
    const modalImage = document.getElementById('modalImage');
    const caption = document.getElementById('modalCaption');
    
    modalImage.src = photoSources[index];
    modal.classList.add('active');
    caption.textContent = photoCaptions[index];
    
    // Prevenir scroll del body
    document.body.style.overflow = 'hidden';
}

// Cerrar modal
function closeModal() {
    const modal = document.getElementById('photoModal');
    modal.classList.remove('active');
    
    // Restaurar scroll del body
    document.body.style.overflow = 'auto';
}

// Cambiar foto en el modal
function changePhoto(direction) {
    currentPhotoIndex += direction;
    
    // Ciclo circular
    if (currentPhotoIndex < 0) {
        currentPhotoIndex = photoCaptions.length - 1;
    } else if (currentPhotoIndex >= photoCaptions.length) {
        currentPhotoIndex = 0;
    }
    
    const modalImage = document.getElementById('modalImage');
    const caption = document.getElementById('modalCaption');
    
    modalImage.src = photoSources[currentPhotoIndex];
    caption.textContent = photoCaptions[currentPhotoIndex];
}

// Cerrar modal con tecla Escape
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// Navegación con flechas del teclado
document.addEventListener('keydown', function(event) {
    const modal = document.getElementById('photoModal');
    if (modal.classList.contains('active')) {
        if (event.key === 'ArrowLeft') {
            changePhoto(-1);
        } else if (event.key === 'ArrowRight') {
            changePhoto(1);
        }
    }
});

// Animación de entrada para elementos al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animación
window.addEventListener('DOMContentLoaded', function() {
    // Iniciar contador
    updateCounter();
    setInterval(updateCounter, 60000); // Actualizar cada minuto
    
    // Observar tarjetas de razones
    const reasonCards = document.querySelectorAll('.reason-card');
    reasonCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
});

// Crear confetti al llegar al mensaje final
function createConfetti() {
    const colors = ['#FFD6E8', '#E5D4FF', '#D4E5FF', '#D4FFEA', '#FFE5D4', '#FFF9D4'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.opacity = '1';
        confetti.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '9999';
        confetti.style.borderRadius = '50%';
        
        document.body.appendChild(confetti);
        
        // Animar confetti
        const fallDuration = Math.random() * 3 + 2;
        const fallDelay = Math.random() * 2;
        
        confetti.animate([
            { 
                transform: `translateY(0) rotate(0deg)`,
                opacity: 1 
            },
            { 
                transform: `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 720}deg)`,
                opacity: 0 
            }
        ], {
            duration: fallDuration * 1000,
            delay: fallDelay * 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }).onfinish = () => confetti.remove();
    }
}

// Activar confetti cuando se llegue al mensaje final
const finalMessage = document.querySelector('.final-message');
const confettiObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            createConfetti();
            confettiObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

if (finalMessage) {
    confettiObserver.observe(finalMessage);
}
