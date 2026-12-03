const lugaresVCP = [
    {
        nombre: "Shopping WO (Paisaje en Peatonal)",
        categoria: "zonas-turisticas",
        categoriaLabel: "Shopping y Galería",
        descripcion: "Paseo comercial de 4 niveles (Planta Baja, Piso 1, Piso 2 y Piso 3) que conecta Peatonal 9 de Julio con Costanera Av. Sabattini. Incluye Patio de Comidas, Juegos SASS, Cines y Teatro.",
        direccion: "Peatonal 9 de Julio / Costanera Av. Sabattini",
        horarioTexto: "Todos los días de 10:00 a 00:00 hs",
        apertura: 10,
        cierre: 24,
        telefono: "+543541421624",
        telefonoDisplay: "03541 42-1624",
        mapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=Shopping+WO+Villa+Carlos+Paz",
        tieneMapa3D: true,
        imagen: "img/shopping-wo.webp"
    },
    {
        nombre: "Cerro de la Cruz (Monumento a la Cruz)",
        categoria: "la-cruz",
        categoriaLabel: "La Cruz",
        descripcion: "El punto panorámico más icónico de la ciudad a 1.000 metros sobre el nivel del mar. Sendero peatonal de 2.2 km con vistas de 360° al Lago San Roque.",
        direccion: "Av. Estrada y Los Cerros (Base del Cerro)",
        horarioTexto: "Todos los días de 08:00 a 19:00 hs",
        apertura: 8,
        cierre: 19,
        telefono: "+543541421624",
        telefonoDisplay: "03541 42-1624 (Turismo)",
        whatsapp: "5493541528822",
        whatsappMsg: "Hola, quisiera consultar horarios y estado del sendero para subir al Cerro de la Cruz.",
        mapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=Cerro+de+la+Cruz+Villa+Carlos+Paz",
        imagen: "img/cerro-cruz.jpg"
    },
    {
        nombre: "Reloj Cucú",
        categoria: "zonas-turisticas",
        categoriaLabel: "Zona Turística",
        descripcion: "El emblema histórico inaugurado en 1958. Cada hora en punto sale el pájaro articulado a cantar. Rodeado de tiendas de alfajores y regionales.",
        direccion: "Bv. Sarmiento y Av. Uruguay",
        horarioTexto: "Acceso libre las 24 hs",
        siempreAbierto: true,
        telefono: "+543541421624",
        telefonoDisplay: "03541 42-1624 (Info Turística)",
        whatsapp: "5493541528822",
        whatsappMsg: "Hola, estoy visitando Villa Carlos Paz y quisiera información turística.",
        mapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=Reloj+Cucu+Villa+Carlos+Paz",
        imagen: "img/reloj-cucu.jpg"
    },
    {
        nombre: "Puente Uruguay y Galería Cultural",
        categoria: "zonas-turisticas",
        categoriaLabel: "Zona Turística",
        descripcion: "Puente peatonal iluminado con luces LED que cruza el Río San Roque conectando el centro nuevo con el centro viejo.",
        direccion: "Av. Sabattini y Av. Uruguay",
        horarioTexto: "Puente 24 hs · Galería 10:00 a 22:00 hs",
        siempreAbierto: true,
        telefono: "+543541436426",
        telefonoDisplay: "03541 43-6426",
        mapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=Puente+Uruguay+Villa+Carlos+Paz",
        imagen: "img/puente-uruguay.jpg"
    },
    {
        nombre: "Complejo Aerosilla",
        categoria: "miradores",
        categoriaLabel: "Mirador y Atracciones",
        descripcion: "Ascenso en telesilla hasta la cima del cerro con confitería panorámica, arquería, tirolesa y vistas privilegiadas de las sierras.",
        direccion: "Florencio Sánchez s/n",
        horarioTexto: "Todos los días de 09:30 a 19:30 hs",
        apertura: 9.5,
        cierre: 19.5,
        telefono: "+543541422254",
        telefonoDisplay: "03541 42-2254",
        whatsapp: "5493541573096",
        whatsappMsg: "Hola, quisiera consultar tarifas y horarios del Complejo Aerosilla.",
        mapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=Complejo+Aerosilla+Villa+Carlos+Paz",
        imagen: "img/aerosilla.jpg"
    },
    {
        nombre: "Mirador del Dique San Roque y Embudo",
        categoria: "miradores",
        categoriaLabel: "Mirador",
        descripcion: "Por el Camino de las Cien Curvas. Permite observar el famoso vertedero en forma de embudo y el paredón histórico del dique.",
        direccion: "Ruta Provincial E-55 (Dique San Roque)",
        horarioTexto: "Acceso libre las 24 hs",
        siempreAbierto: true,
        telefono: "+543541421624",
        telefonoDisplay: "03541 42-1624",
        mapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=Dique+San+Roque+Embudo+Cordoba",
        imagen: "img/dique-san-roque.jpg"
    },
    {
        nombre: "Paseo Costanera",
        categoria: "plazas",
        categoriaLabel: "Plaza / Costanera",
        descripcion: "Espacio verde frente al Lago San Roque ideal para tomar mates al atardecer, caminar y disfrutar de ferias artesanales.",
        direccion: "Av. Illia y Gob. Álvarez (Costanera)",
        horarioTexto: "Acceso libre las 24 hs",
        siempreAbierto: true,
        telefono: "+543541421624",
        telefonoDisplay: "Acceso Libre 24 hs",
        mapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=Costanera+Villa+Carlos+Paz",
        imagen: "img/costanera.jpg"
    },
    {
        nombre: "Plaza del CAS (Plaza del Avión)",
        categoria: "plazas",
        categoriaLabel: "Plaza",
        descripcion: "Plaza de la avenida San Martín, reconocible por el avión exhibido al aire libre.",
        direccion: "Av. San Martín, frente al supermercado Disco",
        horarioTexto: "Acceso libre las 24 hs",
        siempreAbierto: true,
        telefono: "+543541421624",
        telefonoDisplay: "Información turística",
        mapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=Plaza+del+CAS+Villa+Carlos+Paz",
        imagen: "img/plaza-cas.jpg"
    },
    {
        nombre: "Junior B (Centro y Costanera)",
        categoria: "restaurants",
        categoriaLabel: "Restaurant",
        descripcion: "Clásico gastronómico de Carlos Paz con amplia carta: lomitos cordobeses, pizzas, pastas, minutas y menú para celíacos.",
        direccion: "Av. General Paz 25 / Av. Illia 1329",
        horarioTexto: "Todos los días de 11:30 a 01:30 hs",
        apertura: 11.5,
        cierre: 1.5,
        telefono: "+543541433604",
        telefonoDisplay: "03541 43-3604",
        whatsapp: "5493541610011",
        whatsappMsg: "Hola Junior B, quisiera hacer una consulta o reservar una mesa.",
        mapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=Junior+B+Villa+Carlos+Paz",
        imagen: "img/junior-b.jpg"
    },
    {
        nombre: "Alfajores La Quinta / Estancia El Rosario",
        categoria: "comidas",
        categoriaLabel: "Comidas y Regionales",
        descripcion: "Parada obligada para probar alfajores cordobeses de fruta y dulce de leche, colaciones y conitos artesanales.",
        direccion: "Bv. Sarmiento 1050 (Zona Cucú)",
        horarioTexto: "Todos los días de 09:00 a 22:00 hs",
        apertura: 9,
        cierre: 22,
        telefono: "+543541421593",
        telefonoDisplay: "03541 42-1593",
        whatsapp: "5493541551593",
        whatsappMsg: "Hola, quisiera consultar por cajas de alfajores y productos regionales.",
        mapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=Alfajores+La+Quinta+Villa+Carlos+Paz",
        imagen: "img/alfajores.webp"
    },
    {
        nombre: "McDonald's",
        categoria: "comida-rapida", categoriaLabel: "Comida rápida",
        descripcion: "Hamburguesas y cafetería en Villa Carlos Paz.",
        mapsDirUrl: "https://www.google.com/maps/search/?api=1&query=McDonalds+Villa+Carlos+Paz",
        imagen: "img/comida-rapida.jpg"
    },
    {
        nombre: "Corredor Gastronómico y Bares Av. Libertad",
        categoria: "bares",
        categoriaLabel: "Bares y Cervecerías",
        descripcion: "El polo cervecero y nocturno por excelencia. Cerveza artesanal tirada, tragos de autor, picadas y música en vivo.",
        direccion: "Av. Libertad 200 - 400",
        horarioTexto: "Todos los días de 18:00 a 03:30 hs",
        apertura: 18,
        cierre: 3.5,
        telefono: "+543541421624",
        telefonoDisplay: "Zona Av. Libertad",
        mapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=Avenida+Libertad+Villa+Carlos+Paz",
        imagen: "img/bares-libertad.jpg"
    },
    {
        nombre: "Teatro Luxor",
        categoria: "disco",
        categoriaLabel: "Teatro / Espectáculos",
        descripcion: "El teatro más moderno y grande de Villa Carlos Paz, sede de los principales espectáculos musicales, humorísticos y producciones nacionales.",
        direccion: "Av. Libertad 211",
        horarioTexto: "Boletería de 10:00 a 00:00 hs",
        apertura: 10,
        cierre: 24,
        telefono: "+543541430081",
        telefonoDisplay: "03541 43-0081 (Boletería)",
        whatsapp: "5493541430081",
        whatsappMsg: "Hola Teatro Luxor, quisiera consultar por funciones y disponibilidad de entradas.",
        mapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=Teatro+Luxor+Villa+Carlos+Paz",
        imagen: "img/teatro-luxor.jpg"
    },
    {
        nombre: "Zebra Club",
        categoria: "disco",
        categoriaLabel: "Disco / Boliche",
        descripcion: "Referente indiscutido de la noche en Carlos Paz sobre la Costanera, con terrazas frente al lago, pistas de cachengue, electrónica y sector VIP.",
        direccion: "Av. Bernardo D'Elía 150 (Costanera)",
        horarioTexto: "Noches de 00:00 a 05:30 hs",
        apertura: 0,
        cierre: 5.5,
        telefono: "+543541526688",
        telefonoDisplay: "03541 15-526688",
        whatsapp: "5493541526688",
        whatsappMsg: "Hola Zebra Club, quisiera consultar por ingresos, listas o mesas VIP.",
        mapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=Zebra+Club+Villa+Carlos+Paz",
        imagen: "img/zebra-club.jpg"
    },
    {
        nombre: "Khalama Disco",
        categoria: "disco",
        categoriaLabel: "Disco / Boliche",
        descripcion: "Una de las discos más convocantes de la ciudad con múltiples pistas, patio al aire libre, DJs en vivo y shows durante todo el año.",
        direccion: "Av. Estrada 113",
        horarioTexto: "Noches de 00:00 a 05:30 hs",
        apertura: 0,
        cierre: 5.5,
        telefono: "+543541425444",
        telefonoDisplay: "03541 42-5444",
        whatsapp: "5493541580444",
        whatsappMsg: "Hola Khalama Disco, quisiera consultar por entradas y horarios de apertura.",
        mapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=Khalama+Disco+Villa+Carlos+Paz",
        imagen: "img/khalama.jpg"
    },
    {
        nombre: "Keops Disco",
        categoria: "disco",
        categoriaLabel: "Disco / Boliche",
        descripcion: "La discoteca más histórica de Carlos Paz con su icónica arquitectura de pirámide egipcia, múltiples pistas y shows de luces.",
        direccion: "Roque Sáenz Peña y José Hernández",
        horarioTexto: "Noches de 00:00 a 05:30 hs",
        apertura: 0,
        cierre: 5.5,
        telefono: "+543541422676",
        telefonoDisplay: "03541 42-2676",
        whatsapp: "5493541552676",
        whatsappMsg: "Hola Keops Disco, quisiera consultar por entradas y noches de apertura.",
        mapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=Keops+Disco+Villa+Carlos+Paz",
        imagen: "img/keops.jpg"
    },
    {
        nombre: "Supermercado Disco (Centro)",
        categoria: "supermercados",
        categoriaLabel: "Supermercado",
        descripcion: "Supermercado céntrico completo con panadería, carnicería, verdulería, bebidas frías y acceso rápido a pie desde el centro.",
        direccion: "Av. San Martín 450 (Centro)",
        horarioTexto: "Todos los días de 08:30 a 22:00 hs",
        apertura: 8.5,
        cierre: 22,
        telefono: "+543541422310",
        telefonoDisplay: "03541 42-2310",
        mapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=Supermercado+Disco+Villa+Carlos+Paz",
        imagen: "img/super-disco.jpg"
    },
    {
        nombre: "Supermercado Mariano Max (Av. Cárcano)",
        categoria: "supermercados",
        categoriaLabel: "Supermercado / Mayorista",
        descripcion: "Gran salón de compras ideal para abastecerse en familia o grupos: precios mayoristas y minoristas, amplio estacionamiento y rotisería.",
        direccion: "Av. Ramón J. Cárcano 520",
        horarioTexto: "Lunes a Sábado de 08:30 a 21:30 hs",
        apertura: 8.5,
        cierre: 21.5,
        telefono: "+543541435800",
        telefonoDisplay: "03541 43-5800",
        mapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=Mariano+Max+Villa+Carlos+Paz",
        imagen: "img/super-mariano-max.jpg"
    },
    {
        nombre: "Supermercados Becerra (Sucursales VCP)",
        categoria: "supermercados",
        categoriaLabel: "Supermercado Local",
        descripcion: "Cadena tradicional de Punilla con varias sucursales estratégicas (Av. San Martín, Bv. Sarmiento y zona balnearios) con muy buenos precios.",
        direccion: "Av. San Martín 1150 / Bv. Sarmiento",
        horarioTexto: "Todos los días de 08:30 a 21:30 hs",
        apertura: 8.5,
        cierre: 21.5,
        telefono: "+543541421890",
        telefonoDisplay: "03541 42-1890",
        mapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=Supermercado+Becerra+Villa+Carlos+Paz",
        imagen: "img/super-becerra.jpg"
    },
    {
        nombre: "Supermercado Vea (Villa Carlos Paz)",
        categoria: "supermercados",
        categoriaLabel: "Supermercado",
        descripcion: "Amplia variedad de almacén, limpieza, bebidas y productos frescos sobre una de las avenidas principales de acceso a la ciudad.",
        direccion: "Av. San Martín y Sabattini",
        horarioTexto: "Todos los días de 08:30 a 22:00 hs",
        apertura: 8.5,
        cierre: 22,
        telefono: "+543541424150",
        telefonoDisplay: "03541 42-4150",
        mapsDirUrl: "https://www.google.com/maps/dir/?api=1&destination=Supermercado+Vea+Villa+Carlos+Paz",
        imagen: "img/super-vea.jpg"
    }
];
const extras = [{"id":"mostaza-9-de-julio","nombre":"Mostaza","categoria":"comida-rapida","categoriaLabel":"Hamburguesería","direccion":"9 de Julio 28","fuente":"https://www.rappi.com.ar/villa-carlos-paz/restaurantes/delivery/5627-mostaza"},
 {
  "id": "all-boys-bv-sarmiento-272",
  "nombre": "All Boys",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "BV. Sarmiento 272",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "ambrogio-bv-sarmiento-1093",
  "nombre": "Ambrogio",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "BV. Sarmiento 1093",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "armando-av-san-martin-280",
  "nombre": "Armando",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "Av. San Martín 280",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "asado-criollo-av-carcano-esq-sarasate",
  "nombre": "Asado Criollo",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "Av. Cárcano esq. Sarasate",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "boutique-del-mar-bv-sarmiento-384",
  "nombre": "Boutique Del Mar",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "BV. Sarmiento 384",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "carlos-paz-av-uruguay-550",
  "nombre": "Carlos Paz",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "Av. Uruguay 550",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "casa-manuel-gral-paz-271",
  "nombre": "Casa Manuel",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "Gral. Paz 271",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "chucaro-illia-787",
  "nombre": "Chucaro",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "Illia 787",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "el-galeon-av-libertad-487",
  "nombre": "El Galeón",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "Av. Libertad 487",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "el-rincon-9-de-julio-111",
  "nombre": "El Rincón",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "9 de Julio 111",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "el-secreto-av-perito-moreno-3132",
  "nombre": "El Secreto",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "Av. Perito Moreno 3132",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "estilo-argentino-av-uruguay-127",
  "nombre": "Estilo Argentino",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "Av. Uruguay 127",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "it-italy-av-libertad-esq-belgrano",
  "nombre": "It Italy",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "Av. Libertad esq. Belgrano",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "la-5-bv-sarmiento-296-esq-roma",
  "nombre": "La 5",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "BV. Sarmiento 296 esq. Roma",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "la-cantina-av-san-martin-esq-esparta",
  "nombre": "La Cantina",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "Av. San Martín esq. Esparta",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "la-churrasquita-sabattini-109",
  "nombre": "La Churrasquita",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "Sabattini 109",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "la-estancia-av-gral-paz-213",
  "nombre": "La Estancia",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "Av. Gral. Paz 213",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "la-giralda-av-gral-paz",
  "nombre": "La Giralda",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "Av. Gral. Paz",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "la-parrilla-del-lago-av-illia-1050",
  "nombre": "La Parrilla Del Lago",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "Av. Illia 1050",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "libertad-av-libertad-133",
  "nombre": "Libertad",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "Av. Libertad 133",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "los-abuelos-av-estrada",
  "nombre": "Los Abuelos",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "Av. Estrada",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "mala-espina-illia-esq-gutenberg",
  "nombre": "Mala Espina",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "Illia esq. Gutenberg",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "nikkei-terrazas-bv-sarmiento-1051",
  "nombre": "Nikkei Terrazas",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "BV. Sarmiento 1051",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "pueblo-mio-illia-674",
  "nombre": "Pueblo Mio",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "Illia 674",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "rancho-norte-bv-sarmiento-1007",
  "nombre": "Rancho Norte",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "BV. Sarmiento 1007",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "santino-av-sabattini-91-av-gral-paz-278-av-illia-1219",
  "nombre": "Santino",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "Av. Sabattini 91 / Av. Gral. Paz 278 / Av. Illia 1219",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "tabu-av-libertad-95",
  "nombre": "Tabú",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "Av. Libertad 95",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "the-lord-resto-by-howard-johnson-azopardo-esq-artigas",
  "nombre": "The Lord Resto By Howard Johnson",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "Azopardo esq. Artigas",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "tifossi-9-de-julio-7",
  "nombre": "Tifossi",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "9 de Julio 7",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "tio-osvaldo-leandro-n-alem-20",
  "nombre": "Tío Osvaldo",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "Leandro N. Alem 20",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "villapaz-gral-paz-152",
  "nombre": "Villapaz",
  "categoria": "restaurants",
  "categoriaLabel": "Parrillas y Restaurantes",
  "direccion": "Gral. Paz 152",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "el-horno-de-jose-tucuman-426",
  "nombre": "El Horno De José",
  "categoria": "comida-rapida",
  "categoriaLabel": "Pizzerías y Lomiterías",
  "direccion": "Tucumán 426",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "elvira-roma-146",
  "nombre": "Elvira",
  "categoria": "comida-rapida",
  "categoriaLabel": "Pizzerías y Lomiterías",
  "direccion": "Roma 146",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "goldhi-av-libertad-12",
  "nombre": "Goldhi",
  "categoria": "comida-rapida",
  "categoriaLabel": "Pizzerías y Lomiterías",
  "direccion": "Av. Libertad 12",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "hornito-santiagueno-av-san-martin-510",
  "nombre": "Hornito Santiagueño",
  "categoria": "comida-rapida",
  "categoriaLabel": "Pizzerías y Lomiterías",
  "direccion": "Av. San Martín 510",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "la-empa-empanada-san-lorenzo-311",
  "nombre": "La Empa Empanada",
  "categoria": "comida-rapida",
  "categoriaLabel": "Pizzerías y Lomiterías",
  "direccion": "San Lorenzo 311",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "la-nueva-domino-leandro-n-alem-156",
  "nombre": "La Nueva Domino",
  "categoria": "comida-rapida",
  "categoriaLabel": "Pizzerías y Lomiterías",
  "direccion": "Leandro N. Alem 156",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "la-salvadora-av-carcano-97",
  "nombre": "La Salvadora",
  "categoria": "comida-rapida",
  "categoriaLabel": "Pizzerías y Lomiterías",
  "direccion": "Av. Cárcano 97",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "la-vera-pizza-empanadas-av-carcano-92",
  "nombre": "La Vera Pizza – Empanadas",
  "categoria": "comida-rapida",
  "categoriaLabel": "Pizzerías y Lomiterías",
  "direccion": "Av. Cárcano 92",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "las-tucumanas-av-carcano-681",
  "nombre": "Las Tucumanas",
  "categoria": "comida-rapida",
  "categoriaLabel": "Pizzerías y Lomiterías",
  "direccion": "Av. Cárcano 681",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "lo-de-jacinto-vcp-av-carcano-520-loc-2",
  "nombre": "Lo De Jacinto Vcp",
  "categoria": "comida-rapida",
  "categoriaLabel": "Pizzerías y Lomiterías",
  "direccion": "Av. Cárcano 520 – Loc. 2",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "lo-de-juan-el-prado-97",
  "nombre": "Lo De Juan",
  "categoria": "comida-rapida",
  "categoriaLabel": "Pizzerías y Lomiterías",
  "direccion": "El Prado 97",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "mamma-bruna-9-de-julio-190",
  "nombre": "Mamma Bruna",
  "categoria": "comida-rapida",
  "categoriaLabel": "Pizzerías y Lomiterías",
  "direccion": "9 de Julio 190",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "maja-morena-av-libertad-esq-florida",
  "nombre": "Maja Morena",
  "categoria": "comida-rapida",
  "categoriaLabel": "Pizzerías y Lomiterías",
  "direccion": "Av. Libertad esq. Florida",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "pixxako-zuviria-100",
  "nombre": "Pixxako",
  "categoria": "comida-rapida",
  "categoriaLabel": "Pizzerías y Lomiterías",
  "direccion": "Zuvíria 100",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "todo-empanada-gral-paz-295",
  "nombre": "Todo Empanada",
  "categoria": "comida-rapida",
  "categoriaLabel": "Pizzerías y Lomiterías",
  "direccion": "Gral. Paz 295",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "saltenitas-pue-gob-ferreyra-154",
  "nombre": "Salteñitas Pue",
  "categoria": "comida-rapida",
  "categoriaLabel": "Pizzerías y Lomiterías",
  "direccion": "Gob. Ferreyra 154",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "san-cayetano-av-libertad-57",
  "nombre": "San Cayetano",
  "categoria": "comida-rapida",
  "categoriaLabel": "Pizzerías y Lomiterías",
  "direccion": "Av. Libertad 57",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "soloviala-yrigoyen-y-urquiza",
  "nombre": "Soloviala",
  "categoria": "comida-rapida",
  "categoriaLabel": "Pizzerías y Lomiterías",
  "direccion": "Yrigoyen y Urquiza",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "sushi-21-empanadas-china-sgo-cabral-177",
  "nombre": "Sushi 2×1 / Empanadas China",
  "categoria": "comida-rapida",
  "categoriaLabel": "Pizzerías y Lomiterías",
  "direccion": "Sgo. Cabral 177",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "willi-roma-13",
  "nombre": "Willi",
  "categoria": "comida-rapida",
  "categoriaLabel": "Pizzerías y Lomiterías",
  "direccion": "Roma 13",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "zona-sur-av-carcano-3275",
  "nombre": "Zona Sur",
  "categoria": "comida-rapida",
  "categoriaLabel": "Pizzerías y Lomiterías",
  "direccion": "Av. Cárcano 3275",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "aerobar-florencio-sanchez-s-n-arriba-de-aerosilla",
  "nombre": "Aerobar",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Florencio Sánchez s/n – Arriba de Aerosilla",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "aguamadre-restaurant-av-bach-1568",
  "nombre": "Aguamadre Restaurant",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Av. Bach 1568",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "angus-av-libertad-180",
  "nombre": "Angus",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Av. Libertad 180",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "argumento-moto-nautico-av-bach-1460",
  "nombre": "Argumento Moto Náutico",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Av. Bach 1460",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "barbu-jose-hernandez-110",
  "nombre": "Barbu",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "José Hernández 110",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "beer-para-creer-gob-roca-485",
  "nombre": "Beer Para Creer",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Gob. Roca 485",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "bar-resto-casino-av-illia",
  "nombre": "Bar Resto Casino",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Av. Illia",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "bravo-av-illia-899",
  "nombre": "Bravo",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Av. Illia 899",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "brunch-resto-san-francisco-de-asis-700",
  "nombre": "Brunch.Resto",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "San Francisco de Asís 700",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "calu-lisandro-de-la-torre-67",
  "nombre": "Calu",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Lisandro de la Torre 67",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "chaplin-9-de-julio-154",
  "nombre": "Chaplin",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "9 de Julio 154",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "chill-lake-bar-illia-1093-costanera",
  "nombre": "Chill Lake Bar",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Illia 1093 – Costanera",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "clover-up-alberdi-50-piso-13",
  "nombre": "Clover Up",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Alberdi 50 – Piso 13",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "club-dub-av-uruguay-478",
  "nombre": "Club Dub",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Av. Uruguay 478",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "club-montebello-dr-favaloro-266",
  "nombre": "Club Montebello",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Dr. Favaloro 266",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "costumbres-argentinas-illia-1595",
  "nombre": "Costumbres Argentinas",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Illia 1595",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "daggers-beer-bar-av-libertad-592",
  "nombre": "Daggers Beer Bar",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Av. Libertad 592",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "dublin-illia-1585",
  "nombre": "Dublin",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Illia 1585",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "el-bajo-resto-bar-yrigoyen-900",
  "nombre": "El Bajo Resto Bar",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Yrigoyen 900",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "el-galeon-av-libertad-495",
  "nombre": "El Galeón",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Av. Libertad 495",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "el-meson-illia-1225",
  "nombre": "El Mesón",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Illia 1225",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "el-portico-mix-bar-av-libertad-253",
  "nombre": "El Pórtico Mix Bar",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Av. Libertad 253",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "el-sitio-9-de-julio-197",
  "nombre": "El Sitio",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "9 de Julio 197",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "eto-bar-terminal-terminal-de-omnibus",
  "nombre": "Eto Bar Terminal",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Terminal de Ómnibus",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "federico-resto-bar-alvear-305-esq-belgrano",
  "nombre": "Federico Resto Bar",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Alvear 305 esq. Belgrano",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "guapas-illia-1575",
  "nombre": "Guapas",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Illia 1575",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "gulf-store-bv-sarmiento-328",
  "nombre": "Gulf Store",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "BV. Sarmiento 328",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "hartbar-av-libertad-esq-alberdi",
  "nombre": "Hartbar",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Av. Libertad esq. Alberdi",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "il-primo-av-libertad-115",
  "nombre": "Il Primo",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Av. Libertad 115",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "kiwi-gastrobar-av-illia-1191",
  "nombre": "Kiwi Gastrobar",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Av. Illia 1191",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "las-canitas-resto-bar-illia-1323",
  "nombre": "Las Cañitas Resto Bar",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Illia 1323",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "la-pulperia-illia-675",
  "nombre": "La Pulpería",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Illia 675",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "la-trampera-salta-15",
  "nombre": "La Trampera",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Salta 15",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "mahatma-tienda-de-sabores-galeria-del-sol-gral-paz-250",
  "nombre": "Mahatma – Tienda De Sabores",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Galería del Sol – Gral. Paz 250",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "milan-av-libertad-253-loc-2",
  "nombre": "Milan",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Av. Libertad 253 – Loc. 2",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "milla-cero-restobar-lisandro-de-la-torre-116",
  "nombre": "Milla Cero Restobar",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Lisandro de la Torre 116",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "oye-chico-av-libertad-253",
  "nombre": "Oye Chico",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Av. Libertad 253",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "punta-hidalgo-av-uruguay-esq-hidalgo",
  "nombre": "Punta Hidalgo",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Av. Uruguay esq. Hidalgo",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "restobar-del-jardin-belgrano-128",
  "nombre": "Restobar Del Jardín",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Belgrano 128",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "rock-me-beer-9-de-julio-50",
  "nombre": "Rock Me Beer",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "9 de Julio 50",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "rodias-restobar-av-illia-793",
  "nombre": "Rodia’S Restobar",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Av. Illia 793",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "rosario-bar-9-de-julio-59",
  "nombre": "Rosario Bar",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "9 de Julio 59",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "terra-firma-bv-sarmiento-248",
  "nombre": "Terra Firma",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "BV. Sarmiento 248",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "the-botellon-resto-cervecero-av-uruguay-264",
  "nombre": "The Botellón Resto Cervecero",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Av. Uruguay 264",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "zavor-illia-1453",
  "nombre": "Zavor",
  "categoria": "bares",
  "categoriaLabel": "Restobares y Pubs",
  "direccion": "Illia 1453",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "pancho-villa-argentina-gral-paz-67",
  "nombre": "Pancho Villa Argentina",
  "categoria": "comida-rapida",
  "categoriaLabel": "Pancherías",
  "direccion": "Gral. Paz 67",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "punto-justo-gral-paz-55",
  "nombre": "Punto Justo",
  "categoria": "comida-rapida",
  "categoriaLabel": "Pancherías",
  "direccion": "Gral. Paz 55",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "alfajores-la-quinta-bv-sarmiento-180",
  "nombre": "Alfajores La Quinta",
  "categoria": "comidas",
  "categoriaLabel": "Confiterías y casas de té",
  "direccion": "BV. Sarmiento 180",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "alma-peperina-av-velez-sarsfield-esq-gob-roca",
  "nombre": "Alma Peperina",
  "categoria": "comidas",
  "categoriaLabel": "Confiterías y casas de té",
  "direccion": "Av. Vélez Sarsfield esq. Gob. Roca",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "angus-cafe-resto-av-libertad-180",
  "nombre": "Angus Café / Resto",
  "categoria": "comidas",
  "categoriaLabel": "Confiterías y casas de té",
  "direccion": "Av. Libertad 180",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "artcafe-alvear-50",
  "nombre": "Artcafé",
  "categoria": "comidas",
  "categoriaLabel": "Confiterías y casas de té",
  "direccion": "Alvear 50",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "aure-pellegrini-11",
  "nombre": "Aure",
  "categoria": "comidas",
  "categoriaLabel": "Confiterías y casas de té",
  "direccion": "Pellegrini 11",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "bravo-av-illia-952",
  "nombre": "Bravo",
  "categoria": "comidas",
  "categoriaLabel": "Confiterías y casas de té",
  "direccion": "Av. Illia 952",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "domenico-galeria-acuario-loc-5",
  "nombre": "Domenico",
  "categoria": "comidas",
  "categoriaLabel": "Confiterías y casas de té",
  "direccion": "Galería Acuario – Loc. 5",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "el-vergel-mercado-san-antonio-bv-sarmiento-384",
  "nombre": "El Vergel – Mercado San Antonio",
  "categoria": "comidas",
  "categoriaLabel": "Confiterías y casas de té",
  "direccion": "BV. Sarmiento 384",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "cafe-del-jardin-belgrano-126",
  "nombre": "Café Del Jardín",
  "categoria": "comidas",
  "categoriaLabel": "Confiterías y casas de té",
  "direccion": "Belgrano 126",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "cande-pasteleria-av-san-martin-1991",
  "nombre": "Cande Pastelería",
  "categoria": "comidas",
  "categoriaLabel": "Confiterías y casas de té",
  "direccion": "Av. San Martín 1991",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "clover-up-alberdi-50-torre-melos",
  "nombre": "Clover Up",
  "categoria": "comidas",
  "categoriaLabel": "Confiterías y casas de té",
  "direccion": "Alberdi 50 – Torre Melos",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "creando-ando-jose-ingenieros-493",
  "nombre": "Creando Ando",
  "categoria": "comidas",
  "categoriaLabel": "Confiterías y casas de té",
  "direccion": "José Ingenieros 493",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "costumbres-argentinas-av-illia-1595",
  "nombre": "Costumbres Argentinas",
  "categoria": "comidas",
  "categoriaLabel": "Confiterías y casas de té",
  "direccion": "Av. Illia 1595",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "hans-lisandro-de-la-torre-77",
  "nombre": "Hans",
  "categoria": "comidas",
  "categoriaLabel": "Confiterías y casas de té",
  "direccion": "Lisandro de la Torre 77",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "il-itali-av-libertad-150",
  "nombre": "Il Itali",
  "categoria": "comidas",
  "categoriaLabel": "Confiterías y casas de té",
  "direccion": "Av. Libertad 150",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "la-modelo-av-carcano-2329",
  "nombre": "La Modelo",
  "categoria": "comidas",
  "categoriaLabel": "Confiterías y casas de té",
  "direccion": "Av. Cárcano 2329",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "la-tasca-bv-sarmiento-504-av-carcano-1557-9-de-julio-165",
  "nombre": "La Tasca",
  "categoria": "comidas",
  "categoriaLabel": "Confiterías y casas de té",
  "direccion": "BV. Sarmiento 504 / Av. Cárcano 1557 / 9 de Julio 165",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "margarita-casa-de-te-y-cafe-av-illia-2247",
  "nombre": "Margarita – Casa De Té Y Café",
  "categoria": "comidas",
  "categoriaLabel": "Confiterías y casas de té",
  "direccion": "Av. Illia 2247",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "milo-cafe-alberdi-esq-alvear",
  "nombre": "Milo Café",
  "categoria": "comidas",
  "categoriaLabel": "Confiterías y casas de té",
  "direccion": "Alberdi esq. Alvear",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "panificados-del-sol-alejandro-magno-267",
  "nombre": "Panificados Del Sol",
  "categoria": "comidas",
  "categoriaLabel": "Confiterías y casas de té",
  "direccion": "Alejandro Magno 267",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "racing-bar-gral-paz-y-alvear",
  "nombre": "Racing Bar",
  "categoria": "comidas",
  "categoriaLabel": "Confiterías y casas de té",
  "direccion": "Gral. Paz y Alvear",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "the-bike-place-av-san-martin-1320",
  "nombre": "The Bike Place",
  "categoria": "comidas",
  "categoriaLabel": "Confiterías y casas de té",
  "direccion": "Av. San Martín 1320",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "vitto-9-de-julio-10",
  "nombre": "Vitto",
  "categoria": "comidas",
  "categoriaLabel": "Confiterías y casas de té",
  "direccion": "9 de Julio 10",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "wollen-av-libertad-678",
  "nombre": "Wollen",
  "categoria": "comidas",
  "categoriaLabel": "Confiterías y casas de té",
  "direccion": "Av. Libertad 678",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "al-viejo-stilo-av-san-martin-505",
  "nombre": "Al Viejo Stilo",
  "categoria": "comidas",
  "categoriaLabel": "Rotiserías y Fiambrerías",
  "direccion": "Av. San Martín 505",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "angelitas-gob-roca-82",
  "nombre": "Angelitas",
  "categoria": "comidas",
  "categoriaLabel": "Rotiserías y Fiambrerías",
  "direccion": "Gob. Roca 82",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "capuleto-av-perito-moreno-751",
  "nombre": "Capuleto",
  "categoria": "comidas",
  "categoriaLabel": "Rotiserías y Fiambrerías",
  "direccion": "Av. Perito Moreno 751",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "chegusan-av-libertad-611",
  "nombre": "Chegusan",
  "categoria": "comidas",
  "categoriaLabel": "Rotiserías y Fiambrerías",
  "direccion": "Av. Libertad 611",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "chicken-pollo-frito-medrano-70",
  "nombre": "Chicken – Pollo Frito",
  "categoria": "comidas",
  "categoriaLabel": "Rotiserías y Fiambrerías",
  "direccion": "Medrano 70",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "cocina-casera-juan-b-justo-254",
  "nombre": "Cocina Casera",
  "categoria": "comidas",
  "categoriaLabel": "Rotiserías y Fiambrerías",
  "direccion": "Juan B. Justo 254",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "dona-amalia-9-de-julio-479",
  "nombre": "Doña Amalia",
  "categoria": "comidas",
  "categoriaLabel": "Rotiserías y Fiambrerías",
  "direccion": "9 de Julio 479",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "el-horno-de-jose-tucuman-30",
  "nombre": "El Horno De José",
  "categoria": "comidas",
  "categoriaLabel": "Rotiserías y Fiambrerías",
  "direccion": "Tucumán 30",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "el-verraco-juan-b-justo-106",
  "nombre": "El Verraco",
  "categoria": "comidas",
  "categoriaLabel": "Rotiserías y Fiambrerías",
  "direccion": "Juan B. Justo 106",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "gouda-tienda-de-sabores-av-san-martin-393",
  "nombre": "Gouda – Tienda De Sabores",
  "categoria": "comidas",
  "categoriaLabel": "Rotiserías y Fiambrerías",
  "direccion": "Av. San Martín 393",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "la-trattoria-de-la-villa-av-carcano-290",
  "nombre": "La Trattoria De La Villa",
  "categoria": "comidas",
  "categoriaLabel": "Rotiserías y Fiambrerías",
  "direccion": "Av. Cárcano 290",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "la-vaquita-av-carcano-1433",
  "nombre": "La Vaquita",
  "categoria": "comidas",
  "categoriaLabel": "Rotiserías y Fiambrerías",
  "direccion": "Av. Cárcano 1433",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "le-wet-bv-sarmiento-36",
  "nombre": "Le Wet",
  "categoria": "comidas",
  "categoriaLabel": "Rotiserías y Fiambrerías",
  "direccion": "BV. Sarmiento 36",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "los-abuelos-av-strada-34",
  "nombre": "Los Abuelos",
  "categoria": "comidas",
  "categoriaLabel": "Rotiserías y Fiambrerías",
  "direccion": "Av. Strada 34",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "luis-tosi-av-san-martin-1185",
  "nombre": "Luis Tosi",
  "categoria": "comidas",
  "categoriaLabel": "Rotiserías y Fiambrerías",
  "direccion": "Av. San Martín 1185",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "mc-ronan-av-san-martin-1255",
  "nombre": "Mc Ronan",
  "categoria": "comidas",
  "categoriaLabel": "Rotiserías y Fiambrerías",
  "direccion": "Av. San Martín 1255",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "mas-pollo-av-libertad-588",
  "nombre": "Más Pollo",
  "categoria": "comidas",
  "categoriaLabel": "Rotiserías y Fiambrerías",
  "direccion": "Av. Libertad 588",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "mister-pollo-av-uruguay-esq-pellegrini",
  "nombre": "Mister Pollo",
  "categoria": "comidas",
  "categoriaLabel": "Rotiserías y Fiambrerías",
  "direccion": "Av. Uruguay esq. Pellegrini",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "parada-20-av-uruguay-22",
  "nombre": "Parada 20",
  "categoria": "comidas",
  "categoriaLabel": "Rotiserías y Fiambrerías",
  "direccion": "Av. Uruguay 22",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "pollos-nono-av-carcano-esq-los-condores",
  "nombre": "Pollos Ñoño",
  "categoria": "comidas",
  "categoriaLabel": "Rotiserías y Fiambrerías",
  "direccion": "Av. Cárcano esq. Los Cóndores",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "pollo-original-av-carcano-280",
  "nombre": "Pollo Original",
  "categoria": "comidas",
  "categoriaLabel": "Rotiserías y Fiambrerías",
  "direccion": "Av. Cárcano 280",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "que-picardia-av-bach-537",
  "nombre": "Que Picardía",
  "categoria": "comidas",
  "categoriaLabel": "Rotiserías y Fiambrerías",
  "direccion": "Av. Bach 537",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "que-ricor-madrid-10",
  "nombre": "Que Ricor!",
  "categoria": "comidas",
  "categoriaLabel": "Rotiserías y Fiambrerías",
  "direccion": "Madrid 10",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "queseria-de-mi-gob-roca-93",
  "nombre": "Quesería De Mi",
  "categoria": "comidas",
  "categoriaLabel": "Rotiserías y Fiambrerías",
  "direccion": "Gob. Roca 93",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "zona-sur-av-ramon-j-carcano-3275",
  "nombre": "Zona Sur",
  "categoria": "comidas",
  "categoriaLabel": "Rotiserías y Fiambrerías",
  "direccion": "Av. Ramón J. Cárcano 3275",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "4-soles-curuzu-cuatia-190",
  "nombre": "4 Soles",
  "categoria": "restaurants",
  "categoriaLabel": "Comida vegetariana",
  "direccion": "Curuzú Cuatiá 190",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "ambrogio-restaurante-bv-sarmiento-1093",
  "nombre": "Ambrogio Restaurante",
  "categoria": "restaurants",
  "categoriaLabel": "Comida vegetariana",
  "direccion": "BV. Sarmiento 1093",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "bio-alimento-saludable-samadhi-av-san-martin-1712",
  "nombre": "Bio – Alimento Saludable Samadhi",
  "categoria": "restaurants",
  "categoriaLabel": "Comida vegetariana",
  "direccion": "Av. San Martín 1712",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "betos-av-libertad-254",
  "nombre": "Betos",
  "categoria": "restaurants",
  "categoriaLabel": "Comida vegetariana",
  "direccion": "Av. Libertad 254",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "it-italy-av-libertad-150",
  "nombre": "It Italy",
  "categoria": "restaurants",
  "categoriaLabel": "Comida vegetariana",
  "direccion": "Av. Libertad 150",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "maldito-tano-vcp-las-vervenas-134",
  "nombre": "Maldito Tano Vcp",
  "categoria": "restaurants",
  "categoriaLabel": "Comida vegetariana",
  "direccion": "Las Vervenas 134",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "natural-mystic-av-san-martin-1680",
  "nombre": "Natural Mystic",
  "categoria": "restaurants",
  "categoriaLabel": "Comida vegetariana",
  "direccion": "Av. San Martín 1680",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "picnic-casa-de-comida-yrigoyen-27",
  "nombre": "Picnic Casa De Comida",
  "categoria": "restaurants",
  "categoriaLabel": "Comida vegetariana",
  "direccion": "Yrigoyen 27",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "samadhi-av-san-martin-1712",
  "nombre": "Samadhi",
  "categoria": "restaurants",
  "categoriaLabel": "Comida vegetariana",
  "direccion": "Av. San Martín 1712",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "terra-firma-hotel-boutique-bv-sarmiento-248",
  "nombre": "Terra Firma – Hotel Boutique",
  "categoria": "restaurants",
  "categoriaLabel": "Comida vegetariana",
  "direccion": "BV. Sarmiento 248",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "becerra-cassaffousth-59",
  "nombre": "Becerra",
  "categoria": "supermercados",
  "categoriaLabel": "Despensas, almacenes y supermercados",
  "direccion": "Cassaffousth 59",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "buenos-dias-av-carcano-77",
  "nombre": "Buenos Días",
  "categoria": "supermercados",
  "categoriaLabel": "Despensas, almacenes y supermercados",
  "direccion": "Av. Cárcano 77",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "carrefour-express-av-san-martin-26",
  "nombre": "Carrefour Express",
  "categoria": "supermercados",
  "categoriaLabel": "Despensas, almacenes y supermercados",
  "direccion": "Av. San Martín 26",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "cordiez-av-san-martin-1906",
  "nombre": "Cordiez",
  "categoria": "supermercados",
  "categoriaLabel": "Despensas, almacenes y supermercados",
  "direccion": "Av. San Martín 1906",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "disco-av-san-martin-1173",
  "nombre": "Disco",
  "categoria": "supermercados",
  "categoriaLabel": "Despensas, almacenes y supermercados",
  "direccion": "Av. San Martín 1173",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "emir-av-san-martin-945",
  "nombre": "Emir",
  "categoria": "supermercados",
  "categoriaLabel": "Despensas, almacenes y supermercados",
  "direccion": "Av. San Martín 945",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "la-familia-supermercado-av-ramon-j-carcano-2237",
  "nombre": "La Familia – Supermercado",
  "categoria": "supermercados",
  "categoriaLabel": "Despensas, almacenes y supermercados",
  "direccion": "Av. Ramón J. Cárcano 2237",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "la-huerta-av-libertad-353",
  "nombre": "La Huerta",
  "categoria": "supermercados",
  "categoriaLabel": "Despensas, almacenes y supermercados",
  "direccion": "Av. Libertad 353",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "long-wang-jose-ingenieros-88",
  "nombre": "Long Wang",
  "categoria": "supermercados",
  "categoriaLabel": "Despensas, almacenes y supermercados",
  "direccion": "José Ingenieros 88",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "minimercado-yeye-av-san-martin-esq-republica-argentina",
  "nombre": "Minimercado Yeye",
  "categoria": "supermercados",
  "categoriaLabel": "Despensas, almacenes y supermercados",
  "direccion": "Av. San Martín esq. República Argentina",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "moreno-moreno-moreno-106",
  "nombre": "Moreno Moreno",
  "categoria": "supermercados",
  "categoriaLabel": "Despensas, almacenes y supermercados",
  "direccion": "Moreno 106",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "multimarket-av-san-martin-1501",
  "nombre": "Multimarket",
  "categoria": "supermercados",
  "categoriaLabel": "Despensas, almacenes y supermercados",
  "direccion": "Av. San Martín 1501",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "su-economia-mercado-av-ramon-j-carcano-esq-humbolt",
  "nombre": "Su Economía – Mercado",
  "categoria": "supermercados",
  "categoriaLabel": "Despensas, almacenes y supermercados",
  "direccion": "Av. Ramón J. Cárcano esq. Humbolt",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "super-precios-av-ramon-j-carcano-esq-torricelli",
  "nombre": "Super Precios",
  "categoria": "supermercados",
  "categoriaLabel": "Despensas, almacenes y supermercados",
  "direccion": "Av. Ramón J. Cárcano esq. Torricelli",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "toni-av-san-martin-1414",
  "nombre": "Toni",
  "categoria": "supermercados",
  "categoriaLabel": "Despensas, almacenes y supermercados",
  "direccion": "Av. San Martín 1414",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "trini-av-san-martin-1352",
  "nombre": "Trini",
  "categoria": "supermercados",
  "categoriaLabel": "Despensas, almacenes y supermercados",
  "direccion": "Av. San Martín 1352",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "dicheco-av-carcano-590",
  "nombre": "Dicheco",
  "categoria": "comidas",
  "categoriaLabel": "Fábricas de pastas",
  "direccion": "Av. Cárcano 590",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "don-juan-irigoyen-180",
  "nombre": "Don Juan",
  "categoria": "comidas",
  "categoriaLabel": "Fábricas de pastas",
  "direccion": "Irigoyen 180",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "la-pasta-de-carlos-juan-b-justo-100",
  "nombre": "La Pasta De Carlos",
  "categoria": "comidas",
  "categoriaLabel": "Fábricas de pastas",
  "direccion": "Juan B. Justo 100",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "la-pasta-de-charly-gdor-alcorta",
  "nombre": "La Pasta De Charly",
  "categoria": "comidas",
  "categoriaLabel": "Fábricas de pastas",
  "direccion": "Gdor. Alcorta",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "la-pasta-de-luigi-pellegrini-484",
  "nombre": "La Pasta De Luigi",
  "categoria": "comidas",
  "categoriaLabel": "Fábricas de pastas",
  "direccion": "Pellegrini 484",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "la-puntanita-avellaneda-729",
  "nombre": "La Puntanita",
  "categoria": "comidas",
  "categoriaLabel": "Fábricas de pastas",
  "direccion": "Avellaneda 729",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "la-quinta-bv-sarmiento-311",
  "nombre": "La Quinta",
  "categoria": "comidas",
  "categoriaLabel": "Fábricas de pastas",
  "direccion": "Bv. Sarmiento 311",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "la-yema-de-oro-av-gral-paz-185",
  "nombre": "La Yema De Oro",
  "categoria": "comidas",
  "categoriaLabel": "Fábricas de pastas",
  "direccion": "Av. Gral. Paz 185",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "luma-vivaldi-481487",
  "nombre": "Luma",
  "categoria": "comidas",
  "categoriaLabel": "Fábricas de pastas",
  "direccion": "Vivaldi 481–487",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "santa-margarita-caseros-50",
  "nombre": "Santa Margarita",
  "categoria": "comidas",
  "categoriaLabel": "Fábricas de pastas",
  "direccion": "Caseros 50",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "santa-yema-9-de-julio-329",
  "nombre": "Santa Yema",
  "categoria": "comidas",
  "categoriaLabel": "Fábricas de pastas",
  "direccion": "9 de Julio 329",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "victoria-gdor-alcorta-553",
  "nombre": "Victoria",
  "categoria": "comidas",
  "categoriaLabel": "Fábricas de pastas",
  "direccion": "Gdor. Alcorta 553",
  "fuente": "https://villacarlospaz.tur.ar/donde-comer/"
 },
 {
  "id": "punto-full-vcp-san-martin-377",
  "nombre": "Punto Full VCP",
  "categoria": "kioscos",
  "categoriaLabel": "Kiosco",
  "direccion": "San Martín 377",
  "fuente": "https://pickandgo.com.ar/ficha/punto-full-vcp-villa-carlos-paz/"
 },
 {
  "id": "kiosco-rocklets-9-de-julio-123",
  "nombre": "Kiosco Rocklets",
  "categoria": "kioscos",
  "categoriaLabel": "Kiosco",
  "direccion": "9 de Julio 123",
  "fuente": "https://infoclasificados.com.ar/ficha/kiosco-rocklets-villa-carlos-paz/"
 },
 {
  "id": "kiosco-nito-carcano-573",
  "nombre": "Kiosco Nito",
  "categoria": "kioscos",
  "categoriaLabel": "Kiosco",
  "direccion": "Cárcano 573",
  "fuente": "https://infoclasificados.com.ar/ficha/kiosco-nito-villa-carlos-paz/"
 },
 {
  "id": "weiss-wo-nivel-0-local-1-4",
  "nombre": "Weiss",
  "categoria": "restaurants",
  "categoriaLabel": "Gastronomía",
  "direccion": "WO · nivel 0 · local 1-4",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 0,
  "unit": "1-4",
  "point": [
   90,
   1329
  ]
 },
 {
  "id": "rossetti-deportes-wo-nivel-0-local-5",
  "nombre": "Rossetti Deportes",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 0 · local 5",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 0,
  "unit": "5",
  "point": [
   220,
   1315
  ]
 },
 {
  "id": "stock-in-lavanda-wo-nivel-0-local-6",
  "nombre": "Stock In – Lavanda",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 0 · local 6",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 0,
  "unit": "6",
  "point": [
   266,
   1304
  ]
 },
 {
  "id": "tostado-cafe-club-wo-nivel-0-local-7",
  "nombre": "Tostado Café Club",
  "categoria": "comidas",
  "categoriaLabel": "Café y dulces",
  "direccion": "WO · nivel 0 · local 7",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 0,
  "unit": "7",
  "point": [
   303,
   1296
  ]
 },
 {
  "id": "tecno-compro-wo-nivel-0-local-8-9",
  "nombre": "Tecno Compro",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 0 · local 8-9",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 0,
  "unit": "8-9",
  "point": [
   341,
   1287
  ]
 },
 {
  "id": "zona-wo-nivel-0-local-10",
  "nombre": "Zona",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 0 · local 10",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 0,
  "unit": "10",
  "point": [
   435,
   1309
  ]
 },
 {
  "id": "asia-wo-nivel-0-local-11",
  "nombre": "Asia",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 0 · local 11",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 0,
  "unit": "11",
  "point": [
   457,
   1325
  ]
 },
 {
  "id": "aricio-cueros-wo-nivel-0-local-12",
  "nombre": "Aricio Cueros",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 0 · local 12",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 0,
  "unit": "12",
  "point": [
   475,
   1339
  ]
 },
 {
  "id": "pet-boutique-wo-nivel-0-local-13",
  "nombre": "Pet Boutique",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 0 · local 13",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 0,
  "unit": "13",
  "point": [
   568,
   1338
  ]
 },
 {
  "id": "grupo-fonte-wo-nivel-0-local-14",
  "nombre": "Grupo Fonte",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 0 · local 14",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 0,
  "unit": "14",
  "point": [
   637,
   1294
  ]
 },
 {
  "id": "small-sarkany-wo-nivel-0-local-15",
  "nombre": "Small (Sarkany)",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 0 · local 15",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 0,
  "unit": "15",
  "point": [
   603,
   1282
  ]
 },
 {
  "id": "small-rapsodia-wo-nivel-0-local-16",
  "nombre": "Small (Rapsodia)",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 0 · local 16",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 0,
  "unit": "16",
  "point": [
   573,
   1269
  ]
 },
 {
  "id": "small-kosiuko-maria-cher-wo-nivel-0-local-17",
  "nombre": "Small (Kosiuko / María Cher)",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 0 · local 17",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 0,
  "unit": "17",
  "point": [
   547,
   1254
  ]
 },
 {
  "id": "el-rincon-cultural-wo-nivel-0-local-18",
  "nombre": "El Rincón Cultural",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 0 · local 18",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 0,
  "unit": "18",
  "point": [
   523,
   1237
  ]
 },
 {
  "id": "strass-joyas-wo-nivel-0-local-21",
  "nombre": "Strass Joyas",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 0 · local 21",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 0,
  "unit": "21",
  "point": [
   445,
   1187
  ]
 },
 {
  "id": "calma-nenas-wo-nivel-0-local-22",
  "nombre": "Calma Nenas",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 0 · local 22",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 0,
  "unit": "22",
  "point": [
   421,
   1171
  ]
 },
 {
  "id": "rocka-bruja-wo-nivel-0-local-23-25",
  "nombre": "Rocka Bruja",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 0 · local 23-25",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 0,
  "unit": "23-25",
  "point": [
   395,
   1156
  ]
 },
 {
  "id": "marfil-wo-nivel-0-local-26",
  "nombre": "Marfil",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 0 · local 26",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 0,
  "unit": "26",
  "point": [
   298,
   1174
  ]
 },
 {
  "id": "be-fruit-wo-nivel-0-local-27",
  "nombre": "Be Fruit",
  "categoria": "comidas",
  "categoriaLabel": "Café y dulces",
  "direccion": "WO · nivel 0 · local 27",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 0,
  "unit": "27",
  "point": [
   268,
   1189
  ]
 },
 {
  "id": "le-wet-wo-nivel-0-local-28",
  "nombre": "Le Wet",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 0 · local 28",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 0,
  "unit": "28",
  "point": [
   239,
   1202
  ]
 },
 {
  "id": "heladeria-mayo-wo-nivel-0-local-29-30",
  "nombre": "Heladería Mayo",
  "categoria": "comidas",
  "categoriaLabel": "Café y dulces",
  "direccion": "WO · nivel 0 · local 29-30",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 0,
  "unit": "29-30",
  "point": [
   207,
   1218
  ]
 },
 {
  "id": "maja-morena-wo-nivel-1-local-1",
  "nombre": "Maja Morena",
  "categoria": "comida-rapida",
  "categoriaLabel": "Patio de comidas",
  "direccion": "WO · nivel 1 · local 1",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "1",
  "point": [
   355,
   941
  ]
 },
 {
  "id": "hoppiness-wo-nivel-1-local-2",
  "nombre": "Hoppiness",
  "categoria": "comida-rapida",
  "categoriaLabel": "Patio de comidas",
  "direccion": "WO · nivel 1 · local 2",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "2",
  "point": [
   326,
   956
  ]
 },
 {
  "id": "panino-wo-nivel-1-local-3",
  "nombre": "Panino",
  "categoria": "comida-rapida",
  "categoriaLabel": "Patio de comidas",
  "direccion": "WO · nivel 1 · local 3",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "3",
  "point": [
   299,
   972
  ]
 },
 {
  "id": "pizzeria-popular-wo-nivel-1-local-4",
  "nombre": "Pizzería Popular",
  "categoria": "comida-rapida",
  "categoriaLabel": "Patio de comidas",
  "direccion": "WO · nivel 1 · local 4",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "4",
  "point": [
   270,
   986
  ]
 },
 {
  "id": "tazon-pastas-y-wok-wo-nivel-1-local-5",
  "nombre": "Tazón Pastas y Wok",
  "categoria": "comida-rapida",
  "categoriaLabel": "Patio de comidas",
  "direccion": "WO · nivel 1 · local 5",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "5",
  "point": [
   241,
   1001
  ]
 },
 {
  "id": "chicken-mix-wo-nivel-1-local-6",
  "nombre": "Chicken Mix",
  "categoria": "comida-rapida",
  "categoriaLabel": "Patio de comidas",
  "direccion": "WO · nivel 1 · local 6",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "6",
  "point": [
   214,
   1016
  ]
 },
 {
  "id": "fuzion-wo-nivel-1-local-7",
  "nombre": "Fuzion",
  "categoria": "comida-rapida",
  "categoriaLabel": "Patio de comidas",
  "direccion": "WO · nivel 1 · local 7",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "7",
  "point": [
   178,
   1033
  ]
 },
 {
  "id": "tostado-cafe-club-wo-nivel-1-local-8",
  "nombre": "Tostado Café Club",
  "categoria": "comida-rapida",
  "categoriaLabel": "Patio de comidas",
  "direccion": "WO · nivel 1 · local 8",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "8",
  "point": [
   134,
   1000
  ]
 },
 {
  "id": "bullanga-milanga-wo-nivel-1-local-9-10",
  "nombre": "Bullanga Milanga",
  "categoria": "comida-rapida",
  "categoriaLabel": "Patio de comidas",
  "direccion": "WO · nivel 1 · local 9-10",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "9-10",
  "point": [
   112,
   982
  ]
 },
 {
  "id": "heladeria-new-york-wo-nivel-1-local-31",
  "nombre": "Heladería New York",
  "categoria": "comidas",
  "categoriaLabel": "Café y dulces",
  "direccion": "WO · nivel 1 · local 31",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "31",
  "point": [
   192,
   848
  ]
 },
 {
  "id": "la-meleria-wo-nivel-1-local-32",
  "nombre": "La Melería",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 1 · local 32",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "32",
  "point": [
   220,
   835
  ]
 },
 {
  "id": "byron-bay-wo-nivel-1-local-33",
  "nombre": "Byron Bay",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 1 · local 33",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "33",
  "point": [
   248,
   821
  ]
 },
 {
  "id": "kala-wo-nivel-1-local-34-35",
  "nombre": "Kalá",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 1 · local 34-35",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "34-35",
  "point": [
   278,
   806
  ]
 },
 {
  "id": "kevingston-wo-nivel-1-local-37-38",
  "nombre": "Kevingston",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 1 · local 37-38",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "37-38",
  "point": [
   391,
   800
  ]
 },
 {
  "id": "endavant-wo-nivel-1-local-39",
  "nombre": "Endavant",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 1 · local 39",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "39",
  "point": [
   443,
   831
  ]
 },
 {
  "id": "kronos-wo-nivel-1-local-40-41",
  "nombre": "Kronos",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 1 · local 40-41",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "40-41",
  "point": [
   467,
   848
  ]
 },
 {
  "id": "tierra-bien-argentina-wo-nivel-1-local-42",
  "nombre": "Tierra Bien Argentina",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 1 · local 42",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "42",
  "point": [
   521,
   880
  ]
 },
 {
  "id": "angie-wo-nivel-1-local-43",
  "nombre": "Angie",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 1 · local 43",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "43",
  "point": [
   545,
   897
  ]
 },
 {
  "id": "cell-fox-wo-nivel-1-local-44",
  "nombre": "Cell Fox",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 1 · local 44",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "44",
  "point": [
   569,
   913
  ]
 },
 {
  "id": "tienda-genes-wo-nivel-1-local-45-46",
  "nombre": "Tienda Genes",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 1 · local 45-46",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "45-46",
  "point": [
   604,
   929
  ]
 },
 {
  "id": "optica-lazzarini-wo-nivel-1-local-47-49",
  "nombre": "Óptica Lazzarini",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 1 · local 47-49",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "47-49",
  "point": [
   664,
   959
  ]
 },
 {
  "id": "marea-wo-nivel-1-local-50-51",
  "nombre": "Marea",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 1 · local 50-51",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "50-51",
  "point": [
   730,
   1004
  ]
 },
 {
  "id": "vaqueria-wo-nivel-1-local-52",
  "nombre": "Vaquería",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 1 · local 52",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "52",
  "point": [
   796,
   1043
  ]
 },
 {
  "id": "henzy-wo-nivel-1-local-53",
  "nombre": "Henzy",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 1 · local 53",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "53",
  "point": [
   721,
   1079
  ]
 },
 {
  "id": "rossetti-adventure-wo-nivel-1-local-54",
  "nombre": "Rossetti Adventure",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 1 · local 54",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "54",
  "point": [
   686,
   1054
  ]
 },
 {
  "id": "perfumeria-el-balcon-wo-nivel-1-local-55-56",
  "nombre": "Perfumería El Balcón",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 1 · local 55-56",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "55-56",
  "point": [
   661,
   1038
  ]
 },
 {
  "id": "tejano-wo-nivel-1-local-57-58",
  "nombre": "Tejano",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 1 · local 57-58",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "57-58",
  "point": [
   613,
   1003
  ]
 },
 {
  "id": "le-brillet-wo-nivel-1-local-59",
  "nombre": "Le Brillet",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 1 · local 59",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "59",
  "point": [
   486,
   982
  ]
 },
 {
  "id": "tierra-de-chicos-wo-nivel-1-local-60",
  "nombre": "Tierra de Chicos",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 1 · local 60",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "60",
  "point": [
   455,
   968
  ]
 },
 {
  "id": "eyelit-wo-nivel-1-local-61",
  "nombre": "Eyelit",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 1 · local 61",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "61",
  "point": [
   437,
   952
  ]
 },
 {
  "id": "optica-agusti-wo-nivel-1-local-62",
  "nombre": "Óptica Agusti",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 1 · local 62",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 1,
  "unit": "62",
  "point": [
   398,
   936
  ]
 },
 {
  "id": "la-quinta-wo-nivel-2-local-11",
  "nombre": "La Quinta",
  "categoria": "comidas",
  "categoriaLabel": "Café y dulces",
  "direccion": "WO · nivel 2 · local 11",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 2,
  "unit": "11",
  "point": [
   160,
   534
  ]
 },
 {
  "id": "moda-shop-wo-nivel-2-local-64",
  "nombre": "Moda Shop",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 2 · local 64",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 2,
  "unit": "64",
  "point": [
   217,
   476
  ]
 },
 {
  "id": "osbeck-wo-nivel-2-local-65",
  "nombre": "Osbeck",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 2 · local 65",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 2,
  "unit": "65",
  "point": [
   246,
   462
  ]
 },
 {
  "id": "buryak-wo-nivel-2-local-66-67",
  "nombre": "Buryak",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 2 · local 66-67",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 2,
  "unit": "66-67",
  "point": [
   274,
   448
  ]
 },
 {
  "id": "petra-art-wo-nivel-2-local-68",
  "nombre": "Petra Art",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 2 · local 68",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 2,
  "unit": "68",
  "point": [
   374,
   425
  ]
 },
 {
  "id": "aruma-wo-nivel-2-local-69",
  "nombre": "Aruma",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 2 · local 69",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 2,
  "unit": "69",
  "point": [
   398,
   439
  ]
 },
 {
  "id": "damelo-siempre-wo-nivel-2-local-70-71",
  "nombre": "Dámelo Siempre",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 2 · local 70-71",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 2,
  "unit": "70-71",
  "point": [
   425,
   456
  ]
 },
 {
  "id": "griffin-wo-nivel-2-local-72",
  "nombre": "Griffin",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 2 · local 72",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 2,
  "unit": "72",
  "point": [
   475,
   489
  ]
 },
 {
  "id": "fisura-wo-nivel-2-local-73",
  "nombre": "Fisura",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 2 · local 73",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 2,
  "unit": "73",
  "point": [
   501,
   505
  ]
 },
 {
  "id": "arka-wo-nivel-2-local-74-75",
  "nombre": "Arka",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 2 · local 74-75",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 2,
  "unit": "74-75",
  "point": [
   526,
   522
  ]
 },
 {
  "id": "jugueteria-el-circo-wo-nivel-2-local-76",
  "nombre": "Juguetería El Circo",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 2 · local 76",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 2,
  "unit": "76",
  "point": [
   551,
   539
  ]
 },
 {
  "id": "composite-wo-nivel-2-local-77",
  "nombre": "Composite",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 2 · local 77",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 2,
  "unit": "77",
  "point": [
   626,
   576
  ]
 },
 {
  "id": "productos-anime-wo-nivel-2-local-78",
  "nombre": "Productos Anime",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 2 · local 78",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 2,
  "unit": "78",
  "point": [
   663,
   601
  ]
 },
 {
  "id": "locos-bajitos-wo-nivel-2-local-79",
  "nombre": "Locos Bajitos",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 2 · local 79",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 2,
  "unit": "79",
  "point": [
   688,
   616
  ]
 },
 {
  "id": "mandarina-wo-nivel-2-local-80",
  "nombre": "Mandarina",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 2 · local 80",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 2,
  "unit": "80",
  "point": [
   712,
   634
  ]
 },
 {
  "id": "moda-shop-beauty-wo-nivel-2-local-81",
  "nombre": "Moda Shop Beauty",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 2 · local 81",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 2,
  "unit": "81",
  "point": [
   735,
   650
  ]
 },
 {
  "id": "cheeky-wo-nivel-2-local-83",
  "nombre": "Cheeky",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 2 · local 83",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 2,
  "unit": "83",
  "point": [
   791,
   690
  ]
 },
 {
  "id": "diuff-wo-nivel-2-local-84",
  "nombre": "Diuff",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 2 · local 84",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 2,
  "unit": "84",
  "point": [
   722,
   723
  ]
 },
 {
  "id": "lexico-wo-nivel-2-local-87",
  "nombre": "Léxico",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 2 · local 87",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 2,
  "unit": "87",
  "point": [
   638,
   662
  ]
 },
 {
  "id": "bruera-wo-nivel-2-local-88-89",
  "nombre": "Bruera",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 2 · local 88-89",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 2,
  "unit": "88-89",
  "point": [
   611,
   645
  ]
 },
 {
  "id": "invicta-wo-nivel-2-local-90",
  "nombre": "Invicta",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 2 · local 90",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 2,
  "unit": "90",
  "point": [
   482,
   628
  ]
 },
 {
  "id": "bertoldi-wo-nivel-2-local-91-92",
  "nombre": "Bertoldi",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 2 · local 91-92",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 2,
  "unit": "91-92",
  "point": [
   456,
   613
  ]
 },
 {
  "id": "antique-wo-nivel-2-local-93",
  "nombre": "Antique",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 2 · local 93",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 2,
  "unit": "93",
  "point": [
   400,
   580
  ]
 },
 {
  "id": "sass-destino-diversion-wo-nivel-2-local-94",
  "nombre": "SASS – Destino Diversión",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 2 · local 94",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 2,
  "unit": "94",
  "point": [
   225,
   673
  ]
 },
 {
  "id": "negroni-wo-nivel-3-local-12",
  "nombre": "Negroni",
  "categoria": "restaurants",
  "categoriaLabel": "Gastronomía",
  "direccion": "WO · nivel 3 · local 12",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 3,
  "unit": "12",
  "point": [
   161,
   181
  ]
 },
 {
  "id": "reggina-lenceria-wo-nivel-3-local-98",
  "nombre": "Reggina Lencería",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 3 · local 98",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 3,
  "unit": "98",
  "point": [
   218,
   120
  ]
 },
 {
  "id": "samates-wo-nivel-3-local-99",
  "nombre": "Samates",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 3 · local 99",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 3,
  "unit": "99",
  "point": [
   247,
   106
  ]
 },
 {
  "id": "tuyen-blanqueria-wo-nivel-3-local-100",
  "nombre": "Tuyen Blanquería",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 3 · local 100",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 3,
  "unit": "100",
  "point": [
   275,
   92
  ]
 },
 {
  "id": "viva-china-wo-nivel-3-local-101",
  "nombre": "Viva China",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 3 · local 101",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 3,
  "unit": "101",
  "point": [
   303,
   82
  ]
 },
 {
  "id": "temple-wo-nivel-3-local-102",
  "nombre": "Temple",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 3 · local 102",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 3,
  "unit": "102",
  "point": [
   372,
   70
  ]
 },
 {
  "id": "leblon-wo-nivel-3-local-103",
  "nombre": "Leblon",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 3 · local 103",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 3,
  "unit": "103",
  "point": [
   397,
   84
  ]
 },
 {
  "id": "concept-barber-wo-nivel-3-local-104",
  "nombre": "Concept Barber",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 3 · local 104",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 3,
  "unit": "104",
  "point": [
   426,
   100
  ]
 },
 {
  "id": "power-life-wo-nivel-3-local-108",
  "nombre": "Power Life",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 3 · local 108",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 3,
  "unit": "108",
  "point": [
   526,
   166
  ]
 },
 {
  "id": "voletons-wo-nivel-3-local-110",
  "nombre": "Voletons",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 3 · local 110",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 3,
  "unit": "110",
  "point": [
   574,
   199
  ]
 },
 {
  "id": "rio-skate-house-wo-nivel-3-local-112",
  "nombre": "Río Skate House",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 3 · local 112",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 3,
  "unit": "112",
  "point": [
   481,
   271
  ]
 },
 {
  "id": "world-unlimited-wu-wo-nivel-3-local-113",
  "nombre": "World Unlimited – WU",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 3 · local 113",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 3,
  "unit": "113",
  "point": [
   455,
   257
  ]
 },
 {
  "id": "guillermina-clothes-wo-nivel-3-local-114",
  "nombre": "Guillermina Clothes",
  "categoria": "locales-wo",
  "categoriaLabel": "Local del WO",
  "direccion": "WO · nivel 3 · local 114",
  "fuente": "https://wocarlospaz.com/wp-content/uploads/2026/09/movil2026sep2.svg",
  "floor": 3,
  "unit": "114",
  "point": [
   435,
   241
  ]
 }
];
function normalizar(value) {return value.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();}
for (const place of lugaresVCP) place.id = normalizar(place.nombre).replace(/[^a-z0-9]+/g,"-").replace(/-$/,"");
for (const place of extras) {
    place.mapsDirUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent((place.point ? "Shopping WO" : place.nombre+" "+place.direccion) + " Villa Carlos Paz Córdoba");
    lugaresVCP.push(place);
}

for (const place of lugaresVCP) {
    const photo = place.point
        ? fotosWO[place.id.split("-wo-nivel-")[0]]
        : Object.entries(fotosCiudad).find(([name]) => place.id === name || place.id.startsWith(name + "-"))?.[1];
    if (photo && !place.imagen) {
        [place.imagen, place.fotoFuente] = photo;
        place.fotoOficialWO = Boolean(place.point);
    }
}
