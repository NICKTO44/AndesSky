// ==========================================
// VIDEO PLAYLIST SYSTEM
// ==========================================

// CONFIGURA TUS VIDEOS AQUÍ
const videoPlaylist = [
    {
        src: 'video/parape.mp4',
        type: 'video/mp4'
    },
    {
        src: 'video/parap.mp4',
        type: 'video/mp4'
    }
    // Puedes agregar más videos aquí:
    // {
    //     src: 'video/parapente-urubamba-3.mp4',
    //     type: 'video/mp4'
    // }
];

let currentVideoIndex = 0;
const heroVideo = document.getElementById('heroVideo');
const videoSource = document.getElementById('videoSource');
const indicators = document.querySelectorAll('.video-indicators .indicator');

// Función para cambiar de video
function changeVideo(index) {
    if (index < 0 || index >= videoPlaylist.length) return;
    
    // Animación de transición
    heroVideo.classList.add('transitioning');
    
    setTimeout(() => {
        currentVideoIndex = index;
        const newVideo = videoPlaylist[currentVideoIndex];
        
        // Cambiar la fuente del video
        videoSource.src = newVideo.src;
        videoSource.type = newVideo.type;
        
        // Recargar el video
        heroVideo.load();
        heroVideo.play();
        
        // Quitar animación de transición
        setTimeout(() => {
            heroVideo.classList.remove('transitioning');
        }, 100);
        
        // Actualizar indicadores
        updateIndicators();
    }, 250);
}

// Función para actualizar indicadores
function updateIndicators() {
    indicators.forEach((indicator, index) => {
        if (index === currentVideoIndex) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
}

// Cuando termina un video, pasar al siguiente
heroVideo.addEventListener('ended', () => {
    const nextIndex = (currentVideoIndex + 1) % videoPlaylist.length;
    changeVideo(nextIndex);
});

// Click en indicadores para cambiar video manualmente
indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        changeVideo(index);
    });
});

// Manejo de errores de carga de video
heroVideo.addEventListener('error', (e) => {
    console.error('Error al cargar el video:', e);
    console.log('Intentando cargar el siguiente video...');
    const nextIndex = (currentVideoIndex + 1) % videoPlaylist.length;
    if (nextIndex !== currentVideoIndex) {
        changeVideo(nextIndex);
    }
});

// Asegurar que el video se reproduce en dispositivos móviles
heroVideo.addEventListener('canplay', () => {
    heroVideo.play().catch(error => {
        console.log('Autoplay bloqueado, esperando interacción del usuario');
    });
});

// Reproducir video cuando el usuario interactúa con la página (para móviles)
document.addEventListener('click', function playVideoOnInteraction() {
    if (heroVideo.paused) {
        heroVideo.play();
    }
}, { once: true });

// ==========================================
// Language Data
const translations = {
    es: {
        // Navigation
        'Inicio': 'Inicio',
        'Experiencia': 'Experiencia',
        'Galería': 'Galería',
        'Seguridad': 'Seguridad',
        'Reservar': 'Reservar',
        
        // Hero
        'VUELA SOBRE EL': 'VUELA SOBRE EL',
        'VALLE SAGRADO': 'VALLE SAGRADO',
        'Experimenta la libertad del vuelo en parapente sobre las majestuosas montañas de Urubamba, Cusco': 'Experimenta la libertad del vuelo en parapente sobre las majestuosas montañas de Urubamba, Cusco',
        'Reserva tu Vuelo': 'Reserva tu Vuelo',
        'Conoce Más': 'Conoce Más',
        'Desliza': 'Desliza',
        
        // Experience
        'La Experiencia de Tu Vida': 'La Experiencia de Tu Vida',
        'Descubre por qué somos la mejor opción para volar en el Valle Sagrado': 'Descubre por qué somos la mejor opción para volar en el Valle Sagrado',
        '15-20 Minutos': '15-20 Minutos',
        'Duración promedio del vuelo sobre paisajes espectaculares': 'Duración promedio del vuelo sobre paisajes espectaculares',
        'Vistas 360°': 'Vistas 360°',
        'Del Valle Sagrado, nevados y ruinas incas desde el cielo': 'Del Valle Sagrado, nevados y ruinas incas desde el cielo',
        'Pilotos Certificados': 'Pilotos Certificados',
        'Con años de experiencia y certificaciones internacionales': 'Con años de experiencia y certificaciones internacionales',
        'Fotos & Videos': 'Fotos & Videos',
        'Capturamos tu aventura con cámaras profesionales incluidas': 'Capturamos tu aventura con cámaras profesionales incluidas',
        
        // Gallery
        'Galería': 'Galería',
        'Momentos capturados desde el cielo del Valle Sagrado': 'Momentos capturados desde el cielo del Valle Sagrado',
        'Vista aérea del Valle': 'Vista aérea del Valle',
        'Despegue en Urubamba': 'Despegue en Urubamba',
        'Nevados al horizonte': 'Nevados al horizonte',
        'Aterrizaje suave': 'Aterrizaje suave',
        'Vistas panorámicas': 'Vistas panorámicas',
        'Aventura en pareja': 'Aventura en pareja',
        
        // Safety
        'Tu Seguridad es Nuestra Prioridad': 'Tu Seguridad es Nuestra Prioridad',
        'Equipamiento Certificado': 'Equipamiento Certificado',
        'Utilizamos parapentes de última generación con certificación internacional EN/LTF, revisados constantemente.': 'Utilizamos parapentes de última generación con certificación internacional EN/LTF, revisados constantemente.',
        'Pilotos Profesionales': 'Pilotos Profesionales',
        'Todos nuestros pilotos cuentan con licencia APPI/IPPI y más de 5 años de experiencia volando en el Valle Sagrado.': 'Todos nuestros pilotos cuentan con licencia APPI/IPPI y más de 5 años de experiencia volando en el Valle Sagrado.',
        'Seguro de Accidentes': 'Seguro de Accidentes',
        'Cada vuelo incluye seguro de accidentes personales y responsabilidad civil completo para tu tranquilidad.': 'Cada vuelo incluye seguro de accidentes personales y responsabilidad civil completo para tu tranquilidad.',
        'Condiciones Meteorológicas': 'Condiciones Meteorológicas',
        'Monitoreamos constantemente las condiciones climáticas. Solo volamos cuando es 100% seguro.': 'Monitoreamos constantemente las condiciones climáticas. Solo volamos cuando es 100% seguro.',
        
        // Contact
        '¿Listo para Volar?': '¿Listo para Volar?',
        'Contáctanos por WhatsApp y reserva tu aventura en el Valle Sagrado. Respondemos rápido y en tu idioma.': 'Contáctanos por WhatsApp y reserva tu aventura en el Valle Sagrado. Respondemos rápido y en tu idioma.',
        'Ubicación': 'Ubicación',
        'Horario': 'Horario',
        'Todos los días': 'Todos los días',
        'Precios desde': 'Precios desde',
        'por persona': 'por persona',
        'Incluye: Vuelo, fotos, videos, seguro y transporte': 'Incluye: Vuelo, fotos, videos, seguro y transporte',
        'Envíanos un Mensaje': 'Envíanos un Mensaje',
        'Tu Nombre': 'Tu Nombre',
        'Teléfono / WhatsApp': 'Teléfono / WhatsApp',
        'Número de Personas': 'Número de Personas',
        'Fecha Preferida': 'Fecha Preferida',
        'Mensaje Adicional (Opcional)': 'Mensaje Adicional (Opcional)',
        'Enviar por WhatsApp': 'Enviar por WhatsApp',
        
        // Footer
        'Tu aventura en el cielo del Valle Sagrado': 'Tu aventura en el cielo del Valle Sagrado',
        'Todos los derechos reservados': 'Todos los derechos reservados'
    },
    en: {
        // Navigation
        'Inicio': 'Home',
        'Experiencia': 'Experience',
        'Galería': 'Gallery',
        'Seguridad': 'Safety',
        'Reservar': 'Book Now',
        
        // Hero
        'VUELA SOBRE EL': 'FLY OVER THE',
        'VALLE SAGRADO': 'SACRED VALLEY',
        'Experimenta la libertad del vuelo en parapente sobre las majestuosas montañas de Urubamba, Cusco': 'Experience the freedom of paragliding over the majestic mountains of Urubamba, Cusco',
        'Reserva tu Vuelo': 'Book Your Flight',
        'Conoce Más': 'Learn More',
        'Desliza': 'Scroll',
        
        // Experience
        'La Experiencia de Tu Vida': 'The Experience of a Lifetime',
        'Descubre por qué somos la mejor opción para volar en el Valle Sagrado': 'Discover why we are the best choice to fly in the Sacred Valley',
        '15-20 Minutos': '15-20 Minutes',
        'Duración promedio del vuelo sobre paisajes espectaculares': 'Average flight duration over spectacular landscapes',
        'Vistas 360°': '360° Views',
        'Del Valle Sagrado, nevados y ruinas incas desde el cielo': 'Of the Sacred Valley, snow-capped mountains and Inca ruins from the sky',
        'Pilotos Certificados': 'Certified Pilots',
        'Con años de experiencia y certificaciones internacionales': 'With years of experience and international certifications',
        'Fotos & Videos': 'Photos & Videos',
        'Capturamos tu aventura con cámaras profesionales incluidas': 'We capture your adventure with professional cameras included',
        
        // Gallery
        'Galería': 'Gallery',
        'Momentos capturados desde el cielo del Valle Sagrado': 'Moments captured from the sky of the Sacred Valley',
        'Vista aérea del Valle': 'Aerial view of the Valley',
        'Despegue en Urubamba': 'Takeoff in Urubamba',
        'Nevados al horizonte': 'Snow peaks on horizon',
        'Aterrizaje suave': 'Smooth landing',
        'Vistas panorámicas': 'Panoramic views',
        'Aventura en pareja': 'Couple adventure',
        
        // Safety
        'Tu Seguridad es Nuestra Prioridad': 'Your Safety is Our Priority',
        'Equipamiento Certificado': 'Certified Equipment',
        'Utilizamos parapentes de última generación con certificación internacional EN/LTF, revisados constantemente.': 'We use latest generation paragliders with international EN/LTF certification, constantly reviewed.',
        'Pilotos Profesionales': 'Professional Pilots',
        'Todos nuestros pilotos cuentan con licencia APPI/IPPI y más de 5 años de experiencia volando en el Valle Sagrado.': 'All our pilots have APPI/IPPI license and over 5 years of experience flying in the Sacred Valley.',
        'Seguro de Accidentes': 'Accident Insurance',
        'Cada vuelo incluye seguro de accidentes personales y responsabilidad civil completo para tu tranquilidad.': 'Each flight includes complete personal accident and liability insurance for your peace of mind.',
        'Condiciones Meteorológicas': 'Weather Conditions',
        'Monitoreamos constantemente las condiciones climáticas. Solo volamos cuando es 100% seguro.': 'We constantly monitor weather conditions. We only fly when it\'s 100% safe.',
        
        // Contact
        '¿Listo para Volar?': 'Ready to Fly?',
        'Contáctanos por WhatsApp y reserva tu aventura en el Valle Sagrado. Respondemos rápido y en tu idioma.': 'Contact us via WhatsApp and book your adventure in the Sacred Valley. We respond quickly and in your language.',
        'Ubicación': 'Location',
        'Horario': 'Schedule',
        'Todos los días': 'Every day',
        'Precios desde': 'Prices from',
        'por persona': 'per person',
        'Incluye: Vuelo, fotos, videos, seguro y transporte': 'Includes: Flight, photos, videos, insurance and transportation',
        'Envíanos un Mensaje': 'Send us a Message',
        'Tu Nombre': 'Your Name',
        'Teléfono / WhatsApp': 'Phone / WhatsApp',
        'Número de Personas': 'Number of People',
        'Fecha Preferida': 'Preferred Date',
        'Mensaje Adicional (Opcional)': 'Additional Message (Optional)',
        'Enviar por WhatsApp': 'Send via WhatsApp',
        
        // Footer
        'Tu aventura en el cielo del Valle Sagrado': 'Your adventure in the sky of the Sacred Valley',
        'Todos los derechos reservados': 'All rights reserved'
    }
};

let currentLang = 'es';

// Language Switcher
function switchLanguage(lang) {
    currentLang = lang;
    
    // Update all elements with data attributes
    document.querySelectorAll('[data-es]').forEach(element => {
        if (lang === 'es') {
            element.textContent = element.getAttribute('data-es');
        } else {
            element.textContent = element.getAttribute('data-en');
        }
    });
    
    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        }
    });
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
}

// Language toggle buttons
document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        switchLanguage(lang);
        
        // Cerrar menú móvil después de cambiar idioma
        const navMenu = document.querySelector('.nav-menu');
        const hamburger = document.querySelector('.hamburger');
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const targetPosition = target.offsetTop - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.experience-card, .gallery-item, .safety-feature').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// WhatsApp Form Handler
const contactForm = document.getElementById('contactForm');
const whatsappNumber = '51927391918'; // Tu número de WhatsApp (Perú +51)

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const people = document.getElementById('people').value;
    const date = document.getElementById('date').value;
    const message = document.getElementById('message').value;
    
    // Format date
    const dateObj = new Date(date);
    const formattedDate = dateObj.toLocaleDateString(currentLang === 'es' ? 'es-ES' : 'en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    // Create WhatsApp message
    let whatsappMessage = '';
    
    if (currentLang === 'es') {
        whatsappMessage = `¡Hola! Me gustaría reservar un vuelo en parapente 🪂

*Nombre:* ${name}
*Teléfono:* ${phone}
*Número de personas:* ${people}
*Fecha preferida:* ${formattedDate}`;
        
        if (message) {
            whatsappMessage += `\n*Mensaje:* ${message}`;
        }
        
        whatsappMessage += '\n\n¡Espero su confirmación! 🏔️';
    } else {
        whatsappMessage = `Hello! I would like to book a paragliding flight 🪂

*Name:* ${name}
*Phone:* ${phone}
*Number of people:* ${people}
*Preferred date:* ${formattedDate}`;
        
        if (message) {
            whatsappMessage += `\n*Message:* ${message}`;
        }
        
        whatsappMessage += '\n\nI await your confirmation! 🏔️';
    }
    
    // Encode message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    // Create WhatsApp URL
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappURL, '_blank');
    
    // Optional: Reset form after sending
    contactForm.reset();
});

// Set minimum date for date input to today
const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);

// Gallery item click effect
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
        item.style.transform = 'scale(0.95)';
        setTimeout(() => {
            item.style.transform = 'scale(1.05)';
        }, 150);
    });
});

// Parallax effect for hero section (disabled when video is active)
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    const mountainLayers = document.querySelectorAll('.mountain-layer');
    
    if (heroContent && scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - (scrolled / 500);
        
        // Desactivado el parallax de las capas cuando hay video
        // mountainLayers.forEach((layer, index) => {
        //     const speed = (index + 1) * 0.2;
        //     layer.style.transform = `translateY(${scrolled * speed}px)`;
        // });
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Console welcome message
console.log('%c🪂 Andes Sky Paragliding', 'color: #FF6B35; font-size: 20px; font-weight: bold;');
console.log('%cTu aventura en el Valle Sagrado comienza aquí', 'color: #004E89; font-size: 14px;');
console.log('%cYour adventure in the Sacred Valley starts here', 'color: #004E89; font-size: 14px;');

// ==========================================
// GALLERY IMAGE HANDLING
// ==========================================

// Manejar errores de carga de imágenes en la galería
document.addEventListener('DOMContentLoaded', function() {
    const galleryImages = document.querySelectorAll('.gallery-image');
    
    galleryImages.forEach((img, index) => {
        img.addEventListener('error', function() {
            console.log(`Imagen ${index + 1} no encontrada, usando placeholder`);
            // La imagen fallará y el CSS mostrará el gradiente de fondo automáticamente
        });
        
        img.addEventListener('load', function() {
            console.log(`✅ Imagen ${index + 1} cargada correctamente`);
        });
    });
    
    // Simple lightbox para la galería
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('.gallery-image');
            const alt = img ? img.alt : 'Imagen de galería';
            
            if (img && img.complete && img.naturalWidth > 0) {
                openLightbox(img.src, alt);
            }
        });
    });
});

// Función para abrir lightbox simple
function openLightbox(imgSrc, imgAlt) {
    // Crear lightbox
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <span class="lightbox-close">&times;</span>
            <img src="${imgSrc}" alt="${imgAlt}">
            <p>${imgAlt}</p>
        </div>
    `;
                            
    document.body.appendChild(lightbox);
    document.body.style.overflow = 'hidden';
    
    // Cerrar al hacer clic en X o fuera de la imagen
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox || e.target.className === 'lightbox-close') {
            closeLightbox(lightbox);
        }
    });
    
    // Cerrar con tecla Escape
    document.addEventListener('keydown', function escapeHandler(e) {
        if (e.key === 'Escape') {
            closeLightbox(lightbox);
            document.removeEventListener('keydown', escapeHandler);
        }
    });
    
    // Animación de entrada
    setTimeout(() => lightbox.classList.add('active'), 10);
}

function closeLightbox(lightbox) {
    lightbox.classList.remove('active');
    setTimeout(() => {
        document.body.removeChild(lightbox);
        document.body.style.overflow = '';
    }, 300);
}