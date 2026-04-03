// Esperamos a que cargue el DOM
document.addEventListener('DOMContentLoaded', () => {

    // 1. Sticky Header Functionality
    const header = document.getElementById('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navList = document.querySelector('.nav-list');
    const menuIcon = menuToggle ? menuToggle.querySelector('i') : null;

    if (menuToggle && navList) {
        menuToggle.addEventListener('click', () => {
            navList.classList.toggle('open');
            menuToggle.classList.toggle('active');
            
            // Cambiar ícono hamburguesa ↔ X
            if (navList.classList.contains('open')) {
                menuIcon.classList.replace('bx-menu', 'bx-x');
            } else {
                menuIcon.classList.replace('bx-x', 'bx-menu');
            }
        });

        // Cerrar menú al hacer clic en cualquier enlace
        navList.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navList.classList.remove('open');
                menuToggle.classList.remove('active');
                menuIcon.classList.replace('bx-x', 'bx-menu');
            });
        });

        // Cerrar menú al hacer clic fuera
        document.addEventListener('click', (e) => {
            if (!menuToggle.contains(e.target) && !navList.contains(e.target)) {
                navList.classList.remove('open');
                menuToggle.classList.remove('active');
                menuIcon.classList.replace('bx-x', 'bx-menu');
            }
        });
    }

    // 3. Form Submission Handling (Fetch a PHP)
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('form-message');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault(); // Prevenir recarga de página

            const formData = new FormData(this);

            // UI Feedback (Loading)
            const btn = this.querySelector('button[type="submit"]');
            const originalBtnText = btn.textContent;
            btn.textContent = 'Enviando...';
            btn.disabled = true;

            fetch('contacto.php', {
                method: 'POST',
                body: formData
            })
                .then(response => response.json())
                .then(data => {
                    if (data.status === 'success') {
                        formMessage.innerHTML = `<span style="color: #25d366; font-weight: bold;">${data.message}</span>`;
                        contactForm.reset(); // Limpiar formulario
                    } else {
                        formMessage.innerHTML = `<span style="color: red;">${data.message}</span>`;
                    }
                })
                .catch(error => {
                    formMessage.innerHTML = '<span style="color: red;">Hubo un error al conectar con el servidor. Intente nuevamente.</span>';
                    console.error('Error:', error);
                })
                .finally(() => {
                    // Restaurar boton
                    btn.textContent = originalBtnText;
                    btn.disabled = false;

                    // Limpiar mensaje despues de 5 segundos
                    setTimeout(() => {
                        formMessage.innerHTML = '';
                    }, 5000);
                });
        });
    }

    // 4. Animación de los números de las estadísticas (Intersection Observer)
    const statsSection = document.getElementById('stats');
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;

    if (statsSection && statNumbers.length > 0) {
        const animateStats = () => {
            statNumbers.forEach(stat => {
                const target = +stat.getAttribute('data-target');
                const suffix = stat.getAttribute('data-suffix') || '';
                const duration = 2000; // duración en ms
                const increment = target / (duration / 16); // a 60 fps aprox
                
                let current = 0;
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        stat.innerText = Math.ceil(current) + suffix;
                        requestAnimationFrame(updateCounter);
                    } else {
                        stat.innerText = target + suffix;
                    }
                };
                updateCounter();
            });
        };

        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !animated) {
                animateStats();
                animated = true; // para que solo ocurra una vez
            }
        }, { threshold: 0.5 }); // el 50% del elemento debe ser visible

        observer.observe(statsSection);
    }

    // 5. Catalog Mobile Slider
    const catalogGrid  = document.getElementById('catalogGrid');
    const catalogPrev  = document.getElementById('catalogPrev');
    const catalogNext  = document.getElementById('catalogNext');
    const catalogDots  = document.getElementById('catalogDots');
    // El track container es el padre inmediato del grid (div.catalog-track-container)
    const catalogTrack = catalogGrid ? catalogGrid.parentElement : null;

    if (catalogGrid && catalogPrev && catalogNext && catalogTrack) {
        const cards = Array.from(catalogGrid.querySelectorAll('.product-card'));
        const total = cards.length;
        let current = 0;
        let isSliderActive = false;

        // Fija el ancho de cada tarjeta = ancho exacto del contenedor visible
        function setCardWidths() {
            const w = catalogTrack.clientWidth;
            cards.forEach(c => {
                c.style.width    = w + 'px';
                c.style.minWidth = w + 'px';
            });
        }

        // Navega a la posición usando píxeles reales
        function goTo(index) {
            current = Math.max(0, Math.min(index, total - 1));
            const w = catalogTrack.clientWidth;
            catalogGrid.style.transform = `translateX(-${current * w}px)`;
            catalogPrev.disabled = current === 0;
            catalogNext.disabled = current === total - 1;
            updateDots();
        }

        // Crea los dots indicadores
        function buildDots() {
            catalogDots.innerHTML = '';
            cards.forEach((_, i) => {
                const dot = document.createElement('button');
                dot.className = 'catalog-dot' + (i === 0 ? ' active' : '');
                dot.setAttribute('aria-label', `Producto ${i + 1}`);
                dot.addEventListener('click', () => goTo(i));
                catalogDots.appendChild(dot);
            });
        }

        function updateDots() {
            catalogDots.querySelectorAll('.catalog-dot').forEach((d, i) => {
                d.classList.toggle('active', i === current);
            });
        }

        catalogPrev.addEventListener('click', () => goTo(current - 1));
        catalogNext.addEventListener('click', () => goTo(current + 1));

        // Swipe táctil
        let touchStartX = 0;
        catalogGrid.addEventListener('touchstart', e => {
            touchStartX = e.touches[0].clientX;
        }, { passive: true });
        catalogGrid.addEventListener('touchend', e => {
            const diff = touchStartX - e.changedTouches[0].clientX;
            if (Math.abs(diff) > 50) diff > 0 ? goTo(current + 1) : goTo(current - 1);
        }, { passive: true });

        // Activar slider en mobile, desactivar en desktop
        function initSlider() {
            const mobile = window.innerWidth <= 768;
            if (mobile && !isSliderActive) {
                setCardWidths();
                buildDots();
                goTo(0);
                isSliderActive = true;
            } else if (!mobile && isSliderActive) {
                // Resetear: limpiar estilos inline de las tarjetas
                cards.forEach(c => { c.style.width = ''; c.style.minWidth = ''; });
                catalogGrid.style.transform = '';
                catalogDots.innerHTML = '';
                catalogPrev.disabled = false;
                catalogNext.disabled = false;
                current = 0;
                isSliderActive = false;
            } else if (mobile && isSliderActive) {
                // Recalcular al rotar pantalla
                setCardWidths();
                goTo(current);
            }
        }

        initSlider();
        window.addEventListener('resize', initSlider);
    }

    // 6. WhatsApp Widget Interaction
    const whatsappTrigger = document.getElementById('whatsappTrigger');
    const whatsappChatBox = document.getElementById('whatsappChatBox');
    const closeChatBox    = document.getElementById('closeChatBox');
    const openChatBtn     = document.querySelector('.btn-open-chat');

    if (whatsappTrigger && whatsappChatBox && closeChatBox) {
        // Abrir/Cerrar al clickear el círculo
        whatsappTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            whatsappChatBox.classList.toggle('active');
        });

        // Cerrar con la X
        closeChatBox.addEventListener('click', (e) => {
            e.stopPropagation();
            whatsappChatBox.classList.remove('active');
        });

        // Cerrar al clickear el botón de abrir chat
        if (openChatBtn) {
            openChatBtn.addEventListener('click', () => {
                whatsappChatBox.classList.remove('active');
            });
        }

        // Cerrar si se clickea fuera del widget
        document.addEventListener('click', (e) => {
            if (!whatsappChatBox.contains(e.target) && !whatsappTrigger.contains(e.target)) {
                whatsappChatBox.classList.remove('active');
            }
        });
    }

    // 7. Sistema Legal Modal (Privacidad, Términos, Cookies)
    const legalModal = document.getElementById('legalModal');
    const legalTitle = document.getElementById('legalTitle');
    const legalText  = document.getElementById('legalText');
    const closeLegal = document.getElementById('closeLegal');
    const closeLegalBtn = document.getElementById('closeLegalBtn');

    const legalContent = {
        'privacidad': {
            title: 'POLÍTICA DE TRATAMIENTO DE DATOS',
            content: `
                <h4>1. Compromiso de Privacidad</h4>
                <p>En MoraTech, nos tomamos muy en serio la seguridad de tu información. Esta política describe cómo recolectamos, usamos y protegemos los datos personales que nos proporcionas a través de nuestro formulario de contacto.</p>
                
                <h4>2. Recolección de Datos</h4>
                <p>Al utilizar nuestro formulario, solicitamos datos como nombre, correo electrónico y teléfono. Estos datos se utilizan exclusivamente para:</p>
                <ul>
                    <li>Responder a tus solicitudes de información.</li>
                    <li>Proveer servicios de consultoría audiovisual e interactiva.</li>
                    <li>Enviar actualizaciones relevantes sobre tu proyecto.</li>
                </ul>

                <h4>3. Base Legal (Ley 1581 de 2012)</h4>
                <p>Dando cumplimiento a la normativa vigente, MoraTech actúa como responsable del tratamiento de tus datos. Tus datos no serán compartidos, vendidos ni cedidos a terceros bajo ninguna circunstancia sin tu consentimiento previo.</p>

                <h4>4. Tus Derechos</h4>
                <p>Tienes derecho a conocer, actualizar, rectificar y solicitar la eliminación de tus datos personales en cualquier momento escribiéndonos a <strong>servicios@moratech.net</strong>.</p>
            `
        },
        'terminos': {
            title: 'TÉRMINOS Y CONDICIONES DE USO',
            content: `
                <h4>1. Aceptación de Términos</h4>
                <p>El acceso y uso de este sitio web atribuye la condición de usuario e implica la aceptación total de las disposiciones incluidas en este aviso legal.</p>

                <h4>2. Propiedad Intelectual</h4>
                <p>Todo el contenido de este sitio (logos, textos, diseños, código) es propiedad intelectual de MoraTech o de sus proveedores aliados. Queda prohibida su reproducción total o parcial sin autorización expresa.</p>

                <h4>3. Limitación de Responsabilidad</h4>
                <p>MoraTech se esfuerza por mantener la información actualizada, pero no se hace responsable por errores técnicos, interrupciones en el servicio o el uso inadecuado que terceros puedan dar a la información contenida en el sitio.</p>
            `
        },
        'cookies': {
            title: 'POLÍTICA DE COOKIES',
            content: `
                <h4>1. ¿Qué son las Cookies?</h4>
                <p>Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo para mejorar la experiencia de navegación.</p>

                <h4>2. Tipos de Cookies que utilizamos</h4>
                <ul>
                    <li><strong>Técnicas:</strong> Necesarias para el funcionamiento básico del sitio.</li>
                    <li><strong>Analíticas:</strong> Nos ayudan a entender cómo interactúan los usuarios con nuestra web para mejorar constantemente.</li>
                </ul>

                <h4>3. Gestión de Cookies</h4>
                <p>Puedes configurar tu navegador para bloquear o eliminar las cookies en cualquier momento. Ten en cuenta que esto podría afectar algunas funcionalidades de la web.</p>
            `
        }
    };

    function openLegal(type) {
        if (legalContent[type]) {
            legalTitle.innerText = legalContent[type].title;
            legalText.innerHTML = legalContent[type].content;
            legalModal.classList.add('active');
            document.body.style.overflow = 'hidden'; 
        }
    }

    function closeLegalModal() {
        legalModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Triggers
    document.getElementById('link-privacidad')?.addEventListener('click', () => openLegal('privacidad'));
    document.getElementById('link-terminos')?.addEventListener('click', () => openLegal('terminos'));
    document.getElementById('link-cookies')?.addEventListener('click', () => openLegal('cookies'));
    document.getElementById('link-privacidad-form')?.addEventListener('click', () => openLegal('privacidad'));

    // Eventos de cierre
    closeLegal?.addEventListener('click', closeLegalModal);
    closeLegalBtn?.addEventListener('click', closeLegalModal);
    legalModal?.addEventListener('click', (e) => {
        if (e.target === legalModal) closeLegalModal();
    });
});

