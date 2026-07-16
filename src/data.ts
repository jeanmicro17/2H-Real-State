import { Apartment } from './types';

export const INITIAL_APARTMENTS: Apartment[] = [
  {
    id: 'apt-1',
    name: 'Casa Arena - Ático Minimalista',
    description: 'Ubicado en el corazón del Centro Histórico, este espectacular ático fusiona el carácter histórico de Cartagena con la pureza del diseño nórdico. Con techos de madera expuesta de roble claro, paredes de yeso blanco inmaculado y luz natural del Caribe inundando cada rincón, ofrece una experiencia de confort inigualable. Cuenta con cocina de diseño, sala de estar integrada con textiles de lino natural y terraza privada.',
    zone: 'Centro Histórico',
    pricePerNight: 320,
    rating: 4.92,
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: 2,
    amenities: ['Jacuzzi Privado', 'Vistas al Mar', 'Aire Acondicionado', 'Wifi de Alta Velocidad', 'Cocina de Chef', 'Conserje 24/7', 'Cafetera Espresso'],
    mainImage: '/src/assets/images/hero_apartment_1784241814906.jpg',
    gallery: [
      '/src/assets/images/hero_apartment_1784241814906.jpg',
      '/src/assets/images/apartment_bedroom_1784241829783.jpg',
      '/src/assets/images/apartment_terrace_1784241841225.jpg',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80', // Nordic details
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80'  // Wooden styling
    ],
    coordinates: { lat: 10.4229, lng: -75.5480 },
    unavailableDates: ['2026-07-20', '2026-07-21', '2026-07-22'],
    reviews: [
      {
        id: 'rev-1-1',
        userName: 'Elena Rostova',
        rating: 5,
        date: '2026-06-12',
        comment: 'Una joya absoluta. El diseño minimalista nórdico con sutiles toques de Cartagena es perfecto. Despertar con las vigas de madera expuestas y la vista al mar fue espectacular.'
      },
      {
        id: 'rev-1-2',
        userName: 'Mateo Gómez',
        rating: 4.8,
        date: '2026-07-02',
        comment: 'La combinación de blanco y madera crea una paz increíble. Excelente ubicación y atención inmejorable de los anfitriones.'
      }
    ]
  },
  {
    id: 'apt-2',
    name: 'Castillogrande Nordic Villa',
    description: 'Una suntuosa villa frente a la bahía en la exclusiva zona de Castillogrande. Diseñada con un concepto arquitectónico limpio donde predominan las texturas de madera de teca clara y el concreto blanco pulido. Dispone de una terraza con piscina infinity que se funde con el horizonte del mar, camastros minimalistas y amplios espacios interiores que invitan a la relajación absoluta.',
    zone: 'Castillogrande',
    pricePerNight: 480,
    rating: 4.97,
    maxGuests: 6,
    bedrooms: 3,
    bathrooms: 3.5,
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
        id: 'rev-2-1',
        userName: 'Sofia Larsson',
        rating: 5,
        date: '2026-05-30',
        comment: 'Como sueca, me sentí como en casa pero bajo el sol del Caribe. El nivel de detalle en la carpintería de madera y los linos es sobresaliente. ¡La piscina es el paraíso!'
      }
    ]
  },
  {
    id: 'apt-3',
    name: 'Refugio de Madera y Lino',
    description: 'Este santuario de paz en el bohemio Getsemaní es el epítome de la calidez nórdica en el trópico. Cada elemento, desde los muebles escandinavos hechos a mano hasta las paredes de estuco blanco lavado, ha sido seleccionado para evocar serenidad. Una encantadora terraza con vegetación tropical ofrece vistas al Castillo de San Felipe.',
    zone: 'Getsemaní',
    pricePerNight: 210,
    rating: 4.85,
    maxGuests: 2,
    bedrooms: 1,
    bathrooms: 1,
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
        id: 'rev-3-1',
        userName: 'Julio Cortázar',
        rating: 4.7,
        date: '2026-06-20',
        comment: 'Un diseño sobrio pero acogedor. Ideal para parejas. Estar en Getsemaní y volver a este refugio de paz silencioso y fresco es la mejor parte de Cartagena.'
      }
    ]
  },
  {
    id: 'apt-4',
    name: 'Bocagrande Loft Nórdico de Altura',
    description: 'Impresionante loft de dos pisos en un rascacielos de Bocagrande. Ofrece una espectacular vista doble altura hacia el mar y las murallas coloniales. Diseñado bajo las premisas del minimalismo nórdico: paleta de colores ultra-reducida, pisos de pino blanco, acabados en madera de abedul y amueblado de diseño nórdico vintage.',
    zone: 'Bocagrande',
    pricePerNight: 290,
    rating: 4.89,
    maxGuests: 3,
    bedrooms: 1,
    bathrooms: 1.5,
    amenities: ['Piscina del Edificio', 'Gimnasio', 'Vistas Panorámicas de Doble Altura', 'Cocina Totalmente Equipada', 'Cerradura Inteligente', 'Área de Trabajo Ergonómica', 'Wifi de Fibra Óptica'],
    mainImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      '/src/assets/images/apartment_bedroom_1784241829783.jpg',
      '/src/assets/images/hero_apartment_1784241814906.jpg',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80'
    ],
    coordinates: { lat: 10.4022, lng: -75.5560 },
    unavailableDates: [],
    reviews: [
      {
        id: 'rev-4-1',
        userName: 'Carla Fuentes',
        rating: 5,
        date: '2026-07-01',
        comment: 'La iluminación natural de este loft es de otro mundo. Todo impecable, diseño sobrio de una belleza extraordinaria.'
      }
    ]
  },
  {
    id: 'apt-5',
    name: 'Ático Bahía - Elegancia Nórdica',
    description: 'Ubicado en Castillogrande, este ático combina la tranquilidad de la bahía con la maestría de la ebanistería moderna. Las amplias puertas de roble claro se abren hacia un espacioso balcón con deck de madera. Las paredes blancas enmarcan una selecta colección de obras de arte local de Cartagena y mobiliario icónico escandinavo.',
    zone: 'Castillogrande',
    pricePerNight: 390,
    rating: 4.95,
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: 2,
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
        id: 'rev-5-1',
        userName: 'Daniel Stern',
        rating: 4.9,
        date: '2026-06-15',
        comment: 'El deck con jacuzzi frente a la bahía es sensacional. Muebles de calidad excepcional y sábanas de ensueño.'
      }
    ]
  },
  {
    id: 'apt-6',
    name: 'Casa San Diego - Minimalismo Colonial',
    description: 'En el sector de San Diego (Centro Histórico), esta joya restaurada destaca por su sobriedad de diseño. Las paredes coloniales de piedra de coral blanco combinan exquisitamente con una renovación interior de roble colombiano claro y pino nórdico. Ofrece un patio interior privado con alberca rodeado de helechos tropicales.',
    zone: 'Centro Histórico',
    pricePerNight: 350,
    rating: 4.91,
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: 2,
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
        id: 'rev-6-1',
        userName: 'Isabella Ross',
        rating: 5,
        date: '2026-07-10',
        comment: 'La fusión definitiva. Un lugar con tanta historia decorado de manera tan fresca, limpia y relajante. El patio interior es mágico.'
      }
    ]
  }
];
