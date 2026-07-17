import React from 'react';
import { X, Calendar, CheckCircle, Trash2, ArrowRight, Compass, ShieldAlert } from 'lucide-react';
import { Booking } from '../types';
import { formatPrice } from '../utils';

interface MyBookingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: Booking[];
  onCancelBooking: (bookingId: string) => void;
}

export default function MyBookingsModal({ isOpen, onClose, bookings, onCancelBooking }: MyBookingsModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative bg-white w-full max-w-2xl border border-[#E9E1D5] shadow-2xl overflow-hidden rounded-none flex flex-col max-h-[90vh]">
        
        {/* Cabecera */}
        <div className="px-6 py-4 bg-[#FCFBF9] border-b border-[#F0EAE1] flex items-center justify-between">
          <div>
            <h3 className="font-sans font-semibold text-sm text-[#3A322B] uppercase tracking-wider flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#A38D75]" />
              Mis Reservas y Estancias
            </h3>
            <p className="font-mono text-[9px] text-[#9A8E7E] uppercase tracking-widest mt-0.5">
              Control e itinerarios de tus alquileres activos
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-[#7A6E5F] hover:text-[#3A322B] transition-colors p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Listado */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {bookings.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <Compass className="w-10 h-10 text-[#DDD5C7] mx-auto animate-pulse" />
              <div>
                <p className="font-sans text-xs text-[#5A5044] font-medium">No posees reservas vigentes en este momento.</p>
                <p className="font-mono text-[9px] text-[#9A8E7E] uppercase tracking-widest mt-1">
                  Encuentra el apartamento perfecto y planea tu viaje
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-[#FCFBF9] border border-[#F0EAE1] p-5 flex flex-col sm:flex-row gap-4 items-stretch relative"
                >
                  {/* Cintillo de confirmado */}
                  <div className="absolute top-4 right-4 flex items-center gap-1.5 px-2 py-0.5 bg-green-50 border border-green-200 text-green-700 font-mono text-[8px] uppercase tracking-wider font-bold">
                    <CheckCircle className="w-3 h-3 text-green-600" />
                    <span>Confirmada</span>
                  </div>

                  {/* Imagen */}
                  <div className="w-full sm:w-32 aspect-[4/3] sm:aspect-square bg-[#FAF7F2] border border-[#F4EFEA] overflow-hidden shrink-0">
                    <img
                      src={booking.apartmentImage}
                      alt={booking.apartmentName}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Datos del itinerario */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-sans font-semibold text-xs text-[#3A322B] pr-20">
                        {booking.apartmentName}
                      </h4>
                      <p className="font-mono text-[9px] text-[#A38D75] mt-0.5">
                        Ref: {booking.id}
                      </p>

                      <div className="mt-3 flex items-center gap-3 font-mono text-[10px] text-[#5A5044]">
                        <div className="flex flex-col">
                          <span className="text-[8px] text-[#9A8E7E] uppercase">Entrada</span>
                          <span className="font-bold">{booking.checkIn}</span>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#9A8E7E] mt-3" />
                        <div className="flex flex-col">
                          <span className="text-[8px] text-[#9A8E7E] uppercase">Salida</span>
                          <span className="font-bold">{booking.checkOut}</span>
                        </div>
                      </div>
                    </div>

                    {/* Fila inferior de cobro y acciones */}
                    <div className="mt-4 pt-3 border-t border-[#F5EDE2] flex items-center justify-between">
                      <div className="font-mono text-[10px]">
                        <span className="text-[#9A8E7E]">Cobrado: </span>
                        <span className="font-bold text-[#3A322B]">{formatPrice(booking.totalPrice)}</span>
                      </div>

                      <button
                        onClick={() => {
                          if (confirm('¿Está seguro de que desea cancelar esta reserva? Se liberarán las fechas bloqueadas.')) {
                            onCancelBooking(booking.id);
                          }
                        }}
                        className="px-2.5 py-1 text-[9px] font-mono uppercase tracking-wider border border-red-200 hover:bg-red-50 text-red-700 flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <Trash2 className="w-3 h-3 text-red-500" />
                        <span>Cancelar Reserva</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pie */}
        <div className="px-6 py-4 bg-[#FCFBF9] border-t border-[#F0EAE1] text-center text-[10px] font-mono text-[#9A8E7E] flex gap-1.5 items-center justify-center">
          <ShieldAlert className="w-3.5 h-3.5 text-[#A38D75]" />
          <span>Políticas de reembolso del 100% hasta 48 horas antes de la llegada.</span>
        </div>
      </div>
    </div>
  );
}
