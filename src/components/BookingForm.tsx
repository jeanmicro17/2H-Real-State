import React, { useState, useEffect } from 'react';
import { Calendar, Users, Calculator, Sparkles, CheckCircle, AlertTriangle } from 'lucide-react';
import { Apartment } from '../types';
import { formatPrice, formatPriceShort } from '../utils';

interface BookingFormProps {
  apartment: Apartment;
  onLaunchPayment: (bookingDetails: {
    checkIn: string;
    checkOut: string;
    guests: number;
    totalNights: number;
    subtotal: number;
    cleaningFee: number;
    serviceFee: number;
    totalPrice: number;
  }) => void;
}

// Helper para calcular la diferencia de días
const calculateNightsCount = (startStr: string, endStr: string): number => {
  if (!startStr || !endStr) return 0;
  const start = new Date(startStr);
  const end = new Date(endStr);
  const diffTime = end.getTime() - start.getTime();
  if (diffTime <= 0) return 0;
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

// Helper para formatear fecha a string legible en español
const formatDateToSpanish = (dateStr: string): string => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
};

// Obtener todas las fechas intermedias en formato YYYY-MM-DD
const getDatesInRange = (startDate: string, endDate: string): string[] => {
  const dates: string[] = [];
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  while (start <= end) {
    dates.push(start.toISOString().split('T')[0]);
    start.setDate(start.getDate() + 1);
  }
  return dates;
};

export default function BookingForm({ apartment, onLaunchPayment }: BookingFormProps) {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [errorMsg, setErrorMsg] = useState('');
  const [isValidDates, setIsValidDates] = useState(false);

  // Costos dinámicos basados en la propiedad (en COP)
  const cleaningFee = apartment.cleaningFee || 120000;
  const registrationFeeUnit = apartment.registrationFee || 30000;
  const serviceFee = registrationFeeUnit * guests; // Usamos serviceFee para almacenar la tarifa de registro y no romper firmas

  const totalNights = calculateNightsCount(checkIn, checkOut);
  const subtotal = totalNights * apartment.pricePerNight;
  const totalPrice = subtotal + cleaningFee + serviceFee;

  // Validar disponibilidad e intervalos
  useEffect(() => {
    setErrorMsg('');
    setIsValidDates(false);

    if (!checkIn) return;

    const today = new Date().toISOString().split('T')[0];
    if (checkIn < today) {
      setErrorMsg('La fecha de entrada no puede ser anterior a hoy.');
      return;
    }

    if (!checkOut) return;

    if (checkOut <= checkIn) {
      setErrorMsg('La fecha de salida debe ser posterior a la fecha de entrada.');
      return;
    }

    // Verificar si alguna fecha del rango está bloqueada o no disponible
    const requestedDates = getDatesInRange(checkIn, checkOut);
    const overlappingBlockedDates = requestedDates.filter((dateStr) =>
      apartment.unavailableDates.includes(dateStr)
    );

    if (overlappingBlockedDates.length > 0) {
      setErrorMsg(
        `Lo sentimos, el apartamento no está disponible para algunas de las fechas seleccionadas (${overlappingBlockedDates
          .map((d) => d.substring(8, 10) + '/' + d.substring(5, 7))
          .join(', ')}).`
      );
      return;
    }

    setIsValidDates(true);
  }, [checkIn, checkOut, apartment.unavailableDates]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidDates) return;
    
    onLaunchPayment({
      checkIn,
      checkOut,
      guests,
      totalNights,
      subtotal,
      cleaningFee,
      serviceFee,
      totalPrice
    });
  };

  return (
    <div className="bg-white border border-[#E9E1D5] p-6 sticky top-24 shadow-sm">
      <h4 className="font-sans font-medium text-sm text-[#3A322B] uppercase tracking-wider border-b border-[#F5EDE2] pb-3 mb-4 flex items-center justify-between">
        <span>Cotizador de Reserva</span>
        <Sparkles className="w-4 h-4 text-[#A38D75]" />
      </h4>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Tarifas */}
        <div className="flex items-baseline justify-between mb-4">
          <span className="font-sans font-bold text-xl text-[#3A322B]">
            {formatPrice(apartment.pricePerNight)} <span className="font-mono text-xs font-normal text-[#7A6E5F]">/ noche</span>
          </span>
          <span className="font-mono text-[10px] text-[#A38D75] uppercase tracking-wider">
            ★ {apartment.rating.toFixed(2)}
          </span>
        </div>

        {/* Check In */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label className="font-mono text-[9px] uppercase tracking-widest text-[#9A8E7E] flex items-center gap-1">
              <Calendar className="w-3 h-3 text-[#A38D75]" />
              Llegada
            </label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              id="booking-checkin"
              className="w-full h-10 px-2 bg-white border border-[#E3D9CC] text-xs text-[#5A5044] focus:outline-none focus:border-[#A38D75] rounded-none"
              required
            />
          </div>

          {/* Check Out */}
          <div className="flex flex-col gap-1">
            <label className="font-mono text-[9px] uppercase tracking-widest text-[#9A8E7E] flex items-center gap-1">
              <Calendar className="w-3 h-3 text-[#A38D75]" />
              Salida
            </label>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              min={checkIn || new Date().toISOString().split('T')[0]}
              id="booking-checkout"
              className="w-full h-10 px-2 bg-white border border-[#E3D9CC] text-xs text-[#5A5044] focus:outline-none focus:border-[#A38D75] rounded-none"
              required
            />
          </div>
        </div>

        {/* Huéspedes */}
        <div className="flex flex-col gap-1">
          <label className="font-mono text-[9px] uppercase tracking-widest text-[#9A8E7E] flex items-center gap-1">
            <Users className="w-3 h-3 text-[#A38D75]" />
            Huéspedes
          </label>
          <select
            value={guests}
            onChange={(e) => setGuests(parseInt(e.target.value, 10))}
            id="booking-guests"
            className="w-full h-10 px-2 bg-white border border-[#E3D9CC] text-xs text-[#5A5044] focus:outline-none focus:border-[#A38D75] rounded-none cursor-pointer"
          >
            {Array.from({ length: apartment.maxGuests }, (_, i) => i + 1).map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? 'Huésped' : 'Huéspedes'}
              </option>
            ))}
          </select>
        </div>

        {/* Mensaje de error/validación */}
        {errorMsg && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs flex gap-2 rounded-none">
            <AlertTriangle className="w-4 h-4 shrink-0 text-red-500" />
            <p className="leading-normal">{errorMsg}</p>
          </div>
        )}

        {/* Resumen de cobros si las fechas son válidas */}
        {isValidDates && (
          <div className="mt-6 pt-4 border-t border-[#F5EDE2] space-y-3">
            <h5 className="font-mono text-[9px] uppercase tracking-wider text-[#9A8E7E] flex items-center gap-1 mb-2">
              <Calculator className="w-3.5 h-3.5" />
              Desglose de Cotización
            </h5>
            <div className="flex justify-between text-xs text-[#5A5044]">
              <span>
                Tarifa x {totalNights} noches
              </span>
              <span className="font-semibold">{formatPriceShort(subtotal)}</span>
            </div>
            <div className="flex justify-between text-xs text-[#5A5044]">
              <span className="flex items-center gap-1">
                Tarifa de limpieza única
              </span>
              <span className="font-semibold">{formatPriceShort(cleaningFee)}</span>
            </div>
            <div className="flex justify-between text-xs text-[#5A5044]">
              <span className="flex items-center gap-1">
                Registro de Huéspedes ({guests} {guests === 1 ? 'huésped' : 'huéspedes'})
              </span>
              <span className="font-semibold">{formatPriceShort(serviceFee)}</span>
            </div>
            
            <div className="pt-3 border-t border-[#F5EDE2] flex justify-between text-sm text-[#3A322B] font-bold">
              <span>Monto Total Estimado</span>
              <span className="text-[#A38D75]">{formatPrice(totalPrice)}</span>
            </div>
          </div>
        )}

        {/* Botón de envío */}
        <button
          type="submit"
          disabled={!isValidDates}
          id="btn-continuar-pago"
          className={`w-full py-3 text-xs font-mono uppercase tracking-widest transition-all duration-300 rounded-none border ${
            isValidDates
              ? 'bg-[#3A322B] text-white border-[#3A322B] hover:bg-[#A38D75] hover:border-[#A38D75] cursor-pointer'
              : 'bg-[#FAF8F5] text-[#C4B9AA] border-[#E9E1D5] cursor-not-allowed'
          }`}
        >
          {isValidDates ? 'Proceder al Pago Seguro' : 'Selecciona fechas válidas'}
        </button>

        <p className="font-mono text-[8px] text-[#9A8E7E] text-center uppercase tracking-wider leading-relaxed">
          No se realizará ningún cargo aún. Estás protegido por nuestro protocolo de garantía H&2 Real Estate.
        </p>
      </form>
    </div>
  );
}
