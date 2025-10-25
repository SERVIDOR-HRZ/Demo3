// Funcionalidades para la landing page de AM Consultores Contables

document.addEventListener('DOMContentLoaded', function() {
    
    // Función para manejar el scroll suave
    function scrollSuave() {
        const enlaces = document.querySelectorAll('a[href^="#"]');
        
        enlaces.forEach(enlace => {
            enlace.addEventListener('click', function(e) {
                e.preventDefault();
                
                const objetivo = document.querySelector(this.getAttribute('href'));
                if (objetivo) {
                    objetivo.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
    
    // Efecto hover para el botón de WhatsApp
    function efectosBotonWhatsApp() {
        const botonWhatsApp = document.querySelector('.imagen-whatsapp');
        
        if (botonWhatsApp) {
            botonWhatsApp.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-2px) scale(1.02)';
            });
            
            botonWhatsApp.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        }
    }
    
    // Efecto hover para el botón de información
    function efectosBotonInformacion() {
        const botonInformacion = document.querySelector('.boton-informacion');
        
        if (botonInformacion) {
            botonInformacion.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-3px) scale(1.02)';
            });
            
            botonInformacion.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        }
    }
    
    // Animación de entrada para elementos de la cabecera
    function animacionEntrada() {
        const elementosCabecera = document.querySelectorAll('.logo, .imagen-asesorias, .imagen-whatsapp');
        
        elementosCabecera.forEach((elemento, indice) => {
            elemento.style.opacity = '0';
            elemento.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                elemento.style.transition = 'all 0.6s ease';
                elemento.style.opacity = '1';
                elemento.style.transform = 'translateY(0)';
            }, indice * 150);
        });
    }
    
    // Animación de entrada para la sección hero
    function animacionHero() {
        const elementosHero = document.querySelectorAll('.titulo-principal, .texto-principal, .boton-informacion');
        
        elementosHero.forEach((elemento, indice) => {
            elemento.style.opacity = '0';
            elemento.style.transform = 'translateX(-30px)';
            
            setTimeout(() => {
                elemento.style.transition = 'all 0.8s ease';
                elemento.style.opacity = '1';
                elemento.style.transform = 'translateX(0)';
            }, 300 + (indice * 200));
        });
    }
    
    // Función para tracking de clicks en WhatsApp del header
    function trackingWhatsAppHeader() {
        const botonWhatsApp = document.querySelector('.imagen-whatsapp');
        
        if (botonWhatsApp) {
            botonWhatsApp.closest('a').addEventListener('click', function() {
                console.log('Click en botón WhatsApp Header - Contacto iniciado');
            });
        }
    }
    
    // Función para tracking de clicks en botón de información
    function trackingBotonInformacion() {
        const botonInformacion = document.querySelector('.boton-informacion');
        
        if (botonInformacion) {
            botonInformacion.addEventListener('click', function() {
                console.log('Click en botón "Quiero más información" - Consulta sobre declaración de renta');
            });
        }
    }
    
    // Responsive: Menú móvil y efectos de scroll
    function efectosScroll() {
        const cabecera = document.querySelector('.cabecera');
        
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                cabecera.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
            } else {
                cabecera.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            }
        });
    }
    
    // Función para animar el contador
    function animateCounter(element, end, duration) {
        let start = 0;
        const increment = end / (duration / 16); // 16ms es aproximadamente 60fps
        const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
                element.textContent = Math.floor(end);
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start);
            }
        }, 16);
    }
    
    // Función para verificar si un elemento está visible en la ventana
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
    
    // Iniciar la animación cuando el elemento sea visible
    function checkScroll() {
        const contadores = document.querySelectorAll('[data-contador]');
        contadores.forEach(contador => {
            if (!contador.hasAttribute('data-animado') && isElementInViewport(contador)) {
                const valorFinal = parseInt(contador.getAttribute('data-contador'));
                animateCounter(contador, valorFinal, 2000); // 2000ms = 2 segundos
                contador.setAttribute('data-animado', 'true');
            }
        });
    }

    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Verificar al cargar la página
    
    // Tracking para los nuevos botones
    function trackingBotonContacto() {
        const botonContacto = document.querySelector('.boton-contacto');
        
        if (botonContacto) {
            botonContacto.addEventListener('click', function() {
                console.log('Click en botón "Quiero que me contacten" - Solicitud de contacto desde sección "Por qué elegirnos"');
            });
        }
    }
    
    // Animaciones para las nuevas secciones
    function animacionSecciones() {
        const elementosExperiencia = document.querySelectorAll('.titulo-experiencia, .texto-experiencia');
        const elementosServicios = document.querySelectorAll('.titulo-servicios, .tarjeta-servicio');
        const elementosPorQue = document.querySelectorAll('.titulo-por-que, .caracteristica');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.3
        });
        
        // Configurar elementos de experiencia
        elementosExperiencia.forEach((elemento, indice) => {
            elemento.style.opacity = '0';
            elemento.style.transform = 'translateY(30px)';
            elemento.style.transition = `all 0.8s ease ${indice * 0.2}s`;
            observer.observe(elemento);
        });
        
        // Configurar elementos de servicios
        elementosServicios.forEach((elemento, indice) => {
            elemento.style.opacity = '0';
            elemento.style.transform = 'translateY(30px)';
            elemento.style.transition = `all 0.8s ease ${indice * 0.2}s`;
            observer.observe(elemento);
        });
        
        // Configurar elementos de "Por qué elegirnos"
        elementosPorQue.forEach((elemento, indice) => {
            elemento.style.opacity = '0';
            elemento.style.transform = 'translateY(30px)';
            elemento.style.transition = `all 0.8s ease ${indice * 0.1}s`;
            observer.observe(elemento);
        });
    }
    
    // Función para manejar las animaciones de scroll
    function handleScrollAnimations() {
        const elementos = document.querySelectorAll('.fade-in, .slide-left, .slide-right, .scale-up');
        
        const observador = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                } else {
                    entry.target.classList.remove('visible');
                }
            });
        }, {
            threshold: 0.1
        });

        elementos.forEach(elemento => {
            observador.observe(elemento);
        });
    }

    // Función para manejar las animaciones de entrada
    function inicializarAnimacionesDeEntrada() {
        // Elementos que se animarán desde la izquierda
        const elementosIzquierda = document.querySelectorAll('.seccion-experiencia .contenido-experiencia, .seccion-outsourcing .contenido-outsourcing, .seccion-contacto .columna-texto');
        
        // Elementos que se animarán desde la derecha
        const elementosDerecha = document.querySelectorAll('.seccion-experiencia .imagen-experiencia, .seccion-outsourcing .imagen-outsourcing, .seccion-contacto .columna-formulario');
        
        // Elementos que se animarán desde abajo
        const elementosAbajo = document.querySelectorAll('.tarjeta-servicio, .caracteristica-especial, .cliente');
        
        // Configurar el observador
        const observador = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const elemento = entry.target;
                    
                    if (elemento.classList.contains('desde-izquierda')) {
                        elemento.style.transform = 'translateX(0)';
                        elemento.style.opacity = '1';
                    } else if (elemento.classList.contains('desde-derecha')) {
                        elemento.style.transform = 'translateX(0)';
                        elemento.style.opacity = '1';
                    } else if (elemento.classList.contains('desde-abajo')) {
                        elemento.style.transform = 'translateY(0)';
                        elemento.style.opacity = '1';
                    }
                }
            });
        }, {
            threshold: 0.2
        });

        // Aplicar clases y configurar elementos desde la izquierda
        elementosIzquierda.forEach(elemento => {
            elemento.classList.add('desde-izquierda');
            elemento.style.transform = 'translateX(-100px)';
            elemento.style.opacity = '0';
            elemento.style.transition = 'all 0.8s ease';
            observador.observe(elemento);
        });

        // Aplicar clases y configurar elementos desde la derecha
        elementosDerecha.forEach(elemento => {
            elemento.classList.add('desde-derecha');
            elemento.style.transform = 'translateX(100px)';
            elemento.style.opacity = '0';
            elemento.style.transition = 'all 0.8s ease';
            observador.observe(elemento);
        });

        // Aplicar clases y configurar elementos desde abajo
        elementosAbajo.forEach((elemento, index) => {
            elemento.classList.add('desde-abajo');
            elemento.style.transform = 'translateY(50px)';
            elemento.style.opacity = '0';
            elemento.style.transition = `all 0.8s ease ${index * 0.1}s`;
            observador.observe(elemento);
        });
    }

    // Inicializar todas las funciones
    scrollSuave();
    efectosBotonWhatsApp();
    efectosBotonInformacion();
    animacionEntrada();
    animacionHero();
    trackingWhatsAppHeader();
    trackingBotonInformacion();
    efectosScroll();
    trackingBotonContacto();
    animacionSecciones();
    handleScrollAnimations();
    inicializarAnimacionesDeEntrada();
    
    console.log('AM Consultores Contables - Landing page cargada correctamente');
    console.log('Secciones de experiencia, servicios y "Por qué elegirnos" agregadas exitosamente');
    console.log('Contador animado configurado');
    console.log('Animaciones de entrada configuradas exitosamente');

    // Funcionalidad del modal de video
    const botonVideo = document.getElementById('botonVideo');
    const modalVideo = document.getElementById('modalVideo');
    const cerrarModal = document.getElementById('cerrarModal');
    const iframeContenido = document.getElementById('iframeContenido');

    // Función para abrir el modal
    function abrirModal() {
        modalVideo.classList.add('activo');
        // Carga el video de YouTube en el iframe
        iframeContenido.src = 'https://www.youtube.com/embed/Yi4iN3-hWPI?si=N-4zeRddy0yYZhZD';
        // Previene el scroll del body
        document.body.style.overflow = 'hidden';
    }

    // Función para cerrar el modal
    function cerrarModalVideo() {
        modalVideo.classList.remove('activo');
        // Limpia el iframe
        iframeContenido.src = 'about:blank';
        // Restaura el scroll del body
        document.body.style.overflow = '';
    }

    // Event listeners
    botonVideo.addEventListener('click', abrirModal);
    cerrarModal.addEventListener('click', cerrarModalVideo);

    // Cerrar modal al hacer clic fuera del contenido
    modalVideo.addEventListener('click', function(e) {
        if (e.target === modalVideo) {
            cerrarModalVideo();
        }
    });

    // Cerrar modal con la tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modalVideo.classList.contains('activo')) {
            cerrarModalVideo();
        }
    });

    // Carrusel de clientes
    const carrusel = document.querySelector('.carrusel-contenedor');
    const slides = document.querySelectorAll('.carrusel-slide');
    const indicadoresContainer = document.querySelector('.carrusel-indicadores');
    let currentSlide = 0;
    let touchStartX = 0;
    let touchEndX = 0;

    // Crear indicadores
    slides.forEach((_, index) => {
        const indicador = document.createElement('div');
        indicador.classList.add('indicador');
        if (index === 0) indicador.classList.add('activo');
        indicador.addEventListener('click', () => goToSlide(index));
        indicadoresContainer.appendChild(indicador);
    });

    const indicadores = document.querySelectorAll('.indicador');

    function updateCarrusel() {
        carrusel.style.transform = `translateX(-${currentSlide * 100}%)`;
        // Actualizar indicadores
        indicadores.forEach((indicador, index) => {
            indicador.classList.toggle('activo', index === currentSlide);
        });
    }

    function goToSlide(index) {
        currentSlide = index;
        updateCarrusel();
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        updateCarrusel();
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        updateCarrusel();
    }

    // Eventos táctiles
    carrusel.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
    });

    carrusel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].clientX;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > 50) { // Umbral mínimo para considerar como swipe
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    });

    // Cambio automático cada 3 segundos
    setInterval(nextSlide, 3000);
}); 