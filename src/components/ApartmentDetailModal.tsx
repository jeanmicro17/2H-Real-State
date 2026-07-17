import React, { useState } from 'react';
import { X, BedDouble, Bath, Users, Wifi, Coffee, Wind, Utensils, Music, Sparkles, Key, Compass, ShieldCheck, Waves } from 'lucide-react';
import { Apartment, Booking } from '../types';
import BookingForm from './BookingForm';
import ReviewsSection from './ReviewsSection';
import PaymentModal from './PaymentModal';

interface ApartmentDetailModalProps {
  apartment: Apartment;
  isOpen: boolean;
  onClose: () => void;
  onConfirmBooking: (booking: Booking) => void;
  onAddReviewToApartment: (aptId: string, newReview: { userName: string; rating: number; comment: string }) => void;
}

// Mapear amenidades a íconos lucide de manera elegante
const renderAmenityIcon = (amenity: string) => {
  const norm = amenity.toLowerCase();
  if (norm.includes('wifi')) return <Wifi className="w-4 h-4 text-[#A38D75]" />;
  if (norm.includes('cafetera') || norm.includes('café')) return <Coffee className="w-4 h-4 text-[#A38D75]" />;
  if (norm.includes('aire')) return <Wind className="w-4 h-4 text-[#A38D75]" />;
  if (norm.includes('cocina')) return <Utensils className="w-4 h-4 text-[#A38D75]" />;
  if (norm.includes('sonido') || norm.includes('música')) return <Music className="w-4 h-4 text-[#A38D75]" />;
  if (norm.includes('piscina') || norm.includes('jacuzzi') || norm.includes('alberca')) return <Waves className="w-4 h-4 text-[#A38D75]" />;
  if (norm.includes('cerradura') || norm.includes('acceso')) return <Key className="w-4 h-4 text-[#A38D75]" />;
  if (norm.includes('mar') || norm.includes('playa') || norm.includes('vistas')) return <Compass className="w-4 h-4 text-[#A38D75]" />;
  return <Sparkles className="w-4 h-4 text-[#A38D75]" />;
};

export default function ApartmentDetailModal({
  apartment,
  isOpen,
  onClose,
  onConfirmBooking,
  onAddReviewToApartment
}: ApartmentDetailModalProps) {
  const [activePhoto, setActivePhoto] = useState(apartment.mainImage);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [currentBookingDetails, setCurrentBookingDetails] = useState<any>(null);

  // Synchronize activePhoto when apartment or its mainImage changes
  React.useEffect(() => {
    setActivePhoto(apartment.mainImage);
  }, [apartment.id, apartment.mainImage]);

  if (!isOpen) return null;

  const handleLaunchPayment = (details: any) => {
    setCurrentBookingDetails(details);
    setIsPaymentOpen(true);
  };

  const handlePaymentSuccess = (bookingRef: string) => {
    if (!currentBookingDetails) return;

    const newBooking: Booking = {
      id: bookingRef,
      apartmentId: apartment.id,
      apartmentName: apartment.name,
      apartmentImage: apartment.mainImage,
      checkIn: currentBookingDetails.checkIn,
      checkOut: currentBookingDetails.checkOut,
      guests: currentBookingDetails.guests,
      totalPrice: currentBookingDetails.totalPrice,
      status: 'confirmed',
      bookingDate: new Date().toISOString().split('T')[0]
    };

    onConfirmBooking(newBooking);
    setIsPaymentOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex justify-center p-4 lg:p-8">
      <div className="bg-white w-full max-w-6xl border border-[#E9E1D5] shadow-2xl relative flex flex-col h-fit rounded-none my-auto">
        
        {/* Cabecera / Botón Cerrar */}
        <div className="absolute top-4 right-4 z-30">
          <button
            onClick={onClose}
            className="w-10 h-10 bg-white/90 backdrop-blur-md hover:bg-[#3A322B] text-[#5A5044] hover:text-white border border-[#E9E1D5] hover:border-[#3A322B] transition-all flex items-center justify-center rounded-none shadow-sm cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* CONTENEDOR DE LA GALERÍA DE ALTO IMPACTO (Sección Dedicada a Mostrar Galería) */}
        <div className="p-6 lg:p-8 bg-[#FCFBF9] border-b border-[#F0EAE1]" id="galeria">
          <span className="font-mono text-[9px] uppercase tracking-widest text-[#9A8E7E] block mb-2">
            Galería Fotográfica Exclusiva
          </span>
          <h2 className="font-sans font-medium text-xl text-[#3A322B] tracking-tight uppercase mb-4">
            {apartment.name}
          </h2>

          {/* Diagramación basada en Jerarquía de Imágenes */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            
            {/* Foto Principal de Alta Jerarquía */}
            <div className="lg:col-span-8 relative aspect-[16/9] bg-[#FAF7F2] overflow-hidden border border-[#EBE3D7]">
              <img
                src={activePhoto}
                alt="Detalle de interiores de lujo del apartamento"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-all duration-500"
              />
              <div className="absolute bottom-4 left-4 bg-[#3A322B]/80 text-white px-3 py-1 font-mono text-[9px] uppercase tracking-wider">
                Hogar de Lujo • Cartagena de Indias
              </div>
            </div>

            {/* Carrusel de Miniaturas Auxiliares */}
            <div className="lg:col-span-4 grid grid-cols-4 lg:grid-cols-2 gap-3 h-full">
              {apartment.gallery.map((image, idx) => (
                <button
                  key={idx}
                  onClick={() => setActivePhoto(image)}
                  className={`relative aspect-[4/3] bg-[#FAF7F2] border overflow-hidden transition-all duration-300 ${
                    activePhoto === image
                      ? 'border-[#3A322B] ring-1 ring-[#3A322B]/20 scale-[0.98]'
                      : 'border-[#E9E1D5] hover:border-[#A38D75]'
                  }`}
                >
                  <img
                    src={image}
                    alt={`Detalle ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  {activePhoto === image && (
                    <div className="absolute inset-0 bg-white/20 flex items-center justify-center">
                      <div className="w-2.5 h-2.5 bg-[#3A322B] rounded-full" />
                    </div>
                  )}
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* CONTENIDO PRINCIPAL: DESCRIPCIÓN Y RESERVA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 lg:p-8">
          
          {/* COLUMNA DETALLES (8 de 12 columnas) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Título y Datos Técnicos */}
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-[10px] text-[#A38D75] uppercase tracking-widest bg-[#EFE8E0] px-2.5 py-0.5 font-bold">
                  {apartment.zone}
                </span>
                <span className="text-[#9A8E7E] text-xs font-mono">• Calificación ★ {apartment.rating.toFixed(2)}</span>
              </div>
              <p className="font-serif italic text-sm text-[#8D7F70] leading-relaxed">
                Diseño contemporáneo de calidez orgánica, muros de estuco blanco lavado y maderas nobles.
              </p>
            </div>

            {/* Iconos de Dimensiones */}
            <div className="grid grid-cols-3 gap-4 py-4 border-y border-[#F5EDE2] font-mono text-[11px] text-[#5A5044]">
              <div className="flex flex-col items-center justify-center p-3 bg-[#FAF8F5] border border-[#F4EFEA]">
                <BedDouble className="w-5 h-5 text-[#A38D75] mb-1.5" />
                <span className="font-bold">{apartment.bedrooms} Dormitorios</span>
                <span className="text-[9px] text-[#9A8E7E] uppercase tracking-widest mt-0.5">Espacio Privado</span>
              </div>
              <div className="flex flex-col items-center justify-center p-3 bg-[#FAF8F5] border border-[#F4EFEA]">
                <Bath className="w-5 h-5 text-[#A38D75] mb-1.5" />
                <span className="font-bold">{apartment.bathrooms} Baños</span>
                <span className="text-[9px] text-[#9A8E7E] uppercase tracking-widest mt-0.5">Completos</span>
              </div>
              <div className="flex flex-col items-center justify-center p-3 bg-[#FAF8F5] border border-[#F4EFEA]">
                <Users className="w-5 h-5 text-[#A38D75] mb-1.5" />
                <span className="font-bold">{apartment.maxGuests} Huéspedes</span>
                <span className="text-[9px] text-[#9A8E7E] uppercase tracking-widest mt-0.5">Capacidad Máx</span>
              </div>
            </div>

            {/* Descripción detallada */}
            <div className="space-y-4">
              <h4 className="font-sans font-medium text-xs text-[#3A322B] uppercase tracking-widest">
                Descripción del Refugio
              </h4>
              <p className="font-sans text-xs text-[#5A5044] leading-relaxed text-justify whitespace-pre-line">
                {apartment.description}
              </p>
            </div>

            {/* Amenidades de Lujo */}
            <div className="space-y-4">
              <h4 className="font-sans font-medium text-xs text-[#3A322B] uppercase tracking-widest">
                Comodidades y Atributos de Lujo
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {apartment.amenities.map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-2.5 p-2.5 border border-[#F4EFEA] hover:bg-[#FAF8F5] transition-all"
                  >
                    <div className="p-1 bg-[#EFE8E0] rounded-none shrink-0">
                      {renderAmenityIcon(amenity)}
                    </div>
                    <span className="font-sans text-[11px] text-[#5A5044] leading-tight font-medium">
                      {amenity}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* SECCIÓN RECUADRO DE REGLAS */}
            <div className="bg-[#FCFBF9] border border-[#E9E1D5] p-5">
              <h5 className="font-mono text-[9px] uppercase tracking-widest text-[#3A322B] font-bold mb-2 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#A38D75]" />
                Normas de la Casa y Protocolo H&2
              </h5>
              <div className="space-y-1.5 font-sans text-[11px] text-[#7A6E5F]">
                {apartment.houseRules && apartment.houseRules.length > 0 ? (
                  <ul className="list-disc pl-4 space-y-1 mt-1 text-[#5A5044]">
                    {apartment.houseRules.map((rule, index) => (
                      <li key={index}>{rule}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="leading-relaxed">
                    Se prohíben ruidos estridentes o fiestas masivas. Se exige cuidado estricto de la unidad y sus acabados. Servicio de atención telefónica disponible las 24 horas.
                  </p>
                )}
              </div>
            </div>

            {/* SECCIÓN RESEÑAS */}
            <ReviewsSection
              reviews={apartment.reviews}
              onAddReview={(newReview) => onAddReviewToApartment(apartment.id, newReview)}
            />

          </div>

          {/* COLUMNA FORMULARIO DE RESERVA (4 de 12 columnas) */}
          <div className="lg:col-span-4 h-full">
            <BookingForm apartment={apartment} onLaunchPayment={handleLaunchPayment} />
          </div>

        </div>

      </div>

      {/* MODAL DE PASARELA DE PAGOS SEGURO */}
      {isPaymentOpen && currentBookingDetails && (
        <PaymentModal
          isOpen={isPaymentOpen}
          onClose={() => setIsPaymentOpen(false)}
          apartment={apartment}
          bookingDetails={currentBookingDetails}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
}
