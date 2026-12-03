// =========================================================
// 1. REGISTRO DE SERVICE WORKER (MODO OFFLINE / PWA)
// =========================================================
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
}

let deferredPrompt;
const installAppBtn = document.getElementById("installAppBtn");

window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installAppBtn.style.display = "inline-flex";
});

installAppBtn.addEventListener("click", async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
        installAppBtn.style.display = "none";
    }
    deferredPrompt = null;
});

const offlineBanner = document.getElementById("offlineBanner");
function updateOnlineStatus() {
    offlineBanner.style.display = navigator.onLine ? "none" : "block";
}
window.addEventListener("online", updateOnlineStatus);
window.addEventListener("offline", updateOnlineStatus);
updateOnlineStatus();

// =========================================================
// 2. MODO OSCURO Y LETRA GRANDE (ACCESIBILIDAD)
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

applyTheme(localStorage.getItem("vcp-theme") || "dark");

themeToggle.addEventListener("click", () => {
    const current = htmlElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
});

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
// 3. MÚSICA AMBIENTAL (COMPATIBLE CON IPHONE / iOS SAFARI)
// =========================================================
const bgMusic = document.getElementById("bgMusic");
const musicToggleBtn = document.getElementById("musicToggleBtn");
const musicIcon = document.getElementById("musicIcon");
const musicLabel = document.getElementById("musicLabel");

bgMusic.volume = 0.28;
let isPlaying = false;
let audioUnlocked = false;
let webAudioCtx = null;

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

function unlockIOSAudioContext() {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx && !webAudioCtx) {
            webAudioCtx = new AudioCtx();
        }
        if (webAudioCtx && webAudioCtx.state === "suspended") {
            webAudioCtx.resume();
        }
    } catch (e) {}
}

function tryPlayMusic() {
    unlockIOSAudioContext();
    if (bgMusic.readyState === 0) {
        bgMusic.load();
    }
    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
        playPromise.then(() => {
            audioUnlocked = true;
            updateMusicUI(true);
            document.removeEventListener("touchend", handleFirstUserGesture);
            document.removeEventListener("click", handleFirstUserGesture);
            document.removeEventListener("keydown", handleFirstUserGesture);
        }).catch(() => {
            updateMusicUI(false);
        });
    }
}

function pauseMusic() {
    bgMusic.pause();
    updateMusicUI(false);
}

function handleFirstUserGesture(e) {
    if (e.target.closest("#musicToggleBtn")) return;
    if (!audioUnlocked && !isPlaying) {
        tryPlayMusic();
    }
}

window.addEventListener("load", tryPlayMusic);
document.addEventListener("touchend", handleFirstUserGesture, { passive: true });
document.addEventListener("click", handleFirstUserGesture);
document.addEventListener("keydown", handleFirstUserGesture);

musicToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (isPlaying) {
        audioUnlocked = true;
        pauseMusic();
    } else {
        tryPlayMusic();
    }
});

// =========================================================
// 4. ILUMINACIÓN DINÁMICA EN TIEMPO REAL PARA VIDEO.MP4
// =========================================================
function initAmbientVideo() {
    const video = document.getElementById("vcpVideo");
    const canvas = document.getElementById("ambientCanvas");
    const videoContainer = document.getElementById("videoContainer");

    if (!video || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    let lastFrameTime = 0;
    const fpsInterval = 1000 / 24;

    video.muted = true;
    video.play().catch(() => {
        document.addEventListener("touchend", () => video.play().catch(() => {}), { once: true });
    });

    function renderAmbientGlow(timestamp) {
        if (!video.paused && !video.ended && video.readyState >= 2) {
            if (timestamp - lastFrameTime >= fpsInterval) {
                ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                lastFrameTime = timestamp;
            }
        }
        requestAnimationFrame(renderAmbientGlow);
    }

    requestAnimationFrame(renderAmbientGlow);

    video.addEventListener("error", () => {
        canvas.classList.add("disabled");
        videoContainer.innerHTML = `
            <div class="video-missing-msg">
                <i class="fa-solid fa-file-video"></i>
                <strong>Falta el archivo video.mp4</strong>
                <span>Guardá tu video con el nombre <code>video.mp4</code> en la misma carpeta que <code>index.html</code>.</span>
            </div>
        `;
    });
}

initAmbientVideo();

// =========================================================
// 5. EFECTOS VISUALES AL DESLIZAR (Scroll + Parallax)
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
// 6. CÁLCULO EN VIVO DE HORARIOS ("ABIERTO AHORA")
// =========================================================
function getEstadoHorario(lugar) {
    if (lugar.siempreAbierto) {
        return { abierto: true, texto: "Abierto las 24 hs" };
    }

    const ahora = new Date();
    const horaActual = ahora.getHours() + ahora.getMinutes() / 60;
    const { apertura, cierre } = lugar;

    let estaAbierto = false;
    if (cierre < apertura) {
        estaAbierto = horaActual >= apertura || horaActual < cierre;
    } else {
        estaAbierto = horaActual >= apertura && horaActual < cierre;
    }

    const formatHora = (h) => {
        const hrs = Math.floor(h);
        const mins = Math.round((h - hrs) * 60);
        return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
    };

    if (estaAbierto) {
        return { abierto: true, texto: `Abierto ahora · Cierra ${formatHora(cierre)} hs` };
    } else {
        return { abierto: false, texto: `Cerrado · Abre ${formatHora(apertura)} hs` };
    }
}

// =========================================================
// 7. BASE DE DATOS DE LUGARES (FOTOS DESDE CARPETA LOCAL img/)
// =========================================================


// =========================================================
// 8. PLANES DINÁMICOS CON GPS DIRECTO
// =========================================================
const planesRecomendados = {
    dia1: [
        {
            tiempo: "Paso 1 · 09:30 hs",
            titulo: "Desayuno y Foto en el Reloj Cucú",
            desc: "Arrancá temprano antes de que se llene de gente para sacar la foto clásica y comprar alfajores recién hechos.",
            link: "https://www.google.com/maps/dir/?api=1&destination=Reloj+Cucu+Villa+Carlos+Paz"
        },
        {
            tiempo: "Paso 2 · 11:30 hs",
            titulo: "Recorrida por Shopping WO y Peatonal",
            desc: "Ingresá por Peatonal 9 de Julio al Shopping WO, almorzá en el Patio de Comidas (Piso 1) y salí hacia Costanera Av. Sabattini.",
            link: "https://www.google.com/maps/dir/?api=1&destination=Shopping+WO+Villa+Carlos+Paz"
        },
        {
            tiempo: "Paso 3 · 17:30 hs",
            titulo: "Mates en la Costanera (Av. Illia)",
            desc: "Disfrutá el atardecer frente al Lago San Roque en la zona de la Plaza del Avión.",
            link: "https://www.google.com/maps/dir/?api=1&destination=Costanera+Villa+Carlos+Paz"
        }
    ],
    aventura: [
        {
            tiempo: "Paso 1 · 08:30 hs",
            titulo: "Ascenso al Cerro de la Cruz",
            desc: "Subí temprano con agua y zapatillas deportivas. En 45-60 minutos llegás a la cima con la mejor vista del valle.",
            link: "https://www.google.com/maps/dir/?api=1&destination=Cerro+de+la+Cruz+Villa+Carlos+Paz"
        },
        {
            tiempo: "Paso 2 · 12:30 hs",
            titulo: "Complejo Aerosilla y Tirolesa",
            desc: "Bajando del cerro, cruzá al predio de Aerosilla para subir en telesilla y almorzar en altura.",
            link: "https://www.google.com/maps/dir/?api=1&destination=Complejo+Aerosilla+Villa+Carlos+Paz"
        },
        {
            tiempo: "Paso 3 · 16:00 hs",
            titulo: "Camino de las 100 Curvas y Dique",
            desc: "Bordeá el lago hasta el Paredón del Dique San Roque para ver el Embudo.",
            link: "https://www.google.com/maps/dir/?api=1&destination=Dique+San+Roque+Embudo+Cordoba"
        }
    ],
    noche: [
        {
            tiempo: "Paso 1 · 21:00 hs",
            titulo: "Cena en Negroni (Piso 3 WO) o Av. Libertad",
            desc: "Disfrutá una obra en el Teatro del Shopping WO o Teatro Luxor y cená en el centro.",
            link: "https://www.google.com/maps/dir/?api=1&destination=Teatro+Luxor+Villa+Carlos+Paz"
        },
        {
            tiempo: "Paso 2 · 00:30 hs",
            titulo: "Previa en Costanera",
            desc: "Caminata nocturna por el Puente Uruguay iluminado antes de ir hacia los boliches.",
            link: "https://www.google.com/maps/dir/?api=1&destination=Puente+Uruguay+Villa+Carlos+Paz"
        },
        {
            tiempo: "Paso 3 · 01:30 hs",
            titulo: "Zebra Club, Khalama o Keops",
            desc: "Cerrá la noche en las discos más emblemáticas. Recordá designar conductor (Alcohol Cero).",
            link: "https://www.google.com/maps/dir/?api=1&destination=Zebra+Club+Villa+Carlos+Paz"
        }
    ],
    familia: [
        {
            tiempo: "Paso 1 · 10:30 hs",
            titulo: "Balneario Playas de Oro o El Fantasio",
            desc: "Pasá la mañana junto al Río San Roque en zonas con guardavidas y sombra.",
            link: "https://www.google.com/maps/dir/?api=1&destination=Balneario+El+Fantasio+Villa+Carlos+Paz"
        },
        {
            tiempo: "Paso 2 · 13:30 hs",
            titulo: "Almuerzo en Junior B",
            desc: "Restaurant amplio con opciones para chicos y excelente atención en el centro o costanera.",
            link: "https://www.google.com/maps/dir/?api=1&destination=Junior+B+Villa+Carlos+Paz"
        },
        {
            tiempo: "Paso 3 · 18:30 hs",
            titulo: "Juegos SASS en nivel 2 y cines en nivel 3 · Shopping WO",
            desc: "Subí por los ascensores del WO al nivel 2 para visitar Juegos SASS o al nivel 3 para ir al cine.",
            link: "https://www.google.com/maps/dir/?api=1&destination=Shopping+WO+Villa+Carlos+Paz"
        }
    ]
};

// =========================================================
// 9. RENDERIZADO DE LUGARES CON RESPALDO AUTOMÁTICO DE FOTOS
// =========================================================
const placesGrid = document.getElementById("placesGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");

let currentCategory = "todos";
let currentSearch = "";

// Si el usuario todavía no pegó la foto en img/, muestra el nombre exacto del archivo esperado
window.handleMissingLocalPhoto = function(imgEl, filePath) {
    const wrapper = imgEl.parentElement;
    imgEl.remove();
    const placeholder = document.createElement("div");
    placeholder.className = "img-placeholder-local";
    placeholder.innerHTML = `
        <i class="fa-regular fa-image"></i>
        <span>Guardá tu foto como:<br><code>${filePath}</code></span>
    `;
    wrapper.appendChild(placeholder);
};

let limit = 18;
const morePlaces = document.getElementById("more-places");
function renderPlaces() {
    const matches = lugaresVCP.filter(p => (currentCategory === "todos" || p.categoria === currentCategory) &&
        normalizar([p.nombre,p.descripcion,p.categoriaLabel,p.direccion].filter(Boolean).join(" ")).includes(normalizar(currentSearch)));
    document.getElementById("place-count").textContent = matches.length + " lugares" + (matches.length > limit ? " · mostrando " + limit : "");
    morePlaces.hidden = matches.length <= limit;
    placesGrid.innerHTML = matches.slice(0,limit).map(p => {
        const forum = "foro.html?lugar=" + encodeURIComponent(p.id);
        const status = p.siempreAbierto || Number.isFinite(p.apertura) ? getEstadoHorario(p) : null;
        const map = p.point ? "?local="+encodeURIComponent(p.id)+"#mapa-3d" : "#mapa-3d";
        const icon = {kioscos:"store", "comida-rapida":"burger", restaurants:"utensils", bares:"beer-mug-empty", supermercados:"cart-shopping", "locales-wo":"bag-shopping"}[p.categoria] || "location-dot";
        return `<article class="place-card">
        <div class="place-img-wrapper${p.fotoOficialWO?" wo-official-photo":""}">
            ${p.imagen ? `<a href="${forum}" aria-label="Abrir ficha de ${p.nombre}"><img src="${p.imagen}" alt="${p.nombre}" loading="lazy"></a>` : `<div class="place-cover-art" aria-hidden="true"><i class="fa-solid fa-${icon}"></i></div>`}
            <span class="category-tag">${p.categoriaLabel}</span>
            ${p.imagen?.includes("img/super-") ? '<small class="wo-photo-note">Imagen de la cadena</small>' : ''}
            ${status ? `<span class="status-badge ${status.abierto?'status-open':'status-closed'}"><span class="status-dot"></span> ${status.texto}</span>` : ''}
        </div>
        <div class="place-body"><h3><a href="${forum}">${p.nombre}</a></h3>
        ${p.descripcion?`<p class="place-desc">${p.descripcion}</p>`:''}
        <div class="place-meta">
            ${p.direccion?`<span><i class="fa-solid fa-location-dot"></i> ${p.direccion}</span>`:''}
            ${p.horarioTexto?`<span><i class="fa-regular fa-clock"></i> ${p.horarioTexto}</span>`:''}
            ${p.telefonoDisplay?`<span><i class="fa-solid fa-phone"></i> ${p.telefonoDisplay}</span>`:''}
        </div>
        <div class="place-actions">
            <a class="action-btn btn-map" href="${p.mapsDirUrl}" target="_blank" rel="noopener"><i class="fa-solid fa-route"></i> Cómo llegar (GPS desde aquí)</a>
            ${p.point || p.tieneMapa3D?`<a class="action-btn btn-3d-jump" href="${map}"><i class="fa-solid fa-cube"></i> Ubicar en el mapa 3D del WO</a>`:''}
            ${p.whatsapp?`<a class="action-btn btn-whatsapp" href="https://wa.me/${p.whatsapp}?text=${encodeURIComponent(p.whatsappMsg||'Hola')}"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a>`:''}
            ${p.telefono?`<a class="action-btn ${p.whatsapp?'btn-contact':'btn-contact-full'}" href="tel:${p.telefono}"><i class="fa-solid fa-phone-volume"></i> Llamar</a>`:''}
            <a class="action-btn btn-contact-full btn-community" href="${forum}"><i class="fa-regular fa-comments"></i> Fotos y reseñas</a>
        </div></div></article>`;

    }).join("") || "<p>Sin coincidencias. Probá otro nombre o categoría.</p>";
}
morePlaces.onclick = () => {limit += 18;renderPlaces();};

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        limit = 18;
        currentCategory = btn.dataset.category;
        renderPlaces();
    });
});

searchInput.addEventListener("input", (e) => {
    limit = 18;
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
// 10. MAPA 3D REAL DEL SHOPPING WO (FORMA EN "L" CURVA + 4 NIVELES)
// =========================================================


// =========================================================
// 11. PLANIFICADOR Y MENÚ MÓVIL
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
                <i class="fa-solid fa-route"></i> Iniciar ruta GPS hasta este punto →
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

renderPlan("dia1");
renderPlaces();
setInterval(renderPlaces, 60000);