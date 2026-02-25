/* ========================================
   PARRILLADA EL ANTIGUO 811
   JavaScript Principal
   ======================================== */

/* ========================================
   CONFIGURACIÓN - EDITAR AQUÍ
   ======================================== */

// 📲 NÚMERO DE WHATSAPP (editar este valor)
const WHATSAPP_NUMBER = '595XXXXXXXXX'; // Formato: código de país + número sin espacios ni símbolos

// 📸 URLs DE REDES SOCIALES (editar según corresponda)
const INSTAGRAM_URL = 'https://www.instagram.com/';
const FACEBOOK_URL = 'https://www.facebook.com/';

/* ========================================
   INICIALIZACIÓN
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    console.log('🔥 Parrillada El Antiguo 811 - Web cargada');
    
    // Ejecutar funciones principales
    inicializarWhatsApp();
    inicializarAnimaciones();
    inicializarFormulario();
    mostrarNumeroTelefono();
    inicializarNavbar();
});

/* ========================================
   WHATSAPP - CONFIGURACIÓN
   ======================================== */

function inicializarWhatsApp() {
    // Mensaje predefinido para WhatsApp
    const mensajePredefinido = encodeURIComponent(
        '¡Hola! Me interesa solicitar un presupuesto para un evento. ¿Podrían brindarme más información?'
    );
    
    // Construir URL de WhatsApp
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${mensajePredefinido}`;
    
    // Asignar URL a todos los botones de WhatsApp
    const botonesWhatsApp = [
        document.getElementById('btnHeroWhatsapp'),
        document.getElementById('btnCtaWhatsapp'),
        document.getElementById('btnContactoWhatsapp'),
        document.getElementById('whatsappFloat')
    ];
    
    botonesWhatsApp.forEach(boton => {
        if (boton) {
            boton.href = whatsappURL;
            boton.target = '_blank';
            boton.rel = 'noopener noreferrer';
        }
    });
    
    console.log('✅ Botones de WhatsApp configurados (incluido botón flotante)');
}

/* ========================================
   MOSTRAR NÚMERO DE TELÉFONO
   ======================================== */

function mostrarNumeroTelefono() {
    const elementoTelefono = document.getElementById('phoneNumber');
    
    if (elementoTelefono) {
        // Formatear número para mostrar (agregar espacios para legibilidad)
        const numeroFormateado = formatearNumeroTelefono(WHATSAPP_NUMBER);
        elementoTelefono.textContent = numeroFormateado;
    }
}

function formatearNumeroTelefono(numero) {
    // Si el número comienza con 595 (Paraguay), formatearlo
    if (numero.startsWith('595')) {
        return `+${numero.slice(0, 3)} ${numero.slice(3, 6)} ${numero.slice(6, 9)} ${numero.slice(9)}`;
    }
    // De lo contrario, solo agregar el +
    return `+${numero}`;
}

/* ========================================
   ANIMACIONES AL HACER SCROLL
   ======================================== */

function inicializarAnimaciones() {
    // Crear un Intersection Observer para detectar cuando los elementos entran en viewport
    const observerOptions = {
        threshold: 0.1, // El elemento debe estar al menos 10% visible
        rootMargin: '0px 0px -100px 0px' // Activar un poco antes de que entre completamente
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Agregar clase 'visible' cuando el elemento entra en viewport
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observar todos los elementos con clase 'scroll-fade'
    const elementosAnimados = document.querySelectorAll('.scroll-fade');
    elementosAnimados.forEach(elemento => {
        observer.observe(elemento);
    });
    
    console.log(`✅ Animaciones configuradas para ${elementosAnimados.length} elementos`);
}

/* ========================================
   FORMULARIO DE PRESUPUESTO
   ======================================== */

function inicializarFormulario() {
    const formulario = document.getElementById('formPresupuesto');
    
    if (!formulario) {
        console.error('❌ Formulario no encontrado');
        return;
    }
    
    formulario.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevenir envío tradicional del formulario
        
        // Obtener valores del formulario
        const datos = {
            nombre: document.getElementById('nombre').value,
            fecha: document.getElementById('fecha').value,
            tipoEvento: document.getElementById('tipoEvento').value,
            personas: document.getElementById('personas').value,
            telefono: document.getElementById('telefono').value
        };
        
        // Validar datos
        if (!validarFormulario(datos)) {
            return;
        }
        
        // Simular envío del formulario
        procesarFormulario(datos);
    });
    
    console.log('✅ Formulario de presupuesto inicializado');
}

function validarFormulario(datos) {
    // Validar que todos los campos estén completos
    for (let campo in datos) {
        if (!datos[campo] || datos[campo].trim() === '') {
            alert(`Por favor, complete el campo: ${campo}`);
            return false;
        }
    }
    
    // Validar cantidad de personas (mínimo 1)
    if (parseInt(datos.personas) < 1) {
        alert('La cantidad de personas debe ser al menos 1');
        return false;
    }
    
    // Validar fecha (no puede ser en el pasado)
    const fechaEvento = new Date(datos.fecha);
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    
    if (fechaEvento < hoy) {
        alert('La fecha del evento no puede ser en el pasado');
        return false;
    }
    
    return true;
}

function procesarFormulario(datos) {
    // Mostrar indicador de carga
    const botonEnviar = document.querySelector('#formPresupuesto button[type="submit"]');
    const textoOriginal = botonEnviar.textContent;
    botonEnviar.textContent = 'Enviando...';
    botonEnviar.disabled = true;
    botonEnviar.classList.add('loading');
    
    // Simular envío (en producción, aquí iría la llamada a una API)
    setTimeout(function() {
        // Ocultar formulario
        document.getElementById('formPresupuesto').style.display = 'none';
        
        // Mostrar mensaje de confirmación
        const mensajeConfirmacion = document.getElementById('mensajeConfirmacion');
        mensajeConfirmacion.classList.remove('hidden');
        
        // Log de los datos (solo para desarrollo)
        console.log('📋 Datos del formulario:', datos);
        
        // Opcional: Redirigir a WhatsApp con los datos del formulario
        enviarPorWhatsApp(datos);
        
        // Resetear formulario después de 3 segundos
        setTimeout(function() {
            document.getElementById('formPresupuesto').reset();
            botonEnviar.textContent = textoOriginal;
            botonEnviar.disabled = false;
            botonEnviar.classList.remove('loading');
        }, 3000);
        
    }, 1500); // Simular delay de red
}

function enviarPorWhatsApp(datos) {
    // Construir mensaje con los datos del formulario
    const tiposEvento = {
        'cumpleanos': 'Cumpleaños',
        'boda': 'Boda',
        'empresarial': 'Evento empresarial',
        'familiar': 'Reunión familiar',
        'otro': 'Otro'
    };
    
    const mensaje = `¡Hola! Me gustaría solicitar un presupuesto:

📋 *Datos del evento*
• Nombre: ${datos.nombre}
• Fecha: ${formatearFecha(datos.fecha)}
• Tipo de evento: ${tiposEvento[datos.tipoEvento] || datos.tipoEvento}
• Cantidad de personas: ${datos.personas}
• Teléfono: ${datos.telefono}

Quedo atento a su respuesta. ¡Gracias!`;
    
    const mensajeCodificado = encodeURIComponent(mensaje);
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${mensajeCodificado}`;
    
    // Abrir WhatsApp en nueva pestaña después de mostrar confirmación
    setTimeout(function() {
        window.open(whatsappURL, '_blank', 'noopener,noreferrer');
    }, 2000);
}

function formatearFecha(fecha) {
    const date = new Date(fecha + 'T00:00:00');
    const opciones = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        timeZone: 'UTC'
    };
    return date.toLocaleDateString('es-ES', opciones);
}

/* ========================================
   NAVBAR - FUNCIONALIDAD
   ======================================== */

function inicializarNavbar() {
    // Toggle menú móvil
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIcon = document.getElementById('menuIcon');
    const closeIcon = document.getElementById('closeIcon');
    
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('show');
            mobileMenu.classList.toggle('hidden');
            menuIcon.classList.toggle('hidden');
            closeIcon.classList.toggle('hidden');
        });
        
        // Cerrar menú al hacer click en un enlace
        const mobileLinks = document.querySelectorAll('.mobile-nav-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
                mobileMenu.classList.remove('show');
                menuIcon.classList.remove('hidden');
                closeIcon.classList.add('hidden');
            });
        });
    }
    
    // Resaltar sección activa en el navbar
    observarSeccionActiva();
    
    // Ocultar/mostrar navbar al hacer scroll
    let lastScrollTop = 0;
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Si estamos en la parte superior, siempre mostrar navbar
        if (scrollTop < 100) {
            navbar.classList.remove('hidden');
            navbar.classList.add('visible');
        } else {
            // Ocultar al hacer scroll hacia abajo, mostrar al hacer scroll hacia arriba
            if (scrollTop > lastScrollTop) {
                navbar.classList.add('hidden');
                navbar.classList.remove('visible');
            } else {
                navbar.classList.remove('hidden');
                navbar.classList.add('visible');
            }
        }
        
        lastScrollTop = scrollTop;
    }, { passive: true });
    
    console.log('✅ Navbar inicializado');
}

function observarSeccionActiva() {
    const secciones = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '-100px 0px -66%'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                // Remover clase active de todos los enlaces
                navLinks.forEach(link => {
                    link.classList.remove('active');
                });
                
                // Agregar clase active al enlace correspondiente
                const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, observerOptions);
    
    secciones.forEach(seccion => {
        observer.observe(seccion);
    });
}

/* ========================================
   SMOOTH SCROLL PARA NAVEGACIÓN
   ======================================== */

// Función para hacer scroll suave a cualquier sección
function scrollToSection(sectionId) {
    const seccion = document.getElementById(sectionId);
    if (seccion) {
        seccion.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

/* ========================================
   EFECTOS ADICIONALES
   ======================================== */

// Agregar efecto de parallax sutil al hero
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('#hero img');
    
    if (heroImage && scrolled < window.innerHeight) {
        heroImage.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

/* ========================================
   UTILIDADES
   ======================================== */

// Detectar si el usuario está en móvil
function esMovil() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Log de información del dispositivo (solo para desarrollo)
console.log('📱 Dispositivo móvil:', esMovil());
console.log('🖥️ Ancho de pantalla:', window.innerWidth);

/* ========================================
   PREVENCIÓN DE ERRORES
   ======================================== */

// Manejar errores globales
window.addEventListener('error', function(e) {
    console.error('❌ Error capturado:', e.message);
});

// Verificar que las imágenes se carguen correctamente
window.addEventListener('load', function() {
    const imagenes = document.querySelectorAll('img');
    let imagenesError = 0;
    
    imagenes.forEach(img => {
        if (!img.complete || img.naturalHeight === 0) {
            imagenesError++;
            console.warn('⚠️ Imagen no cargada:', img.src);
        }
    });
    
    if (imagenesError === 0) {
        console.log('✅ Todas las imágenes cargadas correctamente');
    } else {
        console.warn(`⚠️ ${imagenesError} imagen(es) no se cargaron correctamente`);
    }
});

/* ========================================
   MENSAJE FINAL
   ======================================== */

console.log(`
╔════════════════════════════════════════╗
║   🔥 PARRILLADA EL ANTIGUO 811 🔥     ║
║   Sistema inicializado correctamente   ║
╚════════════════════════════════════════╝
`);
