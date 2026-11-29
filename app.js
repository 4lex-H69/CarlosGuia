// =========================================================
// 1. GESTIÓN DE MODO OSCURO (Persistencia + Preferencia OS)
// =========================================================
const htmlElement = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

function applyTheme(theme) {
    htmlElement.setAttribute("data-theme", theme);
    localStorage.setItem("vcp-theme", theme);
    if (theme === "dark") {
        themeIcon.classList.replace("fa-moon", "fa-sun");
    } else {
        themeIcon.classList.replace("fa-sun", "fa-moon");
    }
}

// Cargar tema guardado o detectar preferencia del dispositivo
const savedTheme = localStorage.getItem("vcp-theme");
const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

themeToggle.addEventListener("click", () => {
    const current = htmlElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
});

// =========================================================
// 2. EFECTOS CINEMATOGRÁFICOS AL DESLIZAR (Scroll + Parallax)
// =========================================================
const scrollProgress = document.getElementById("scrollProgress");
const navbar = document.getElementById("navbar");
const heroBg = document.getElementById("heroBg");

window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    // Barra superior de lectura
    scrollProgress.style.width = `${scrollPercent}%`;

    // Sombra dinámica en navbar
    if (scrollTop > 20) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

    // Parallax suave en imagen de portada
    if (heroBg && scrollTop < window.innerHeight) {
        heroBg.style.transform = `translateY(${scrollTop * 0.28}px) scale(1.06)`;
    }
}, { passive: true });

// Observador de intersección para revelar elementos al hacer scroll
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px"
});

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// =========================================================
// 3. BASE DE DATOS DE LUGARES DE VILLA CARLOS PAZ
// =========================================================
const lugaresVCP = [
    {
        nombre: "Cerro de la Cruz (Monumento a la Cruz)",
        categoria: "la-cruz",
        categoriaLabel: "La Cruz",
        descripcion: "El punto panorámico más icónico de la ciudad a 1.000 metros sobre el nivel del mar. Sendero peatonal de 2.2 km con vistas de 360° al Lago San Roque y todo el Valle de Punilla.",
        direccion: "Av. Estrada y Los Cerros (Base del Cerro)",
        telefono: "+54 3541 421624",
        telefonoDisplay: "03541 42-1624 (Turismo)",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Cerro+de+la+Cruz+Villa+Carlos+Paz",
        webUrl: "https://www.villacarlospaz.gov.ar/",
        imagen: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80"
    },
    {
        nombre: "Reloj Cucú",
        categoria: "zonas-turisticas",
        categoriaLabel: "Zona Turística",
        descripcion: "El emblema histórico inaugurado en 1958. Cada hora en punto sale el pájaro articulado a cantar. Rodeado de tiendas de alfajores, regionales y teatros.",
        direccion: "Bv. Sarmiento y Av. Uruguay",
        telefono: "+54 3541 421624",
        telefonoDisplay: "03541 42-1624 (Info Turística)",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Reloj+Cucu+Villa+Carlos+Paz",
        webUrl: "https://www.villacarlospaz.gov.ar/",
        imagen: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=900&q=80"
    },
    {
        nombre: "Puente Uruguay y Galería Cultural",
        categoria: "zonas-turisticas",
        categoriaLabel: "Zona Turística",
        descripcion: "Puente peatonal iluminado con luces LED que cruza el Río San Roque conectando el centro nuevo con el centro viejo. Incluye galería de arte y vista al lago.",
        direccion: "Av. Sabattini y Av. Uruguay",
        telefono: "+54 3541 436426",
        telefonoDisplay: "03541 43-6426",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Puente+Uruguay+Villa+Carlos+Paz",
        webUrl: "https://www.villacarlospaz.gov.ar/",
        imagen: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=900&q=80"
    },
    {
        nombre: "Complejo Aerosilla",
        categoria: "miradores",
        categoriaLabel: "Mirador y Atracciones",
        descripcion: "Ascenso en telesilla hasta la cima del cerro con confitería panorámica, arquería, tirolesa y vistas privilegiadas de la ciudad y las sierras.",
        direccion: "Florencio Sánchez s/n",
        telefono: "+54 3541 422254",
        telefonoDisplay: "03541 42-2254",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Complejo+Aerosilla+Villa+Carlos+Paz",
        webUrl: "https://aerosilla.com/",
        imagen: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80"
    },
    {
        nombre: "Mirador del Dique San Roque y Embudo",
        categoria: "miradores",
        categoriaLabel: "Mirador",
        descripcion: "A pocos minutos por el Camino de las Cien Curvas. Permite observar el famoso vertedero en forma de embudo y el paredón histórico del dique.",
        direccion: "Ruta Provincial E-55 (Dique San Roque)",
        telefono: "+54 3541 421624",
        telefonoDisplay: "03541 42-1624",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Dique+San+Roque+Embudo+Cordoba",
        webUrl: "https://www.villacarlospaz.gov.ar/",
        imagen: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80"
    },
    {
        nombre: "Plaza del Avión y Costanera",
        categoria: "plazas",
        categoriaLabel: "Plaza / Costanera",
        descripcion: "Espacio verde frente al Lago San Roque ideal para tomar mates al atardecer, hacer actividad física y disfrutar de ferias artesanales y food trucks.",
        direccion: "Av. Illia y Gob. Álvarez (Costanera)",
        telefono: "+54 3541 421624",
        telefonoDisplay: "Acceso Libre 24 hs",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Costanera+Villa+Carlos+Paz",
        webUrl: "https://www.villacarlospaz.gov.ar/",
        imagen: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80"
    },
    {
        nombre: "Plaza CAS (Centro / Peatonal)",
        categoria: "plazas",
        categoriaLabel: "Plaza",
        descripcion: "Corazón céntrico frente a la Iglesia Nuestra Señora del Carmen, rodeada de bares, heladerías, artistas callejeros y locales comerciales.",
        direccion: "Av. General Paz y 9 de Julio",
        telefono: "+54 3541 421624",
        telefonoDisplay: "Centro Peatonal",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Plaza+del+CAS+Villa+Carlos+Paz",
        webUrl: "https://www.villacarlospaz.gov.ar/",
        imagen: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=900&q=80"
    },
    {
        nombre: "Junior B (Centro y Costanera)",
        categoria: "restaurants",
        categoriaLabel: "Restaurant",
        descripcion: "Clásico gastronómico de Carlos Paz con amplia carta: lomitos cordobeses, pizzas, pastas, minutas y menú para celíacos en un ambiente familiar.",
        direccion: "Av. General Paz 25 / Av. Illia 1329",
        telefono: "+54 3541 433604",
        telefonoDisplay: "03541 43-3604",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Junior+B+Villa+Carlos+Paz",
        webUrl: "https://www.juniorb.com.ar/",
        imagen: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80"
    },
    {
        nombre: "Parrilla El Faro / Pueblo Mío",
        categoria: "comidas",
        categoriaLabel: "Comidas y Parrilla",
        descripcion: "Cortes tradicionales a las brasas, cabrito serrano, achuras y empanadas criollas con vista al lago en la zona de Costanera.",
        direccion: "Av. Arturo Illia 675",
        telefono: "+54 3541 435198",
        telefonoDisplay: "03541 43-5198",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pueblo+Mio+Villa+Carlos+Paz",
        webUrl: "https://www.instagram.com/",
        imagen: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80"
    },
    {
        nombre: "Betos Lomitos / Mostaza / McDonald's Centro",
        categoria: "comida-rapida",
        categoriaLabel: "Comida Rápida",
        descripcion: "Opciones rápidas en pleno centro peatonal para comer al paso: desde el auténtico lomito cordobés hasta hamburguesas y combos 24 hs.",
        direccion: "Av. General Paz y 9 de Julio",
        telefono: "+54 3541 428800",
        telefonoDisplay: "03541 42-8800",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Betos+Villa+Carlos+Paz",
        webUrl: "https://www.betos.com.ar/",
        imagen: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80"
    },
    {
        nombre: "Alfajores La Quinta / Estancia El Rosario",
        categoria: "comidas",
        categoriaLabel: "Comidas y Regionales",
        descripcion: "Parada obligada para probar alfajores cordobeses de fruta y dulce de leche, colaciones y conitos artesanales.",
        direccion: "Bv. Sarmiento 1050 (Zona Cucú)",
        telefono: "+54 3541 421593",
        telefonoDisplay: "03541 42-1593",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Alfajores+La+Quinta+Villa+Carlos+Paz",
        webUrl: "https://www.alfajoreslaquinta.com/",
        imagen: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=80"
    },
    {
        nombre: "Luiggi Bar / Cervecerías de Av. Libertad",
        categoria: "bares",
        categoriaLabel: "Bares y Cervecerías",
        descripcion: "El polo gastronómico y cervecero nocturno por excelencia (Av. Libertad). Cerveza artesanal tirada, tragos de autor, picadas y música en vivo.",
        direccion: "Av. Libertad 200 - 400",
        telefono: "+54 3541 429500",
        telefonoDisplay: "03541 42-9500",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Avenida+Libertad+Bares+Villa+Carlos+Paz",
        webUrl: "https://www.instagram.com/",
        imagen: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=900&q=80"
    },
    {
        nombre: "Keops Disco",
        categoria: "disco",
        categoriaLabel: "Disco / Boliche",
        descripcion: "La discoteca más famosa e histórica de Argentina, con su icónica arquitectura de pirámide egipcia, múltiples pistas, VIP y shows de luces.",
        direccion: "Roque Sáenz Peña y José Hernández",
        telefono: "+54 3541 422676",
        telefonoDisplay: "03541 42-2676",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Keops+Disco+Villa+Carlos+Paz",
        webUrl: "https://www.instagram.com/keopsdisco/",
        imagen: "https://images.unsplash.com/photo-1566737236500-c8ac43014a67?auto=format&fit=crop&w=900&q=80"
    },
    {
        nombre: "Molino Rojo / Khalama Disco",
        categoria: "disco",
        categoriaLabel: "Disco / Boliche",
        descripcion: "Referentes de la noche joven en Carlos Paz con DJs invitados, reggaetón, cachengue y sectores al aire libre sobre Av. Estrada.",
        direccion: "Av. Estrada 113 / Av. Bach",
        telefono: "+54 3541 425444",
        telefonoDisplay: "03541 42-5444",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Khalama+Disco+Villa+Carlos+Paz",
        webUrl: "https://www.instagram.com/",
        imagen: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=900&q=80"
    }
];

// =========================================================
// 4. PLANES DINÁMICOS: "¿QUÉ HACER PRIMERO?"
// =========================================================
const planesRecomendados = {
    dia1: [
        {
            tiempo: "Paso 1 · 09:30 hs",
            titulo: "Desayuno y Foto en el Reloj Cucú",
            desc: "Arrancá temprano antes de que se llene de gente para sacar la foto clásica y comprar alfajores recién hechos.",
            link: "https://www.google.com/maps/search/?api=1&query=Reloj+Cucu+Villa+Carlos+Paz"
        },
        {
            tiempo: "Paso 2 · 11:30 hs",
            titulo: "Caminata por Puente Uruguay y Centro",
            desc: "Cruzá el río hacia la Peatonal 9 de Julio y General Paz para recorrer locales y almorzar un lomito cordobés.",
            link: "https://www.google.com/maps/search/?api=1&query=Puente+Uruguay+Villa+Carlos+Paz"
        },
        {
            tiempo: "Paso 3 · 17:30 hs",
            titulo: "Mates en la Costanera (Av. Illia)",
            desc: "Disfrutá el atardecer frente al Lago San Roque en la zona de los clubes náuticos y la Plaza del Avión.",
            link: "https://www.google.com/maps/search/?api=1&query=Costanera+Villa+Carlos+Paz"
        }
    ],
    aventura: [
        {
            tiempo: "Paso 1 · 08:30 hs",
            titulo: "Ascenso al Cerro de la Cruz",
            desc: "Subí temprano con agua y zapatillas deportivas. En 45-60 minutos llegás a la cima con la mejor vista del valle.",
            link: "https://www.google.com/maps/search/?api=1&query=Cerro+de+la+Cruz+Villa+Carlos+Paz"
        },
        {
            tiempo: "Paso 2 · 12:30 hs",
            titulo: "Complejo Aerosilla y Tirolesa",
            desc: "Bajando del cerro, cruzá al predio de Aerosilla para subir en telesilla y almorzar en altura.",
            link: "https://www.google.com/maps/search/?api=1&query=Complejo+Aerosilla+Villa+Carlos+Paz"
        },
        {
            tiempo: "Paso 3 · 16:00 hs",
            titulo: "Camino de las 100 Curvas y Dique",
            desc: "Bordeá el lago en auto o moto hasta el Paredón del Dique San Roque para ver el Embudo.",
            link: "https://www.google.com/maps/search/?api=1&query=Dique+San+Roque+Embudo+Cordoba"
        }
    ],
    noche: [
        {
            tiempo: "Paso 1 · 21:00 hs",
            titulo: "Previa y Cena en Av. Libertad",
            desc: "Arrancá la noche en el corredor gastronómico de Av. Libertad con cerveza artesanal, hamburguesas o picadas.",
            link: "https://www.google.com/maps/search/?api=1&query=Avenida+Libertad+Bares+Villa+Carlos+Paz"
        },
        {
            tiempo: "Paso 2 · 00:00 hs",
            titulo: "Tragos en la Costanera / Centro",
            desc: "Caminata nocturna por el Puente Uruguay iluminado antes de ir hacia la zona de boliches.",
            link: "https://www.google.com/maps/search/?api=1&query=Puente+Uruguay+Villa+Carlos+Paz"
        },
        {
            tiempo: "Paso 3 · 01:30 hs",
            titulo: "Keops, Molino Rojo o Khalama",
            desc: "Cerrá la noche en las discos más emblemáticas. Recordá designar conductor (Alcohol Cero) o pedir taxi/remís.",
            link: "https://www.google.com/maps/search/?api=1&query=Keops+Disco+Villa+Carlos+Paz"
        }
    ],
    familia: [
        {
            tiempo: "Paso 1 · 10:30 hs",
            titulo: "Balneario Playas de Oro o El Fantasio",
            desc: "Pasá la mañana junto al Río San Roque en zonas con guardavidas y sombra.",
            link: "https://www.google.com/maps/search/?api=1&query=Balneario+El+Fantasio+Villa+Carlos+Paz"
        },
        {
            tiempo: "Paso 2 · 13:30 hs",
            titulo: "Almuerzo en Junior B o Parrilla",
            desc: "Restaurantes amplios con opciones para chicos y excelente atención en el centro o costanera.",
            link: "https://www.google.com/maps/search/?api=1&query=Junior+B+Villa+Carlos+Paz"
        },
        {
            tiempo: "Paso 3 · 19:00 hs",
            titulo: "Paseo de los Artesanos y Teatros",
            desc: "Recorrida tranquila por la feria artesanal junto al río y cartelera teatral en Av. Libertad y General Paz.",
            link: "https://www.google.com/maps/search/?api=1&query=Paseo+de+los+Artesanos+Villa+Carlos+Paz"
        }
    ]
};

// =========================================================
// 5. RENDERIZADO DE LUGARES Y FILTROS
// =========================================================
const placesGrid = document.getElementById("placesGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");

let currentCategory = "todos";
let currentSearch = "";

function renderPlaces() {
    const filtered = lugaresVCP.filter(lugar => {
        const matchCategory = currentCategory === "todos" || lugar.categoria === currentCategory;
        const matchSearch = lugar.nombre.toLowerCase().includes(currentSearch) ||
                            lugar.descripcion.toLowerCase().includes(currentSearch) ||
                            lugar.categoriaLabel.toLowerCase().includes(currentSearch);
        return matchCategory && matchSearch;
    });

    if (filtered.length === 0) {
        placesGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px;">No se encontraron lugares con ese criterio. Probá otra categoría o búsqueda.</p>`;
        return;
    }

    placesGrid.innerHTML = filtered.map((lugar, index) => `
        <article class="place-card" style="animation-delay: ${Math.min(index * 0.06, 0.4)}s">
            <div class="place-img-wrapper">
                <span class="category-tag">${lugar.categoriaLabel}</span>
                <img src="${lugar.imagen}" alt="${lugar.nombre}" loading="lazy">
            </div>
            <div class="place-body">
                <h3>${lugar.nombre}</h3>
                <p class="place-desc">${lugar.descripcion}</p>
                <div class="place-meta">
                    <span><i class="fa-solid fa-location-dot"></i> ${lugar.direccion}</span>
                    <span><i class="fa-solid fa-phone"></i> ${lugar.telefonoDisplay}</span>
                </div>
                <div class="place-actions">
                    <a href="${lugar.mapsUrl}" target="_blank" rel="noopener" class="action-btn btn-map">
                        <i class="fa-solid fa-map-location-dot"></i> Google Maps
                    </a>
                    <a href="tel:${lugar.telefono}" class="action-btn btn-contact">
                        <i class="fa-solid fa-phone-volume"></i> Llamar
                    </a>
                    <a href="${lugar.webUrl}" target="_blank" rel="noopener" class="action-btn btn-web">
                        <i class="fa-solid fa-arrow-up-right-from-square"></i> Ver Sitio / Info Oficial
                    </a>
                </div>
            </div>
        </article>
    `).join("");
}

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentCategory = btn.dataset.category;
        renderPlaces();
    });
});

searchInput.addEventListener("input", (e) => {
    currentSearch = e.target.value.toLowerCase().trim();
    renderPlaces();
});

// =========================================================
// 6. PLANIFICADOR DINÁMICO Y MENÚ MÓVIL
// =========================================================
const plannerResult = document.getElementById("plannerResult");
const tabButtons = document.querySelectorAll(".tab-btn");

function renderPlan(planKey) {
    const steps = planesRecomendados[planKey] || planesRecomendados.dia1;
    plannerResult.innerHTML = steps.map(step => `
        <div class="step-card">
            <span class="step-time">${step.tiempo}</span>
            <h3>${step.titulo}</h3>
            <p>${step.desc}</p>
            <a href="${step.link}" target="_blank" rel="noopener" class="step-link">
                <i class="fa-solid fa-location-arrow"></i> Abrir punto en Google Maps →
            </a>
        </div>
    `).join("");
}

tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        tabButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderPlan(btn.dataset.plan);
    });
});

// Menú móvil desplegable y cierre automático al tocar un enlace
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// Inicializar vistas
renderPlan("dia1");
renderPlaces();
