// =========================================================
// 1. MODO OSCURO Y LETRA GRANDE (ACCESIBILIDAD)
// =========================================================
const htmlElement = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const fontToggle = document.getElementById("fontToggle");

function applyTheme(theme) {
    htmlElement.setAttribute("data-theme", theme);
    localStorage.setItem("vcp-theme", theme);
    if (theme === "dark") {
        themeIcon.classList.replace("fa-moon", "fa-sun");
    } else {
        themeIcon.classList.replace("fa-sun", "fa-moon");
    }
}

const savedTheme = localStorage.getItem("vcp-theme") || "dark";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
    const current = htmlElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
});

// Botón de Letra Grande para adultos mayores
if (localStorage.getItem("vcp-large-font") === "true") {
    htmlElement.classList.add("large-font");
    fontToggle.classList.add("active");
}

fontToggle.addEventListener("click", () => {
    const isLarge = htmlElement.classList.toggle("large-font");
    fontToggle.classList.toggle("active", isLarge);
    localStorage.setItem("vcp-large-font", isLarge);
});

// =========================================================
// 2. MÚSICA AMBIENTAL AL ENTRAR A LA WEB
// =========================================================
const bgMusic = document.getElementById("bgMusic");
const musicToggleBtn = document.getElementById("musicToggleBtn");
const musicIcon = document.getElementById("musicIcon");
const musicLabel = document.getElementById("musicLabel");

bgMusic.volume = 0.25; // Volumen suave de fondo
let isPlaying = false;

function updateMusicUI(playing) {
    isPlaying = playing;
    if (playing) {
        musicToggleBtn.classList.add("playing");
        musicIcon.classList.replace("fa-volume-xmark", "fa-volume-high");
        musicLabel.textContent = "Música Activa";
    } else {
        musicToggleBtn.classList.remove("playing");
        musicIcon.classList.replace("fa-volume-high", "fa-volume-xmark");
        musicLabel.textContent = "Activar Música";
    }
}

function tryPlayMusic() {
    bgMusic.play().then(() => {
        updateMusicUI(true);
        // Una vez iniciada, quitamos los listeners de desbloqueo inicial
        document.removeEventListener("click", unlockAudioOnFirstTouch);
        document.removeEventListener("touchstart", unlockAudioOnFirstTouch);
    }).catch(() => {
        updateMusicUI(false);
    });
}

function unlockAudioOnFirstTouch() {
    if (!isPlaying) {
        tryPlayMusic();
    }
}

// Intentar reproducir al cargar y desbloquear al primer toque si el navegador lo exige
window.addEventListener("load", tryPlayMusic);
document.addEventListener("click", unlockAudioOnFirstTouch, { once: true });
document.addEventListener("touchstart", unlockAudioOnFirstTouch, { once: true });

musicToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (isPlaying) {
        bgMusic.pause();
        updateMusicUI(false);
    } else {
        tryPlayMusic();
    }
});

// =========================================================
// 3. EFECTOS VISUALES AL DESLIZAR (Scroll + Parallax)
// =========================================================
const scrollProgress = document.getElementById("scrollProgress");
const heroBg = document.getElementById("heroBg");

window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = `${scrollPercent}%`;

    if (heroBg && scrollTop < window.innerHeight) {
        heroBg.style.transform = `translateY(${scrollTop * 0.25}px) scale(1.06)`;
    }
}, { passive: true });

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// =========================================================
// 4. BASE DE DATOS ACTUALIZADA DE LUGARES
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
        descripcion: "El emblema histórico inaugurado en 1958. Cada hora en punto sale el pájaro articulado a cantar. Rodeado de tiendas de alfajores y regionales.",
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
        descripcion: "Puente peatonal iluminado con luces LED que cruza el Río San Roque conectando el centro nuevo con el centro viejo.",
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
        descripcion: "Ascenso en telesilla hasta la cima del cerro con confitería panorámica, arquería, tirolesa y vistas privilegiadas de las sierras.",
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
        descripcion: "Por el Camino de las Cien Curvas. Permite observar el famoso vertedero en forma de embudo y el paredón histórico del dique.",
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
        descripcion: "Espacio verde frente al Lago San Roque ideal para tomar mates al atardecer, caminar y disfrutar de ferias artesanales.",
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
        descripcion: "Corazón céntrico frente a la Iglesia Nuestra Señora del Carmen, rodeada de heladerías, artistas callejeros y comercios.",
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
        descripcion: "Clásico gastronómico de Carlos Paz con amplia carta: lomitos cordobeses, pizzas, pastas, minutas y menú para celíacos.",
        direccion: "Av. General Paz 25 / Av. Illia 1329",
        telefono: "+54 3541 433604",
        telefonoDisplay: "03541 43-3604",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Junior+B+Villa+Carlos+Paz",
        webUrl: "https://www.juniorb.com.ar/",
        imagen: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80"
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
        nombre: "McDonald's / Mostaza Centro",
        categoria: "comida-rapida",
        categoriaLabel: "Comida Rápida",
        descripcion: "Opciones rápidas en pleno centro peatonal para comer al paso: hamburguesas, combos familiares y cafetería.",
        direccion: "Av. General Paz y 9 de Julio",
        telefono: "+54 3541 421624",
        telefonoDisplay: "Atención en Local",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=McDonalds+Villa+Carlos+Paz",
        webUrl: "https://www.mcdonalds.com.ar/",
        imagen: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80"
    },
    {
        nombre: "Corredor Gastronómico y Bares Av. Libertad",
        categoria: "bares",
        categoriaLabel: "Bares y Cervecerías",
        descripcion: "El polo cervecero y nocturno por excelencia. Cerveza artesanal tirada, tragos de autor, picadas y música en vivo.",
        direccion: "Av. Libertad 200 - 400",
        telefono: "+54 3541 421624",
        telefonoDisplay: "Zona Av. Libertad",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Avenida+Libertad+Villa+Carlos+Paz",
        webUrl: "https://www.villacarlospaz.gov.ar/",
        imagen: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=900&q=80"
    },
    {
        nombre: "Teatro Luxor",
        categoria: "disco",
        categoriaLabel: "Teatro / Espectáculos",
        descripcion: "El teatro más moderno y grande de Villa Carlos Paz, sede de los principales espectáculos musicales, humorísticos y producciones nacionales de la temporada.",
        direccion: "Av. Libertad 211",
        telefono: "+54 3541 430081",
        telefonoDisplay: "03541 43-0081 (Boletería)",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Teatro+Luxor+Villa+Carlos+Paz",
        webUrl: "https://autoentrada.com/",
        imagen: "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=900&q=80"
    },
    {
        nombre: "Zebra Club",
        categoria: "disco",
        categoriaLabel: "Disco / Boliche",
        descripcion: "Referente indiscutido de la noche en Carlos Paz sobre la Costanera, con terrazas frente al lago, pistas de cachengue, electrónica y sector VIP.",
        direccion: "Av. Bernardo D'Elía 150 (Costanera)",
        telefono: "+54 3541 526688",
        telefonoDisplay: "03541 15-526688",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Zebra+Club+Villa+Carlos+Paz",
        webUrl: "https://www.instagram.com/zebraclubvcp/",
        imagen: "https://images.unsplash.com/photo-1566737236500-c8ac43014a67?auto=format&fit=crop&w=900&q=80"
    },
    {
        nombre: "Khalama Disco",
        categoria: "disco",
        categoriaLabel: "Disco / Boliche",
        descripcion: "Una de las discos más convocantes de la ciudad con múltiples pistas, patio al aire libre, DJs en vivo y shows durante todo el año.",
        direccion: "Av. Estrada 113",
        telefono: "+54 3541 425444",
        telefonoDisplay: "03541 42-5444",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Khalama+Disco+Villa+Carlos+Paz",
        webUrl: "https://www.instagram.com/khalamadisco/",
        imagen: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=900&q=80"
    },
    {
        nombre: "Keops Disco",
        categoria: "disco",
        categoriaLabel: "Disco / Boliche",
        descripcion: "La discoteca más histórica de Carlos Paz con su icónica arquitectura de pirámide egipcia, múltiples pistas y shows de luces.",
        direccion: "Roque Sáenz Peña y José Hernández",
        telefono: "+54 3541 422676",
        telefonoDisplay: "03541 42-2676",
        mapsUrl: "https://www.google.com/maps/search/?api=1&query=Keops+Disco+Villa+Carlos+Paz",
        webUrl: "https://www.instagram.com/keopsdisco/",
        imagen: "https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&w=900&q=80"
    }
    // Las categorías "supermercados" y "kioscos" quedan listas y vacías para agregar locales más adelante
];

// =========================================================
// 5. PLANES DINÁMICOS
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
            desc: "Cruzá el río hacia la Peatonal 9 de Julio y General Paz para recorrer locales y almorzar.",
            link: "https://www.google.com/maps/search/?api=1&query=Puente+Uruguay+Villa+Carlos+Paz"
        },
        {
            tiempo: "Paso 3 · 17:30 hs",
            titulo: "Mates en la Costanera (Av. Illia)",
            desc: "Disfrutá el atardecer frente al Lago San Roque en la zona de la Plaza del Avión.",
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
            desc: "Bordeá el lago hasta el Paredón del Dique San Roque para ver el Embudo.",
            link: "https://www.google.com/maps/search/?api=1&query=Dique+San+Roque+Embudo+Cordoba"
        }
    ],
    noche: [
        {
            tiempo: "Paso 1 · 21:00 hs",
            titulo: "Cena en Av. Libertad y Teatro Luxor",
            desc: "Disfrutá una obra en el Teatro Luxor y cená en el corredor gastronómico de Av. Libertad.",
            link: "https://www.google.com/maps/search/?api=1&query=Teatro+Luxor+Villa+Carlos+Paz"
        },
        {
            tiempo: "Paso 2 · 00:30 hs",
            titulo: "Previa en Costanera",
            desc: "Caminata nocturna por el Puente Uruguay iluminado antes de ir hacia los boliches.",
            link: "https://www.google.com/maps/search/?api=1&query=Puente+Uruguay+Villa+Carlos+Paz"
        },
        {
            tiempo: "Paso 3 · 01:30 hs",
            titulo: "Zebra Club, Khalama o Keops",
            desc: "Cerrá la noche en las discos más emblemáticas. Recordá designar conductor (Alcohol Cero).",
            link: "https://www.google.com/maps/search/?api=1&query=Zebra+Club+Villa+Carlos+Paz"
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
            titulo: "Almuerzo en Junior B",
            desc: "Restaurant amplio con opciones para chicos y excelente atención en el centro o costanera.",
            link: "https://www.google.com/maps/search/?api=1&query=Junior+B+Villa+Carlos+Paz"
        },
        {
            tiempo: "Paso 3 · 19:00 hs",
            titulo: "Paseo de los Artesanos y Teatro",
            desc: "Recorrida tranquila por la feria artesanal junto al río y cartelera teatral en Av. Libertad.",
            link: "https://www.google.com/maps/search/?api=1&query=Paseo+de+los+Artesanos+Villa+Carlos+Paz"
        }
    ]
};

// =========================================================
// 6. RENDERIZADO DE LUGARES, BUSCADOR Y CATEGORÍAS VACÍAS
// =========================================================
const placesGrid = document.getElementById("placesGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");

let currentCategory = "todos";
let currentSearch = "";

function renderPlaces() {
    // Mostrar mensaje especial si seleccionan Supermercados o Kioscos (vacíos por ahora)
    if ((currentCategory === "supermercados" || currentCategory === "kioscos") && currentSearch === "") {
        const nombreCat = currentCategory === "supermercados" ? "Supermercados" : "Kioscos";
        placesGrid.innerHTML = `
            <div class="empty-category-box">
                <i class="fa-solid ${currentCategory === 'supermercados' ? 'fa-cart-shopping' : 'fa-store'}"></i>
                <h3>Sección ${nombreCat} — Próximamente</h3>
                <p>Todavía no hay ${nombreCat.toLowerCase()} cargados en esta sección. Pronto vamos a agregar los locales más cercanos y sus horarios de atención.</p>
            </div>
        `;
        return;
    }

    const filtered = lugaresVCP.filter(lugar => {
        const matchCategory = currentCategory === "todos" || lugar.categoria === currentCategory;
        const matchSearch = lugar.nombre.toLowerCase().includes(currentSearch) ||
                            lugar.descripcion.toLowerCase().includes(currentSearch) ||
                            lugar.categoriaLabel.toLowerCase().includes(currentSearch);
        return matchCategory && matchSearch;
    });

    if (filtered.length === 0) {
        placesGrid.innerHTML = `
            <div class="empty-category-box">
                <i class="fa-solid fa-magnifying-glass"></i>
                <h3>No encontramos resultados</h3>
                <p>No hay lugares que coincidan con "${currentSearch}". Tocá "Todos" o borrá el texto del buscador para ver todas las opciones.</p>
            </div>
        `;
        return;
    }

    placesGrid.innerHTML = filtered.map((lugar, index) => `
        <article class="place-card" style="animation-delay: ${Math.min(index * 0.05, 0.35)}s">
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
    clearSearchBtn.style.display = currentSearch.length > 0 ? "flex" : "none";
    renderPlaces();
});

clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    currentSearch = "";
    clearSearchBtn.style.display = "none";
    renderPlaces();
});

// =========================================================
// 7. PLANIFICADOR Y MENÚ MÓVIL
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

// Inicializar
renderPlan("dia1");
renderPlaces();