import React, { useState, useEffect } from 'react';
import { Compass, Sparkles, MapPin, Eye, Calendar, ArrowUpRight, Phone, Mail, Award, CheckCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Filters from './components/Filters';
import ApartmentCard from './components/ApartmentCard';
import ApartmentDetailModal from './components/ApartmentDetailModal';
import MyBookingsModal from './components/MyBookingsModal';
import MapContainer from './components/MapContainer';
import { INITIAL_APARTMENTS } from './data';
import { Apartment, Booking, SearchFilters } from './types';

// Helper de fechas local para evitar corrupciones de zona horaria
const parseLocalDate = (dateStr: string): Date => {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day);
};

// Generar lista de fechas entre Check-In y Check-Out
const getDatesInRange = (startDateStr: string, endDateStr: string): string[] => {
  const dates: string[] = [];
  const start = parseLocalDate(startDateStr);
  const end = parseLocalDate(endDateStr);
  
  const current = new Date(start);
  while (current <= end) {
    const yyyy = current.getFullYear();
    const mm = String(current.getMonth() + 1).padStart(2, '0');
    const dd = String(current.getDate()).padStart(2, '0');
    dates.push(`${yyyy}-${mm}-${dd}`);
    current.setDate(current.getDate() + 1);
  }
  return dates;
};

export default function App() {
  // --- ESTADOS PRINCIPALES ---
  const [apartments, setApartments] = useState<Apartment[]>(() => {
    const stored = localStorage.getItem('h2_apartments');
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as Apartment[];
        // Sincronizar dinámicamente las imágenes y características con INITIAL_APARTMENTS para evitar problemas de caché local
        const updated = parsed.map(apt => {
          const original = INITIAL_APARTMENTS.find(o => o.id === apt.id);
          if (original) {
            return {
              ...apt,
              mainImage: original.mainImage,
              gallery: original.gallery,
              cleaningFee: apt.cleaningFee || original.cleaningFee,
              registrationFee: apt.registrationFee || original.registrationFee,
              checkInTime: apt.checkInTime || original.checkInTime,
              checkOutTime: apt.checkOutTime || original.checkOutTime,
              houseRules: apt.houseRules || original.houseRules
            };
          }
          return apt;
        });
        const newApts = INITIAL_APARTMENTS.filter(o => !parsed.some(apt => apt.id === o.id));
        return [...updated, ...newApts];
      } catch (e) {
        return INITIAL_APARTMENTS;
      }
    }
    return INITIAL_APARTMENTS;
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const stored = localStorage.getItem('h2_bookings') || localStorage.getItem('kala_bookings');
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as Booking[];
        return parsed.map((b) => {
          const original = INITIAL_APARTMENTS.find((o) => o.id === b.apartmentId);
          if (original) {
            return {
              ...b,
              apartmentImage: original.mainImage,
            };
          }
          return b;
        });
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [filters, setFilters] = useState<SearchFilters>({
    priceRange: [300000, 2500000],
    zone: 'all',
    checkIn: '',
    checkOut: '',
    guests: 1,
  });

  const [selectedApartment, setSelectedApartment] = useState<Apartment | null>(null);
  const [isMyBookingsOpen, setIsMyBookingsOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  // --- PERSISTENCIA LOCAL ---
  useEffect(() => {
    localStorage.setItem('h2_apartments', JSON.stringify(apartments));
  }, [apartments]);

  useEffect(() => {
    localStorage.setItem('h2_bookings', JSON.stringify(bookings));
  }, [bookings]);

  // --- GESTIÓN DE NOTIFICACIONES ---
  const triggerNotification = (message: string) => {
    setNotification(message);
    setTimeout(() => {
      setNotification(null);
    }, 5000);
  };

  // --- LÓGICA DE FILTRADO ---
  const filteredApartments = apartments.filter((apt) => {
    // 1. Filtrar por Zona
    if (filters.zone !== 'all' && apt.zone !== filters.zone) return false;

    // 2. Filtrar por Rango de Precios
    if (apt.pricePerNight > filters.priceRange[1]) return false;

    // 3. Filtrar por Capacidad de Huéspedes
    if (apt.maxGuests < filters.guests) return false;

    // 4. Filtrar por Disponibilidad de Fechas
    if (filters.checkIn && filters.checkOut) {
      const requestedDates = getDatesInRange(filters.checkIn, filters.checkOut);
      const isUnavailable = requestedDates.some((date) =>
        apt.unavailableDates.includes(date)
      );
      if (isUnavailable) return false;
    } else if (filters.checkIn) {
      // Si solo seleccionan Check-In, verificar ese día
      if (apt.unavailableDates.includes(filters.checkIn)) return false;
    }

    return true;
  });

  // --- RESERVAS ---
  const handleConfirmBooking = (newBooking: Booking) => {
    // 1. Agregar a reservas del usuario
    setBookings((prev) => [newBooking, ...prev]);

    // 2. Bloquear las fechas en el apartamento correspondiente y remover duplicados
    const blockedDates = getDatesInRange(newBooking.checkIn, newBooking.checkOut);
    setApartments((prevApts) =>
      prevApts.map((apt) => {
        if (apt.id === newBooking.apartmentId) {
          const uniqueDates = Array.from(new Set([...apt.unavailableDates, ...blockedDates]));
          return { ...apt, unavailableDates: uniqueDates };
        }
        return apt;
      })
    );

    // Cerrar modal de detalles y notificar
    setSelectedApartment(null);
    triggerNotification(`¡Tu reserva en ${newBooking.apartmentName} ha sido confirmada con éxito!`);
  };

  const handleCancelBooking = (bookingId: string) => {
    const bookingToCancel = bookings.find((b) => b.id === bookingId);
    if (!bookingToCancel) return;

    // 1. Quitar de la lista de reservas
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));

    // 2. Desbloquear las fechas correspondientes del apartamento
    const freedDates = getDatesInRange(bookingToCancel.checkIn, bookingToCancel.checkOut);
    setApartments((prevApts) =>
      prevApts.map((apt) => {
        if (apt.id === bookingToCancel.apartmentId) {
          return {
            ...apt,
            unavailableDates: apt.unavailableDates.filter((date) => !freedDates.includes(date)),
          };
        }
        return apt;
      })
    );

    triggerNotification(`Reserva ${bookingId} cancelada. Las fechas han sido liberadas.`);
  };

  // --- GESTIÓN DE RESEÑAS ---
  const handleAddReviewToApartment = (
    aptId: string,
    newReview: { userName: string; rating: number; comment: string }
  ) => {
    const freshReview = {
      id: `rev-${Date.now()}`,
      userName: newReview.userName,
      rating: newReview.rating,
      date: new Date().toISOString().split('T')[0],
      comment: newReview.comment,
    };

    setApartments((prevApts) =>
      prevApts.map((apt) => {
        if (apt.id === aptId) {
          const updatedReviews = [freshReview, ...apt.reviews];
          const newAvgRating =
            updatedReviews.reduce((acc, r) => acc + r.rating, 0) / updatedReviews.length;
          return {
            ...apt,
            reviews: updatedReviews,
            rating: parseFloat(newAvgRating.toFixed(2)),
          };
        }
        return apt;
      })
    );

    // Sincronizar el apartamento seleccionado en el modal activo si está abierto
    if (selectedApartment && selectedApartment.id === aptId) {
      setSelectedApartment((prev) => {
        if (!prev) return null;
        const updatedReviews = [freshReview, ...prev.reviews];
        const newAvgRating =
          updatedReviews.reduce((acc, r) => acc + r.rating, 0) / updatedReviews.length;
        return {
          ...prev,
          reviews: updatedReviews,
          rating: parseFloat(newAvgRating.toFixed(2)),
        };
      });
    }
  };

  const handleResetFilters = () => {
    setFilters({
      priceRange: [300000, 2500000],
      zone: 'all',
      checkIn: '',
      checkOut: '',
      guests: 1,
    });
  };

  const maxPrice = Math.max(...apartments.map((a) => a.pricePerNight), 2500000);

  // Ambientes destacados de la galería
  const showcaseGallery = [
    {
      title: 'El Salón del Atardecer',
      location: 'Centro Histórico, Cartagena',
      image: '/src/assets/images/hero_apartment_1784241814906.jpg',
      desc: 'Diseño vanguardista y acabados de alta gama frente a la inmensidad del Mar Caribe.',
    },
    {
      title: 'El Santuario del Descanso',
      location: 'Getsemaní, Cartagena',
      image: '/src/assets/images/apartment_bedroom_1784241829783.jpg',
      desc: 'Linos de primera calidad combinados con un interiorismo sobrio y luz natural cálida.',
    },
    {
      title: 'La Terraza del Horizonte',
      location: 'Castillogrande, Cartagena',
      image: '/src/assets/images/apartment_terrace_1784241841225.jpg',
      desc: 'Piscina infinity y terrazas de ensueño diseñadas para disfrutar de la brisa caribeña.',
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#3A322B] flex flex-col font-sans selection:bg-[#A38D75] selection:text-white">
      
      {/* Barra de Navegación */}
      <Navbar onShowBookings={() => setIsMyBookingsOpen(true)} bookingsCount={bookings.length} />

      {/* Alerta de notificación flotante */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#3A322B] text-white py-3.5 px-6 shadow-xl border border-[#A38D75]/40 animate-slide-in flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-[#E6DEC2] shrink-0" />
          <span className="font-sans text-xs uppercase tracking-wider font-semibold">{notification}</span>
        </div>
      )}

      {/* SECCIÓN HERO (Alto Impacto Visual, Diseño de Vanguardia y Vistas al Mar) */}
      <section className="relative w-full h-[640px] bg-[#3A322B] overflow-hidden flex items-center">
        {/* Fondo de alta jerarquía */}
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/images/hero_apartment_1784241814906.jpg"
            alt="Interiores de lujo de H&2 Real Estate"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-65 scale-100 animate-fade-in"
          />
          {/* Capa de luz limpia */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>

        {/* Contenido flotante */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full text-white space-y-6">
          <div className="space-y-2">
            <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.3em] text-[#E6DEC2] block">
              H&2 Real Estate SAS • Alquileres de Lujo
            </span>
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-normal tracking-tight max-w-3xl leading-none">
              Exclusividad frente al <span className="italic">Mar Caribe</span>
            </h1>
          </div>
          
          <p className="font-sans text-sm md:text-base text-[#D4CBBF] max-w-xl leading-relaxed font-light">
            Alquileres vacacionales y de estancias premium en Cartagena de Indias. Apartamentos y áticos espectaculares con acabados de alta gama, vistas privilegiadas al océano y atención personalizada las 24 horas.
          </p>

          <div className="pt-4 flex flex-wrap gap-4">
            <a
              href="#apartamentos"
              className="px-6 py-3 bg-[#E6DEC2] hover:bg-white text-[#3A322B] font-mono text-xs uppercase tracking-widest transition-colors"
            >
              Explorar Colección
            </a>
            <a
              href="#mapa"
              className="px-6 py-3 border border-white hover:bg-white/10 text-white font-mono text-xs uppercase tracking-widest transition-all"
            >
              Ver Ubicaciones
            </a>
          </div>
        </div>

        {/* Marco elegante de madera clara */}
        <div className="absolute bottom-0 inset-x-0 h-2 bg-[#A38D75]" />
      </section>

      {/* SECCIÓN GALERÍA DEDICADA DE AMBIENTES (La diagramación se basa en la jerarquía de imágenes) */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 w-full space-y-10" id="galeria-ambientes">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#9A8E7E] block">
            Curaduría Visual
          </span>
          <h2 className="font-sans font-medium text-2xl tracking-tight text-[#3A322B] uppercase">
            La Estética de la Exclusividad
          </h2>
          <div className="w-12 h-0.5 bg-[#A38D75] mx-auto mt-2" />
          <p className="font-serif italic text-xs text-[#7A6E5F] leading-relaxed pt-1">
            "Donde el diseño de vanguardia captura la brisa tropical y define el confort absoluto de Cartagena."
          </p>
        </div>

        {/* Bento Grid con Jerarquía de Imágenes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {showcaseGallery.map((show, idx) => (
            <div
              key={idx}
              className="group bg-white border border-[#F0EAE1] overflow-hidden flex flex-col justify-between"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#FAF7F2]">
                <img
                  src={show.image}
                  alt={show.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300" />
              </div>
              <div className="p-5 border-t border-[#F5EDE2]">
                <span className="font-mono text-[8px] uppercase tracking-widest text-[#9A8E7E] block">
                  {show.location}
                </span>
                <h3 className="font-sans font-semibold text-sm text-[#3A322B] mt-1 flex items-center justify-between">
                  <span>{show.title}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#A38D75] opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="font-sans text-xs text-[#7A6E5F] mt-2 leading-relaxed">
                  {show.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECCIÓN PRINCIPAL: FILTROS + MAPA + LISTADOS */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-24 w-full space-y-10" id="apartamentos">
        
        {/* Filtros Avanzados */}
        <Filters
          filters={filters}
          onFilterChange={setFilters}
          onResetFilters={handleResetFilters}
          maxPrice={maxPrice}
        />

        {/* Layout de Listados de Apartamentos + Mapa Flotante en un Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Listado de Apartamentos (7 de 12 columnas) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-between border-b border-[#F5EDE2] pb-3">
              <div>
                <h3 className="font-sans font-semibold text-xs text-[#3A322B] uppercase tracking-wider">
                  Apartamentos Disponibles ({filteredApartments.length})
                </h3>
                <p className="font-mono text-[9px] text-[#9A8E7E] uppercase tracking-widest mt-0.5">
                  Resultados coincidentes con tus especificaciones de búsqueda
                </p>
              </div>
              {filteredApartments.length > 0 && (
                <span className="font-mono text-[10px] text-[#A38D75] uppercase">
                  Mostrando todos
                </span>
              )}
            </div>

            {filteredApartments.length === 0 ? (
              <div className="text-center py-24 bg-white border border-[#F0EAE1] space-y-4">
                <Compass className="w-12 h-12 text-[#E9E1D5] mx-auto animate-pulse" />
                <div className="space-y-1">
                  <h4 className="font-sans font-semibold text-sm text-[#3A322B]">No se hallaron alojamientos</h4>
                  <p className="font-sans text-xs text-[#7A6E5F] max-w-sm mx-auto leading-relaxed">
                    No hay apartamentos que cumplan con la combinación de filtros seleccionada. Intenta ampliar el rango de precios o probar otras fechas.
                  </p>
                </div>
                <button
                  onClick={handleResetFilters}
                  className="px-4 py-2 border border-[#E9E1D5] bg-[#FCFBF9] text-xs font-mono text-[#5A5044] hover:bg-[#F7F3EC]"
                >
                  Restablecer Filtros
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {filteredApartments.map((apt) => (
                  <div key={apt.id}>
                    <ApartmentCard
                      apartment={apt}
                      onSelect={() => setSelectedApartment(apt)}
                      isSelected={selectedApartment?.id === apt.id}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Mapa Interactivo de Ubicación Flotante H&2 Real Estate (5 de 12 columnas) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <MapContainer
              apartments={filteredApartments}
              selectedApartment={selectedApartment}
              onSelectApartment={(apt) => {
                setSelectedApartment(apt);
                // Hacer scroll elegante al modal de detalles si es necesario
              }}
            />
          </div>

        </div>

      </section>

      {/* SECCIÓN MARCA / RESPONSABILIDAD SOCIAL Y SERVICIO */}
      <section className="bg-[#FCFBF9] border-t border-[#F0EAE1] py-16 px-6 lg:px-12 w-full">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <Award className="w-6 h-6 text-[#A38D75]" />
            <h4 className="font-sans font-semibold text-xs uppercase tracking-wider text-[#3A322B]">
              Garantía H&2
            </h4>
            <p className="font-sans text-xs text-[#7A6E5F] leading-relaxed">
              Cada espacio está auditado personalmente por asesores expertos en H&2 Real Estate para garantizar acabados de lujo, climatización óptima y total confort durante su estadía.
            </p>
          </div>
          <div className="space-y-3">
            <Compass className="w-6 h-6 text-[#A38D75]" />
            <h4 className="font-sans font-semibold text-xs uppercase tracking-wider text-[#3A322B]">
              Sostenibilidad Local
            </h4>
            <p className="font-sans text-xs text-[#7A6E5F] leading-relaxed">
              Toda la ebanistería y textiles provienen de artesanos locales de Bolívar y Córdoba, utilizando maderas certificadas de reforestación sostenible y linos de algodoneras artesanales.
            </p>
          </div>
          <div className="space-y-3">
            <Sparkles className="w-6 h-6 text-[#A38D75]" />
            <h4 className="font-sans font-semibold text-xs uppercase tracking-wider text-[#3A322B]">
              Servicio de Conserjería
            </h4>
            <p className="font-sans text-xs text-[#7A6E5F] leading-relaxed">
              Nuestros asesores VIP te darán soporte telefónico las 24 horas del día para programar catas de café orgánico privado, tours por las murallas o reservas en los mejores bistrós de la ciudad.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#3A322B] text-[#D4CBBF] border-t border-[#A38D75]/30 py-12 px-6 lg:px-12 w-full text-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 border-b border-[#A38D75]/10 pb-8">
          <div className="text-center md:text-left space-y-2">
            <span className="font-sans font-bold text-base tracking-widest text-white block">H&2 REAL ESTATE</span>
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#C0B4A0] block">
              Cartagena Luxury Vacation Rentals & Premium Suites
            </span>
          </div>

          <div className="flex items-center gap-6 font-mono text-[10px] uppercase tracking-wider">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#E6DEC2]" />
              <span>+57 300 000 0000</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#E6DEC2]" />
              <span>contacto@hy2realestatesas.com.co</span>
            </span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-[#9A8E7E]">
          <p>© 2026 H&2 Real Estate SAS. Todos los derechos reservados. Registro Nacional de Turismo N° 87293.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Políticas de Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Términos del Servicio</a>
          </div>
        </div>
      </footer>

      {/* --- MODALES Y PORTALS --- */}
      {selectedApartment && (
        <ApartmentDetailModal
          apartment={selectedApartment}
          isOpen={Boolean(selectedApartment)}
          onClose={() => setSelectedApartment(null)}
          onConfirmBooking={handleConfirmBooking}
          onAddReviewToApartment={handleAddReviewToApartment}
        />
      )}

      {isMyBookingsOpen && (
        <MyBookingsModal
          isOpen={isMyBookingsOpen}
          onClose={() => setIsMyBookingsOpen(false)}
          bookings={bookings}
          onCancelBooking={handleCancelBooking}
        />
      )}
    </div>
  );
}
