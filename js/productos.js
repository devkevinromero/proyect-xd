const productosDB = [
    {
        id: "edupro-75",
        categoria: "pizarras",
        nombre: "Pizarra Interactiva EDU-PRO 75\"",
        subtitulo: "Pantalla inteligente 4K UHD de 75\" con sistema Android 12 integrado y arquitectura Zero-Gap. Diseñada para revolucionar tus clases interactivas.",
        icon_class: "bx-chalkboard", 
        specs: {
            "Tamaños Disponibles": "75\"",
            "Resolución de Pantalla": "4K UHD (3840 x 2160)",
            "Tecnología Táctil": "Infrarroja (Hasta 40 puntos de toque simultaneo)",
            "Sistema Operativo": "Android 12",
            "Brillo": "450 nits (Panel Anti-glare)",
            "Conectividad": "HDMI, USB-C 65W, Wi-Fi 6, RJ45"
        },
        features: [
            "Diseño Zero-Gap: Sensación de escritura ultrarrealista como en papel.",
            "Software Incluido: Pizarra blanca avanzada, captura de pantalla y transmisión de pantalla inalámbrica up to 4 devices.",
            "Cristal Templado: Nivel 7 Escala de Mohs, resistente a golpes o choques accidentales.",
            "Audio Integrado: Array de altavoces frontales 2x15W para salones extensos."
        ],
        pdf: "assets/ficha_edupro75.pdf"
    },
    {
        id: "edupro-86",
        categoria: "pizarras",
        nombre: "Pizarra Interactiva EDU-PRO 86\"",
        subtitulo: "La pantalla inmensa de 86\", perfecta para grandes auditorios, salones de alta capacidad y áreas corporativas ejecutivas.",
        icon_class: "bx-chalkboard",
        specs: {
            "Tamaños Disponibles": "86\"",
            "Resolución de Pantalla": "4K UHD (3840 x 2160) DLED",
            "Tecnología Táctil": "High Precision Infrarred",
            "Sistema Operativo": "Android 13 / Módulo Windows OPS soportado",
            "Brillo": "500 nits Ultra-Bright",
            "Conectividad": "HDMI 2.1, DP, USB-C 100W PD, Wi-Fi 6E"
        },
        features: [
            "Cámara 4K Inteligente integrada con encuadre automático de oradores.",
            "Micrófono Array Beamforming (8 micrófonos con captura en rango de 8 metros).",
            "Software de videoconferencia nativo con certificación para Zoom Rooms y Teams."
        ],
        pdf: "assets/ficha_edupro86.pdf"
    },
    {
        id: "board-mate-65",
        categoria: "pizarras",
        nombre: "MoraTech Board-Mate 65\"",
        subtitulo: "El tamaño ideal y la funcionalidad ágil para las demandantes salas de juntas pequeñas y dinámicos Huddle rooms.",
        icon_class: "bx-desktop",
        specs: {
            "Tamaños Disponibles": "65\"",
            "Resolución de Pantalla": "4K UHD",
            "Tecnología Táctil": "Capacitiva Directa (20 puntos PCAP)",
            "Sistema Operativo": "Android 11 OS",
            "Brillo": "350 nits",
            "Conectividad": "HDMI, USB tipo A, RJ45 Gigabit Ethernet"
        },
        features: [
            "Diseño ultrafino con marcos metálicos ultra-estrechos para espacios modernos y elegantes.",
            "Totalmente libre de reflejos gracias a su tratamiento especial Anti-glare de alto espectro.",
            "Eficiencia energética: Bajo consumo y gestión inteligente (Ecofriendly)."
        ],
        pdf: "assets/ficha_board65.pdf"
    },
    {
        id: "totem-55",
        categoria: "totems",
        nombre: "Tótem Outdoor 55\"",
        subtitulo: "Señalización digital de alto impacto para exteriores. Resistente al agua y al vandalismo.",
        icon_class: "bx-chalkboard",
        specs: { "Resolución": "4K UHD", "Brillo": "2500 nits", "Protección": "IP65 / IK10", "Sistema Operativo": "Android 11" },
        features: ["Sistema de ventilación inteligente", "Cristal templado anti-reflejo", "Lectura bajo luz solar directa"],
        pdf: "#"
    },
    {
        id: "totem-43-indoor",
        categoria: "totems",
        nombre: "Tótem Indoor Doble Cara 43\"",
        subtitulo: "Maximiza el impacto publicitario en centros comerciales y aeropuertos con pantallas en ambas caras.",
        icon_class: "bx-layout",
        specs: { "Resolución": "FHD", "Grosor": "Ultra delgado 22mm", "Uso": "24/7", "Sistema Operativo": "Windows 10 IoT" },
        features: ["Gestión remota de contenidos", "Audio estéreo integrado", "Base sólida y elegante"],
        pdf: "#"
    },
    {
        id: "kiosco-32",
        categoria: "kioscos",
        nombre: "Kiosco de Autopago 32\"",
        subtitulo: "Optimiza las filas y mejora la experiencia del cliente con soluciones de pago rápido.",
        icon_class: "bx-store-alt",
        specs: { "Pantalla": "32\" Capacitiva", "Periféricos": "Impresora térmica, Lector QR, Datáfono", "Mantenimiento": "Acceso frontal" },
        features: ["Diseño ergonómico y accesible", "Integración fácil con POS", "Cámara de seguridad integrada"],
        pdf: "#"
    },
    {
        id: "kiosco-21",
        categoria: "kioscos",
        nombre: "Kiosco Informativo 21.5\"",
        subtitulo: "Punto de información compacto ideal para hospitales, corporativos o eventos.",
        icon_class: "bx-info-circle",
        specs: { "Pantalla": "21.5\" FHD Táctil", "Conectividad": "Wi-Fi, Bluetooth", "Montaje": "Pedestal o Pared" },
        features: ["Estructura metálica resistente", "Software de navegación en modo kiosco", "Lectura RFID opcional"],
        pdf: "#"
    },
    {
        id: "turno-43",
        categoria: "turnos",
        nombre: "Pantalla de Turnos 43\"",
        subtitulo: "Gestión visual y acústica para salas de espera eficientes.",
        icon_class: "bx-list-ol",
        specs: { "Resolución": "4K UHD", "Brillo": "500 nits", "Altavoces": "2x 10W", "Software": "Integrable vía API" },
        features: ["Llamado de turnos simultáneo", "Reproducción de publicidad compartida", "Altamente visible a distancia"],
        pdf: "#"
    },
    {
        id: "turno-dispensador",
        categoria: "turnos",
        nombre: "Dispensador de Tickets Táctil",
        subtitulo: "El primer paso para una organización perfecta en tu sucursal.",
        icon_class: "bx-receipt",
        specs: { "Pantalla": "15.6\" Capacitiva", "Impresora": "Térmica 80mm de alta velocidad", "Papel": "Corte automático" },
        features: ["Múltiples servicios en pantalla", "Aviso de papel bajo", "Diseño compacto antivolcaduras"],
        pdf: "#"
    },
    {
        id: "proyector-10k",
        categoria: "proyectores",
        nombre: "Proyector Láser 10,000 Lum",
        subtitulo: "Potencia asombrosa para videomapping, teatros y grandes eventos.",
        icon_class: "bx-cast",
        specs: { "Brillo": "10,000 WUXGA", "Fuente de luz": "Láser (20,000 horas)", "Lente": "Intercambiable motorizado" },
        features: ["Corrección geométrica avanzada", "Edge Blending integrado", "Operación silenciosa y sin filtros"],
        pdf: "#"
    },
    {
        id: "proyector-corto",
        categoria: "proyectores",
        nombre: "Corto Alcance Interactivo",
        subtitulo: "Imágenes inmensas a unos pocos centímetros de la pared con capacidades táctiles.",
        icon_class: "bx-slideshow",
        specs: { "Ratio de tiro": "0.23:1", "Brillo": "4000 lúmenes", "Interacción": "Lápices y táctil (finger-touch)" },
        features: ["Sombras minimizadas", "Calibración automática interactiva", "Conectividad inalámbrica dual"],
        pdf: "#"
    },
    {
        id: "minipc-i5",
        categoria: "minipc",
        nombre: "Mini PC OPS Intel i5",
        subtitulo: "Módulo conectable estandarizado que transforma tu pantalla en una PC completa.",
        icon_class: "bxs-microchip",
        specs: { "Procesador": "Intel Core i5 11va Gen", "RAM": "8GB DDR4", "Almacenamiento": "256GB SSD NVMe" },
        features: ["Sustitución en caliente (Hot-swap)", "Encendido sincronizado con la pantalla", "Doble banda Wi-Fi 6"],
        pdf: "#"
    },
    {
        id: "minipc-i7",
        categoria: "minipc",
        nombre: "Micro PC Industrial i7",
        subtitulo: "Computadora ultra compacta sin ventilador, lista para operar en condiciones extremas.",
        icon_class: "bx-sitemap",
        specs: { "Procesador": "Intel Core i7", "Refrigeración": "Fanless (Cero ruido)", "Chasis": "Aleación de aluminio" },
        features: ["Protección contra polvo y vibraciones", "Rango amplio de temperatura soportada", "Múltiples puertos COM/RS232"],
        pdf: "#"
    },
    {
        id: "movil-motorizado",
        categoria: "soportes",
        nombre: "Soporte Móvil Motorizado",
        subtitulo: "Ajusta la altura de cualquier pantalla de gran formato con solo presionar un botón.",
        icon_class: "bx-move",
        specs: { "Capacidad": "Hasta 120 kg (55 a 98 pulgadas)", "Control": "Mando a distancia", "Recorrido": "500mm regulables" },
        features: ["Ruedas grado industrial con freno", "Movimiento progresivo y silencioso", "Gestión de cableado oculta"],
        pdf: "#"
    },
    {
        id: "videowall-pop",
        categoria: "soportes",
        nombre: "Soporte Videowall Pop-Out",
        subtitulo: "Mantenimiento frontal fácil y rápido gracias a su mecanismo de expulsión.",
        icon_class: "bx-grid-alt",
        specs: { "VESA": "Hasta 600x400", "Ajuste": "Micro-ajuste en 8 puntos", "Distancia": "Perfil ultra delgado" },
        features: ["Extracción Push-to-open", "Mantenimiento de pantallas sin desmontar", "Alineación perfecta entre paneles"],
        pdf: "#"
    }
];
