import { Apartment } from './types';

export const INITIAL_APARTMENTS: Apartment[] = [
  {
    id: 'apt-1',
    name: 'APARTAMENTO EDIFICIO H2 CARTAGENA. UNA HABITACION',
    description: 'Espectacular y moderno apartamento de un dormitorio en el prestigioso Edificio H2, situado en el exclusivo sector de Bocagrande. Este refugio ofrece una inigualable vista panorámica de la bahía y el dinámico skyline de Cartagena de Indias. Decorado bajo la curaduría exclusiva de H&2 Real Estate, resalta por su elegante mobiliario contemporáneo, carpintería impecable y luz natural caribeña. Totalmente equipado con cama de tamaño King de alta gama, cómodo sofá cama en la sala, cocina de chef totalmente equipada, balcón privado y zona de lavandería independiente. Disfruta de las completas áreas sociales del edificio, incluyendo acceso directo a la playa, piscina de borde infinito, jacuzzi, baño turco, zona BBQ, gimnasio y estacionamiento gratuito en las instalaciones.',
    zone: 'Bocagrande',
    pricePerNight: 450000,
    rating: 4.96,
    maxGuests: 4,
    bedrooms: 1,
    bathrooms: 1,
    cleaningFee: 160000,
    registrationFee: 30000,
    checkInTime: '3:00 PM',
    checkOutTime: '11:00 AM',
    houseRules: [
      'CHECK IN: 3PM',
      'CHECK OUT: 11AM',
      'No se permiten visitas durante la estadía.',
      'El ruido está permitido desde las 9am - 10pm.',
      'No se permite fumar dentro de la unidad.'
    ],
    amenities: [
      'Acceso a la playa',
      'Cocina equipada',
      'Wifi gratis',
      'Zona de trabajo',
      'Estacionamiento gratuito',
      'Piscina',
      'Jacuzzi',
      'Baño turco',
      'Zona BBQ',
      'Se permiten mascotas',
      'TV',
      'Cámaras de seguridad exteriores',
      'Lavadora secadora',
      'Aire acondicionado',
      'Detector de humo',
      'Cama tamaño King',
      'Baño completo',
      'Secador de cabello',
      'Sofá cama',
      'Balcón privado'
    ],
    mainImage: '/src/assets/images/h2_cartagena_hero_1784309703294.jpg',
    gallery: [
      '/src/assets/images/h2_cartagena_hero_1784309703294.jpg',
      '/src/assets/images/h2_cartagena_living_real_1784311115614.jpg',
      '/src/assets/images/h2_cartagena_bedroom_1784309716192.jpg',
      '/src/assets/images/h2_cartagena_terrace_1784309736106.jpg'
    ],
    coordinates: { lat: 10.4135, lng: -75.5532 },
    unavailableDates: ['2026-07-20', '2026-07-21', '2026-07-22'],
    reviews: [
      {
        id: 'rev-1-1',
        userName: 'Elena Rostova',
        rating: 5,
        date: '2026-06-12',
        comment: 'Una joya absoluta en el H2. El diseño minimalista moderno con sutiles toques de Cartagena es perfecto. Despertar con la vista a la bahía de Bocagrande fue espectacular.'
      },
      {
        id: 'rev-1-2',
        userName: 'Mateo Gómez',
        rating: 4.9,
        date: '2026-07-02',
        comment: 'La combinación de blanco y madera crea una paz increíble. Excelente ubicación en Bocagrande con acceso directo al centro comercial.'
      }
    ]
  },
  {
    id: 'apt-2',
    name: 'Casa Arena - Ático Colonial Minimalista',
    description: 'Ubicado en el corazón del Centro Histórico, este espectacular ático de alta gama fusiona el carácter colonial de Cartagena con la pureza del diseño moderno contemporáneo. Con techos de madera expuesta de roble claro, paredes de yeso blanco inmaculado y luz natural del Caribe inundando cada rincón. Cuenta con cocina de diseño, sala de estar integrada con textiles de lino natural y terraza privada con tina de hidromasaje bajo las pérgolas de madera.',
    zone: 'Centro Histórico',
    pricePerNight: 1280000,
    rating: 4.92,
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: 2,
    cleaningFee: 150000,
    registrationFee: 30000,
    checkInTime: '3:00 PM',
    checkOutTime: '11:00 AM',
    houseRules: [
      'CHECK IN: 3PM',
      'CHECK OUT: 11AM',
      'No se permite fumar dentro de la unidad.',
      'Cuidar los textiles de lino y acabados de madera.'
    ],
    amenities: ['Jacuzzi Privado', 'Vistas a la Ciudad', 'Aire Acondicionado', 'Wifi de Alta Velocidad', 'Cocina de Chef', 'Conserje 24/7', 'Cafetera Espresso'],
    mainImage: '/src/assets/images/hero_apartment_1784241814906.jpg',
    gallery: [
      '/src/assets/images/hero_apartment_1784241814906.jpg',
      '/src/assets/images/apartment_bedroom_1784241829783.jpg',
      '/src/assets/images/apartment_terrace_1784241841225.jpg',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80'
    ],
    coordinates: { lat: 10.4229, lng: -75.5480 },
    unavailableDates: ['2026-07-28', '2026-07-29'],
    reviews: [
      {
        id: 'rev-2-1',
        userName: 'Julio Meléndez',
        rating: 5,
        date: '2026-06-18',
        comment: 'El mejor ático del Centro Histórico. Sencillamente impecable y muy pacífico.'
      }
    ]
  },
  {
    id: 'apt-3',
    name: 'Castillogrande Oceanfront Residence',
    description: 'Suntuoso apartamento frente a la bahía en la exclusiva zona de Castillogrande. Diseñado con un concepto arquitectónico limpio donde predominan las texturas de madera de teca clara y el mármol travertino blanco pulido. Dispone de un espacioso balcón con deck de madera de teca que se funde con el horizonte del mar, mobiliario danés minimalista y amplios ventanales termoacústicos.',
    zone: 'Castillogrande',
    pricePerNight: 1920000,
    rating: 4.97,
    maxGuests: 6,
    bedrooms: 3,
    bathrooms: 3.5,
    cleaningFee: 180000,
    registrationFee: 30000,
    checkInTime: '3:00 PM',
    checkOutTime: '11:00 AM',
    houseRules: [
      'CHECK IN: 3PM',
      'CHECK OUT: 11AM',
      'Se prohíben fiestas masivas o eventos sin autorización.'
    ],
    amenities: ['Piscina Infinity', 'Acceso Directo a Playa', 'Sistema de Sonido Premium', 'Cocina de Concepto Abierto', 'Estacionamiento Privado', 'Seguridad 24h', 'Linos de Hilo de Bamboo'],
    mainImage: '/src/assets/images/apartment_terrace_1784241841225.jpg',
    gallery: [
      '/src/assets/images/apartment_terrace_1784241841225.jpg',
      '/src/assets/images/hero_apartment_1784241814906.jpg',
      '/src/assets/images/apartment_bedroom_1784241829783.jpg',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
    ],
    coordinates: { lat: 10.3950, lng: -75.5580 },
    unavailableDates: ['2026-07-18', '2026-07-19'],
    reviews: [
      {
        id: 'rev-3-1',
        userName: 'Sofia Larsson',
        rating: 5,
        date: '2026-05-30',
        comment: 'Una experiencia maravillosa frente al mar de Cartagena. El nivel de detalle en la carpintería de madera y los linos de alta calidad es sobresaliente. ¡La terraza frente al mar es de ensueño!'
      }
    ]
  },
  {
    id: 'apt-4',
    name: 'Refugio de Madera y Lino',
    description: 'Este santuario de paz en el bohemio y colorido barrio de Getsemaní es el epítome del lujo contemporáneo en el trópico. Cada elemento, desde los muebles de diseño de vanguardia hechos a mano por ebanistas locales hasta las paredes de estuco blanco lavado, ha sido seleccionado por H2 Real Estate para evocar serenidad absoluta. Dispone de una encantadora terraza con hamacas de lino orgánico.',
    zone: 'Getsemaní',
    pricePerNight: 840000,
    rating: 4.85,
    maxGuests: 2,
    bedrooms: 1,
    bathrooms: 1,
    cleaningFee: 100000,
    registrationFee: 30000,
    checkInTime: '3:00 PM',
    checkOutTime: '11:00 AM',
    houseRules: [
      'CHECK IN: 3PM',
      'CHECK OUT: 11AM',
      'Disfrutar en silencio de la terraza bohemia.'
    ],
    amenities: ['Balcón Privado', 'Hamacas de Lujo', 'Aire Acondicionado', 'Smart TV', 'Estación de Café Orgánico', 'Decoración de Autor', 'Lavadora/Secadora'],
    mainImage: '/src/assets/images/apartment_bedroom_1784241829783.jpg',
    gallery: [
      '/src/assets/images/apartment_bedroom_1784241829783.jpg',
      '/src/assets/images/hero_apartment_1784241814906.jpg',
      '/src/assets/images/apartment_terrace_1784241841225.jpg',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80'
    ],
    coordinates: { lat: 10.4190, lng: -75.5440 },
    unavailableDates: ['2026-07-25', '2026-07-26'],
    reviews: [
      {
        id: 'rev-4-1',
        userName: 'Julio Cortázar',
        rating: 4.7,
        date: '2026-06-20',
        comment: 'Un diseño sobrio pero acogedor. Ideal para parejas. Estar en Getsemaní y volver a este refugio de paz silencioso y fresco es la mejor parte de Cartagena.'
      }
    ]
  },
  {
    id: 'apt-5',
    name: 'H2 Condominio Bocagrande - Executive Studio (Apt 1804)',
    description: 'Moderno estudio ejecutivo en el exclusivo H2 Condominio de Bocagrande. Una propuesta ultra-minimalista ideal para nómadas digitales o parejas, diseñada con acabados en madera de fresno americano y paredes blancas de estuco. Ventanales de piso a techo que ofrecen vistas despejadas a la Bahía de Cartagena y la base naval. Cuenta con área de trabajo ergonómica, domótica integrada y todas las amenidades premium del condominio.',
    zone: 'Bocagrande',
    pricePerNight: 760000,
    rating: 4.89,
    maxGuests: 2,
    bedrooms: 1,
    bathrooms: 1.5,
    cleaningFee: 120000,
    registrationFee: 30000,
    checkInTime: '3:00 PM',
    checkOutTime: '11:00 AM',
    houseRules: [
      'CHECK IN: 3PM',
      'CHECK OUT: 11AM',
      'Cerrar con llave inteligente al salir.'
    ],
    amenities: ['Piscina del Edificio', 'Gimnasio', 'Vistas de la Bahía', 'Cocina Totalmente Equipada', 'Cerradura Inteligente', 'Área de Trabajo Ergonómica', 'Wifi de Fibra Óptica'],
    mainImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      '/src/assets/images/apartment_bedroom_1784241829783.jpg',
      '/src/assets/images/hero_apartment_1784241814906.jpg',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80'
    ],
    coordinates: { lat: 10.4132, lng: -75.5539 },
    unavailableDates: [],
    reviews: [
      {
        id: 'rev-5-1',
        userName: 'Carla Fuentes',
        rating: 5,
        date: '2026-07-01',
        comment: 'La iluminación natural de este estudio en H2 Condominio es sencillamente espectacular. Las vistas de la bahía y el confort del diseño minimalista de madera son excepcionales.'
      }
    ]
  },
  {
    id: 'apt-6',
    name: 'Ático Bahía - Elegancia Contemporánea',
    description: 'Ubicado en la zona más residencial y pacífica de Castillogrande, este ático de lujo combina la tranquilidad de la bahía con la maestría de la carpintería contemporánea. Las amplias puertas corredizas de roble se abren hacia un espacioso balcón con deck de madera. Las paredes blancas enmarcan una selecta colección de obras de arte local de Cartagena y mobiliario icónico danés.',
    zone: 'Castillogrande',
    pricePerNight: 1560000,
    rating: 4.95,
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: 2,
    cleaningFee: 160000,
    registrationFee: 30000,
    checkInTime: '3:00 PM',
    checkOutTime: '11:00 AM',
    houseRules: [
      'CHECK IN: 3PM',
      'CHECK OUT: 11AM',
      'Cuidado estricto del deck exterior y el jacuzzi.'
    ],
    amenities: ['Jacuzzi en Deck', 'Vistas de 360 Grados', 'Aire Acondicionado Central', 'Cocina de Mármol y Madera', 'Sistema de Automatización', 'Ascensor Privado', 'Seguridad Armada'],
    mainImage: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80',
      '/src/assets/images/apartment_terrace_1784241841225.jpg',
      '/src/assets/images/apartment_bedroom_1784241829783.jpg',
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80'
    ],
    coordinates: { lat: 10.3932, lng: -75.5601 },
    unavailableDates: ['2026-07-16', '2026-07-17'],
    reviews: [
      {
        id: 'rev-6-1',
        userName: 'Daniel Stern',
        rating: 4.9,
        date: '2026-06-15',
        comment: 'El deck con jacuzzi frente a la bahía de Castillogrande es sensacional. Muebles de calidad excepcional y sábanas de lino de ensueño.'
      }
    ]
  },
  {
    id: 'apt-7',
    name: 'Casa San Diego - Minimalismo Colonial',
    description: 'En el histórico y tranquilo sector de San Diego (Centro Histórico), esta hermosa casa colonial destaca por su sobria renovación de diseño. Las paredes originales de piedra de coral blanco combinan exquisitamente con una decoración interior de roble colombiano claro, linos de lino belga y fibras naturales. Ofrece un patio interior privado con alberca rodeado de helechos tropicales.',
    zone: 'Centro Histórico',
    pricePerNight: 1400000,
    rating: 4.91,
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: 2,
    cleaningFee: 150000,
    registrationFee: 30000,
    checkInTime: '3:00 PM',
    checkOutTime: '11:00 AM',
    houseRules: [
      'CHECK IN: 3PM',
      'CHECK OUT: 11AM',
      'Prohibido fumar en el patio colonial o interiores.'
    ],
    amenities: ['Alberca Privada', 'Patio Interior', 'Aire Acondicionado', 'Wifi Rápido', 'Cocina Equipada', 'Sistema de Sonido Integrado', 'Desayuno Incluido'],
    mainImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
      '/src/assets/images/hero_apartment_1784241814906.jpg',
      '/src/assets/images/apartment_bedroom_1784241829783.jpg',
      'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=800&q=80'
    ],
    coordinates: { lat: 10.4285, lng: -75.5460 },
    unavailableDates: [],
    reviews: [
      {
        id: 'rev-7-1',
        userName: 'Isabella Ross',
        rating: 5,
        date: '2026-07-10',
        comment: 'La fusión definitiva. Un lugar con tanta historia decorado de manera tan fresca, limpia y relajante. El patio interior es mágico.'
      }
    ]
  },
  {
    id: 'apt-8',
    name: 'H2 Condominio Bocagrande - Royal Penthouse (Apt 3301)',
    description: 'El pináculo del lujo costero en Cartagena. Este extraordinario Penthouse de 3 habitaciones en H2 Condominio Bocagrande ofrece techos de 4 metros de altura, paneles móviles de madera de pino blanco para separar ambientes y una terraza envolvente de 80 m² con jacuzzi infinity privado. La decoración, a cargo del estudio de diseño de H2 Real Estate, utiliza linos belgas, muebles minimalistas de alta gama y sutiles toques de fibra de palma de iraca artesanal.',
    zone: 'Bocagrande',
    pricePerNight: 2320000,
    rating: 4.98,
    maxGuests: 8,
    bedrooms: 3,
    bathrooms: 3.5,
    cleaningFee: 220000,
    registrationFee: 30000,
    checkInTime: '3:00 PM',
    checkOutTime: '11:00 AM',
    houseRules: [
      'CHECK IN: 3PM',
      'CHECK OUT: 11AM',
      'Trato cuidadoso de las obras de arte y linos belgas.'
    ],
    amenities: ['Jacuzzi en Deck', 'Vistas Panorámicas de la Ciudad', 'Aire Acondicionado Central', 'Cocina de Mármol y Madera', 'Sistema de Automatización', 'Ascensor Privado', 'Seguridad Armada', 'Servicio de Mayordomo'],
    mainImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
      '/src/assets/images/apartment_terrace_1784241841225.jpg',
      '/src/assets/images/apartment_bedroom_1784241829783.jpg'
    ],
    coordinates: { lat: 10.4138, lng: -75.5528 },
    unavailableDates: ['2026-07-15', '2026-07-16'],
    reviews: [
      {
        id: 'rev-8-1',
        userName: 'Christoph Waltz',
        rating: 5,
        date: '2026-07-05',
        comment: 'Absolutamente sublime. El servicio de mayordomo y conserjería de H2 Real Estate estuvo impecable, y el diseño del ático es de una sobriedad magistral. Volveremos sin duda.'
      }
    ]
  },
  {
    id: 'apt-9',
    name: 'APARTAMENTO EDIFICIO H2 CARTAGENA. TRES HABITACIONES',
    description: 'Espectacular y suntuoso apartamento de tres habitaciones en el prestigioso Edificio H2, ubicado en el exclusivo sector de Bocagrande. Este imponente refugio destaca por su diseño contemporáneo de concepto abierto, amplios ventanales de piso a techo con vistas panorámicas a la bahía y el skyline de Cartagena de Indias, carpintería fina en maderas claras y textiles de lino seleccionados. Totalmente climatizado y equipado con el estándar de excelencia de H2 Real Estate. Ofrece una espectacular cama tamaño King en la habitación principal, cómodas camas en las habitaciones secundarias, cocina de concepto abierto de alta gama, zona de lavandería independiente y balcón privado frente al mar. Disfruta de las completas zonas sociales del edificio, incluyendo acceso directo a la playa, piscina sin fin, jacuzzi, baño turco, zona BBQ y estacionamiento gratuito.',
    zone: 'Bocagrande',
    pricePerNight: 1100000,
    rating: 4.95,
    maxGuests: 8,
    bedrooms: 3,
    bathrooms: 3,
    cleaningFee: 180000,
    registrationFee: 30000,
    checkInTime: '3:00 PM',
    checkOutTime: '11:00 AM',
    houseRules: [
      'CHECK IN: 3PM',
      'CHECK OUT: 11AM',
      'No se permiten vistas durante la estadía.',
      'El ruido está permitido desde las 9am -10pm.',
      'No se permite fumar dentro de la unidad.'
    ],
    amenities: [
      'Acceso a la playa',
      'Cocina equipada',
      'Wifi gratis',
      'Zona de trabajo',
      'Estacionamiento gratuito',
      'Piscina',
      'Jacuzzi',
      'Baño turco',
      'Zona BBQ',
      'Se permiten mascotas',
      'TV',
      'Cámaras de seguridad exteriores',
      'Lavadora secadora',
      'Aire acondicionado',
      'Detector de humo',
      'Cama tamaño King',
      'Baño completo',
      'Secador de cabello',
      'Sofá cama',
      'Zona de lavandería',
      'Sala',
      'Comedor',
      'Balcón'
    ],
    mainImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80'
    ],
    coordinates: { lat: 10.4136, lng: -75.5531 },
    unavailableDates: [],
    reviews: [
      {
        id: 'rev-9-1',
        userName: 'Victoria Mendoza',
        rating: 5,
        date: '2026-07-10',
        comment: 'Increíble apartamento. Espacioso, con un diseño impecable y vistas inmejorables de Bocagrande. El servicio de H&2 Real Estate fue extraordinario, siempre atentos a cada detalle.'
      }
    ]
  }
];
